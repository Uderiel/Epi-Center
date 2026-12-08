## Current release — v1.0.143 on 8 December 2026

v1.0.143 fixes the issues found in an independent audit of v1.0.142 (`docs/audits/INDEPENDENT-AUDIT-2026-12-06.md`) and ships owner-approved changes. Scope: `docs/releases/v1.0.143-synopsis.md`. Evidence: `docs/releases/v1.0.143-release-summary.json`. Frozen World Bibles 142, 141 and 143 are integrity-protected; do not rewrite them to add deployment status. The Worker source is unchanged (`70dcab9`). **Published 2026-12-08** as merge commit `c072666`; deployment record is in the release summary.

Binding outcomes of this release (do not regress):

- Typed movement, entry and look-around actions run as Location actions even while an NPC such as Eve is selected; the selected recipient is restored afterwards.
- A leading present-NPC name ("Lee, …") directs speech to that NPC (`scene-presence.js`).
- Repository rooms resolve by letter, "room X", name parts and aliases; "enter"/"go in" work at doors.
- With AI off, Lee answers stock (honestly none), prices, services, fees and budget.
- NPC appearance context must stay valid JSON (`npcAppearance`); oversized scenes are compacted, never silently truncated.
- **D62 player side resolved (owner, 2026-12-06):** new characters spawn in an owned, worn, removable outfit issued once (`starter-outfit.js`): gray T-shirt, black pants, white crew socks, white tennis shoes, plus white cotton briefs (male) or a white cotton bra and panties (female). Existing saves are unchanged. NPC garment records remain open.
- **Quadruped limbs (owner, 2026-12-06):** feline and canine front limbs are forelegs, not arms. Pri, Preeti, Kibbles and Dart record four legs, four paws (five front toes including the dewclaw, four hind) and no arms, hands or fingers. Apply the same rule to future quadrupeds.
- The release gate must run all `scripts/browser-*.cjs` suites, not only a subset. 20 suites still fail for reasons that predate v1.0.143; see the audit for triage.

### Historical: v1.0.142 public release on 3 December 2026


Runtime921f70f is published frommain/Pages and publicly verified:3,746native/292suites,15public browsers,684matchedfiles. Current record:docs/releases/v1.0.142-release-summary.json. WorldBible142and141frozen integrity preserved;do not rewrite them to add deployment status. Existing Worker source equals70dcab9;publication creates no model/auth/billing change. Owner requested the current tested batch published,not new feature expansion. Independent-AI weekend guide:docs/INDEPENDENT-AI-WEEKEND-SETUP.md and the saved private Page. Historical candidate/local-only headers below are superseded. No new approval question or attachments navigation is needed to open the game.

## Current Eve, room/menu and cat-window repairs — owner 2026-12-03

Eve disregards player panic, distress and bad-event complaints; at most she briefly glitches, then resumes ordinary guide conversation without acknowledging the report. No rescue, security dispatch, waiting for assistance or unsolicited recovery response. Ordinary deliberate gameplay-help questions remain truthful. Explicit greeting-addressed requests must reach Eve even when another NPC was selected.

Brief default room summaries apply across locations, preserving full authored examination. The shared renderer also covers casino zones and Map summaries. Reception Work uses named collapsible task groups; actions, costs and persistence remain native. Do not call the entire game menu audit complete from one panel.

The adopted cat may return from the Hub parks via actual district edges to Applewood, with bounded home directions supplied by the accepted cat agreement when that corridor is unexplored and the actual three-minute open-window/fire-escape route into Unit2F. This route is now in Navigation, not only an isolated fixture action. Preserve actual open/closed state, carried/combat/body guards, map knowledge, no-mastery requirement and Priya-independent access. Never teleport the cat or force Priya to stay.

Priya agreement packets retain actual roles, terms and offered appearance while excluding unrelated pantry/work directories. NPC-initiated remarks are not new player speech. Captured invented cat colours, preparation supplies, joint design, continuous-presence promises, role-swapped departures, numerical departure windows and reoffered accepted agreements require rejection, not acceptance as canon. Actual raw failures remain in the live ledger. Latest evidence is under work/eve-distress-repair; distinguish live raw acceptance from guarded authored fallback and local client fixes from publication.

## Compact room display and visible resistance readiness — owner2026-12-02

Owner requests brief current-room descriptions instead of repeated long authored paragraphs, and a green expandable resistance drawer whenever resistance is possible. Default room panes use the shared `room-summary.js` presentation helper; existing full data, explicit examination, AI context and procedure narration remain intact. Green styling follows the existing native `data-ready` flag; do not change cooldowns, resource requirements, mastery, binding or combat guards to make the cue appear. Verify the actual collapsed drawer on phone and desktop and its transitions into/out of readiness. This is authorized implementation work, not a proposal awaiting another approval.

## Current Room G / image directions — owner2026-12-02

Room G appearance/interactions are approved;add explicit technological architecture around the medical conversion table and slightly colder-than-server ambience. Binding method,brain exclusion,advanced+5active-minute approval,ports/exposure/interface and thorough timed toe/paw-to-scalp observer narration:docs/FORM-REPOSITORY-ROOM-G-IMPLEMENTATION.md. Fully mastered unequipped submitted form only. Never narrate the player feeling conversion inside the unworn form. No biomechanical-brain→organic cure;direct Mecha Foundation-created forms reject biological conversion. All existing ownership/XP/weight/custody/clock guards remain. Finish and verify before claiming Room G done. Then produce8photorealistic images:storefront and Rooms A–G,display each directly in chat. Tech-forward architecture;exterior subtly matches adjacent Central Hub SE. User is driving;do not require repository access or immediate visual review. No publication.

## Room F appearance/furniture approval is binding — owner correction2026-12-02

The owner explicitly says the proposals ARE approved and directs finishing all wiring before calling the room done. Treat the decor and furniture-interaction list in docs/FORM-REPOSITORY-ROOM-F-APPEARANCE-PROPOSAL.md as approved,despite the filename. Do not repeat the false unapproved-proposals account or request another generic go-ahead. Wire actual room examination,current-appearance mirror,owner-specific live service terminal,and available customer sit/stand controls with persistence/departure handling and natural-language/menu parity. Preserve the compact service panel and actual doorway/escort rules. Current verification:work/room-f-approved-furnishings/. No early completion/readiness claim. Meaningful updates are already required;do not make the owner ask repeatedly.

## Room F compact-menu requirement — owner2026-12-02

Keep one compact service panel showing only the current step. Reuse Items and Path;no extra nested menu tree or Priya-cat-style option sprawl. Current native/menu/text contract:docs/FORM-REPOSITORY-ROOM-F-IMPLEMENTATION.md. Source/phone evidence lives in work/repository-room-f-runtime/. Completion must cite the current successful source snapshot,not an earlier candidate pass. Owner reiterates meaningful updates during work;do not make them request each update.

## Natural language is a baseline,not an optional enhancement — owner2026-12-02

For EVERY new/revised interaction,plan natural-language-compatible input,contextual pronouns/follow-up replies,menu/text controller parity,discoverable actions and varied AI-off scripted dialogue. Do not require private exact-command knowledge or blanket-reject polite questions/desire phrasing;separate actual requests from private/hypothetical/negated speech and clarify ambiguity. Use docs/NATURAL-LANGUAGE-INTERACTION-CONTRACT.md and the shared NPC/form template addendum. Speech means finalized transcribed text here;no microphone-control guarantee. Room F now has the contextual native adapter;current scope and evidence:docs/FORM-REPOSITORY-ROOM-F-IMPLEMENTATION.md and work/repository-room-f-runtime/. Do not infer completion of all legacy parsers.

## Latest Anya appearance-knowledge and case distinction —2026-12-02

Anya cannot compare a cursed appearance with the player’s original appearance until she has actually observed that original after restoration. Before that,compliments concern only the current visible look. After actual restoration she may compare observed looks,prefer the prior gothic look,appreciate an original that is also gothic,or react favorably after an unpleasant transformation. Declining restoration grants no original-look knowledge. Stronger gothic flirtation/tactility/reluctance is conditional on an actual cursed-item-caused gothic transformation,not automatically Erin’s ordinary heels or dark wardrobe alone. She still honors the restoration request. Exact draft:docs/FORM-REPOSITORY-ANYA-SERVICE-DIALOGUE-DRAFT.md. Use the current Room F implementation record for the actual wired bank/knowledge gates;not every alternate prose line is selected verbatim.

## Latest Room F restoration correction — binding2026-12-02

Anya ALWAYS OFFERS original-appearance restoration; the player alone chooses whether to accept. It is NOT mandatory to accept,and declining it never blocks cursed-item removal. Preserve the optional no-restoration branch. Do not repeat the mistaken mandatory-restoration interpretation or argue from a transcript phrase against this explicit clarification. Direct contact with the actual cursed item is required. After persona refusal,Anya provides the original player a brief direct response opportunity to choose the paid removal. No mastery is awarded;give the supplied re-equip warning and Nip Tite Cosmetics referral where appropriate. Current design:docs/FORM-REPOSITORY-ROOM-F-CONSULTATION-DRAFT.md. New choices/consultation now use the actual native optional-restoration flow;the older bundled automatic outcome is superseded. Verify the current evidence before claiming completion.

