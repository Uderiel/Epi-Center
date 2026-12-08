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

## v1.0.140 published and publicly verified

[Play v1.0.140](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.140). Runtime commit `200df83ace5b892ad7f709f73d968d29edcce129` is published on main and rebuild/1.0-foundations; GitHub Pages run45375274451 succeeded. All276 compared public runtime, portrait, repair/canon and changelog files match the release. Current and frozen World Bible match SHA256`3913b78f91a0a5b347a2f61cc3810739ceaebc217b6f9e8587c89d9f3e137803`. Final verification passes2,493 cases/177 suites, plus19 local and19 public browser suites with136 checks each.

Published: duplicate visit-history compaction; lossless large-slot storage and backup/retry recovery; automatic travel without descriptive-AI waits; grounded edge/stage/body narration; Priya recognition cues, stay/Revert status and optional follow/sleep; and the approved collar gate requiring mastery plus the longer post-mastery stay discussion. That conversation offers the collar separately; fitting remains optional. Saved worn collars/progress retain their existing rules. Source fallbacks still handle bad model prose; general raw-model acceptance is not claimed.

No new paid publication calls, owner-save access, worker/model/credential changes, UI redesign or advanced obedience-collar/kennel activation. Worker request-handoff-v11 remains configured. Existing saved characters need no reset. An old tab with unsaved quota-error progress must be kept open/backed up before refreshing; publication cannot restore a closed tab's unsaved memory. Packed saves require the updated readers and should not be reopened in older builds.

Changelog/scope, evidence and limits: releases/v1.0.140-synopsis.md, releases/v1.0.140-release-summary.json and verification/release-1.0.140/. Earlier local/public checkpoints below are historical and superseded on the implemented scope.

## v1.0.140 — owner-authorized publication underway

Publishing the completed save-quota/travel and Priya/stage batch, including the latest mastery-plus-follow-up collar offer gate. [Final release scope](releases/v1.0.140-synopsis.md). Versioned regression, full browser checks, canon freeze and public verification are being recorded in releases/v1.0.140-release-summary.json. No new paid publication calls or owner-save access. The AI worker remains request-handoff-v11; advanced obedience/kennel work and panel redesign remain deferred. Earlier local/public checkpoints below are historical.

## Local save-quota and tile-travel repair — 2026-11-24, unpublished

Fixed duplicate visit-history growth, added lossless large-slot packing and safe backup/retry recovery, and removed descriptive-AI waits from automatic travel while preserving controller decisions and travel costs. Legacy data and all three independent slots remain compatible with the updated readers. A synthetic120-move test shrank927,379→252,217 JSON characters; average processing fell53.18→32.81ms in test Chromium, not a phone performance guarantee. Full combined regression passes2,483 cases/176 suites;40 browser checks pass across quota/travel, character creation and continuous play. Zero new paid calls or owner-save access for this repair. [Details, evidence and rollout limits](SAVE-QUOTA-TRAVEL-PERFORMANCE-REPAIR.md). Nothing in this local batch is published; the current live tab does not yet have the recovery dialog. Preserve unsaved tabs and do not clear site storage. Earlier local batches below remain included; published139 evidence remains unchanged.

## Local travel/stage and Priya/cat repair — 2026-11-24, unpublished

Stage8/14 cannot be presented as final; ongoing travel no longer replays the latest milestone. Completed-edge facts now ground manual/planned travel and preserve its exact receipt. Current-context checks and source fallbacks reject unsupported route/map/weather/body claims. Priya's cat-contact packet is smaller; dialogue follows current recognition, generated staging is stripped while authored cues remain, and replies queue after the action minute with current presence/wake checks. Earlier local recognition/stay/follow/sleep repairs remain included. [Implementation, paid results and limits](TRAVEL-STAGE-NARRATION-REPAIR.md). Eight real probes cost$0.01585374 known with no new uncertain reservations; raw stage/travel prose still fails factual checks and uses authored fallbacks. No publication, worker change, owner-save access or advanced obedience/kennel activation. Final combined local verification passes2,474 cases/175 suites and30 phone-browser checks. Eight paid probes cost$0.01585374 known with no new uncertain reservation. Raw model limitations and exact fallback evidence remain explicit;published139 evidence below is preserved.

## Local Priya cat follow-up after v1.0.139 — unpublished

Owner-directed recognition milestones, AI-off cues, readable stay status, actual Revert blockers, voluntary connected-room following and bedroom sleep/wake are implemented locally. Details/rules/limits: [Priya cat recognition repair](PRIYA-CAT-RECOGNITION-REPAIR.md). Existing cat rates, mastery, original identity/history/resources, stay gates and normal collar-removal rules are preserved. The new95% obedience-collar command-compulsion/intentional trapped-pet direction is approved but not yet implemented; its40/20gold collar/kennel transaction proposal is awaiting the owner. No public update, worker edit/deployment, owner-save access or paid request occurred. Local test evidence is separate from the unchanged published139 evidence below. The location-panel redesign remains proposal-only.

Local verification:2,460 named cases/174 suites and18 phone-browser checks pass. Zero provider attempts or owner-save access. Source-backed action audit updated by regression; published139 evidence is preserved.

## v1.0.139 published and publicly verified

[Play v1.0.139](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.139). Runtime commit `bf95042f1cf6da06e0a5317d5bfff234d56efebf` is published from main and rebuild/1.0-foundations. GitHub Pages run45127861823 succeeded. All261 compared public files match the release. Canonical and frozen World Bible match SHA256`e4748528e94eb82419d1560fd42df47b88638e949feb5afa222506f732421e4e`. Final automated verification passes2,443 cases across all173 suites;15 local and15 public browser suites pass82 checks each.

Heard statements/corrections, current recall and outfit fallbacks, smaller shop packets, bounded history/prop/outfit checks and Charity’s public presence/relationship integration are live. Her authored talk path and existing rules remain. Public UI checks create a new character, travel, verify existing rewards without duplicates, reload, wait into the next day and return, and replay the actual bad recall/outfit replies through the deployed validator. This proves source-safe delivery in the checked paths;some raw model answers still fail and general acceptance remains open. Prior56-turn real Cydonia evidence is retained separately.

Worker request-handoff-v11, model/settings and existing gameplay rules are unchanged. Publication verification added no paid provider calls and used no owner saves. Reload the game;no save reset is needed. Full scope/evidence:releases/v1.0.139-synopsis.md,releases/v1.0.139-release-summary.json and verification/release-1.0.139/. Earlier records below are historical.

## Earlier local and release checkpoints — historical

## v1.0.139 — owner-authorized publication underway

The continuous-dialogue repair053ee25 is being wired and published after v1.0.138. It covers heard-statement/correction retrieval, current recall and outfit fallbacks, smaller shop context, bounded history/prop/outfit checks, Charity’s existing public presence/relationship integration and recipient deduplication. Prior verification passes2,443 cases across173 suites and56 live play inputs. Some model replies still require accurate fallbacks;broader acceptance remains open. Worker request-handoff-v11, model/settings and existing gameplay rules are unchanged. New release/public checks are pending. See releases/v1.0.139-synopsis.md and releases/v1.0.139-release-summary.json. Earlier checkpoints below are historical.

## v1.0.138 published and publicly verified

