#!/usr/bin/env python3
"""Revisit existing deferred work by exact development-context triggers."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys

ROOT=Path(__file__).resolve().parents[1]
TRACKER='docs/DEFERRED-SYSTEMS-TRACKER.md'
TRIGGERS='docs/audits/DEFERRED-WORK-TRIGGERS.json'


def normalize(value):
    return re.sub(r'[^a-z0-9]+','-',str(value).casefold()).strip('-')


def load(root=ROOT):
    path=root/TRACKER
    text=path.read_text()
    metadata=json.loads((root/TRIGGERS).read_text())
    rows=[]
    for number,line in enumerate(text.splitlines(),1):
        if not re.match(r'^\| D\d+ \|',line):continue
        cells=[v.strip() for v in line.strip().strip('|').split('|')]
        if len(cells)!=4:raise ValueError(f'Invalid deferred row at line{number}; preserve source and reconcile it.')
        item,title,state,revisit=cells
        rule=metadata['items'].get(item)
        if not rule or not rule.get('triggers'):
            raise ValueError(f'{item} lacks a context trigger. Add its location/character/system and source before proceeding.')
        for trigger in rule['triggers']:
            if not trigger or not set(trigger)<={'locations','entities','systems'} or not all(isinstance(v,list) and v and all(isinstance(s,str) and s.strip() for s in v) for v in trigger.values()):
                raise ValueError(f'Invalid trigger for{item}.')
        # Resolved historical rows stay resolved; a reminder cannot reopen them.
        resolved=bool(re.match(r'^Resolved\b',state,re.I))
        rows.append({'id':item,'title':title,'state_text':state,'revisit_text':revisit,
                     'status':'resolved' if resolved else rule.get('status','open'),
                     'triggers':rule['triggers'],'must_preserve':rule.get('must_preserve',[]),
                     'next_action':rule.get('next_action','Review the existing source and integrate the remaining applicable work; do not invent approval or completion.'),
                     'sources':rule.get('sources',[]),'source':{'path':TRACKER,'line':number}})
    ids=[r['id'] for r in rows]
    if len(ids)!=len(set(ids)):raise ValueError('Duplicate deferred IDs; reconcile instead of choosing the first.')
    orphans=set(metadata['items'])-set(ids)
    if orphans:raise ValueError('Trigger entries absent from tracker: '+','.join(sorted(orphans)))
    return {'items':rows,'files':{
        TRACKER:hashlib.sha256(path.read_bytes()).hexdigest(),
        TRIGGERS:hashlib.sha256((root/TRIGGERS).read_bytes()).hexdigest()},
        'schema':1}


def matches(trigger,context):
    # A clause combines categories with AND and values within a category with OR.
    # Separate clauses are OR. No substring guessing of places or people.
    return all(bool({normalize(x) for x in values}&{normalize(x) for x in context.get(key,[])})
               for key,values in trigger.items())


def scan(context,root=ROOT):
    if not isinstance(context,dict) or not set(context)<={'locations','entities','systems'}:
        raise ValueError('Context must identify locations, entities and/or systems.')
    if not any(context.values()):raise ValueError('Classify the actual development context before a deferral scan.')
    if not all(isinstance(v,list) and all(isinstance(s,str) and s.strip() for s in v) for v in context.values()):
        raise ValueError('Context values must be lists of named locations, entities or systems.')
    database=load(root)
    due=[row for row in database['items'] if row['status']!='resolved' and any(matches(t,context) for t in row['triggers'])]
    return {'context':context,'source_files':database['files'],'due':due,
            'next_action': 'Review each surfaced item, preserve settled facts and record remaining work. A review does not complete it.' if due else
                           'No matching open tracked item. Continue the scoped task; this is not proof the entire location is complete.',
            'limits':'Development-context scan, not an in-game reminder or background notification. Explicit owner deferrals remain deferred.'}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    sub=p.add_subparsers(dest='command',required=True)
    sub.add_parser('audit')
    match=sub.add_parser('scan');match.add_argument('--context',required=True)
    a=p.parse_args()
    if a.command=='audit':
        db=load();out={'tracked_count':len(db['items']),'all_have_triggers':True,
                       'resolved_ids':[r['id'] for r in db['items'] if r['status']=='resolved'],'files':db['files']}
    else:
        context=json.load(sys.stdin) if a.context=='-' else json.loads(Path(a.context).read_text())
        out=scan(context)
    print(json.dumps(out,indent=2,ensure_ascii=False));return 0


if __name__=='__main__':
    try:raise SystemExit(main())
    except (ValueError,OSError,KeyError,json.JSONDecodeError) as exc:
        print(json.dumps({'allowed':False,'error':str(exc),'next_action':'Repair the deferred source/trigger coverage; do not call the location complete.'}),file=sys.stderr)
        raise SystemExit(2)