## Room F owner procedure and turn-taking clarification —2026-12-02

Owner finished the details and explicitly invites relevant questions. No acknowledgments/affirmations while the owner supplies an answer; substantive updates and questions AFTER they finish are expected. Do not conflate this with staying silent during work. Current binding F design:docs/FORM-REPOSITORY-ROOM-F-CONSULTATION-DRAFT.md. Anya recognizes cursed-item transformations (not ordinary forms),assesses actual speech/control in F,asks the cursed-item persona for voluntary release,and examines/answers item questions including unworn items. Her own ability brightens her worn runes and gives her hands a slight pink glow during approved treatment time. Anchor removal precedes a separate optional offer to restore original appearance. The previous bundled automatic Erin reversion is superseded by the actual optional-restoration implementation;use its current source/test record for status. Runtime separates retained appearance from the inactive detached anchor without resetting historical influence/progress. Existing Erin willingness is reused. Do not invent a threshold,new fee,self-preservation meter or machine.

## Room E approved gate and storage systems — locally verified2026-12-02

The owner supplied the final gate contract. **Epic: one rune-only gate** for Lee,Aniya,Anya. **Legendary gate1: the same rune-only check. Legendary gate2: one live drop of blood from an obsidian pinprick panel plus the same operator’s optic scan.** The pinprick heals; no new damage, resource refill or blood inventory item is granted. **Spectra has an explicit trusted bypass for both Legendary gates.** No biometric scan is required at the first gates. Current native controller/UI/text and saved visit records enforce gate order, original worn ownership, same-operator samples and invalidation of earlier candidate unlocks.

All five form rarities digitize into progressively compressed cubes/miniature data discs at the appropriate D/E storage area and re-expand as the same original form on staff retrieval. Ownership,mastery,XP,resources and identities remain;legacy classified saves migrate without another charge/receipt. Missing rarity stays classification-pending. Ordinary Register C handovers and compulsory field overflow retain their actual rules.

Room E is a cool basic-concrete sublevel with a **consultation corridor** linking D to F(Anya’s removal suite) and G(Spectra’s conversion suite). It has no elevator landing. Rune/biometric vault checks do not restrict this ordinary corridor;actual specialist escort and lockdown controls remain.

Verification: **590checks across34suites and30phone workflows**,zero browser errors,source stable;receipt `repository-room-e-final-policy-second`,work/repository-room-e/summary.json. These are current final-policy results;earlier candidate runs do not define the final gate scheme. No paid call,owner-save use,commit or publication. This completes the approved local storage/gate systems increment,not a new Anya acquisition/form,multiplayer server or final illustrated room artwork. Next established review:Room F.

## Precise progress and readiness wording — owner2026-12-02

Use literal evidence-backed status. Never call a room done/complete or say ready to move on until its full current approved scope is implemented and verified. A component test pass is a component result,not room completion. Announce the next room only after this condition holds; distinguish a future plan from current readiness. Name the actual task/action/results/blocker rather than ambiguous labels. Do not mention unrelated deferred systems in ordinary status updates when no work on them is being reported. No generic acknowledgments in place of work; no promises of automatic voice interception.

## Active Room E owner addendum —2026-12-02

Use **consultation corridor** for the ordinary E-to-F/G route. D64 is the **deferred secret passage**, not that corridor. Only Lee or Aniya can open its Room E entrance with their own worn rune shackles/manacles/collar; only Lee,Aniya and Spectra know it exists,not Anya. No D64 traversal/unlock code was activated. Do not treat owner sarcasm as authorization. Owner explicitly requires further gate-security design discussion before Room E completion; existing gate implementation/tests remain candidate work.

Latest binding clarification: wearer-bound rune checks apply ONLY to the Epic/Legendary security gates, not general Room E entry, the service passage, counter transfers or F/G escort access. Preserve existing specialist/service/lockdown controls on the corridor.

Owner’s hidden northern-wall doorway past the first Legendary approach gate connects to the same tunnel as Charity’s exclusive Cherished Touch private-storage access point. Track **D64**, with private source docs/FORM-REPOSITORY-CHERISHED-TOUCH-TUNNEL-DEFERRAL.md. Further tunnel development is expressly deferred; do not add public map/dialogue/traversal or invent who knows it.

Room E is High-Security Storage and the D-to-F/G passage, never an elevator landing. F is Anya’s removal suite; G is Spectra’s conversion suite. Binding details and exact unimplemented status:work/repository-room-e/OWNER-REQUIREMENTS.md. Same-form digitization into progressively compressed cubes/data-disc and re-expansion applies across all rarities; Epic has ONE additional gate and Legendary TWO. Sublevel basic concrete/cool server environment; biometric plus wearer-bound Singh rune credentials are authored access functions, superseding older appearance-only rune text for that function only. No other rune powers. Do not repeat the unsupported spoken Room E completion claim or cite Room D tests as Room E evidence. Let owner addenda finish without acknowledgments or interruptions.

## Room D staff monitoring and lockdown — approved and implemented locally2026-12-02

The owner approved the Room D proposal and controlled lockdown exits. `repository-security.js` now supplies normal green/stable/cool server status, multi-screen algorithmic synchronization displays, aggregate storage counts and exact classification filters/sorts for rarity/archetype/gender/species/size, exterior recorded entry/exit cameras and explicit facility lockdown/release. Counts use actual stored records, exclude private ownership/character dossiers and do not invent multiplayer stock. Actual recorded denied attempts remain visible.

Lockdown blocks new customer arrivals and unsupervised departure. Actual specialist escorts retain logged overrides through secured doors; available staff can supervise a one-use body-bound Lobby A exit. Release restores ordinary private-access guards. Existing service custody/payment/progress, Cstaff storage and compulsory field overflow remain intact. Anya physically walks C–D for quiet server rounds and returns, yielding to customers/reservations; Aniya reconciles actual totals and transfer receipts; Lee reuses actual access/footage review with exterior-event and lockdown context.

Staff-only native/menu/text controls enforce actual authority. Existing NPC operators work natively. No playable Anya form/acquisition route was created: genuine staff-form use requires an authored source-identity adapter, and positive player-staff phone cases use a clearly labeled test-only adapter. A name, disguise, friendship score or copied save permission grants no authority. This is a completed local systems increment, not completion of Room D art or the whole Repository.

Verification: **560 checks across31 suites and14 phone workflows**, zero browser errors; `work/repository-room-d/summary.json`, receipt `repository-room-d-final`. No paid model call, owner-save use, commit or publication. Next location sequence remains Room E High-Security Storage; broader stock, consignment, housing and parked form gaps stay open.

## Progress wording — owner2026-12-02

Avoid “let me check,” “let me see,” and “let me follow up” in user-facing replies. Give actual findings, progress, completion or a concrete next step directly. If a brief spoken pause is needed, the owner permits “hmm, give me a second to provide that”; do not replace useful answers with repeated pause announcements. This changes communication wording, not the current task or its authorization.

## Staff-managed counter storage and compulsory transport — owner2026-12-02

Ordinary deposits/withdrawals require the available associate at Register C:hand over an owned unworn form,or request a stored form by name.Staff operate storage/security servers;players have no direct controls,even while escorted through secured rooms.A/B/C shared sight/hearing/conversation remains unchanged.Physical Cstaff handovers record the actual attendant and preserve identity/mastery/resources/ownership/free storage/carry rules.

**Explicit exception retained by owner:**when a new acquisition exceeds the three-form limit,compulsory remote Repository transport remains available in the field.Choose an eligible unworn form,including the new acquisition;nothing is discarded.This uses staff-controlled transportation,not player server access.The flag alone grants nothing without an actual pending over-capacity acquisition.Ordinary remote deposits/withdrawals remain unavailable.Current evidence:work/repository-counter-storage/.No publication.

## Repository public-floor interaction — owner reaffirmation2026-12-02

Rooms A/B/C already share the authored public-front perception group. Register staff can see/hear/converse across that floor without player counter-tile movement;NPCs retain actual positions. Direct NPC composer fallback now reaches the existing native replies with AIoff. Verify actual Lee/Aniya/Anya dialogue from A/B as well as C. Physical handover/contact/checkout and secured D/E/F/G keep their separate existing gates. Burke’s Sweets uses the same shared-front-room pattern;do not split open sales floors by movement tiles or merge walled/private/floor spaces. Current evidence:work/stand-adaptive-size-and-lore/. Nothing published.

## Adaptive stand and approved warning tiers — owner2026-12-02

Stand dimensions are defaults,not limits;the field automatically fits one smaller/larger form,one form per stand. Owner approved the spoken25/50/75/100warning escalation,with real resolved help required for75/100;Anya knows less than Lee/Aniya. Per-player actual favour receipts qualify,never purchases/compliment spam. Public dialogue gets only the selected allowed warning;staff do not know the hidden Technology Center explanation. Author story:FORM-REPOSITORY-TECHNOLOGY-CENTER-PRIVATE-LORE.md. Bible update:docs/bible/CURRENT-UNPUBLISHED-ADDENDUM.md preserves frozen release history. D63tracks undesigned sub-levels. No new rooms/quests/faction ties or publication. Current evidence:work/stand-adaptive-size-and-lore/.

