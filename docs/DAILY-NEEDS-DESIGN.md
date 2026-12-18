# Daily Needs — owner-supplied schematic

## Source and status

Owner supplied the handwritten Daily Needs sheet in the current conversation, after Going Out of Business and Groceries Aplenty. It includes connection diagrams, furnished plans for two levels, descriptions A–F, hours, manager, merchandise and four quest concepts. The image is visible in chat; no original local image-file copy has been saved or claimed. The sheet is the design source. The local client now supports Room A entry and exit, calling Alia to the register and temporary checkout closure. Purchases, research mechanics and quests remain open.

Existing overworld **reference66**, coordinate **(-1,2)**. Preserve the location identity and surrounding routes.

## Orientation and entrance

**The drawing is rotated relative to a conventional north-up plan:** north is on the page’s right, south on the left, west at the top and east at the bottom. The sheet explicitly describes entry **from the north**. Do not convert its page-top into geographic north or place a new exterior doorway merely because a rectangle touches another room.

The cherry canopy, plaza paving and lanterns continue from the Central Hub. The public floor wraps around Register B. The counter joins the window end of Room C’s wall. Its right end stops short of the staff door so the threshold and staff aisle stay clear. The staff connection runs through C to the stairwell. D links the six separate testing cells to F. This arrangement follows the latest owner directions.

| Area | Name | Recorded connections / level |
| --- | --- | --- |
| A | Store entrance / sales area | North exterior entrance; B; ground floor |
| B | Wraparound register | A and C on the ground floor |
| C | Private staff room, oak water barrel and stairwell | B on the ground floor and stairs down to D |
| D | Cell corridor | Stairs to C, six individual cell doors and F |
| E ×6 | Testing cells | Each connects separately to D; three east and three west |
| F | Research room | D; downstairs |

Alia leads an invited guest through the staff side of B without giving independent access to that room. Personal invitations end at the shop floor. Quest and trust requirements for the lower level remain deferred.

## Hours, manager and advertisement

Hours: **Monday–Sunday, 24 hours “mostly.”** The qualifier is source text and means exceptions remain undefined; do not erase it, fabricate exact closures or assume uninterrupted staffed coverage.

Manager: **Alia**, a **former royal slime guard**. See [Alia’s NPC record](ALIA-NPC-DESIGN-DRAFT.md) for subsequent owner decisions. Daily Needs is her primary residence. The Slime Queendom is a matriarchy. Every royal guard and resident of the Slime Queen’s domain is female. Record the former role without inventing current royal authority, hive affiliation or relationships.

Advertisement, lightly punctuated: “Come on in for all your daily needs! All the stuff you need, just be sure to properly dispose of your waste! – Alia.” This is public copy; the basement research is not automatically public knowledge.

## Ground-floor descriptions and merchandise

**Room A.** The north entrance opens onto a panoramic view of a modern convenience store. The glass frontage and polished terrazzo frame Register B. Two illuminated Homehand bays are on the left. Low replenishment shelves curve to the right with fatigue, hunger and bladder supplies. Around the bend, the open personal care aisle is out of the initial view and visible from the counter. Keep the public loop and approach to the chime clear.

**Owner use.** Alia already paid for the stock and its delivery. Her occasional personal use deducts one available unit from `world.dailyNeeds.stock['protein-bar']` with no payment, sale, receipt, delivery or player transfer. The serving record identifies owner use. New saves have 50 of each protein bar flavor. Older counts and explicit zeros are preserved.

**Room B.** The wraparound checkout gives Alia a clear view of every public aisle. Customers stand in A. Spark and Settle stay behind the counter and require staff service. Keep the working lane to C clear of stock and customers.

**Room C.** The full 50-gallon oak barrel supplies fresh, clean water. The water is refreshed daily. Standby android bays sit clear of the stair landing. An invited player can inspect the locked stair door and return to A. There is no guest route down. Alia needs no sleeping quarters or conventional laundry.

Sheet’s sales headings:

- Fatigue / hunger / bladder restoratives.
- Male and female domestic bots.
- Male and female intimate toys.
- Specialty lubricants (sheet wording: “specialty lubrications”).

The working catalogue and merchandise controllers define the quantities, prices, effects and android tasks. Prices and effects remain tunable.

## Disposable items in VR

A player can select Dispose in Items or type “drop my sealed pouch” or “drop my empty cup.” Dropping removes one disposable from inventory immediately. Digital fragments remain in the room, fade as game time passes and vanish five game minutes after the drop, even across midnight, a reload or a long time jump. No collection service, physical bin or pickup job is needed. The local display reveals only the fragments and their remaining time.

The same rule applies when clearing a disposable office setting, discarding an office cup or replacing a previously used hygiene product. Old sealed pouches remain usable. Full drinks and reusable dishes retain their usual actions. Completed serving transactions retain their records to prevent duplicate use. Clinical supplies handled in dedicated sharps containers remain on the existing clinical accounting path.

