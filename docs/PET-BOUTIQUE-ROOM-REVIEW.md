## v1.0.144 release · Pet Boutique day and night artwork

The storefront and Rooms A–H now have 18 approved 1100 × 733 images. The location header and full-size viewer select the current room. Day begins at 07:00 and night begins at 19:00. Room H illustrates one woodland configuration. The illustration does not change room access, inventory, animal presence or any service rule.

Final local checks passed 4,671 named cases in 361 native suites, all 18 artwork exports and 36 in-game desktop and phone views with the full-size viewer. The 15 browser suites and 58 focused checks below preceded artwork integration. The client comparison now covers 642 files. The release keeps the v1.0.143 AI worker unchanged. Earlier counts and status entries below are historical.

## v1.0.144 local publication candidate · adult supplier intake

This checkpoint supersedes the earlier proposal to review adult stock. The approved change is implemented. The 47 starting animals and earlier purchases retain their profiles. Fifteen of the eighteen stock types have an eligible initial Room H partner for a suitable adult form. The other three can now become available through a funded delivery following a vacancy. This does not guarantee a partner for every form at every visit.

Painted turtles arrive at 96 months, koi at 60 months and neon tetras at 18 months. I selected alternating female and male deliveries by species, starting with females, with six tetras per single-sex shoal. Existing purchase prices and Room G effects are unchanged. New animals get distinct names, profiles and receipt-linked identities. Reloading the game or presenting a receipt twice does not add extra animals.

The tested local candidate combines the Boutique work with public v1.0.143 at `879b795b1e2ebd6794566f063aed737684fcfa26`. It includes a correction to quoted payment routing at the Form Repository. The v1.0.142 authoring tree alone would omit published changes. This candidate is ready under the checks below. No publication or deployment has occurred.

- 4,661 named native checks in 360 suites passed. Syntax, script references, worker source comparison and the frozen World Bible passed verification.
- All 15 selected browser suites passed after corrections and retries. Separately, desktop and phone passed 36 smoke checks, 10 purchase and delivery checks and 12 eligibility checks.
- The delivery walkthrough used a disposable save, the actual register, handover, freight clock, staff receipt and reload. The test supplied the matching adult form. Paid generation, deployed-site tests and the prior 138-suite browser matrix were outside this run. That matrix recorded 20 failures on v1.0.143.
- Release evidence in the candidate includes `docs/releases/v1.0.144-release-summary.json`, `v1.0.144-tests.json`, `v1.0.144-client-manifest.json` and `v1.0.144-bible-integrity.json`.

## Pet Boutique · eligibility and room corrections after the A–H review

Register B now checks the treated animal or active animal form before intake. Room G checks again at assignment and before starting a prepared case. Room H uses the same confirmed sex and adult status requirements. A missing or undetermined sex blocks sterilization as well as the other reproductive services. Rejection leaves custody, money and supplies unchanged.

All 47 starting profiles now carry a life stage. Saved maturity overrides and the existing day-based growth of offspring still apply. Older supplier arrivals read their original template when their own stage is missing. A size description alone cannot qualify a pet. The game treats Copper, Mochi, Cinder, Juniper and Pebble as adults. Sunspot is still growing. The six young neon tetras and Dapple have unconfirmed sex. This update adds no new aging schedule for starter animals.

Room H compares possible partners using the selected appointment’s end time and the existing service rules. The menu shows compatible choices and explains when none are available. With the current 47 animals, 15 of 18 stock types offer at least one match to a suitable adult form. Painted turtles, neon tetras and koi have no eligible starter partner. Six types have an eligible pair within the starting stock itself. A customer still needs a participant and the applicable permissions. No extra partners were created.

The room directory now describes registration, payment and handover, nail trims, grooming, boarding, treatment packages and private visits. Room A’s dialogue context uses the saved 18 × 21 × 3.2 m plan. Rooms E and F describe their shared window. Prices, schedules, treatment strengths, delivery times and ownership terms are unchanged.

Local verification passed 713 checks in 42 existing native suites and nine focused checks in boutique-eligibility.test.js. Desktop and phone passed 68 checks across the gallery, treated bird form and new eligibility visits. The native test purchased Dapple through the ordinary sale and reloaded. The browser tests used disposable carried-koi and gecko form fixtures plus actual counter controls. The bird test used a controlled outcome and clock advance. Evidence is under work/boutique-fixes. No publication, live provider call or changes to owner saves.

## Historical Pet Boutique review · Rooms A through H before corrections

**The treatment eligibility issue identified here was resolved in the checkpoint above.** This checkpoint supersedes older status and next-step notes below. It records local review results only. Gameplay, stock, prices and publication are unchanged.

The review used the original reference 65 transcription, subsequent approvals and the fields used by the game’s location record. No separate universal location template was located in this checkout. The record has all eight room names, descriptions, levels, diagram boxes and exits. All seven links work in both directions on the map, including the stairs between C and E. Without a service in progress, the public rooms are A, B and D. The drawing shows connections, not a measured floor plan.

| Room | Verified scope | Findings |
| --- | --- | --- |
| A · Sales and visits | 47 starting profiles, habitat controls, registration entry, guest check-in and Room H panel | Enclosure questions still send “Unmeasured” to dialogue despite the saved 18 × 21 m plan. |
| B · Register | Staffed payment, held funds, cancellation, boarding and treatment intake, offspring offers | The posted summary omits the 25-gold nail trim, 40/80-gold daycare and boarding options, and 300-gold Room H visit. The location directory still describes operating services as planned. |
| C · Office and stairs | Registration, naming, paid handover and restricted access | Inspection and the directory say registration is proposed and ownership never changes here. Ownership actually changes at handover. |
| D · Hallway | A/B/C connections and adoption gallery | Completed sales add captions. Cancellations do not. No new issue found in these paths. |
| E · Boarding | Custody, escort, meals, activity, overnight response and collection | The shared E–F window description contains joined words. The old fixed capacity proposal is obsolete. |
| F · Grooming | Paid packages, pauses, cleanup, care route, laundry and supplies | Window and price text need spacing corrections. Older warnings about missing freight and laundry are superseded. |
| G · Treatment | Timed effects, sedation, recovery, overnight review and payment | Register B accepted a sterilization case for an animal whose sex is recorded as undetermined. See the reproduction below. |
| H · Private habitat | Room G modifier, eligibility checks, companion travel, delivery, allocation and sales | The directory mentions only dogs and cats. Rules exist for 18 stock types in 11 categories. Starting partner availability is narrower. |