[Play v1.0.138](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.138). Runtime commit `f425ec1ad60630cec44e4b784bae072ea8d316a0` is published from main and rebuild/1.0-foundations. GitHub Pages run45031598104 succeeded. All261 compared public runtime,portrait and canon files match the checked bytes. Canonical and frozen World Bible match SHA256`9806c841b56540e789efbcc9182d815298d0ddd1cfd3a110f5b709235d162f21`. Final release verification passes2,416 cases across all170 suites,plus14 local and14 public browser suites/76 reported checks each.

Dialogue continuity,shared canonical/learned information,player-scoped history,Tits’s actual planner meaning/clarification memory,current-body safeguards and approved Dart cropped ears are published. Some generated replies still require truthful fallbacks;general arbitrary-language factual/personality acceptance remains open. The existing request-handoff-v11 AI worker,model and settings are unchanged. Release verification used no owner saves or new paid calls. Reload the existing game;no save reset is required.

The release gate also corrected the earlier all-pass summary:2,408 was a passing-assertion count with one stale duplicate-transcript test failing. That test now checks scoped history and mechanical events;the full2,416-case run passes. Original failed evidence and rejected preparation freeze are retained. Nothing was deployed from that failed preparation.

Publication is complete. Evidence:`releases/v1.0.138-release-summary.json`,`v1.0.138-tests.json`,`v1.0.138-live-verification.json`,`v1.0.138-public-browser-verification.json` and `verification/release-1.0.138/`. Earlier preparation/local labels below are historical.

## Earlier preparation and verification checkpoints — historical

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

## Latest shared-lore and learned-information repair — local, unpublished

Public canonical references now refresh only disclosed learned keys per player; stale false biography/identity is archived and excluded from outgoing memory. Related subjects, canine/peer roles, current partial-body features, source-aware fallbacks and the actual Tits planner/reload meaning path are repaired. Final local regression passes 2,408 cases. This continuation used 226 guarded admissions / $0.37813934 confirmed; the old unresolved reservation is retained. Real numerical, ownership and identity results improved; some generation still needs safe fallback and general factual/personality acceptance remains incomplete. [Full changes, measured results and limits](LORE-LEARNED-INFO-ACCEPTANCE.md); evidence: `verification/lore-learned-info-after-v137/`. These and earlier local repairs remain unpublished. This checkpoint is finished; no tests run in the background. Earlier checkpoints below are historical.

## v1.0.137 published and publicly verified

[Play v1.0.137](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.137). Gameplay commit c5c156fdf6c58ec19451955e31fdbf8af60948a3 is on main and rebuild/1.0-foundations. Pages run44999517221 succeeded. All260 compared public runtime/portrait/canon files match exact tested bytes;canonical and frozen World Bible match integrity SHA2563af749381de9294d61808f94cdbc71c351021455b7e247d28a2f69665cb87dce. Final automated check passes2,305 cases/168 suites;53 assessed local browser suites and8 public suites/69 checks pass using synthetic saves and simulated AI. Initial browser failures and diagnosed reruns are retained. No owner save or new paid Cydonia call was used.

Approved interaction/menu/payment/navigation fixes,required appearance creation/calculator,current-body tracking,approved NPC/form alignment and all three approved variant portraits are published. The existing configured worker remains request-handoff-v11;credentials,model,bindings,allowance and uncertain reservations are unchanged. No unapproved runtime proposal,superseded portrait asset or Form Repository/staff expansion is included. General real-Cydonia factual acceptance remains incomplete;this release does not claim arbitrary dialogue correctness. Separately pending gym/sorority full-template additions remain proposals.

Publication is complete. Evidence:releases/v1.0.137-release-summary.json,v1.0.137-tests.json,v1.0.137-browser-verification.json,v1.0.137-live-verification.json,and v1.0.137-public-browser-verification.json. Earlier held/unpublished/preparation sections below are historical.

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

## v1.0.136 publication complete

Runtime `6da8a7cf595ab1b56cde97d5a69c0a09c372bc78` is live. All 221 compared public files match, including the frozen/canonical Bible and integrity manifest. The versioned automated run passed 2,064 cases; 12 local browser scenarios and 13 public browser checks passed, including recovery during a private escort and Tits returning to C. Synthetic saves only; bridge responses were simulated. No owner saves or real provider calls were used. Worker remains unchanged at configured v1.0.135 / npc-actions-v1. Form Repository/staff work is excluded.

Next repair: the separately reported Eve-help directional-routing bug remains pending, alongside real authenticated Cydonia acceptance testing. Dev recovery is published; it does not claim to fix those issues. No work continues after this publication handoff. Evidence: releases/v1.0.136-release-summary.json and v1.0.136-live-verification.json. Earlier pending/preparation labels below are historical checkpoints.

# v1.0.136 — Dev recovery and private escort cleanup

Owner authorized publication of the Dev recovery tool and its reviewed escort fix. Baseline: publicly verified v1.0.135. No Form Repository/staff work is included. The AI worker is unchanged at v1.0.135 with npc-actions-v1.

- Dev → Return to human at Central Spire requires confirmation and operates on a copied save. It restores the current base body, clears form binding/restraints and relocates to Spire without healing, granting mastery or awarding completion. Identity, owned belongings/forms, earned progress, resources and clock remain. Unrelated illness is not cured. Normal gameplay binding/reversion is unchanged.
- Interrupted cat stays retain their chosen duration without completion. Combat and ongoing activities are interrupted without victory/reward resolution. Pending NPC action turns/offers/watches are cancelled; already resolved receipts remain and delayed AI replies cannot execute stale actions.
- Recovery closes private invitations, escorts, active scenes and rest, revokes scene access and schedules Tits back to the counter. This fixes the reviewed case where an interrupted escort remained stuck in D.

Verification before version preparation: 2,064 automated cases and 12 synthetic-save browser scenarios passed. AI transport was simulated; no paid model calls or owner saves were used. Final versioned and public results are recorded separately. Existing Eve-help directional-routing and real Cydonia acceptance work remain open; this release does not claim to fix them. Deployment pending.

## Historical checkpoints

## v1.0.135 publication complete

Runtime `4df3b3fdbbaac916337f6ed582ded50dc92f5dbd` is live. GitHub Pages and the AI Worker builds succeeded. All 220 compared public runtime/canonical files match; the worker reports v1.0.135, configured, with npc-actions-v1. The versioned automated run passed 2,058 cases; 44 local browser checks and 18 public browser checks passed using synthetic saves and simulated AI transport. Real authenticated Cydonia dialogue quality remains unverified. No owner save was used. No unpublished Form Repository/staff work was included.

Next authorized repair session: validate actual Cydonia conversations against the deployed worker using an authenticated test connection; exercise the reported Tits follow-up/contact, Charity question, Eve remote help, Nadia demonstration/routine, and Priya cat agreement/resistance conversations. The real-provider gate is still open; simulated tests do not establish model interpretation or prose quality. Do not resume Repository authoring before that repair review unless the owner changes priorities. No work is running after this handoff.

See releases/v1.0.135-release-summary.json and v1.0.135-live-verification.json. The pre-publication repair reports remain historical local evidence; their unpublished flags describe when those reports were captured.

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

## v1.0.134 publication complete

Runtime `34422a69fde2b7377e54b3dc22bb15820eed7259` is live. Pages run44843070612 and the Cloudflare Worker build succeeded. All2,001 automated cases,32 local browser checks and32 public browser checks pass; all218 compared public files match, including canonical/frozen Bible and integrity manifest. Worker reports1.0.134 and configured. No unpublished Form Repository/staff changes were included; existing Repository reference files match the prior public baseline. Real Cydonia prose quality remains unverified: transport tests use simulated replies; no paid model calls or owner saves were used. See releases/v1.0.134-release-summary.json and v1.0.134-live-verification.json.

