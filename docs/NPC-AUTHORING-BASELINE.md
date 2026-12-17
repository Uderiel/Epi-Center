# Consolidated NPC authoring baseline — 4 December 2026

Baseline `npc-authoring-2026-12-04-r1`. This consolidates the existing requirements before further interviews. Core counts stay12NPCsections,8formsections,24appearancefields and12relationshipfields. No extra biography, romance permission, fee, score or quest is approved by this checklist.

## Full existing NPC checklist

### 1. Identity and lifecycle

Name/aliases; adult age where relevant; species/body; pronouns; appearance and approved art/provenance; occupation; stable IDs; residence/floor/unit and discovery rules; public versus private identity. Explain whether this is an independent NPC, a conscious form, an object form, or a linked NPC/form. Define what exists while unequipped, acquired, active, released and mastered. Never duplicate a person offscreen to service a schedule.

### 2. Character and voice

Three defining traits, a contrasting trait, strengths, flaws, values, ordinary worries, ambitions and boundaries. Specify speech rhythm, humor, work/private differences, changing mood and representative short dialogue. Include interests with usable conversational substance and remembered actual events. Avoid stock keyword monologues and repeated gestures. Original-player thoughts and undisclosed form history stay private.

### 3. Capabilities and physical profile

Anatomy, senses, locomotion, speech, manipulation, clothing and equipment compatibility; actual attributes, rarity and resource ownership; ordinary civilian combat or appropriate existing animal/object limitations. Explicitly state unavailable actions. Derive gameplay numbers from the current engine and label new tuning. No copied human hands/speech, resource refills or invented powers.

### 4. Daily rhythm and interruption rules

Provide a readable weekday/weekend rhythm, work/lunch/commute, sleep, personal care, meals, exercise, hobbies, errands and social availability. Use windows and priorities rather than a compulsory minute-by-minute script. Specify actual destinations, route costs, doors/floors, preparation time and legal movement.

Resolve urgent needs, work commitments, agreed appointments, ongoing player engagement, optional routines and rest in an explicit order appropriate to the character. Describe greetings, departures, delays, cancellations and resuming interrupted work. Bulk time, live time and reload must not invent completed actions. Sleep/absence blocks unavailable interactions.

### 5. Home and personal belongings

Describe the shell separately from the character’s furniture and atmosphere. Cover living area, kitchen, bedroom, bathroom, clothing storage, entrance/hall storage and special spaces. Give a consistent palette, materials, lighting and personal keepsakes. Preserve real navigation and nested drawers/Back; do not clone another character’s decor.

For each usable object define action, duration, prerequisites, owner, stock/custody, saved effect, feedback and failure state. Decorative items may be decorative, but must not advertise a nonexistent use. Include laundry/dishes/used containers and product use where applicable. Receiving food must create a usable inventory serving when intended, rather than merely describing one.

### 6. Wardrobe, care and dietary preferences

A curated individual wardrobe plus presets for the character’s actual roles: work, casual, hosting, exercise and bedtime as appropriate. Define worn/clean/dirty/stored ownership, footwear constraints, private changing and missing-stock behavior. Care includes relevant hair, skin, bathing, grooming and scent with actual effects; no medical claims from ambience.

Meals, snacks and drinks need distinct preferences, real recipes/items, finite quantities, preparation, serving, consumption and cleanup. Purchases need funds, hours, travel and custody. No automatic pantry or wardrobe replacement unless expressly designed.


All applicable existing and future personal food stores use `grocery-flow.js` through `household-groceries.js`: actual paid pickup/standard delivery/paid instant delivery creates owned bags; only a separate authorized four-minute put-away makes supplies usable. Preserve actual household funds, quoted prices, existing paid orders, native workers and delivery schedules. Richard’s bot is the default worker; Charity receives supplies from couriers/helpers and stores them when free. New authored food stores must call `registerHousehold({id,resolve,exists,homeLocation,drive,...})`; incomplete registration is rejected. The live game clock automatically runs arrival/pickup/bag/put-away services for new registrations, and existing nearby controls discover registered owners. `drive` must use the actual actor route; the resolver must supply its actual catalogue, account and physical permissions. Do not invent an unbuilt home or pantry to satisfy the contract. `scripts/audit-household-groceries.cjs` is part of development validation; native conformance tests cover a future registration without editing the existing household list. Commercial sales stock remains separate from personal grocery storage.