### Historical reproduction · treatment eligibility

On a disposable save, the ordinary purchase and handover of Dapple completed. The staffed counter then accepted a sterilization request for that same juvenile koi and reached the prepared stage. No treatment was performed in this reproduction. The record says “not determined”. In clinical-effects.js the sex check treats that nonempty text as a confirmed value for sterilization. A separate test assigned ownership for eligibility checks only. The six neon tetras with the same placeholder also passed that check. Room H already checks confirmed sex and adulthood. Room G uses a different check on the active animal form path than on the carried pet path.

The review originally recommended a shared check for supported animal and form records before reserving supplies. Unknown sex would block the booking with an explanation, preserving money, supplies and custody. The question of eligibility for known-sex juveniles is separate. No age assumption or new treatment rule was introduced by this review.

### Partner availability and source limits

A fresh stock preview found 18 compatible pair combinations across dogs, cats, Mongolian gerbils, Syrian hamsters, budgerigars and cockatiels. These are comparisons only. An appointment still requires an eligible customer participant and the applicable permissions. Winter white dwarf hamsters, mice, rabbits and platies lack a complementary starter partner. The six individual reptiles lack confirmed maturity in the matcher, which falls back to the word “adult” in size text. The six neon tetras and Dapple are young with unconfirmed sex. The starting records did not change maturity when the test clock moved forward one game year. Room H offspring use a separate day-based growth system. No partners were generated to fill these gaps.

The original sheet mentions a night lock in E, adjustable straps and muzzle sizes in G, and visible pregnancy progression in H. This review did not verify those as active systems. They are source notes for reconciliation with later approvals, without new restrictions or procedure changes. The Technology Center kennel price and order terms are separate. Wet Lily interiors and residence pond installation remain deferred.

### Verification

713 native checks across 42 suites passed. Desktop and phone runs passed 146 checks with no uncaught browser errors. Those included 30 for boarding, 32 for grooming, 28 for treatment, 30 for handover and the gallery, and 26 for the Room G to H visit. These used disposable local saves. The bird visit used a test form, controlled outcome and clock advance. The additional eligibility audit reproduced the defect independently of those passing checks. Evidence is in work/boutique-review, including audit.cjs, audit.json, native-results.json and the five browser reports. No live AI provider or published build was tested.

## Pet Boutique · Room H and Register B across all 11 animal categories

All 18 stocked species or breed groups have local appointment and voluntary offspring sale rules. Compatible adult pets and animal forms share a 300-gold, three-hour visit. The base chance is 30% with active Room G effects applied at completion. Trixie escorts the animals and leaves. Dogs retain 45 days and 1–6 puppies, cats 45 days and 1–5 kittens, rabbits 30 days and 1–4 kits. The other groups use the gerbil game defaults of 25 days and 1–4 young. These are virtual game timings. Reptile offspring are labeled hatchlings, birds chicks and fish fry. Each keeps its own species, inherited traits, family history and appropriate habitat profile.

The catalogue distinguishes Syrian and winter white dwarf hamsters, corn snakes and ball pythons, bearded dragons and leopard geckos, musk and painted turtles, budgerigars and cockatiels, neon tetras, southern platies and koi. No additional breeding partners were created. Species, maturity, reproductive compatibility, approval and actual custody remain necessary. Some starting animals have no eligible partner or lack confirmed maturity or sex.

The assigned seller can offer a complete compatible group from day 15. The Boutique needs room under that species’ original target and enough unreserved gold. Confirmation rechecks the whole selection. A group replaces the matching supplier order once and keeps its identities through retail handover. New companion groups must be same-sex. The existing rabbit compatibility rule is unchanged. Members can come from multiple litters owned by the same seller.

| Animal | Retail unit | Seller receives in gold | Customer pays in gold |
|---|---:|---:|---:|
| Dog | 1 | 100 | 200 |
| Cat | 1 | 50 | 100 |
| Rabbit | 2 | 40 | 80 |
| Mongolian gerbil | 2 | 15 | 30 |
| Hamster | 1 | 7.50 | 15 |
| Fancy mouse | 3 | 7.50 | 15 |
| Snake | 1 | 50 | 100 |
| Lizard | 1 | 37.50 | 75 |
| Turtle | 1 | 30 | 60 |
| Budgerigar | 2 | 30 | 60 |
| Cockatiel | 2 | 50 | 100 |
| Neon tetra | 6 | 15 | 30 |
| Southern platy | 3 | 15 | 30 |
| Koi | 1 | 50 | 100 |

The table shows total proceeds before existing separate form-owner shares. The ledger records hundredths of gold.

Local verification passed 713 native checks across 42 suites and 58 desktop and phone checks. Native tests exercised matching species, active form effects, exact delivery, full-group resale, restock, refusal and split payment. They supplied eligible adult test partners when unavailable in starting stock. Browser tests used synthetic litters and vacancies with display rotation disabled. They covered gerbil decline, reload and resale, single hamsters, mouse trios and a six-tetra shoal from two litters. A separate browser visit using a synthetic budgerigar form checked Room G effects, a controlled outcome, companion travel, a clock jump to day 25 and chick allocation. The earlier test for unapproved bird odds was replaced with the new terms and an incompatible species check. Records are in work/all-offspring. Nothing was published.

## Room H · Mongolian gerbil appointments

One private three-hour appointment costs 300 gold. Compatible adult Mongolian gerbils and matching active forms use the same booking and approval rules. The game applies active Room G effects to a 30% base chance at the end of the visit. Success produces one to four pups after 25 game days. The saved schedule fixes the delivery minute and parent identities. Existing first pick, nursery, collection and growth rules apply. Register B now accepts eligible gerbil pairs.

Pip travels with Crumble and Tansy with Bracken. When both pairs attend, each accompanying gerbil has its own adjoining burrow. Only the two selected animals count as parents. The two companions add no charge and return with their partners. If a Boutique gerbil is expecting, its companion stays with it off the sales floor until delivery. The original retail price remains 30 gold for a pair.

Local verification passed 681 native checks across 42 suites and 26 browser checks. Native tests covered both groups together, separate burrows, cancellation and refund, exact treatment expiry, delivery at 25 days, one and four pups and reloads. Desktop and phone checks used disposable saves with display rotation off, a synthetic male gerbil form, actual Room G and Room H controls, a controlled outcome roll and a clock jump to delivery. They checked the increase from 30% to 45%, companion return, pup profiles and first pick. Evidence is in work/room-h-gerbils. Nothing was published.

## Register B · voluntary rabbit pair offers