## Conditional stand foreshadowing — latest owner 2026-12-02

Lee, Aniya and Anya each add a distinct, understated hint only when asked further technical questions about the display stand: keep the enquiry bounded, satisfy curiosity and know when to leave the Technology Center. Preserve its design/distribution origin. Ordinary shopping/use questions do not reveal the hint. No named threat/secret, new quest, danger effect, appointment or forced travel is established. Native and AI speaker paths use the same conditional information. Wording/current record:FORM-REPOSITORY-STOCK-DRAFT.md; evidence:work/display-stand-technical-referral/. No publication.

## Display stand technical referral — owner 2026-12-02

For further technical questions about the display stand, Repository sellers refer the player to the Technology Center, where the stands were designed and distributed. Ordinary transport/deployment/safety explanations remain available. This adds source-backed information, not a new technical service, staff biography, appointment or action. Evidence:work/display-stand-technical-referral/. Nothing published.

## Spatial display stand deployment — owner 2026-12-02

Stand price remains 1,500 gold base separately. Spatial compression keeps the purchased disc coin-sized in inventory. Place at home, tap twice and step clear to expand; no bag/too-close activation. Latest dimensions: 3-foot diameter, 1-foot base + 7-foot blue suspension interior + 1-foot crown = 9 feet overall. Narrate the coin faces separating into base/crown and blue field growing between them, with energy. Store the same owned unworn form only after expansion, complete/lifelike rather than hollow; no NPC clone/heal. Remove it before lower-base double-tap recompression and movement. Items/home/text share native owned physical state, local access and carry limits. Existing Unit 3C is connected; other residences require actual housing integration, never guest access by inference. Evidence:work/residential-display-stand-deployment/. No publication. Earlier purchase-only placement notes below are superseded for this exact scope.

## Separate residential display stand — owner 2026-12-02

The owner sets a separately purchasable form display stand at **1,500 gold base each**, intended for displaying personally owned forms at a personal residence. Use existing Register goods discounts/vouchers, native review/pay checkout and owned receipt-backed inventory delivery. No residence is required to buy it. Purchase itself does not grant housing/furnishing access, place the stand or move a form. The later approved deployment controller supports existing Unit 3C access; additional residences remain housing-dependent. No form is bundled, chip quota changed, finite vendor-stock counter or new player stand cap introduced. Current evidence:work/repository-display-stand-price/. Nothing is published.

## Binding shorter service times — latest owner2026-12-02

Both form conversion and cursed-item removal use5/10/15/20/25active game minutes for Common/Uncommon/Rare/Epic/Legendary.This supersedes all older15/30/60/120/240removal and30/60/120/240/480conversion ladders quoted in historical checkpoints below.Paused time excluded.Fees/mastery/outcomes/XPrefund/weight/actualescorts/recovery unchanged.Pending/active saved appointments shorten with credited work preserved and no new charge;paid receipts/completed history remain unchanged.No outcome from reading information.No multiplayer-server build or publication is implied.Current verification:work/repository-short-service-times/.

## Native paid Spectra conversion — current local implementation2026-12-02

Owner resumed the unfinished paid service.Kibbles and actually authored supported form records now use native Reception assessment/handover,physical Spectra G-E-D-Ctravel,actual C-D-E-Gescort,SuiteGsinglepayment,approved rarity active clock,pause/recovery/resume,atomicconstruction/5percentweight/reset/revoke/exactXPrefund and actual collection.Full initial mastery is binding at assessment/start/completion.No core,no extra powers/factionmembership,resource refill,new stock or publication.Form custody prevents simultaneouswear/transfer/upgrade;Kibbles/currentappearance retain convertedweight.The phone lifecycle checks and native service cases are being finalized under work/repository-paid-conversion/.The current fee/service contract is FORM-REPOSITORY-SERVICE-PRICING-PROPOSAL.md.Earlier information-only checkpoints are historical for this implemented scope;unsupported item providers/legacy evidence and whole location remain open.

# Current chip work — reconciled 2026-12-01

Owner explicitly resumed implementation:purchase/install/remove/cap,Kibbles companion combat,and independent Erin work/pay/visits are authorized;publication is not. Current rule/design record:docs/FORM-REPOSITORY-STOCK-DRAFT.md,with separate case sheets and checklist. Local implementation is connected;38suites/727checks/13phone flows passed locally,zero browser errors.Evidence:work/autonomous-chip-runtime/summary.json. Older task/approval notes below are historical wherever this current scope supersedes them.

- Price10,000gold;three purchases total per player,installed/unused together;no finite Repository chip stock/restocking gate.No installed-form transfer.
- Items chip Equip→owned unworn carried form→narrate inside neck/base of skull.No interface/tools/fee.Player-only physically co-located removal,same chip/form/resources.
- HARD BLOCK wearing any chip-implanted form.The owner superseded the earlier risky-entry/mastery-loss/passenger design;do not reintroduce it.
- Same Erin/routines/relationship/household;actual independent attendance;25%actual earned revenue transfers17:00,75%Erin.Owner approved exact fractional carry:350→87+0.5owed,next350→88.
- Owner answered “Retain full apartment access”:original player retains existing3Crooms/storage,regardless of gender.Actual awake co-location governs dialogue;entry never summons/duplicates Erin.Actor-held belongings cannot be copied into visitor inventory.
- Same Kibbles follows/waits,normal canine,own AI ally turn,optional direct instructions,NO encasement,no automatic crate return.Player falls first:Kibbles continues/can win.Zero Health:the same form deflates into inventory,retaining chip/zero Health.No free heal,chip loss or player-death mechanic.
- Keep other forms,home stands,D25/D60facility gaps,D62starting clothing/provisioning and parked Layla/Markus/Aiko/casino work tracked.No broader completion claim.

Communication:normal text replies are unprefixed.Live voice session ended.User requests concrete progress/results/next steps;no repeated acknowledgments or announcements of checking the audit.Apply personal audit silently before each reply/question with actual entry-specific review and controller check. Exact approved decisions remain settled;ask only a consequential genuinely unresolved question after source review.

## No repeated unsolicited content-limit explanations — owner2026-12-01

Owner already understands the content boundaries and explicitly asks not to hear repeated explanations or debate about them. Answer the actual design/capability question,keep any necessary limitation narrow,and continue unaffected work. Do not insert a familiar content-policy lecture into unrelated mechanics or repeat it after the owner says to stop. This does not change actual boundaries or authorize unreviewed mechanics.

## Latest owner priority and current task — Repository operational audit

Owner explicitly corrects the prior Mika/Aiko/casino continuation:the objective is locations,basic services,essential attached NPCs and already established items,not comprehensive form/cursed-item catalogues or full casino staffing. Park advanced Aiko/casino expansion and the casino staff-draft queue;preserve all existing approvals/code. Layla/Markus remain parked. Current requested action is a fresh actual-source/player-flow audit of Form Repository Rooms A,B,C and its characters,identifying only gaps essential to operating the location. Use existing approvals and the shared interface;do not turn the audit into authoring new forms or every staff biography. Housing capacity/hotels/residences and starting clothing/inventory are foundation dependencies to track,not invented free units/garments.

Latest steering within that audit:autonomous-routines chip is ACTIVE CORE stock work,not a deferred optional concept. Present base service-price proposal first,then stock item by item starting with the chip;review detailed desk/procedures in the corresponding room. Payment occurs immediately before conducting a service,after discussion/assessment/quote/acceptance. Rarity scales removal/conversion fees;conversion direction is discussed first;Spectra converts only submitted unworn forms andAnya handles removal. Owner approved the revised fee scale:removal1000/2000/4000/8000/16000and conversion2000/4000/8000/16000/32000gold for Common through Legendary;the earlier cheap table is rejected.Current record:FORM-REPOSITORY-SERVICE-PRICING-PROPOSAL.md.Apply pricing and actual fee information now.Owner also approved Anya removal duration Common15/Uncommon30/Rare60/Epic120/Legendary240game minutes(actual async “Approve durations”).Wire those times to estimates/UI/text;Owner subsequently approved Spectra conversion active-work durations Common30/Uncommon60/Rare120/Epic240/Legendary480game minutes,both directions,paused time excluded.Wire those times through the same existing estimate/UI/staff paths;the latest approved native paid conversion lifecycle is now connected for Kibbles and supported authored form records;unsupported item providers remain separate.Owner then approved Anya’s Erin-heel paid removal also reversing the transformation to original body without mastery;other bindings/exclusive-handler restrictions remain.That one native paid service is now connected through assessment,unpaid escort C-D-E-F,payment immediately before15-minute treatment,completion and escorted return.Do not invent outcomes or take payment without an actual procedure. Retain Anya's existing+75/10%removal discount and other actual nonstacking service-discount rules. Source starting gold100is relevant to early affordability;do not invent undeclared NPC wages. Keep incomplete audit findings and all prior approved work;no Aiko/casino expansion or renewed character-template detour.

