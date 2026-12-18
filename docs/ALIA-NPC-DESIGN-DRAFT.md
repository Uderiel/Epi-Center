# Alia • Daily Needs

## 1. Identity and lifecycle — owner decisions

Alia (npc:alia) is an independent female slime, 25, manager of Daily Needs and a former royal slime guard. Daily Needs is her primary residence. She needs no sleeping quarters. No additional address, surname or form linkage has been established. Store hours do not establish Alia's personal shifts. Customers can speak to her at checkout while staying in A. Staff circulation and lower-level access follow the [Daily Needs record](DAILY-NEEDS-DESIGN.md).

The **Slime Queendom** is a matriarchy. Every resident of the Slime Queen’s domain and every royal slime guard is female. Most guards are young. Alia’s earlier service confers no established present royal authority. She already knows Tits’s fatigue needs. Tits is familiar with the stock. That familiarity is private and establishes no price or sale.

Alia maintains a tall, athletic humanoid shape through control of her density and contours. At her usual density she is about 146 pounds and stands 5 ft 7 in. Her broad humanoid feet are US women’s size 8 with moderate arches. The complete approved appearance is recorded in [Alia’s appearance sheet](ALIA-APPEARANCE-PROPOSAL.md). Her translucent gel is a clear aqua blue, with extra transparency along its edges. Her eyes are golden amber. Long, dark teal waves of aqueous slime form her hair, with translucent strands reaching her lower back. A brownish, scar-like discoloration wraps around the base of her cerebral cortex and curves slightly up the back of her head. The cause is recorded in the restricted author notes and stays out of public dialogue. A ripple through her shoulders or hair can betray surprise. Her low contralto has a faint liquid resonance. Her anatomy is exclusively female, recorded privately. All 24 appearance fields are recorded in the shared catalogue.

**Approved portrait.** The owner approved the downloadable 1024 × 1536 PNG with flowing dark teal hair formed from slime, golden amber eyes and a shopkeeper silhouette shaped from Alia’s own gel. The shared “Look at Alia” control displays `rebuild/hub/assets/character-art-review/alia-v1.png` when she is visible. This is the approved downloadable recreation. Its SHA-256 is `d8e0fd8fd0e7e3a87dec6d925f2a157e90dd4abe0f0569fb73bfc046e22f8939`.

## 2. Character and voice — approved with owner corrections

Alia is friendly, animated and observant. Free of the constraints of royal guard doctrine, she enjoys talking to customers and letting her happiness show. She’s also a little reclusive. She can delight in a long conversation across the counter and happily spend an evening alone.

She remembers regulars, keeps purchases discreet and values dignity, discipline and keeping her word. She wants Daily Needs to be a place where people can ask awkward questions without rehearsing them first. She is very unlikely to disclose the reason for the discoloration on her head. Seeing the marking reveals no history or quest access.

In serious trouble or combat she can switch quickly to calm, rational leadership. She helps people regain their focus, finds out what they actually saw and recommends a useful next step. She can stay in command a little too long after the danger passes. Ordinary hesitation gets patience. She worries about making people feel inspected.

Her low, smooth contralto has a faint liquid resonance. Her ordinary speech is lively and relaxed. She draws out the last few words of a joke, gets formal when irritated and speaks in short, measured phrases in a crisis. Off duty she enjoys telling a long story with a good punchline. Her humor is dry and competitive. She may save a comeback until she hands over change.

Examples illustrate delivery. They establish no past transaction or emergency.

- First visit — “Take your time. If you’d rather point than say it out loud, that works too.”
- To Tits — “Oh, hey, Tits! How’s your day going?” No stock tour or assumed order.
- Asked about the mark — “Oh, that? I’d rather keep that one to myself.”
- Frightened visitor — “Look at me. Take a breath. Where did you last see it?”
- Challenged about her advert — “You remembered every word. I’d say it’s working.”
- Asked about someone else’s order — “I give you the same privacy I give her.”

The shared dialogue builder uses the 14 character rows in rebuild/hub/alia-character.js. Earlier dialogue-only tests used a stand-in. Daily Needs now registers Alia at the sales counter on site. Actual peer visits, stock, purchases and the full shift routine remain separate work.