Repository and Lee authoring remain separate and unpublished. Original authoring workspace must reconcile the published baseline before any future broad release; do not publish it wholesale.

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

## Current review indexes — unpublished

See [Deferred systems and decisions](DEFERRED-SYSTEMS-TRACKER.md) for the active backlog, revisit triggers and superseded items, and [Next-release synopsis](NEXT-RELEASE-SYNOPSIS.md) for the full candidate since public v1.0.130. Historical unfinished checkpoints below are not the current backlog. Publication remains on hold.

## Unpublished — carrier gains, milestones and live Appearance cleanup

Active carriers now receive double positive arousal gains through shared runtime paths, including passive effects, NPC encounters and rolled combat gains. Combat rolls and standard combat rules remain unchanged. Transformation stages use concrete recorded appearance descriptions, highlighted live entries and a durable list under History. The redundant live Appearance expander is removed. Ordinary carrier affinity and text/menu shared-item refusals remain enforced. See CARRIER-GAINS-AND-MILESTONES.md for rules and verification scope. 1,976 automated cases and focused encounter/Appearance browser checks pass. The final AI-off typed contact → 72-real-hour incubation → fourteen stages → sleep → carrier browser run passes, including milestone retrieval after 200 routine messages and reload. Five text/menu carrier-refusal checks pass. Nothing published.

## Unpublished correction — Priya’s end-of-date kiss

The owner clarified that the +10 first-date kiss is offered at the end of the date. Reaching +10 early does not trigger it: all thirty shared minutes must finish, then the offer is made if the net date gain qualifies. Accept/decline remain optional and require actual co-presence. Verified with real typed relationship gains, the full date clock, shortcut/text acceptance and reloads. Ambient conversation no longer clears a recorded boundary used by the pressure rule. All 1,954 automated cases, the six relationship browser checks and the dedicated date-kiss browser checks pass. Nothing published.

## Unpublished — universal relationship interactions and preferred gifts

Implemented the owner-approved shared relationship template for current/future NPCs through the existing stable-player/entity ledger and actual hearing/dialogue controllers. Contextual interest follow-ups, personal sharing, shared media, considerate kindness, specific compliments, dismissal, pressure after an actual boundary and broken accepted commitments have saved outcomes and repetition protection. Actual preferred gifts transfer owned items; Priya crystals, Erin fox items, Charity rose/mint-chocolate-chip items, Daniel wine and Tits’s established gifts are supported. Tits’s +5/reset and other existing character rules remain intact. The real typed Priya date reaches +10 and offers an optional kiss. Text/shortcut gifts, history, body/presence guards, future actor registration and old-save scores are verified.

**1,954 automated cases and six new browser checks pass**, plus Room D and fluid-contact browser regressions. See UNIVERSAL-RELATIONSHIP-INTERACTIONS.md, UNIVERSAL-RELATIONSHIP-COVERAGE.md and verification/universal-relationships-summary.json. No owner saves or paid model calls. Nothing published; v1.0.130 and its frozen Bible are unchanged. Older checkpoints below are historical.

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

## v1.0.129 — audit repairs published and publicly verified

[Play v1.0.129](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.129). Owner-requested follow-up audit is complete for the implemented/defined scope; source runtime `4d0c935cdaf0fa2c1d00ce0a8cf83e03d7a62134` is on main/development. Pages deployment44711535536succeeded.1,795automated cases,7local browser suites and3public follow-up suites pass;191public files match. Cherished Touch’s22day/night images pass32public visible-header assertions. All Tits/Burke’s v128implementations remain included.

Repairs: resolved-contact exposure timing/resistance/clock linkage, persisted random tied-archetype selection, carrier disclosure/permission/quest guards, omitted descriptive symptom feedback and base-combat display-name synchronization. Full scope, concrete dependencies and deferred/unapproved cases are in [the approval audit](APPROVAL-IMPLEMENTATION-AUDIT.md). No unbuilt prolonged-fluid source scene, enemy modifier, Underworld laboratory route/acquisition or other deferred location content is claimed playable.

Worker health independently reports129/configured. One automatic Worker build succeeded and one failed; active version is healthy. Initial public503/page-load issues passed unchanged-source reruns and are recorded. No paid model acceptance call was made. Evidence: `docs/releases/v1.0.129-release-summary.json`, tests, local/public browser checks and live-file verification. Bible, combat guide, canon records and handoff are updated. Reminder for Burke’s Sweets day/night/storefront artwork is enabled for November21; no automatic image generation/publishing is implied. Earlier candidate entries remain historical.

## v1.0.129 — approval audit repair candidate

Owner requests all implemented changes be published and all earlier approvals audited. The v128release already contains Tits/Burke’s systems and the Cherished Touch header artwork. The follow-up audit repairs approved exposure/resistance timing and game-clock integration, random tied-archetype assignment (owner confirmed), carrier disclosure/paired-contact/quest guards, omitted descriptive symptom feedback and active base-combat display naming. All1,795automated cases and7targeted browser scripts pass. Cherished Touch’s public artwork recheck passes32assertions across22images.

Read [the complete approval audit](APPROVAL-IMPLEMENTATION-AUDIT.md) for sources, implementation scope and concrete blockers. Resolved-contact tests use explicit QA source events; Tits’s unbuilt source-episode/contact scenes are not invented. Underworld laboratory acquisition, exact enemy-contact-avoidance behavior/slime modifiers, and other previously deferred location content remain open. No paid-model acceptance call or full natural-contact scene is claimed.

Reminder is scheduled for November21to design Burke’s Sweets room-header/day-night/storefront artwork from its known layout, in realistic apartment style with Hub-compatible storefront architecture. This is not an automatic art-generation/publishing task.

Bible, combat guide, status/handoff and release evidence accompany this candidate. Deployment verification pending; earlier records below are historical.

## v1.0.128 — published and publicly verified

[Play v1.0.128](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.128). Owner-authorized runtime commit `dec6b7c5073264efee60b72911dae65f73025776` is on main and development; Pages deployment44668512593succeeded. All1,782automated cases,27local browser scripts,6public browser scripts pass;188public files match the release. Active AI Worker health reports1.0.128/configured with existing protocol/context contracts. One automatic Worker build succeeded/deployed128; another reported failure. Both outcomes are recorded without inventing a cause; live health independently verifies the active version. No paid generation/provider acceptance call is claimed.

The corrected rule is in source/canon: **Underworld Research Center**, separate from the overworld facility; one patient-specific cure per person requiring one actual drop of that carrier’s blood. Active carriers cannot obtain surgery or change baseline allocation before cure. Cure reopens surgery and baseline point editing without restoring prior appearance/name or lost points; unspent points remain separate. Actual lab access/acquisition and natural exposure interactions remain unfinished; explicitly source-tracked QA doses/infections are test fixtures only.

Includes implemented Tits/Burke’s systems and BVC components, updated Bible (nine numeric profiles and72full reference documents), combat guide, canon records, changelog/status/handoff and release evidence. See `docs/releases/v1.0.128-release-summary.json`, `v1.0.128-tests.json`, `v1.0.128-browser-checks.json`, `v1.0.128-live-browser-checks.json` and `v1.0.128-live-verification.json`. Earlier candidate/local checkpoints below are historical. Publication authorization supersedes the earlier hold for this release; no additional deployment is presumed authorized.

## v1.0.128 — verified release candidate