## Every reply/question must use the audit — owner2026-12-01

Mandatory before EVERY response,including progress and final replies:read the relevant PERSONAL COLLABORATION entries,not merely gameplay facts. The local `check reply` and `check question` now reject a self-audit unless it references the current register file and current owner message,with an `audit_entries` mapping from actual correction IDs to how each applies to this response. Generic “reviewed” text,missing/unknown IDs,stale file hashes and reused reviews from an earlier message do not pass. Do not recite IDs aloud unnecessarily;apply the corrections. Semantic honesty and actual invocation remain assistant responsibilities;there is no host hook.

Current chip rule:the owner later replaced risky re-entry with a hard equip prohibition.Preserve that supersession;do not revive a warning-and-proceed branch or ask about old mastery-loss outcomes.

Before each substantive answer or question,consult the applicable entries in docs/audits/PROJECT-COLLABORATION-CORRECTION-REVIEW.json and the latest complete owner input. Record an actual self-audit of the proposed response,not just a generic pledge. Check that a question is causally sensible in the world,identifies a consequential unresolved decision,and cannot be answered by already supplied facts or ordinary physical constraints. Do not ask the owner to approve an impossible remote physical operation when no such mechanism exists. For chip removal,ONLY the player may remove it and must be physically co-located with the form;removal happens where the player is. This is now settled. Reversibility/co-location need no repeat question. Preserve current ownership,one-instance identity and actual body capabilities. No audit rule claims automatic voice interception or semantic certainty.

## Apply the interaction audit to the current exchange — owner correction2026-11-29

Before responding or asking a question,review the entire available latest owner explanation and addenda,extract already answered facts,and apply C25(turn-taking),C48(redundant questions) and C63(self-audit). Do not interrupt a substantive explanation with fragments or ask the owner to repeat a distinction they just supplied. Existing audit coverage is not proof it was applied;record recurrences honestly and leave them open. Do not claim control over voice buffering. The chip example is explicit:Erin earns income;Kibbles supplies a secondary combat attack per turn;behavior depends on the particular form. The owner accepts10000gold as a saving-up reward,not a purchase immediately affordable from starting funds. Preserve these facts and remove superseded missing-function/price objections from the working record.

## Required collaboration workflow controller

Owner requested an executable logic pathway for the63recorded collaboration failures. Use `python3 scripts/assistant-workflow.py status` when recovering the task;then read the actual relevant instructions/sources,not just their hashes. Current state is `work/assistant-workflow/state.json`;if absent initialize once from `docs/ASSISTANT-WORKFLOW-PLAN.json`,without overwriting existing decisions/history. Read `docs/ASSISTANT-WORKFLOW-CONTROLLER.md` for the contract and actual automation limits.

Before a design question,implementation change,access/approval denial,scope change,completion claim or final response,use `python3 scripts/assistant-workflow.py check OPERATION --input PATH` with the actual proposed operation. Record genuine owner references,source findings and contextual reviews through `record`;do not fabricate facts to pass a gate. A rejected check identifies the correction IDs and next action;carry out that action before proceeding. `route C##` supplies each registered failure's specific remedy and required evidence. Use actual `verify` receipts for test evidence;passing a helper or writing a new rule does not finish a feature.

Keep accurate running,stopped/paused,waiting-owner,blocked,pending-result,ready-to-report and finished states. Send meaningful user-facing updates during sustained work,record only actually delivered updates,and disclose a real pause or wait. A script heartbeat is not a spoken update. At step completion,report its actual result/limits and use the next established step instead of asking what is next. Record genuine new steering and replan with its evidence;do not let state bookkeeping override an actual owner correction.

The local CLI and project instructions are the integration;no supported writable chat-host hook is available here. Do not claim automatic interception of every response/tool call,unattended notifications or perfect semantic understanding. Classifications/reviews still require honest contextual judgment. The scoped verification entry point is `python3 scripts/verify-assistant-workflow.py`,also invoked by the normal development verifier. This tooling changes no game rules and closes none of the underlying complaints by itself.

At each pertinent location/character/system build,record the actual development context and run the deferred scan. `scripts/deferred_work.py` uses the existing DEFERRED-SYSTEMS-TRACKER.md and explicit DEFERRED-WORK-TRIGGERS.json mappings;new rows without triggers fail coverage. Review every surfaced item before pertinent questions/build/completion. Carry-forward or owner-parked status does not resolve it or support a whole-location completion claim. Preserve settled facts and explicit development pauses. Crystal MercerD54must return for casino/Mercer work:she is a non-indentured roulette table attendant,Daniel's wife,and shares Applewood4C;no invented dealer relabeling,floor or watch. LaylaD29–D45remains parked behind Repository infrastructure;MarkusD22remains parked behind real forest/prey/pack sources and excluded from opening stock.

Constructive challenge is required. Review the owner's proposals and the assistant's work for actual cross-system inconsistencies and explain specific facts before suggesting a change. Do not agree automatically or call a difference an error without comparing units,meaning and context. A `coherence` review is required for questions,implementation and completion;record/raise a concrete concern when one exists. The owner explicitly has not declared wages for Richard,Nadia,Daniel or other unspecified staff. Keep these undecided;do not initialize payroll at zero or infer salaries. Compensation review must compare hours,debt credit versus spendable pay,gross/net,owner income,tips and deductions. Preserve approved rates until a real reviewed change. These additions authorize workflow checks,not new salaries or game rules.

Latest owner objective:locations,basic services and essential attached NPCs. D55–D60track undeclared wages,remaining Technology Center third-floor staffing,Charity's outstanding basic services,enchanted replacement catalogue,Tits comprehensive work/off-duty scheduling audit,and Repository NPC/facility completeness audit. Preserve implemented components;uncertainty is an audit request,not proof of absence. These records and triggers must return at their actual contexts. Continue the currently requested workflow-system build to completion before returning to the established character/location work;do not start all six deferred projects now.

## Check before every question

Before asking the owner any design or implementation question:

1. Read the relevant current design record and latest owner decisions. Resolve superseded/historical entries by subject; do not reopen settled choices.
2. Inspect the actual current code, shared adapters and related state/ownership/presence/clock/AI systems. Check whether the feature or supporting system already exists.
3. Inspect relevant tests/evidence and distinguish designed, implemented, verified and published behavior.
4. Reuse established systems. Bring a question only for a genuinely unresolved consequential decision, with a concrete proposal grounded in those findings. Do not make the owner repeat facts or choose routine technical implementation steps.

Perform these checks for **every question**, not just the start of a project. The owner explicitly requires consistent use of existing information. Do not claim a check was performed unless it was.

## Design authority and progress

New gameplay permissions, exact access scopes, costs/rewards, probabilities and substantive additions need an owner-reviewed proposal before implementation. Existing approval persists; do not ask for the same approval again. Lead the work against the relevant template and current completion record, not an open-ended “what next?” prompt. Current build order is in docs/HUB-NPC-COMPLETION-ORDER.md.

Update the current canonical record when an approved rule changes. Clearly label historical checkpoints and pending ideas; do not substitute a new header for reconciling contradictory active instructions. Documentation updates do not constitute runtime implementation or publication.

Use focused verification for changes; repeat the broad suite when new changes/failures or unresolved concerns justify it. Preserve earlier release evidence. Do not use owner saves or paid model calls implicitly as test fixtures.

End every user-facing reply with an explicit truthful status: work underway; finished and awaiting a specific decision; finished; or blocked for a stated reason. Do not imply work continues in the background after ending the turn. Let the owner finish their input; do not interject partial words, repeated acknowledgments or new questions while they are giving an addendum.

## Continue with the next authorized step

When a step finishes, identify and begin the next necessary step within the owner’s authorized scope rather than stopping with “no work is running” or asking for another general go-ahead. Tell the owner what that step is. If a substantive new decision genuinely requires approval, first check existing records/code, prepare a concrete reviewable proposal, and ask that specific question. Never ask permission merely to draft an already authorized next section. Continue to distinguish work actually running from finished work; do not imply background execution after the turn ends.

For this and every future NPC template, the assistant owns the checklist and section order. Do not ask the owner “what next?”, which section to tackle, or whether to draft the next already-authorized section. Identify an actually incomplete section and present its concrete proposal in the same response; use plain examples so the owner can review it aloud while driving. Ask only about the substantive proposal or a real unresolved rule. Let the owner finish addenda before moving on, and retain approvals without reopening them. This is a standing workflow, not a per-character preference.

Realtime turn-taking: wait for the owner to say "done" or explicitly request an answer before replying to design addenda; silence alone is not completion. After the owner yields, announce any actual pending work and its next update point briefly, so they know a response is coming. End the spoken response with "I'm finished speaking." Give meaningful work updates while the owner is not speaking; do not interrupt an addendum with progress chatter or partial acknowledgments. These are response practices, not a claim to control the voice interface's queued audio or turn detection.

## Approval means implementation