The assigned owner may choose two compatible Room H rabbits from day 15 onward and request an offer from the Room A side of Register B. The Boutique pays 40 gold for the pair together if it needs two rabbits against the four-rabbit stock target. Staff recheck both animals, compatibility, owner, stock and unreserved funds at confirmation. Declining leaves money and custody unchanged. The same form-owner proceeds rule applies to each rabbit’s half of the offer.

Rabbits can come from Room E, their owner's carriers or both. Staff take any arriving rabbits down to E before listing them together. A single receipt records the two identities. They take the place of a pending supplier pair when applicable. The 80-gold retail purchase keeps both rabbits together through registration, collection and subsequent Room H visits. Dog and cat offer prices are unchanged.

Local verification passed 675 checks in 42 native suites and 20 desktop and phone checks. Disposable browser saves used a synthetic three-kit litter, an opening for two rabbits and display rotation disabled. The production controls covered companion selection, decline, reload, confirmation, registration, payment and handover. Native checks covered nursery, mixed and two-carrier intake, split proceeds, supplier replacement, refusal conditions and later travel together. Evidence is in work/rabbit-offers. Nothing was published.

## Room H · rabbit appointments

Rabbit appointments cost 300 gold for 180 private minutes. The same eligibility, ownership and approval rules apply to pets and active animal forms. The four original Boutique rabbits are female. An eligible customer rabbit or active form supplies the male. The game adds no male to the shop. Trixie escorts the animals and leaves.

Hazel travels with Thistle and Pepper travels with Pudding. A bonded companion stays in an adjoining sheltered burrow outside the pairing. The companion incurs no fee and takes no part in parentage or the outcome calculation. Both return together. Neither member of an expecting Boutique pair can rotate onto display or be sold until delivery.

The base chance is 30%. Room H applies each participant’s active Room G modifier at the end of the session. A successful pairing produces one to four kits after 30 game days. The saved outcome fixes the due time, traits and parentage. Existing pick order, nursery care, naming and collection rules apply. Kits have rabbit profiles. Register B now accepts eligible units across all animal categories.

Local checks passed on 668 native cases in 42 suites and 26 desktop and phone checks. The browser used test saves, a synthetic rabbit form, display rotation switched off, the actual Room G and H menu flows, a controlled outcome roll and a clock jump to the delivery boundary. A native test caught a carrier return problem when the player was also the escorted form. The corrected path keeps the carrier with the returning party until handover in A. Verification records are in work/room-h-rabbits. Nothing was published.

## Room D · adoption gallery

The polished concrete hallway retains the adoption photographs and its existing links to the sales floor A, register B and controlled office and stair route C. In D, open Adoption gallery in the Location drawer or type “Look at the adoption photos”. The hallway uses the game's text presentation of the photographs. No new image assets are generated.

Each completed Room C handover contributes one dated caption, newest first. Companions appear together with each animal's registered name and species. The date is the VR month and day at handover. The gallery reads existing receipts, without writing a second list. New receipts snapshot species. Earlier receipts resolve the original species from the saved profile. Owner information, price and payment details stay private. Reservations, payment holds, cancellations, boarding collections and unrelated transfers create no gallery entries.

Passed locally on 662 native checks across 42 suites and 30 desktop and phone checks. Browser checks used fresh local saves with automatic animal display rotation disabled and actual staff routes. The initial reload script targeted a hidden control. The corrected run opens the visible Location drawer and checks the typed command, room restrictions, both pet names, handover date and refund. Verification is in work/boutique-gallery. Nothing published.

## Pet Boutique · automatic care supplies

Sal orders each eligible business consumable at or below 25% of its starting quantity. For 30 uses the first qualifying whole count is 7. The order covers the gap to starting stock. On the same day Sal can amend a pending order as more is used. After the shipping cutoff the quantities stay fixed. Use after cutoff is reflected in the balance after delivery. A pending order prevents a second order for the same stock.

Care supplies join the existing next-day Boutique freight batch. Existing register funding, shared freight costs and staff schedules apply. A shipment can wait for funds or for Sal to receive it on the sales floor in Room A. A scheduled delivery by itself gives no items. Register B shows pending lines and delivery status. Sal can answer questions about care supplies.

* Habitat care covers individual habitat foods, bedding, cleaner and water conditioner.
* Room F covers shampoo, conditioner, coat treatment, dental treats, tool cleaner, gentle rinse and shed mist.
* Room G covers gloves, equipment cleaner, alcohol wipes, sedation gas, all seven treatment vials, sterile needles and sharps containers. The cabinet and issued stock count together. Fresh units and vials get distinct identifiers. At 25 remaining disposal spaces or fewer, one new 100-space container is ordered. Existing disposal and treatment records stay intact.
* Room H covers scent and room cleaning. Weekly laundry, reusable tools, animal intakes and personal items retain separate rules.

Local verification passed 619 checks across 40 native suites plus 16 desktop and phone checks with no uncaught browser errors. The browser used fresh saves with low inventory, 200 gold in the Boutique till and automatic animal display rotation disabled. One next-day delivery restored all four groups for a shared 18-gold freight fee in that scenario. A separate native visit used a replacement vial. A stale test assumed overnight coverage and sedation were absent. Its fixture now explicitly tests each unavailable dependency. The earlier run is superseded by boutique-supplies-v2. Evidence is in work/boutique-supplies. Nothing published.

## Room F · standalone nail trim

At Register B a customer can book a 10-minute nail trim for 25 gold. Terrence works in Room F using the grooming table and nail clippers. The trim needs a working tool-cleaning station and one dose of cleaner. No wash, coat or dental supplies, towels or washcloths are issued. Partial cancellation leaves used clippers for cleanup and creates no invoice. Payment at B after completion pays Terrence 20 gold and Sal 5 gold on the standard trim. Both the 80-gold basic and 160-gold thorough packages still include nail trimming. Existing rules for actual delays, pauses, work hours and body changes remain in force.

Local verification covered 581 native checks across 36 suites and 48 desktop and phone checks with no uncaught browser errors. Browser sessions used fresh Saturday test saves, automatic display stocking disabled, and the actual Terrence actor and room controls. Tests covered halfway reload, supply counts, payment replay and existing packages. Evidence is in work/room-f-nails. Nothing published.

## Room H · optional offspring sales at Register B

This supersedes the open offer and proceeds entries below. From day 15 the assigned owner may offer a dog or cat from nursery care or bring the collected animal in its own carrier. At Register B, approached from Room A, an associate quotes 100 gold for a dog (200 retail) or 50 for a cat (100 retail). The shop uses its original targets of four dogs and four cats. It checks availability and unreserved till funds again at confirmation. Declining is free and preserves ownership.