Alia identifies firmly as a royal slime guard. She left the Queen’s service, but the identity remains hers. She corrects anyone who calls her a water nymph, even on repeated questioning. Replenishing with fresh water does not bind her to a lake, spring or any particular source.

Alia is on good terms with Charity. They value the freedom to choose. Alia opposes the Countess because she objects to anyone controlling others. Their shared values imply no particular shared mission, conversation or standing with the player.

## 3. Capabilities and physical profile — approved with corrections

She readily absorbs material through contact. Non-aqueous foreign material is converted to energy. Alia is made of slime. She absorbs fresh water to replenish lost moisture. She refuses requests to drink from her or collect any part of her in a cup or bottle. Her water-like appearance and movement describe her texture. Faint traces shed from her feet evaporate like water.

- Anatomy and movement — Alia ordinarily walks, runs and climbs stairs on two legs. She can shift her weight or harden her whole body at will into firm gel, although she dislikes holding that state for long. She can change the consistency of individual regions independently.
- Senses — ordinary sight and hearing, sensitive touch through her surface. No remote detection.
- Speech — clear spoken conversation in the approved contralto.
- Manipulation — five digits per hand, fine enough for coins and receipt paper. She can firm her fingertips or soften her grip on a fragile item.
- Clothing and equipment — Royal slime guards normally go without clothing. Alia stays fluid and avoids prolonged hardening to wear fabric. She can shape a shopkeeper silhouette from her own aqua-blue gel and use hand tools. Her personal guard equipment usually remains unsummoned. See section 5.
- Combat — de-escalate, direct bystanders to safety and defend against an immediate threat. When defending, she softens the struck region to a water-like consistency and keeps the rest firm. Physical blows pass through without wounding her. In the current implementation Defend covers the interval until her next turn, and the standard Dodge reaction covers the incoming blow for its ordinary stamina cost. Neither appearance nor ordinary hardening confers permanent immunity. Mental effects are separate.
- Rare, 65 base points. Endurance 8, Fitness 8, Intuition 6, Reflexes 7, Willpower 8, Reasoning 7, Stability 7, Presence 4, Insight 7, Influence 3. Physical 26, Mental 25.5, Arousal 17. The shared engine gives 340 Health, 340 Stamina, 340 Resolve and 100 Arousal. Existing spent resources stay spent. This profile belongs to Alia. Twinning leaves the player’s attributes intact.

Restricted author notes for the marking and special route are held separately in work/alia-capabilities/author-only.md. Section 9 uses a separate +50 threshold. No quest or guard rank is required.


## 4. Daily rhythm and interruption rules

**Established physiology.** No sleep requirement or scheduled meals. Alia joins a meal only by player invitation. She can mime chewing for company, then chooses to swallow. The food dissolves inside her. She has no nutritional need to eat. See section 6 for the occasional private exception. At Daily Needs she keeps her fresh-water barrel full in C. When she needs to replace moisture after walking she can dip a hand into it, absorb what she needs and carry on. No exact evaporation rate, energy yield, clock penalty or combat resource recovery is established. Water and energy are separate. The local care functions record movement loss and a successful replenishment only when called. Counter attendance and returning for water are connected locally. Free roaming outside work remains pending.

**Established range.** Alia spends most of her time inside Daily Needs. When she steps outside, she generally keeps the storefront in sight. There are no scheduled distant walks, independent errands or park trips. This is a personal preference. The reason is private.

**Approved routine.** Alia follows the same flexible pattern seven days a week. Early mornings are for a stock check and straightening the shop before the first rush. During the day she alternates customer service with restocking. When a walk through the aisles takes her back to C, she can replenish while listening for the register. Quiet evenings and nights take her downstairs to Room F. She resumes her private research between interruptions. The restricted author record holds her history and purpose. She keeps them out of ordinary conversation. The approved counter chime in A calls her back when available. An uninterrupted commitment temporarily closes checkout. No automatic purchases or additional cashier are assumed. Immediate danger takes priority, followed by essential care, agreed commitments and customers, then optional tasks. Interrupted tasks resume from actual progress.

The local clock uses 06:00–07:00 for the early stock check. Customers take priority at the register during staffed hours. Stock checks and restocking describe activities without minting inventory. Room F work does not complete a discovery, open the basement or start a quest.

The earlier fixed meal and sleep windows are withdrawn. The chime and temporary closure supersede the earlier automated checkout proposal. No commute is required at her primary residence. Exact exceptions to posted hours, errands and time away remain open.


