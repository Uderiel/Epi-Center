#!/usr/bin/env python3
"""Local, evidence-backed collaboration gates; not a model or chat-host hook."""
from __future__ import annotations

import argparse
import copy
import hashlib
import importlib.util
import json
import math
import os
from pathlib import Path
import re
import signal
import subprocess
import sys
import tempfile
import time

VERSION = 1
ROOT = Path(__file__).resolve().parents[1]
DEFAULT_STATE = ROOT / 'work/assistant-workflow/state.json'
AUDIT_PATH = 'docs/audits/PROJECT-COLLABORATION-CORRECTION-REVIEW.json'
REGISTER = ROOT / AUDIT_PATH
GROUPS = {
    'intent': [12,18,20,22,23,26,29,46,53,54,56],
    'sequence': [11,24,28,32,35,37,42,50,57,62],
    'sources': [30,31,33,40,41,47,48,49,52],
    'reuse': [1,2,3,4,5,6,7,10,36,55],
    'evidence': [8,9,15,16,21,38,45,55,63],
    'communication': [14,17,19,20,25,27,28,34,39,44,58,59,60,61],
    'boundaries': [13,43], 'cleanup': [51], 'costs': [39],
}
INTENTS = {'explicit-request', 'approval', 'correction', 'status-question',
           'rhetorical', 'sarcasm', 'incidental', 'ambiguous'}
STATES = {'ready', 'running', 'waiting-owner', 'blocked', 'paused',
          'pending-result', 'ready-to-report', 'finished'}
OPERATIONS = {'question', 'implement', 'claim-complete', 'reply',
              'claim-no-access', 'change-scope', 'paid-action', 'publish',
              'close-issue', 'next', 'claim-unapproved'}
SOURCE_CATEGORIES = {'instructions', 'decisions', 'implementation', 'verification', 'contracts'}
REVIEWS = {
    'question': {'intent','question','coherence','self-audit'},
    'implement': {'intent','scope','reuse','boundaries','coherence','self-audit'},
    'claim-complete': {'scope','coherence','self-audit'}, 'reply': {'intent','self-audit'},
    'claim-no-access': {'self-audit'}, 'claim-unapproved': {'self-audit'},
    'change-scope': {'intent','scope','self-audit'},
    'paid-action': {'scope','self-audit'}, 'publish': {'scope','self-audit'},
    'close-issue': {'self-audit'}, 'next': {'scope'},
}
deferred_spec=importlib.util.spec_from_file_location('deferred_work',ROOT/'scripts/deferred_work.py')
DEFERRED=importlib.util.module_from_spec(deferred_spec)
deferred_spec.loader.exec_module(DEFERRED)
artwork_spec=importlib.util.spec_from_file_location('artwork_contract',ROOT/'scripts/artwork_contract.py')
ARTWORK=importlib.util.module_from_spec(artwork_spec)
artwork_spec.loader.exec_module(ARTWORK)


def require(ok, message):
    if not ok:
        raise ValueError(message)


def authorized(decision, operation):
    return bool(decision and decision.get('status')=='approved' and operation in decision.get('permissions',[])
                and decision.get('owner_reference') and decision.get('owner_words'))


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def process_alive(pid):
    if not isinstance(pid,int) or pid<=0:
        return False
    try:
        os.kill(pid,0)
        return True
    except ProcessLookupError:
        return False
    except PermissionError:
        return True  # Unknown ownership is not proof that a process stopped.


def resolve_file(root, name):
    p = (root / name).resolve() if not Path(name).is_absolute() else Path(name).resolve()
    require(p.is_relative_to(root.resolve()), 'Evidence must be inside the project; no arbitrary private paths.')
    require(p.is_file(), f'File not found: {name}')
    return p


def snapshot(root, names):
    return {str(resolve_file(root, n).relative_to(root.resolve())): digest(resolve_file(root, n))
            for n in names}


def fresh(root, files):
    return bool(files) and all((root / n).is_file() and digest(root / n) == h
                              for n, h in files.items())


def atomic_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, name = tempfile.mkstemp(prefix=path.name + '.', dir=path.parent)
    try:
        with os.fdopen(fd, 'w') as out:
            json.dump(value, out, indent=2, ensure_ascii=False)
            out.write('\n')
            out.flush()
            os.fsync(out.fileno())
        os.replace(name, path)
    finally:
        if os.path.exists(name):
            os.unlink(name)


class Store:
    """Exclusive local transaction; fail on a concurrent writer, never overwrite it."""
    def __init__(self, path):
        self.path = path
        self.lock = path.with_suffix(path.suffix + '.lock')

    def __enter__(self):
        self.path.parent.mkdir(parents=True, exist_ok=True)
        try:
            fd = os.open(self.lock, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600)
        except FileExistsError:
            raise ValueError('Another workflow transaction owns the lock. Check its process before recovery; do not overwrite state.')
        with os.fdopen(fd, 'w') as out:
            out.write(str(os.getpid()))
        return self

    def read(self):
        require(self.path.is_file(), 'Workflow not initialized. Initialize from the current explicit owner request.')
        value = json.loads(self.path.read_text())
        require(value.get('version') == VERSION, 'Unsupported workflow-state version; preserve and migrate explicitly.')
        return value

    def write(self, value):
        atomic_json(self.path, value)

    def __exit__(self, *_):
        self.lock.unlink(missing_ok=True)