## Restricted sublevel

The public shop, Room C guest access and the locked staff route retain their existing boundaries. The private records live at world.dailyNeeds.sublevel. A save without this record receives the opening arrangement once. Existing records keep later changes, including empty containers or a vacated cell.

### Room D — Corridor

D has the low ceiling and poured concrete of a bunker. A slow drip at the midpoint sends rings across a shallow puddle. A few more puddles catch the light along the edges of the clear passage. Keep the lighting practical and the dampness confined to the corridor. A secret entrance belongs to the future shared sublevel tunnel design. Its position, destination and access remain undecided. There is no route or hint in the current game.

Eight extra-large oak barrels stand full of fresh, clean water in two groups of four on the wide stair landing, before the first pair of doors. All six approaches stay clear. They are separate from Alia’s barrel in C and from merchandise. Walking north from the stairs toward F, Alia passes E1 and E4, E2 and E5, then E3 and E6. The western bank is on her left. Control clamps, shock collars and shock batons belong beside the doors. No use of this equipment is scripted.

Alia checks each door’s security, occupancy, temperature and delivery status when passing through D. The six airtight, watertight doors and sealed delivery slots prevent a slime slipping through. There is no customer route through them.

### Rooms E1–E6 — Testing cells

Each cell stays dry. The back wall is solid nonporous rock. Air moves through extremely narrow independent vents above the sealed front wall. The vents keep the air moving without providing a route out. The corridor panels track airflow separately from door security.

Each has a welded cot, toilet, delivery slot, battery light bars, smooth hardened concrete and external temperature control. The five other cells start empty. E6, the northeastern cell, holds one of Alia’s closest friends. She is still a Royal Slime Guard with her own control parasite embedded and linked to the Queen. If free to leave, she would return immediately to the Slime Queendom and report that Alia is free. Alia risks keeping her here to protect her and find a way to free her safely.

The two guards are sisters of the same genus and almost indistinguishable. The friend shares Alia’s translucent aqua form, dark teal waves and amber eyes. Alia alone carries the old scar.

The saved occupant has a stable identity for later development. Deferred item D69 reserves the name and fuller backstory for the owner before developing this character as an interactive NPC. No escape, extraction or quest has been triggered.

### Room F — Alia’s private office and study

The room contains a desk, computer, research notes, workbench and six large containment cylinders. Five are occupied, one specimen each. The first holds the control parasite dislodged from Alia in an accident while she fought her friend. The other four have no assigned origin. The sixth is empty and reserved for the parasite still inside her friend. Cylinder numbering is an implementation choice.

Keep the office quiet and orderly. Grey monitor light falls over a tidy stack of papers and an open notebook. Alia has struck through the same line three times. She puts her pencil down and covers her eyes for a moment before returning to the test. Long shadows from the cylinders give the room its unease. Avoid theatrical horror lighting.

Each specimen is roughly the length of a middle finger and has a dusky cigar-shaped core with a pearl sheen and eight long, wormlike tendrils. As a visual choice, two tendrils on Alia’s former parasite end in frayed tips. In a guard, the tendrils wrap around the equivalent of the cerebral cortex, reach slightly inward and curl around the upper cervical region. The connections can be injured even when the slime has no visible skeleton or brain.

Once per working night Alia stops in D outside E6, checks the seal and airflow and observes her sister without opening the door. Her sister sees her coming. Alia cannot rely on the surprise that freed her during combat. She records the visit in F and reviews a computer test on a stored extract for clues to safe separation. Calls upstairs interrupt the work without starting a second visit. Sedation trials, removal and rescue belong to later quests.

Alia studies control, communication and safe removal. The current routine selects one sealed, occupied cylinder each work night and resumes the same notebook entry after a service interruption or reload. This cadence is provisional. The records make no claim of successful communication or removal. The work, occupants and accident remain private until later story events.

## Existing confirmed cross-location dependency

On her existing ten-minute return stop after an all-night outing, Tits pays from her own wallet for one available Second Wind drink (12 gold, 35 fatigue relief). Her fallback is an affordable Trail Spark bar (9 gold, 20 fatigue and 10 hunger relief). Any stocked flavor qualifies. Payment moves one unit to her inventory, records the sale at Register B and checks replenishment. She consumes it a minute later. Rested returns, unavailable service, sold-out shelves and insufficient funds give no free item or recovery. Her ordinary fatigue buildup continues.

## Four quest concepts — not active quests

| Risk as marked | Title transcription |
| --- | --- |
| Very Dangerous (older risk wording crossed out) | I don’t even have sides, but you found the bad one |
| Dangerous | No five finger discount, if you don’t have fingers |
| Risky | Can you man the register for me? |
| Safe | Hiring: Restock specialist |

Titles use readable punctuation. The exact corrected top risk is **Very Dangerous**. No quest is accepted, activated or assigned a reward by this transcription. Employment/pay, replacements, research consequences and any transformation/control rules remain separate design work.

