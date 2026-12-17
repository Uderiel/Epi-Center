# Pet Boutique clinical effects and sedation — local implementation

## Pet Boutique · eligibility and room corrections after the A–H review

Register B now checks the treated animal or active animal form before intake. Room G checks again at assignment and before starting a prepared case. Room H uses the same confirmed sex and adult status requirements. A missing or undetermined sex blocks sterilization as well as the other reproductive services. Rejection leaves custody, money and supplies unchanged.

All 47 starting profiles now carry a life stage. Saved maturity overrides and the existing day-based growth of offspring still apply. Older supplier arrivals read their original template when their own stage is missing. A size description alone cannot qualify a pet. The game treats Copper, Mochi, Cinder, Juniper and Pebble as adults. Sunspot is still growing. The six young neon tetras and Dapple have unconfirmed sex. This update adds no new aging schedule for starter animals.

Room H compares possible partners using the selected appointment’s end time and the existing service rules. The menu shows compatible choices and explains when none are available. With the current 47 animals, 15 of 18 stock types offer at least one match to a suitable adult form. Painted turtles, neon tetras and koi have no eligible starter partner. Six types have an eligible pair within the starting stock itself. A customer still needs a participant and the applicable permissions. No extra partners were created.

The room directory now describes registration, payment and handover, nail trims, grooming, boarding, treatment packages and private visits. Room A’s dialogue context uses the saved 18 × 21 × 3.2 m plan. Rooms E and F describe their shared window. Prices, schedules, treatment strengths, delivery times and ownership terms are unchanged.

Local verification passed 713 checks in 42 existing native suites and nine focused checks in boutique-eligibility.test.js. Desktop and phone passed 68 checks across the gallery, treated bird form and new eligibility visits. The native test purchased Dapple through the ordinary sale and reloaded. The browser tests used disposable carried-koi and gecko form fixtures plus actual counter controls. The bird test used a controlled outcome and clock advance. Evidence is under work/boutique-fixes. No publication, live provider call or changes to owner saves.

## Approved clinical effects and sterilization — implemented and verified locally

The owner answered Yes to the complete proposed strengths,durations and sedation stages. This approval supersedes earlier unapproved/proposed/effects-unauthored status. The clinical increment was completed before moving to Room H. Existing prices,appointment lengths,overnight requirements,linen rotation,Room F/G fixtures and nurse escalation rules are preserved.

### Actual treatment values

| Production service | Actual native effect | Duration | Existing total price/appointment |
| --- | --- | --- | --- |
| Female fertility increase |1.5× treated body's native fertility|Seven game days|150gold/10minutes,no overnight|
| Female fertility decrease |0.5× native fertility|Seven game days|150gold/10minutes,no overnight|
| Male virility increase |1.5× native virility|Seven game days|150gold/10minutes,no overnight|
| Male virility decrease |0.5× native virility|Seven game days|150gold/10minutes,no overnight|
| Persistent heat |Continuous heat,not ordinary inactive intervals|Seven game days|300gold/30minutes plus one overnight,no sedation|
| Reduced heat intensity |Half intensity;native cycle timing unchanged|Seven game days|300gold/30minutes plus one overnight,no sedation|
| Sterilization |Permanent prevention of new conception for that body|Permanent|500gold/60minutes plus sedation and one overnight|

clinical-effects.js is the shared native ledger/adapter. It registers all seven production services through the existing Trixie work module. Effects are keyed to the actual animal identity,owned form identity or player's base body. The native Erin body is distinguished from the base body even when its legacy active-form flag is absent. An incomplete transformation is not a new treatment target. Switching forms never carries the effect to the other body or deletes it from the original. Expiry uses the actual game clock,including unworn time;no wall-clock/offline timer was added.

Repeated treatment refreshes the seven-day timer instead of stacking strength. Opposite fertility/virility treatments replace their channel. Persistent heat and half intensity can coexist as independent state/intensity effects. Effective reads ignore temporary entries at their exact expiry boundary without mutating the original anatomy/baseline or unrelated effects. Permanent sterilization overrides fertility/virility and is not reversed by boosters. Zero/inapplicable reproductive baselines,unknown reproductive sex,inanimate bodies and already-pregnant recipients are not given invented anatomy or an unapproved pregnancy treatment. Fertility treatment does not guarantee or directly create pregnancy. Heat/libido are not automatically removed by sterilization.

The resolver exposes modifiers and effective native values when a real baseline exists. It does not invent baseline conception odds or implement the future Room H conception/pregnancy/breeding engine. That later consumer remains separate from these now-working treatment effects.

### Actual intake,patient custody,stock and checkout

A capable adult client arranges intake at Register B for the current body or an actual owned animal brought along. Animal selection uses existing actual owned records,not retail stock or a copied name. The actual animal is placed on the Room G treatment station for care,retains identity/owner,and returns to the owner's custody after a quick service or after overnight clearance and checkout. An observed animal remains in G while its owner may leave;the bot checks the actual animal's presence rather than pretending the owner is the patient. Current-body cases keep their actual body and owner checks.