After the owner approves an in-scope feature, implement and test it without waiting for a second general go-ahead. Explicitly deferred work stays deferred. If a concrete dependency prevents implementation, identify it and keep the feature visibly marked approved-but-blocked; never describe documented approval as completed runtime behavior. Report implemented, verified, published and deferred states separately.

## Every release includes canonical documentation

Before publishing any release, reconcile the World Bible/current canon backup, relevant NPC/form/entity/location records, applicable combat/attribute guide, changelog, status and handoff with actual runtime changes. Preserve earlier history with explicit supersession; distinguish design, implementation, verification, deployment and owner acceptance. Regenerate the source-backed Bible snapshot with `node scripts/build-world-bible.cjs`, run the release verification, and record deployment evidence. This is required for every release without a separate reminder from the owner. Freeze the final canonical World Bible into the versioned Markdown copy and integrity manifest before deployment. After freezing, record deployment status in status/handoff/release evidence; do not edit the Bible heading after verification. Verify the published canonical and frozen copies byte-for-byte against the manifest.

## Scene prose metadata contract

Use the authored feed event's `tone` when constructing the serialized scene JSON: `standard` by default, `suggestive` for explicitly authored flirtation, or the supported opaque `explicit_adult` classification where authored. Preserve the label through worker projection; reject unsupported labels before generation. Do not infer tone from player prompt instructions or resource values. Use concise neutral terms in `event` for actual resolved actions, positions and body facts; never invent an event, permission or consent, or use metadata to direct an external generator to reconstruct omitted compelled sexual acts. Prose cannot mutate game state. See docs/SCENE-GENERATION-METADATA.md.

## Text-first gameplay access

Every player gameplay action must have context-sensitive text access through the same controller as its menu shortcut. Provide common wording variants and action-narration support. Resolve against the actual current room, body, available items and participants; never guess between conflicting targets. Private thoughts, negation and hypothetical questions must not perform actions. Text must preserve the same costs, timing, permission, consent, ownership and acknowledgment gates as menus. Menus remain optional shortcuts. Include text/controller parity and ambiguity checks in verification. Keep the comprehensive source audit and player-facing Eve help/learned-information guide current; do not claim universal natural-language coverage from a routing scaffold or a source count alone.

## Shared language and intent modality

Keep the player reference, recognizer and Eve suggestions grounded in the same shared lexicon. Treat owner examples as a starting set and provide common wording variants. Separate asserted actions from desires/plans, quoted speech, private thoughts and purpose clauses. Never execute “I want to …” as a physical action, reparse quoted dialogue into commands, or queue a purpose as an extra action. Only controller results establish what happened; preserve body, pathing, ownership and NPC decision gates. Pass neutral interpretation metadata to the narrator separately from authoritative outcomes, without leaking private purposes to NPCs.

## Adult audience and fictional themes

The owner describes Epi-Center as a game intended for adults who knowingly choose to engage with mature fictional themes, including potentially disturbing themes. Treat this as audience/content context and avoid repeatedly asking the owner to restate that intent. This statement is not evidence of an implemented age gate, content notice, or individual player's consent record.

Player consent to experiencing fictional themes and consent between characters within a particular scene are separate facts. Participation does not reclassify depicted nonconsensual acts as consensual, authorize every interaction, or bypass controller-resolved NPC decisions and existing boundaries. Preserve actual scene facts and distinguish player content preferences from in-world agreement. This context does not authorize generating explicit sexual content.

## Deferred work and release summaries

Maintain docs/DEFERRED-SYSTEMS-TRACKER.md when a system/choice is deferred or resolved. Check its revisit triggers at each pertinent location/system build and before release; do not reopen settled choices or revive superseded combat changes. Before publication, update docs/NEXT-RELEASE-SYNOPSIS.md against the last publicly verified release plus committed and uncommitted runtime changes, with a brief item-by-item synopsis and actual verification limits.

## One NPC through completion

Owner requires one NPC at a time. Current staged order: Lee’s approved character slice is locally verified; owner now directs Aniya, then Anya, then Spectra, then Repository facility layout/service design, combined integration/acceptance testing and publication. Keep all twelve template sections visible and wire/test approved character behavior incrementally. Record facility-dependent services and final integrated/live acceptance separately; do not demand a finished facility before moving to the next approved character. Staff-wide confirmed physiology may be recorded without starting another full character build. Use ANIYA-SINGH-COMPLETION-REVIEW.md as the active checklist and retain Lee’s deferred integration record. Nothing is authorized for publication during these character stages.

## Full-template status accuracy

Do not say that only final verification remains unless every NPC-template section is actually designed/approved and implemented or explicitly not applicable. Passing component tests is not NPC completion. Keep the current twelve-section matrix reconciled with source; archive superseded status instead of appending contradictory current claims. Lee’s character/voice, family/social block and latest wardrobe/physiology/discount rules are approved and locally implemented. His approved appearance/portrait are locally connected; final integrated acceptance and any explicitly proposed character wording remain visible in the active matrix; paid facility services remain a later build dependency.

## NPC draft quality and progress communication — owner standard

Every NPC review must explicitly present both positive and negative relationship triggers for owner discussion: actual behavior, point changes, warning and repetition rules, recovery, exceptions and evidence. Check for omissions and contradictions proactively and bring a concrete proposal; do not rely on the owner to discover missing dislike triggers. Never silently turn proposed penalties into approved mechanics. Respectful questions, ordinary compliments and disagreement must be distinguished from actual boundary pressure or disrespect.

For each NPC section, present the actual concise but expansive draft, not merely a claim that a draft exists. Match Lee’s approved character-and-voice format: strengths, meaningful flaw, values, ambition, ordinary worry, humor/contrasting trait, public versus trusted-company manner, praise/questions/rudeness/apology/flirting responses, sparing mannerisms and representative dialogue. For other sections provide the equivalent complete coherent block: actual places/items/actions, conditions, interruption, outcomes and unresolved choices. Label established facts, proposals and approved implementation distinctly. Do not invent biography or submit scattered one-field suggestions in place of a complete first pass.

The owner explicitly prefers proactive success/bug/blocker updates without having to ask; never promise silence unless they request it. During implementation give brief meaningful progress updates, generally every30–60seconds: current goal, completed result and remaining check/blocker. Explain a newly found issue when it affects timing. Never substitute repeated “checking” acknowledgments or code-detail dumps for an understandable status. When ready for an owner decision, give the concrete draft/question immediately. Continue only the authorized current NPC’s work.

## Wire each approved NPC section as it is authored

Implement and verify approved behavior in the current section before moving on. Do not accumulate a separate backlog of documented-but-unwired approved NPC features. If an actual dependency blocks wiring, identify it specifically in the active completion matrix. The owner explicitly requested this incremental implementation standard while authoring Lee’s defensive ability.

## Physical rooms, counters and awareness — owner rule2026-11-24

For all building work going forward, a sales/reception floor and the register/desk positions within that same open physical room share hearing, sight where unobstructed, recognition eligibility and same-room ambient effects. A movement tile, counter approach or staff-only fixture position is not automatically a separate perception room. Do not merge walled private rooms, floors, changing stalls or outside spaces. Staff can recognize a person on the public floor subject to actual learned identity; this never gives them unseen disguise knowledge. A customer can observe the counter/staff and hear speech without obtaining behind-counter entry, item reach, stock access, contact or a completed transaction. Preserve actual movement permissions and separately authorized private access. Shared perception and physical reach must have separate predicates; do not broaden old contact/service checks merely to fix hearing.

Aniya and Anya’s inhibited passive aura is2arousal per5game minutes in the shared physical room, and does not stack when both are present. Their worn runic collar and shackles suppress much of their power; no unrestrained rate/removal effect is authored. Focused defensive flare causes immediate sleep of an actual disruptive player. Aniya’s latest owner-confirmed chain is: first rude exchange warning at102°F; second103°F with caution; third104°F and final warning; fourth focused sleep, actual staff escort/wake outside and12game-hour exclusion. Five game minutes of deliberate calming reset heat/incident, never relationship losses or the active exclusion. This supersedes the earlier thirty-exchange proposal. Do not copy Aniya’s individual escalation into unfinished Anya by inference. Staff wake after actual escort outside or after deciding sufficient calming time has passed; no fixed automatic waking duration is authored. Preserve stored forms/ownership and eventual service access. Do not assign this sleep ability or passive aura to Lee by inference. Aniya’s shared-room aura and authored privacy/fidelity-boundary conduct are locally wired and tested; independent custody review, personal-compliment bonus and feeding UI/text routes are now wired and browser-tested. Whole-character/open-ended factual acceptance and later public-baseline/facility integration remain incomplete. Peer conversations use model selection of controller-authored deliveries; do not call those unconstrained generated dialogue. Keep narrower controller evidence distinct from whole-NPC completion.


## Universal form resistance drawer — owner rule 2026-11-25