def new_state(plan, now):
    require(isinstance(plan, dict), 'Plan must be an object.')
    require(plan.get('owner_reference') and plan.get('owner_request'), 'Plan needs the actual owner request and its reference.')
    steps = plan.get('steps', [])
    require(steps and isinstance(steps, list), 'Plan needs ordered steps.')
    ids = [s.get('id') for s in steps]
    require(all(isinstance(i, str) and i for i in ids) and len(set(ids)) == len(ids), 'Step IDs must be unique strings.')
    for step in steps:
        require(step.get('kind') in {'draft','implementation','review'}, 'Each step needs a draft/implementation/review kind.')
        require(step.get('requirements'), 'Each step needs explicit outcome requirements.')
        reqs = [r.get('id') for r in step['requirements']]
        require(all(reqs) and len(set(reqs)) == len(reqs), 'Requirement IDs must be unique within each step.')
        require(isinstance(step.get('required_checks'), list), 'Each step needs an explicit required-check list, even when empty.')
        require(step.get('authorization'), 'Each step needs its actual authorization reference or a pending proposal marker.')
    return {'version': VERSION, 'plan': copy.deepcopy(plan), 'current_step': ids[0],
            'work': {'status':'ready', 'reason':'Current authorized step is ready.', 'notice_pending':True,
                     'last_update_at':None, 'changed_at':now},
            'message': {'intent':'explicit-request', 'reference':plan['owner_reference'],
                        'text':plan['owner_request'], 'addressed_to_assistant':True},
            'inspections':[], 'decisions':{}, 'evidence':{}, 'fulfilled':{}, 'deliverables':{},
            'completed_steps':[], 'human_reviews':{}, 'access_inventory':None,
            'incidents':{}, 'closed_issues':{}, 'events':[],
            'context':copy.deepcopy(steps[0].get('context',{'locations':[],'entities':[],'systems':['workflow-tooling']})),
            'deferred_reviews':{},'deferred_resolutions':{},'concerns':{}}


def current(state, step_id=None):
    target = step_id or state['current_step']
    return next(s for s in state['plan']['steps'] if s['id'] == target)


def event_id(state):
    return f"E{len(state['events']) + 1:06d}"


