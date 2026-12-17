# Pet Boutique — implemented Room A baseline

## Current Pet Boutique baseline — Room A implemented; Room B counter supported

The owner delegates virtual location/enclosure dimensions,spacing,layout,supplies,lighting and incidental supporting details. Choose workable values without further fine-detail approval. Preserve explicit constraints,fixed NPC/form templates and substantive economy/ownership decisions. The earlier Room A footprint-approval prerequisite is withdrawn. This is spatial/supporting delegation,not permission to invent character identity/personality.

Room A now uses an authored18×21mvirtual interior:western11×21mhabitats,eastern7×21mmerchandise/visiting,3.2mceiling,1.5mclear aisles,staff handling recess and protected utility cabinet. The source diagram remains a reference;no surveyed real-world footprint is required. All20approved enclosure configurations and the koi4×2.5×1.5m/1.2mwater remain. North entry and the existing A–D–B/C–E–F/G/H graph are unchanged. The actual Room Layout drawer renders a responsive floorplan and real eastern furniture/shelving.

New runtime:pet-boutique-room-a-plan.js,pet-boutique-habitats.js,pet-boutique-habitats-ui.js. Thirteen saved display habitats use business-owned equipment,condition/ownership/power/screening guards,day/night lighting and UVB,overnight filtration/aeration and finite supplies. Four aquatic filters serve the selected turtle and three fish habitats;one additional reserve filter is in the staff cabinet. Two tropical heaters and koi aeration are separate. Initial stock:100food doses per20species/group configurations,100cleaner,100bedding and1000water-conditioner doses. Initial prepared water/cleanliness is explicitly an authored baseline,not a completed care receipt. Deleted,transferred,damaged or depleted items are not regenerated on initialization/reload.

Existing Sal,Terrence and Trixie perform actual timed work through their existing schedules and room routes. Parallel tasks use different workers and separate actual transfer/cleaning kits. Staff collect kits in A,fetch the same animal/group in E,return along the real route,settle the prepared habitat and stow equipment. Returns happen through real staff work;no animal teleports or changes ownership. Group/capacity checks preserve established pairs,trios and shoals. Different species,unfamiliar groups and solitary hamsters/reptiles are never mixed. Opaque screening and secure case state block unsafe admissions. No real-world structural or3D ray-tracing certification is claimed.

Public animal cards offer display assistance,supervised viewing,feeding,water service,return and empty-habitat cleaning. Explicit composer requests such as “I ask staff to bring Pip for a viewing” use the same controller;questions,negations and private/hypothetical wording do not silently perform physical actions. Inspection lists actual current display names. Sal's information uses current records,including actual recorded feedings. Native/AI reads stay read-only and within the existing payload limits.

Automatic rotation and feeding run on the actual game clock when real staff are free. Explicit customer work has priority. Per-animal feeding times/cooldowns persist across movement and reload. Food,cleaner,bedding and water-conditioner are actually consumed;water addition/disposal is recorded before admitting a new aquatic configuration. Missing supplies/equipment pause work. Existing personal,register,grooming,treatment and medical-emergency obligations retain priority. Automatic closing returns groups to existing downstairs housing and stows kits,using conservative actual staff coverage rather than new shifts. Posted display windows are upper bounds;the25-animal example is capacity/rotation,not a guarantee all25are present throughout every window.

All47finite retail identities,current health/training fields and29downstairs housing references persist. Feeding grants no training or clinical healing. Nadia's existing Dart and customer-owned guests remain separate and cannot be sold through retail records. These are functional stock/habitat animal records,not47completed independent Scene NPCs. Broader Room E kennels/play/daycare/boarding and private/clinical/lifecycle work remain separate. Habitat-stock freight/replenishment is not integrated yet;shortages pause rather than silently restocking. No biological water-chemistry simulation or actual UVB dosage/engineering is claimed.

Room B now has an authored6×5×3mvirtual allocation,scuffed laminate counter,working register terminal,staff-controlled lockable cash drawer,plain cashier stool and wipeable bagging/receipt area. Saved business fixtures gate actual retail/grooming/clinic checkout in addition to existing cashier/location checks. Missing/broken register equipment cannot charge money. Existing prices,receipts,stock,wages and economic splits are unchanged. Real route-to-cashier5gold snack purchase and duplicate-payment protection pass on desktop and phone. Checkout support does not complete unauthored clinical effects/medicines/stock in Room G.

Acceptance:264native checks across17suites and50desktop/phone browser checks pass,zero uncaught browser errors. Receipt pet-boutique-room-a-baseline-acceptance is successful and source-stable. Coverage includes staff paths,parallel jobs,kits,automatic stocking/feeding/closing,manual services,finite stock/water care,partial-work reload,missing-equipment preservation,composer requests,current inspection/feeding facts,weekend staffing and register payment guards. Existing Sal/Terrence/Trixie/grooming/clinical/nursebot/retail regressions pass. Manual-service browser contexts disable automatic stocking solely to isolate that flow;the separate automatic suite uses production defaults. No actor positions or animal arrivals are seeded. Isolated QA slot3 only,paid AI off;no owner saves,commit,push or publication.

Earlier failed development logs are retained. The old test server returned empty pages before loading tests;the fresh QA server passed. A details-toggle helper was corrected to respect already-open controls. Transfer-kit custody,aquatic configuration stock use and between-window maintenance were tightened before current acceptance. Proof:work/pet-boutique-room-a-runtime/verification-summary.json.

Room A'sbaseline display/viewing/care and Room B'scounter setup are implemented. The whole boutique is not complete. Next is Room C animal sales/registration/pickup;Room E guest services,remaining physical passes and unauthored clinical/reproductive/lifecycle systems remain. D10apartment layouts/interiors and existing residence assignments are unchanged.

## Next substantive Room C proposal

Status:proposed,not imported into runtime. Animal profiles still have purchasePriceGold:null. Routine room dimensions,furniture,supplies and lighting are delegated;this review concerns gold prices and actual ownership/transaction terms.

| Animal or established group | Proposed price, gold |
| --- | ---: |
| Dog | 200 |
| Cat | 100 |
| Gerbil pair | 30 |
| Hamster | 15 |
| Female mouse trio | 15 |
| Snake | 100 |
| Lizard | 75 |
| Turtle | 60 |
| Rabbit pair | 80 |
| Parakeet pair | 60 |
| Cockatiel pair | 100 |
| Six-neon shoal | 30 |
| Three male platies | 30 |
| Koi | 100 |

Registration and normal naming are included;habitats/supplies are separate. Keep established pairs,trios and shoals together. Preserve actual identities,names,appearance and care/training records;rename only at purchaser choice. Only available business-owned retail animals may be offered;boarding/daycare guests,Nadia's existing Dart and player forms are excluded.

Proposed flow:select the named animal/group and review registration in C;receive/pay the actual quote at existing Register B;complete registered ownership and actual staff handover in C. No cloning or instant relocation. Cancellation before an unfulfilled handover reverses the unfinished sale. These price/transaction terms await review;native reservation,payment,registration,custody and rollback must be wired/tested after approval. Existing grooming/treatment prices and wages remain unchanged. Animal-sale proceeds enter the business till;employee service splits are not reinterpreted as pet-sale splits.