### 7. Relationships, visits and social agency

Map specific people, history sources, mutual attitudes, known identity, trust and unresolved tensions. Use the one directed relationship value; keep recognition, mastery and consent separate. Define introductions, invitation/acceptance, entry permission, actual travel, hosting, room access, follow/escort, departure and follow-up. Proposed friends are not spawned actors.

Friendship, respectful dating and special transformation routes need independent eligibility. Neither high trust nor a purr is blanket consent. Define optional participation, refusal, ending contact and proportionate consequences for real actions. Do not punish ordinary declined attention as misconduct.


Preferred gifts use the existing shared gift controller with authored qualification/readiness/response hooks when needed;see PREFERRED-GIFT-CONTRACT.md. Actual item custody and saved event receipts remain universal,including for future NPCs. Character-specific quality/fit/band rules belong to the authored policy,not a separate transfer implementation.

### 8. Work and public life

Actual workstation, tools, colleagues, products, meaningful work outputs and approachable task checklist. Track acceptance, progress, retrieved materials, meetings, submission and one-time rewards. Give meetings real turn-taking among present people, with interruption/room-directed speech. Employer property, expense allowances and wages stay separate from player inventory/funds.

### 9. Special form or quest route

Trigger versus safe examination/pickup; explicit agreement where relevant; authored transformation stages; preserved original state; physical capabilities and viewpoint; internal voice/instinct; opposition stat and meter; shared mastery/cost/cooldown/dice; gear/collar behavior; repeat acquisition; permanent completion; exact reversion conditions and reverse stages; safe placement and retained objects. Specify first-time and mastered-repeat flows separately. Mark this section not applicable when no special route is authored.

### 10. Narration and AI contract

For each important event supply an AI-off result and sensory description based on actual body/activity/presence. Emit timely movement, arrival, pressure/contact change and interruption feedback instead of long unexplained silence. Separate fictional media from world events.

AI expands recorded facts and responds to the actual conversation; it cannot move actors, spend stock, grant progress, invent dialogue as completed history, disclose private thoughts or decide consent. Give it speaker, directed/local audience, real listeners, activity, relationships and bounded recent memory. Cover disabled/failing/stale AI and duplicate prevention. Clearly distinguish mock tests from real-provider prose acceptance.

### 11. Persistence and implementation plan

List canonical modules/adapters, additive fields/migration, old-save interpretation, unique item IDs, finite budgets, exactly-once effects, interrupted jobs, reload boundaries and three-slot isolation. Do not migrate unknown history into invented attendance or relationships. Identify dependencies on unimplemented venues/NPCs. Deliver coherent playable slices with explicit limits.

### 12. Completion and verification matrix

For each promised feature record design status, runtime location, automated evidence, actual browser flow and owner acceptance. Include a normal complete day, work→home, an interrupted visit, sleep/absence, time jumps, stocked/empty inventory, ownership, reloads, alternate body, mastery/repeat route and phone navigation. Add route-specific failure/reversion tests. Use meaningful tests, not assertions that merely repeat descriptions.

Release handoff must state branch, exact runtime commit, tests, public link, blockers/limits and exact next action. Update this template whenever a character exposes a reusable missing category; keep character-specific taste and tuning in that character’s dossier. “First playable package complete” does not mean all future content or personal acceptance is finished.

## Complete relationship checklist inside NPC section7 / form section5

All twelve rows are reviewed for every applicable character. Courtship/courting is one row. Refused interest and the approved general ending style are distinct coverage in the last row. A mandatory initiating/receiving-breakup split was withdrawn; no extra scenario interview is imposed. An existing field name, broad taste or rejection answer alone is not proof every required part is supplied.