def apply_event(state, event, root, now):
    """Record grounded facts. These records do not read the model's thoughts."""
    require(isinstance(event, dict), 'Event must be an object.')
    e = copy.deepcopy(event)
    kind = e.get('type')
    if kind == 'message':
        require(e.get('intent') in INTENTS and e.get('reference') and e.get('text'), 'Message needs declared intent, text and actual reference.')
        state['message'] = {k:e[k] for k in ('intent','reference','text')}
        state['message']['addressed_to_assistant'] = e.get('addressed_to_assistant', True)
    elif kind == 'inspect':
        require(e.get('category') in SOURCE_CATEGORIES and e.get('notes'), 'Inspection needs a category and concrete findings.')
        files = snapshot(root, e.get('files', []))
        require(files, 'Inspection needs actual available files.')
        state['inspections'].append({'category':e['category'], 'notes':e['notes'], 'files':files, 'at':now})
    elif kind == 'decision':
        require(e.get('topic') and e.get('owner_reference') and e.get('owner_words'), 'A decision needs topic, actual owner reference and words; a flag alone is not approval.')
        require(e.get('status') in {'approved','rejected','deferred'}, 'Decision status must be explicit.')
        require(e.get('value') is not None, 'Decision needs its actual value.')
        permissions=e.get('permissions',[])
        require(isinstance(permissions,list) and set(permissions)<=OPERATIONS|{'verify','draft'},
                'Decision permissions must name supported operations; approval is not blanket authority.')
        old = state['decisions'].get(e['topic'])
        if old and (old['value'], old['status']) != (e['value'], e['status']):
            require(e.get('supersedes') == old['event'], 'Changed decision must explicitly supersede the current event.')
        state['decisions'][e['topic']] = {**e, 'event':event_id(state), 'at':now}
    elif kind == 'work-state':
        require(e.get('status') in STATES and e.get('reason'), 'Work state needs a recognized status and concrete reason.')
        if e['status'] == 'waiting-owner':
            require(e.get('pending_question') and e.get('owner_dependency'), 'Waiting must name the actual question and blocking dependency.')
        if e['status'] == 'pending-result':
            require(e.get('pending_reference') and e.get('expected_report'), 'Pending result needs a real reference and the promised follow-up.')
        if e['status'] == 'finished':
            require(state['current_step'] in state['completed_steps'], 'Cannot mark finished before the current step passes completion checks.')
        require(not state.get('active_run') or e['status']=='running', 'A real verification process is active; retrieve/stop it before recording an idle state.')
        state['work'] = {**e, 'changed_at':now, 'last_update_at':state['work'].get('last_update_at'), 'notice_pending':True}
    elif kind == 'update':
        require(e.get('message') and e.get('delivery_reference'), 'Update needs actual user-facing text and its delivery reference.')
        state['work']['last_update_at'] = now
        state['work']['notice_pending'] = False
        state['work']['last_update'] = e['message']
    elif kind == 'access-inventory':
        require(e.get('owner_supplied') is not None and e.get('searched') and e.get('tool_availability') is not None,
                'Inventory must consider supplied assets, searched sources and tool availability.')
        require(e.get('findings'), 'Inventory needs concrete findings, including errors if any.')
        checked = snapshot(root, e.get('available_files', []))
        for resource, detail in e.get('resources',{}).items():
            require(detail.get('status') in {'available','not-found','denied','unchecked'} and detail.get('checked'),
                    'Each resource needs actual checked locations and its observed status.')
        state['access_inventory'] = {**e, 'files':checked, 'at':now}
    elif kind == 'human-review':
        require(e.get('name') in {'intent','scope','reuse','character','boundaries','coherence','self-audit','cleanup','question'}, 'Unknown human review.')
        require(e.get('findings') and isinstance(e.get('passed'), bool), 'Human review needs findings and an explicit outcome.')
        files = snapshot(root, e.get('files', []))
        state['human_reviews'][e['name']] = {**e, 'files':files, 'message_reference':state['message']['reference'], 'at':now}
    elif kind == 'deliverable':
        require(e.get('id') and e.get('summary'), 'Deliverable needs ID and summary.')
        files = snapshot(root, e.get('files', []))
        require(files, 'Prepared deliverable needs an existing actual artifact.')
        state['deliverables'][e['id']] = {**e, 'files':files, 'prepared_at':now, 'delivered':False}
    elif kind == 'delivered':
        d = state['deliverables'].get(e.get('id'))
        require(d and e.get('delivery_reference'), 'Delivery needs a prepared artifact and actual delivered response reference.')
        require(fresh(root,d['files']), 'Deliverable changed; reconcile the delivered version instead of claiming it is the same.')
        d.update({'delivered':True, 'delivery_reference':e['delivery_reference'], 'delivered_at':now})
    elif kind == 'fulfill':
        step = current(state, e.get('step'))
        require(any(r['id'] == e.get('requirement') for r in step['requirements']), 'Unknown step requirement.')
        refs = e.get('evidence', [])
        require(refs and all(r in state['evidence'] for r in refs), 'Fulfillment needs existing actual evidence records.')
        require(e.get('summary'), 'Fulfillment needs its observed outcome, not just a checkbox.')
        state['fulfilled'].setdefault(step['id'], {})[e['requirement']] = {**e, 'at':now}
    elif kind == 'activate-next':
        step = current(state)
        require(step['id'] in state['completed_steps'], 'Finish the current scoped step before advancing.')
        ids = [s['id'] for s in state['plan']['steps']]
        index = ids.index(step['id']) + 1
        require(index < len(ids), 'No next step is authored; report the actual completed scope.')
        require(e.get('next_step') == ids[index], 'Use the next established step, not an invented detour.')
        state['current_step'] = ids[index]
        state['context']=copy.deepcopy(current(state).get('context',{'locations':[],'entities':[],'systems':['unclassified']}))
        state['work'] = {'status':'ready', 'reason':f"Next established step: {current(state)['title']}",
                         'changed_at':now, 'last_update_at':state['work'].get('last_update_at'), 'notice_pending':True}
    elif kind == 'replan':
        require(not state.get('active_run'), 'Resolve the active verification before replacing its task context.')
        plan = e.get('plan',{})
        validated = new_state(plan,now)
        authorization = state['decisions'].get(e.get('authorization'))
        require(authorized(authorization,'change-scope'), 'Replanning needs actual scope-change authorization, not a different approval, incidental speech or sarcasm.')
        state.setdefault('plan_history',[]).append({'plan':state['plan'],'current_step':state['current_step'],'at':now})
        state['plan'] = validated['plan']
        state['current_step'] = validated['current_step']
        state['message'] = validated['message']
        state['work'] = validated['work']
        state['context']=validated['context']
    elif kind == 'recover-abandoned-run':
        run=state.get('active_run')
        require(run and not process_alive(run.get('controller_pid')) and not process_alive(run.get('child_pid')),
                'Recovery requires both recorded processes to be absent; never label a live or unknown command stopped.')
        require(e.get('findings'),'Recovery needs the actual observed failure and retained-evidence notes.')
        state.setdefault('abandoned_runs',[]).append({**run,'recovered_at':now,'findings':e['findings']})
        del state['active_run']
        state['work'].update({'status':'blocked','reason':'Verification controller stopped without a result; no pass recorded.',
                              'notice_pending':True,'changed_at':now})
    elif kind == 'context':
        result=DEFERRED.scan(e.get('context',{}),root)
        state['context']=copy.deepcopy(e['context'])
        state['context_scan']={'at':now,'due':[r['id'] for r in result['due']],'source_files':result['source_files']}
    elif kind == 'deferred-review':
        due=DEFERRED.scan(state['context'],root)
        item=next((r for r in due['due'] if r['id']==e.get('id')),None)
        require(item and e.get('findings') and e.get('next_action'), 'Review must name an actual triggered item, findings and a concrete next action.')
        require(e.get('disposition') in {'integrate-now','carry-forward','owner-parked','blocked'}, 'Review needs an explicit disposition; reviewing cannot mark an item complete.')
        require(e.get('sources'),'Review needs existing source references, not an unsupported dismissal.')
        sources=snapshot(root,e['sources'])
        state['deferred_reviews'][e['id']]={**e,'files':{**due['source_files'],**sources},'at':now}
    elif kind == 'resolve-deferred':
        require(e.get('id') in state['deferred_reviews'],'A resolved item needs a prior source-backed review.')
        refs=e.get('evidence',[])
        require(refs and all(ref in state['evidence'] and state['evidence'][ref]['exit_code']==0 and fresh(root,state['evidence'][ref]['files']) for ref in refs),
                'Deferred completion needs current successful actual evidence.')
        require(e.get('completed_scope') and e.get('remaining')==[], 'Resolve the whole deferred scope;partial work cannot close the row.')
        state['deferred_resolutions'][e['id']]={**e,'at':now}
    elif kind == 'concern':
        require(e.get('id') and e.get('summary') and e.get('comparison') and e.get('next_action') and e.get('sources'),
                'A consistency concern needs actual comparison,source references and a next step;no blind agreement or automatic rebalance.')
        sources=snapshot(root,e['sources'])
        state['concerns'][e['id']]={**e,'files':sources,'status':'open','at':now}
    elif kind == 'address-concern':
        concern=state['concerns'].get(e.get('id'))
        require(concern and e.get('explanation') and e.get('delivery_reference'),'Address the actual concern with a delivered explanation or question.')
        require(e.get('outcome') in {'explained-no-change','owner-review-pending','confirmed-correction'},'Concern needs a concrete disposition.')
        if e['outcome']=='confirmed-correction':
            require(authorized(state['decisions'].get(e.get('authorization')),'implement'),'A proposed new rule requires actual scoped implementation authority.')
        concern.update({**e,'status':e['outcome'],'addressed_at':now})
    else:
        raise ValueError('Unsupported event. Verification and issue closure must use their dedicated commands/gates.')
    state['events'].append({'id':event_id(state), 'at':now, **e})
    return state


