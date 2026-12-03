# Collaboration workflow controller

This is development tooling for the assistant working on Epi-Center. It does not add a menu, NPC, resource, permission or mechanic to the game. The owner explicitly requested a logic pathway that identifies recurring collaboration failures and supplies the next corrective action.

The controller reuses the63-entry correction register in `docs/audits/PROJECT-COLLABORATION-CORRECTION-REVIEW.json`. It stores the current task, actual owner decision references, inspected sources, work state, evidence, deliverables, incidents and the next established step. New complaints require a mapped route; coverage fails if an entry is omitted.

## Mandatory personal-audit reference for every response

Every local `reply` and `question` check requires a successful self-audit for the current owner-message reference whose file snapshot includes the CURRENT `docs/audits/PROJECT-COLLABORATION-CORRECTION-REVIEW.json`. It must supply a nonempty `audit_entries` mapping of actual correction IDs to concrete applications to the proposed response. This means the personal interaction/failure audit,not a restatement of game rules. Missing/stale/reused/failed reviews,unknown IDs,empty applications and unreadable audit data fail closed. It applies to progress and final responses. Example additional fields on a genuine self-audit record:

```json
{"files":["docs/audits/PROJECT-COLLABORATION-CORRECTION-REVIEW.json"],"audit_entries":{"C48":"Use the owner's already supplied answer;do not ask it again.","C62":"Present the next actual proposal rather than another synopsis.","C63":"Check this response against the personal audit and newest correction."}}
```

Hashing the file and requiring these entries does not prove honest semantic application or automatically intercept voice/chat output. The assistant must actually read/apply the entries and invoke the existing check before each response. The protocol is mandatory;the automation remains local and instruction-backed.

## Decision pathway

```mermaid
flowchart TD
    A[Receive the complete owner instruction] --> B[Identify request, correction, question or incidental speech]
    B --> C[Recover current task and existing decisions]
    C --> D{Already settled?}
    D -->|Yes| E[Use the decision; repair missing approval metadata]
    D -->|No| F[Inspect sources and prepare a concrete proposal]
    E --> G[Check scope, authority and established systems]
    F --> H{Consequential decision needs owner input?}
    H -->|Yes| I[Present the actual proposal and name the dependency]
    H -->|No| G
    I --> J[Record the actual answer; continue independent authorized work]
    J --> G
    G --> K{A check fails?}
    K -->|Yes| L[Record the incident and perform the specific corrective action]
    L --> G
    K -->|No| M[Implement and wire the authorized outcome]
    M --> N[Run appropriate checks and preserve actual results]
    N --> O{Whole claimed scope supported by current evidence?}
    O -->|No| L
    O -->|Yes| P[Report result, limits and the next established step]
```

## What it checks automatically

- A proposed operation targets the current ordered task, rather than a different feature.
- A recorded decision already answers a proposed question. Missing secondary labels cannot revoke actual recorded owner approval.
- Approval authority is operation-specific: a design decision or build approval cannot authorize publication, paid work or a different scope. Paid checks retain known, uncertain and proposed cost within the actual ceiling.
- A question has current source inspections in all five categories: instructions, decisions, implementation, verification and contracts.
- A missing-access claim has a resource-specific inventory and an actual failed check. An available resource cannot be called unavailable.
- A declared sarcastic, rhetorical, incidental or ambiguous message cannot authorize mutations.
- A changed work state needs an explicit user-facing notice. Sustained running work with no recorded update in60seconds is flagged on the next check.
- Waiting requires the exact question and dependency. A pending response requires an actual reference and promised follow-up.
- Implementation requires current scope/reuse reviews and actual authorization provenance.
- Completion requires all outcome requirements, correct verification categories, successful command results and unchanged evidence-source hashes.
- Implementation completion must name entry points, persistence, integration, exact scope and practical limitations.
- A ready requested deliverable cannot be omitted from the declared outgoing reply. An established next-step question is flagged.
- A reply's declared work status must match the actual ledger state. Ending with hidden active work is blocked.
- A new policy, promise or checklist cannot close a failure. Interaction compliance is a scoped observation, not a permanent cure.
- Repeated detections preserve one incident with a recurrence count. Failed checks and evidence are not overwritten.
- A verification that changes its source, exits nonzero or times out cannot produce a pass. An abandoned recorded process is flagged when checked.
- Development contexts surface deferred items by location,character or system. A new deferred row without a trigger is an error. Source-backed review is required before pertinent questions/builds/completion;reviewing or parking an item cannot establish whole-location completion.
- Constructive coherence review is required before questions,implementation and completion. A recorded relevant concern must be addressed rather than silently agreed away. A concern never authorizes an unapproved numerical/gameplay change.

Every rejected check returns `allowed:false`, correction IDs, a concrete reason and `next_action`. The CLI exits2. An allowed operation is permission to proceed within its recorded scope, not proof it has already happened.

## Contextual judgment remains explicit