The assigned owner receives the payment unless the player who occupied a parent form and the separate owner of that form share the proceeds. Their shares are equal. The appointment record identifies both parties even after a form change. A share without a current wallet remains payable within the same save. No cross-save transfers. Confirmation moves the original animal and its records into Boutique custody. Staff take returned pets from B to E. A corresponding pending supplier order replenishes the carrier without creating a duplicate animal.

Local verification passed 398 checks across 20 native suites, two additional tests for next-day freight and stored form ownership, and 50 desktop and phone checks. Browser runs used a controlled conception outcome, clock jumps, a same-owner counter fixture, a stock vacancy and till funds. Results and scripts are in work/room-h-offers. Other species remain pending. Nothing published.

## Room H · growth, care and Register B collection

This supersedes the earlier pending growth and pickup status. The minute of birth begins day 1. The litter shares an adaptive nursery in Room E through day 14. From day 15 each animal has its own adaptive space and its assigned owner can name it or collect it from Room A at Register B. Day 30 begins the juvenile stage with developing adult characteristics. Day 60 begins adulthood. Stages use the original game-clock birth minute at home and in care. Parents, inherited traits, allocation and identity persist. No automatic sale, new fee or ownership transfer.

A staff member goes to B for registration. Naming alone leaves the animal in care. Collection reserves a standard secure transport, sends the associate with the transfer kit to E, and returns the animal to the owner at B. The owner must be there for handover. The same ID becomes an owned pet in inventory and can use boarding. The family records remain accessible. Uncollected animals keep receiving automatic care. Adult partners are checked against known parents and siblings. Supply purchasing, sale offers, proceeds, apartment interiors and other species remain separate.

Local verification passed 376 checks across 19 native suites plus 42 desktop and phone checks. Two additional tests covered insufficient transport stock, absence at handover and subsequent kitten daycare. A previous random test assumed a shop mother was always on sale after her return. The test now verifies her actual return and checks availability against conception. The browser used a controlled outcome and clock jumps. The collection test restored that family in a fresh counter fixture for the same owner. Evidence is in work/room-h-growth. Nothing published.

## Room H · offspring ownership and selection

The previous pending allocation status is superseded. A common owner receives the whole litter. Two private owners choose who goes first at the Room A counter and approve the same signed terms before booking. With a Boutique partner, the paying customer picks first. A single newborn belongs to the first owner. For larger litters, the family panel lists each newborn and allows the owner whose turn it is to choose by button or name. Choices alternate and persist. The Boutique takes the first available newborn in birth order on its turns. The last remaining newborn goes to the owner whose turn it is.

Earlier private bookings with no agreed order need both owners to record the same choice for their family. Earlier unbooked private requests without first pick must be withdrawn and made again. Selection records an owner on the original newborn without a new identity, charge, sale or physical handover. No new species, growth stages, prices, proceeds, apartment work or publication. Growth and handover rules remain open.

Verification passed locally across 19 native suites (373 checks) and 30 desktop and phone checks. The initial private-owner browser fixture used two female dogs, so eligibility correctly hid the selector. The rerun used a compatible pair. Browser checks use a controlled outcome, a clock jump and two owner identities in one test save. They do not verify networked play across separate saves. Evidence is in work/room-h-allocation.

## Room H · dog and cat pregnancies and litters

This entry supersedes the previous preview-only status for dogs and cats. Compatible adult dog pairs and cat pairs, including active forms, now use the existing 300-gold service in the local game. Room G modifiers apply once at session end. A failed roll leaves no pregnancy. A successful roll saves the parent identities, ownership, inheritance choices and litter size immediately. The game clock delivers once after 45 game days. The family panel shows the time remaining and, after birth, individual records for one to six puppies or one to five kittens. Pregnant forms stay equipped through delivery. A pregnant shop animal is unavailable for sale during that period.

Each newborn has a unique ID, provisional label, sex, birth minute, links to both parents and inherited characteristics. A single common owner is retained. If the parents belong to different owners, both IDs persist and individual allocation remains pending. The Boutique never sells a newborn automatically. Young are saved family records. Growth, transfer, eventual sales, proceeds and other species' lifecycle rules remain open. No residence changes or publication.

Local checks passed across 19 native suites (367 checks) and 20 desktop and phone checks. The browser used a synthetic active form, the real G and H controllers, a controlled successful roll and a jump to the delivery boundary. Native checks cover both species, both litter limits, a failed roll, clinical restrictions, reloads, ownership, full-moon replacement and the Trixie tick at delivery. Evidence is in work/room-h-birth.

## Room H · approved dog and cat odds

Eligible dog pairs and cat pairs each start at 30% per completed appointment. The same rule covers animals and active forms. The free preview projects each body's Room G effects at session end. One boost gives 45%, both give 67.5%, one reduction gives 15%, both give 7.5%, and a boost with a reduction gives 22.5%. Expired effects drop out. Sterilization blocks eligibility. Other species have no default. This supersedes earlier odds status and the earlier 40% test example.

Paid bookings remain disabled pending species and cycle eligibility, pregnancy or egg timing, form changes, litter size, offspring records, custody and sale terms. The original sheet's one and a half game months and restriction on removing a pregnant form remain proposals. Animal and form treatment parity does not supply those missing rules.

Automatic care supply orders share freight with the retail business. Weekly laundry remains separate. Room D now includes the adoption gallery. A final integrated Boutique review remains. Home installation of the pond and apartment interiors stay deferred.

Local verification passed 89 native checks in six suites and 14 desktop and phone checks. A Room G virility injection on Kibbles changed the preview from 30% to 45% through reload. A test-only offspring policy allowed the paid route to confirm that same result. No production pregnancy or birth was simulated. Evidence is in work/room-h-odds. Nothing published.

## Pet Boutique Room H · approved shared service and current runtime limits

The owner approved the full Room H proposal and specified equal treatment of animals and active animal forms brought to the Boutique. The same Room H matcher, price, timetable, private session, stock and return rules apply to both. Earlier descriptions limiting the room to humanoid clients have been superseded. A form remains associated with its actual living participant and current owner. Viewing and booking never create retail stock or transfer ownership.

