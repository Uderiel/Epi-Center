# Aiko live route — current implementation, 2026-11-26

This record supersedes earlier “no native product/path/intake/staff/release” and “20% behavior unimplemented” checkpoints. It does not declare the entire route playable. Nothing from this pass is published; frozen v1.0.141 Bible copies remain unchanged.

## Decisions and approvals

The owner authorizes continued building, wiring and testing with consultations for unresolved substantive details. Existing approvals persist. See AIKO-LIVE-ROUTE-CONSULTS.md for the individual decisions.

- One unique older artifact per local world/save, Common 3,500 base with existing eligible merchandise discounts/vouchers. Casino-authorized custody/use sale; no automatic activation, duplicate or respawn.
- Purchase payment is separate from the 20,000-gold obligation established once at actual intake.
- Three actual adult supervisors: Mika Hayashi 34 (08–16), Tessa Ward 32 (16–00), Jonah Mercer 41 (00–08). Actual escorts, positions and instruction handovers; no removal or debt-forgiveness authority.
- Seventeen named adult guards in rotating eight-hour watches, at most five watches per calendar week. Three entrance posts and one relief position. Actual movement and watch handovers. Automatic break scheduling/relief dispatch remains unfinished.
- Elena Marsh 46, accounts/release manager, 08–16. Actual base B3 management and player appointment at B1 staff; no arbitrary forgiveness, new removal fee or cure of genuine permanent binding.
- Unpaid 24-hour retraining: 720 instruction/break minutes, 480 assigned-bed sleep minutes, 240 off-duty minutes. Necessary training movement counts within the course; actual interruptions can extend elapsed time. First paid shift requires an actual assignment at the next 18:00 after completion.
- Paid mastered release restores the original body and retains the same headband with existing mastered wear/remove controls. Paid unmastered nonpermanent release restores the original and allows later actual Elena refit/removal appointments, preserving earned influence/mastery/resources with no new debt, retraining, compulsory job or fee. Paid permanent discharge ends indenture/confinement and transfers the same worn headband; body binding remains.

## Implemented and connected

| Component | Actual behavior | Verification limits |
| --- | --- | --- |
| Unique offering | Native product, item-matched Anya disclosure, shared checkout/custody and one-only delivery | Sale readiness has no production provider; stock remains closed |
| First wearing and appearance | Explicit wearing, reached-stage current body, grounded comparisons, private voice after face, full completion before arrival, saved progress | Actual route available, but first-wear readiness still requires completed downstream sources |
| Physical return | Connected Repository/district route, travel pace and costs, real movement, on-site minimum approach, stage-preserving replanning | Tests supply final-route readiness; no teleport or explored-map grant |
| Service behavior | Saved 20% roll per eligible accepted-order decision, at most one per 30 eligible minutes; actual refusal receipt creates enforcement | Actual customers/bar stock are still absent in production |
| Intake | Actual supervisor walks to concourse, checks paid artifact/procedure, establishes debt once, escorts to 15B, starts unpaid course | Does not itself start wages or create a full casino staff population |
| Quarters and supplies | Assigned 15B fixtures, one finite company-owned ordinary uniform, tray/order pad, shared clothing/Appearance integration, staff face-mould instruction | Fixture use beyond training sleep and actual daily needs are unfinished. Off-duty/sleepwear inventory is not fabricated |
| Training | Clock-backed attendance, actual instructors/room/tools/bed, interrupted-segment pause, handovers and reloads, next-shift eligibility | Full native attendance test is not proof of actual customer practice tasks, food, needs or a first paid assignment |
| Actual shift assignment | Real supervisor issues the approved18:00–06:00assignment after completed unpaid training,with15/60/15breaks. Next watch can receive it;report/replay uses actual payroll and duty receipts | Scheduling grants no pay or capital. Late/missed-shift resolution remains pending;operating terms still unapproved |
| Security/accounts | Distinct approved bodies, age-21 entrance checks, connected watch handovers, Elena appointments and scoped corridor access/egress | No invented weapons, combat powers, personal biographies or finished individual NPC templates; guard break dispatch unfinished |
| Release | Actual matched intake/debt account, paid balance, settled shift and physical Elena appointment; all three branches; single artifact transfer, replay protection | Endpoint tests preset a paid account; a complete earned-pay-to-release lifecycle is not asserted |
| Game rules/help | Actual slot enumeration and gross/net payout examples, compact read-only UI | Exact operating economy remains proposed, not activated |
| Career approval boundary | Explicit `ordinaryApproved:false` contract prevents ordinary offers, shifts and promotions while permitting reviewed indentured terms | No production operating contract registered; ordinary salaries/ranks remain unapproved |
| Player help | Actual training and mastered/unmastered/permanent retained branches; no false removal instructions for permanent binding | Help never performs appointments or changes control |

