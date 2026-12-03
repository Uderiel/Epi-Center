# Autonomous-routines chip — current design and implementation checklist

Reconciled 2026-12-01 against owner answers and actual native implementation. Authoritative stock/rules: FORM-REPOSITORY-STOCK-DRAFT.md. This is gameplay coverage, not the personal collaboration audit. Historical draft snapshot is under work/autonomous-chip-runtime/history/.

Latest owner instructions authorize implementation/wiring/testing of the supplied chip flow. **Hard equip prohibition supersedes all risky re-entry, mastery-loss and passenger branches.** Do not reask supplied installation, supply, routine, relationship, combat or defeat rules.

| Requirement | Current decision and implementation | Evidence obligation |
| --- | --- | --- |
| Product and cap | Reception C native quote/review/pay;10,000 base;three lifetime purchases per player;installed/unused count together;no finite vendor stock | Actual purchase controls,receipt-backed quota,reload/fourth purchase rejection,atomic failures |
| Install/remove | Items chip Equip→owned unworn carried form→internal-neck narration;no interface/tools/fee;player-only physical removal | Same chip/form IDs,no remote removal,no worn-form installation,ownership/cap checks |
| Identity/body | One form and saved body/location/resource set;autonomous form reserves carried slot | No original crate dog copy,no active/worn duplicate,no transfer of installed form |
| Equip restriction | Reject any installed link in shared/native/menu/text equip paths | No warning-and-proceed branch or revived mastery-loss question |
| Erin life | Reuse native authored routine,care/sleep,real navigation and real attendance as independent Erin | Player body/location unchanged;actual supplies and inventory;foreground time and reload |
| Erin relationships | Existing recognition/history;NPC recipient aliases canonical relationship and appearance | Same score/history;external voice;awake co-location;no private wearer speaker |
| Erin home | Full original-body access to existing3Crooms/storage,owner-approved;actual Erin presence separate | Visit home/away/asleep;no teleport from work;held garments not copied |
| Erin pay | Actual earned revenue at17:00;25%to player,75%Erin;approved exact quarter-gold carry | 350→87+0.5owed,next350→88;once-only receipts;ordinary worn pay unchanged |
| Kibbles following | Owned canine follow/wait,optional available instructions;no automatic crate return | Actual movement,waiting location,same form,no hostile crate copy |
| Kibbles combat | Own AI ally turn,existing abilities/costs;optional direction;no encasement;enemy keeps turn | Native combat UI,legal targeting,resource conservation,saved turn progression |
| Defeat | Player falls first:Kibbles can continue/win;Kibbles zero Health:deflate to inventory,retain chip/resources | Both orders,all-allies-defeated,reload/replayed commit,no heal or duplicate rewards |
| Time | Existing foreground live-time/action clock,one canonical advance pipeline | No independent extra clock,offline windfall or double settlement |
| UI/text/AI | Existing Items/Play/Path/recipient controls;canonical controllers;source-backed actor profile | Phone workflow/no forced clicks;AI-off local dialogue;no paid-provider claim |
| Templates | Additive chip consideration inside existing12NPC/8form sections,not a renumbered replacement | Separate Erin/Kibbles case sheets;unsupported forms require authored profiles |
| Scope | Local approved core implementation;final combined verification passed | Exact result,unpublished;no whole-location/game completion or permanent interaction-reliability claim |

## Conflicts resolved in code

- Worn-Erin work assumptions:independent actor uses the existing task engine through a transient actor view;attendance records the actual payee. No global presence bypass or ordinary player-pay reduction.
- Applewood identity/access:original player enters the same3C;Erin retains her own position and original relationship;shared items have one holder.
- Crate/companion conflict:chip-owned Kibbles cannot respawn as the original hostile dog. Waiting/following/combat operate on one saved form.
- Two-combatant assumptions:the civilian controller accepts the real allied unit and continues turns after player defeat while the ally is able.
- Fractional income:integer quarter-gold ledger retains the exact approved entitlement without rounding loss.
- Native recipient fallback:registered independent Erin now has a real local conversation route instead of accepting input without a response when AI is off.

## Explicit remaining scope

Additional form profiles,home display stands,expanded pet-care/recovery and restricted-venue policies,new household procurement,starting clothing/inventory foundations,and full Repository services remain separate tracked work. Preserve existing authored behavior and dependencies;do not invent these as prerequisites or mark them completed. D26remains open for stands;D25/D60/D62remain open for their actual facility/character/foundation gaps.

Final verification must cover actual purchase→installation→Kibbles movement/combat/defeat/removal and Erin commute→attendance→17:00pay→returnhome→visit/conversation→removal,plus reload/duplicate guards and relevant existing regressions. Scoped evidence is recorded below;remaining extensions remain open.

## Verification checkpoint

Locally verified:727named checks across38suites and13phone workflows passed;zero browser errors.Source-stable receipt:chip-full-runtime-final-r2.Evidence:work/autonomous-chip-runtime/summary.json and work/assistant-workflow/chip-full-runtime-final-r2.log.Frozen Bible hashes unchanged.No publication or paid-provider trial.