**Production availability.** The room description, partner comparison, schedules, panel and eligibility messages are connected locally. The approved preview rule is enforced. No pair currently has both approved conception odds and an offspring lifecycle. All production pairings therefore remain preview-only or ineligible. A preview never reserves a participant or takes funds. No test probability is a game default. The full paid appointment was verified with an isolated test policy only. No birth, pregnancy timer, form lock, offspring ownership, sale or proceeds rule has been activated. These are the next decisions.

667 native and 24 desktop/phone checks passed locally. See PET-BOUTIQUE-ROOM-H-IMPLEMENTATION.md and the unified handoff for actual scope. Nothing published. Earlier Room H draft status is historical.

## Approved clinical effects and sterilization implemented locally

645 native checks across 40 suites and 28 desktop/phone browser checks passed, with zero uncaught browser errors. All7productionservices use body/form/animal-specific1.5/0.5modifiersfor7gamedays,persistentheat7days,half-intensityheat7days,andpermanentsterilization. Actual10/10/20/20sedationsequence:asleep10,effect40,awake60,thenactualnurseovernight09clearanceand500goldcheckout. Existing150/300quick/heatpricesunchanged. Actualstock/guards/interruption/recovery/reload/paymentverified;browserusesproductionadapters,notQAresults. Fullactualcontent in originalunifiedhandoff and PET-BOUTIQUE-CLINICAL-EFFECTS-IMPLEMENTATION.md. Evidence:boutique-approved-clinical-final;work/pet-boutique-clinical-approved/verification-summary.json. No standalonepregnancy/conceptionengine orautonomousmedicalstockreorderinvented. Nothingpublished;D10/D27unchanged. ClinicalincrementcompletebeforeH;nextroomHdesign. Earlier unapproved/unauthoredclinicalnotes superseded.

## Current weekly Prim and Proper laundry and Room G equipment

512 native checks across 35 suites and 50 desktop/phone browser checks passed, with zero uncaught browser errors. Friday18dirty-only dispatch via OnTimeDelivery;PrimandProperwash/steam;Monday10actualstaffreceipt ofsameitems. Cleanweekendcupboards/reserve remainavailable:128groomtowels,128washcloths,256treatmenttowels separately owned reserve;no refill on read. ExistingFclosedhamper collectionpoint retained. ThirteenGfixtures,propermedical lights,centralheatedtable,N/E/Wcounters,cabinets,sterilizationequipment,twoownerseats. Sixsealed labeledvials,30wrappedneedles,60wipes,100-capacitysharps. Nativepreparation/supplyuse/disposal/reload wired throughactualTrixie. Test resultadapterisQAonly;production clinicaleffects/doses/sedationprotocol remainunauthored. Existingprices/nurserules unchanged. Fullactualcontent in originalunifiedhandoff and PET-BOUTIQUE-ROOM-G-LAUNDRY-IMPLEMENTATION.md. Evidence:boutique-room-g-laundry-final-acceptance;work/pet-boutique-room-g/verification-summary.json. Nothingpublished;D10/D27unchanged. Nextroomdetail:H. Earlierlaundry-unimplemented/Gfixture-unbuilt notes superseded.

## Current approved Room F equipment and species-care implementation

502 native checks across 33 suites and 46 desktop/phone browser checks passed, with zero uncaught browser errors. Clear saved E/Fwindow grants vision both ways only;11business fixtures,54professional records including12washcloths and conditioner. Actual production Terrence collects admitted animals E,uses appropriate Ftools,returns original group E and stows kitA;once-only finite stock/reloads/custody verified. Existing80/160gold and completed-five-minute overage unchanged. Native and actual composer/browser paths share care controller. No automatic laundry/refill,medical effects or random illness. Full actual content in original unified handoff and PET-BOUTIQUE-ROOM-F-IMPLEMENTATION.md. Evidence:boutique-room-f-care-client-acceptance,work/pet-boutique-room-f/verification-summary.json. Nextroomdetail:GthenH;D10/D27 unchanged,nopublication. Earlier RoomFunbuilt notes are superseded.

## Current Room E design — adaptive nanotech;no fixed capacity

Owner-approved correction supersedes the earlier six-dog/four-cat proposal. Kennels adapt size/shape/interior dimensions to any animal,create overflow housing and compress their external footprint without reducing habitat. No fixed numerical guest cap. Compatible enriched natural small-animal communities need no mandatory separate play. Dog/cat play has separate access,airflow,drainage and cleaning gear. Smooth scratchproof sealed flooring and practical advanced appearance. Product is listed on the existing Technology Center sales/Erin office floor. Room,Sal and product public references wired;live boarding/resizing/care/overnight operations and prices remain unfinished. Current source-stable design/reference acceptance:206native checks across9suites and20desktop/phone browser checks,zero uncaught errors. Receipt:boutique-adaptive-kennel-design-acceptance;actual evidence work/pet-boutique-adaptive-kennels/verification-summary.json. Full current content in original unified handoff and PET-BOUTIQUE-ROOM-E-PROPOSAL.md. Prior room-table limitations below are historical where superseded.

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

Historical A/B checkpoint, since superseded. The next work at that time was Room C animal sales/registration/pickup;Room E guest services,remaining physical passes and unauthored clinical/reproductive/lifecycle systems remain. D10apartment layouts/interiors and existing residence assignments are unchanged.

## Earlier authoring history — supporting-detail approvals/unfinished components below are superseded above

## Next RoomAdecision — physical footprint and baseline habitat equipment proposal

RoomAis not complete. Approved are its purpose/access,clean-but-worn furniture,western rows/predator-prey screening,47named animal profiles,health/training baseline,fittings and all20internal dimension types. Actual measured room fit,habitat equipment and live containment/care/transfers remain unfinished. Existing118native/56browser approval evidence is historical verification of those components,not a current whole-room completion claim.

### Proposed physical allocation — new owner decision

RoomAusable interior:18mwide(east-west)×21mdeep(north-south),3.2mclear ceiling(about59×69ft). Western animal zone11×21m;eastern merchandise/visiting zone7×21m. This is a newly proposed larger room footprint,not a measurement recovered from the original diagram. The existing original A–D room links,north entrance,registerB/adoptionC/stairs graph and game schematic remain unchanged until actual design approval. No other room/building size is silently enlarged.

Thirteen rotating habitat positions retain every approved internal dimension:one each for dog,cat,snake,lizard,turtle,gerbil,hamster,mouse,rabbit,bird,plus three separate fish habitats. There is one selected actual occupant/group per appropriate non-fish category,not all47animals upstairs at once. Larger framed host bays can later configure the approved smaller species-specific habitat while empty;this is not permission to mix animals. Dog/cat are the front row;reptiles second;small mammals third;rabbit/bird fourth;aquatics fifth. All fronts face their designated viewing aisles;the agreed opaque screens/returns still separate predator/prey views.