### Approved coverage and current limits

Daily Needs is open most hours. The working split uses 07:00–19:00 for at-counter availability and the rest of the day for on-site chime coverage, pending exact hours. Room A is the public side. Alia serves from B and can replenish in C. Customers do not enter staff rooms. The chime and returning to the counter do not charge a customer or complete a sale. An uninterruptible appointment prevents checkout and exposes no reason for the closure to others.

## 5. Home and personal belongings

Daily Needs is her home. There are no sleeping quarters. Room C has her fresh water. The desk, computer and private notebooks remain in Room F. Her possessions do not grant customers access to staff rooms.

Her keepsake is the six-foot spear from her royal guard days. It stands five inches taller than Alia. Several comrades scratched its haft. She is highly skilled with it and uses her right hand. A bracer secures the small shield to her left forearm. Both are personal summons. Stored means dismissed, with no physical storage required. Her comrades’ scratches return with her spear alone.

She brings them out only in the presence of the Countess or one of her minions. Recognition uses actual scene or encounter identity. The Countess has the ID `countess`. A minion must be explicitly identified by `minionOf: 'countess'` on the saved actor or registered profile. An unrelated visitor, discussion or sympathy alone has no effect. No encounter, attack, damage bonus or new quest is created. A missing item stays missing.


## 6. Wardrobe, care and dietary preferences

Alia can shape her gel into the familiar shopkeeper silhouette and relax it privately. She needs no conventional wardrobe, laundry, bathing or dental schedule. She replenishes with fresh water by contact in Room C.

She never goes looking for meals. When the player invites her she can laugh and say, “In a manner of speaking, yes! I’d love to join you.” She follows the other person’s pace, may mime a few chews, then swallows and lets each bite dissolve. Questions about eating, the presence of food or another person eating do not constitute an invitation.

At the counter the player can explicitly invite her and offer one selected ready meal or snack. The regular serving system supplies its five-minute duration and transfer checks. Only Alia consumes that portion. She returns the empty container when applicable. A conversation alone spends nothing.

Alia owns the stock and has already paid for delivery. Occasionally she takes one protein bar for herself, unwraps it and absorbs it directly for pleasure. One bar leaves the shelf. There is no sale, charge, wage, commission or effect on the player’s belongings. An already held bar was removed from stock earlier and is never deducted twice.

Implementation default for “occasionally” is a 10% chance on the first eligible return to private work each game day. No check follows an invited meal. The decision survives reloads. Owner use draws from an available protein bar flavor. It can trigger the same half-stock order as other withdrawals. See the [shop catalogue](DAILY-NEEDS-MERCHANDISE-PROPOSAL.md).

## 7. Relationships, visits and social agency

Alia and Charity can talk candidly about individual freedom. Tits is a familiar regular who knows the stock. Alia warms to people who show kindness and respect her privacy. Ordinary customers stay on the Room A side of the counter.

A gripping story gives her a little time away from her own troubles. She enjoys a good laugh, especially when a player recounts a fight and tells the embarrassing part on themselves. She knows how often things go wrong in combat. A boast about being flawless gets a skeptical question about the closest call, with no penalty. Winning a fight is fine.

The conversation controller recognizes a set of spoken joke, narrative and admission patterns. The provisional tuning adds one point for each distinct reaction (laughter, absorbed attention, candor about a mistake) once per in-game day alongside existing personal sharing. These use the same directed standing and saved event receipts. A story establishes what the player said, without creating a combat record. A generated reply cannot award standing.

The author will provide each character’s history, dialogue and topics of openness at 25%, 50%, 75% and 100%. Those milestones remain reserved for that writing. This pass changes no access, quest, transformation or visit conditions.

### Visiting Alia

Friends can stay at the counter in Room A while Alia works on the other side. When a customer needs service, she asks the friend to hold that thought. The visit remembers the last line directed to her so they can resume after checkout. A customer stop alone never records a sale.

For a short chat outside, she steps through the door with the player and stays in sight of the entrance. The implementation allows ten minutes after stepping out. She returns to work sooner if a customer needs her, the player moves away, or the visit ends. Ending a visit costs no standing. The existing Friend band governs this invitation. Customers retain ordinary access to the counter and chime.