Artwork implementation requires a current review of `docs/ARTWORK-STANDARD.md`.
Artwork completion also requires `artwork_manifest` in the completion request.
The gate decodes the actual files and compares their dimensions with the owner
standard and canonical Hub image; a claimed size in JSON or an earlier passing
browser test cannot override a wrong-sized file. Run the same check directly:

```sh
python3 scripts/artwork_contract.py --manifest rebuild/hub/assets/form-repository/v1/manifest.json
```

The development verifier runs this check for the Repository's installed header
assets. This closes the specific wrong-size validation path; it does not claim
automatic control of every assistant response.

Sarcasm, empathy versus a non-answer, fidelity to a character, ordinary anatomy versus sexual content, the completeness of a character's life and whether an explanation addresses the actual request require contextual judgment. The assistant records a source-grounded review for these; a script cannot prove their semantic truth. The reviews are mandatory for relevant operations, not optional checkboxes supplied only after a failure.

`route C47`, for example, returns the exact access-inventory correction and its closure evidence. A route is not a claim that arbitrary prose can be automatically classified as C47.

## Deferred work and returning dependencies

The canonical work list remains `docs/DEFERRED-SYSTEMS-TRACKER.md`. `docs/audits/DEFERRED-WORK-TRIGGERS.json` adds context keys for every existing table row;`scripts/deferred_work.py` reads the current tracker at scan time rather than silently trusting an old copied index. Run:

```sh
python3 scripts/deferred_work.py audit
python3 scripts/deferred_work.py scan --context work/assistant-workflow/casino-context.json
```

Example context JSON: `{"locations":["Silver Shackle Casino"],"entities":["Crystal Mercer"],"systems":["casino-staffing"]}`. Record the same object in a `context` event when beginning pertinent development. The controller then returns matched deferred IDs and requires current `deferred-review` records for the actual scope. A reviewed item keeps its unfinished status. `resolve-deferred` requires current successful evidence for the entire item and an empty remaining-work list. The ledger resolution is not a substitute for updating the canonical tracker with that evidence.

Each trigger clause matches categories with AND and values within a category with OR;separate clauses are OR. Matching normalizes case/punctuation but does not guess a character or location from a substring. New deferrals must be added to both the canonical tracker and trigger map in the same work step;the audit/gates fail if coverage is missing. No reminder is an approval to resume parked work.

Relevant examples:

- Crystal Mercer is D54:a non-indentured roulette table attendant at the Silver Shackle;Daniel's wife in their loving five-year marriage;shared Applewood4C. Casino,Crystal,Daniel/Mercer household and roulette-staff contexts bring her record back. Her full personal template and routines remain unfinished;no floor,shift or appearance is invented.
- Layla D29–D45 surfaces for Repository/Layla contexts,with housing D27–D28 where relevant. The owner parked her to finish register,merchandise and service infrastructure. Preserve that sequence and the actual unfinished lifecycle;do not call her a complete playable sale form.
- Markus D22 and forest ecology D21 return for forest/prey/pack work. D22 also appears in Repository planning so his exclusion from opening stock and real-world dependencies remain explicit. Surfacing does not restart his parked development.
- Resolved entries such as Kibbles'age and already connected portraits stay resolved. Preserved implemented portions must not be reauthored because an older deferred heading exists.
- D55–D60 return for the affected employers/locations:undeclared staff wages,Technology Center third-floor staffing,Charity basic services,enchanted replacement catalogue,Tits work/off-duty schedule audit,and Repository essential-NPC/facility completeness. The owner's objective is locations,basic services and essential attached NPCs;the scan must support that objective without launching every deferred extension at once.

A `claim-complete` request with `whole_location:true` is rejected while a triggered item lacks current resolution evidence. A component may pass its own narrower requirements after relevant deferrals are reviewed and explicitly carried forward. Its report must name that scope and exclusions;it cannot imply the full location is finished.

## Constructive challenge and undeclared values

The owner explicitly asks the assistant to identify mismatches in the owner's proposals as well as its own work. Do not agree automatically or label a difference a mistake without considering its meaning. Record a `coherence` review with concrete findings. A `concern` record holds the comparison,source files and next action;replies cannot silently omit an open relevant concern. `address-concern` records the delivered explanation or specific review question;it grants no new mechanic by itself.

For compensation,compare hours,gross versus net,owner income versus wages,debt credit versus spendable money,tips,deductions and actual guarantees. Aiko's700base per12-hour shift and Erin's350office-day figure do not determine the entire economy. The owner explicitly has not declared wages for Richard,Nadia,Daniel or other unspecified staff. Those values are **undecided**,not zero,not inferred from another role,and not permission to initialize payroll. Preserve existing actually approved rates;new rates require their own review.

An owner can explicitly reopen a settled decision for review. A question may use a specific `revisit_authorization` decision with `permissions:["question"]` and the exact topic in `topics`. The old rule stays active until an actual superseding decision is recorded;constructive challenge does not silently revoke approval.

## Invocation

Use from the repository root:

```sh
python3 scripts/assistant-workflow.py status
python3 scripts/assistant-workflow.py coverage
python3 scripts/assistant-workflow.py route C48
python3 scripts/assistant-workflow.py record --event work/assistant-workflow/event.json
python3 scripts/assistant-workflow.py check question --input work/assistant-workflow/question.json
python3 scripts/assistant-workflow.py check implement --input work/assistant-workflow/operation.json
python3 scripts/assistant-workflow.py check claim-complete --input work/assistant-workflow/completion.json
python3 scripts/assistant-workflow.py check reply --input work/assistant-workflow/reply.json
python3 scripts/assistant-workflow.py check next --input work/assistant-workflow/operation.json
```

Default state: `work/assistant-workflow/state.json`. Initialize only if absent, using `init --plan docs/ASSISTANT-WORKFLOW-PLAN.json`. Initialization refuses to overwrite an existing state. A genuine new owner instruction can replan with its approval evidence while retaining earlier decisions, evidence and plan history.

Each `record` input has a `type`. Supported records are `message`, `inspect`, `decision`, `work-state`, `update`, `access-inventory`, `human-review`, `deliverable`, `delivered`, `fulfill`, `activate-next`, `replan` and `recover-abandoned-run`. Actual verification must use `verify`; a generic event cannot invent a successful test receipt.

Example source consideration:

```json
{
  "type": "inspect",
  "category": "decisions",
  "files": ["AGENTS.md", "docs/AIKO-LIVE-ROUTE-CONSULTS.md"],
  "notes": "Training is already approved as unpaid. That question must not be asked again."
}
```

This records actual files and their hashes, along with the assistant's substantive findings. Hashing a file is not proof the model considered its contents; the assistant must actually read and use them.

Example decision evidence:

```json
{
  "type": "decision",
  "topic": "training-pay",
  "status": "approved",
  "value": "unpaid",
  "owner_reference": "owner training consultation answer in the supplied thread",
  "owner_words": "Training is unpaid"
}
```

The script cannot independently authenticate an owner quote. The assistant must provide a real reference; inventing it would itself violate the working contract. Changing a decision requires explicitly superseding its current event; a missing assistant-created flag does not change approval.

An authorization decision also names `permissions`, for example `["implement", "verify"]` for an actual build-and-test instruction. Ordinary design facts such as unpaid training need no mutation permission. Do not infer `publish`, `paid-action` or `change-scope` from a different approval. Missing permission metadata requires recovery of the actual scope, not another blanket approval request or a false statement that the owner never approved the work.

Example waiting state:

```json
{
  "type": "work-state",
  "status": "waiting-owner",
  "reason": "A new consequential policy is not approved.",
  "pending_question": "The exact previously presented policy question",
  "owner_dependency": "The specific action that requires this answer"
}
```

The following state notice must correspond to an actually sent commentary/reply. `update` requires its real delivery reference. Do not mark a drafted message as delivered. `deliverable` means prepared; `delivered` requires a real response reference and a matching artifact version.

## Real verification

```sh
python3 scripts/assistant-workflow.py verify \
  --id workflow-regression --kind deterministic \
  --files scripts/assistant-workflow.py scripts/test_assistant_workflow.py \
  -- python3 -m unittest discover -s scripts -p test_assistant_workflow.py -v
```

The command actually runs, with before/after source hashes, captured output, exit code, timeout and a saved record. The ledger remains readable while it runs. Tool-output progress is not a user-facing update; the assistant must communicate the actual state. Default timeout120seconds; a caller may choose1–600seconds. A deadline kills the command process group and records failure. No failed or uncertain evidence is relabeled a pass.

For a real combined verifier, repeat `--kind` for the categories it actually exercises. This lets one recorded command support its genuine coverage/source/deterministic/integration results without rerunning it only to create different labels. Category declarations are not proof that an arbitrary command exercises those categories; the actual command/report and contextual review must support them.

The dedicated verification entry point is `python3 scripts/verify-assistant-workflow.py`. The existing `scripts/verify-development.cjs` invokes it as a separate development-tool check; its cases are not counted as game acceptance. Tests use temporary fixtures, no owner saves, external service calls or paid model generation.

## Operating integration and limits

`AGENTS.md` requires this controller at task recovery, before design questions and changes, before completion claims, and before the final response. This is an instruction-backed CLI integration. No supported writable chat-host hook is available in this workspace. The controller cannot intercept every model token, force future tool invocation, observe undelivered voice buffers or send an unsolicited message after an ended turn. It flags overdue updates when invoked; it is not a notification daemon.

Its inputs include declared contextual reviews and message classifications. Bad or omitted inputs limit detection. Source hashes and actual command execution strengthen factual checks; they do not prove unrestricted semantic understanding or that all future mistakes are impossible.

The current build is followed by the already requested full Mika draft. The controller does not authorize new casino scope, publish the game, redraft Aiko or allocate character attributes early. None of the63 underlying complaints is closed merely by building this tool.