1. **Dating availability, attraction and route context** — Current relationship/status and route applicability; Attraction, preferences versus exclusions; Existing partner/marriage and NPC/form/body representation.
2. **Archetype threshold and exceptions** — Existing archetype consideration threshold and authored exceptions; Route/identity/knowledge/presence prerequisites; Consideration separate from acceptance/access/contact.
3. **What they value in a partner** — Desired qualities and compatibility; Dislikes or incompatible conduct already authored; Values and motives without inventing history.
4. **Courtship / courting: early interest and progression** — How initial interest is expressed and who may initiate; Pace, confidence/insecurity and reciprocity; Transition toward a relationship without equating friendliness with interest.
5. **How they express affection** — How care is expressed in words/actions; Characteristic strengths and flaws in attention; High-level adult preferences only where actually supplied.
6. **How they respond to thanks/affection** — Response to thanks and praise; Response to offered affection within actual boundaries; Private/public differences only if authored.
7. **Public physical-affection boundaries** — Comfortable forms/degree of public affection and limits; Work/social discretion and actual partner context; Exceptions kept distinct from a universal rule.
8. **Private physical-affection boundaries** — Private closeness/affection comfort and limits; Pace/initiation/preferences where consequential; Dating/entry/preference does not authorize an action.
9. **Hurt feelings, apology and repair** — What causes hurt/withdrawal or disagreement; Cooling-off and apology/repair style; How harm is addressed; no automatic forgiveness or invented numerical effects.
10. **First-date style and preferred shared time** — Preferred ordinary/first-date style and who tends to lead; Real venue/body/schedule applicability; Special transformation/date routes kept separate.
11. **Specific gifts and discovery/transfer rules** — Specific liked gift examples or matchable types, distinct from broad taste; How preferences are learned and actual item availability/owned transfer; Existing reward, refusal/repetition/save rules; no guessed favorite.
12. **Refused interest and relationship-ending style** — Response to declined interest/invitations; Usual relationship-ending style and boundaries; Only authored practical consequences; no automatic penalties or compulsory extra scenario variants.

## Existing appearance and form contracts

Appearance uses the existing24fields in this order: Age (18–90), Starting gender, Feet, Legs, Hips, Buttocks, Waist & abdomen, Back & shoulders, Chest, Arms, Hands, Fingers, Neck & voice, Face, Eyes, Ears, Scalp hair, Skin, Genital anatomy, Scent & physiology, Height, Weight, Build, Tail. Exact measurements remain owner-authored/reference-backed or explicitly unspecified; no fictional anatomy is inferred to fill blanks.

Forms keep8origin-aware sections: origin-and-identity, body-and-capabilities, mind-and-communication, needs-and-impulses, relationships-and-memory, control-and-mastery, ownership-and-equipment, persistence-and-verification. Store-produced forms do not acquire inherited jobs/homes/history to fill NPC-only rows. Internal Erin is not a duplicate external NPC.

Conditional business/service, companion, quest/chip/progression requirements stay attached to the relevant existing sections. Inapplicable or parked systems are labeled, not fabricated or activated.

## What changed in this reconciliation

- Courtship was already required; make “courting” the visible synonym instead of treating a new label as a new category.
- Richard’s rejected-invitation answer did not supply a relationship-ending style. Priya’s approved clear/private ending does. The subsequent attempt to require separate initiating/receiving breakup scenarios was another unauthorized expansion and is withdrawn.
- Specific gift evidence was already required. Richard’s general high-quality/image-conscious taste is approved, but concrete preferred-item evidence remains open.
- Priya’s actual approved spoken batch and supplements are preserved. No unspoken replacement draft is promoted to canon.

## Current relationship coverage

| Character | Established | Partial | Unresolved | Not applicable |
| --- | ---: | ---: | ---: | ---: |
| Sal | 11 | 1 | 0 | 0 |
| Richard Carter | 12 | 0 | 0 | 0 |
| Priya Shah | 12 | 0 | 0 | 0 |
| Nadia Voss | 1 | 3 | 8 | 0 |
| Charity | 2 | 6 | 4 | 0 |
| Tits | 2 | 9 | 1 | 0 |
| Erin Lillard | 2 | 6 | 3 | 1 |
| Daniel Mercer | 2 | 6 | 4 | 0 |

The detailed field/source cards remain in RELATIONSHIP-AUTHORING-COVERAGE.md. These are reviewed-source statuses, not evidence that answers do not exist in unavailable chat history. Read current records before asking. Daniel remains a conditional married review, not permission for a player affair; ordinary animals/nonphysical or unapproved routes keep explicit applicability.

## Completion and revision rule