Owner-authorized publication. Final local checks:1,782automated cases and27browser scripts pass. The corrected awake-carrier QA fixtures pass reruns; release evidence preserves that correction. The Underworld Research Center is separate from the overworld Research Center. One personal cure per person requires one actual recorded drop of that BVC’s blood; another patient cannot consume it. Active carriers cannot get surgery, reallocate baseline attributes or spend a banked baseline point; cure reopens those permissions and preserves point totals/losses/unspent points, transformed appearance/name and stableID. No original appearance is restored.

The release includes current Tits/Burke’s systems and implemented BVC components, not a claim of natural exposure or Underworld laboratory acquisition gameplay. Documentation, combat guide and source-backed Bible are reconciled. Public deployment and live verification pending. Historical local checkpoints remain below.

## v1.0.128 — release candidate, publication authorized

Owner authorizes publishing the implemented Tits/Burke’s Sweets and BVC work after confirming the cure rules. Includes Tits’s full approved profile/attributes and per-player memory/social interactions; real equipment/clothing loans and invitations; gifts and queue/corrections; meals, needs, bathroom trips, fatigue mistakes, preparation/baking/cleanup, courier payments, opening hours and mapped evening/return routines; functional cosmetics/candies/gum; scene tone preservation; mixed-clock disease progression, approved base appearance/attribute transfers, name/pink feed identity, permanent base, sleep/dreams, presentation and daily consequences.

Cure is personal, one per person, made with one drop of that carrier’s blood at the **Underworld Research Center laboratory**, a different facility from the overworld Research Center. Source/blood/patient/dose/one-use provenance and post-cure baseline reallocation are enforced by the implemented adapters. Active carriers cannot have surgery or reallocate baseline points; cure restores those permissions while retaining transformed appearance/name and prior point losses.

**Known unfinished content:** natural fresh-fluid exposure/resistance interactions, some onset/age/gender decisions, full carrier NPC/quest/enemy reactions, eligible quest-treasure content, actual cure acquisition and the Underworld Research Center route/interior/quest. These are not claimed playable by this release. Some component/browser tests use explicitly seeded QA infections and cure doses. No paid-provider acceptance call is claimed.

Bible, source snapshot, relevant character/design records, combat guide, status, handoff and new release evidence accompany this release. Historical local checkpoints below retain their original unpublished status; this authorization supersedes the publishing hold for implemented work. Deployment verification is pending.

## Local checkpoint — one-rung recovery per completed daily task (unpublished)

## Local checkpoint — laboratory cure and baseline reallocation, 2026-11-20

Owner authorizes a cure located in the Research Center underworld laboratory. Cure use requires an actual source-recorded owned inventory dose; consumes it once. Active contagion identity/pink future-feed marking, daily compulsions/penalty constraints and automatic carrier presentation stop. Transformed base appearance, current name, stable ID/ownership and existing stat losses remain. Historical feed/penalty evidence is retained. Surgery guard permits operation after cure; no functioning clinic is invented.

Owner explicitly confirms reallocation means the ten base attributes, preserving the current total including prior losses. Cured Stats drawer now has a working baseline allocator: integer0–10, same allocated total, unspent points kept separate, outside combat and in the base body. No pre-virus stats or extra points restored. Cure permission updates permanent-base restoration metadata without retaining an original-appearance copy.

Four focused cure cases pass, covering provenance/ownership/real consumption, removed effects, retained body/name/stats/history, post-cure feed and respec conservation/guards. All three browser profiles pass real Use cure and Stats allocation/reload checks using explicitly seeded source-tracked QA doses (`work/virus-cure-respec-browser.log`). All1,780 named regression cases pass (`work/virus-cure-final-regression.log`). Final cure-message/base-lock metadata adjustment passes focused checks. No owner saves or paid model calls.

Cure acquisition, laboratory map/interior/access/quest and pre-completion treatment/reinfection remain undefined; no cure is awarded in ordinary gameplay yet. Natural exposure interactions and other carrier NPC/quest/enemy rules remain unfinished. Documentation reconciled. Publishing stays on hold.

## Local checkpoint — automatic carrier form-style presentation, 2026-11-20

Owner approves the three personality drafts and asks that personality/vocabulary/mannerisms be represented automatically like a worn form in the live feed. Added deterministic post-wake base-body speech presentation: gym pause, sorority question-style ending, club fillers/plain-word substitutions. Original player input stays stored for intent/control; presented speech is shown and passed to shared/local NPC communication. Personality and vocabulary profiles reach AI physical context. Actual same-turn recorded non-contact mannerism is visible in the feed and available to NPC context. No automatic other-person touching, invented consent, location change or clothing removal. Alternate forms, private thoughts, starred narration, refusals and impaired speech retain established behavior. Saved feed snapshots do not reroll or replay gestures.

Verification: four focused presentation cases; all-three-archetype composer/visible-feed/mannerism/pink-name/NPC-payload/reload browser checks pass (`work/virus-presentation-browser.log`). All1,776 named regression cases pass (`work/virus-presentation-regression-fixed.log`). Earlier run exposed an isolated AI test without the feed helper and a stale no-presentation assertion; added fallback rendering and updated the scoped assertion, then reran successfully. Final expanded negation protection passes focused checks. No paid model calls or owner saves used.

Documentation updated. Character presentation is connected; actual fresh-fluid exposure/resistance interactions, full symptom/age/gender decisions, carrier NPC/quest/enemy consequences and end-to-end natural-infection verification remain unfinished. Publishing stays on hold.

## Local checkpoint — six-hour completion sleep and presentation, 2026-11-20

Owner approves six game hours of sleep at completion in the current location. Saved sleep/wake controller is connected after permanent base lock; player travel pauses and sleep UI gates physical actions and submitted text. The visible Continue sleeping control advances up to one hour at a time; normal live game time also counts. One private archetype dream uses neutral rhythmic recurring imagery with the authored explicit_adult classification, preserved in serialized scene JSON. Waking makes approved mannerism/vocabulary profiles available in AI physical context. These are portrayal tendencies, not automatic gestures, rewritten player inputs or new contact permissions. Memory/stable identity stay intact; exact attribute transfers remain the only implemented numerical intelligence changes. Personality remains undefined.

Three focused sleep cases pass. Browser checks cover actual completion, blocked composer, six UI time advances, same-location wake, reload deduplication, dream tone in serialized payload and waking AI context (`work/virus-sleep-browser-fixed.log`). All1,772 named regression cases pass (`work/virus-sleep-regression.log`). An initial browser test used the wrong context API name; corrected target() and reran. Final wording-only vocabulary refinement (sorority question-style endings, club short-word preference) passes focused checks. No paid generation or owner save used. Publishing stays on hold. Live exposure/infection, final NPC/quest/enemy consequences and unresolved appearance/symptom decisions remain unfinished.

## Local checkpoint — permanent base lock and exposure addendum, 2026-11-20

Completion now marks the actually converted base permanent after stage2–14 targets, naming and attribute transfers are applied. It does not retain a recoverable prior appearance. Stable ID/ownership/save data remain intact; existing mature-carrier daily/recognition/penalty adapters now recognize this completed base. Appearance panel shows the permanent-base notice. Real Kibbles equip/release returns to the converted base; owned forms remain available under normal rules. Restoration guard implements the authored refusal policy, but no actual clinic service exists yet. Age/gender decisions and sleep/personality rules remain unfinished.

