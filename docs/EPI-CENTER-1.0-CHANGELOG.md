## v1.0.145 · Daily Needs · Published 18 December 2026

[Play v1.0.145](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.145)

GitHub Pages deployed [the approved game build](https://github.com/Uderiel/Epi-Center/commit/7f79a5fd6ab0aa13fda8eebb9c754dceb638bc7a). All 682 public files matched the client manifest, including the 24 day and night views and both World Bible copies. The live build passed 124 desktop and phone checks for startup, navigation, shopping, staff behavior, conversion, artwork, privacy, and susceptibility.

Local testing passed 4,915 named checks across 377 suites. The release used isolated test saves and AI-off browser sessions. The AI worker is unchanged. Earlier release notes below are historical.

## Epi-Center v1.0.145 · Daily Needs

This update builds on v1.0.144 and preserves the Pet Boutique and existing saves.

- Daily Needs opens off the Central Hub. The cherry blossoms continue across the storefront. Twelve views switch between day and night, including the sales floor, register, staff spaces and secure sublevel.
- Alia handles stock, checkout, interruptions and the night chime. Room A cameras record silent in-game events. Conversations stay on their own floor.
- Players can carry supplies, use the Consumables drawer, set up Homehands and help Charity. Tits pays for her own fatigue relief. Used disposables disappear after five game minutes.
- Relationship decisions and personal conversations persist by player. Room C visits require an invitation at 75. The six cells and study remain restricted.
- Voluntary Royal Slime Guard conversion opens at 50 and takes two game hours. The form persists until reconstruction. Alia teaches defense, recovery and the concealed spear and shield. A 5,000-gold reconstruction at Nip Tiht Cosmetics restores the original body and supplies one return vial.
- Restoratives cost a Main action during combat. Arousal relief cannot interrupt the virus. The shared resistance calculation uses Endurance and the current body. The three furred staff share one modifier. Ordinary animals are immune.
- Future quests, the hidden tunnel, the guard’s full character story, faction damage integration and autonomous NPC infection progression stay outside this release. The AI worker is unchanged.

## v1.0.144 — Pet Boutique · published 17 December 2026

[Play v1.0.144](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.144)

The Pet Boutique is live with 47 starting animals, supplier restocks, staff, sales, boarding, grooming, treatment and private habitat services. The storefront and all eight rooms use daytime and nighttime artwork selected by the game clock.

GitHub Pages [deployed the client](https://github.com/Uderiel/Epi-Center/actions/runs/50096779331) from `4114e6ad10d042f823d15b61f1cabce6173b5744`. All 642 checked public files matched the release manifest, including all 18 new location images and the canonical and frozen World Bible. The live site passed 36 room and storefront viewer checks and 36 startup, navigation and reload checks across desktop and phone.

Local verification passed 4,671 native checks in 361 suites. The wider 138-suite browser matrix from v1.0.143 was not repeated. No paid AI test ran. This client release leaves the worker unchanged. Earlier candidate notes below describe predeployment status.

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

### Changes since public v1.0.143

- Room A has 47 starting animals, 11 categories, 18 stock types, individual records, display rotations, compatible habitats and a separately priced pond kit.
- Rooms B and C handle registration, paid handover, cancellation, custody, the adoption gallery, seller offers and funded supplier intake. Companion groups travel together. The new adult arrivals replace vacancies without rewriting older records.
- Room D connects the customer and staff routes. Room E supports guest boarding, meals, exercise, routine kennel care and nurse escalation.
- Room F provides grooming, cleanup and linen rotation. Room G supplies Trixie’s procedures, timed effects, sedation and monitored recovery.
- Room H uses the current animal or form, compatible adult partners and actual active treatment effects. Appointments, offspring and voluntary transfers retain persistent animal identities.
- Sal, Terrence, Trixie and the nurse bot have their local portraits and service roles. Related work covers staff schedules, relationships, dialogue, appearance, clothing and ownership.
- Other local changes cover the Technology Center catalogue, pet equipment, store conduct, pet routines, existing form and collar behavior, household supplies, commerce, freight, navigation and civilian encounters. The client manifest supplies the file-level comparison.
- The combined client retains the v1.0.143 starter outfit and conversation behavior. A Repository fee inquiry no longer intercepts the direct instruction to charge the quoted amount. The existing payment controller checks the appointment and handles the debit.
- The AI worker, model, authentication and billing code match v1.0.143. Residential layouts and pond installation remain deferred.

## Local candidate v1.0.144 · Pet Boutique

This candidate retains v1.0.143 as its published baseline. It adds the local Boutique work including staff and portraits, retail equipment, habitat care, registration and the adoption gallery, boarding, grooming, laundry, clinical visits, the care bot, Room H appointments, offspring and voluntary sales. Related changes include schedules, dialogue, inventory, freight, custody, the Technology Center catalogue and supporting civilian and household systems. No new combat attributes or treatment rates apply to supplier arrivals.

Supplier deliveries for completed sales can now bring adult painted turtles, neon tetra shoals and koi. New groups alternate confirmed sex within each species, starting with females. A shoal stays together as six fish of the same sex. New names, profile details, intake ages and ownership persist through saves. Existing stock and purchased pets retain their records. Partner selection and clinical checks apply to the new arrivals. No replenishment is triggered by viewing a profile.

The initial 47 animals are unchanged. The new adults only arrive through funded freight for a vacancy. Existing shop limits, prices, habitat requirements and appointment checks still apply. This is a local release candidate. Publication, deployment verification and live-provider acceptance are separate.

## v1.0.143 published — 8 December 2026

Merge commit `c072666` is live on GitHub Pages. Its tree is identical to the tested commit `603fc71`. The build, deploy, report and Workers check runs all succeeded at 09:14 UTC.

Public spot checks passed:

- the title screen shows v1.0.143;
- the new `starter-outfit.js` is served;
- the v1.0.143 Bible integrity manifest is served with the frozen hash.

Limits: the full byte-for-byte public file comparison could not be run from this environment, and live AI dialogue was not play-tested. Evidence: `releases/v1.0.143-release-summary.json`.

## v1.0.143 release — 8 December 2026

v1.0.143 is a client-only release fixing the issues found in an independent audit of v1.0.142 (`audits/INDEPENDENT-AUDIT-2026-12-06.md`), plus two owner-approved changes.

- **Player-facing fixes:**
  - typed movement works while an NPC such as Eve is selected;
  - leading-name speech reaches the named NPC;
  - Repository rooms and entry resolve from natural phrases;
  - Lee gives native counter answers for stock, prices, services, fees and budget;
  - "look around" describes the current Repository room;
  - "check my inventory" and "what am I wearing" work by text;
  - NPCs receive valid appearance JSON, and oversized scenes are compacted, which restores Priya's remarks while the player is a cat;
  - stale version labels are corrected.
- **Owner-approved D62 starting outfit:** gray T-shirt, black pants, white crew socks, white tennis shoes, plus white cotton briefs (male) or a white cotton bra and panties (female). The outfit is owned, worn, removable and issued once at creation; existing saves are unchanged.
- **Owner-approved quadruped limbs:** Pri, Preeti, Kibbles and Dart record four legs and four paws, with no arms or hands.

Verification: 3,753 native checks pass. All 138 browser suites were run: 118 pass, and the 20 failures predate this release. Scope: `releases/v1.0.143-synopsis.md`. Evidence: `releases/v1.0.143-release-summary.json`. Deployment status is recorded below this entry once verified. The Worker is unchanged (`70dcab9`).

## v1.0.142 published and publicly verified — 3 December 2026

The Form Repository and the verified current repair batch are live from runtime commit921f70fc25fb8987122a01722c9b512583b21f56. GitHubPages run47119169501 and the existing Worker build succeeded. All684checked public runtime/art/canon files match the tested bytes,including the new frozen142Bible and preserved141copy. All15public browser suites pass with synthetic saves. No owner save reset or new paid request was used for publication. Backendsource is identical to70dcab9;auth,billing,model settings and existing bindings are unchanged.

The verified local source passes3,746native checks across292suites. Actual freshPriyadeparture and retained validNadiadelivery remain distinct from controlled public dialogue replay. Core release scope:RepositoryD/E storage/security,F optional-restoration removal,G conversion and observer narration,stand/chip systems,day/night headers,brief room summaries,green available-resistance cue,compact menus,save recovery,checkout/navigation,connected catwindow access and AI context/role/formatter/factual repairs. Existing gated stock/economy/task-source/deferred-content limits and artwork-review status remain in the synopsis;no whole-game or arbitrary-AI correctness claim.

Current release record:releases/v1.0.142-release-summary.json. Public evidence:verification/release-1.0.142/. The verified rollback parent is70dcab9269605b339c6637ef4cbfbc784f163e38. Earlier candidate/preparation sections below are historical and do not describe current publication status. Reload the existing game;no save reset is required.

## v1.0.142 published and publicly verified — 3 December 2026

The Form Repository and the verified current repair batch are live from runtime commit921f70fc25fb8987122a01722c9b512583b21f56. GitHubPages run47119169501 and the existing Worker build succeeded. All684checked public runtime/art/canon files match the tested bytes,including the new frozen142Bible and preserved141copy. All15public browser suites pass with synthetic saves. No owner save reset or new paid request was used for publication. Backendsource is identical to70dcab9;auth,billing,model settings and existing bindings are unchanged.

The verified local source passes3,746native checks across292suites. Actual freshPriyadeparture and retained validNadiadelivery remain distinct from controlled public dialogue replay. Core release scope:RepositoryD/E storage/security,F optional-restoration removal,G conversion and observer narration,stand/chip systems,day/night headers,brief room summaries,green available-resistance cue,compact menus,save recovery,checkout/navigation,connected catwindow access and AI context/role/formatter/factual repairs. Existing gated stock/economy/task-source/deferred-content limits and artwork-review status remain in the synopsis;no whole-game or arbitrary-AI correctness claim.

Current release record:releases/v1.0.142-release-summary.json. Public evidence:verification/release-1.0.142/. The verified rollback parent is70dcab9269605b339c6637ef4cbfbc784f163e38. Earlier candidate/preparation sections below are historical and do not describe current publication status. Reload the existing game;no save reset is required.

## v1.0.142 verified local candidate — 3 December 2026

The approved current client batch is ready for publication from the local candidate snapshot, subject to the normal deployment and public-file checks at publication. It is **not published**. The existing Worker remains at70dcab9269605b339c6637ef4cbfbc784f163e38; all three local backend files exactly match that deployed commit, so this client candidate introduces no further Worker code change.

Current verification: **3,746 native checks across292suites**, all15candidate browser suites, and a fresh actual-model Priya departure accepted without fallback. The valid retained Nadia reply survives current delivery/reload without a correction call. The former unsupported named-project detail is now rejected; no fixed departure phrase is required. Source, artwork1100×733, current/previous frozen Bible and known-credential checks pass. Detailed scope, actual provider versus offline evidence, retained failures and spend:releases/v1.0.142-release-summary.json. The final candidate package check is recorded separately with its commit/tree and rollback parent.

The public client remainsv1.0.141. Existing gated partial systems, unavailable production stock/economy/task sources, deferred content and review-draft artwork retain the limits in releases/v1.0.142-synopsis.md. This does not claim all future systems complete or arbitrary AI output infallible. Weekend alternative-AI guide is saved privately and copied to INDEPENDENT-AI-WEEKEND-SETUP.md for transfer.

## v1.0.142 candidate preparation — 3 December 2026

This is the unpublished client candidate after v1.0.141. Production main/AI Worker already includes backend-only commit `70dcab9269605b339c6637ef4cbfbc784f163e38`; the full game candidate is not published. Earlier status sections below are historical.

The current batch includes approved Repository pricing, register/stock safeguards, native storage and D/E vault access, Anya’s F consultation/removal with optional restoration, Spectra’s G conversion with mastered/unworn and brain restrictions, advanced-organ timing, observer narration and biomechanical interface outcomes. Residential display stands and autonomous-chip restrictions retain native ownership/payment/progress guards. Repository day/night headers use the sixteen existing 1100×733 exports; artwork remains review drafts rather than newly approved final compositions.

Owner-reported repairs include universal brief default room summaries with full Examine text, conditional green resistance readiness, compact Reception Work and cat actions, Save Retry/draft recovery, checkout and text navigation, Eve’s disregard of panic/security complaints, and a connected park-to-Applewood-to-open-window cat route. New cats receive bounded home directions from the accepted agreement without exposing the rest of the unexplored map. Priya need not be present and mastery is not required.

AI integration repairs preserve accepted agreements and recorded appearance within context capacity, distinguish NPC initiatives from player speech, preserve emphasis/negation/timing during speech cleanup, validate the actual displayed reply, and remove the departure phrase whitelist that rejected valid Nadia dialogue. Actual raw model failures, safety fallbacks, retained-response replay and fresh paid generation remain separate outcomes. The new Worker writer applies only to NPC departures; provider/model/settings/auth/billing are unchanged.

Existing Aiko/casino and Layla components and approvals are preserved at their recorded partial state. Closed production stock, unapproved operating economy/pay/promotions, missing customer/task producers, full earned-repayment lifecycle and separately deferred forms/quests are not declared completed by this release. See the existing implementation and deferred records; this release does not create those missing sources or close their decisions.

The current native run passes 3,745 named checks across 292 suites. Nadia’s original retained paid response now passes actual native-event/client delivery and reload without fallback or another paid call. Release-wide verification, the new canonical snapshot and source-frozen candidate report are being prepared. This checkpoint is not publication or a whole-game/no-future-bugs claim.

## v1.0.141 — owner-authorized release candidate

The owner authorizes publication of approved, wired changes after the comprehensive scope is provided. See releases/v1.0.141-synopsis.md for the full included/excluded list. The authoring changes are integrated over the publicly verifiedv1.0.140baseline, preserving its save/travel/dialogue/appearance/Priya repairs. Markus and further cat-form work are deferred; opening stock remains empty. Repository-specific AI generation requires the new Repository fact-projection assembly and preserves authored responses if it is unavailable. Deployment/public verification are pending; no publication is claimed by this preparation record. Release evidence belongs in releases/v1.0.141-release-summary.json. Earlier “no publication authorized” instructions refer to their previous stage and are superseded by the current explicit release request.

# v1.0.140 — durable saves, responsive travel and Priya cat follow-up

Owner authorized publication of the completed local batch after v1.0.139, then added the post-mastery collar timing requirement before release. This document describes the final combined scope. Deployment/public verification is recorded in `v1.0.140-release-summary.json`.

- Stop duplicate learned-location history during map exploration; compact equivalent old snapshots while retaining distinct facts, visited tiles and progress.
- Share one verified save reader/writer across Hub, both Title screens and Character Creation. Losslessly pack large or quota-limited slots; retain legacy JSON compatibility and independent slots. On unrecoverable failure, preserve dirty memory and the last durable slot, pause automatic progression, and offer backup download/retry.
- Continue planned tile travel while descriptive AI is pending; retain blocking decisions, travel costs, route receipts, session ownership and visibility pauses. Skip intermediate-route AI descriptions that would immediately become stale.
- Ground travel in the completed edge and current physical state. Reject invented paths, map/fog displays, weather, body changes and unsupported actions; preserve the exact receipt with bounded correction/authored fallback.
- Distinguish a transformation milestone from ongoing state. Stage8/14 cannot be called final; enforce recorded changing regions and targets, including high arches and actual nail shapes. Reject unsupported bodily sensitivity/actions or repeated changes during ordinary travel.
- Implement Priya's ordinary-collar recognition stages and authored AI-off cues, preserve the original person's stored history, show actual stay progress/Revert reasons, and support optional connected-room following and sleeping beside actually sleeping Priya.
- Gate every new ordinary collar offer/fitting on cat-form mastery and the longer follow-up stay conversation. That conversation offers the optional collar without fitting it. Friendly learning-period contact, forced buttons and stale pending offers cannot bypass the gate. Owned cats retain their six-day duration and need the follow-up discussion; already-worn collars and their removal/protest state remain intact.
- Keep Priya cat-contact packets focused on current recognition and actual contact, preserve authored gestures, and resolve action time/presence before queueing speech. No invented workday or restored forgotten identity.

The95% advanced obedience-collar/kennel system remains approved direction with unresolved transaction design; it is not activated. No location-panel redesign is applied. AI worker request-handoff-v11, provider model/settings and credentials are unchanged. Raw Cydonia output still sometimes needs the checked authored fallback; this is not universal factual/personality acceptance. Existing images, attributes, prices, relationships, travel/stay durations, mastery/resource rules and original saves are retained except for the explicitly approved collar timing gate. No save reset is required. Storage remains finite and measured cloud Chromium timing is not a phone-speed guarantee.

Final versioned verification passes2,493 named cases across177 suites, plus19 local browser suites/136 checks. All final checks pass; intermediate test-setup failures are retained in verification/release-1.0.140/rehearsal-failures. Earlier stage/Priya diagnostics made8 real provider calls costing$0.01585374 known; publication verification makes no paid requests and uses isolated synthetic saves/replayed replies, never owner saves. Prior uncertain billing reservations remain unchanged.

Operational note: packed saves require the updated readers together. Do not reopen them in an older build. If an existing live tab has unsaved progress from the old quota error, preserve it and make a backup before refreshing; deploying a new release cannot recover a closed tab’s unsaved memory.

## Earlier release checkpoints — historical

# v1.0.139 — continuous dialogue memory and source-safe replies

Owner authorized wiring and publication of local repair053ee25 after publicly verified v1.0.138. This release uses the existing request-handoff-v11 worker, provider model, settings and credentials. Existing prices, relationship weights, schedules, access/consent, body/appearance and combat rules remain. Runtime publication and public verification are recorded separately in releases/v1.0.139-release-summary.json.

- Retain heard personal statements such as “I keep”, explicit retractions and renewed preferences. Deduplicate by the latest occurrence, preserve chronological order, select relevant older details, and exclude questions/private/hypothetical/reported speech. Existing player, recipient, conversation and recognized-appearance boundaries remain.
- Give recall questions a source-selected verbatim heard statement. Current questions use the latest relevant topic; past reasons retain their matching earlier causal statement. Reject the captured stale alternative or repeated-choice answer. After at most one correction, show and persist the attributed source statement. A heard report does not grant inventory or exclusive ownership.
- Reduce ordinary shop context by omitting unrelated catalogue and duplicate opaque appearance data. Preserve actual orders/payment, current outfit, operational information and authority. Long saved conversations no longer block the captured shop-location question for scene size.
- Check invented personal/family history against the specific source. A known former job does not authorize an unrelated anecdote. Supply actual speaker outfit evidence; “matching accessories” does not establish a necklace, bracelet or earrings. Keep accurate outfit/recall fallbacks and existing normal expression. Detect captured invented clothing-tag handling through the recorded-prop check.
- Register Charity’s actual existing public presence and hearing across sales floor/counter. Preserve absence, sleep, private-room and other access rules. Existing sharing, interest and dismissal relationship changes now run; repetition/reload does not award twice. Keep Charity’s authored talk adapter for heard accounts, familiarity and existing requests, with dynamic writing afterward. Deduplicate recipient IDs.
- Preserve the approved appearance builder/calculator, profiles, portraits, current-body transformations, forms, equipment and deferred content. No new artwork, permission, combat allocation, price or relationship reward is introduced.

Verification basis:2,443 automated cases across173 suites and56 typed live-play inputs on one UI-created save. The real sequence includes travel, topic changes/corrections, relationship changes, one coffee payment/receipt, reload and an actual next-day return. Some raw Cydonia replies still fail; the final changed-back preference is delivered by accurate source fallback, not counted as a model-inference pass. General arbitrary-language/personality and all-NPC/form/quest uninterrupted-play acceptance remain open under D16.

Historical testing accounting for this repair batch:89 reviewed real-provider admissions,88 known-usage successes,$0.19564230 confirmed. One unverified provider charge retains$0.148483 upper allowance and was not replayed;three prior reservations totaling$0.387882 remain. New publication checks use isolated synthetic saves, simulated replies and exact captured-failure replays;no owner saves or new paid calls are needed. Detailed evidence:DIALOGUE-CONTINUOUS-PLAY-AFTER-V138.md and verification/continuous-dialogue-after-v138/. New versioned release checks and public verification are recorded separately.

## Earlier checkpoints — historical

# v1.0.138 — dialogue continuity, shared lore and safe factual delivery

Owner authorized publication of the tested fixes after v1.0.137. This release includes local commits4277bf2,bdce365 andcb64cac. The existing request-handoff-v11 worker, provider model/settings, credentials and allowance remain unchanged. Source canon is frozen before deployment; publication status belongs in releases/v1.0.138-release-summary.json and public verification.

- Correct conversation endings, real presence checks, scoped history, directed relationship attribution and Richard’s public-home context. Preserve current action receipts, permissions and exactly-once costs; trim transmitted older history when needed without deleting saved history.
- Use approved canonical public age, height and weight across players. Resolve questions about Dart against Dart rather than Nadia; preserve authored purebred status and distinguish cropped ears from unrecorded tail docking/acquisition history. Dart’s cropped ears are now reflected in appearance.
- Keep each player’s learned facts, memories and discoveries separate. Refresh already-disclosed canonical keys, replace same-event placeholders/current form status, and archive detected stale false numeric, family, training or external-provider identity claims. Attributed dialogue is not automatically world truth; requesting a fact does not unlock an unheard field.
- Keep NPC peer exchanges addressed to their actual peer while a canine player remains an observer. Treat player canine signals as nonverbal; preserve learned human identity and keep the visiting shepherd separate from Dart. Prevent a competing ambient exchange during the directed signal.
- Record Tits’s actual heard meaning on the planner-completed dialogue path. The approved wish initially means wanting to be a sexy bimbo like her; actual clarification supersedes that meaning, survives reload and remains player/appearance-scoped. Unexplained idioms stay literal until explained. No wish or prose grants contact, infection, transformation, consent or rewards.
- Select relevant whole authored profile sentences for ordinary Tits dialogue and omit unrelated order bulk; preserve full planner authority, current body/permissions, character voice and actual history. Bound checks for invented props/history, source-conflicting measurements and literal meaning. Safe conversational fallbacks preserve actual results and become the persisted displayed-memory answer; model correction does not replay controllers.
- Use reached transformation features and current reached-region appearance. An arch-only change preserves unchanged current foot details in order and a legacy explicit shoe size, replacing the old arch description. Current-only observation omits former/future body claims. Captured unsupported arch/ankle/calf/shin changes, extra steps, polish, shoe design/material, clinical assurances and baseline familiarity are guarded or projected before display.
- Keep the existing appearance builder/calculator, approved portraits, current physical overlays, attributes/combat rules, permanent-binding/base-change rules, consent/ownership and deferred systems intact. No Form Repository/staff expansion, unapproved artwork or new numerical mechanic is included.

Preparation audit correction:the earlier2,408 count represented passing assertions,while one scoped-history suite failed on a superseded duplicate-transcript expectation. The test now checks the preceding conversation through scoped history,retains mechanical events and excludes current placeholders. Runtime behavior is unchanged by this test correction. The earlier full-pass wording was incorrect;final full release results are recorded separately. Six focused actual-browser groups passed. Prior real Cydonia rounds recorded460 guarded admissions/$0.79824734 confirmed in total;the latest226 added$0.37813934. These are historical testing costs, not new publication calls. The old$0.387882 conservative uncertain reservation is retained. Fresh versioned release checks and public evidence are recorded separately. No owner saves are used for release tests.

Known limit:generated replies still sometimes require truthful fallbacks. A fallback or HTTP200 is not a generated-reply acceptance pass. General arbitrary-language factual/personality and uninterrupted-play acceptance remain open. Final real confidence clarification/recall passed; the initial wish used a safe fallback. Evidence:LORE-LEARNED-INFO-ACCEPTANCE.md,DIALOGUE-FACTS-PERSONALITY-FOLLOWUP.md,DIALOGUE-ACCURACY-AFTER-V137.md and their verification directories.

## Earlier checkpoints — historical

# v1.0.137 — interaction repairs,appearance creation and approved profiles

Owner authorized publication of all fixes and approved changes since the last game publication,v1.0.136. The release uses main's deployed request-handoff-v11 worker unchanged;provider model,credentials,bindings,pricing limits and sampling settings are not changed. Current canon for this release is frozen before deployment;deployment evidence is recorded separately.

- Repair text/menu handoffs so the player's request and completed NPC/controller result remain distinct. Optional offers are created only after the recorded NPC choice;offers,acceptance and actual form entry stay separate. Privacy,negation,hypothetical,ownership,body,consent and room gates remain enforced.
- Repair selected-Eve travel routing,unknown destinations,common directional wording and room descriptions. All nine Spire/Central Hub projection locations are recorded;outside them Eve uses remote communication. Existing shortest-cost map routing remains.
- Repair polite shop order/payment routing,itemized cups/serving preferences,unpaid/preparing/ready/collected state and reload continuity. Actual payment/receipt occur once. Reply validation may correct prose once without repeating a controller action;unrecoverable narration keeps the truthful authored result.
- Separate the visiting canine from Dart;preserve only actually learned player identity across witnessed changes,reload and day transitions. Retain explicit private form identity and authority. Remove an unused full-body duplicate from ordinary private dialogue,which otherwise exceeded the request-size limit;explicit current-body inspection stays intact.
- Integrate the required appearance builder inside existing creation fields,with human-only starting choices and universal future NPC/form vocabulary. Support tails,wings,materials/colours,heterochromia,regional grooming and salivation. Retain imperial/metric conversion and generate Build from the selected design.
- Implement approved measurement reference ratios,nearest-half-inch rounding,custom A–F cup differences in half-inch steps (C+3in),shared pectoral calibration,exact-value precedence and a review adjustment bounded to±2in from each original generated measurement.
- Use one read-only current-body view for partial/full forms,permanent changes and current cosmetic/cursed effects. Body awareness excludes older/future appearance states and preserves later saved physical changes.
- Align current approved NPC/form records with the24-field template and approved measurements. Preserve exact authored exaggerated variant proportions;nonhuman/projection/object bodies do not inherit unsupported human estimates. There remain only two offered cat forms,Pri male and Preeti female;independently owned forms retain their identities.
- Publish approved portraits/avatar references,including gym v4,sorority v1 and neon-pink club v2. All18 current catalogue profile states have image consumers;Dart remains in Nadia's shared image. Image clothing/background grant no equipment or room canon. Unapproved/superseded images are excluded from this release copy.
- Apply approved gym/sorority amendments and the complete approved club appearance. Active carriers have pink saliva/drool as a colour trait,not an automatic emission/contact. Sweat gain factors remain minimal0.90,low0.95,average1.00,high1.05,very high1.10;gym uses1.10,sorority/club1.05. Ordinary drying and separate body state remain.
- Align Appearance inputs and distribute the header controls evenly on phone/desktop;retain existing navigation/help actions. Preserve plain searchable source review comments without creating model instructions.
- Update the source-backed World Bible,approved appearance catalogue and source/portrait references,including Dart's approved age4. Existing attributes/combat budgets,permanent-base/cure rules and deferred acquisition content remain.

Verification:the initial runtime check passed2,304 named cases/168 suites. The53-suite browser sweep retained its initial failures and reruns;final counts are in releases/v1.0.137-tests.json and v1.0.137-browser-verification.json. Browser tests use synthetic saves and simulated AI. No owner saves or new paid model calls are required for this publication.

Known limits:general real-Cydonia prose accuracy is not fully accepted. Existing targeted real-provider evidence and costs are retained in verification/request-handoff-repair/continuous-v11-results.json;it does not prove uninterrupted play or every optional offer. Some earlier gym/sorority full-template additions remain explicitly unapproved/proposal-only;their approved amendments and portraits are included. Form Repository/staff expansion,protected suits,Underworld cure acquisition and other deferred content remain excluded. Referenced/unbuilt people are not counted as implemented NPCs. Kibbles's existing unassigned portrait fallback remains;both saved-sex previews are connected.

Publication preparation is underway. This paragraph and earlier unpublished checkpoints do not claim deployment;see the release summary and public verification for the final result.

## Earlier checkpoints — historical

# Unpublished — approved club neon-pink portrait connection

- Connect actual owner-approved neon-pink club v2 only for the completed club base;retain black v1. Phone/desktop,reload,current-body and cross-variant isolation pass.
- All three current variant portraits are approved/connected locally;current catalogue image gaps:0. No equipment,worker or publication change. Evidence:verification/club-portrait-approved/.

# Unpublished art revision — club neon-pink v2

- Revise actual club portrait dress and shoes from black to owner-requested neon pink;preserve v1 original. V2 displayed for separate approval,not connected. No gameplay/worker/publication change or new gameplay tests. Evidence:verification/club-image-v2/.

# Unpublished — approved club appearance

- Implement owner-approved complete24-field club appearance and approved reference estimates,retaining exact authored proportions,player identity and existing stage/body boundaries. High perspiration uses existing1.05 gain.
- Verify60 focused cases and four simulated browser checks,including all24 current appearance fields in a6496-character request and later physical alterations.
- Generate/display actual club v1 in requested sleeveless low-cut latex mini dress and tall strappy stilettos for review;do not connect or grant equipment. No Cydonia call,worker change or publication. Evidence:verification/club-approved/.

# Unpublished — sorority portrait approval

- Connect actual owner-approved sorority v1 photo to completed sorority base appearance only;phone/desktop,reload and body isolation pass.
- Preserve High1.05 physiology and separate approved gym v4. No equipment,worker or publication change. One image-consumer gap remains:club.
- Prepare full club appearance proposal for review;no new runtime details or club image. Evidence:verification/sorority-portrait-approved/.

# Unpublished — sorority amendments and image review

- Apply requested sorority high arches,pink nails and High1.05 sweat gain while preserving gym Very high1.10 and body/stage isolation.
- Generate/display actual v1 image in requested pink heels/top and white pleated skirt for review;do not connect it or grant clothing.
- Pass55 focused cases and four simulated browser checks. No Cydonia calls,worker change or publication. Evidence:verification/sorority-amendments/.

# Unpublished — gym bunny v4 portrait approval

- Connect the owner-viewed/approved v4 portrait only for the completed gym-bunny base body. Phone/desktop,reload and body-isolation browser checks pass. No equipment,sweat-level,worker or publication change. Two missing variant portraits remain. Evidence:verification/gym-portrait-approved/.

# Unpublished — gym bunny v4 and Very high perspiration

- Set completed gym-bunny appearance and sweat gain to Very high/1.10;focused runtime/browser checks pass.
- Generate v4 image with natural skin colour,slightly softer abs and slightly enhanced sweat. Actual image displayed;approval pending,not connected. Earlier images retained. No worker change or publication. Evidence:verification/gym-image-v4/.

# Unpublished art revision — gym bunny v3

- Revise pending photo with tighter,firmer abdominal definition,preserving v2 feminine styling/outfit and earlier image bytes. Actual image displayed for review;unconnected. No gameplay,worker or publication change;no new gameplay tests or Cydonia call. Evidence:verification/gym-image-v3/.

# Unpublished art revision — gym bunny v2

- Replace the pending review candidate with v2:pink shorts/white edging,softer feminine styling and less overt muscle definition. Preserve v1 bytes;no game integration or mechanics change.
- Actual revised image displayed;awaits owner approval. No new gameplay tests,Cydonia call,worker change or publication. Evidence:verification/gym-image-v2/.

# Unpublished local — gym amendments and carrier pink saliva

- Apply requested high arches,pink finger/toenail polish and high salivation to reached gym-bunny physical regions;completed gym base uses High1.05 sweat gain. Owned forms retain their own tendency and current sweat level follows elapsed activity.
- Add universal active-carrier pink saliva/drool as baseline/current-body/speaker/source metadata while preserving emission,contact,warning,consent,exposure,cure and ownership boundaries.
- Pass2297 runtime cases/167 suites and37 browser checks with simulated replies. No paid Cydonia call or worker change.
- Generate/display revised actual gym-bunny image in requested workout clothing for review;do not connect it. Remaining full-template additions remain in review. Publication held.

# Unpublished local — approved flats appearance and current material

- Apply explicit US women size7 and ordered object anatomy/material fields without creating a second mind,human anatomy or new capabilities;retain both approved images.
- Refresh only known generic/missing object fields while preserving actual alterations. Pass current object material into sensory requests and distinguish leather-like finish from unrecorded genuine leather/suede/polish.
- Pass2290 runtime cases/166 suites and37 browser checks,including actual Attend/reload/solitary release. No paid Cydonia calls,image generation,worker change or publication.
- Prepare complete gym bunny appearance and image-direction proposal;follow owner order gym bunny → sorority → club,appearance then actual image review for each.

# Unpublished local — Preeti actual image approved and connected

- Connect the exact approved1536×1024 female-cat photo through the existing current-form portrait renderer;keep Pri/Preeti/owned-cat identity boundaries.
- Pass68 focused cases and36 browser checks covering both cats,current-body packets,reload and photo presence/layout/absence.14 connected images decode;3 variant portrait-consumer gaps remain.
- Prepare the complete24-field flats proposal for review,including an explicit US women size7 proposal;preserve both current approved flats images. No image generation,paid Cydonia call,worker change or publication.

# Unpublished local — approved Preeti appearance

- Apply approved3years/9in at shoulder/8lb/amber eyes and full ordered female-cat appearance,keeping Pri and owned cats distinct.
- Share safe generic-record refresh without replacing actual/custom alterations,resources,mastery,history or original player records.
- Pass2283 runtime cases/165 suites and41 browser checks using simulated replies;no paid Cydonia call or worker change.
- Generate/display actual female-cat photo;subsequently owner-approved and connected locally. Publication held.

# Unpublished local — Pri actual photo approved and connected

- Connect exact approved1536×1024 photo only to the current standard male Pri; preserve both gameplay identity and image bytes.
- Pass62 focused cases and32 browser checks covering display,3:2 mobile/desktop layout,reload,body packets and absence for released/other cats.13 connected image assets decode;4 profile-consumer gaps remain.
- Prepare full24-field Preeti proposal for review without applying new female-cat age,size or eye colour. No image generation,Cydonia call,worker change or publication.

# Unpublished local — Pri approved full appearance

- Apply3years/10in at shoulder/10lb/green eyes and full ordered feline appearance only to the standard offered male Pri. Preserve Preeti and owned cats.
- Refresh known generic old Pri fields without overwriting actual/custom alterations,resources,mastery or history; current-body packets reflect the entered body.
- Pass2277 runtime cases/164 suites and37 browser checks with simulated responses. No paid Cydonia calls or worker changes.
- Generate/display the actual realistic cat photo; subsequently owner-approved and connected locally as recorded in the current checkpoint. Publication held.

# Unpublished local — Kibbles complete appearance and age4

- Apply owner-approved24-field canine appearance and actual age4 through existing current-body/profile consumers; preserve male/female dimensions,permanent identity and both approved images.
- Preserve original/partial body regions and species-specific measurements; verify actual UI identity,body-awareness packets,reload,release/re-equip and no healing.
- Pass2271 runtime cases/163 suites and41 browser checks. No paid model calls,image generation,worker changes or publication.
- Resolve the former Kibbles age deferral; prepare the complete Pri male-cat proposal for review without applying new cat values.

# Unpublished local — Erin actual photo approved and connected

- Connect the exact owner-approved full-body PNG in the existing Appearance/Character portrait renderer; preserve2:3 proportions and old image bytes.
- Pass22 focused cases and31 actual browser checks including mobile/desktop,decode,reload,data preservation and partial/released absence. No new full regression,image generation,Cydonia call,worker change or publication.
- Prepare both complete24-field Kibbles proposal variants for owner review without applying new runtime details; preserve identity gates,dimensions and existing images.

# Unpublished local — approved Erin appearance; photo review

- Apply reviewed24-field target,DD/US women6/light skin and approved shared dimensions through existing23-stage settlement. Preserve original/unchanged regions and all lifecycle rules.
- Align the current body before grooming/cosmetics; retain approved anatomy with actual care and cursed-lip alterations after reload.
- Preserve the current reached-region frame throughout narration request assembly instead of replacing it with old raw target facts.
- Pass2,267 runtime checks/162 suites and38 browser checks using simulated responses. No new paid Cydonia calls or worker changes; broad live prose correctness remains open.
- Generate/display the1024×1536 full-body Erin photo; subsequently owner-approved and connected locally. Old image bytes are retained; publication held.

# Unpublished local — approved Eve avatar description and portrait

- Finalize blue-light barefoot pixie avatar and connect the exact approved portrait to the existing NPC help channel as a reference.
- Preserve nonphysical body/physiology boundaries and existing nine-location projection/remote mode; outgoing requested avatar facts remain separate from the player body.
- Pass2,262 runtime cases/161 suites and41 browser checks,including recipient selection/filtering,draft preservation,portrait layout,reload,projection geography,current body and ordinary navigation. All12 connected images decode;5 profile-consumer gaps remain. No paid call,new image,worker change or publication.
- Prepared Erin’s full appearance proposal at that checkpoint; subsequently owner-approved and implemented below the current entry.

# Unpublished design preview — Eve blue-light pixie revision

- Record owner-directed barefoot size5,bare hands,pixie face/hair and futuristic one-piece latex-like suit,all projected blue light.
- Validate revised24-field draft;generate/display actual1024×1536 review portrait. Separate image approval and runtime integration remain pending. No worker change,Cydonia call or publication.

# Unpublished local — Dart canine appearance and actual narration context

- Apply approved4years/28in at withers/82lb/black-rust/brown eyes and full canine structure in the existing24 fields,without human reference estimates.
- Attach compact canonical facts to existing co-present recorded/animal-plan narration; preserve no-human-speech and ordinary controllers. Actual Observe shortcut verified.
- Use species-neutral NPC Age label and preserve custom inherited surface-colour descriptions. Pass2,257 runtime cases/160 suites and37 browser checks. No paid call,new image,worker change or publication.
- Prepare Eve’s full projected-avatar proposal; new visuals remain unapplied and actual image approval will follow design approval.

# Unpublished local — Tits exact height/full appearance and portrait

- Apply approved24-field appearance,exact5ft3/135lb/Fcup/US women6 and generated regional dimensions,with existing identity and behavior preserved.
- Connect prior approved photograph to actual-counter public appearance panel,with responsive full-body proportions and presence gating.
- Pass2,256 runtime cases/160 suites and37 browser checks. All11 connected assets decode;6 image-consumer gaps remain. No paid call,new image,worker change or publication.
- Prepare Dart’s complete canine appearance proposal; new values remain unapplied and human matrix is not used.

# Unpublished local — Charity full appearance,identity amendments and portrait

- Apply approved24-field record with actual39years,exact5ft6/122lb and freckles; preserve individual hair/eyes/smile and approved regional design values.
- Connect her prior-approved photograph to the presence-gated public appearance panel with responsive full-body proportions.
- Fix shared freckles/complexion topic lookup; pass2,255 runtime cases/160 suites,84 focused cases and35 browser checks. All10 connected images decode;7 consumer gaps remain. No paid call,worker change,new image or publication.
- Prepare Tits’s full appearance proposal; new details remain unapplied.

# Unpublished local — Priya full appearance approved and integrated

- Apply approved24-field record and exact27years/5ft2.5/115lb/tanned skin/dark-brown hair/Bcup,keeping established identity/voice and approved portrait.
- Pass153 focused cases and29 browser checks covering existing cats/flats/household/visits/daily controllers,rendered dimensions and outgoing topic-specific appearance facts. No paid calls,worker changes or publication.
- Prepare Charity’s complete appearance proposal; retain apparent/chronological age distinction and approximate height/weight. New details remain unapplied.

# Unpublished local — Nadia full appearance approved and integrated

- Apply approved24-field Nadia appearance,130lb/Ccup and generated dimensions, preserving established identity and existing portrait.
- Pass76 focused cases and27 browser checks, including loaded NPC panel, requested measurement facts through existing-worker projection and current-only body state. No paid calls,worker changes or publication.
- Prepare Priya’s complete appearance proposal for review; all new exact values remain unapplied.

# Unpublished local — Daniel portrait approved and connected

- Connect the exact displayed, owner-approved Daniel portrait to his physically present character panel with responsive full-body proportions.
- Pass55 focused cases and20 browser checks, decode all9 connected assets, preserve player data and absence gating;8 profile states still lack connected portraits. No new paid calls, worker change or publication.
- Prepare Nadia’s full24-field proposal for review, preserving her existing approved portrait and established facts. All new Nadia values remain unapplied.

# Unpublished local — Daniel appearance and shared chest calibration

- Apply Daniel’s approved full appearance,185lb and material/colour/anatomy structure in the shared24-field catalogue; preserve established identity, ordinary NPC mechanics and absence of wings/tail.
- Use selected pectoral size and torso girth to generate chest circumference instead of equating chest to under-chest. Daniel now gets approved40in naturally; exact values and approved cup scale remain authoritative.
- Pass2,252 runtime cases/160 suites plus43 browser checks:creation18,NPC16,current body9. Verify real UI selection/review/reload, existing-worker fact projection, preserved player data and current-only body awareness. No paid Cydonia calls or worker changes.
- Generate and display Daniel’s actual portrait for separate owner approval; no portrait connection or publication yet.

# Unpublished local — approved Richard portrait connection

- Record actual visual owner approval and wire Richard’s existing1024×1536 portrait to his physically present character view. Responsive contain sizing preserves full-body proportions and a bounded panel.
- Verify390px/1100px, redraw/save/reload, absence gating and unchanged player state;60 focused cases plus4 portrait/14 NPC browser checks pass. All8 connected images decode. No new image generation/Cydonia calls, worker changes or publication.
- Richard is complete locally. Daniel’s full24-field appearance/portrait-direction proposal is prepared for review; no new Daniel values applied.

# Unpublished local — full approved Richard appearance

- Apply all approved24 appearance fields through richard-appearance.js/shared catalogue, including40in authored chest and generated Build. Preserve global calculator rules, NPC stats/resources, permissions and existing item/routine ownership.
- Make selected public chest/waist/hip/voice facts available through the existing worker projection; concealed anatomy stays excluded.
- Generate and display Richard’s full-body portrait for separate image review. Stage it under assets/character-art-review/richard-v1.png; no renderer connection or image approval.
- Runtime verification:2,248 cases/160 suites;14 integration and4 focused browser checks pass. Publishing/canon gate remains pending a new release version; no frozen-release evidence changed. No Cydonia calls, worker changes or publication.

# Unpublished local — approved Richard baseline

- Apply owner-approved32years,6ft0in,175lb to Richard’s definition/overview/shared catalogue. Keep established features, attributes, resources, permissions and player data. Topic-scoped NPC age questions now receive the authored age through existing worker projection.
- Preserve unknown regional values pending the full appearance proposal; only under-chest34.5in is currently supported by the reference. All proposed regional selections, explicit40in chest and portrait remain unapproved/unimplemented.
- Verification:49 focused cases and4 browser/worker-projection checks pass; no paid calls, worker changes or publication. Evidence:verification/richard-baseline/.

# Unpublished local — offered-cat catalogue correction

- Correct the offered-cat inventory to exactly Pri (male) and Preeti (female). Remove the generic unspecified catalogue record incorrectly counted as a third offered form. Current alignment catalogue:18 profile states;10 without portrait consumers. Raw generic feline body data and the established acquisition/controller rules remain.
- Focused verification:10 alignment cases,30 actual cat-controller cases and14 browser checks pass. No new full regression, paid AI calls, worker changes or publication. Evidence:verification/cat-offer-correction/.

# Unpublished local — NPC/form appearance alignment

- Add a source-backed19-profile catalogue in the24-field appearance order, with exact source detail, species/object applicability and explicit unknowns. Retain raw milestone-controller inputs and existing NPC overview prose.
- Wire shared public appearance panels for Richard, Daniel, Nadia, Priya, Charity, Tits and Dart; pass topic-relevant speaker appearance through the existing worker projection, with concealed anatomy/physiology excluded. Align private/current form and permanent-variant views without changing resources, attributes or player identity.
- Apply owner-confirmed under-chest interpretation:38DD→38+4=42in;36E→36+4.5=40.5in;42F→42+5.5=47.5in chest. Preserve authored waists/hips and flag human-reference discrepancies. Report unsupported inputs rather than guessing mass, shoe systems or cup labels.
- Fix full-body awareness exceeding the scene limit after template expansion: keep all requested current fields/control/access facts; remove unrelated venues/property/routines.
- Audit all image consumers:7 connected assets decode;11 profile states have no portrait consumer. Existing approved Charity/Tits files remain unwired; Dart shared-only; no new images or connections.
- Verification:2,247 named cases/160 suites;17 creation+14 NPC alignment+9 current-body browser checks. All local/simulated; no new paid calls, worker changes or publication. Per-profile before/after, unsupported dimensions and image audit:NPC-FORM-APPEARANCE-ALIGNMENT.md.

# Unpublished local — required appearance creation and current-body integration

- Wire the required shared24-field template and deterministic calculator into character creation/review/confirmation. Restore the existing separate Tail field omitted from the earlier23-field integration; human creation keeps it absent.
- Add wings within Back & shoulders: presence, count, type, wingspan, details, material and colour; lock absent during human creation. Current wing inspection uses the actual Back appearance. No extra saved appearance field. Focused verification:verification/appearance-wings/.
- Preserve human-only anatomy/material controls, units, heterochromia, markings, grooming, salivation and the approved sweat-rate effects.
- Apply approved half-inch cup increments and nearest-half-inch generated/review values; retain exact entered measurements and original-baseline±2-inch review bounds; regenerate read-only Build. Valid older draft reviews migrate without ratcheting bounds.
- Persist draft/review across reload and delete it on confirmation; leave confirmed legacy characters unchanged.
- Share the live current-body resolver across display, self-awareness and ordinary NPC/form appearance exchange. Resolve reached partial/full forms, illness stages and cursed cosmetics without stale human fallback or superseded structured lip detail.
- Refresh inspection facts after time advances; omit historical body descriptions/future targets from awareness packets. Cancel outdated queued requests and discard late replies after physical changes.
- Route canine/feline self-inspection through the body controller before non-speaking dialogue fallbacks, while preserving body/access guards and form consciousness rules.
- Verification:2,234 named automated cases,16 actual-UI creation checks and8 current-appearance browser checks pass. No paid calls or worker changes in this follow-up. Unpublished; current NPC/form conversion/report has not begun. Evidence:verification/appearance-current-followup/.

# v1.0.136 — Dev recovery and private escort cleanup

Owner authorized publication of the Dev recovery tool and its reviewed escort fix. Baseline: publicly verified v1.0.135. No Form Repository/staff work is included. The AI worker is unchanged at v1.0.135 with npc-actions-v1.

- Dev → Return to human at Central Spire requires confirmation and operates on a copied save. It restores the current base body, clears form binding/restraints and relocates to Spire without healing, granting mastery or awarding completion. Identity, owned belongings/forms, earned progress, resources and clock remain. Unrelated illness is not cured. Normal gameplay binding/reversion is unchanged.
- Interrupted cat stays retain their chosen duration without completion. Combat and ongoing activities are interrupted without victory/reward resolution. Pending NPC action turns/offers/watches are cancelled; already resolved receipts remain and delayed AI replies cannot execute stale actions.
- Recovery closes private invitations, escorts, active scenes and rest, revokes scene access and schedules Tits back to the counter. This fixes the reviewed case where an interrupted escort remained stuck in D.

Verification before version preparation: 2,064 automated cases and 12 synthetic-save browser scenarios passed. AI transport was simulated; no paid model calls or owner saves were used. Final versioned and public results are recorded separately. Existing Eve-help directional-routing and real Cydonia acceptance work remain open; this release does not claim to fix them. Deployment pending.

## Historical checkpoints

# v1.0.135 — action bridge and experience repairs

Owner authorized publication of the reviewed fixes. Baseline: publicly verified v1.0.134. Deployment verification is pending.

- AI conversation/action bridge: interpret ordinary NPC speech before phrase handlers, propose existing actions, resolve through the shared controllers, and send the actual outcome back for character prose. Preserve current work/visit procedures, gifts, contact, privacy, orders, payment, and duplicate/stale-state checks. See NPC-ACTION-BRIDGE-REVIEW.md for the implemented scope and live-test blocker.
- Tits shop continuity and room layout: public hearing versus physical contact, connected pending kiss choices, no competing hug substitution, standard room grid, and known-directory contacts separated from physical participants.
- Nadia continuity: preserve the actual departure event, record physically witnessed body changes, and honor an accepted demonstration wait. The existing next-day park rotation was reproduced, not changed.
- Help and presentation: usable remote Eve follow-ups, actual shop presence, varied carrier presentation, route/AI timing, and compact handling of legacy Database snapshots.
- Transformation experience: AI receives actual milestones and current symptoms, base-body inspection handles the reported input, approved symptomatic travel uses twelve-minute walks with jogging unavailable, and milestone prose survives feed eviction.
- Cat identity and ownership: keep Chastity/Preeti/Priya distinct, project Priya’s actual cat agreement, resolve entry before prose, preserve real resistance outcomes and property ownership, keep human words private, and disable closed-window shortcuts.
- Learned information: record delivered NPC speech and mandatory advisories; never learn pending AI placeholders as character statements.

Verification: 2,058 automated cases and 44 browser checks passed locally using synthetic saves. AI transport was simulated. Actual Cydonia generation remains unverified. No unpublished Form Repository or staff work is included. Current evidence is in docs/verification/npc-actions-summary.json.


## Historical checkpoints

# v1.0.134 — dialogue continuity, learned records and household UI

Owner authorized publication of recent changes excluding all unpublished Form Repository and staff work. Baseline: publicly verified v1.0.133 / 621b8da.

1. NPC dialogue continuity: retain actual authored/failure turns, upsert accepted model responses, exclude the current fallback and future queued turns from prior history, use the actual addressee, and prevent unrelated actor state from discarding replies.
2. Tits dialogue: recognize direct compliments and attraction; retain the actual first illness advisory and pending conversation offer across follow-up turns. Desire or risk acknowledgment never starts contact by itself.
3. AI expression: remove arbitrary sentence/word quotas, gesture stripping, response clipping and repetition-only repair rejection. Preserve character identity, private knowledge, resolved mechanics, scene freshness, provider/model capacity, authentication, pricing and the $50 monthly allowance. No paid real-model quality claim is made.
4. AI diagnostics: request inspection includes matching client generation/failure status. Partial provider output is retained and marked truncated rather than silently clipped to a complete sentence. Worker release marker is updated; existing secrets and bindings stay in place.
5. Nadia doorstep: repeat requests do not restart her approach; actual arrival appears in the feed and permits local conversation at the open door. Human home invitations require +25 relationship and entry rechecks current eligibility, including saved invitations. Below +25 she talks at the door. Existing canine invitations remain separate.
6. Journal Database: searchable collapsed subject records hold relationships, recent relationship changes and attributed learned information. Filter characters/locations/forms; sort by name, recently learned or relationship. Typed database commands open the same Journal section. Remove Database from the Live toolbar and relationships from Stats/Character.
7. Household artwork and help: display the current room image directly in the top location panel, remove duplicate popup room images for Erin/Priya/Nadia/Richard, and match Help to the toolbar style. Eve gives short context-specific help and explains that outside-combat general Stamina recovery is currently missing; sleep lowering Fatigue does not refill Stamina.

Verification: 2,001 automated cases and twelve mobile household/Database/help browser checks passed before release preparation. Final versioned checks and public deployment evidence are recorded separately. Synthetic saves only; simulated AI transport is explicitly distinguished from real provider calls. No owner saves or paid model calls were used.

No new Repository storage routing, Lee/Anya/Aniya/Spectra profiles, feeding, security, staff routines or permissions are included. Previously published Repository references remain unchanged. Repository work and Lee's remaining template sections stay pending in the separate authoring workspace.

## Earlier checkpoints (historical)

## VR calendar and standard Reception checkout — local increment, unpublished

Owner confirms30-dayVRmonths and reuse of the established store flow. The shared clock now supplies closing lunar nights28/29/30 at19:00–07:00; Markus uses them automatically and restores the previous body at sunrise, including after reload. Reception checkout reuses shared pricing, vouchers, ownership and acquisition transport: review actual stock, revalidate, pay and record one durable receipt. Buttons and typed purchase/payment use the same controller. There is no production stock, new delivery quantity, restock schedule or consignment settlement. Opening forms and the northern forest/prey/pack system remain unfinished design/build work.

Verification:2351 checks /189suites /zero failures, including18clock and9retail cases. Phone-width checkout/calendar evidence: verification/repository-checkout-calendar-summary.json. QA supplies synthetic stock; actual production remains empty. No owner save, paid call, commit or publication. See FORM-REPOSITORY-CHECKOUT.md and MARKUS-NATIVE-IMPLEMENTATION.md. Previous checkpoint counts below retain their historical scope.

## Markus approved native wiring — implemented and locally verified

The approved-but-unwired native list is now connected: settled55-point profile and240/245/220/230capacities; owned-form wearing/appearance; shared resistance and bloodlust; actual secret-route credit/pause/reset/mastery; thirty-day final d50 with durable escape/binding; mastered release; and lunar replacement/sunrise restoration execution. Items/Equip, typed/menu actions, world-clock bridge, common blue/green drawer and private provider state use the native controller. No stock, free form, player-forced approach roll or new stat approval was invented.

Verification: 2,339 checks across 188 suites, 15 native Markus cases, six native phone-width checks and eight shared-drawer checks pass. Changed-module/inline syntax and whitespace pass. Actual world/clock/action/provider paths are exercised; forest events, ownership receipts and calendar windows are explicit QA fixtures. Evidence: verification/markus-native-wiring-summary.json and MARKUS-NATIVE-IMPLEMENTATION.md. No owner save, paid call, commit or publication.

Remaining actual connections are the unbuilt forest/prey/pack source and actual opening stock. The owner-approved30-dayVRcalendar and standard Reception checkout are now connected and tested locally; see the current increment below. Remaining design without a located final decision is exact special moves/costs, equipment/care compatibility, numerical feral relationship triggers and further conflict/retry extensions. These do not reopen the approved spread or completed native mechanics.

## Historical pre-wiring audit correction — settled approvals retained

Owner stops the renewed attribute proposal and confirms the spread has already been completed. The existing 55-point vector and derived 240/245/220/230 capacities are settled design; stale assistant “proposed/unapproved” labels were the cause of the repeat question. At that audit checkpoint native registration was absent; it is now connected as described above. MARKUS-DESIGN-AND-WIRING-AUDIT.md separates settled decisions, locally connected slices, approved-but-unwired gameplay and details without a located final decision. This is an audit/canonical-record correction only, with no gameplay change, new test claim or publication.

## Markus secret route approval — design saved, native integration pending

Owner approves the consolidated hidden mastery route: first successful qualifying resistance starts three in-game days; failed rolls or actual joining/feeding reset the secret streak; an unselected opportunity neither advances nor breaks it. Completion grants actual base mastery, retains monthly full-moon consequences and does not invoke the deadline escape roll after mastery. Native policy stores these rules; native streak/controller execution is now connected as described above; the actual forest provider remains unbuilt. The existing 55-point allocation/capacities are already settled; see the current audit for remaining wiring and details without a located final decision. No publication.

## Universal resistance drawer — locally complete, unpublished

Owner-approved common UI rule is now implemented: blue while unavailable, green for an actual eligible resistance roll, across Erin, Kibbles, Preeti/Pri and Priya’s flats. All room layouts use one common drawer. Menus and typed requests use the existing native controllers; highlighting/opening does not roll or spend resources. Voluntary pack/prey approach remains a player choice, with no forced resistance inferred from it.

Verification: 2,324 regression checks across 187 suites, eight phone-width browser checks and changed-module/inline syntax pass. Browser checks include actual native menu/text actions, cooldowns, colors, reload, combat, mastered/bound states and an unsupported Markus form staying blue. A real Priya-home combat render error was fixed by rendering blocked combat docks before guarded room controls. Evidence: verification/universal-resistance-summary.json. No owner save, paid call, commit or publication.

Markus’s approved bloodlust (+2 on the ordinary opposed roll only for sixty minutes, refresh/no stack, accepted atmospheric cues) is saved in native policy and a pure timing helper; actual kill/effect emission remains unbuilt with the forest. His proposed secret three-in-game-day mastery route, pack-ego appeals and player-initiated resistance are saved with exact event/streak rules still incomplete. No automatic approach roll or unsupported missed-check penalty is authored.

## Markus activity priority — approved, pure resolver verified

Hunting with a pack gives disadvantage; asleep/idle with a pack gives advantage; actual pack presence otherwise gives normal rolls. Native policy and pure context resolver are locally implemented. All 27 focused checks across four suites pass. Shared-stat explanation is source-checked and exact illustrative odds are enumerated; original-player Willpower opposes form Reasoning, not the entire rarity budget. Markus's full attribute vector/native conquest adapter remains incomplete. Evidence: verification/markus-roll-context-summary.json. No owner save, paid call or publication.

## Markus final resistance outcome — owner confirmed

Success releases the player without mastery; failure causes permanent entrapment. Native policy and the pure result evaluator now label those outcomes, and all 26 focused checks across four suites pass, including every natural d50 face in each influence band. This is not an implemented physical release/deadline event: exact timer start, native restoration, one-time event receipt and surrounding lifecycle remain unbuilt. No mastery, XP, healing, owner-save change or publication. Evidence: verification/markus-release-outcome-summary.json.

## Markus deadline update — owner-approved d50 resistance bands

At the thirty-day deadline use a resistance roll (owner correction from “reconnect”), one natural d50: influence 0–20 requires 10+, over20–40 requires20+, over40–60 requires30+, over60–80 requires40+, over80–100 requires45+. Inclusive success odds are 82/62/42/22/12 percent. Failure means permanent-entrapment risk resolves against the player; success releases the player without mastery. The exact start event and native deadline event persistence remain unresolved/unbuilt. Pure threshold/recorded-result helpers and focused boundary/face checks are locally implemented; no actual roll, transformation, mastery or binding is performed on an owner save. See MALE-WEREWOLF-TEMPLATE.md and verification/markus-resistance-summary.json. Nothing published.

## Current Markus correction — feral forest hunter; conquest and lunar consequences

Owner replaces the humanized persona and rejects a fixed human routine. Markus is feral until tamed/conquered, prefers seclusion or an actual pack, and primarily hunts in the northern forest (not built; other werewolves will exist there). Pack presence must be real. Conquest rolls: normal with an actual pack, disadvantage while hunting, advantage asleep/idle; activity modifiers take priority over pack presence. Thirty game days to conquer, followed by an influence-banded d50 resistance roll; failure leads to permanent entrapment, success releases the player without mastery; exact clock start remains unresolved. After conquest, month-end full moon forces the same owned form from carried/Repository custody, replacing another form, for three sunset-to-sunrise nights. Calendar and native lifecycle integration remain unbuilt.

Corrected feral dossier/private sensory context/AI-off impulses are locally wired. Earlier humanized dialogue is retained but excluded from current provider history. Policy descriptors and a pure 30-day window helper are implemented, not a running forest, native conquest countdown or monthly transformation event. Current evidence: verification/markus-feral-summary.json. Name, appearance, rarity/price and tier rules remain saved. No owner save, paid call, commit or publication.

## Historical Markus name/character checkpoint — persona superseded above

Owner approves the male werewolf identity/temperament draft and names him Markus. Native stable ID and measurements are preserved. Conscious profile, bounded private AI dossier/voice and AI-off body replies are connected; unavailable/other-owner forms cannot answer. Explicitly unfinished routines/clothing do not inherit a human schedule. MALE-WEREWOLF-TEMPLATE.md retains the twelve-section checklist and next routine/needs proposal. Full lifecycle, mastery, acquisition, relationships and combat remain incomplete. Evidence: verification/markus-character-summary.json. No owner save, paid call, commit or publication.

## Approved tier XP costs — locally implemented, unpublished

Owner correction: Tier 1 costs 500 XP, Tier 2 costs 1,000, Tier 3 costs 1,500, and Tier 4 costs 2,000. These are separate upgrade costs: cumulative 500 / 1,500 / 3,000 / 5,000. The lower assistant proposal is withdrawn. Runtime uses an immutable approved cost ladder; no temporary QA cost registry is needed. Tier 1 can be bought for an actual eligible mastered owned form with sufficient assigned XP. Missing form-specific abilities still block tiers 2/4 without charging XP. Existing rarity, earned tiers, banked XP, resources, ownership and base attributes are preserved; no owner save is used.

Verification and scope: verification/form-tier-costs-summary.json. Nothing committed or published. Further individual-form design and native ability activation remain incomplete.

## Unpublished — within-rarity post-mastery tiers

Added Common0/Uncommon1/Rare2/Epic3/Legendary4limits, tier1/+2and tier3/+4form-owned stat allocations, and tier2/4ability grant contracts. Tier progression preserves rarity, base budgets, current pools, custody and original-player stats. Added exact/sequential/atomic guards, legacy preservation, effective-stat/combat consumers, labelled modifiers and optional text/menu controls. Common new XP assignment is blocked; existing banked XP remains. Removed the nested XP-assignment form. Production XP costs and actual form-specific duration/cooldown/passive implementations remain pending. Verification:verification/form-tiers-summary.json. No publication.

## Unpublished — werewolf voice and discovery-only Spire route

Mapped the approved thick neck/low resonant gravelly voice. Added partial native enhanced-senses capability for hidden chicken discovery with owner-selected size restriction on all three follow-up stages. Saved discoveries can resume in a fitting body; existing locality, completion sequence, reward amounts and repeat protection remain. Disabled controls and typed attempts show the shared size reason. No complete form actor, stock, acquisition or transformation. Evidence:verification/werewolf-spire-summary.json. Nothing published.

## Unpublished — universal form rarity prices

Added approved3500/7000/14000/28000/56000gold base-price ladder, read-only rarity quote helper and strict shop/player display-price validation. Existing attendant/voucher discounts, free storage, ownership and money remain unchanged. Werewolf draft is7000gold. Recorded owner direction for rarity-scaled Arousal and reality-based Common forms; exact formula/threshold integration remains review work, not implemented by pricing. Five focused, three phone-width and full2264/179regression checks pass. No stock/checkout, paid call or publication.

## Unpublished — ranked male/female showcase composition

Enforced one male/female per most-used and least-used pair and mixed-gender popular selection when eligible forms exist. Preserved authoritative rank order, physical stock limits and sale-filter independence; excluded duplicate form listings from crowding ranked slots. Added visible gender/archetype inspection labels. Recorded four store-produced opening forms as the next design scope; no actual stock or prices created. Eight focused and three phone-width cases pass; full regression2259/178. No publication.

## Unpublished — eleven display stands, browsing and search

Expanded Room B to two most-used, two least-used, three most-popular and four sale stands. Added source-aware shop/player allocation, left/right cycling with retract/air-lift animation, combat-archetype/gender filters, saved stand choices and independent rotation. Fixed cycling reshuffling neighboring stands and the composer redraw removing the animation. Physical-copy availability, privacy, ownership/mastery and pre-purchase restrictions remain enforced. Catalog/rank fixtures verify the adapters only; live stock, prices and ranking rules are not invented. Evidence:verification/repository-display-bank-summary.json. Nothing published.

## Unpublished — Room B physical display controls

Added actual solid/hollow-looking form display projection, manual stand orientation, public stats inspection and Room B UI/text controls. Mastered/unavailable listings are excluded without mutating owners’ forms. Private lore stays hidden and pre-purchase handling stays blocked. No live stock is registered. Ten focused, seven phone-width and full regression checks pass; actual catalog, checkout and full form visuals remain pending. See verification/repository-display-summary.json. No publication.

## Unpublished — Room A seating, waiting and magazine interactions

Added discoverable futuristic seats/table/magazines, recorded sitting/standing, chosen waiting and five-minute interruptible public-technology articles. Completed reading learns attributed database facts once; magazines never become inventory loot. Reused the shared activity clock, kept body/player/reload gates, and made both public B/C routes interrupt the activity without locking movement. Optional buttons and common typed commands use the same controllers. See verification/repository-lobby-summary.json. No paid call, stock or publication.

## Unpublished — Repository lobby arcade and futuristic styling

Added three free, saved five-stage arcade games using current-body Reflexes/Intuition, Lee’s900record, exactly three uppercase scoreboard letters, once-per-cabinet vouchers and additive five-point item discount hooks. Reused the shared activity clock with interruption/reload gates and no actual combat/resource consumption. Fixed leaderboard controls interfering with the main composer. Updated all seven room descriptions to sleek brightly illuminated synthetic digital-storage styling. Actual stock/item checkout remains deferred. See verification/repository-arcade-summary.json; no publication.

## Unpublished — four-staff social integration

Connected Anya and Spectra’s persistent actors/approved portraits, public/downstairs availability, directed dialogue, scoped names/history, relationship rules and all-six-pair ambient exchanges. Added Anya’s parent-aware misconduct and quiet customer initiation and Spectra’s player-contact controller; retained service/stock/pricing deferral. Patched paid failures in reply length, invented work history and single-quoted narration. Verification and explicit remaining dependencies: REPOSITORY-FOUR-STAFF-VERIFICATION.md. No publication.

## Unpublished — approved shared combat-resource tiers

Added owner-approved tier bands and attribute derivation for existing authored NPC/form profiles. Updated Charity (Epic), Lee (Rare), Aniya (Epic), Kibbles/Erin and authored ordinary Common NPCs; registered Anya/Spectra reference maxima without spawning actors. Preserved damage/spending, earned state and ownership; corrected fixed-100 recovery/encounter/UI consumers and Charity's persistent resource actor. HigherLegendary resource exceptions remain distinct from attribute rarity. No new damage, cost, Arousal or resistance balance is adopted. Verification:2,179cases/172suites,58backend checks and6phone-width checks pass. Nothing published; see verification/combat-resource-tiers-summary.json.

## Unpublished Repository character work —2026-11-24

- Wire Aniya's approved personal-compliment+5/follow-up, voluntary feeding menus/text and actual read-only storage review. Preserve existing aura, gift, familiarity, discount and conduct rules.
- Add actual clock-driven family/office/shop peer exchanges with offscreen continuity and local conversation priority. Live model selects controller-authored deliveries; generated prose cannot invent peer world facts.
- Keep controller-owned privacy/compliment/known-fact speech authoritative; leave ordinary stories/jokes open. Correct phantom first utterances, unheard-name leaks, unrelated packet contents and stage/analysis output. Save and answer only displayed peer words.
- Verify whole-day shared-clock phone play/reload, malicious-choice fallback and real Cydonia scenarios; record failed free-prose acceptance separately from functional passes. Exact accounting and regression evidence: verification/aniya-live-acceptance-summary.json.
- No publication, worker deployment or owner save. Whole-character/open-ended factual acceptance and later public-baseline/family/facility integration remain open.

## v1.0.132 — published and publicly verified

Burke’s ten matched day/night headers and virus developer controls are live. Runtime `3daf221cc6f327d97cd6e9a367effc6860c66679`; Pages run44811674993 and Worker build succeeded. All1,985 automated cases, seven local browser checks and four public artwork/debug checks pass. All239 compared public files match, including ten images and frozen Bible/manifest. Worker reports1.0.132/configured. Initial deployment-timing and image-download harness checks passed on rerun; see releases/v1.0.132-release-summary.json. No owner saves or paid narrative calls. D17 artwork is complete; D10 Wet Lily/Tits’s apartment layouts remain deferred. Next owner-directed build: Form Repository. Earlier local/pending checkpoints below are historical.

## v1.0.132 — owner-authorized publication underway

Burke’s ten day/night headers and developer infection/incubation/progression/cure controls are approved for publication. Local1,985-case and four-browser-check evidence passes; release verification is running. D17 is complete locally; Wet Lily/Tits’s apartment design remains deferred. Form Repository is next after publication. See BURKES-ART-AND-VIRUS-DEBUG.md; earlier pending checkpoints are historical.

## v1.0.131 — published and publicly verified

All23 reviewed implementation groups are published. Runtime `d4534e1b22b0680bf5c45c62b88afff8413a6295`; Pages run44806977905 succeeded and Worker build succeeded. All1,977 automated cases, eight local browser suites and four public browser suites pass. All225 compared public files match, including canonical/frozen Bible and integrity manifest. Worker health reports1.0.131/configured. No paid model calls or owner saves. See releases/v1.0.131-release-summary.json. Deferred work remains in DEFERRED-SYSTEMS-TRACKER.md; earlier pending checkpoints below are historical.

## v1.0.131 — release candidate verified, deployment pending

Owner-authorized23-group release:1,977 automated cases and eight browser suites pass. Directed speech scoring was corrected and fully retested. See releases/v1.0.131-release-summary.json and NEXT-RELEASE-SYNOPSIS.md. Deferred scope remains in DEFERRED-SYSTEMS-TRACKER.md. Public verification will be recorded separately; no paid model calls or owner saves. Earlier local-only status below is historical.

## v1.0.131 — owner-authorized release preparation

Owner authorized publishing all23 reviewed implementation groups, including neutral vocabulary documents. NEXT-RELEASE-SYNOPSIS.md lists scope; DEFERRED-SYSTEMS-TRACKER.md lists exclusions. Local evidence:1,976 automated cases, full AI-off contact-to-carrier and text/menu browser checks. Version/canon/release verification and deployment are underway; this heading does not claim publication. Older pending/unfinished checkpoints below are historical.

## Unpublished — carrier gains, milestones and live Appearance cleanup

Active carriers now receive double positive arousal gains through shared runtime paths, including passive effects, NPC encounters and rolled combat gains. Combat rolls and standard combat rules remain unchanged. Transformation stages use concrete recorded appearance descriptions, highlighted live entries and a durable list under History. The redundant live Appearance expander is removed. Ordinary carrier affinity and text/menu shared-item refusals remain enforced. See CARRIER-GAINS-AND-MILESTONES.md for rules and verification scope. 1,976 automated cases and focused encounter/Appearance browser checks pass. The final AI-off typed contact → 72-real-hour incubation → fourteen stages → sleep → carrier browser run passes, including milestone retrieval after 200 routine messages and reload. Five text/menu carrier-refusal checks pass. Nothing published.

## Unpublished correction — Priya’s end-of-date kiss

The owner clarified that the +10 first-date kiss is offered at the end of the date. Reaching +10 early does not trigger it: all thirty shared minutes must finish, then the offer is made if the net date gain qualifies. Accept/decline remain optional and require actual co-presence. Verified with real typed relationship gains, the full date clock, shortcut/text acceptance and reloads. Ambient conversation no longer clears a recorded boundary used by the pressure rule. All 1,954 automated cases, the six relationship browser checks and the dedicated date-kiss browser checks pass. Nothing published.

## Unpublished — universal relationship interactions and preferred gifts

Implemented the owner-approved shared relationship template for current/future NPCs through the existing stable-player/entity ledger and actual hearing/dialogue controllers. Contextual interest follow-ups, personal sharing, shared media, considerate kindness, specific compliments, dismissal, pressure after an actual boundary and broken accepted commitments have saved outcomes and repetition protection. Actual preferred gifts transfer owned items; Priya crystals, Erin fox items, Charity rose/mint-chocolate-chip items, Daniel wine and Tits’s established gifts are supported. Tits’s +5/reset and other existing character rules remain intact. The real typed Priya date reaches +10 and offers an optional kiss. Text/shortcut gifts, history, body/presence guards, future actor registration and old-save scores are verified.

**1,954 automated cases and six new browser checks pass**, plus Room D and fluid-contact browser regressions. See UNIVERSAL-RELATIONSHIP-INTERACTIONS.md, UNIVERSAL-RELATIONSHIP-COVERAGE.md and verification/universal-relationships-summary.json. No owner saves or paid model calls. Nothing published; v1.0.130 and its frozen Bible are unchanged. Older checkpoints below are historical.

## Unpublished — pressed-skin sleep and encounter routine priority

Implemented doubled regional drying during actual sleeping contact, exact threshold/freshness checks, private observations and reload-safe clocks. Accepted encounters/overnight rest now defer Priya/Erin/Tits routine redressing and movement until appropriate morning resumption. Tits gives one automatic illness advisory per player; explicit follow-ups remain. No publication or new bed/encounter permissions.

## Unpublished — typed fluid ingestion and skin contact

Connected Tits’s public saliva/sweat requests to warning/confirmation, actual region/source availability, separate live exposure timers, stopping and neutral narrator metadata. Genital-fluid requests require an accepted private encounter and recorded source; no automatic movement or new source-production scene. Per-point ingestion windows retain old save progress. See FLUID-CONTACT-INTERACTIONS.md for validation and limits. Nothing deployed.

## Unpublished — concurrent exposure resistance

Confirmed separate hidden checks for simultaneous qualifying contamination points, suppression of subsequent rolls after infection, and source/route/site-specific renewed-contact qualification. Shared resistance escalation and existing thresholds remain. No new interaction permissions or publication.

## Unpublished — regional perspiration and footwear integration

Implemented approved activity timing and regional moisture, saved actor/body state, inactivity drying, local qualitative observation and garment sweat-soiling. Priya-flats senses now share her actual foot moisture. Shoes retain moisture descriptions but cannot be sweat-soiled or deposited in the hamper. See PERSPIRATION-DESIGN.md for scope and verification. Nothing deployed.

## Unpublished — approved kissing vocabulary and contact exposure

Added the shared body-part-indexed kissing library and Tits’s text-driven acceptance, warning/confirmation, stopping and work interruption. French/open-mouth exposure uses actual game-clock contact in a rolling two-hour window; individual minutes expire. Authored tone and neutral contact facts reach serialized scene options. 1,846 automated cases and targeted browser checks pass. Not deployed.

## Unpublished — shared lexicon and structured language intents

39 action families and113 shared examples now connect the parser and Eve’s suggestions. Action, desire, quoted speech and purpose clauses are distinct. Actual pathing/body/ownership/participant restrictions and controller live-feed results remain authoritative. 1,834 automated cases and targeted browser checks pass locally, including actual flats restrictions, Dart’s reciprocal sniff and serialized AI context. See ACTION-LEXICON.md, LANGUAGE-INTENT-RECOGNITION.md and verification/language-lexicon-summary.json. The owner’s transmission-specific vocabulary process is explicitly next, not started. Nothing from this follow-up is published.

## Unpublished — text-first gameplay, Eve help and learned database

The comprehensive source inventory and shared contextual text/controller bridge are implemented locally. Menus remain optional shortcuts. Actual composer tests cover the 2F knock, Priya’s optional stranger cat offer and Erin exception, loans, nested shopping/payment, carried candy, earned-point selection, remote Eve help and durable learned facts. Full scope, tested contexts and explicit language/availability limits are in TEXT-INPUT-PARITY-AUDIT.md and EVE-HELP-AND-PLAYER-DATABASE.md. v1.0.130 remains live; no follow-up changes are published.

## Unpublished follow-up — private encounter outcome adapter

The requested non-graphic `explicit_adult` context is implemented in the shared encounter/exposure/feed/worker adapter. It records actual hidden transmission results, the NPC archetype and a current-body Arousal reset only for recorded climax. No new menu or automatic text-driven NPC agreement was added. Natural-play invitation scenes and kissing behavior remain separate work; this is not a claim those triggers are now playable. See [the precise implementation boundary](INTIMATE-ENCOUNTER-CONTROLLER.md). v1.0.130 remains the published release; its frozen Bible/evidence are preserved.

## v1.0.130 — directory persistence and timed-binding warning

Priya’s directory/address disclosure now records Applewood 2F as known and survives reloads without granting apartment access. Existing saves recover the address from an authoritative saved directory/address reply; player-authored text cannot teach it.

The cotton-candy sucker warns in red before starting/resuming when its remaining drains can exhaust an unmastered form’s Resolve. An active warning remains beside time controls, and a newly risky active sucker emits a warning before its next drain. Resolve still drains at 30 and 60 active minutes and zero still permanently binds the form. Direct last-point mastery actions retain their separate acknowledgment requirement.

The World Bible now has an immutable versioned Markdown copy and SHA-256/byte manifest. Release verification rejects differences instead of silently rewriting the frozen copy. Lifecycle metadata belongs in status/handoff, so publication does not modify frozen canon afterward. Earlier release evidence remains historical.

Published and publicly verified as v1.0.130 (runtime `8a0f2f93a503e5a1e4b191cc515c6db14601ccab`). 1,804 automated cases, three local/public browser checks and the existing purchased-sucker browser regression pass. All 193 compared public files match exact bytes, including canonical/frozen Bible and manifest; Worker reports 1.0.130/configured. Pages run44714044374succeeded. One automatic Worker build failed, then build6994b70e succeeded; both are recorded without inferring a failure cause. Evidence is in `docs/releases/v1.0.130-*`. No owner saves or paid model calls were used.

## v1.0.127 — Cherished Touch artwork published and verified

Owner-authorized Charity follow-up adds22photographic-style1100×733images:11day/night pairs for storefront and all interior views, with one shared changing-room-bank illustration per phase. Northeast Hub landscaping/architecture carries into the storefront; cream/oak/deep-green shop finishes and Charity's modest rose-accented home follow established descriptions. Images appear directly in the location header, switch by actual room/phase and use the existing full-image control. Private-room images disappear with lost permission; no new access, actions, NPC presence, stock or hidden routes are granted. Hub/art-apartment redesign is deferred.

Assets, manifest, source-backed Bible and focused/browser evidence are included. **[Play v1.0.127](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.127)**. Pages deployment44589453004succeeded for runtimeba5b64e. **1,626automated cases,32local/32public header checks and26published-file comparisons pass.** Evidence: `docs/releases/v1.0.127-release-summary.json`. AI source is unchanged. An initial automatic Cloudflare rebuild failed; the subsequent build on70bb073succeeded and the compatible126Worker remains configured/healthy. Both outcomes are recorded in the release summary. No paid dialogue request is claimed. Next: owner’s remaining Cherished Touch feedback, then Tits review; do not automatically start Tits during a requested pause.

## v1.0.126 — published and publicly verified

Owner authorizes publishing all implemented work since v1.0.125 before Tits’s review. Includes Charity’s full household/real supplies and role-safe access, care/laundry/routines and700/day income;65/35sales accounting; actual Friday laptop ordering/Monday merchandise and personal top-ups; customer queue/clerk duties/privacy/quiet cleaning; durable sourced testimony; actual food gifts and witnessed reports; shared household supplier prices; universal need consequences; NPC/form base10cap and45/55/65/75/85rarity budgets; rebalanced existing profiles and preserved save migration. Final release check also enforces the already-approved75original-player allocation cap at spending, without deleting banked points or applying form/equipment totals.

The Bible/current canon snapshot, relevant character records, combat guide, changelog, status and handoff are part of this release. Tits retains established details and assigned Wet Lily Unit1home; her full template completion waits until the next character review. No mask/coverage quest activation, offline multiplayer service, new home design or paid-model prose acceptance is claimed.

**[Play v1.0.126](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.126)**. Runtime `6ee373cd4b8838899a446e39359e44759fb1f35d` is published on main/foundations. Pages run44583734019and Cloudflare Worker Builds succeeded; public Worker health reports126/configured. **1,620automated cases across98suite runs,120local and120public browser checks pass;160public files match**, including Bible/canon backup/combat guide. Evidence: `docs/releases/v1.0.126-release-summary.json`, `v1.0.126-tests.json`, `v1.0.126-live-verification.json` and browser summaries. No owner save or paid generation used. Next after verified publication: Tits template review, then remaining Hub businesses, then Erin’s coworkers, preserving owner-approved order.

## Historical checkpoints — superseded where inconsistent with the current release record

## v1.0.54 — published and deployed-source verified

[Play v1.0.54](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.54). Gameplay commit `f9ddef11748604322f01f380996b2294c7cd47aa` is on main and rebuild/1.0-foundations. [Pages deployment 41729145057](https://github.com/Uderiel/Epi-Center/actions/runs/41729145057) succeeded. All 39 checked deployed entrypoints, modules, styles and original Erin portrait match tested source; the live title visibly reports v1.0.54. [Verification](releases/v1.0.54-live-verification.json).

298 named deterministic cases plus entity assertions PASS; 29 real desktop/360px browser checks PASS. [Manual acceptance](releases/v1.0.54-validation.md) remains pending, including the owner’s existing-device save. No live save was altered during verification. Current legacy scope and remaining work: [Erin parity contract](ERIN-LIFE-RESTORATION-CONTRACT.md), [active continuation log](OPEN-TASKS-AND-DECISIONS.md). Earlier sections preserve historical checkpoints.

## Current continuation — v1.0.54

Heels discovery/ownership/equip/removal controls and final-source Erin life restoration are implemented and tested. See [current status](CURRENT-STATUS.md), [v1.0.54 acceptance handoff](releases/v1.0.54-validation.md), [source/parity contract](ERIN-LIFE-RESTORATION-CONTRACT.md), and [active unresolved tasks](OPEN-TASKS-AND-DECISIONS.md).298 deterministic cases plus entity assertions and 29 real desktop/360px browser checks passed. Owner acceptance and broader future systems remain open; publication verification is recorded in current status. Earlier sections below are historical.

# Epi-Center 1.0 — Changelog

## v1.0.4 — 2026-10-27
- Replaced title screen external module entry with a self-contained inline slot controller to avoid stale cached JavaScript on Android.
- Refreshes slot cards immediately after reservation and when page is restored, focused, or becomes visible.
- Added visible version label to title screen.
- **Published; Android owner retest pending.** This is not a verified fix.

## v1.0.3 — 2026-10-27
- Attempted return navigation cache busting, immediate slot render and bfcache handling. Owner reported same failure.

## v1.0.2 — 2026-10-27
- Attempted pageshow/focus refresh. Owner reported same failure.

## v1.0.1 — 2026-10-27
- Published character creation, ten attributes, review, confirmation and introductory Eve hub preview. Connected title Continue and New Character to creation.

## v1.0.0 — prior milestone
- Three save slots and approved illustrated title screen; initial three-slot behavior owner accepted before creation integration.

## v1.0.5 — 2026-10-27
- Replaced simplified appearance inputs with the canonical v0.8.84 identity fields and 19 anatomical regions (23 inputs including measurements).
- Age and starting gender required; remaining anatomical details optional. Drafts and prior values preserved.
- Published to main and rebuild branch; Android owner verification pending.

## v1.0.6 — 2026-10-27
Owner reported full appearance spectrum not appearing in v1.0.5. Published explicit optional labels, descriptive anatomical hints, multiline input fields, and cache-busted title-to-creation navigation. Canonical 19 regions and saved keys retained. **Owner retest pending; not accepted.**

## v1.0.6 acceptance — 2026-10-27
Owner reports all six character-creation tests passed. Marked v1.0.6 character-creation milestone accepted. Documentation-only acceptance update; no gameplay changes.

## v1.0.7 — 2026-10-27
- Imported the v0.8.84 UI CSS and shell layout into modular `rebuild/hub/index.html`: top header, desktop sidebar, Android bottom navigation, six original tabs, hub hero/cards and status styling.
- Connected finalized characters and resumed ready slots to the new hub baseline, preserving v1 save slots and original character data.
- Legacy world logic not migrated; Map, Items, Power and Encounter are clearly labeled placeholders. Owner UI baseline review pending.
- Published to GitHub Pages via main; mirrored to rebuild/1.0-foundations.

## v1.0.8 — 2026-10-27
Corrected incomplete v1.0.7 UI baseline. Recreated final v0.8.84 live-play layout with location header, five quick-reference drawers, scrollable live feed, sticky persistent action composer and activity history. Action draft and submitted messages persist within the v1 slot. These are UI and local-log behaviors, **not** the migrated game action resolver. Owner validation pending. Local saves are device/browser specific; opening another device does not transfer them.

## v1.0.9 — 2026-10-27
Corrected final UI baseline navigation to Play, Map, Character, Equip, Items, Power, Settings and Builder; removed erroneous Encounter and Hub tabs. Added four Play composition channels World/NPCs/Players/Form, persistent draft, live feed and quick-reference drawers. Still a UI scaffold: messages are locally logged, not game-resolved. Owner acceptance pending.

## v1.0.10 — 2026-10-27
Corrected Play layout to keep text composer visible above mobile bottom navigation; scrollable feed occupies remaining space. Four composer selectors relabeled Location, NPC, Player, Form. Input and Send share a row. Owner UI review pending; no gameplay resolver added.

## v1.0.11 — 2026-10-27
Implemented diagram-driven Play screen: current-location header and image placeholder, five quick-reference drawers, independently scrolling timestamped live feed, fixed four-channel Location/NPC/Player/Form composer and directed-recipient field. Form drawer includes 0-neutral relationship scale (−100..+100) and stage progress. Stats drawer selects player until stage 23/23, then completed form, with expandable ten attributes and recorded modifiers. Quest and nine-cell compass drawers display saved data when available; disconnected game actions are marked pending. Existing slot keys preserved. Owner review pending.

## v1.0.12 — 2026-10-28
Corrects saved hub identifier `hub` to display `Central Hub` in Play, Location and Path; adds owner-provided Central Hub description and Eve as discovered NPC. Initializes missing player baseline Health 100, Stamina 100, Arousal 0 without overwriting existing values. Fixes lowercase character-creation attribute lookup, adds attribute descriptions and capitalizes Form and Stats labels. Displays original v0.8.84 First Steps quest details and rewards; acceptance and completion mechanics remain unconnected. Owner review pending.

## v1.0.13 — 2026-10-28
Fixed Stats drawer canonical key mismatch: creation saves `Empathy / Insight` and `Influence / Intimidation`, not `Insight` and `Influence`. All ten expandable attribute descriptions now match character creation's approved definitions. Existing saves preserved; no migration or value overwrite. Owner review pending.

## v1.0.14 — 2026-10-28
Renamed canonical attributes Empathy / Insight → Insight and Influence / Intimidation → Influence across character creation and Stats drawer. On opening existing saves, hub and character creation migrate legacy keys without losing values; if canonical key already exists, it takes precedence. Other eight attributes and descriptions unchanged. Both branches mirrored. Owner review pending.

## v1.0.15 — 2026-10-28
Android/browser Back closes open quick-reference drawers, otherwise returns non-Play tabs to Play, and guards Play against accidental browser back navigation. Drawer Back to Live Feed and backdrop taps close overlays. Settings includes explicit Log Out to title screen without deleting slot data. Syntax checked; owner Android verification pending.

## v1.0.16 — 2026-10-28
Cherished Touch northeast of Central Hub discoverable by Path survey, travel NE/SW through Path, location description from owner-provided details, Charity discovered only upon direct interaction (Path button or NPC-channel addressing Charity). Cherished Touch discovered quests remain empty; Access Tunnel A excluded from this overworld route. Starter quest full acceptance/completion not yet implemented. Owner Android acceptance pending.

## v1.0.17 — 2026-10-28
Fix title-screen Continue for ready saves to navigate directly to versioned hub URL, bypassing character-creation intermediary; draft saves still open creation. Addresses reported old placeholder Survey handler likely from stale hub cache. Survey handler was present in v1.0.16; root cause not independently confirmed. Owner Android retest pending.

## v1.0.18 — 2026-10-28
Clickable compass markers for Cherished Touch NE and Central Hub SW; original Central Hub JPEG transferred from legacy v0.8.84; Eve dialogue accepts and completes First Steps with once-only 100 gold/50 EXP reward after Cherished Touch visit and return; quest status shown; entity-ID dropdown for NPC and local Player targets. Network player messaging not implemented. Android verification pending.

## v1.0.19 — 2026-10-28
Replaced special-case Path marker routing with shared OVERWORLD_ROUTES adjacency model. All discovered directly connected destinations display as clickable compass buttons, including Cherished Touch NE and Central Hub SW. Map tab unchanged per owner request. Original embedded Central Hub image can only display while player is at Hub; needs Android verification after return. Charity NPC interaction and recipient ID targeting preserved. Syntax checked; device testing pending.

## v1.0.20 — 2026-10-28
Owner confirmed Cherished Touch to Central Hub return, embedded Central Hub artwork display, and Eve's initial quest interaction on Android. Changed location image from fixed 105px cover/crop to natural aspect ratio with contain behavior, no maximum image height. Full image rendering pending owner verification. Advanced conversational NPC capability remains deferred.

## v1.0.21 — 2026-10-28
Owner reports v1.0.20 Central Hub artwork still not fully displayed. Force responsive full-aspect image without height constraints; add tap-to-open full-screen overlay with Close control. Preserve original embedded JPEG, navigation and saves. Syntax passed, Android verification pending.

## v1.0.22 — 2026-10-28
Screenshot from owner showed Central Hub artwork still shallow/cropped and no v1.0.21 full-image caption. Original embedded JPEG dimensions verified at 1100x733 (3:2). Explicitly enforced intrinsic 1100/733 aspect ratio on artwork button and image, removed height limits and overflow clipping, added visible v1.0.22 image caption to identify loaded build. Android retest pending.

## v1.0.23 — 2026-10-28
Owner confirmed First Steps quest completion and completion dialogue. Updated quest drawer to clearly instruct player to return to Central Hub and speak to Eve again. Added Active Quests and Journal Completed tabs inside Quests drawer; completed quests archived by title with expandable description, route, rewards, and completion time. Newly completed quests capture ISO timestamp; existing completed saves migrate without fabricated historical timestamp. No reward regrant. Syntax checked, Android journal verification pending.

## v1.0.24 — 2026-10-28
Replaced bottom Builder navigation with Journal. Completed quest archive now renders in dedicated Journal tab, expandable by title with details, rewards and timestamp. Quests drawer only shows current quest and a Completed Journal navigation button. Existing saved quest journal records remain intact. JS syntax passed; Android verification pending.

## v1.0.25 — 2026-10-28
Priority Resolve foundation: four resources Health/Stamina/Resolve/Arousal. Resolve replaces legacy Mental Resilience, with save migration preserving any legacy value, otherwise 100 baseline. Stats drawer shows Resolve. Existing 23-stage form stat replacement preserved, with Resolve fallback if completed form lacks field. Combat mastery and submission mechanics remain design-only; no combat engine implemented. Syntax passed; Android testing pending.

## Combat foundation (post-v1.0.25, engine-only)
Added rebuild/combat/engine.js on main and rebuild/1.0-foundations. No Play UI or save-schema change. Isolated combatant data model, ten attributes, four custom resource pools, rarity baseline table, seeded d20 rolls, initiative, saving throws, conditions, physical/mental/arousal/encasement victory, equipment removal and seeded simulation fixtures for Kibbles, Erin's heels and ordinary NPC. Fixture attributes and power values are provisional, not canon. Mastery, post-defeat internal resistance, multi-encounter persistence, complete combat action economy, and PvP authorization remain future work.

## Combat foundation — canonical records and Guide
Added identity/relationship fields, isolated encounterSnapshot, outcomeRecord (explicitly unapplied to persistent state). Added docs/COMBAT-FOUNDATIONS-GUIDE.md as shared Guide/Eve dialogue reference. No Play UI changes.

## v1.0.26 — Automatic combat alignment
Character screen and Stats drawer now show a three-segment Physical/Mental/Arousal allocation bar and exact percentages. Derived from ten attributes with full primary and half supporting weights. Standalone combat engine exposes specialization(attributes). No combat modifiers or saves changed. JS syntax passed; Android verification pending.

## v1.0.27 — Collapsible alignment
Combat Alignment now defaults to a compact, tappable three-color bar labeled with the strongest specialization; tapping expands the existing percentage and score breakdown. Available in Stats drawer and Character tab. No save or combat rule changes.

## v1.0.28 — Character creation live alignment
Added collapsible combat alignment directly beneath the ten attribute controls. Recalculates immediately after each +/- allocation change; percentages and strongest specialization match Character and Stats. Version bumped across modular screens; no save migration.


## 2026-11-04 — Richard / Erin / Michael / Technology Center design handoff (NOT IMPLEMENTED)
See [Richard NPC design notes](RICHARD-NPC-DESIGN-NOTES.md) for the full character, NPC-template, quest, location and schedule design record. Critical: Richard NEVER states the exact bonus amount in dialogue; he promises a little extra pay for going above and beyond. Actual reward is 50 gold per completed qualifying additional task, awarded once. Erin is the Sales and Marketing Manager's SECRETARY (not sales leader). Richard resides at Applewood Apartments floor 7 Suite D. Technology Center location #97 north of tile #26, third-floor layout pending implementation. Michael's dress shoes are the alternative to Erin's red heels in unbuilt Central Hub quest; unchosen footwear remains in place. These are design decisions only, not shipped features.