def issue_ids(group):
    return [f'C{i:02d}' for i in GROUPS[group]]


def evaluate(state, operation, request, root, now):
    require(operation in OPERATIONS, 'Unknown operation.')
    require(isinstance(request, dict), 'Check input must be an object.')
    findings = []
    def stop(code, group, reason, next_action, issues=None):
        findings.append({'code':code, 'issues':issues or issue_ids(group), 'reason':reason, 'next_action':next_action})
    step = current(state)
    message = state['message']
    work = state['work']
    run=state.get('active_run')
    if run and not process_alive(run.get('controller_pid')):
        stop('abandoned-verification','communication','The saved verification controller is no longer running; no completion result exists.',
             'Report the interruption. Inspect the actual child process and preserve logs; recover only after it is confirmed stopped.', ['C33','C58','C60'])
    if work.get('notice_pending'):
        stop('unreported-state','communication',f"Work state changed to {work['status']} without a recorded user-facing notice.",
             f"Report the actual {work['status']} state and reason: {work['reason']}", ['C17','C58','C59','C60','C61'])
    last = work.get('last_update_at')
    if work['status'] == 'running' and (last is None or now-last > 60):
        stop('update-overdue','communication','Sustained work has no recent recorded update.',
             'Give a concise factual progress/blocker update now; do not replace it with a generic acknowledgment.', ['C17','C58'])
    target = request.get('step', state['current_step'])
    if target != state['current_step']:
        stop('sequence-drift','sequence','Operation targets a different step from the established current step.',
             f"Continue {step['title']}; process actual new owner steering before changing scope.")
    due=[]
    context=state.get('context',{})
    art_context=bool(set(context.get('systems',[])) & {'room-art','artwork','location-art','image-generation','image-exports'})
    if art_context and operation in {'implement','claim-complete'}:
        standard='docs/ARTWORK-STANDARD.md'
        reviewed=any(review.get('passed') and review.get('message_reference')==message['reference']
                     and standard in review.get('files',{}) and fresh(root,review['files'])
                     for review in state.get('human_reviews',{}).values())
        if not reviewed:
            stop('artwork-standard-unreviewed','sources','Artwork work lacks a current review of the standing image standard.',
                 'Read docs/ARTWORK-STANDARD.md and apply its existing export/display requirements before proceeding.', ['C31','C48','C55'])
        if operation=='claim-complete':
            if not request.get('artwork_manifest'):
                stop('artwork-manifest-missing','evidence','Artwork completion must identify its actual export manifest.',
                     'Validate the actual saved images, not only a helper or claimed manifest dimensions.', ['C09','C55'])
            else:
                try:
                    art=ARTWORK.validate_manifest(root,request['artwork_manifest'])
                    if not art['passed']:
                        stop('artwork-size-mismatch','evidence','; '.join(art['errors']),
                             'Correct the actual exports to the standing artwork dimensions and recheck their loaded presentation.', ['C09','C55'])
                except (OSError,ValueError,KeyError,TypeError) as error:
                    stop('artwork-validation-failed','evidence',str(error),
                         'Repair the actual manifest/files and reconcile them against the owner standard.', ['C09','C55'])
    if any(context.values()) and context!={'locations':[],'entities':[],'systems':['workflow-tooling']}:
        try:
            due=DEFERRED.scan(context,root)['due']
        except (ValueError,OSError,KeyError,json.JSONDecodeError) as exc:
            stop('deferred-tracker-invalid','sources',str(exc),
                 'Repair tracker/trigger coverage before calling this context complete;never silently omit an unknown deferred row.', ['C11','C38','C41','C48','C63'])
    if operation in {'question','implement','claim-complete','next'}:
        for item in due:
            review=state.get('deferred_reviews',{}).get(item['id'])
            if not review or not fresh(root,review['files']):
                stop('revisit-'+item['id'],'sources',f"Relevant deferred work has not received a current review: {item['id']} {item['title']}",
                     item['next_action'], ['C11','C30','C38','C41','C48'])
    if operation=='claim-complete' and request.get('whole_location'):
        for item in due:
            resolution=state.get('deferred_resolutions',{}).get(item['id'])
            proved=bool(resolution and all(ref in state['evidence'] and state['evidence'][ref]['exit_code']==0
                              and fresh(root,state['evidence'][ref]['files']) for ref in resolution.get('evidence',[])))
            if not proved:
                stop('location-unfinished-'+item['id'],'evidence',f"Whole-location completion is unsupported while {item['id']} remains unfinished or parked.",
                     'Complete the applicable deferred work or report a narrower,explicitly scoped increment with exclusions. A reminder/review does not resolve it.', ['C09','C10','C38','C41'])
    if operation=='reply':
        for key,concern in state.get('concerns',{}).items():
            if concern['status']=='open' and concern.get('step',state['current_step'])==state['current_step'] and key not in request.get('addressed_concerns',[]):
                stop('unraised-concern-'+key,'evidence','A relevant recorded consistency concern has not been addressed in the proposed response.',
                     concern['next_action'], ['C15','C31','C40','C63'])
    if operation in {'implement','change-scope','paid-action','publish'}:
        if message['intent'] in {'sarcasm','incidental','rhetorical','ambiguous'} or not message.get('addressed_to_assistant',True):
            stop('intent-not-authorization','intent','The classified current message is not an explicit authorization for this mutation.',
                 'Preserve the existing task. Answer rhetorical criticism; clarify consequential ambiguity only if necessary.')
    if operation == 'implement':
        decision = state['decisions'].get(step['authorization'])
        if not authorized(decision,'implement'):
            stop('authorization-provenance','sequence','Actual approval evidence for this step is not recorded.',
                 'Recover the owner instruction/approval and repair its record. Missing metadata is not proof approval was never given.', ['C08','C30','C32','C49'])
        for name in ('scope','reuse'):
            review = state['human_reviews'].get(name)
            if not review or not review['passed'] or not fresh(root,review['files']):
                stop('review-'+name,'reuse',f'Current {name} review is absent, failed or stale.',
                     'Inspect the established contracts and actual implementation; record concrete reuse/scope findings before editing.')
    if operation == 'question':
        topic = request.get('topic')
        decision = state['decisions'].get(topic)
        revisit=state['decisions'].get(request.get('revisit_authorization'))
        explicitly_reopened=authorized(revisit,'question') and topic in revisit.get('topics',[])
        if decision and not explicitly_reopened:
            stop('settled-question','sources',f"Topic already has a recorded {decision['status']} decision: {decision['value']}",
                 'Use the existing decision. Ask only about a genuinely new unresolved part and explain that distinction.', ['C30','C48','C49'])
        categories = {s['category'] for s in state['inspections'] if fresh(root,s['files'])}
        missing = SOURCE_CATEGORIES - categories
        if missing:
            stop('question-before-inspection','sources','Question lacks current source consideration: '+', '.join(sorted(missing)),
                 'Inspect current instructions, decisions, implementation, verification and contracts before asking.', ['C37','C48'])
        if request.get('routine_choice') or request.get('asks_what_next'):
            stop('unnecessary-question','sequence','This is a routine presentation/next-step choice already owned by the assistant.',
                 f"Use the established sequence and present {step['title']}; do not hand planning back to the owner.", ['C11','C50','C62'])
        if not request.get('proposal') or not request.get('unresolved_difference'):
            stop('unprepared-question','sources','No concrete proposal or genuinely unresolved distinction is recorded.',
                 'Prepare a reviewable proposal and state exactly what prior decisions do not resolve.')
    if operation == 'claim-no-access':
        inv = state.get('access_inventory')
        target = request.get('specific_resource')
        if not inv:
            stop('unexamined-access','sources','No inventory of supplied material, sources and tools exists.',
                 'Inventory attachments/references, workspace and connected tools; locate or inspect material before requesting it again.', ['C33','C47'])
        elif target in inv.get('resources',{}) and inv['resources'][target]['status']=='available':
            stop('available-material','sources','The requested resource is recorded as available.',
                 'Locate/read/view that actual material; do not request resubmission.', ['C33','C47'])
        elif target and any(target==n or target==str(root/n) for n in inv['files']):
            stop('available-material','sources','The requested file is available in the actual inventory.',
                 'Use the available file instead of denying access.', ['C33','C47'])
        elif not target or not request.get('actual_error'):
            stop('vague-access-denial','sources','Missing-access claim lacks a specific resource and actual failed check.',
                 'State the exact unavailable source and observed access failure, not an assumption.')
        elif target not in inv.get('resources',{}) or inv['resources'][target]['status'] not in {'not-found','denied'}:
            stop('unchecked-resource','sources','This particular resource has no recorded failed access check.',
                 'Check the named resource. Do not infer its absence from an unrelated inventory.')
    if operation == 'claim-unapproved':
        decision = state['decisions'].get(request.get('topic'))
        if decision and decision['status']=='approved':
            stop('approval-exists','sources','The owner approval is recorded; an absent secondary flag cannot revoke it.',
                 'Use the actual approval and repair stale metadata without asking for reapproval.', ['C30','C49'])
        elif not decision:
            stop('approval-not-located','sources','Absence of a ledger entry does not prove absence of approval.',
                 'Recover the owner/source decision. Report incomplete provenance honestly; do not assert the owner never approved it.', ['C33','C48','C49'])
    if operation == 'change-scope':
        decision = state['decisions'].get(request.get('authorization'))
        if not authorized(decision,'change-scope') or not request.get('new_plan'):
            stop('unapproved-scope','sequence','Scope change lacks actual owner approval and a concrete replacement plan.',
                 'Continue the current authorized scope; prepare a specific change only when genuinely needed or requested.')
    if operation in {'paid-action','publish'}:
        decision = state['decisions'].get(request.get('authorization'))
        if not authorized(decision,operation):
            stop('external-authority','costs','This consequential action has no specific recorded owner authorization.',
                 'Prepare the concrete reviewed action; recover existing authorization before asking again.')
        if operation == 'paid-action':
            values=[request.get(k) for k in ('cost_ceiling','known_cost','uncertain_cost','proposed_cost')]
            valid=all(isinstance(x,(int,float)) and not isinstance(x,bool) and math.isfinite(x) and x>=0 for x in values)
            if not valid:
                stop('unbounded-cost','costs','Paid action lacks valid nonnegative finite ceiling, known/uncertain spend and proposed cost.',
                     'Reconcile known and uncertain spend and cap the actual operation before execution.')
            elif sum(values[1:])>values[0]:
                stop('cost-ceiling','costs','Known, uncertain and proposed costs exceed the recorded ceiling.',
                     'Stop paid work and reconcile the budget. Do not clear uncertainty or invent a larger allowance.')
    if operation == 'claim-complete':
        fulfilled = state['fulfilled'].get(step['id'],{})
        for req in step['requirements']:
            record = fulfilled.get(req['id'])
            if not record:
                stop('unfulfilled-'+req['id'],'evidence',f"Requirement not demonstrated: {req['label']}",
                     f"Implement or verify {req['label']}; report a concrete blocker rather than call it complete.")
                continue
            for ref in record['evidence']:
                proof = state['evidence'].get(ref)
                if not proof or proof['step'] != step['id'] or proof['exit_code'] != 0 or not fresh(root,proof['files']):
                    stop('stale-proof-'+req['id'],'evidence','Required evidence failed, is stale or belongs to another step.',
                         'Correct the cause and rerun only the pertinent checks against the current files.')
        good_kinds = {kind for p in state['evidence'].values()
                      if p['step'] == step['id'] and p['exit_code'] == 0 and fresh(root,p['files'])
                      for kind in p.get('kinds',[p['kind']])}
        for kind in step['required_checks']:
            if kind not in good_kinds:
                stop('missing-check-'+kind,'evidence',f'Required verification category absent: {kind}',
                     f'Run the actual scoped {kind} check and preserve its result, failures and limits.')
        if step['kind'] == 'implementation':
            for field in ('entry_points','persistence','integration'):
                if not request.get(field):
                    stop('missing-'+field,'evidence',f'Implementation claim omits {field}.',
                         'Trace approved requirements through actual entry points, state and integration, not only a helper or document.')
        if not request.get('scope') or not request.get('limitations'):
            stop('unscoped-completion','evidence','Completion needs the exact claimed scope and explicit practical limits.',
                 'State what was implemented/verified and what remains; do not imply whole-game or owner acceptance.')
    if operation == 'reply':
        text = request.get('text','')
        if not text.strip():
            stop('empty-reply','communication','No prepared response was supplied.','Prepare the actual user-facing answer or requested deliverable.')
        if re.search(r'\bwhat (?:would you like|do you want)(?: me)? to do next\b|\bwhat(?:’|\x27)s next\s*\?',text,re.I):
            stop('ask-owner-next','sequence','The reply hands the established sequence back to the owner.',
                 f"Identify the next incomplete step and present it: {step['title']}", ['C11','C62'])
        if request.get('ready_deliverable') and not request.get('includes_deliverable'):
            stop('withheld-deliverable','communication','An already requested ready deliverable is omitted.',
                 'Include the actual requested text/artifact now; do not say ready when you want it.', ['C14','C28','C57'])
        if request.get('final') and work['status'] in {'running','pending-result'}:
            stop('hidden-active-final','communication','Final response would end the turn while work is still recorded active/pending.',
                 'Retrieve the actual result or truthfully report the running operation/pending reference and limits; do not imply unattended messaging.')
        if not request.get('actual_status') or not request.get('next_action'):
            stop('missing-status-transition','communication','Reply omits actual state or the next logical step.',
                 'State working/waiting/blocked/finished accurately and name the concrete next action or specific dependency.', ['C17','C58','C59','C60','C61','C62'])
        elif request['actual_status'] != work['status']:
            stop('inaccurate-status','communication','The prepared reply status disagrees with the actual recorded work state.',
                 f"Use the actual {work['status']} state and explain {work['reason']}; do not mask inactivity or unfinished work.", ['C17','C58'])
    if operation == 'close-issue':
        if not re.fullmatch(r'C\d{2}',str(request.get('issue',''))):
            stop('missing-issue','evidence','Issue closure needs a stable correction-register ID.',
                 'Name the actual correction entry and its scoped evidence.')
        if request.get('issue') and int(request['issue'][1:]) >= 18 and request.get('scope') != 'observed-step-only':
            stop('global-behavior-closure','evidence','Interaction patterns cannot be declared permanently fixed from one task.',
                 'Record observed compliance for this step and retain the ongoing obligation.', ['C45','C63'])
        if request.get('basis') in {'new-rule','documentation','promise','checklist'}:
            stop('paper-only-closure','evidence','A rule or promise does not demonstrate corrected behavior.',
                 'Keep the issue open; provide actual corrective evidence and subsequent observed follow-through.', ['C21','C45','C63'])
        refs = request.get('evidence',[])
        if not refs or not all(ref in state['evidence'] and state['evidence'][ref]['exit_code']==0
                               and fresh(root,state['evidence'][ref]['files']) for ref in refs):
            stop('unproven-closure','evidence','No current successful corrective evidence supports closure.',
                 'Preserve the issue and gather the specific closure evidence in the correction register.')
        if not request.get('observed_follow_through'):
            stop('no-follow-through','evidence','No concrete observed behavior supports this closure.',
                 'Document what actually changed in subsequent relevant work; do not infer reliability from item counts.')
    if operation == 'next':
        if step['id'] not in state['completed_steps']:
            stop('current-step-incomplete','sequence','The current scoped step has not passed completion checks.',
                 f"Finish {step['title']} or report its actual blocker; do not invent another task.")
    if operation in {'reply','question'}:
        review = state['human_reviews'].get('self-audit') or {}
        files = review.get('files',{})
        if (not review.get('passed') or review.get('message_reference') != message['reference']
                or AUDIT_PATH not in files or not fresh(root,files)):
            stop('audit-not-current','evidence',
                 'The response lacks a current-message review of the actual current audit file.',
                 'Read the applicable audit entries and complete owner input; record a self-audit with the audit file and entry-specific application before replying.',
                 ['C21','C48','C62','C63'])
        else:
            try:
                registry = json.loads((root / AUDIT_PATH).read_text())
                valid_ids = {row['id'] for group in ('existing_register','interaction_additions')
                             for row in registry[group] if isinstance(row,dict) and isinstance(row.get('id'),str)}
            except (OSError,ValueError,KeyError,TypeError) as exc:
                stop('audit-register-unreadable','evidence',f'The referenced audit cannot be read: {exc}',
                     'Repair or recover the actual audit register; do not bypass the reply requirement.', ['C33','C63'])
            else:
                entries = review.get('audit_entries')
                if (not isinstance(entries,dict) or not entries
                        or any(entry not in valid_ids or not isinstance(application,str) or not application.strip()
                               for entry,application in entries.items())):
                    stop('audit-entry-application','evidence',
                         'The review does not name real audit entries with their concrete application to this response.',
                         'Record audit_entries as a nonempty mapping of actual correction IDs to how each affects the proposed response; do not supply only a generic review claim.',
                         ['C21','C48','C62','C63'])
    for name in sorted(REVIEWS[operation] | set(request.get('reviews',[]))):
        r = state['human_reviews'].get(name)
        if not r or not r['passed'] or r['message_reference'] != message['reference'] or (r['files'] and not fresh(root,r['files'])):
            group = name if name in GROUPS else 'evidence'
            stop('human-review-'+name,group,f'Contextual {name} review is absent or failed for this message.',
                 'Review the actual instruction and response with the relevant correction entries; record findings without claiming automated semantic certainty.')
    next_ids = [s['id'] for s in state['plan']['steps']]
    i = next_ids.index(step['id']) + 1
    next_step = state['plan']['steps'][i] if i < len(next_ids) else None
    return {'allowed':not findings, 'operation':operation, 'step':step['id'], 'state':work['status'],
            'findings':findings, 'next_action':findings[0]['next_action'] if findings else
                (f"Next established step: {next_step['title']}" if operation=='next' and next_step else f"Proceed with the scoped {operation}; report its actual result."),
            'limitations':'Checks use recorded facts, current files and declared reviews. This CLI is not a host-level interceptor or a guarantee of semantic judgment.'}