Owner defines fresh-fluid lifetime as two game hours; expired fluids cannot initiate infection and small product additions retain existing weaker noninfectious product effects. Broken skin uses30continuous game minutes, half intact skin. Canonical exposure design updated; actual exposure timers/resistance/interactions are still unfinished, so these new exposure rules are not claimed live.

Three focused base-lock cases and actual completion/visible-panel/equip-release/reload browser checks pass (`work/virus-lock-browser-fixed.log`); all1,769 named regression cases pass (`work/virus-lock-regression.log`). Initial browser harness stayed on Appearance while checking the Play feed; corrected the harness and reran successfully. No owner saves or paid calls used. Publishing stays on hold. Next design decision is final sleep duration; prior six-game-hour proposal is not approved.

## Local checkpoint — club percentage transfers, 2026-11-20

Owner supersedes the assistant’s Tits-weighted NPC proposal with simple club transfers: 25% of points above1 from Reasoning/Willpower/Stability and50% from Endurance/Fitness/Reflexes, floor per donor; preserve Intuition. Existing Presence/Influence/Insight rotation, cap10 and overflow-at-source conserve total points. Player starting total is40 with the currently available Easter egg adding one allocated or unspent point; do not use Tits’s45-point NPC budget. Conversion preserves actual allocated total and leaves unspent points intact. Application is connected at completion with saved deduplication. All three approved archetype transfer rules are now implemented. Vocabulary/personality remain separate sleep decisions.

Nine focused attribute cases cover40/41-point totals, unspent Easter egg point preservation, caps and reloads. Browser completion/active-stats/feed/reload flow passes (`work/virus-club-browser.log`); all1,766 named regression cases pass (`work/virus-club-regression.log`). Documentation updated. Permanent base lock, sleep and natural infection interactions remain unfinished. Publishing stays on hold.

## Local checkpoint — sorority attribute transfers, 2026-11-20

Approved mental-archetype rule is connected at course completion: transfer 50% of points above1 from Reasoning/Willpower/Stability and25% from Endurance/Fitness/Reflexes, rounding down per donor. Preserve Intuition. Use the existing rotating Presence/Influence/Insight cap10 and overflow-at-source rules to preserve total points. Active base-body encounter bonuses and the Willpower alias remain supported; saved marker prevents repeat transfers. Gym-bunny behavior is retained. Club exact transfers remain unapproved. Vocabulary/personality changes remain reserved for sleep.

Seven focused attribute cases, browser completion/active-stats/feed/reload checks (`work/virus-sorority-browser.log`) and all1,764 named regression cases pass (`work/virus-sorority-regression.log`). Documentation updated. Natural infection, final base lock and sleep remain unfinished. Publishing stays on hold.

## Local checkpoint — gym-bunny attribute transfers, 2026-11-20

Approved physical-archetype rule is connected at course completion: preserve physical attributes/Intuition; transfer 75% of points above one (floor per donor) from Reasoning, Willpower, Stability into rotating Presence, Influence, Insight, skipping recipients at cap10. Unplaceable points remain at source, so total points stay unchanged. Owned-form templates/encounters are unaffected; active base-body encounters preserve bonuses. Legacy Willpower alias and invalid-data deferral are supported. Saved marker prevents duplicate application. Sorority/club exact transfers remain unapproved and are not inferred. Vocabulary/personality changes remain reserved for sleep.

Evidence: five focused attribute cases, browser completion/active-stats/feed/reload checks (`work/virus-attributes-browser.log`), and all 1,762 named regression cases pass (`work/virus-attributes-regression.log`). Documentation updated. Natural infection, final base lock and sleep remain unfinished. Publishing stays on hold.

## Local checkpoint — completion naming and pink carrier names, 2026-11-20