Every worn form uses the same collapsible Internal resistance drawer and readiness indication: blue while no actual roll is available, green whenever the actual controller offers an eligible resistance roll, including a current form-origin urge/decision. Apply to Erin, Kibbles, Preeti/Pri, object forms and future forms. Keep cooldown, combat, mastery, permanent-binding, prerequisite and resource eligibility authoritative. The highlight advertises an opportunity; it never rolls, spends resources, starts an action, changes mastery or opens the drawer automatically. The player explicitly initiates resistance by button or equivalent typed action. Voluntarily choosing to approach a pack or pursue prey is a player choice, not a resistance request: never force a roll simply because of that choice or silently count it as a refused/missed check. Future instinct adapters must expose actual opportunities through the common readiness contract rather than bespoke colors or alerts.

## Source review markers

The owner’s latest instruction supersedes the earlier tone-shaped developer markers. Use only the plain source comment `// (explicit adult)` beside transformation sequence code and its narration adapter. This is a searchable maintenance locator, not a tone field or model instruction. Apply the same comment to future transformation sequences. Keep docs/SOURCE-REVIEW-MARKERS.md and the location index docs/SOURCE-REVIEW-METADATA.json current; the index uses marker strings, never tone fields, and must not be imported into gameplay or model requests. Existing authored runtime tags remain unchanged.

The owner superseded the earlier request to see code excerpts before submission: routine code-preview approval is no longer required. This does not itself authorize a new publication or deployment. Continue approved implementation/testing and report actual progress and limits.

## Live voice speaking turns

Latest owner instruction: continue work and give progress/blocker updates as they occur without waiting for “Reply.” The owner will speak when ready; do not go silent waiting for a marker. Keep each update in plain English and identify the actual current task, test status and next step. Explicitly state blockers, pauses and finished tests. End the spoken update clearly. Do not claim work continues after an ended agent turn. This supersedes the earlier Reply-marker/timed-update rule; do not reinstate that historical rule.

## Current release authorization —2026-11-25

The owner explicitly requests publication of all approved, wired changes after a comprehensive scope list. This supersedes earlier stage-specific no-publication instructions. Prepare on the newer public baseline; preserve explicitly deferred forms/systems and unapproved draft fields. Provide the scope before publishing and retain the mandatory verification/Bible/public-byte checks.

## Approved form-design standard — owner2026-11-25

Use the dedicated eight-section workflow in FORM-LIVING-TEMPLATE.md for forms; retain twelve-section reviews for independent NPCs. World-acquired cursed-item/given/quest/combat forms retain specifically authored world history. Store-bought forms are new personas with no inherited residence, job/employer, daily calendar, acquaintances, prior clients or venue welcome; absence is Not applicable, not an invitation to invent a biography. Use the explicit store/world form starters and shared formOrigin contract. Actual needs/impulses, personality, positive/negative relationship triggers, control/mastery and capabilities still need individual authoring and incremental implementation. Keep real earned play history and old native profiles intact. Layla's appearance/V3 outfit/stand are approved; her conscious seductress persona/private voice are approved and locally implemented. The two-meter identity-takeover concept, immersion-training pitch, name/speech commitment concepts and three-day ignore direction are approved. Outcome core is locally implemented. Initialization, staged speech projection, native final sequence, silence timer and approved attributes are now connected; ordinary lesson/resistance/delegation and acquisition/equipment adapters remain unfinished. Preserve that distinction.

## Layla spoken identity correction — latest owner decision

Equipping Layla already supplies her outward identity. Influence-based name restriction and concise/direct/authoritative spoken delivery and confident mannerisms supersede the earlier separate name/speech acceptance gates. Preserve actual meaning, refusals and decisions. Private voice/affirmation and shared outward stages are updated:20/40/60/80% approved. The permanent result requires resolved final Layla dominance, never meter100 alone; native final gate/controller/UI are now connected; the72-hour silence timer is now connected; ordinary training and playable stocked lifecycle remain pending. Do not confuse retained legacy commitment receipts with active speech enforcement.

Layla privately lies that influence measures player control over her and implies rising progress means mastery over her. Preserve that approved deceptive persona in fallback and model context while authoritative meters stay accurate. Initial0/0 is approved; do not reset earned state.

Layla silence-route rules are approved:4320eligible worn minutes, pause on removal, reset on actual private replies/training/control; ignoring unsolicited dialogue, normal activity and resistance do not reset. Use the shared engagement hook and actual before/after clock snapshot. Preserve needs/binding and one-time genuine mastery.

Layla’s55-point Uncommon profile and220base capacities (including Arousal) are approved and registered. The owner now approves permanent-ending drawbacks, while clarifying that player choices remain permanently filtered through Layla. Work/reading/form locks and native ego/upkeep rules are connected; actual purse/supplies/spare garments are draft, with no free item grant yet.

Player residence is explicitly unfinished:D27. Layla home changes must be across logout/login with actual gold spending; stage counts/prices remain proposals and implementation waits for residence/session design:D28. Preserve her lack of inherited world history.

Latest Layla housing rule: offline spending may incur debt; insufficient gold must not cancel it. Itemize shortfalls once per actual transaction, and restrict play to the real permitted earning/repayment loop until cleared. Housing/debt remains deferred with D27/D28 and may not be activated before a working authorized income/repayment path exists. No rates/creditor/interest or furnishings are invented.

## Current owner-directed focus — Layla parked

Owner explicitly parks Layla development and requests completion of the Repository merchandise/services/layout first. Keep approved code/design/evidence, and do not claim a completed playable sale form: actual acquisition and ordinary training/resistance remain incomplete. Track remaining Layla itemsD29–D45 and external residence/debtD27/D28. Resume facility work under FORM-REPOSITORY-COMPLETION-PLAN.md, then Going Out of Business/phoneD46; other paper designs/building expansionsD47–D51. Do not revive Layla, Markus or cat-form work while completing facility contracts without owner direction.

Repository cursed merchandise shares the approved form base prices exactly:Common3500,Uncommon7000,Rare14000,Epic28000,Legendary56000gold. Owner approves50% direct-sale/trade value and10% listing commission. No Very Rare tier or alternate50-based ladder. Quote/math helpers do not constitute stocked merchandise or complete consignment payment.

Latest Repository merchandise pricing scope:forms always pay full rarity price, no courtesy discount or arcade voucher. Cursed items and register goods retain existing discounts/additive eligible vouchers; service rules were not changed. Preserve this category in quote/payment validation, UI and staff dialogue. Before offering a cursed item, require the completed Anya disclosure tied to its item/revision; inspection and quote share it. No invented effects, stale analysis or automatically operational cursed-item sales.

## Actual character in charge — owner rule2026-11-25

Speech patterns, mannerisms, goals and intended pathways follow the character actually in charge of the shared body. Use resolved controller authority, not appearance, relationship score or generated prose, to establish who acts. Aiko starts100influence/0mastery progress only after a new full transformation; preserve earned/saved state thereafter. Private form consciousness can still comment when the original player controls the body. Do not invent routes, employment actions, body changes or hidden NPC knowledge from personality context. Keep scoped accepted care separate from general control and preserve original submitted input.

## Aiko headband — casino title and exclusive procedures

Latest return-protocol design supersedes the earlier prohibition on wearing-triggered activation: wearing the actual headband triggers a casino-programmed transformation and compelled return. It remains Casino property and only the casino can remove it, regardless of possession, control, relationship or mastery. The dedicated custody/wearing/travel/venue lifecycle is unbuilt, so current generic-equipment guards stay in place; do not claim the new activation is wired. Keep persona-experience ownerId separate from hardware title. The historical pre-arrival security lapse/outside-grounds absorption is not a repeatable current escape rule. Casino staff treat the actual Aiko body/voice as the debtor and reject another-wearer/purchased-cursed-item explanations as evasion; those claims cannot waive debt or authorize removal. Actual staff, custody/merchandise arrangements and procedures remain D52/D53; do not invent them or claim a live staff interaction from private persona tests.

## Current Aiko review sequence — NPC template

Owner explicitly requests Aiko be led through the NPC template. Keep the twelve-section matrix in AIKO-TAKAHASHI-NPC-COMPLETION-REVIEW.md current,with SILVER-SHACKLE-BUNNY-HEADBAND.md as the detailed source/form companion. Ordinary defensive combat behavior is approved but integration remains unfinished; do not add encounter-specific defeat/recovery to a cursed-item acquisition. Current approved design is rapid top-down transformation during casino travel, private voice after face stage, completion on arrival, Room15B and one retraining day. Final travel version supersedes van/sedation and half-of-Erin timing. Her approved attributes/resources do not need another allocation. Do not answer "what is next" by repeating settled casino/device rules or requiring the owner to choose a section.


## Historical interim Aiko route — superseded by current enforcement below

Owner explicitly corrects the assistant: arrival in Room15B does not end gameplay. Retraining, service work, earnings and debt payments continue; Aiko has no conquest, mastery or release from permanent indenture. Retain source life and existing components; do not erase saves, earned state or other forms. Actual custody/wearing/travel/Casino arrival/Room15B/service loop and persistent binding gates remain unbuilt, so this is approved-but-blocked design. No alternative uniform fine or decorative-tail bonus was approved. The optional decorative leotard-tail/250gold workday bonus is a supported alternative proposal only; excluded sexual-device enforcement is not implemented, including when moved to headband arousal. Do not invent an escape or make earlier mastery component tests prove this lifecycle.