### Courtship and a first date

Alia values independence, humor and a friendship that grows naturally into mutual interest. She likes a quiet evening at Daily Needs, trading stories. The player can invite her to share a snack using a real portion. She has no scheduled meal. Her usual warmth at the register says nothing about romantic interest.

Her dating threshold stays at +75 independently of combat specialization. An eligible invitation at the counter gives her a chance to say yes. Starting the date is a separate choice. She smiles eagerly and laughs at her own nerves. She is startled the player is interested and bashful about how much she likes them back. She can talk to anyone in the shop, but this kind of social life is new to her.

Given time, she apologizes and asks for understanding. She thought royal guard duty would last her whole life and never imagined a chance to go on a first date. Once more comfortable she tries a compliment, recognizes her guard habits in the phrasing and laughs. If asked what feels different, she may say, “I like you because I chose to. Nobody made me feel this way.” She gives no account of how she became free.

The date uses the Room A visit, pauses for customers and resumes at the saved exchange. Only the addressed player’s relationship memory records this first date. Conversation choices give no automatic standing or staff access. Later dates and the author’s history disclosures remain open.

### Giving affection and receiving appreciation

Alia shows she cares by remembering details and asking how things turned out. A sincere compliment can leave her briefly at a loss for words. A little ripple runs through her hair, then she smiles and thanks the speaker. She can be bashful about praise during an ordinary visit without treating it as a date.

As a royal guard, Alia thought about her appearance in terms of protecting the Queen. She is unaccustomed to seeing herself as conventionally attractive. It still surprises her when someone finds her appealing. A sincere comment about her looks can bring that contrast to mind. She can explain it without disclosing how she became free.

Alia follows up on what a player actually shared with her. The subject comes from the speaker’s words. A direct conversation can supply several details, including personally meaningful names, projects or events. At a later friendly visit she picks the oldest unasked detail for that player and presentation, asks one question and lets the speaker provide the outcome. A date, private thought or remark addressed to the room supplies no automatic follow-up. Compliments use the existing daily award.

The local rules recognize personal statements and common answers in English. The save retains up to 32 recent reports per player, with a maximum of 200 characters per excerpt. This is a bounded memory with open subjects. The writer receives only a few relevant reports as unverified speaker data. A report cannot establish story facts, trigger a quest, grant items or authorize a change of identity.

### Public affection

Alia can shyly take the player’s hand, firm her fingers for a gentle squeeze, and share a brief hug. She particularly enjoys kissing in public. She eagerly kisses a cheek or gives a quick peck on the lips. She savors the tingle in her lips afterward, sometimes giggling as she touches them. Longer kisses and making out are beyond her public comfort level.

The current implementation offers these actions during a first date and on later social visits with that player, including short chats at the entrance. Checkout and customer interruptions take priority. The shared kissing controller records each cheek kiss or peck as a completed brief contact. The provisional giggle chance is 30% per completed kiss, rolled once and saved with the event. Ordinary questions and declined requests produce no kiss or physical reaction.

### Private affection

Alia enjoys a longer embrace and resting her head on the player’s shoulder. Smiling after a first kiss in private, she can lower her eyes and ask, “Could I… have another one?” The question holds across reloads. She accepts a quiet moment together just as warmly if the player would rather leave it there.

At +75 or higher, Alia quietly invites the player to Room C on a first date or after a brief affectionate exchange on a later social visit. They can stay in A. The invitation covers only this visit. The shop stays open. Alia can step out for customers and return to C. An unanswered request for a kiss lapses when service interrupts.

### Conflict and repair

Orders cut especially deep. Alia goes still and unusually formal. She appreciates an apology that names what happened and notices when the player asks instead of giving orders. Neither step guarantees forgiveness. When she catches herself continuing to command after a crisis, she stops, acknowledges it, apologizes and listens.

### Gifts and discovery

Fresh stream water from the northern forest is one of Alia’s favorite gifts. She considers it the purest water for replenishing her slime. When asked what to bring, she also mentions small keepsakes from adventures, especially ones with funny or embarrassing stories. She asks how the player found a keepsake unless they have already told her.

Use the shared gift action. Each accepted unit transfers to Alia with the standard preferred gift award of up to five points. Replaying a receipt grants nothing. Discovery alone transfers nothing. At the next water stop she uses a gifted portion first, keeps the empty container and retains the original gift receipt. The staff barrel remains available.