Course completion now randomly selects uniformly from the 64 unique owner-authored names, saves the selection once in the stable-ID infection record, and replaces the displayed name. Reloads and repeated observations never reroll. Player ID, save slot, money, inventory, relationships and owned forms remain intact. Player feed entries stamped after completion render their name in pink (#ff79c6); timestamps/NPC names and earlier historical entries remain unchanged. Existing physical-form display aliases keep their normal rules with carrier marking. Carrier identity/display is connected; actual transmission, NPC reaction/quest/enemy rules and full base lock/sleep are not claimed complete.

Evidence: three focused identity cases and the completion-to-feed browser flow pass (`work/virus-identity-browser.log`); all 1,757 named regression cases pass (`work/virus-identity-regression.log`). No owner saves or paid model calls used. Natural infection interactions remain unfinished. Next is the remaining permanent-base completion controller, then the sleep-stage decisions. Publishing stays on hold.

## Local checkpoint — approved chest fields, 2026-11-20

Stage 6 now applies exact owner labels: physical 38DD breasts, mental 36E breasts, arousal 42F breasts. No sizing-standard conversion or new sensations/behavior/stat penalties are inferred. Actual base and visible fields persist once through reload. Thirteen focused appearance cases, all three browser profiles and 1,754 named regression cases pass (`work/virus-chest-browser.log`, `work/virus-chest-regression.log`). Stages 2–14 now apply their currently approved target fields. This is not full disease completion: stage-1 symptom handling, missing age/gender decisions, natural infection handlers, endpoint lock/naming/sleep and related mental changes remain unfinished. Publishing stays on hold.

## Local checkpoint — cosmetic differentiation and final build, 2026-11-20

Owner-approved cosmetic differences now apply: gym bunny trimmed pubic hair/light tan/firmer surrounding definition; sorority shaped patch/cosmetic tan/softer contours; club clean-shaven/deeper tan/bikini-line contrast/fuller contours. Stage 14 retains the shared neutral anatomical structures and applies these descriptions. Stage 13 now applies approved overall build and complexion. Earlier applied stage-14 defaults update once without duplicate events. No hair color, precise patch shape, fertility, sensitivity, behavior, maintenance schedule or original restoration copy is invented.

Verification: twelve appearance cases and seven resource cases pass; all three browser profiles confirm visible final build/skin/anatomy fields and reload persistence without page errors (`work/virus-grooming-browser.log`, `work/virus-grooming-resources.log`). No new broad-suite count claimed. Chest application, onset symptom field handling, full conversion, naming, sleep and natural infection handlers remain unfinished. Publishing stays on hold.

## Local checkpoint — shared neutral external anatomy, 2026-11-20

Owner-approved shared stage-14 description is now applied directly to base genitalAnatomy: adult human vulva comprising labia majora/minora, clitoral glans/hood, separate urethral/vaginal openings. It does not assign internal anatomy, fertility, sensitivity or sexual behavior. Existing reached-stage records reconcile once; no original restoration copy or action permission is introduced. Additional archetype differentiation is a proposal only.

Verification: eleven focused appearance cases pass; all three browser profiles confirm stage-14 live/current/visible field application and reload persistence without duplicate events (`work/virus-anatomy-browser.log`). Tests also confirm final settling is still required after stage 14. No new broad-suite count claimed. Remaining chest/build/complexion application, full conversion, naming, sleep and natural infection handlers remain unfinished. Publishing stays on hold.

## Local checkpoint — torso and legs, 2026-11-20

Stages 3–5 now apply the approved thighs/calves, hips/buttocks, and waist/back/shoulder targets to actual base fields. Includes the owner’s new buttock descriptions and approved back/calf draft, with existing measurements retained. All three browser profiles confirm visible fields and reload persistence; ten focused appearance cases and 1,751 named regression cases pass (`work/virus-torso-browser.log`, `work/virus-torso-regression.log`). No restoration copy, new stat penalty, equipment removal or genital configuration is invented.

Owner requests a neutral representative genital description; its specific target awaits a concrete decision, so that field remains untouched. Chest and final build/complexion application, other unresolved anatomy fields, natural infection handlers and final conversion/naming remain unfinished. Vocabulary/personality/intelligence changes remain reserved for sleep-stage design. Publishing stays on hold.

## Local checkpoint — approved arms, hands and fingers, 2026-11-20

Stage 7 now applies approved archetype-specific arm/hand descriptions; stage 8 applies approved finger/nail descriptions. Actual base fields and visible appearance update once, persist through reload, and reconcile already-reached stages. No restoration copy, invented dexterity penalties, nail polish or equipment removal is introduced. Vocabulary, personality and intelligence remain deferred to sleep-stage design.

Verification: nine focused appearance cases and seven live-resource cases pass. Browser checks for all three archetypes confirm visible arms, hands and fingers plus saved reload persistence with no page errors (`work/virus-limbs-browser.log`). No new broad-suite count is claimed for this checkpoint. Full conversion and natural infection handlers remain unfinished. Publishing stays on hold.

## Local checkpoint — archetype foot sizes, 2026-11-20

Owner replaces the shared size-five idea with US women’s sizes: physical/gym bunny 6, mental/sorority 5.5, arousal/club 5. Stage 2 now overwrites the actual base footSize once; existing records that reached that stage also reconcile. Stable identity, inventory, owned form templates and equipped footwear remain intact, with no restoration copy or invented fit penalties.

Verification: eight focused appearance cases and seven timeline cases pass; browser checks for all three archetypes confirm actual current/base appearance, visible feet field and reload persistence with no page errors (`work/virus-feet-browser.log`). The prior 1,748-case broad result predates this foot change. Full conversion and natural infection handlers remain unfinished. Vocabulary/personality/intelligence remain reserved for the sleep design. Publishing remains on hold.

## Local checkpoint — approved face and voice, 2026-11-20

The approved archetype voice descriptions apply at stage 9; face descriptions and ordinary human ears apply at stage 10; approved blue-eye gaze descriptions apply at stage 11. Actual base fields, current appearance and visible panel persist through reload for all three archetypes. Hair-stage records predating gaze receive a one-time upgrade without duplicate events. No restoration copy, owned-form mutation, playerID change or mental-state alteration is introduced. Vocabulary, personality and intelligence changes are explicitly reserved for the sleep-stage design, whose details remain unsettled.

Verification: seven focused appearance cases; three browser profile checks with no page errors (`work/virus-face-browser.log`); 1,748 named regression cases pass (`work/virus-face-regression.log`). Natural exposure/infection handlers, remaining appearance fields and final conversion/naming remain unfinished. Publishing remains on hold.

## Local checkpoint — approved hair targets, 2026-11-20

Stage 11 now applies physical shoulder-length straight blonde hair, mental mid-back softly wavy blonde hair, or arousal waist-length blonde hair with voluminous waves, plus the already-approved blue eye color. Base fields update once and persist without a restoration copy; owned forms remain unchanged. Five focused appearance cases and browser checks for all three profiles pass (`work/virus-hair-browser.log`). The earlier 1,745-case broad regression belongs to the height/weight checkpoint, before this change; it is not claimed as a new hair verification run. Remaining conversion fields, natural infection handlers and final naming are unfinished. Publishing remains on hold.

## Local checkpoint — approved height and weight, 2026-11-20

Owner-approved targets: physical 5 ft 6 in / 145 lb; mental 5 ft 5 in / 135 lb; arousal 5 ft 4 in / 155 lb. Actual stage 12 applies these directly to base appearance once. Reloads preserve the result without an original-appearance restoration copy; stable player identity and owned form templates remain intact. The visible panel identifies the replaced base appearance correctly.

Evidence: `work/virus-size-browser.log` (three archetypes and no browser errors), `work/virus-size-regression.log` (1,745 named cases pass). New focused coverage is in `rebuild/hub/bimbo-virus-appearance.test.js`. Natural infection/exposure handlers, remaining appearance fields, final naming and full conversion remain unfinished. Publishing stays on hold.

Owner correction implemented: completion decreases the missed-day counter by1, minimum0, rather than clearing it. At0continued completion holds0. Completion feedback reports the actual reduction; persisted daily completion prevents extra recovery after reload/replay. Active24game-hour penalties still expire normally, and fourth-miss restart/point loss/soiling rules remain unchanged.11focused cases, actual browser daily controls/reload checks and1741regression cases pass. Publishing stays on hold.

## Local checkpoint — random daily compulsion and consequences (unpublished)

Saved random cue and explicit Ignore/missed game-day deadline now apply the approved25/50/75minimum arousal ladder for24game hours.50+adds50%player travel time;75blocks intelligible speech while preserving private thoughts and hiding intended words from external recipients/model. Fourth miss holds75, removes one highest player-base point (minimum1), and soils actual worn lower garments, then restarts the ladder. Completion resets cycle without refunding active consequences. Ten focused penalty cases, actual browser checks and1740regression cases pass. See BIMBO-VIRUS-CONSEQUENCES.md. Converted fixtures are used because base-conversion/natural-infection adapters remain unfinished. Publishing stays on hold.

## Local checkpoint — carrier daily activity and identity recognition (unpublished)

Owner confirms stable playerID, continued available-form/adventure access,30game-minute activity once/game day, and hidden recognition roll at25+relationship (d20+NPCReasoning+floor(score/25) versus12). Daily activity and actual nearby explanation controls are implemented for completed/base-replaced carrier records. Worker projection excludes hidden checks/playerID. Seven focused cases, actual browser activity/explanation/reload/context checks and1729regression cases pass. Automatic compulsion scheduling/ignored-day penalties remain undefined and are not claimed complete. Base appearance/name finalization remains unfinished, so browser fixtures explicitly seed conversion. Publishing stays on hold.

## Local checkpoint — disease live arousal connection (unpublished)

First of the three requested integration steps is implemented locally: current live pool gains disease ticks,100crossings reset0and advance a milestone, gloss arousal gain is suppressed during active progression, and saved counters prevent replay. Current-form/encounter resource synchronization preserves unrelated pools/costs. Tests use an explicitly seeded QA infection because actual exposure resolution remains unbuilt. Seven resource cases, actual browser apply/wait/clock/render/reload checks and1721regression cases pass. Appearance/username replacement is the next separate step: owner requires replacing base appearance/displayed username without a recoverable original-appearance copy; stable playerID/ownership/relationships remain. No publication.

## Local checkpoint — approved disease milestone outline (unpublished)

Owner approves14milestone assignments. Schedule events now carry neutral stage descriptions, affected fields,100arousal reached/reset0and the section's authored `explicit_adult` classification. Seven focused timeline tests pass. Events explicitly await the body adapter; live appearance/resource changes and full infection gameplay remain unfinished. Do not reopen stage mapping as unapproved.72real-hour incubation and36game-hour progression remain unchanged. No publication.

## Local checkpoint — scene tone metadata contract (unpublished)

Serialized scene JSON now carries validated `tone` (`standard` default, `suggestive`, `explicit_adult` opaque classification). UI feed metadata reaches all scene paths and worker/provider projection; unknown values stop before generation. Existing Tits direct-interest dialogue is authored `suggestive`. No explicit-act instructions, new physical events or automatic explicit transformation tag were added. Neutral resolved-event/provenance rules are in AGENTS.md and SCENE-GENERATION-METADATA.md. Browser feed-to-payload and actual direct-interest checks use local stubs only;1713regression cases pass. Publishing remains on hold.

## Local checkpoint — disease schedule revised to mixed clocks (unpublished)

Owner keeps72real-hour incubation and replaces the24-real-hour symptom course with36game hours:14milestones every150game minutes, then60game minutes final settling. At the passive six-to-one clock this is25active real minutes per milestone and6active real hours total; offline time does not skip this phase. Fixed96-real-hour completion is superseded. Schema2schedule controller and six focused cases pass; live infection/resource/appearance integration remains unfinished. Owner-requested symptom assignments are drafted in BIMBO-VIRUS-STAGES-DRAFT.md and await review; no new symptom effects are claimed wired. Publishing remains on hold.

## Local checkpoint — Tits social approvals implemented (unpublished)

Arrival greetings/explicit hug responses,25+saved simple nicknames, accepted-AI turn reconciliation and recognized-face AI history isolation are wired. Third disruptive touch now causes−5and new-service refusal; actual preferred gift stays+5and resets/rearms that incident. Paid orders/corrections remain available. Actual purchased quantities grant1each; kind remarks1; patience with an actual wrong order1once/order. Browser controls, reloads and a locally stubbed provider acceptance pass; no paid-model prose acceptance or publication claimed. See BURKES-SWEETS-DESIGN.md and TITS-GAP-REVIEW.md. Do not list these settled rules as missing again.

## Local checkpoint — approved sustained candy effects (unpublished)

Sucker:60active minutes,+1temporaryWillpower while used,−1currentResolve at30/60, consumed at60; pause/resume same item through reloads. Gum:hidden ten-minute checks10/20/30% at<20/<40/40+active minutes; quest targeting50%, notice d20+effectiveIntuition+3 versus15. Actual purchased-item controls, canonical clock, conversation distraction cues and legal outdoor detours are wired. Hidden results persist and are not printed. No base attribute changes, generated loot or access bypasses.

Focused sucker/gum tests and browser purchase/use/pause/reload/route checks pass. Broader regression evidence is in `work/tits-gum-regression.log` (local scratch, not earlier release evidence). **Content dependency:** no existing authored hidden quest-treasure adapter yet; quest targeting is tested with explicit QA targets. Actual red heels are the available ordinary shiny discovery. Full virus mechanics and quest treasure content are not claimed complete. Owner's publishing hold remains active; public version stays1.0.127.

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

# Epi-Center 1.0 — Handoff

Last updated: 2026-10-27 · v1.0.4

## Current published candidate
- Title: `rebuild/title-screen/` on GitHub Pages. Approved illustrated banner and slogan included.
- Creation: `rebuild/character-creation/` with editable name/appearance, 10 expandable attributes, 40 points, review, final confirmation and limited Eve hub preview.
- Independent v1 slots use `epicenter_v1_slot_1` through `_3`. Legacy saves untouched.

## Current test status
- Three-slot original title milestone: owner accepted before creation integration.
- **OPEN / FAILED:** Android: New Character → Back shows stale New Character button; second tap reports occupied slot until manual reload. v1.0.4 published with an inline title controller that immediately re-renders after slot creation and on page restore. **Owner retest pending; not fixed/accepted yet.**
- v1.0.2 and v1.0.3 navigation/cache attempts did not resolve reported Android behavior.
- Full gameplay hub is not migrated; Eve introduction is foundation preview.

## Release discipline
Every change must include a visible version, update changelog/handoff/test status, publish, then await owner validation before marking accepted. Do not assert browser validation without running it.

## v1.0.5 appearance restoration
Published `rebuild/character-creation/index.html` with canonical v0.8.84 19 appearance regions, 23 inputs total, and age/gender required. Existing v1 slot keys remain unchanged. Android owner validation pending; no changes to legacy save keys. Version v1.0.5 is visible on creation screen.

## v1.0.6 — 2026-10-27
Owner reported full appearance spectrum not appearing in v1.0.5. Published explicit optional labels, descriptive anatomical hints, multiline input fields, and cache-busted title-to-creation navigation. Canonical 19 regions and saved keys retained. **Owner retest pending; not accepted.**

## Owner-approved checkpoint — v1.0.6
2026-10-27: Owner reports all six character-creation tests **PASS**. Preserve accepted save-slot behavior, canonical 19 appearance regions, optional anatomical inputs, 10 attributes/40 starting points, draft/review/finalization flow, and existing save keys. The hub remains a foundation preview; do not mistake character creation acceptance for full gameplay acceptance.

## v1.0.7 — UI transfer checkpoint
Published `rebuild/hub/index.html` as an isolated v0.8.84 shell/layout baseline, retaining six navigation tabs and mobile bottom bar. Character confirmation and ready-slot continuation now navigate to `/rebuild/hub/?slot=N&v=1.0.7`. The new hub reads `epicenter_v1_slot_N`, not legacy `epicenter_proto_v0523`. No legacy gameplay systems, travel, inventory actions or combat were ported. Preserve approved v1.0.6 creation and three-slot functionality. **Owner review of UI baseline pending.**

## v1.0.8 corrected final UI baseline
Owner rejected v1.0.7 as earlier shell, not final v0.8.84 live feed. v1.0.8 reconstructs final v0.8.84 live feed, sticky action text entry, five quick-reference drawers, header and activity history in modular hub. Save slots remain device-local; no cross-device synchronization. New action submission records text only, without world resolution; do not claim legacy gameplay migrated. Owner acceptance pending.

## v1.0.9 UI correction
v1.0.8 rejected by owner: incorrect bottom tabs, no proper top drawers or persistent text-feed experience. v1.0.9 restores later v0.8.84 tab list, Play as default, top five reference drawers, and World/NPCs/Players/Form composer channels. Preserve slot storage; action submission currently logs only. Do not describe as complete legacy UI migration until owner accepts. Browser/device-local saves do not sync across devices.

## v1.0.10 Play composer baseline
Owner rejected v1.0.9's screen structure. v1.0.10 fixes the composer to the bottom viewport above mobile nav, makes feed independently scrollable, and displays Location/NPC/Player/Form selection directly above text input. Existing save slot keys and draft storage unchanged. **Do not claim exact 8.84 parity until owner verifies.**

## v1.0.11 diagram implementation
Based on owner-supplied paper layout and clarification: player attributes and health/stamina/arousal remain authoritative through transformation stage 22/23; form becomes authoritative at 23/23, without overwriting original player data. Each form's relationship is independent, starts at 0 when no value exists, bounded −100..+100. Play view contains location imagery placeholder, quick drawers, feed and fixed composer; NPC/Player channels request target names. No NPC responses, world action resolver, quest switching, route survey, time simulation or actual location art migrated yet. Do not mark these complete. Both main and rebuild branch updated.

## v1.0.12 owner feedback
Android screenshot confirmed v1.0.11 fields load but exposed missing base meters and incorrect attributes. v1.0.12 reads lowercase attribute keys, seeds absent player baselines 100/100/0, normalizes `hub` to Central Hub, displays specified description and Eve. First Steps objective and 100 gold/50 EXP are informational only until quest logic is migrated. Existing slot keys unchanged; don't overwrite player values.

## v1.0.13 attribute compatibility
Never rename persisted creation keys without migration. Hub uses explicit display-name-to-save-key mapping, notably Empathy / Insight and Influence / Intimidation. Descriptions sourced from character-creation ATTR definitions. Syntax checked; owner verification pending.

## v1.0.14 naming contract
Canonical ten-attribute keys are Endurance, Fitness, Intuition, Reflexes, Willpower, Reasoning, Stability, Presence, Insight, Influence. Legacy saved keys Empathy / Insight and Influence / Intimidation are migrated on hub or creation load; do not reintroduce old names in new game systems. Preserve existing canonical value on conflict. Legacy v0.8.84 remains untouched.

## v1.0.15 Back and logout behavior
Hub installs guarded browser history entry and popstate handler; Back closes open drawer, navigates other tabs to Play, or shows logout reminder on Play. Escape and backdrop/back-button close drawers. Settings Log Out saves and navigates to title via location.replace; local save is not deleted. Test Android back stack and returning from title carefully; browser navigation behavior can vary.

## Future consideration — installable Epi-Center app (deferred, 2026-10-28)
Keep v1.0 web-first while building playable foundations. Later evaluate Progressive Web App (PWA) installation: manifest, icons, standalone display, service worker/offline shell, and refined Android Back behavior. Before encouraging installation, implement and verify Export Save / Import Save, including same-origin/storage differences across browsers and standalone installations. PWA does not guarantee native Back-button behavior. After core gameplay, quests, combat, and saves stabilize, consider optional Android APK packaging (e.g. Capacitor), signing and distribution. Do not abandon the web version or create a second independent game codebase. This is a planning note, not authorization to implement now.

## Recommended next gameplay milestone (2026-10-28)
Excluding the Central Hub image transfer, prioritize a fully playable First Steps starter loop: Eve interaction and quest acceptance, Hub surveying to discover Access Tunnel A South, valid directional travel and visited-state tracking, World action completion at the tunnel, exactly-once 100 gold / 50 EXP rewards, quest journal updates and persistence. Connect live-feed channels to actual world/NPC action routing, then integrate approved ten-attribute 1d20 resolution, then design combat. Reuse validated legacy v0.8.84 behaviors without altering legacy save key or monolith. Owner approval and Android tests required before claiming completion.

## Starter tutorial route correction — 2026-10-28 (owner direction)
Supersedes the Access Tunnel A South destination in the preceding recommended First Steps milestone. Access Tunnel A is an UNDERWORLD location, not a discoverable overworld route from Central Hub; exclude it from overworld tutorial survey/pathing. Use Cherished Touch as the starter destination, northeast of Central Hub. Proposed First Steps: meet Eve and accept, survey to discover Cherished Touch, select northeast in Path, travel and explore, then complete/turn in tutorial. Preserve existing proposed 100 gold/50 EXP pending owner balancing. Distinguish discovered, visited and accessible states. This is a design note only; gameplay implementation remains pending.

## v1.0.16 Cherished Touch initial implementation
Location NE of Central Hub. Exterior single-story clothing store, sign, display windows, Help Wanted sign; interior shelves and eclectic stock, manager Charity behind counter, curtained backroom hallway. Owner-established store hours Mon–Fri 24h, umbrella 50 gold, mystery box 150 gold, no returns; commerce, restricted backrooms and exclusive quests are NOT implemented yet. `save.world.discovered.cherishedTouch` and `save.world.visited.cherishedTouch` track route state; `save.world.npcsDiscovered.Charity` only becomes true after direct Charity interaction. Do not auto-discover Cherished Touch quests or Charity on entry. First Steps quest still needs acceptance/completion/turn-in implementation. No Access Tunnel A overworld route.

## v1.0.18 handoff
Original hub art embedded; clickable NE/SW compass markers; Eve NPC targeting and First Steps reward flow; NPC dropdown uses entity IDs. Player dropdown currently local-only. Android validation pending.

## v1.0.19 routing principle
Path drawer uses a shared discovered, directly connected overworld adjacency model. Each accessible destination is a clickable compass marker. Central Hub SW from Cherished Touch must permit return; Cherished Touch NE from Hub after survey. Extend this same principle to Map tab later, not in v1.0.19. Test original Hub artwork only while physically at Hub. NPC selection and Charity discovery verified by owner at Cherished Touch.

## v1.0.20 image presentation
Original Central Hub art now renders full width at intrinsic aspect ratio, without cover cropping or fixed 105px viewport. Owner confirmed earlier travel return, image presence, and Eve interaction. Full-frame Android confirmation pending. NPC conversational AI deferred.

## v1.0.21 image viewer
Owner still saw incomplete artwork after v1.0.20. Added unconstrained full-ratio inline image and tappable full-screen viewer with Close. Preserve legacy JPEG exactly. Await Android verification.

## v1.0.23 quest journal
Quest drawer now has Active Quests and Journal Completed sections. Completed quests migrate into save.quests.journal.completed with expandable title, details, rewards and completedAt timestamp. New completions capture ISO date at Eve turn-in; previously completed saves show timestamp unavailable. Preserve exactly-once reward. Owner confirmed original First Steps completion; new journal awaits Android test.

## v1.0.24 Journal navigation
Bottom Builder tab replaced with Journal. Journal screen owns completed quest archive and expandable details; Quests drawer has Completed Journal button navigating to it. Saved journal data unchanged. Await Android verification.

## v1.0.25 combat design / Resolve
Owner approved separate Resolve, staged encasement with escape chances, encounter-specific defeat consequences. Mastery is earned when player resists defeat/transformation and overcomes form; submission means form influence (e.g. Erin daily routines). Tiers TBD. Combat implementation deferred. Resolve replaces Mental Resilience and appears as fourth resource, migrating old save values. Preserve 23/23 transformation attribute rule.

## Standalone combat engine foundation
rebuild/combat/engine.js exposes EpiCombat API and seeded simulate('kibbles'|'erinsHeels'|'ordinaryNpc',seed). Four resource bars per combatant and 10 attributes; rarity budgets provisional. Not loaded into Play UI. Defeat and mastery are distinct: losing form encounter never permanently bars mastery, and post-defeat internal resistance/escape must be supported in later persistence design. No automatic 23/23 transformation. Do not interpret fixture numbers as lore. Current prototype is single encounter only; needs action costs, status lifecycle, resistance from inside, mastery ledger, item-specific agency and PvP safety before live gameplay.

## Combat foundation continuation
Canonical combatant records now include identity and relationships; encounterSnapshot clones source records; outcomeRecord produces a separate record with appliedToPersistentState=false. Read docs/COMBAT-FOUNDATIONS-GUIDE.md for plain-language Guide and future Eve dialogue intents. Capture should permit Resolve recovery and mental saves; mastery possible after defeat/from within. No live consequences or dialogue implemented.

## v1.0.26 alignment
Specialization is calculated, not chosen. Physical Fitness+Endurance+Reflexes+0.5 Intuition; Mental Willpower+Reasoning+Stability+0.5 Insight; Arousal Influence+Presence+Insight+0.5 Intuition. Percentages from three-score total. Character and Stats display alignment. Engine helper available for forms/NPCs/items; individual profiles not yet authored. No manual specialization override.

## v1.0.27 UI
combatAlignmentMarkup renders native details/summary for accessible tap-to-expand alignment, closed by default. No custom event listener or save mutation. Applies to both Character and Stats drawer.

## v1.0.28
Character creation now calls refreshAlignment() within existing refresh() after each attribute adjustment. Uses same weighted three-way formula, native details/summary, no extra save fields. Alignment initially collapsed. Proceed next to encounter action economy and resource costs after user verifies UI.