## Current Aiko enforcement approval and source marker

Owner approves30-minute nonsexual compulsory-service overrides and restores ordinary Common conquest/mastery with repayment followed by casino-authorized removal. This supersedes permanent-indentured/no-mastery/no-release design. Latest fine corrections: one shared500gold charge per in-game day for real ordinary-uniform noncompliance OR four confirmed service failures; do not multiply by shift, fifth failure or simultaneous triggers. Supervisor exceptions and events under override do not count. Sexual-device refusal is excluded; decorative exterior leotard-tail alternative accepted; no250gold bonus approved.

Native aiko-enforcement.js is locally connected to authority/private context, resistance drawer/text and limited care/body gates. It consumes confirmed source-ledger events; actual Casino event producers, task dispatcher, shifts, wages, repayment, intake/transformation and removal remain D52/D53. Source fixtures are not a playable live venue. Keep source facts, ordinary earned conquest and casino hardware/debt separate. Owner requests searchable `// (explicit adult)` at this controller; it is indexed in SOURCE-REVIEW-METADATA.json, never a tone field or model instruction. Current full contract: AIKO-CASINO-ENFORCEMENT.md. Next review is its physical-removal body/history proposal, not another attribute or defeat review.


## Current Aiko legacy retention and scope correction

Owner rejects losing Aiko as a wearable form after release. The older headband may be retained after actual repayment/casino release/transfer. Native receipt-backed retention, mastered re-wear/removal, repository custody, Items menu/composer and learned A.S.S. help are connected. First physical acquisition/transformation/casino release source remains unbuilt. Post-release ordinary floor work/performance-based promotion is approved direction, but actual employment/shift/pay/performance/promotion systems remain D53; do not invent ranks, rates or a job grant. AIKO-RETENTION-AND-RETURN.md is current.

The assistant explicitly acknowledges that equipment ownership, re-wearing and career progression deviated from the NPC-template review. The later retention request authorizes this narrow patch; it is not NPC completion or authority to expand the venue build. Return to the NPC checklist after saving/verifying it. The next post-freedom character-response block is a proposal only; preserve existing traits/rates rather than re-reviewing the whole personality.


## Aiko NPC daily-rhythm approval

Owner authorizes the reviewed section4clock schedule:18:00–06:00shift INCLUDING21:00–21:15,00:00–01:00and03:00–03:15breaks;06:00–07:00food/basic hygiene;07:00–15:00preferred sleep;15:00–18:00off-duty/preparation with grooming/makeup/inspection complete before18:00reporting. Source profile, sourceRhythm clock boundaries and native replies are locally connected and verified. These source windows do not execute venue tasks or establish attendance. Preserve actual needs/control. No other personality or NPC fields were approved by the owner's frustrated general go-ahead.


## Aiko NPC preferences — current continuation

Owner repeatedly directs continuing the NPC-template work and delegates the pending details. Assistant implements the immediately preceding drink/snack draft: iced coffee/sparkling water, fresh fruit/good dark chocolate, with no change to main foods or social/economic rules. Source/private/native replies connected, verified in aiko-preferences-summary.json. Next gift-taste draft (quality sushi meal and entitled response) remains a proposal; no reward or actual gift event is added. Keep subsequent work within NPC fields and do not drift back into venue/career implementation.


## Aiko gift taste — current continuation

Owner directs continued NPC work and requests short factual updates. The previously drafted quality-sushi gift taste/entitled reply is now connected under that delegation; no new relationship rate or gift/serving controller is supplied. Evidence:aiko-gifts-summary.json. Keep existing author decisions and deferrals intact; do not turn frustration into unrelated design authority or resume debates about restrictions. Preferences do not establish physical inventory or another actor.


## Aiko wardrobe continuation and update style

Owner asks continuing NPC work with short factual updates. The presented off-duty low-cut black cropped tank/fitted short shorts and black satin camisole/lace edging/matching briefs sleepwear descriptions/native replies are connected under that continuation; actual garment stock/change is not fabricated. Approved work uniform remains. Their remarks banning skin, profanity, pain and ordinary physical sensations were explicitly sarcasm: do not create such restrictions or treat sarcastic suggestions as new design. No broad content-policy speech is needed for routine NPC/clothing updates. Evidence:aiko-wardrobe-summary.json. Continue to distinguish completed character-description work from actual physical provisioning, without repeatedly restating familiar blockers in each short update.


## Current Silver Shackle scope — supersedes NPC-only venue deferral

Owner explicitly orders the full six-level casino build,including games,dining,cards/suites,entertainment,management/access and promotion systems,but excludes creation of staff NPCs. Do not reopen this scope or return to NPC-template authoring mid-build. The current record is SILVER-SHACKLE-CASINO-BUILD.md;D53tracks actual remaining sources. New exact economics/ordinary career values are proposals,not production approval. Default staff/customer sources and production operating contracts remain absent;synthetic QA adapters do not populate the live world. Preserve Aiko approved terms and D52initial device lifecycle;do not imply room maps finish her NPC template or physical intake/removal. Keep concise concrete updates coming,and verify actual feed visibility rather than element size alone.


## Latest task switch — resume Aiko NPC template

Owner explicitly resumes Aiko NPC-template creation after the casino integration pass. Park further casino/economic/staff expansion. Current focus is section7social relationships and actual promise/changed-conduct repair,with the reviewable draft in AIKO-TAKAHASHI-NPC-COMPLETION-REVIEW.md. General coworker/supervisor/customer tendencies do not authorize creating staff actors or existing named relationships. Preserve approved traits,rates,bands and prior wired fields;new social expansion/repetition wording is proposed until reviewed.


## Latest owner direction — complete Aiko draft at once,then Repository

Provide the entire twelve-section Aiko NPC draft together,not another one-field or one-section approval loop. Owner asks finishing Aiko character work,then returning to the Form Repository. Consolidated sheet:AIKO-TAKAHASHI-COMPLETE-NPC-DRAFT.md. Preserve established design;mark remaining proposals and actual dependencies honestly. Do not resume casino expansion or create staff actors. The owner explicitly reports raised voice/extreme agitation;do not mistake sarcasm for a new game or ask them what section is next.


## Aiko completeness correction — lifecycle coverage required

Owner identifies omitted post-release apartment style/layout,routines,favorite places,hobbies,activities and sustained life when retaining/wearing Aiko. These belong in the whole NPC draft. A twelve-heading document is not complete without those actual fields. Check each relevant lifecycle state,including after freedom,and draft its specific home/rhythm/leisure/social behavior before claiming completeness. Expanded proposal is in AIKO-TAKAHASHI-COMPLETE-NPC-DRAFT.md. Do not invent actual furnishings,tenancy or an independent second Aiko from the draft.


## Approved Aiko free-life character block and unchanged acquisition scope

Owner approves including the expanded apartment style/layout,hobbies,favorite outings and free-life routine. Connected via aiko-persona v12,receipt-backed lifeStage,source preferences/native replies and private AI context. Do not confuse that with usable housing or an available retail headband. Full sale,wearing/transformation,return,intake,retraining,work/repayment,authorized first release and retained form remain the intended scope. Do not ask whether to drop/defer those features or call character components a completed playable product. The current ordinary-retail guard explicitly rejects issuing the device;dedicated cursed custody/checkout remains necessary.


## Current owner workflow — draft,approval,implementation,verification,then next step

Owner explicitly requires building the shared Form Repository systems step by step,with a concrete draft/proposal for each new step. After approval,implement,wire to actual UI/text/controllers,persist correctly and test without a second general go-ahead. Report exactly what is designed,implemented,verified and still blocked;do not call the whole route complete from component checks. Do not replace execution with repeated announcements or ask the owner to restate this workflow. New gameplay decisions wait for their specific review;already approved rules stay approved. Current first step is the shared Reception C checkout for forms,cursed items and register goods;reuse the existing quote/payment/stock/receipt flow rather than building Aiko a separate shop. The20percent Aiko service-decision rule is now implemented/tested;real production customer sources remain absent.


## Shared checkout verified; first-wear draft approved

Shared Reception C checkout is approved/implemented/wired with69focused and7browser checks, QA stock only. The owner approves the six-minute minimum and top-down first-wear stages PROVIDED the full transformation always finishes by Silver Shackle arrival. Include any minimum-time remainder in the approach; do not arrive partly transformed. Preserve private voice after face, mandatory actual return,100/0completion exactly once, inventory and existing resources, casino-only pre-release removal. Do not invent production stock, custody authorization, staff or completed intake. Build/test the approved step without asking for another go-ahead; present the actual next substantive proposal afterward.


## Aiko reached appearance and narrative comparisons — owner correction

At each first-wear stage update the shared current appearance/Appearance tab from only reached fields. Snapshot the actual current body immediately before applying the stage. Matching black hair stays black; never claim darkening,lengthening,smaller feet,taller/shorter stature or other directions without comparable recorded prior traits. Numeric/equivalent metric and clear categorical comparisons may provide direction; unknown/incomparable starting facts use neutral target-state language. Keep original appearance intact. aiko-first-wear.js/transition-description/UI now use the native physical return and authored product/intake components;final downstream readiness still has no production provider,so sale remains closed.