Every section must state accepted facts, proposals, actual gaps/deferrals/N/A, controller and AI path, current checks and separate publication/acceptance. A character-description update is not an implemented date, gift transfer or physical interaction. No completion claim from the number of headings alone.

Use this baseline for the current/future review. No silently introduced extra category. A later reusable addition requires an explicit revision, rationale, affected-record inventory and one bundled review; preserve settled facts and do not reopen completed categories casually.

## Inventory and evidence

Actual runtime registrations, appearance profiles, loaded modules and referenced image files are recorded in audits/NPC-AUTHORING-BASELINE-INVENTORY.json. Existing portrait approval records are reused; dimensions/reference existence do not pretend to be a new visual acceptance of every image. Current checks and limits are in audits/NPC-AUTHORING-BASELINE-VERIFICATION.json. Earlier source/test checkpoints are historical.


## Additions awaiting review

None is silently made mandatory in this consolidation. Any future genuinely new category or scenario requirement must be listed with reason and affected records in one proposed revision before character backfill. The current core remains unchanged; this pass enforces existing requirements and withdraws the unapproved extra breakup scenario.


## Subsequent approved Richard completion — 4 December 2026

After the audit exposed the actual gaps, the owner approved a private/composed practical separation protecting public image and good whiskey/understated wellmade watch gifts, then directed saving. Those answers are now saved and qualified gift matching is connected to actual owned-item transfer. Current evidence:work/relationship-consistency/richard-final-save-verification.json (94native/14browser checks from completed actual runs). Earlier audit gap statements remain historical explanation; they are not new unanswered Richard questions. No new field or publication. Nadia remains the next NPC backfill, not skipped.

## Shared player appearance access —5December2026

Existing public appearance/portrait facts must feed the shared npc-appearance-access contract. Every registered independent NPC inherits a visible communication-panel Look at NAME control;location panels use the same renderer/button. Supply existingpublicAppearance/portrait/portraitSize metadata on scene registration when not already in the approved catalogue;never expose private AI biography. Mark form-derived actors explicitly;their form appearance route remains. This adds no new character authoring section or field category. Unknown art/details remain unknown,not invented. Phones are deferred to the future facility.

## Shared business freight —5December2026

Applicable future physical store suppliers register actual business accounts,order authority,authorized receiving and transactional stock effects with business-freight. Packing/pricing/reserve-before-profit and the common game-clock lifecycle are inherited;no per-store fee interview or separate timer. Do not create shipments for abstract fabricated-on-demand stock or apply nextday business freight to personal groceries. Existing quotes/paid receipts stay unchanged.

## Shared pet collar runtime contract — 5 December 2026

For every existing or future NPC that actually owns/collars an animal, use `EpiCollarEscape.registerSource`. Supply the actual collar/form/owner/custody, awake perception, source pet classification, connected movement/search geometry, accessible real hiding places and physical reach/barrier callbacks. The registry adds actual worn-tag recognition; the shared game clock and room-panel renderer supply timed animal actions and default notice/recovery processing. A native household routine uses `nativeRoutine:true` and calls shared `goal`/`npcStep` through its actual movement/action slots; otherwise `canAct` must check and reserve its real NPC action budget. Registering a source does not create a collar,adopt a guest,grant home access or define a new bell item. The new-source regression must pass before a consumer is called integrated. Current parameters and physical custody rules are in UNIVERSAL-COLLAR-ESCAPE-IMPLEMENTATION.md.

Harness handlers for current/future authored animal fitting use `pet-harnesses.registerHandler`,actual custody/presence/accepted fitting and shared form/body compatibility;use shared retail product records and freight packing. Purchase does not equip or grant NPC agreement. Current implementation:PET-BOUTIQUE-HARNESS-IMPLEMENTATION.md.

Applicable current/future actual collar actors use the shared physical clasp source/fitter contract for PIN installation/removal and conditionalescape;only installer auto-knows the PIN,no wearer/client/model auto-disclosure. Existing registered actual player/NPC/local-player speakers share Sal clasp-complaint handling without fabricated visits or ownership. CODE-LOCK-CLASP-IMPLEMENTATION.md records the approved baseline and limits.