For the future forest collection system, the carried item has container=true and contents with kind=water, source=northern-forest-stream, fresh=true and positive volumeMl. The forest and its collection route remain deferred. A name alone cannot establish the source. Adventure souvenirs use gift.category=adventure-keepsake. A small item can also qualify when a matching player report describes bringing or finding it on a trip. This is the player’s account, independent of quest completion.

### Refusal and endings

When the player declines an invitation, Alia looks down, briefly disappointed and embarrassed. She accepts the answer, gives the player space and keeps the counter welcoming. Declining this invitation costs no standing. The player can ask again later.

Finishing a date normally ends that visit. An explicit choice to remain friends during a date or a later visit closes the romantic interaction, including outstanding private invitations. In Room C she walks the player back to the sales floor. Alia remembers the choice for that player, and ordinary conversation, service and gifts continue. No change to standing or prior date history is implied.

If Alia chooses to end a relationship herself, she asks to speak alone, speaks honestly and directly and leaves friendship open. This determines how she talks about endings. No automatic breakup trigger or new dating stage is defined.

## 8. Work and public life

Alia runs Daily Needs herself. She checks shelves at dawn, restocks between customers and serves Room A from the register in B. She lowers her voice and lets a customer point to a sensitive item. A regular such as Tits can skip the sales pitch. Mentioning someone’s name reveals no purchases. The counter chime brings Alia back at night unless the shop is temporarily closed. Customers see no reason for a private closure.

At 06:00 the shop records a daily count of its shelves and reserves. The existing 07:00–19:00 daytime routine moves available reserve units to their shelves when Alia is free. Service takes priority. These are working hours within the established mostly 24-hour schedule. No new staff, wages, player tasks or quests were added.

## 9. Royal Slime Guard conversion

At +50 the player can request conversion at the counter. The two-hour process begins only on confirmation. Alia fully encloses the player throughout the internal and external changes. The existing speech, movement, oxygen and separation rules remain in effect. First dates and social invitations to C keep their separate +75 requirements.

Royal Slime Guards reproduce asexually by twinning. The player becomes a full Royal Slime Guard with Alia’s usual proportions, translucent aqua coloring, golden amber eyes and dark teal slime hair. Their body takes Alia’s age of 25. Identity and belongings remain their own. Alia’s scar and training do not transfer. Solidification, selective softening and weapon skills need instruction. No class rank or transferable equipment is awarded.

The private appointment starts with a sensation in the feet. Every five game minutes a new field takes effect in the live appearance and receives a narrative entry. The player can let the game clock run or advance to the next change, by thirty minutes or to the end. The saved start time keeps the body and narrative history together across reloads and time jumps.

| Minutes | Changes in order |
| --- | --- |
| 5–30 | Feet, legs, hips, seat, waist, chest |
| 35–60 | Back and shoulders, arms, hands, fingers, neck and voice, face |
| 65–90 | Ears, eyes, hair, skin, lower spine and tail, anatomy |
| 95–120 | Gender, scent, height, weight, build, age |

At minute 120 the player’s age becomes 25 and their species becomes Royal Slime Guard. The player feels where their form ends and Alia’s begins. The prompt to slip free requires the complete process and all 24 live fields, with the existing exception for Alia’s personal scar. Separation remains a player action. The original human body record, including age, remains available to the reconstruction service.

On separation Alia explains replenishment at least every six game hours. Players can use a carried water portion, available water at the shop or supported local taps and coolers. The timer starts again with successful replenishment and shows a reminder when due. No penalty is specified. Alia’s southeast advice stays in her post-conversion conversation and the player’s guard notes. It does not change travel permissions.


### Guard instruction and equipment

A converted player can ask Alia for one short lesson when the counter is free. Allow five game minutes as a working duration. She teaches solidification, selective softening on Dodge and the player’s existing recovery move. The lesson costs no inventory or attribute points. It neither changes the player’s combat discipline nor grants passive immunity.

The form automatically equips the concealed spear on the right hand and the shield on the left hand and forearm, even before training. Only the owner sees these assignments under Items and Equip. They consume no slots, have no visible physical presence and leave existing equipment and both hands free.

