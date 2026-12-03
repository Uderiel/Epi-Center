#!/usr/bin/env python3
"""Scoped workflow verification; no game suite or owner data is executed."""
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import time

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('assistant_workflow',ROOT/'scripts/assistant-workflow.py')
w=importlib.util.module_from_spec(spec);spec.loader.exec_module(w)


def main():
    registry=json.loads(w.REGISTER.read_text())
    covered=w.coverage(registry)
    checks=[]
    checks.append({'name':'all-register-routes','passed':not covered['missing'] and not covered['unknown'],
                   'details':covered})
    for i in range(1,len(registry['existing_register'])+len(registry['interaction_additions'])+1):
        r=w.route(registry,f'C{i:02d}')
        assert r['next_action'] and r['required_evidence'] and r['checkpoints']
    instructions=(ROOT/'AGENTS.md').read_text()
    development=(ROOT/'scripts/verify-development.cjs').read_text()
    guide=(ROOT/'docs/ASSISTANT-WORKFLOW-CONTROLLER.md').read_text()
    checks.append({'name':'instruction-and-verifier-wiring','passed':all([
        'scripts/assistant-workflow.py status' in instructions,
        'scripts/assistant-workflow.py check' in instructions,
        'scripts/verify-assistant-workflow.py' in development,
        'No supported writable chat-host hook' in guide,
        'not a notification daemon' in guide,
    ])})
    w.new_state(json.loads((ROOT/'docs/ASSISTANT-WORKFLOW-PLAN.json').read_text()),time.time())
    checks.append({'name':'current-owner-plan-valid','passed':True})
    deferred=w.DEFERRED.load(ROOT)
    casino=w.DEFERRED.scan({'locations':['Silver Shackle Casino']},ROOT)
    repository=w.DEFERRED.scan({'locations':['Form Repository']},ROOT)
    checks.append({'name':'deferred-context-coverage','passed':all([
        any(r['id']=='D54' for r in casino['due']),
        {'D22','D29','D45'}<={r['id'] for r in repository['due']},
        all(r['triggers'] for r in deferred['items']),
    ]),'tracked_count':len(deferred['items'])})
    syntax=subprocess.run(['node','--check','scripts/verify-development.cjs'],cwd=ROOT,text=True,capture_output=True)
    checks.append({'name':'development-verifier-syntax','passed':syntax.returncode==0})
    run=subprocess.run([sys.executable,'-m','unittest','discover','-s','scripts','-p','test_assistant_workflow.py','-v'],
                       cwd=ROOT,text=True,capture_output=True,timeout=60)
    output=run.stdout+run.stderr
    import re
    count=re.search(r'Ran (\d+) tests?',output)
    checks.append({'name':'stateful-scenarios-and-real-cli','passed':run.returncode==0,
                   'test_count':int(count.group(1)) if count else None,'exit_code':run.returncode})
    target=ROOT/'docs/verification/assistant-workflow';target.mkdir(parents=True,exist_ok=True)
    (target/'tests.log').write_text(output)
    passed=all(c['passed'] for c in checks)
    report={'scope':'Collaboration workflow tooling only; no game/whole-project acceptance',
            'passed':passed,'checks':checks,'files':w.snapshot(ROOT,[
                'scripts/assistant-workflow.py','scripts/test_assistant_workflow.py','scripts/verify-assistant-workflow.py',
                'scripts/verify-development.cjs','docs/ASSISTANT-WORKFLOW-CONTROLLER.md','docs/ASSISTANT-WORKFLOW-PLAN.json',
                'AGENTS.md','docs/audits/PROJECT-COLLABORATION-CORRECTION-REVIEW.json',
                'scripts/deferred_work.py','scripts/artwork_contract.py','docs/ARTWORK-STANDARD.md',
                'docs/DEFERRED-SYSTEMS-TRACKER.md','docs/audits/DEFERRED-WORK-TRIGGERS.json']),
            'limits':'No host-level automatic interception, semantic guarantee, paid calls, game changes or publication.'}
    w.atomic_json(target/'summary.json',report)
    print(json.dumps({'passed':passed,'checks':[{k:v for k,v in c.items() if k!='details'} for c in checks],
                      'report':str((target/'summary.json').relative_to(ROOT))},indent=2))
    if not passed:print(output,file=sys.stderr)
    return 0 if passed else 1


if __name__=='__main__':raise SystemExit(main())
