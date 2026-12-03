"""Historical collaboration failures exercised as stateful workflow scenarios."""
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('assistant_workflow', ROOT/'scripts/assistant-workflow.py')
w = importlib.util.module_from_spec(spec)
spec.loader.exec_module(w)


def plan():
    return {'owner_reference':'owner:build-controller', 'owner_request':'Build the workflow controller, then resume Mika.',
            'steps':[{'id':'controller','title':'Build and test the workflow controller','kind':'implementation',
                      'authorization':'controller-build',
                      'requirements':[{'id':'behavior','label':'Corrective decisions for observed failures'},
                                      {'id':'wiring','label':'Actual command and instructions integration'}],
                      'required_checks':['deterministic','integration']},
                     {'id':'mika','title':'Present Mika\'s complete existing12-section draft','kind':'draft',
                      'authorization':'staff-drafts','requirements':[{'id':'draft','label':'Full requested draft'}],
                      'required_checks':['source']}]}


class Scenarios(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory()
        self.root=Path(self.tmp.name)
        for name in ['contract.txt','implementation.txt','evidence.txt']:
            (self.root/name).write_text('authored baseline '+name)
        self.audit_path='docs/audits/PROJECT-COLLABORATION-CORRECTION-REVIEW.json'
        audit=self.root/self.audit_path
        audit.parent.mkdir(parents=True,exist_ok=True)
        audit.write_text(w.REGISTER.read_text())
        self.s=w.new_state(plan(),1000)
        self.event({'type':'update','message':'Building the controller; tests next.','delivery_reference':'commentary:1'})
        self.event({'type':'decision','topic':'controller-build','value':'Build, wire and test controller',
                    'status':'approved','permissions':['implement','verify'],'owner_reference':'owner:build-controller','owner_words':'Build an entire system dedicated to a logic pathway.'})
        self.reviews()

    def tearDown(self):
        self.tmp.cleanup()

    def event(self,e,now=1000):
        return w.apply_event(self.s,e,self.root,now)

    def reviews(self,names=None):
        for name in names or ['intent','scope','reuse','boundaries','coherence','self-audit','question','cleanup','character']:
            self.event({'type':'human-review','name':name,'passed':True,
                        'findings':'Compared the actual owner instruction, current scope and relevant complaints.',
                        'files':['contract.txt',self.audit_path] if name=='self-audit' else ['contract.txt'],
                        **({'audit_entries':{'C63':'Check this response against the current audit and report only observed results.'}} if name=='self-audit' else {})})

    def inspect_all(self):
        for category in w.SOURCE_CATEGORIES:
            self.event({'type':'inspect','category':category,'files':['contract.txt'],
                        'notes':'Current source and owner decision considered for this question.'})

    def check(self,op,request=None,now=1000):
        return w.evaluate(self.s,op,request or {},self.root,now)

    def codes(self,result):
        return {x['code'] for x in result['findings']}

    def proof(self,key='p',kind='deterministic',step='controller',code=0):
        self.s['evidence'][key]={'id':key,'kind':kind,'step':step,'exit_code':code,
                                 'files':w.snapshot(self.root,['implementation.txt'])}

    def complete_request(self):
        return {'scope':'Workflow controller only','limitations':'No host-level interception or semantic guarantee.',
                'entry_points':'CLI check/record/verify/status','persistence':'Atomic local state and event history',
                'integration':'AGENTS preflight and real CLI integration tests'}

    def make_complete(self):
        self.proof('unit'); self.proof('cli','integration')
        for req in ['behavior','wiring']:
            self.event({'type':'fulfill','step':'controller','requirement':req,'evidence':['unit','cli'],
                        'summary':'Observed the required result through real command and scenario tests.'})

    def artwork_fixture(self, size, declared=None):
        from PIL import Image
        self.deferred_fixture()
        self.s['context']={'locations':[], 'entities':[], 'systems':['room-art']}
        standard=self.root/w.ARTWORK.STANDARD
        standard.parent.mkdir(parents=True,exist_ok=True)
        standard.write_text((ROOT/w.ARTWORK.STANDARD).read_text())
        canonical=self.root/w.ARTWORK.CANONICAL
        canonical.parent.mkdir(parents=True,exist_ok=True)
        canonical.write_bytes((ROOT/w.ARTWORK.CANONICAL).read_bytes())
        Image.new('RGB',size,'#304c61').save(self.root/'scene.png')
        (self.root/'art.json').write_text(json.dumps({'assets':[{'file':'scene.png','size':list(declared or size)}]}))
        self.make_complete()
        for name in ['scope','coherence','self-audit']:
            self.event({'type':'human-review','name':name,'passed':True,
                        'findings':'Use the existing owner artwork dimensions, not generated source defaults.',
                        'files':['contract.txt',self.audit_path,w.ARTWORK.STANDARD],
                        'audit_entries':{'C55':'Check actual saved dimensions against the owner standard.'}})

    def test_artwork_completion_checks_pixels_despite_false_manifest_and_other_passing_proofs(self):
        self.artwork_fixture((1536,1024),declared=(1100,733))
        result=self.check('claim-complete',{**self.complete_request(),'artwork_manifest':'art.json'})
        self.assertIn('artwork-size-mismatch',self.codes(result))

    def test_artwork_completion_accepts_actual_standard_size(self):
        self.artwork_fixture((1100,733))
        result=self.check('claim-complete',{**self.complete_request(),'artwork_manifest':'art.json'})
        self.assertTrue(result['allowed'],result)

    def test_artwork_cannot_skip_standing_contract_or_actual_manifest(self):
        self.deferred_fixture()
        self.s['context']={'locations':[], 'entities':[], 'systems':['room-art']}
        self.make_complete()
        codes=self.codes(self.check('claim-complete',self.complete_request()))
        self.assertIn('artwork-standard-unreviewed',codes)
        self.assertIn('artwork-manifest-missing',codes)

    def test_01_every_registered_failure_has_a_route(self):
        c=w.coverage(json.loads(w.REGISTER.read_text()))
        self.assertEqual((c['register_count'],c['covered_count']),(63,63))
        self.assertEqual(c['missing'],[]);self.assertEqual(c['unknown'],[])

    def test_02_new_unmapped_complaint_is_visible(self):
        r=json.loads(w.REGISTER.read_text());r['interaction_additions'].append({'id':'C64'})
        self.assertEqual(w.coverage(r)['missing'],['C64'])

    def test_03_init_cannot_claim_authority_without_owner_source(self):
        p=plan();del p['owner_reference']
        with self.assertRaises(ValueError):w.new_state(p,1000)

    def test_04_plan_cannot_duplicate_steps_or_omit_requirements(self):
        p=plan();p['steps'][1]['id']='controller'
        with self.assertRaises(ValueError):w.new_state(p,1000)
        p=plan();p['steps'][0]['requirements']=[]
        with self.assertRaises(ValueError):w.new_state(p,1000)

    def test_05_silent_stop_requires_a_user_notice(self):
        self.event({'type':'work-state','status':'paused','reason':'A verification setup error blocks execution.'})
        self.assertIn('unreported-state',self.codes(self.check('reply',{'text':'Continuing.', 'actual_status':'paused','next_action':'Repair setup.'})))

    def test_06_running_without_recent_progress_flags_update(self):
        self.event({'type':'work-state','status':'running','reason':'Executing verification.'})
        self.event({'type':'update','message':'Tests are running.','delivery_reference':'commentary:2'})
        self.assertIn('update-overdue',self.codes(self.check('implement',now=1061)))
        self.assertNotIn('update-overdue',self.codes(self.check('implement',now=1059)))

    def test_07_waiting_requires_the_actual_blocking_question(self):
        with self.assertRaises(ValueError):self.event({'type':'work-state','status':'waiting-owner','reason':'Waiting.'})
        self.event({'type':'work-state','status':'waiting-owner','reason':'One new policy needs review.',
                    'pending_question':'Which unreviewed policy is approved?','owner_dependency':'New policy authority'})
        self.assertTrue(self.s['work']['notice_pending'])

    def test_08_pending_result_cannot_be_an_empty_future_promise(self):
        with self.assertRaises(ValueError):self.event({'type':'work-state','status':'pending-result','reason':'Will reply later.'})
        self.event({'type':'work-state','status':'pending-result','reason':'Actual tool has yielded.',
                    'pending_reference':'tool-session:123','expected_report':'Actual completed check result'})

    def test_09_approved_unpaid_training_is_not_asked_again(self):
        self.inspect_all()
        self.event({'type':'decision','topic':'training-pay','value':'unpaid','status':'approved',
                    'owner_reference':'owner:training-answer','owner_words':'Training is unpaid'})
        r=self.check('question',{'topic':'training-pay','proposal':'Pay700?','unresolved_difference':'None'})
        self.assertIn('settled-question',self.codes(r));self.assertIn('unpaid',r['findings'][0]['reason'])

    def test_10_missing_secondary_flag_does_not_revoke_actual_approval(self):
        self.assertTrue(self.check('implement')['allowed'])
        self.assertIn('approval-exists',self.codes(self.check('claim-unapproved',{'topic':'controller-build'})))

    def test_11_absent_ledger_is_not_proof_of_no_approval(self):
        r=self.check('claim-unapproved',{'topic':'not-indexed'})
        self.assertIn('approval-not-located',self.codes(r))
        self.assertIn('Recover',r['next_action'])

    def test_12_changed_approval_requires_explicit_supersession(self):
        e={'type':'decision','topic':'controller-build','status':'rejected','value':'Stop',
           'owner_reference':'owner:new','owner_words':'Stop this work.'}
        with self.assertRaises(ValueError):self.event(e)
        e['supersedes']=self.s['decisions']['controller-build']['event'];self.event(e)
        self.assertIn('authorization-provenance',self.codes(self.check('implement')))

    def test_13_questions_require_current_repository_inspection(self):
        r=self.check('question',{'topic':'new','proposal':'Concrete proposal','unresolved_difference':'New consequential choice'})
        self.assertIn('question-before-inspection',self.codes(r))
        self.inspect_all();self.assertTrue(self.check('question',{'topic':'new','proposal':'Concrete proposal','unresolved_difference':'New consequential choice'})['allowed'])

    def test_14_changed_sources_invalidate_the_old_question_review(self):
        self.inspect_all();(self.root/'contract.txt').write_text('Owner changed the decision.')
        r=self.check('question',{'topic':'new','proposal':'Concrete','unresolved_difference':'Actual gap'})
        self.assertIn('question-before-inspection',self.codes(r))

    def test_15_unnecessary_order_preference_is_flagged(self):
        self.inspect_all()
        self.assertIn('unnecessary-question',self.codes(self.check('question',{'topic':'order','routine_choice':True,
                          'proposal':'Reorder by impact?','unresolved_difference':'Presentation only'})))

    def test_16_no_access_claim_needs_an_inventory(self):
        self.assertIn('unexamined-access',self.codes(self.check('claim-no-access',{'specific_resource':'photo'})))

    def test_17_available_attachment_is_not_declared_missing(self):
        self.event({'type':'access-inventory','owner_supplied':['photo'],'searched':['workspace'],'tool_availability':['view_image'],
                    'available_files':['contract.txt'],'findings':'The uploaded reference is available.',
                    'resources':{'photo':{'status':'available','checked':['actual attachment path']}}})
        self.assertIn('available-material',self.codes(self.check('claim-no-access',{'specific_resource':'photo','actual_error':'Not viewed yet'})))

    def test_18_genuinely_missing_specific_resource_can_be_reported(self):
        self.event({'type':'access-inventory','owner_supplied':['other-photo'],'searched':['workspace','attachments'],
                    'tool_availability':[],'available_files':['contract.txt'],'findings':'Other photo available; requested export absent.',
                    'resources':{'discord-export':{'status':'not-found','checked':['workspace','supplied attachments']}}})
        self.assertTrue(self.check('claim-no-access',{'specific_resource':'discord-export','actual_error':'No export supplied or found.'})['allowed'])

    def test_19_unchecked_resource_cannot_be_declared_missing(self):
        self.event({'type':'access-inventory','owner_supplied':[],'searched':['workspace'],'tool_availability':[],
                    'findings':'No inspection of the named link yet.','resources':{}})
        self.assertIn('unchecked-resource',self.codes(self.check('claim-no-access',{'specific_resource':'link','actual_error':'Assumed unavailable.'})))

    def test_20_sarcastic_pony_game_is_not_mutation_authority(self):
        before=copy.deepcopy(self.s['plan'])
        self.event({'type':'message','intent':'sarcasm','reference':'owner:pony','text':'Make Pony Adventure Time.'})
        self.assertIn('intent-not-authorization',self.codes(self.check('implement')))
        self.assertEqual(self.s['plan'],before)

    def test_21_truck_conversation_does_not_change_game_work(self):
        self.event({'type':'message','intent':'incidental','reference':'voice:truck','text':'Park along the fence.', 'addressed_to_assistant':False})
        self.assertIn('intent-not-authorization',self.codes(self.check('change-scope')))

    def test_22_work_cannot_silently_target_a_different_step(self):
        self.assertIn('sequence-drift',self.codes(self.check('implement',{'step':'mika'})))

    def test_23_unapproved_scope_change_is_blocked(self):
        self.assertIn('unapproved-scope',self.codes(self.check('change-scope',{'new_plan':plan()})))

    def test_24_reuse_and_self_audit_are_required_not_optional(self):
        del self.s['human_reviews']['reuse'];del self.s['human_reviews']['self-audit']
        codes=self.codes(self.check('implement'))
        self.assertIn('review-reuse',codes);self.assertIn('human-review-self-audit',codes)

    def test_25_failed_contextual_review_stops_the_operation(self):
        self.event({'type':'human-review','name':'self-audit','passed':False,'findings':'The proposed answer does not address the owner\'s request.'})
        self.assertIn('human-review-self-audit',self.codes(self.check('reply',{'text':'An answer','actual_status':'ready','next_action':'Present draft'})))

    def test_26_new_rules_cannot_close_a_behavior_failure(self):
        self.proof()
        r=self.check('close-issue',{'issue':'C63','basis':'new-rule','evidence':['p'],
                                  'scope':'observed-step-only','observed_follow_through':'Saved a checklist.'})
        self.assertIn('paper-only-closure',self.codes(r))

    def test_27_one_good_step_cannot_prove_permanent_behavior_cure(self):
        self.proof()
        self.assertIn('global-behavior-closure',self.codes(self.check('close-issue',{'issue':'C63','evidence':['p'],
                                     'basis':'observed execution','observed_follow_through':'One scoped example'})))

    def test_28_completion_needs_actual_requirement_evidence(self):
        r=self.check('claim-complete',self.complete_request())
        self.assertIn('unfulfilled-behavior',self.codes(r));self.assertIn('missing-check-integration',self.codes(r))

    def test_29_a_unit_pass_alone_cannot_claim_integration(self):
        self.proof()
        for req in ['behavior','wiring']:
            self.event({'type':'fulfill','requirement':req,'evidence':['p'],'summary':'Unit behavior passes.'})
        self.assertIn('missing-check-integration',self.codes(self.check('claim-complete',self.complete_request())))

    def test_30_changed_code_invalidates_pre_change_passes(self):
        self.make_complete();(self.root/'implementation.txt').write_text('Changed after tests.')
        self.assertIn('stale-proof-behavior',self.codes(self.check('claim-complete',self.complete_request())))

    def test_31_wrong_step_or_failed_evidence_cannot_fulfill(self):
        self.make_complete();self.s['evidence']['unit']['step']='mika';self.s['evidence']['cli']['exit_code']=1
        self.assertFalse(self.check('claim-complete',self.complete_request())['allowed'])

    def test_32_complete_scoped_work_can_pass_without_another_go_ahead(self):
        self.make_complete()
        self.assertTrue(self.check('claim-complete',self.complete_request())['allowed'])

    def test_33_a_document_cannot_skip_implementation_entry_points(self):
        self.make_complete();req=self.complete_request();del req['entry_points']
        self.assertIn('missing-entry_points',self.codes(self.check('claim-complete',req)))

    def test_34_completion_is_scoped_with_actual_limits(self):
        self.make_complete();req=self.complete_request();del req['limitations']
        self.assertIn('unscoped-completion',self.codes(self.check('claim-complete',req)))

    def test_35_next_step_comes_from_the_plan_after_completion(self):
        self.assertFalse(self.check('next')['allowed']);self.make_complete()
        result=w.check_and_record(self.s,'claim-complete',self.complete_request(),self.root,1000)
        self.assertTrue(result['allowed'])
        self.assertIn('Mika',self.check('next')['next_action'])
        with self.assertRaises(ValueError):self.event({'type':'activate-next','next_step':'invented'})
        self.event({'type':'activate-next','next_step':'mika'})
        self.assertEqual(self.s['current_step'],'mika');self.assertTrue(self.s['work']['notice_pending'])

    def test_36_repeated_failures_are_one_incident_with_recurrence_count(self):
        w.check_and_record(self.s,'claim-unapproved',{'topic':'controller-build'},self.root,1000)
        w.check_and_record(self.s,'claim-unapproved',{'topic':'controller-build'},self.root,1001)
        self.assertEqual(len(self.s['incidents']),1);self.assertEqual(next(iter(self.s['incidents'].values()))['count'],2)

    def test_37_replanning_preserves_decisions_and_evidence(self):
        self.proof()
        self.event({'type':'decision','topic':'new-explicit-plan','status':'approved','value':'Replan the controller task',
                    'permissions':['change-scope'],'owner_reference':'owner:new-plan','owner_words':'Use this new ordered plan.'})
        before=copy.deepcopy(self.s['decisions'])
        self.event({'type':'replan','plan':plan(),'authorization':'new-explicit-plan'})
        self.assertEqual(self.s['decisions'],before);self.assertIn('p',self.s['evidence']);self.assertEqual(len(self.s['plan_history']),1)

    def test_38_asking_what_next_is_flagged_in_the_actual_reply(self):
        self.assertIn('ask-owner-next',self.codes(self.check('reply',{'text':'What would you like me to do next?',
                                  'actual_status':'ready','next_action':'Ask owner'})))

    def test_39_ready_requested_draft_must_be_delivered(self):
        self.assertIn('withheld-deliverable',self.codes(self.check('reply',{'text':'Ready when you want it.',
                 'ready_deliverable':True,'includes_deliverable':False,'actual_status':'ready','next_action':'Present Mika'})))

    def test_40_actual_status_and_next_action_are_required(self):
        self.assertIn('missing-status-transition',self.codes(self.check('reply',{'text':'Thanks, checking.'})))
        self.assertTrue(self.check('reply',{'text':'The code is written; I am running its failure tests.',
                                          'actual_status':'ready','next_action':'Run the scoped scenario tests.'})['allowed'])

    def test_41_final_cannot_hide_still_active_work(self):
        self.event({'type':'work-state','status':'running','reason':'Actual test process is active.'})
        self.event({'type':'update','message':'The process is running.','delivery_reference':'commentary:3'})
        self.assertIn('hidden-active-final',self.codes(self.check('reply',{'text':'All done.', 'final':True,
                           'actual_status':'running','next_action':'Retrieve actual test result.'})))

    def test_42_paid_actions_require_specific_authority_and_costs(self):
        self.assertIn('external-authority',self.codes(self.check('paid-action',{})))
        self.assertIn('unbounded-cost',self.codes(self.check('paid-action',{'authorization':'controller-build'})))

    def test_43_evidence_cannot_read_arbitrary_private_paths(self):
        with self.assertRaises(ValueError):w.resolve_file(self.root,'/etc/passwd')

    def test_44_delivered_artifact_must_exist_and_match_prepared_version(self):
        with self.assertRaises(ValueError):self.event({'type':'deliverable','id':'missing','summary':'Ready','files':['missing.txt']})
        self.event({'type':'deliverable','id':'mika-draft','summary':'Actual full draft','files':['contract.txt']})
        (self.root/'contract.txt').write_text('A different version.')
        with self.assertRaises(ValueError):self.event({'type':'delivered','id':'mika-draft','delivery_reference':'reply:1'})

    def test_45_actual_running_process_cannot_be_labeled_idle(self):
        self.s['active_run']={'id':'real-process'}
        with self.assertRaises(ValueError):self.event({'type':'work-state','status':'paused','reason':'Pretend not running.'})

    def test_46_lock_and_corrupt_state_fail_without_overwrite(self):
        path=self.root/'state.json'
        with w.Store(path) as store:
            store.write(self.s)
            with self.assertRaises(ValueError):
                with w.Store(path):pass
        self.assertEqual(json.loads(path.read_text())['decisions'],self.s['decisions'])
        path.write_text('broken')
        with self.assertRaises(json.JSONDecodeError):
            with w.Store(path) as store:store.read()
        self.assertEqual(path.read_text(),'broken')

    def test_53_each_issue_returns_its_specific_correction_and_evidence(self):
        registry=json.loads(w.REGISTER.read_text())
        for i in range(1,64):
            r=w.route(registry,f'C{i:02d}')
            self.assertTrue(r['next_action']);self.assertTrue(r['required_evidence']);self.assertTrue(r['checkpoints'])
        self.assertIn('Inventory',w.route(registry,'C47')['next_action'])
        with self.assertRaises(ValueError):w.route(registry,'C99')

    def test_54_a_reply_cannot_label_idle_state_as_running(self):
        self.assertIn('inaccurate-status',self.codes(self.check('reply',{'text':'Working in the background.',
                                    'actual_status':'running','next_action':'Wait'})))

    def test_55_an_abandoned_run_is_flagged_and_cannot_silently_pass(self):
        self.s['active_run']={'id':'abandoned','controller_pid':999999999,'child_pid':999999998}
        self.assertIn('abandoned-verification',self.codes(self.check('implement')))
        self.event({'type':'recover-abandoned-run','findings':'Both recorded processes are absent; preserve failed run record.'})
        self.assertEqual(self.s['work']['status'],'blocked');self.assertNotIn('active_run',self.s)
        self.assertEqual(len(self.s['abandoned_runs']),1)

    def test_56_recovery_cannot_label_a_live_process_stopped(self):
        import os
        self.s['active_run']={'controller_pid':os.getpid()}
        with self.assertRaises(ValueError):self.event({'type':'recover-abandoned-run','findings':'Incorrect claim of stopped work.'})

    def test_57_one_actual_combined_run_can_cover_declared_categories_without_rerunning_it(self):
        self.proof();self.s['evidence']['p']['kinds']=['deterministic','integration']
        for req in ['behavior','wiring']:
            self.event({'type':'fulfill','requirement':req,'evidence':['p'],'summary':'One actual combined verifier covers both categories.'})
        self.assertTrue(self.check('claim-complete',self.complete_request())['allowed'])

    def test_58_build_approval_does_not_authorize_publication_or_paid_tests(self):
        self.assertTrue(self.check('implement')['allowed'])
        self.assertFalse(self.check('publish',{'authorization':'controller-build'})['allowed'])
        self.assertFalse(self.check('paid-action',{'authorization':'controller-build','cost_ceiling':1,
                                      'known_cost':0,'uncertain_cost':0})['allowed'])

    def test_59_a_general_design_decision_is_not_implementation_authority(self):
        self.s['decisions']['controller-build']['permissions']=[]
        self.assertIn('authorization-provenance',self.codes(self.check('implement')))

    def test_60_paid_ceiling_includes_uncertainty_and_never_accepts_nan(self):
        self.event({'type':'decision','topic':'paid-test','value':'One bounded paid test','status':'approved',
                    'permissions':['paid-action'],'owner_reference':'QA owner bounded-test instruction','owner_words':'Test within this ceiling.'})
        req={'authorization':'paid-test','cost_ceiling':1,'known_cost':0.5,'uncertain_cost':0.4,'proposed_cost':0.2}
        self.assertIn('cost-ceiling',self.codes(self.check('paid-action',req)))
        req['proposed_cost']=0.05;self.assertTrue(self.check('paid-action',req)['allowed'])
        req['uncertain_cost']=float('nan');self.assertIn('unbounded-cost',self.codes(self.check('paid-action',req)))

    def deferred_fixture(self):
        d=self.root/'docs';(d/'audits').mkdir(parents=True,exist_ok=True)
        (d/'DEFERRED-SYSTEMS-TRACKER.md').write_text(
            '| ID | Work | State | Trigger |\n| --- | --- | --- | --- |\n'
            '| D54 | Crystal Mercer | Existing non-indentured roulette table attendant;unfinished NPC. | Casino staff build |\n'
            '| D13 | Kibbles age | Resolved and published:4years. | Kibbles |\n')
        (d/'audits/DEFERRED-WORK-TRIGGERS.json').write_text(json.dumps({'items':{
            'D54':{'triggers':[{'locations':['silver-shackle-casino']},{'entities':['crystal-mercer']}],
                   'must_preserve':['non-indentured roulette table attendant'],
                   'next_action':'Recover Crystal\'s existing record and draft missing details.'},
            'D13':{'triggers':[{'entities':['kibbles']}]}}}))
        self.event({'type':'context','context':{'locations':['Silver Shackle Casino'],'entities':[],'systems':['casino-staffing']}})

    def review_crystal(self):
        self.event({'type':'deferred-review','id':'D54','disposition':'carry-forward',
                    'findings':'Preserve her established non-indentured roulette table attendant role;the personal draft is still unfinished.',
                    'next_action':'Bring her full draft back during casino staff review.',
                    'sources':['contract.txt']})

    def test_61_actual_casino_scan_surfaces_crystal_with_exact_settled_facts(self):
        result=w.DEFERRED.scan({'locations':['Silver Shackle Casino']},ROOT)
        crystal=next(x for x in result['due'] if x['id']=='D54')
        self.assertIn('non-indentured',crystal['state_text']);self.assertIn('roulette table attendant',crystal['state_text'])
        self.assertTrue(crystal['sources'])

    def test_62_repository_scan_includes_parked_layla_and_markus_dependencies(self):
        result=w.DEFERRED.scan({'locations':['Form Repository']},ROOT)
        ids={x['id'] for x in result['due']}
        self.assertTrue({f'D{i:02d}' for i in range(29,46)}<=ids);self.assertIn('D22',ids)
        markus=next(x for x in result['due'] if x['id']=='D22')
        self.assertIn('parked',' '.join(markus['must_preserve']))

    def test_63_forest_trigger_revisits_werewolf_and_ecology_without_resuming_them(self):
        result=w.DEFERRED.scan({'locations':['Northern Forest']},ROOT)
        self.assertTrue({'D21','D22'}<={x['id'] for x in result['due']})
        self.assertEqual(self.s['current_step'],'controller')

    def test_64_resolved_entries_are_not_reopened_by_reminders(self):
        self.deferred_fixture()
        result=w.DEFERRED.scan({'entities':['kibbles']},self.root)
        self.assertEqual(result['due'],[])

    def test_65_new_deferred_row_without_a_trigger_cannot_be_silently_skipped(self):
        self.deferred_fixture();p=self.root/'docs/DEFERRED-SYSTEMS-TRACKER.md'
        p.write_text(p.read_text()+'| D55 | New forgotten work | Deferred | Relevant location |\n')
        with self.assertRaisesRegex(ValueError,'D55 lacks'):w.DEFERRED.scan({'locations':['Silver Shackle Casino']},self.root)
        self.assertIn('deferred-tracker-invalid',self.codes(self.check('claim-complete',self.complete_request())))

    def test_66_context_entry_surfaces_deferred_work_before_another_build(self):
        self.deferred_fixture()
        self.assertEqual(self.s['context_scan']['due'],['D54'])
        self.assertIn('revisit-D54',self.codes(self.check('implement')))
        self.review_crystal();self.assertNotIn('revisit-D54',self.codes(self.check('implement')))

    def test_67_reviewing_or_carrying_an_item_is_not_whole_location_completion(self):
        self.deferred_fixture();self.review_crystal();self.make_complete()
        request={**self.complete_request(),'whole_location':True}
        self.assertIn('location-unfinished-D54',self.codes(self.check('claim-complete',request)))
        self.assertTrue(self.check('claim-complete',self.complete_request())['allowed'])

    def test_68_partial_evidence_cannot_close_an_entire_deferred_item(self):
        self.deferred_fixture();self.review_crystal();self.proof()
        with self.assertRaises(ValueError):self.event({'type':'resolve-deferred','id':'D54','evidence':['p'],
                    'completed_scope':'Only a biography','remaining':['Actual routines']})

    def test_69_source_change_requires_reconsidering_the_deferred_review(self):
        self.deferred_fixture();self.review_crystal()
        p=self.root/'docs/DEFERRED-SYSTEMS-TRACKER.md';p.write_text(p.read_text()+'\nNew actual owner clarification.\n')
        self.assertIn('revisit-D54',self.codes(self.check('implement')))

    def test_70_trigger_matching_is_exact_not_substring_guessing(self):
        self.assertFalse(w.DEFERRED.matches({'locations':['silver-shackle-casino']},{'locations':['another-casino']}))
        trigger={'entities':['daniel-mercer'],'systems':['household']}
        self.assertFalse(w.DEFERRED.matches(trigger,{'entities':['Daniel Mercer'],'systems':['sales-report']}))
        self.assertTrue(w.DEFERRED.matches(trigger,{'entities':['Daniel Mercer'],'systems':['household']}))

    def test_71_constructive_coherence_review_is_required(self):
        del self.s['human_reviews']['coherence']
        self.assertIn('human-review-coherence',self.codes(self.check('implement')))

    def test_72_a_recorded_concern_must_be_addressed_without_automatic_rebalancing(self):
        before=copy.deepcopy(self.s['decisions'])
        self.event({'type':'concern','id':'pay-comparison','summary':'Compare debt credit and owner income before calling pay inconsistent.',
                    'comparison':'700per12-hour debt-service shift versus700owner take-home and350secretarial pay have different categories/hours.',
                    'sources':['contract.txt'],'next_action':'Explain the units and ask only if an actual balance decision remains unresolved.'})
        req={'text':'The system is ready.','actual_status':'ready','next_action':'Present next scoped deliverable.'}
        self.assertIn('unraised-concern-pay-comparison',self.codes(self.check('reply',req)))
        self.event({'type':'address-concern','id':'pay-comparison','explanation':'Different income categories are not automatically errors;retain rates pending actual review.',
                    'delivery_reference':'QA delivered commentary','outcome':'explained-no-change'})
        self.assertEqual(self.s['decisions'],before);self.assertTrue(self.check('reply',req)['allowed'])

    def test_73_a_concern_does_not_authorize_an_unapproved_game_change(self):
        self.event({'type':'concern','id':'numbers','summary':'Potential mismatch','comparison':'Known figures use different units.',
                    'sources':['contract.txt'],'next_action':'Review the actual assumptions.'})
        with self.assertRaises(ValueError):self.event({'type':'address-concern','id':'numbers','explanation':'Change all wages.',
                    'delivery_reference':'QA commentary','outcome':'confirmed-correction','authorization':'not-authorized'})

    def test_74_owner_can_explicitly_reopen_a_settled_decision_without_erasing_it(self):
        self.inspect_all()
        self.event({'type':'decision','topic':'training-pay','value':'unpaid','status':'approved',
                    'owner_reference':'owner:unpaid','owner_words':'Training is unpaid'})
        self.event({'type':'decision','topic':'review-training-pay','value':'Reconsider training compensation','status':'approved',
                    'topics':['training-pay'],'permissions':['question'],'owner_reference':'owner:revisit','owner_words':'Let us review that pay decision again.'})
        request={'topic':'training-pay','revisit_authorization':'review-training-pay','proposal':'Concrete reviewed alternatives',
                 'unresolved_difference':'Owner explicitly reopened this particular decision.'}
        self.assertTrue(self.check('question',request)['allowed'])
        self.assertEqual(self.s['decisions']['training-pay']['value'],'unpaid')

    def test_75_latest_owner_gaps_return_in_their_actual_contexts_without_invented_completion(self):
        casino={r['id'] for r in w.DEFERRED.scan({'locations':['Silver Shackle Casino']},ROOT)['due']}
        office={r['id'] for r in w.DEFERRED.scan({'locations':['Technology Center']},ROOT)['due']}
        shop={r['id'] for r in w.DEFERRED.scan({'locations':['Cherished Touch']},ROOT)['due']}
        bakery={r['id'] for r in w.DEFERRED.scan({'entities':['Tits']},ROOT)['due']}
        repository={r['id'] for r in w.DEFERRED.scan({'locations':['Form Repository']},ROOT)['due']}
        self.assertIn('D55',casino);self.assertTrue({'D55','D56'}<=office)
        self.assertTrue({'D57','D58'}<=shop);self.assertIn('D59',bakery);self.assertIn('D60',repository)

    def audit_reply(self,**extra):
        return self.check('reply',{'text':'The check is implemented; next is the actual chip proposal.',
                                  'actual_status':'ready','next_action':'Present the chip proposal.',**extra})

    def test_76_audit_reference_missing_from_generic_review_blocks_reply(self):
        self.event({'type':'human-review','name':'self-audit','passed':True,
                    'findings':'I reviewed things.','files':['contract.txt'],
                    'audit_entries':{'C63':'Use the audit.'}})
        self.assertIn('audit-not-current',self.codes(self.audit_reply()))

    def test_77_audit_reference_requires_entry_specific_application(self):
        self.s['human_reviews']['self-audit'].pop('audit_entries')
        self.assertIn('audit-entry-application',self.codes(self.audit_reply()))

    def test_78_audit_reference_becomes_stale_after_register_changes(self):
        p=self.root/self.audit_path
        registry=json.loads(p.read_text());registry['new_owner_correction']='Apply the latest addendum.'
        p.write_text(json.dumps(registry))
        self.assertIn('audit-not-current',self.codes(self.audit_reply()))
        self.reviews(['self-audit'])
        self.assertTrue(self.audit_reply()['allowed'])

    def test_79_audit_reference_malformed_register_fails_closed(self):
        (self.root/self.audit_path).write_text('{broken')
        self.reviews(['self-audit'])
        self.assertIn('audit-register-unreadable',self.codes(self.audit_reply()))

    def test_80_audit_reference_rejects_unknown_entry(self):
        self.s['human_reviews']['self-audit']['audit_entries']={'C999':'Invented audit entry.'}
        self.assertIn('audit-entry-application',self.codes(self.audit_reply()))

    def test_81_audit_reference_cannot_be_reused_for_a_new_owner_message(self):
        self.event({'type':'message','intent':'correction','reference':'owner:later-addendum',
                    'text':'Apply my latest correction before answering.'})
        self.assertIn('audit-not-current',self.codes(self.audit_reply()))
        self.reviews(['intent','self-audit'])
        self.assertTrue(self.audit_reply()['allowed'])

    def test_82_audit_reference_empty_or_invalid_applications_are_rejected(self):
        for entries in ({'C63':''},{'C63':'   '},{'C63':True},['C63']):
            self.s['human_reviews']['self-audit']['audit_entries']=entries
            self.assertIn('audit-entry-application',self.codes(self.audit_reply()))

    def test_83_audit_reference_required_for_progress_as_well_as_final_reply(self):
        self.s['human_reviews']['self-audit'].pop('audit_entries')
        for final in (False,True):
            self.assertIn('audit-entry-application',self.codes(self.audit_reply(final=final)))

    def test_84_audit_reference_required_for_question_and_accepts_current_review(self):
        self.inspect_all()
        request={'topic':'recognition-recovery','proposal':'One actual temporary fault/recovery proposal.',
                 'unresolved_difference':'The warning does not yet establish recovery.'}
        self.assertTrue(self.check('question',request)['allowed'])
        self.s['human_reviews']['self-audit'].pop('audit_entries')
        self.assertIn('audit-entry-application',self.codes(self.check('question',request)))


class RealCommandIntegration(unittest.TestCase):
    def setUp(self):
        base=ROOT/'work/assistant-workflow-tests';base.mkdir(parents=True,exist_ok=True)
        self.tmp=tempfile.TemporaryDirectory(dir=base)
        self.dir=Path(self.tmp.name);self.state=self.dir/'state.json'
        self.file=self.dir/'candidate.txt';self.file.write_text('candidate-v1')
        self.plan=self.dir/'plan.json';self.plan.write_text(json.dumps(plan()))
        self.run_cli('init','--plan',str(self.plan))
        event=self.dir/'approval.json';event.write_text(json.dumps({'type':'decision','topic':'controller-build',
            'status':'approved','value':'Run synthetic workflow checks','permissions':['verify'],
            'owner_reference':'isolated QA approval fixture','owner_words':'Verify this synthetic controller fixture.'}))
        self.run_cli('record','--event',str(event))

    def tearDown(self):self.tmp.cleanup()

    def run_cli(self,*args):
        return subprocess.run([sys.executable,str(ROOT/'scripts/assistant-workflow.py'),'--state',str(self.state),*args],
                              cwd=ROOT,text=True,capture_output=True,timeout=15)

    def test_47_real_command_success_records_hash_log_and_ready_notice(self):
        r=self.run_cli('verify','--id','real-pass','--kind','integration','--files',str(self.file),'--',sys.executable,'-c','print("actual command passed")')
        self.assertEqual(r.returncode,0,r.stderr)
        s=json.loads(self.state.read_text());p=s['evidence']['real-pass']
        self.assertEqual(p['exit_code'],0);self.assertTrue(p['source_stable'])
        self.assertIn('actual command passed',Path(p['log']).read_text())
        self.assertEqual(s['work']['status'],'ready-to-report');self.assertTrue(s['work']['notice_pending'])
        self.assertNotIn('active_run',s)

    def test_48_real_failed_command_is_preserved_and_cannot_be_overwritten(self):
        args=['verify','--id','actual-failure','--kind','integration','--files',str(self.file),'--',sys.executable,'-c','raise SystemExit(7)']
        r=self.run_cli(*args);self.assertEqual(r.returncode,2)
        self.assertEqual(json.loads(self.state.read_text())['evidence']['actual-failure']['exit_code'],7)
        r=self.run_cli(*args);self.assertEqual(r.returncode,2);self.assertIn('never overwrite',r.stderr)

    def test_49_source_mutation_during_command_invalidates_a_zero_exit(self):
        code='from pathlib import Path; Path('+repr(str(self.file))+').write_text("changed-during-test")'
        r=self.run_cli('verify','--id','changed','--kind','integration','--files',str(self.file),'--',sys.executable,'-c',code)
        self.assertEqual(r.returncode,2)
        p=json.loads(self.state.read_text())['evidence']['changed'];self.assertEqual(p['exit_code'],125);self.assertFalse(p['source_stable'])

    def test_50_actual_timeout_records_failure_and_cleans_active_state(self):
        r=self.run_cli('verify','--id','timeout','--kind','integration','--timeout','1','--files',str(self.file),'--',sys.executable,'-c','import time; time.sleep(3)')
        self.assertEqual(r.returncode,2)
        s=json.loads(self.state.read_text());self.assertTrue(s['evidence']['timeout']['timed_out']);self.assertNotIn('active_run',s)

    def test_51_cli_gate_rejects_and_persists_the_actual_incident(self):
        inp=self.dir/'request.json';inp.write_text(json.dumps({'topic':'training-pay'}))
        r=self.run_cli('check','claim-unapproved','--input',str(inp))
        self.assertEqual(r.returncode,2)
        result=json.loads(r.stdout);self.assertFalse(result['allowed']);self.assertTrue(result['next_action'])
        self.assertTrue(json.loads(self.state.read_text())['incidents'])

    def test_52_existing_workflow_is_not_silently_reset(self):
        before=self.state.read_text();r=self.run_cli('init','--plan',str(self.plan))
        self.assertEqual(r.returncode,2);self.assertEqual(self.state.read_text(),before)

    def test_85_real_cli_requires_current_personal_audit_application_before_reply(self):
        def record(e):
            p=self.dir/'review-event.json';p.write_text(json.dumps(e))
            r=self.run_cli('record','--event',str(p));self.assertEqual(r.returncode,0,r.stderr)
        record({'type':'update','message':'Verifying the local reply gate.',
                'delivery_reference':'isolated QA fixture notice'})
        for name in ('intent','self-audit'):
            record({'type':'human-review','name':name,'passed':True,
                    'findings':'Considered this synthetic response.','files':[str(self.file)]})
        request=self.dir/'reply.json';request.write_text(json.dumps({
            'text':'The actual review is ready; next is the chip draft.','actual_status':'ready',
            'next_action':'Present the next concrete draft.','final':False}))
        denied=self.run_cli('check','reply','--input',str(request))
        self.assertEqual(denied.returncode,2)
        self.assertIn('audit-not-current',denied.stdout)
        record({'type':'human-review','name':'self-audit','passed':True,
                'findings':'Applied the personal collaboration register to the proposed response.',
                'files':[str(w.REGISTER)],
                'audit_entries':{'C63':'Use the actual personal audit, not a list of game rules.',
                                 'C62':'Present the next concrete draft rather than ask what next.'}})
        allowed=self.run_cli('check','reply','--input',str(request))
        self.assertEqual(allowed.returncode,0,allowed.stdout+allowed.stderr)
        self.assertTrue(json.loads(allowed.stdout)['allowed'])


if __name__=='__main__':unittest.main(verbosity=2)