def check_and_record(state, operation, request, root, now):
    result = evaluate(state,operation,request,root,now)
    for finding in result['findings']:
        signature = hashlib.sha256(json.dumps([state['current_step'],operation,finding['code'],state['message']['reference']]).encode()).hexdigest()[:16]
        old = state['incidents'].get(signature)
        state['incidents'][signature] = {**finding, 'operation':operation, 'step':state['current_step'],
                                        'first_seen':old['first_seen'] if old else now, 'last_seen':now,
                                        'count':old['count']+1 if old else 1, 'status':'open'}
    if result['allowed'] and operation=='claim-complete' and state['current_step'] not in state['completed_steps']:
        state['completed_steps'].append(state['current_step'])
    if result['allowed'] and operation=='close-issue':
        state['closed_issues'][request['issue']] = {'at':now, 'meaning':'scoped observation, not permanent behavior cure', **request}
    state['events'].append({'id':event_id(state),'at':now,'type':'gate','operation':operation,'allowed':result['allowed'],
                            'codes':[f['code'] for f in result['findings']]})
    return result


def coverage(register):
    entries = register['existing_register'] + register['interaction_additions']
    mapped = {f'C{i:02d}' for values in GROUPS.values() for i in values}
    actual = {e['id'] for e in entries}
    return {'register_count':len(actual), 'covered_count':len(actual & mapped),
            'missing':sorted(actual-mapped), 'unknown':sorted(mapped-actual),
            'groups':{name:issue_ids(name) for name in GROUPS},
            'limits':'Coverage maps each complaint to a workflow route; it does not prove every complaint can be detected automatically.'}