Reserve1.5mclear viewing aisles and an uninterrupted1.5mnorth-south spine beside the western zone. The front handling recess includes a proposed staff-gated1.2×2.4mnon-slip ramp to the raised dog bay,clear of publicaisles. The proposed rear utility cabinet is1.5×2.7m,beside the aquatic row and outside publiccirculation. Bay footprints include0.1mframing allowance on each side beyond usable sizes;the approved one-foot base height and upperframe allowance fit below3.2m. Exact glazing thickness,door swing and access hardware engineering remain detailed design,not settled by this rectangle plan.

The eastern zone retains the two plastic chairs,short vinyl bench,laminate side table and wipeable metal/laminate merchandise shelving,with room for customer circulation. Floor/surfaces/windows stay clean;furniture retains modest wear. Product stock/prices are unchanged. Eastern fixture coordinates remain the next furnishing-layout detail within this proposed allocation.

### Proposed baseline habitat equipment — same design decision

Five independent aquatic filter systems(one per two turtle habitats plus neon,platy and koi habitats),with no shared water across species;two tropical heaters for neon/platy aquariums;independent koi aeration and pond-grade filtration. Reptile/turtle species receive dedicated thermostatically controlled heat/lighting,appropriate humidity monitoring and requiredUVB/basking equipment per species configuration. No wattage,UVB exposure,temperature setpoint or refill rate is invented here. Mammal/bird habitats receive actual hides,bedding/nesting/perches and feeding/water stations appropriate to the selected group. Utility feeds,drip protection,drainage and species-appropriate ventilation stay outside protected animalreach. No equipment stock or supplies are instantiated by this proposal.

### Current arithmetic check and limits

10rectangle/height/footprint checks pass:13framed bays fit this proposedwesternallocation without overlapping one another,the reservedaisles,ramp or utilitycabinet;approvedsizes/koiwaterunchanged;raisedheights fit proposedceiling. These checks validate this newly authored proposal only. They do not prove surveyed source-room fit,structural support for12000Lofkoiwater,door/escape geometry or actual predator-prey sightlines. Sourcephotos are not archived;the original five-foot scale annotation cannot supply missing measured geometry. No native runtime source changed on this turn,no owner save/animalmovement/equipment grant/publication,and D10 apartments remain deferred.

The next input needed is owner approval or changes to this new RoomAfootprint and baselineequipment proposal. It is not another request to approve enclosure sizes. After approval,the authorized next step is wiring/testing that room arrangement and baselineequipment,then completing the remaining actual animal-care/transfer requirements before claiming RoomAcomplete or moving toB.

## Earlier design history

## Current enclosure dimensions — owner approval recovered and verified

The owner already approved keeping the koi pond as a nice addition,and now explicitly confirms the complete enclosure-dimension proposal approved. No more explicit wording is required. All20internal size types are approved as previously drafted;no measurements changed. Koi remains4×2.5×1.5m internal,with1.2mwater depth(up to12000Lbefore displacement). The spoken25mwidth in the voice tail was erroneous;the original numeric design and current source remain2.5mwide. The foreign-language voice output did not change project language or design.

Approval status now reaches every individual animal profile,RoomLayout table/card labels,native Sal dimension replies and topic-sensitive AI facts. The established API/DOMkeys containing proposal retain compatibility but their status/text are approved. Saved ownership,groups,current individual care/training,finite stock/money and actualRoomElocations remain unchanged. Existing-save client reload verifies the approved koi dimensions and1.2mwater exactly.118native/6suites and56desktop-phone checks pass,zero uncaught browser errors;proof work/pet-boutique-enclosure-approved/verification-summary.json. Previous118/54dimension-design results are historical;these current checks verify recovered approval.

The underlying dimensions table remains unchanged below. Usable rotating display habitat footprints total44.98m²before1.5mclear aisles,screens,door swing,furniture,equipment and support structures. This approval establishes enclosure design,not a measuredRoomAfit or actual buildingloadcapacity. Live cage/door hardware,habitat utilities,animalcare/transfers,viewing/adoption and guestboarding execution remain unfinished. Actual47animal records remain downstairsRoomE. Apartment layouts/interiors remain deferredD10. Nothing is published and no owner save or paid AI call was used.

Next unfinished work is fitting the approved habitat footprints and circulation into a measured westernRoomAplan,then detailed equipment/live containment and care integration. The earlier request to approve dimensions again is withdrawn;it is not a new owner dependency.

## Earlier dimension drafting history — approval status superseded above;table measurements unchanged

## Current enclosure fittings approved;comfortable dimensions proposed

Owner approves removable opaque dividers,front-opening care panels,secure species-appropriate latches and screened vents,then requests dimension proposals based on the current animals and generous comfortable space. This approves the fittings;the20specific internal size choices below are new proposals,not retroactive owner-approved dimensions.

Fittings are wired into the existing Room Layout details,individual animal cards and bounded topic-sensitive Sal/native information. Removable opaque dividers seat flush and are reconfigured only with affected compartments empty. Retained-hinge front care panels have wipeable recessed edges;large bays have full-height staff doors. Positive staff-operated latches have secondary retention for snakes,small mammals and birds. Escape-resistant mesh and offset opaque ventilation baffles preserve both airflow and blocked animal sightlines. Aquatic construction is water-rated,with protected filter intakes;the koi habitat requires a dedicated load-bearing plinth. These are approved design specifications,not instantiated cage hardware or live opening/locking/containment controls.

All dimensions are internal usable length × width × height in metres. They exclude frames,the approved0.305m(about1ft)base height,external equipment and circulation. Substrate and water depths are explicit;water litres are geometric volumes before decoration/equipment displacement,not claims of actual filled water. The raised bases add to total installed height. Furnishing must leave the stated open movement/flight/swimming routes. No single small uniform glass box is used for every species.

