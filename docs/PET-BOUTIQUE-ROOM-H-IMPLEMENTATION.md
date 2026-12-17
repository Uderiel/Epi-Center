# Pet Boutique Room H · approved shared service and current runtime limits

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

## Room G injections applied to Room H · form-specific verification

Room H now shows the treated form’s projected fertility or virility multiplier at the selected session’s end, even in a free preview. It distinguishes expiry by that minute, active heat effects and permanent sterilization. Only a participant’s own form and owned animals show individual treatment details. The final calculation rechecks the same Room G recipient key at completion. Each applicable multiplier applies once. Heat affects cycle conditions, and sterilization blocks the booking. No new species odds or lifecycle rules were approved. Paid production visits remain unavailable pending those rules.

Verified locally with 63 native checks across four suites and 10 desktop/phone checks. The active canine form received a Room G virility increase via Trixie’s actual service. After checkout and reload the ordinary Room H preview showed ×1.5. A test-only 40% baseline then resolved to a 60% chance on both viewports after another reload. No test baseline entered the game. Native tests also covered both directions of fertility and virility, the seven-day expiry boundary, heat, sterilization and unrelated bodies. Evidence is in work/room-g-h-injections. Nothing published.

The owner approved the full Room H proposal and specified equal treatment of animals and active animal forms brought to the Boutique. The same Room H matcher, price, timetable, private session, stock and return rules apply to both. Earlier descriptions limiting the room to humanoid clients have been superseded. A form remains associated with its actual living participant and current owner. Viewing and booking never create retail stock or transfer ownership.

**Production availability.** The room description, partner comparison, schedules, panel and eligibility messages are connected locally. The approved preview rule is enforced. No pair currently has both approved conception odds and an offspring lifecycle. All production pairings therefore remain preview-only or ineligible. A preview never reserves a participant or takes funds. No test probability is a game default. The full paid appointment was verified with an isolated test policy only. No birth, pregnancy timer, form lock, offspring ownership, sale or proceeds rule has been activated. These are the next decisions.

### Route and private habitat

The room remains on the sublevel with a single entrance from E. An offset entrance screens the four-by-four-metre vestibule. A three-metre opening leads to an adaptive twelve-by-twelve-by-six-metre chamber with two separate retreats. Saved internal clearance expands to meet actual body needs. The text-based environment uses species settings for dogs, cats, rabbits, small mammals, reptiles, turtles, birds and fish. Status is visible externally, private activity is not. The implementation uses the established Location drawer, room descriptions, clock and typed actions. There is no 3D renderer or spectator feed.

At A’s side of Register B the customer reviews the pair. A shop partner remains the same individual. A privately held guest must be offered by its registered owner to be listed. The other owner approves a specific appointment and can withdraw. Names, exact identities, owners, time, scent selection, policy and terms are retained. The same player in a form must agree personally. An unequipped item is not a participant. The other-owner test uses two identities in one disposable world. There is no invented cross-save messaging system.

For a pair with a registered policy, Trixie takes the case at B, gets the transfer kit in A, follows D and C to E, gathers the pair and escorts them into H. She leaves before settling or private time and can work in G. Appointment transfer steps yield to actual clinical work. The example windows remain 10:40 and 14:20 Monday, Thursday and Friday, 09:30 and 13:45 Saturday and Sunday. Check-in is 25–40 minutes before start except for the weekend afternoon window, where it is 60–75 minutes early to allow escort before the 13:00–13:30 break. Availability depends on actual staff, supplies and preceding work.

### Clock, payment and clinical link

Settling takes ten minutes or five with the optional scent. The private period is 180 game minutes. One charge is spent on emission, one cleaning cycle on vacancy, then a ten-minute reset. Business stock begins at 30 scent charges and 40 cleaning cycles. There are 32 reusable retreat covers for dogs, cats and rabbits. Used covers join Friday pickup and Monday return with the existing laundry service. Automatic replenishment of H consumables has no supplier terms yet.

Register B holds 300 gold for the appointment. Completed service settles once through the existing split of 240 gold for Trixie and 60 for Sal. Cancellation before completion releases the hold once. Return follows actual custody. Shop animals resume availability without generating replacements. Boarding retains the same stay, and missed play is postponed. A visiting animal waits in E if its owner is absent and can be retrieved at A.

The Room G staffed counter recognizes an eligible active adult animal form for its own treatment. G effects stay on that body. H reads existing modifiers at the outcome boundary, applies each multiplier once and caps the result at 100 percent. A valid policy must supply the pair baseline, compatibility and cycle checks, disclosed terms and outcome resolver. It receives snapshots. The outcome receipt is retained through reload. Sterilization, pregnancy, conflicting care, incompatible pairs, known close relatives and unknown maturity prevent booking. Existing Room G prices and sedation remain unchanged.

### Verification

667 native checks across 41 suites, including 22 focused Room H checks. 24 desktop and phone checks with no uncaught browser errors. Each viewport tested the production preview before registering a disposable QA-only policy. Paid checks covered a purchased animal identity and an active Kibbles form, real staff movement, private time, reload, once-only supplies, completion, return, one receipt and viewport width. Native checks also covered owner decisions, interruption, refunds, custody, deferred play, weekly covers, actual G-to-H effect transfer, expiry and weekend coverage. Browser guests are disposable fixtures. No live model testing, owner saves, publication, commit or push. D05, D10, D24 and D27 remain separate.

Evidence is in work/pet-boutique-h/verification-summary.json, native-results.json and browser-results.json. Runtime receipt is boutique-h-approved-acceptance. Source is rebuild/hub/pet-boutique-room-h.js and pet-boutique-room-h-ui.js with the existing Boutique, clinical, staff and care adapters.