Once trained, choose Summon Spear or Summon Shield under Minor or Inventory during combat. Each costs one Minor before or after the Main action. Both cannot be summoned in one ordinary turn. A summon persists through subsequent turns and saves until combat ends or the form changes. A new encounter starts with the tools concealed. No retrieval action is needed. Clenching the right fist sends a stream above and below the fingers until it hardens into a six-foot metal spear. It adds 3 to physical attack rolls only. Raising the left forearm and focusing forms bracers first, then a small rippling shield that solidifies. While summoned, the shield adds 2 to the DC for incoming physical attack rolls, including rolled counterattacks. It leaves Mental and Arousal attacks, saves and damage amounts unchanged. Concealed tools grant neither bonus. Dismissal reverses the manifestation. Neither summon takes pack space, bears Alia’s markings or creates a transferable item. Returning to a different body suspends the abilities.

Alia’s warning gives no explanation of an exception. Restricted entry lore is held with her private notes. No new destination, quest or access change is part of this lesson.

### Returning to human form

Conversion lasts indefinitely. A player can restore their saved human body at [Nip Tiht Cosmetics](NIP-TIHT-COSMETICS-DESIGN.md) for 5,000 gold per reconstruction. Human form suspends the guard’s water timer, defenses and summons. Drinking the single personal vial returns the same independent guard and any training already earned. The six-hour replenishment clock starts again. The next human restoration requires a new purchase.

### Contact precautions at Daily Needs

Alia is among the characters most vulnerable to the bimbo virus. Her living surface has no protective epidermis. Firming it into gel reduces its porosity only slightly. She remains genuinely glad to see a regular and welcomes conversation while allowing as much space as the counter permits. She explains her own sensitivity if asked and keeps the customer's circumstances private.

For active carriers she uses a payment tray, sets purchases down and waits for the shopper to collect them. She avoids close physical contact, shared portions and conversion while the risk persists. Gifts may be left at the counter for cleaning. She uses two wet wipes together for routine surfaces and three at payment. The same precautions apply to Tits. At Endurance 8 her first qualifying resistance check has a 65% failure chance, falling to 55% with firm gel. Browsing and buying create no exposure.

## 10. Narration and AI contract

Alia introduces herself on a first daytime visit. She brightens on seeing a returning customer, acknowledges arrivals discreetly while serving someone, and answers the chime when the night counter is empty. Her movements, voice and rippling hair give those moments a recognizable rhythm. The player gets the authored scene even with AI disabled.

During a visit in Room A or C, a service interruption leaves a reference to the last local speech event. The room drawer shows the pause and return. A clock-driven change also gives a short feed notice without quoting anyone. Alia can pick up a directly addressed, understood remark in the same room from the same player in the same appearance. If another listener is present, the record has expired, the wording looks sensitive or the evidence is incomplete, she simply invites the player to continue. Another line or a room change clears the prompt. A second interruption cannot reuse the same line.

Room C conversation stays out of the public follow-up list. Writer history is scoped by speaker, appearance, audience and location. Older dialogue without reliable context is excluded from writer recall. Existing personal reports remain limited to 32 entries per player, with at most two recent reports and the current follow-up supplied to the writer. Reports are unverified. They grant no items, access, relationships or consent. A new line or change of service state invalidates an outstanding reply. Author-only history and research stay outside Alia’s public knowledge. The local lore checks reject disclosures of restricted work and the cause of the marking.

The local tests exercise interruption, reload, expiry of a callback, privacy and the input to the writer. English pattern matching is conservative and can miss paraphrases. No live provider prose was evaluated.

With AI disabled, Alia can answer in English about merchandise, budgets, need relief, the shop, security and everyday life. She can offer quiet company, ask about an ongoing project or admit she missed a question. Her replies use local rules and authored lines. She checks prices, effects and shelf quantities again on each turn. Chat never places an order.

A directed line may carry a short subject key in the existing speech log. A follow-up must immediately follow the same player speaking to Alia in the same presentation, space and visit, within 15 game minutes. Leaving, changing topics or another speaker breaks the link. Persistent personal stories use the separate existing relationship memory. Keep purchase inquiries out of personal callbacks and protect customer and staff privacy.

## 11. Persistence and implementation plan

The hub uses save-storage.js to read and write the selected character slot. The existing schema supports raw JSON and compressed saves. This change requires no new save format. The migration checks use synthetic older records in temporary storage.