| Animal / established group | Proposed internal L × W × H,metres | Occupants | Comfort / environmental allowance |
| --- | --- | ---: | --- |
| Biscuit · one small dog | 3 × 2 × 2.1m | 1 | Separate bed/retreat and toilet area,water and open turning/stretching space;regular separate walks/play remain necessary. |
| Mabel or Clover · one medium dog | 3.5 × 2.5 × 2.1m | 1 | Dry resting retreat,separate toilet area,water and unobstructed floor for movement;display time does not replace exercise. |
| Otis · one large dog | 4 × 3 × 2.4m | 1 | Accommodates the30kg Labrador with separate bed,water,toilet area and generous clear floor. Use this larger size for a rotating dog bay serving any of the four dogs. |
| One cat,including large-framed Nimbus | 2.4 × 1.8 × 2.4m | 1 | Raised perches,climbing/scratching,hiding retreat and separated litter,food,water and resting areas;retain clear floor. |
| One established gerbil pair | 1.2 × 0.6 × 0.8m | 2 | At least0.30m of suitable burrowing bedding,tunnels,chewing and a raised feeding/water area;solid uninterrupted base. |
| Waffles or Nutmeg · individual Syrian hamster | 1.2 × 0.6 × 0.7m | 1 | At least0.30m burrowing substrate,appropriately sized upright wheel,hides and separate sand/feeding areas;never combine occupied hamster habitats. |
| Comet · individual dwarf hamster | 1 × 0.6 × 0.6m | 1 | At least0.25m burrowing substrate,suitable upright wheel,hides and sand area;continuous usable floor space. |
| One established female mouse trio | 1.2 × 0.6 × 0.9m | 3 | Deep nesting bedding,multiple retreats,chew material and climbing enrichment with safe falls;space around food/water. |
| Copper · individual110cm corn snake | 1.8 × 0.75 × 1.2m | 1 | Full-body extension,covered climbing routes and multiple hides across a proper thermal gradient;retain free routes around furnishings. |
| Mochi · individual110cm ball python | 1.8 × 0.9 × 0.9m | 1 | Full-body extension,snug warm/cool hides,appropriate humidity,water and covered movement;large floor area is furnished rather than exposed. |
| Cinder · individual42cm bearded dragon | 1.8 × 0.9 × 0.9m | 1 | Basking and cool zones,UVB with appropriate safe distances,shade,hides and clear movement space. |
| Juniper · individual21cm leopard gecko | 1.2 × 0.6 × 0.6m | 1 | Warm/cool dry hides,a humid retreat,low climbing cover and a useful thermal gradient. |
| Pebble · individual10cm musk turtle | 1.5 × 0.75 × 0.6m;water depth0.35m,up to394L before displacement | 1 | Filtered swimming area with resting ledges,easy surface access and a dry basking platform with suitable lighting. |
| Sunspot · individual growing15cm painted turtle | 1.8 × 0.9 × 0.75m;water depth0.5m,up to810L before displacement | 1 | Long swimming run,strong filtration and fully dry UVB/basking platform;allow for adult growth rather than sizing only to the present shell. |
| One established rabbit pair | 3 × 2 × 1.5m | 2 | Room for successive hops,full stretching/upright posture,paired retreats with two exits,hay/litter and unobstructed ground space;separate exercise remains. |
| One established parakeet pair | 2 × 1 × 1.8m | 2 | Horizontal flight line kept clear of perches,distributed resting/feeding stations and species-safe enrichment. |
| Sunny and Luna · cockatiel pair | 3 × 1.5 × 2.1m | 2 | Clear horizontal flight path,wing/tail clearance and separated perches/food;screened staff entry reduces escape risk. |
| Established six-neon shoal | 1.2 × 0.45 × 0.5m;water depth0.42m,up to227L before displacement | 6 | Mature filtered planted tropical aquarium,shaded retreat and continuous swimming route;keep the six-fish shoal together. |
| Established three male platies | 1.2 × 0.5 × 0.5m;water depth0.42m,up to252L before displacement | 3 | Separate mature filtered tropical aquarium with planting,broken sightlines and separation capacity if chasing develops. |
| Dapple · juvenile koi with adult growth allowance | 4 × 2.5 × 1.5m;water depth1.2m,up to12000L before displacement | 1 | Pond-grade cool-water habitat with filtration,oxygenation,cover and a long clear swimming run. Adult growth and future compatible companionship require an actual pond plan;no additional koi is created. |

For a rotating selection with one habitat per non-fish category,using the largest appropriate dog/cat/reptile/bird option,and all three separate fish habitats,the usable enclosure footprints alone total **44.98m²(about484sqft)**. Proposed clear viewing/care aisles are1.5m wide in addition,with extra space for screened entrance returns,door swing,walls,filtration/supports and furniture. This is a geometric design allowance,not proof the existing western RoomAfootprint fits. The source has no measured current floor plan;do not scale down animals to force a fit or silently enlarge an existing room. The remaining room-fit decision follows dimension approval and actual floor-plan design.

The present rotation example still does not display all47animals simultaneously. Dimension types apply to the appropriate occupant/group and can inform later downstairs habitat design;they do not create29upstairs enclosures. All actual saved animals remain inRoomE. Snake full-body extension,cat vertical space,rabbit hopping/stretching,bird horizontal flight,burrowing substrate and species-specific aquatic water conditions are retained. Actual care,exercise,habitat utilities,stock use and animal transfer do not happen from reading a plan. No thermal/UVB dose or building structural capacity is claimed tested. Dapple remains the single juvenile koi;adult growth and actual future pond companionship require a separate real pond plan,no extra koi is generated.

Verification:118native checks across6suites and54desktop/phone browser checks pass,zero uncaught browser errors. All47individuals map to appropriate proposed dimensions/occupancy,existing groups and actual locations remain unchanged;all20types and fittings render in the existing responsive RoomLayout/details and individual fish cards. Production Sal AI packets for general/specific dimensions,fittings and fish fit unchanged scene/transport limits and are read-only. Missing/sold records,guests,ownership and saved supplies are preserved through reload. The phone layout was visually inspected. An unused implementation caveat was removed from the game-facing fittings text after those checks;final browser verification is retained separately. No publication,owner-save use or paid AI call. Apartment layouts/interiors remain deferredD10. Original unified project handoff contains this complete current proposal.

## Earlier layout/verification history — current dimension proposal above supersedes undesigned-size wording

## Current western display layout and fish addition — approved, wired and verified

The owner specifies western Room A displays in rows,with dogs/cats in front facing the entrance/front windows,and no predator/prey sightlines. Latest fish correction replaces the proposed betta,then goldfish,with koi. The accepted selection is six neon tetras,three male platies and one juvenile koi:10fish,47total retail animals,11categories and29primary downstairs housing references. No betta or goldfish was instantiated. Existing37identities,health/training overrides,ownership and guests are preserved.

Current row specification,front/north to rear:

1. Dogs and cats,in separate compartments,facing north toward entrance/windows.
2. Separately screened snakes,lizards and turtles,fronts facing their dedicated viewing aisle.
3. Protected gerbil,hamster and mouse habitats,facing a protected prey aisle.
4. Protected rabbit and bird habitats,facing the protected prey aisle.
5. Screened aquarium row:separate planted tropical neon-tetra aquarium,separate planted tropical platy aquarium,and a separate large filtered cool-water koi habitat.

Merchandise remains east. Clear plexiglass viewing fronts face their designated aisles. Opaque sides,backs and group dividers,full-height row screens,opaque end returns and offset screened aisle entrances block cross-category animal views in the layout specification. This includes dog/cat/reptile predators,not just snakes. Ventilation must remain species-appropriate and unobstructed without introducing sightlines. Animals do not gain permission to share a habitat/play area from a category or row;only actual compatible familiar groups share. Hamsters/reptiles remain individual. Matching modular frames and bases about one foot above the floor do not imply identical enclosure dimensions or environmental needs.

Species-specific requirements are shown on individual cards:appropriate substrate,hides/resting/enrichment,water/filtration,thermal conditions,humidity and lighting. Reptiles retain their individual species requirements. Neon tetras stay in their established six-fish shoal;three male platies require monitoring for chasing and separation capacity. Koi remains separate from tropical fish;Dapple is about12cm now,commonly60–90cm adult,and needs pond-grade filtration,oxygenation,swimming space and a suitable long-term pond with compatible koi companionship. A small domestic aquarium is not permanent koi housing.

The logical layout is wired into the actual Room Layout drawer,Room A prose,individual cards and topic-sensitive bounded Sal facts/replies. This is an approved schematic specification,not measured geometry,ray-traced visibility or a completed habitat simulation. All47saved retail records currently remain downstairs E. Existing-save fish addition is one-time and never refills deleted/transferred fish after its migration marker. No owner save was used. No animals were moved,fed,washed,adopted or booked by these edits. No aquarium equipment was granted and no automatic daily fish transfers were authored. Actual upstairs/downstairs aquatic holding/transfer arrangements remain part of unfinished live husbandry work.

Verification:112native checks across5suites and32desktop/phone browser checks pass,zero uncaught browser errors. Covers five-row rendering,front orientation,screening specification and incomplete-barrier rejection,all47profiles,individual fish details,existing-save migration/reload/non-respawn,ownership/guest preservation,Sal context/read-only state and unchanged AI limits. Native tests validate logical specifications rather than real measured sightlines. An initial layout test caught missing context for “Can snakes see the mice?”;keyword coverage fixed. Initial browser test caught oversized AI scene after expanding the room description;compact864-character room prose fixes it without dropping the full layout/card data or raising limits. Original failed logs retained. Proof work/pet-boutique-display-layout/verification-summary.json.

The next physical-case detail draft is removable opaque dividers and front-opening staff care panels,with species-appropriate secure latches and screened vents. This draft does not authorize animal occupancy;measured dimensions,physical fit and detailed equipment/access hardware remain undesigned. Live animal care/display transfers,viewing/adoption and guest boarding execution remain unfinished. Existing staffing/display-hour coverage gap remains;no shifts changed. Apartment layouts/interiors remain deferred D10. Nothing committed,pushed or published.

## Earlier design and verification history — superseded where different above

The owner’s priority is finishing the boutique rooms. Preserve approved layout/service work;review physical detail and missing room functions without creating a new universal template. The targeted search did not locate a separate fixed location-template file in this checkout. The owner explicitly selected Room A’s purpose/access first,then approved the existing layout and clean-but-worn furnishing direction. The owner continued from the proposed simple furniture pieces into matching raised modular display cases;these are now part of the authored appearance. Exact enclosure dimensions,count,dividers/access configurations and remaining finishes still need design.

| Room | Established/current support | Remaining room-design or service work |
| --- | --- | --- |
| A — store,displays,visiting | Public retail;merchandise right,displays/visiting left;08–12/16–20display periods;actual retail stock;approved modest worn seating with swept/dust-free floor and clean glass/windows | Matching modular cases raised1foot,sturdy plexiglass and animal-appropriate vents approved. Set actual module dimensions/count and divider/access arrangements;remaining finishes and actual visiting animals/interaction service remain unbuilt |
| B — register | Actual retail/grooming payment;approved injection package rates;native clinic checkout supports an actual Sal/Trixie cashier after clearance | Physical counter/equipment/finishes/details still need room design;actual clinical effects/stock remain separate |
| C — adoption office/stairs | Native connected stairs;source desk/chairs;registration/naming/pickup purpose | Physical office layout and real adoption/registration/naming/custody workflow remain undesigned |
| D — hallway | Actual connecting route;source polished concrete and successful-adoption photos | Interactive adoption captions linked to completed handovers |
| E — kennels/play | Actual sublevel room graph;source expandable smart kennels and play/overnight concept | Actual business kennels,occupancy/boarding/custody/care/utilities and full room detail remain unbuilt |
| F — grooming | Real Terrence actor,approved timed packages/prices,finite stock,cleanup/pause/cancel/payment | Complete physical-room/furniture/fixture review;do not relabel all boutique completion from working grooming |
| G — treatment/observation | Approved nursebot portrait and charging station;native actual monitoring/emergency staff response/09:00clearance/report/cashier paths supported | Actual clinical effect/medicine/dose/starting stock,sedation and treatment-specific native medical/clearance protocols remain unauthored;remaining room fixtures/physical details need review |
| H — reproductive-care room | Native arranged-service route and source room purpose | Full physical amenity design and reproductive/pregnancy/lifecycle/form-return rules remain future service work;no automatic mating,pregnancy or form lock |

## Historical design decision · superseded by the integrated review

37animal quantities/grouping plan is owner-approved. All37have newly authored distinct names/species/appearance/temperament/care profiles and finite retail identities,with26downstairs housing references. Actual category/animal cards and Sal facts pass169native/50browser checks. Profiles are public information;actual display movement,care,viewing/adoption and habitat occupancy/control remain unfinished. Full roster PET-BOUTIQUE-INDIVIDUAL-ANIMAL-PROFILES.md.

Owner confirms guest daycare/overnight purpose persists inRoomE. Nadia’s existing Dart stays the same owned animal,never part of retail stock. Actual extra guest capacity/prices/check-in/out/handler custody remain unbuilt.

Next proposed RoomAconfiguration:three larger joined display bays for dogs,cats,rabbits,and seven species-appropriate habitat positions for the remaining categories. Exact sizes/fittings and any guest capacity need actual room design. ApartmentD10unchanged;no whole room/boutique/NPC completion.