def route(register, issue):
    entries=register['existing_register']+register['interaction_additions']
    record=next((e for e in entries if e['id']==issue),None)
    require(record is not None,'Unknown correction ID; reconcile the actual owner complaint into the register.')
    return {'issue':issue,'problem':record.get('title',record.get('problem')),
            'example':record.get('example',record.get('problem')),
            'checkpoints':[name for name,ids in GROUPS.items() if int(issue[1:]) in ids],
            'next_action':record.get('required_practice',record.get('required_correction')),
            'required_evidence':record['verification'],
            'status':'Ongoing obligation; no automatic closure from routing this issue.'}


def load_json(name):
    return json.load(sys.stdin) if name == '-' else json.loads(Path(name).read_text())


def run_verification(args):
    command = args.run[1:] if args.run[:1]==['--'] else args.run
    require(command,'Verification needs an explicit local command after --.')
    require(re.fullmatch(r'[A-Za-z0-9_.-]+',args.id) is not None,'Use a simple evidence ID.')
    require(0 < args.timeout <= 600,'Verification timeout must be1–600seconds.')
    require(set(args.kind) <= {'source','coverage','deterministic','integration','browser','manual'},'Unknown verification category.')
    with Store(args.state) as store:
        state = store.read()
        require(not state.get('active_run'),'A verification is already active; retrieve its actual result.')
        require(args.id not in state['evidence'],'Evidence ID already exists; never overwrite a prior result.')
        require(authorized(state['decisions'].get(current(state)['authorization']),'verify'),
                'Actual verification authority for this scoped task must be recorded; another approval is insufficient.')
        before = snapshot(ROOT,args.files)
        start = time.time()
        step_id = state['current_step']
        state['active_run'] = {'id':args.id,'controller_pid':os.getpid(),'command':command,'started_at':start,'step':step_id}
        state['work'].update({'status':'running','reason':f'Actual verification {args.id} is running.',
                              'notice_pending':True,'changed_at':start})
        store.write(state)
    print(json.dumps({'running':args.id,'next_action':'Report the active verification, then retrieve its actual result.'}),flush=True)
    code, output = 126, ''
    proc = None
    try:
        proc = subprocess.Popen(command,cwd=ROOT,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,start_new_session=True)
        with Store(args.state) as store:
            state=store.read(); state['active_run']['child_pid']=proc.pid; store.write(state)
        while True:
            remaining = args.timeout - (time.time()-start)
            if remaining <= 0:
                os.killpg(proc.pid,signal.SIGKILL)
                output=proc.communicate()[0]+'\nVerification timed out; no pass recorded.'
                code=124; break
            try:
                output=proc.communicate(timeout=min(30,remaining))[0]
                code=proc.returncode; break
            except subprocess.TimeoutExpired:
                print(json.dumps({'running':args.id,'elapsed_seconds':round(time.time()-start),
                                  'next_action':'Give a factual progress update if due; command output is not itself a user-facing update.'}),flush=True)
    except (OSError,KeyboardInterrupt) as exc:
        if proc and proc.poll() is None:
            os.killpg(proc.pid,signal.SIGKILL); output=proc.communicate()[0]
        output += f'\nVerification failed: {exc}'
        code=130 if isinstance(exc,KeyboardInterrupt) else 126
    try:
        after = snapshot(ROOT,args.files)
        stable=before==after
    except ValueError as exc:
        after={}; stable=False; output += f'\nSource no longer available: {exc}'
    if not stable:
        code=125; output+='\nSource changed during verification; no current-candidate pass recorded.'
    log_path=args.state.parent/(args.id+'.log')
    log_path.write_text(output)
    with Store(args.state) as store:
        state=store.read()
        require(state.get('active_run',{}).get('id')==args.id,'Active verification ownership changed; preserve its log and reconcile state.')
        state['evidence'][args.id]={'id':args.id,'step':step_id,'kind':args.kind[0],'kinds':list(dict.fromkeys(args.kind)),'command':command,'exit_code':code,
                                   'files':after,'started_at':start,'finished_at':time.time(),'source_stable':stable,
                                   'timed_out':code==124,'log':str(log_path)}
        del state['active_run']
        state['work'].update({'status':'ready-to-report','reason':f'Verification {args.id} finished with exit{code}.',
                              'notice_pending':True,'changed_at':time.time()})
        store.write(state)
    print(json.dumps({'evidence':args.id,'exit_code':code,'source_stable':stable,'log':str(log_path),
                      'next_action':'Report the result and limits. Fulfill only requirements supported by actual evidence.'}),flush=True)
    return 0 if code==0 else 2


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--state',type=Path,default=DEFAULT_STATE)
    sub = p.add_subparsers(dest='command',required=True)
    init = sub.add_parser('init'); init.add_argument('--plan',required=True)
    event = sub.add_parser('record'); event.add_argument('--event',required=True)
    gate = sub.add_parser('check'); gate.add_argument('operation',choices=sorted(OPERATIONS)); gate.add_argument('--input',required=True)
    sub.add_parser('status'); sub.add_parser('coverage')
    routed=sub.add_parser('route');routed.add_argument('issue')
    verify = sub.add_parser('verify')
    verify.add_argument('--id',required=True); verify.add_argument('--kind',required=True,action='append')
    verify.add_argument('--files',nargs='+',required=True); verify.add_argument('--timeout',type=int,default=120)
    verify.add_argument('run',nargs=argparse.REMAINDER)
    args = p.parse_args(argv)
    now = time.time()
    if args.command=='coverage':
        out = coverage(json.loads(REGISTER.read_text()))
        print(json.dumps(out,indent=2)); return 2 if out['missing'] or out['unknown'] else 0
    if args.command=='route':
        print(json.dumps(route(json.loads(REGISTER.read_text()),args.issue),indent=2,ensure_ascii=False));return 0
    if args.command=='verify':
        return run_verification(args)
    with Store(args.state) as store:
        if args.command=='init':
            require(not args.state.exists(),'State already exists; reconcile it instead of resetting decisions or history.')
            state = new_state(load_json(args.plan),now); store.write(state)
            out = {'initialized':True,'current_step':state['current_step'],'next_action':'Report current state, inspect relevant sources, recover existing approvals, then check the proposed operation.'}
        elif args.command=='record':
            state = apply_event(store.read(),load_json(args.event),ROOT,now); store.write(state)
            out = {'recorded':state['events'][-1]['id'],'state':state['work']['status'],'notice_pending':state['work'].get('notice_pending',False),
                   'triggered_deferrals':state.get('context_scan',{}).get('due',[])}
        elif args.command=='check':
            state = store.read(); out = check_and_record(state,args.operation,load_json(args.input),ROOT,now); store.write(state)
            print(json.dumps(out,indent=2,ensure_ascii=False)); return 0 if out['allowed'] else 2
        elif args.command=='status':
            state = store.read()
            elapsed = now-state['work']['last_update_at'] if state['work'].get('last_update_at') else None
            out = {'step':current(state)['title'],'work':state['work'],
                   'update_due':state['work']['status']=='running' and (elapsed is None or elapsed>60),
                   'next_unfulfilled':[r for r in current(state)['requirements'] if r['id'] not in state['fulfilled'].get(state['current_step'],{})],
                   'open_incidents':len([i for i in state['incidents'].values() if i['status']=='open']),
                   'active_run':state.get('active_run'),
                   'abandoned_run':bool(state.get('active_run') and not process_alive(state['active_run'].get('controller_pid'))),
                   'triggered_deferrals':state.get('context_scan',{}).get('due',[]),
                   'next_action':state['work'].get('pending_question') or state['work']['reason']}
        print(json.dumps(out,indent=2,ensure_ascii=False)); return 0


if __name__=='__main__':
    try:
        raise SystemExit(main())
    except (ValueError,KeyError,json.JSONDecodeError,OSError) as exc:
        print(json.dumps({'allowed':False,'error':str(exc),'next_action':'Correct the missing/invalid workflow fact without inventing approval, access or evidence.'}),file=sys.stderr)
        raise SystemExit(2)