## Completion checklist and next implementation boundaries

The shop uses the shared scene, navigation, inventory and relationship systems. Staff routes run through the internal floor plan in daily-needs.js. The public room adapter exposes A and an invited return from C. Alia can move between F and B via D and C without revealing the sublevel to customers.

The six locked cells have distinct identifiers E1 through E6. E1–E3 line the west side and E4–E6 line the east. Door fixtures remain beside the doors, leaving the aisle open. In F the six individual tanks and the desk leave a clear path to the exit. The opening occupants are defined above. Research outcomes, quests and player unlocks remain deferred.

## Approved artwork and privacy

The 24 approved images use the Hub’s 07:00 and 19:00 phase boundaries. Outside and A follow the player. View Register B shows the customer’s perspective without moving them out of A. C requires an active invitation. The seven cell and corridor views plus F remain reserved for later access. Alia’s route never selects the player’s image.

Upper-floor characters in A, B and C cannot hear conversations from D, E1–E6 or F. The service chime is a separate call signal. Alia must return upstairs to join a counter conversation.

Overlapping cameras cover all angles of Room A, including the entrance, display bays, aisles, coolers and customer side of the register. In F a small silent inset on Alia’s computer lets her monitor the sales floor while studying. The game represents recordings as a rolling history of the last 64 visual events per save, including selections, returns, purchases and exits. Playback is for Alia in F. No dialogue, item names, private-room records or real video enter that history. An abandoned basket flags the departure for her next review and transfers no stock or gold. It does not trigger an accusation. Theft attempts and consequences have no separate authored rules.

## Owner clarification — Alia knows Tits’s needs

Tits already knows the store’s stock and needs no introduction to it. Alia is well aware of Tits’s needs, including the established Daily Needs fatigue-recovery dependency. Preserve this existing familiarity when designing Alia, Tits’s visits and the shop’s service dialogue. The owner explicitly defers the detailed arrangement to the Daily Needs design pass; no particular product selection, quantities, prices, discounts, credit, free supplies or automatic transaction is established by this clarification.

## Charity’s pre-coverage fatigue help — owner addition

Before coverage, a player can ask Charity about her fatigue in person or through Customer service at Cherished Touch. The same player can bring one paid Second Wind or Trail Spark of any flavor. Accepting her reimbursement transfers the purchase price from her own wallet and awards +3 relationship points. Declining the payment awards +6 total. Both follow the normal relationship cap. If she is short on gold the player may return later. There is one request per player across appearances and reloads. Charity uses the serving if tired or saves it until the full fatigue relief would apply.

## Invited visits to Room C

The live layout follows the owner's revised room labels. Customers use A, Alia operates the register from B, and C offers privacy behind a closed door. A guest at +75 or higher can accept Alia’s personal invitation during a date or after affection during a later visit. This exception expires on return, departure or loss of eligibility. It grants no independent entry to B or the lower level.

Checkout stays open. Alia returns to B to serve A while her guest waits in C or leaves. She returns when service ends. A chime alone holds her for one game minute. A customer at the register holds her until they leave.

## Shop stock and service

The saved shop record uses stock for shelf quantities, reserveStock for delivered units waiting to be shelved, lastCount for a dated snapshot and lastRestock for the latest movement. These counts belong to the shop. Moving units leaves the till, sales, player funds and personal inventory unchanged. Neither the default count nor an empty reserve creates products. See the [catalogue and reorder thresholds](DAILY-NEEDS-MERCHANDISE-PROPOSAL.md) for opening quantities and delivery timing. Checkout uses the catalogue prices and draft effects. At payment the shop verifies the basket revision, Alia’s availability, location, stock and funds. It records the sale in the shared retail ledger and the itemized receipt in the shop record. A player can reload an unpaid basket. Leaving cancels it.

## Inventory drawers

Items contains a collapsed Consumables drawer alongside Forms, Cursed Objects and Items. Each entry uses the same expandable row as other equipment. Matching supplies stack and multi-use packs show remaining servings. Served food and drinks, restorative eggs, dog snacks and the guard vial also belong here. Empty containers, trophies, packaged androids and reusable devices stay in Items. The bottom bar is unchanged. Combat uses its own controls and charges one Main action for a restorative, including the Easter egg.

A real customer at Register B takes priority over shelf work. A scheduled visit by Tits can bring Alia to B even while the player is elsewhere. This does not create a player introduction, disclose a private order, or record a purchase.

## Arousal restoratives during infection

Settle and other arousal-lowering restoratives have no effect during incubation, progression or in any bimbo variant. The restriction follows the player across forms during infection. If a cure leaves the transformed baseline intact, that body still has the restriction. Mere exposure is insufficient. Blocked Settle use spends no time, item or action. The Easter egg keeps its Health, Stamina and Resolve effects and leaves arousal unchanged. Spark and ordinary needs supplies keep their existing rules. Alia can explain the general restriction without identifying anyone’s condition.