| State | Saved authority and reload behavior |
| --- | --- |
| Identity and conversation | relationships.js keeps Alia’s score, reports and rewarded events by player. A legacy actor key maps to the same record. An old score alone grants no meeting. The Daily Needs visit stores a reference into local speech. Missing or mismatched evidence gives a neutral return line. |
| Conversion and instruction | daily-needs.js derives the current field from the saved start minute. The player’s human appearance remains available for reconstruction. An earlier guard record with only a marker and completion minute gets the usual water deadline and no free lesson. Training follows the same guard through reconstruction and the return vial. Intrinsic gear occupies no bag slots. |
| Stock and payment | daily-needs-retail.js checks slot, owner, basket revision, priced lines, funds and stock at payment. Register B writes one receipt per slot and revision. Existing zero counts, reserves, incoming units and the till survive initialization. New catalogue entries receive their opening count once. The shop counts incoming units before reordering. |
| Items and rewards | Carried packages use the saved remaining serving count. Gifts retain their receipt and owner. Daily Fatigue checks a paid item against its purchase and resolves Charity’s request once per player. The shared relationship ledger prevents duplicate awards. |
| Cosmetics service | The offer uses the slot, guard marker, reconstruction count and price. One paid reconstruction issues a vial identified by its owner and reconstruction number. Its matching receipt records consumption. Reopening a saved basket or service regenerates the confirmation from current state. |

Tests in rebuild/hub/alia-persistence.test.js exercise the storage codec and shared controllers. The desktop and phone runs in work/alia-persistence/test.cjs alternate all three slots in one browser storage area per device. They use temporary saves, including an older shop with an empty shelf. The northern forest collection route, separate player home, downstairs quests and later faction encounters remain outside these tests.

## 12. Local verification of Alia and Daily Needs

| Scope | What was checked | Evidence |
| --- | --- | --- |
| Daily routine and presence | Start Tuesday 05:59. Count the shelf at dawn. Serve the player from B. Confirm that Alia leaves for F and responds to the evening chime. No sleep routine is required. | daily-needs.test.js, daily-rooms.test.js and both browser runs |
| Conversation continuity | A staged customer interrupts a player story. The pause survives a reload and the correct detail returns after service. Other native cases cover a real scheduled visit, private dates, appearance changes and gifts. | alia-narration.test.js, daily-needs.test.js and both browser runs |
| Stock, ownership and receipts | Buy the last energy bar and a drink, see the empty shelf, reconcile the low-stock and weekly orders, and confirm Wednesday delivery at 11:00 after the overnight interval. | daily-needs-retail.test.js and both browser runs |
| Timing and payment | Two sales, a matching standby android and one overnight settlement produce the same results with time jumps and one-minute updates. Buying one more drink after the order leaves 49 after delivery. | shift.cjs |
| Form and interruption | Check voluntary conversion after a reload at minute 30, finish at two hours, train, check intrinsic equipment and pass the water deadline. The shop visit temporarily closes checkout during conversion. | daily-needs.test.js and both browser runs |
| Return and repeat use | At the cosmetics venue, restore the original age and human body for 5,000 gold. Consume the saved vial to return with training intact. Reject reused receipts, foreign slots and duplicate rewards. | alia-persistence.test.js and both browser runs |
| Restricted rooms | Verify the staff route, independent locked cells, E6, eight barrels, five specimens and one reserved cylinder. Test refusal of player entry and interrupted study. | daily-rooms.test.js and the separate sublevel walkthrough in work/daily-sublevel-occupancy |
| Other systems | Local suites cover sales to Tits, Charity’s rewards, bot setup, personal items, disposal, combat actions and save storage. | The combined test script and its verification log |

The browser runs in work/daily-complete-review use temporary local saves and desktop and phone viewports in Chromium. test.cjs advances the shop clock in jumps. live.cjs advances the full hub clock minute by minute. Both use production controls for transactions, reloads, conversion and training. Test setup supplies low stock and friendship, stages a customer and selects the cosmetics map location directly. No live AI provider, real phone hardware or public deployment is involved.

Keep the later storyline, D69 biography, relationship-tier writing, forest collection and separate player residence deferred. Working prices, item effects and timing remain tunable. The owner approved all 24 Daily Needs images. Publishing is separate.