Current/future smart-leash consumers must reuse shared identified retail/freight and `smart-leashes` clip/pair/hold/release/unclip/claim gates over actual registered collar sources. Pairing requires the actual existing handler and clasp; possession never creates ownership. Every purchase description must say pairing rejects unsupported ownership claims and does not physically prevent theft. Real leading needs an authored connected native movement adapter; no remote restraint, teleport, fabricated pet or extra escape DC. Shared walking/fire-escape guards and source-stage co-presence checks apply. Preserve ordinary held-strap physics when electronic pairing is invalidated. New consumers must test actual player/NPC authority, paid custody, real edges, refusal/remote paths, slip/reload and shared restocking. See SMART-LEASH-IMPLEMENTATION.md.

All current/future ordinary animals,including player animal forms,must use animal-comprehension and the actual speech-translators/collar/clasp registry. Humans and anthropomorphic animals retain comprehension;mastery/player consciousness does not exempt a full ordinary animal. Actual directed/ambient human speech beyond basic cues is unintelligible without a fitted receiver;include goodgirl/goodboy/badgirl/badboy. Preserve sensory narration,visual actions,private thoughts and mechanicalUI. Use shared per-listener scene hearing and native NPC input,not raw human semantics;equipped translation grants comprehension only,never human speech or automatic obedience. All feed/history/generated-result displays must retain heard-time comprehension;later fitting cannot decode prior unknown speech. Journal observations cannot learn uncomprehended dialogue. Actual NPC records and wearer-bound collar sources are required;no fabricated pet/collar. New consumers must prove regular-versus-anthro,player-versus-NPC,actualequipment,cues/narration/reload and readonlymodel boundaries. See SPEECH-TRANSLATOR-IMPLEMENTATION.md.

Current/future obedience-chip consumers must reuse shared actualretail/freight,collar/clasp/module custody and obedience-orders authority/hearing/body/replay contracts. Current registeredhandler OR actualinstaller authority does not create ownership. Apply owner-approved5currentResolve per resistance,max unchanged,two resistances then third attempt compulsion;preserve existing lastResolve warning.For understood no-collar-removal orders,require actualreceiver at instruction time and hide/block wearer self-removal without changingDC;no physicalthirdpartytheftprevention. Use real native actions/time/rewards;no impossiblecommands,teleportation,freefood or learnedability. Shared weighted reinforced progress is1normally/2onlyactualobservedwornminutes,not retrospective;another realreward finalizes learning.New NPC/body/reward/movement adapters must pass the actual integration cases. Preserve independent translation,ordinaryanimal speech and other restraint rules. See OBEDIENCE-CHIP-IMPLEMENTATION.md.

## Physical collar bells —5December2026

Applicable existing/future real collar sources reuse `collar-bells.js` and the shared collar clock. Actual5goldpaid/owned item,separate physically authorized fit/remove,on ordinary collar ring;closed brass sleigh bell/internal pellet/slits. Actual movement/handling plus real hearing only;stillness/sleep is not missing evidence,no remote tracking or hidden-spot reveal. Dropped collar retains the same bell/tag;search/pickup/refit remain real actions. Source adapters must provide actual body/space/awake/geometry/reach/action availability. Do not make a bespoke new NPC bell engine or require the PIN accessory. See COLLAR-BELL-IMPLEMENTATION.md.

## Shared pet supplies and enrichment — approved5December2026

Applicable existing/future caretakers and ordinary animals use pet-catalogue,pet-supplies,pet-enrichment,pet-nutrition and pet-care-routines over actual items,body species/size,spaces,awake state,reach,operators and native routine slots. Register actual animals;do not spawn pets from a form record or an empty enclosure. Use shared retail/freight and existinghousehold grocery ledger/put-away. Preserve actual legacy toys and receipts. Drill-down categories/type/quality/size/detail with Back;no flat148-itemwall. Actualplay+2duringand30minutesafter,activecontrolling-animaldistractionadvantage,unchangeddifficulty. Premiumfood2xprice;50%training success becomes62.5%onlyafteractualcontinuingpremiummeals. Knowncue learning is not fullhumancomprehension. Invitations must be visual/nonverbal while speech still filters. No newownership,paidcalls or publication. See PET-BOUTIQUE-EXPANDED-STOCK-IMPLEMENTATION.md.