Trixie physically meets the client,retrieves materials and walks along the existing B–D–C–E–G route. Actual compatible services are offered through the existing menu;wrong reproductive functions are rejected. Prices/time are bound to the existing150/300/500and10/30/60rules. One abstract vial unit,one wrapped needle,one alcohol wipe,one glove pair and one treatment towel are used per actual administration,with existing tool cleanup. No real-world drug,physiological dose,gas concentration or operating instructions were invented.

The original six labeled vial records remain,and a separately saved sterilization vial and20abstract sedative-gas charges initialize once for this approved increment. Later missing/depleted stock does not refill on reads/reloads. New actual resolved medicine deliveries can carry a unique vial identity with the existing treatment stockKey;the next actual visit consumes that fresh vial,not an already-used bottle. A native second-visit test verifies a fresh delivered vial refreshes the modifier without stacking. General autonomous professional product reordering remains unbuilt;finite stock remains authoritative.

Each actual administration records a once-only treatment receipt and disposed needle. Quick services produce the150gold invoice without sedation or an observation stay. Heat services automatically admit the actual completed patient to the existing nurse observation path,then use the actual09:00next-morning assessment/report before the300gold checkout. Payment at B requires an actually available cashier. When Trixie is off duty,the client speaks to Sal on the sales floor and follows him to the register;there is no fabricated remote cashier or new shift. Existing80percent worker/20percent management earnings allocation and duplicate-payment protection remain.

### Actual60-minute sterilization sequence

clinical-sedation.js records each saved case stage:

- Minutes0–10:preparation. No permanent effect yet.
- Minutes10–20:mask sedation;one actual gas charge is consumed and the patient is asleep.
- Minutes20–40:treatment. At minute40,the native permanent effect commits once,the medicine/gloves/towel are consumed and the needle enters the actual sharps container. The appointment remains active for recovery.
- Minutes40–60:attended recovery. The patient is awake at minute60,the actual recovery receipt is written and the required overnight observation begins.
- Following morning09:00:the bot records treatment-specific clearance/report after a real observed overnight boundary,then the existing500gold invoice can be paid at Register B.

Trixie and the operational nurse bot attend actual sedation/recovery. A requested kennel assessment waits while the bot is committed to that current sedation case;afterward the existing nurse-first G-to-E fallback is preserved. No random medical complication is generated. Existing explicitly authored emergencies retain their native path.

Player movement,travel,form equipment/release and other physical activities are blocked while the actual player patient is sedated. These guards reach existing capabilities,form storage/control,release and navigation controllers,not just buttons. The owner is not physically sedated merely because an animal patient is asleep. Accessible menu and composer actions can advance actual care time to the next stage. “Continue treatment stage”,“start/resume treatment”,“pause treatment”,“cancel treatment”,“clean treatment tools” and“pay treatment invoice” use the same native controllers. Private/hypothetical/negated text does not perform a procedure.

An interruption pauses treatment progress and records actual attended recovery. No sleep-state cancellation can release the patient immediately. Cancellation before minute40 finishes recovery and leaves no sterilization effect;consumed/opened supplies remain used/disposed. Cancellation after administration cannot undo the permanent effect or bypass the required recovery/overnight stay. Save/reload preserves stage,progress,gas/wipe use,permanent commitment and the actual observation/payment records. Replaying callbacks or receipts does not duplicate them.

Trixie's minute-by-minute routine now supplies the actual current minute while native work/nurse callbacks execute,then restores the caller's game clock. This keeps treatment timestamps,admission and overnight boundaries correct during a longer clock advance rather than assigning earlier events the final target time.

### Verification and actual continuation

645 native checks across 40 suites and 28 desktop/phone browser checks passed, with zero uncaught browser errors.

Native coverage includes all seven registered service definitions,exact multiplier expiry/no stacking/opposite replacement,heat combination,base/form isolation,owned-animal identity/owner isolation,a real native animal intake/treatment/return,actual second visit with a fresh delivered vial,incompatible/zero/unknown/pregnant body rejection,minute10sedation/minute40commit/minute60wake,interruption before/after commitment,reload/no duplicate gas/wipe/needle/effect,quick service pricing,overnight boundaries/09clearance,writer limits,forms/navigation/grooming/boarding and existing nurse behavior.

Desktop and phone walkthroughs use production actors and production treatment adapters,with no QA clinical result adapter,no synthetic actor positions and no owner save. Actual fertility injection/150gold payment,heat treatment/overnight/09review/300gold payment,and sterilization stages/reload/controls/overnight/500gold payment pass. Composer/menu stage parity,read-only bounded writer context and mobile layout pass. The initial browser script requested Sal before he was actually reachable;the corrected walkthrough follows the real Trixie request or Sal sales-floor-to-counter route. A native fixture initially chose Wednesday,Trixie's established day off,and was corrected to Monday. Existing production schedules were unchanged.

Source-stable runtime receipt:boutique-approved-clinical-final. Actual results:work/pet-boutique-clinical-approved/verification-summary.json. Full actual content is recorded in the original unified project handoff,with prior history preserved. No owner saves,paid AI calls,commit,push or publication. D10/D27remain deferred. This completes the approved clinical effects/sedation increment;the future conception/pregnancy/breeding engine,general autonomous medical supply reorders and Room H design remain separate unfinished work. Next room detail:H;no repeat readiness/clinical approval is needed.