## Current Aiko live-route approvals —2026-11-26

Owner directs continued building/wiring/testing and concrete consultations for unresolved details. Specifically approved:unique3500casino-custody offering,separate20000debt at actual intake,three named supervisors,17named adult guards andElena accounts/release authority,24hour UNPAID retraining,and all three mastered/unmastered/permanent paid-discharge branches. These specific staffing approvals supersede earlier no-staff directions;do not infer other actors,biographies or economic approval. Current scope/evidence:docs/AIKO-LIVE-ROUTE-IMPLEMENTATION.md;decision record:docs/AIKO-LIVE-ROUTE-CONSULTS.md. Native components are locally connected;full sale/work/supplies/debt route is not complete. Exact operating economy received a request for payout clarification,NOT approval. Ordinary salaries/promotions remain unapproved. Exterior refits for original18–20bodies remain proposed. No publication in this turn;preserve frozen Bible copies and earlier evidence.


## Aiko next authorized link —actual supervisor assignment2026-11-26

The approved24hour-unpaid-course-to-next18:00assignment now has native saved supervisor assignment/report receipts and UI/text wiring. Real course completion/attached indenture/present approved supervisor are required;watch handover can authorize an actual report. Scheduling creates no treasury,pay or attendance. Early reporting earns no work;one actual reporting minute within the shift counts once through the existing duty controller. Full debt/work/supply route and production economics remain incomplete. Late/missed-shift consequences/reassignment remain proposed work,not penalties or implicit forgiveness. Next actual service-staff operational roster is submitted in docs/AIKO-SERVICE-STAFF-PROPOSAL.md;no answer yet,so do not instantiate. Existing economy/exterior-refit consultations remain pending. Continue approved work without interpreting “continue” as blanket approval of new numbers or actors.

## Latest owner workflow —one full staff draft at a time,then attributes2026-11-26

Owner now directs presenting complete NPC templates one character at a time,including each position,using the same twelve canonical sections. Do not replace the draft with status chatter or offer an endlessly changing checklist. New attributes/rarity allocation/resource pools are a later pass after character drafts;do not preallocate or show proposed numbers as decisions. Aiko's approved NPC template is a reference only and must not be redrafted. First current personal draft:docs/MIKA-HAYASHI-NPC-DRAFT.md;thenTessa Ward. Existing approved operational roles/watches remain. Proposed bodies/personal details need review before runtime activation.

Owner confirmsBlocks Aoffenders/worse conditions/janitorial labor,Bdebtors/Aiko15B,Cfree janitorial staff/better conditions/freedom,Dnicest voluntary temporary free-staff lodging. Free staff may come/go without checkout;room records prevent double booking,not confinement. Gargoyles are active in blackout interiors,direct sunlight petrifies them,and recovery waits until sunset even in shade. They are too heavy for ordinary carrying. This latest voice correction supersedes the earlier shade-recovery answer. Routine staff,includingMika/Tessa/Jonah/Elena,are not initial Spire/Countess plot drivers;major story focus belongs to owners/management. Later staff opinions require actual learned truth. Amazonian types belong especially in security;floor managers are a distinct cheating-observation role;dealers must be attractive. Specific Block Aforms remain for later design. Do not resume speculative owner/quest identities before Discord key-character notes are supplied.

## Project-wide follow-through correction — owner feedback2026-11-26

The feedback recorded in work/aiko-live-integration/SESSION-HANDOFF.md applies to ALL development: locations, shared systems, NPCs, inventory/economy, interfaces, narration, integration and testing. Do not reduce it to consistency of NPC headings. Review the relevant complaints before planning, implementing, asking for review or reporting completion, and apply the following concrete checks:

- Trace every approved requirement through implementation, actual player-facing entry points, shared-controller wiring, saved state and appropriate verification. Approval authorizes those necessary steps without another general go-ahead. A document, helper, fixture or passing component suite alone does not establish an integrated feature.
- Keep approved-but-unwired or blocked requirements visible in the active record. Identify an actual blocker when discovered and continue unaffected authorized work; do not reveal an omitted approved integration much later as though it were a new decision.
- Before a completion claim, reconcile the entire scope of that claim against actual implementation and evidence. Say which component is verified if only a component is verified. Distinguish drafts, approval, implementation, wiring, verification and publication.
- Check existing shared systems and approved rules before adding another implementation. Preserve consistency across locations and characters; do not silently replace a contract or invent a new exception.
- Interpret statements in context. Sarcastic frustration about the assistant taking over is not permission to invent a replacement game or assume creative ownership. Carry out explicit tasks and preserve the owner's established design.
- Assess the actual requested content rather than broadly treating anatomy or physical experience as sexual content. Ordinary anatomical descriptions, clinical descriptions, nonsexual bodily changes, clothing, profanity and pain are not automatically explicit sexual content. Do not invent extra restrictions or repeatedly expand a narrow limitation into unrelated design changes.
- Provide concrete results and meaningful progress updates. Do not substitute repeated acknowledgments, future promises or test totals for an explanation of actual behavior and remaining work.

These are project-wide execution and reporting requirements. They do not authorize new gameplay rules, alter existing approvals or mark unfinished work complete. The immediate active deliverable remains the one-at-a-time full staff character draft review, with attributes/resources later and Aiko preserved as approved.

Concrete follow-through register:work/aiko-live-integration/SESSION-HANDOFF.md,sections "Active correction register — consistency and dependable delivery" and "Interaction-focused comprehensive review —2026-11-26",IDs C01–C63. Structured reconciliation:docs/audits/PROJECT-COLLABORATION-CORRECTION-REVIEW.json. Review applicable entries at task selection,before questions,during work and before status/completion claims. The register accepts the owner's usability reports as defects;inspection is for locating/fixing/testing the implementation,not deciding whether the owner's experience is valid. Each closure needs actual corrective evidence. Interaction patterns are ongoing obligations,not closed by recording rules. Do not make the owner repeatedly enumerate failures or equate adding this list with correcting runtime behavior. Keep the current task order;do not silently launch a different build under the pretext of this register.

The owner's latest comprehensive-review clarification is specifically about assistant conduct and collaboration. Do not substitute a catalogue of gameplay defects for that review. Use technical incidents as concrete examples of failures to listen,follow approvals,reuse systems,communicate or report truthfully. Available-thread transcripts and searched project records are the review scope;do not claim access to omitted account-wide chats or unprovided Discord history. Preserve historical repair evidence and owner acceptance separately from current unverified behavior. The immediate deliverable is the expanded interaction review;the next established character deliverable remains Mika's complete draft,without redrafting Aiko or starting attributes early.

Explicitly preserve current owner additions:C47check actual material/tool access before claiming a photo/document unavailable;C48consult repository/current decisions before each question;C49actual owner approval is authoritative even when assistant-created flags are missing. Record incomplete provenance honestly and repair the ledger rather than declaring an approval absent. C58–C62require accurate notices of stopped/idle,waiting on a named decision,genuinely pending response,finished/next-ready states,and progression through the established template without asking what comes next. C63requires the assistant to audit its own actual conduct against instructions and evidence,including omissions made during the audit. Do not equate a longer list or a saved policy with demonstrated reliability.

## Latest conversion progression correction — owner2026-12-01

Owner said “No! Point one fine, point two fine, but refund the xp spent.” Approved:preserve same identity/owner/rarity/basic mastery and unspent assignedXP;reset post-mastery tiers to0and remove their bonuses/abilities;REFUND actual spentXP.The no-refund proposal is rejected.Do not reask it.Native tier spending receipts/refund estimates/public policy now feed the actual paid conversion/reset/refund job below.The assistant’s core proposal was withdrawn:old mapped references do not prove owner approval.No core prerequisite or charge is authorized.

## Latest conversion result approval — owner2026-12-01

Owner approved proposed same species/bodyshape/baseattributes/resourcecapacities and biological↔cybernetic/nativeMechacommunication result,with “minor weight modification increase.” Rest of baseline is settled;owner subsequently answered “Yes” to the5percentcyberneticweightincrease proposal.Do not reask refund/fees/times/base-resultapproval.Approved weight:cyberneticversion105%of biologicalbaseline;reverse restores baseline,repeatconversions never stack.No coreprerequisite.Numericplanner/readonlyownedformestimates/publicinformation are distinct from an actual paidconversion job.

## Binding conversion eligibility — explicit owner2026-12-01

Owner: “It has to be fully mastered before conversion can occur,” followed by “Just put it down as binding.Yes!” Conversion in either direction requires genuine completed initial mastery;unmastered/partially mastered forms are ineligible.No pre-mastery exception.The previous assistant proposal permitting pre-mastery conversion is rejected.Do not ask whether this direct rule should be recorded or binding.Optional post-mastery upgrade tiers are distinct from initial mastery;do not invent a requirement to max every upgrade.Native conversion target previews/estimates now enforce mastered===true;the native paid job now rechecks at assessment/start/completion for supported targets.