## Current unresolved dependencies

1. **Operating economy approval.** Owner requested clarification, not approval. Finite 1,000,000 reserve, game limits/access thresholds/dining prices remain proposed. Slot RTP is 95.725% of total stakes over the long run, with 23.275% profit / 14.4% push / 62.325% loss per spin and 1-in-8,000 jackpot. It is not a promised personal return. No treasury, infinite stock or player money is created by the explanation.
2. **Actual work producers.** Staffed bar/cashier/floor-manager/kitchen, finite supplier deliveries, actual adult customers and backed wallets/requests/tips, chip/cash errands and the remaining service task producers. Actual supervisor first/recurring assignment receipts are now implemented. Generic source adapters and QA events do not complete these.
3. **Food and needs.** Worker meals, commissary/snack prices and deductions, stock replenishment, actual hygiene/fixture interactions, inspections and shift-foot discomfort/recovery require their concrete sources/review. Current training attendance does not meet these by narration.
4. **Release edge cases.** Original bodies aged 18–20 cannot re-enter the 21+ casino for later unmastered appointments. Exterior screened appointments have been proposed and are pending. Do not silently waive admission or grant free unmastered switching. Company uniform/tools remain distinct loan property after discharge; return/changing/continued-work custody needs a concrete procedure, without blocking approved debt discharge or deleting belongings.
5. **Retained life.** Ordinary employment/pay/promotion ladder remains unapproved. Apartment style/preferences/routines are connected character facts; tenancy, actual layout/furnishings, stock/snacks, travel and 7,500-gold liquidation option still need usable property sources. Silver-card complimentary suite is a separate entitlement, not Aiko’s off-site apartment.
6. **Full acceptance.** Continue component/UI/reload tests, then a real sale-to-work-to-paid-release run without synthetic actors/funds/supplies. Do not open retail sale before the full route works.

## Verification and repair notes

Current machine-readable results: docs/verification/aiko-live-route-summary.json. Detailed isolated evidence and browser scripts are in work/aiko-live-integration/. Earlier release evidence is retained separately.

The native course tests cover starts at both 08:00 and 10:00, actual issued uniform/makeup/bed, a saved reload, a real Mika-to-Tessa handover, 1,440 elapsed/credited minutes, no pay and unchanged 20,000 debt. Integration exposed and fixed a pending instructor remaining busy across a break, and a dynamic training destination whose necessary movement had not been credited. Appointment tests exposed and fixed missing access through F1 service to B1 and missing post-release corridor egress. These passes establish the named components, not a complete production route.

### Assignment continuation2026-11-26

`aiko-shift-assignments.js`/UI bridge the completed-course record to an actual supervisor-issued assignment and the shared career controller. Completed training,actual attached indenture and present approved supervisor are required. Scheduling alone grants neither money nor work and does not create a treasury. A reporting authorization records the actual watch change instead of rewriting the original assigning officer. Actual reporting inside the shift counts once as work;early reporting does not. This prevents a correctly reported18:00shift from losing an otherwise unfillable minute of attendance. A native supervisor/shift patrol test settles700against debt once and then offers the following18:00assignment. UI/text/reload checks use a separately labelled isolated operating contract;no production economic activation is claimed.

Next staff draft isAIKO-SERVICE-STAFF-PROPOSAL.md,submitted for review but not implemented. New pending late/missed-shift resolution remains visible;no penalty,forgiveness,replacement or full wage is invented for missing actual time.

Assignment verification:10new focused checks;390checks across36focused/regression suites pass;sixnew phone-browser checks pass. Prior39phone checks remain preserved as prior evidence. Evidence:verification/aiko-shift-assignments-summary.json. No new economic activation,staff instantiation or publication.
