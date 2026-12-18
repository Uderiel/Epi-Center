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

## Latest approved Richard details saved and verified locally — 4 December 2026

Owner accepted final relationship-ending style and good-whiskey/understated wellmade watch preferences, then requested saving. Profile/shared review/AI context/checkpoint saved; real owned-gift transfer, existing+5, negative cases and replay/reload are verified. Evidence work/relationship-consistency/richard-final-save-verification.json:94nativecases/3suites,14browserchecks from actual completed runs. Original reload-fixture failure was corrected by persisting the actual isolated browser save rather than a separate clone; no production save/controller guard was weakened. No paid calls, owner-save use, new field/stock/price, publication or fullNPC/romance-scene completion. NPC backfill remains active; Nadia next after Richard and Priya’s approved current review.

## Current template consolidation and withdrawn extra requirement — 4 December 2026

NPC-AUTHORING-BASELINE.md is the single consolidated existing-requirements checklist, with machine source audits/NPC-AUTHORING-BASELINE.json. ExistingNPC12/form8/appearance24/relationship12counts and original future-review field shape are preserved. No new mandatory character categories or breakup-role scenarios are introduced. The attempted extra receiving-breakup requirement was unapproved and has been removed; its recurrence is preserved in the personal false-assurance incident, not hidden.

Priya's actual initial batch and three corrected supplements are approved, saved and present in her local conversation persona. Her approved clear/private general relationship-ending style is retained; no additional breakup scenario is demanded. Richard already has courtship; his actual remaining character detail gaps are approved general ending style and specific preferred-gift evidence. Broad image-conscious gift taste and invitation rejection remain saved, without being mislabeled full coverage. Current eight-card field states are authoritative over earlier completion counts.

The final verification report audits/NPC-AUTHORING-BASELINE-VERIFICATION.json records actual source/coverage/native/browser results and limits. Inventory audits/NPC-AUTHORING-BASELINE-INVENTORY.json covers the current33registered scene actors,20appearance profiles,345loaded source references and25existing local image references; file existence/dimensions are not a new visual-approval claim. This reconciliation does not implement all dating/contact/gift actions or prove permanent assistant reliability. No paid call, owner save, new artwork, frozen-Bible edit, commit, push or publication.

## Consolidated template baseline and corrected character coverage — 4 December 2026

Current baseline: NPC-AUTHORING-BASELINE.md and audits/NPC-AUTHORING-BASELINE.json. ExistingNPC12/form8/appearance24/relationship12counts are preserved. Actual reviewed actor/profile/asset references: audits/NPC-AUTHORING-BASELINE-INVENTORY.json. Priya's approved spoken batches are saved in PRIYA-RELATIONSHIP-BATCH-APPROVAL.md and her actual local persona; unspoken proposals were not substituted. Richard courtship was already authored, but initiating/receiving breakup behavior and specific gift evidence remain incomplete. Priya’s approved general breakup style is complete for this review; the unapproved mandatory receiving-breakup scenario has been withdrawn. The eight current cards reflect those distinctions; older “Richard12complete” statements are explicitly superseded.

The existing ending field distinguishes rejected initial interest from the general relationship-ending style. A new mandatory breakup-role split was withdrawn from current cards and future starters; the source guard requires actual ending-style evidence rather than rejection-only evidence. This is coverage enforcement, not proof every personality/feature is correct. Source/native/browser evidence and practical limits are recorded in audits/NPC-AUTHORING-BASELINE-VERIFICATION.json. No paid AI call, owner-save use, artwork replacement, publication or new gameplay permission is part of this work. Remaining author decisions/runtime actions stay listed; no more serial character questions before presenting the requested consolidated baseline. The repeated false assurance is recorded once as template-false-assurance-20261204 in the personal collaboration audit, not declared permanently fixed.

## Resumption correction — 3 December 2026

Owner corrects the reported stopping point: “That's not where you left off, check your work.” The last substantive owner assignment was consistent relationship coverage across applicable existing characters. The assistant subsequently introduced Sal's rejection-response proposal and converted it into a waiting state; that was not a new owner decision or evidence that the broader backfill had finished. Resume the cross-character source-recovery/coverage review, preserving all Sal answers. The common twelve-field structure and bounded Lee/Aniya policy correction are locally verified; the reviewed eight cards still contain67partial/unresolved fields. Those statuses mean incomplete reviewed coverage, not proof that answers are absent from every historical source. Prepared proposals remain unapproved. Do not block this review on repeating the assistant's new Sal question. No runtime change or publication follows from this correction.

## Sal combat component and shared civilian archetypes — locally verified, unpublished — 3 December 2026

Owner accepted Uncommon55:Endurance6,Fitness7,Intuition5,Reflexes7,Willpower6,Reasoning6,Stability5,Presence4,Insight5,Influence4. Physical39.1percent,mental33.9percent,arousal27.0percent. The current client loads `sal-combat.js`; the approved bat adds2once only when actually equipped on a matching Fitness attack. BaseFitness stays7; attack modifier9does not add damage. Native existing pools derive health230,stamina235,resolve230,arousal100; no custom arousal-capacity rule is inferred.

The existing core engine already supported all three archetypes. The civilian wrapper’s explicit mental-only check has been removed; physical/arousal turns reuse existing baseMoves and costs, with original mental checks preserved. Sal has an explicit saved-result adapter, so his combat result no longer falls through to Richard’s handler. Existing NPC save routing was already correct; this is not evidence of a shipped all-NPC health corruption bug. The old department literal-source assertion is replaced by actual per-NPC routing checks.

Current-source verification passed **3,775 native checks across294suites**, **18desktop/phone browser checks**, syntax/module paths and frozen Bible checks. Receipt `sal-combat-current-all`; `work/sal-combat-wiring/verification-summary.json`. Browser testing uses the real shared combat controls and saved/reloaded explicit Sal encounter fixtures. No owner saves, paid AI calls, new stock, publication or Worker changes. Existing native economic checks also run in this full suite; prior45economic browser checks remain the earlier economic checkpoint.

This is a combat component, not a finished scene NPC or boutique. Actual shop placement, register bat retrieval/custody, dialogue/AI, routine and remaining template fields still need completion. Resume the existing NPC template one unanswered field at a time. Next section3field: actual bat-use/escalation threshold; pulling it out to drive off troublemakers is established, but the point at which Sal actually strikes is not authored.

## Shared economy increment — locally verified, unpublished — 3 December 2026

Current local native compensation/supply/receipt changes pass **3,765 checks across293suites**, plus **45 browser checks**:26desktop/phone economic checks,18Burke purchase/preparation/item-use checks and1Friday-order/Monday-delivery/reload workflow. Source remained stable during the combined run; JavaScript/module paths and frozen Bible verification passed. Receipt: `shared-economy-current-native-browser`; actual results: `work/shared-compensation/verification-summary.json`. No owner save or paid model request was used. Nothing from this increment is committed, pushed or published.

Charity/Tits manager500andlower-storestaff350use actual worked days. Richard1500,Erin900andactual ordinary office staff750are separate system wages. Existing Erin autonomous compensation and weekend multiplier remain. A real locked mask wearer doing Charity’s work qualifies Charity’s day and pays Charity’s account; the player’s prior payment agreement remains separate. Holding the mask does not qualify. Paid retail receipts feed conserving daily4:3shares after actual paid transport expenses. Zero fabricated procurement preserves customer prices, finite deliveries, stock, custody, configured transport and historical receipts. Test delivery amounts are labelled synthetic values; no new production transport price was selected.

Repository real stock checkout and completed paid Anya/Spectra procedures now feed actual earnings. Pending/paused/unpaid procedures pay no service commission; the existing free voluntary Erin release remains free. Anya/Spectra receive80percent of completed paid fees;20percent remains in the Repository management account, without inventing personal allocation between co-managers. Replays/reloads cannot duplicate salary, sale profit or service payment. Existing isolated bankrolls remain separate from player money.

This completes this existing-controller economic increment, not every future venue or Sal’s complete NPC. D55retains unbuilt venue adapters/bespoke rates; D65retains Sal’s Wet Lily Unit2interior; D66retains the undisclosed future Tits likeness quest. Return to Sal’s existing12section template, one substantive missing field at a time. No new publication or Worker change is part of this increment.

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

## Broader live verification report ready — 2026-12-03

The standing find/fix instruction was resumed beyond the earlier backend deployment. Current evidence: `docs/verification/live-ai-broader.json` and `work/live-ai-broader/summary.json`. Inventory: 292 changed/untracked runtime/test/asset/verification files against game baseline899afae/v1.0.141, with current hashes. Final native regression: **3,728 checks across290suites**, all passing. This is not a claim of arbitrary-model correctness or a completed whole game.

The broader continuation sent **41 actual paid provider requests**, $0.06635416, through isolated current-client phone workflows and the real deployed18f3ca1Worker. The cumulative ledger is **634calls**, $1.12485784known plus $0.536365historicaluncertainty = $1.66122284accounted under unchanged$2ceiling. No new uncertain charge, reset accounting, owner-save use or paid request for retained replay. Five exact retained paid responses also passed the current UI's recorded-response safety regressions, distinctly offline.

Nine issue groups were corrected locally: ordinary stand references losing canonical facts; overly broad fee context; information replies incorrectly classified as routine word-limited chat; false waiting/pause and wearer-conversion claims; invented departure deadlines; natural spectral-work questions missing the mechanism; mixed specialist staging leaking into speech; information-only replies denying existing native appointments; invented gold-refund/forfeiture policies. Preserve the final fee model's unsupported no-refund line as an actual model failure: exact-response replay rejects it under the corrected client and retains the authoritative reply. Do not rename it a raw-model success. Numeric quote values and individual supported conditions are assessed separately.

All24latestnamedbrowserchecks passed, with zero uncaught browser errors: real office/household menu/controller actions and scoped permission/reload;24-fieldcreation, repeated SaveRetry and draft recovery with other-slot preservation plus actual liveEvehelp; cat invitation text acceptance, one-minute navigation and green collapsed resistance; stand checkout/deploy/display/empty-onlycompression; Items chip checkout/install/persisted wear prohibition; ReceptionWorkstart/five-minuteprogress/reload/noearlypay; standard conversion and declined-restoration removal; advancedforwardpartial3-minute/reload and advancedreverse with correct10-minutequotes, sameform, onecharge, ports/organs/wiring/weight reversal, and hard brain rejection. All8Repositoryviews select their actual1100x733day/nightheaderfiles. Existing art remains draft-for-owner-review; size/routing verification is not new final art/layout approval.

Actual provider replies, native AI-on actions, discarded late replies, scripted safety fallbacks, retained-response replays and harness faults are kept separate. Earlier fixture failures (connected-room route, stored ready save, specialist already at counter, nonexistent fixture exit method, fully restored body, collapsed Work controls) remain archived and are not called game bugs or deleted to create a pass. Positive unbuilt staff/intake/stock sources were not fabricated. The full controlled suite covers written native combat/autonomy and lifecycle guards; not every native operation has a model call because those operations do not use the model.

The backend remains deployed at18f3ca1. **These newly found client fixes are wired/tested locally, not published.** Exact older unspecified Repository-arrow/officeWork/Items/checkout/warning reports remain unreproduced and are not falsely closed by generic successful workflows. No test/server continues in the background after report collection. Older partial/held notes below retain their historical meaning.

## Approved backend deployment and targeted live checks — 2026-12-03

Current production backend/main is `18f3ca120816c2a3f9f9548434f6b216439ccc47`, following `09112ce`. The owner explicitly authorized deployment through main after the automatic reviewer required branch/Pages-specific permission. Both leased, nonforced updates succeeded. Cloudflare Worker version `e547b97b-7ada-4402-8ca4-799ed8eecf92` and accompanying GitHub Pages rebuild succeeded. Only `services/ai/core.mjs`, `services/ai/deploy-worker.mjs`, and `services/ai/test.mjs` changed across both commits. Unpublished frontend, assets, version and Bible were excluded. Three sampled published client files match the prior release byte-for-byte. Earlier held-deployment notes below describe historical status.

The first two actual paid phone-UI requests produced one targeted referral pass and a remaining Spectra failure (invented incisions/cybernetic core), which the local client's guard rejected. Preserve that failure. A focused follow-up clarified that port placement uses the same selective spectral migration as wiring, with no separate surgical/manufacturing procedure or invented core. A third actual paid response explicitly denied cutting/stitching and explained spectral overlap/migration; the UI accepted the generated reply without fallback. These checks used isolated synthetic saves and the current unpublished local client talking to the actual production Worker. They are not a full published-client/new-game release.

Verification: 89 backend checks on both current and published client fixtures; all 86 original v11 behavior assertions pass, with only its already-obsolete version-label assertion failing identically. The eight inspected legacy provider requests and two information requests exactly match the final candidate. Eight inherited entrypoint functions (including generation/billing preparation entrypoints listed in the report) are unchanged. No new browser errors or owner saves used. This does not establish arbitrary-model correctness or broader live-AI acceptance.

Three fresh calls cost $0.00568198; cumulative 593 calls, $1.05850368 known plus $0.536365 historical uncertainty = $1.59486868 accounted under unchanged $2 ceiling. No new unsettled charge. Bounded call continuation and all prior uncertainty retained in the canonical ledger. Current evidence: `docs/verification/worker-approved-deployment.json`, `work/worker-approved-deployment/summary.json`. Earlier failed output, automatic rejections and prior evidence are preserved. No active test/server remains after collection. Broader live-model acceptance and unrelated local game bug/content changes remain open.

## v11 regression-preservation review — 2026-12-03

The candidate09112ce remains frozen and undeployed; main still899afae. Owner’s regression/trust question is not shared-main approval. Read-only review reran all87originalv11test cases with unchanged assertion bodies against v11source47b0852,the current published899afaebackend and candidate. Originalv11passes87/87; published/candidate both pass86behavior checks and both have the same sole strict version-label mismatch(v11expected;v12alreadycurrent). No new candidate failures. All8exported request/generation/billing/timeout functions and Worker authentication/DO/transport source remain identical to v11. The declared new differences are privacy instructions/disclosure data and information-only reply purpose.

All60legacy request projections retain earlier contents apart from the explicit privacy additions. Eight FREE live /inspect checks matched the actual deployed baseline messages exactly and retained the same tested contents in candidate. These are request inspections, not generated answers. Local rollback sandbox restored only the3backendfiles, matched all prior bytes, and passed87current-baseline backend checks; no production rollback was performed. No paid generation, main change or candidate edit in this review.

Evidence:`docs/verification/worker-v11-preservation.json`, `work/worker-v11-preservation/`. Covers original resolved-writer/action separation,pending/accepted/entered/blocked distinctions,nonverbal input,menu/access/speaker scope,recorded transformation targets and provider billing/retry guards. This does not guarantee arbitrary Cydonia responses or an error-free rollout. Fresh generated-reply acceptance after deployment remains unverified. Automatic approval review’s shared-main/Pages block remains active; do not retry without the specific additional approval.

## Worker deployment route corrected — 2026-12-03

No new Cloudflare credential is needed: the existing GitHub main branch is connected to the Worker Git build. Root`wrangler.toml`retains production variables/secrets and the same budget namespace. Earlier request for API-token setup was premature; the owner’s Worker-update approval remains recorded.

Prepared backend-only commit`09112ceebb1b961a69950fc0b150bd32c6e8df01`has exactly3changed files:`services/ai/core.mjs`,`services/ai/deploy-worker.mjs`,`services/ai/test.mjs`. Published-baseline compatibility passes88backend checks; isolated root-config Wrangler dry-run passes. All frontend/art/version/Bible bytes remain unchanged. The old main head remains`899afaeb5748076cf7b0cff9389d9b154baa2daa`.

Automatic approval review rejected updating main because the branch also triggers GitHub Pages, beyond the Worker-only approval. No workaround or alternate push was attempted. A specific prompt now asks approval for the shared main update and rebuilding the unchanged Pages site. Actual Worker deployment and post-deployment live verification are pending that answer. No new game changes were published.

## Continued live-AI repairs — 2026-12-03

The owner correctly challenged stopping at a partial test report while fixable issues remained. Work resumed under existing authorization. The client now rejects invented Technology Center hours/advance-contact/bookings, preserves the approved referral, permits actual descriptive procedure explanations, rejects scene actions, honors explicitly requested detail, and supplies Spectra’s canonical procedure as a read-only information result. Captured thermal-bonding/adhesive inventions are rejected in favor of spectral overlay/migration. Valid prose and compatible specialist JSON reach ordinary speech without exposing schema. The rebuilt backend frames information as information, not completed service.

Current verification: **3715 native checks across290 suites pass**, including88backend checks. **Five phone replay/positive-control cases pass**, zero browser errors, same gold/forms/inventory/service status. Two are exact retained actual-provider failures; three are synthetic positive controls. They are not five fresh live calls. Two actual new paid requests returned($0.00342846); both raw factual responses failed. The referral was rejected live; the new method failure was subsequently fixed and verified through exact-response replay. Campaign total33requests/$0.04307832; historical costs/uncertainty preserved;590total calls of590guard, no new unsettled requests.

Prepared bundle: `services/ai/deploy-worker.mjs`. The owner has explicitly authorized updating the existing AI Worker. Remaining live backend verification requires actual Cloudflare deployment credentials; no provider/deployment token, Wrangler OAuth config or connected deployment tool is present here. Game publication and owner-save writes remain untouched. No whole-game or raw-model correctness acceptance is claimed. Report:`docs/verification/live-ai-repair-followthrough.json`; actual evidence:`work/live-ai-repair-followthrough/`, receipts`live-repair-followthrough-full` and`live-repair-followthrough-browser`.

## Live AI campaign and corrective integration — 2026-12-02

Owner authorized paid tests with AI active against changes since published `899afae` (v1.0.141). **31 actual model requests returned, $0.03964986 new spend; no new unsettled requests.** Historical $1.00974338 spent and $0.536365 uncertain remain accounted separately; total requests588 of590, existing $2 ceiling preserved. Ephemeral game-access credential was excluded from reports and source.

Actual local client used the production Cydonia worker through TLS-verified proxy transport; responses were not mocked. Current final native regression: **3709 named checks across290 suites pass**. Seven distinct AI-enabled phone workflows pass: stand purchase/reload, stand Items deployment/display/empty compression, conversion/payment/return/reload, removal with declined restoration/reload, chip purchase/installation/reload, compact cat controls and activity acceptance, brief room and green resistance cue. These native AI-on workflows are distinct from paid model-answer coverage; most native actions need no model call. No browser errors were recorded.

Live findings repaired: missing chip facts (three total, no installed-form transfer/wearing, only owning co-located player removes), wrong stand sizes/activation statements, incomplete plural/multiple-rarity fee answers, automatic-restoration claims, unsupported surgical conversion wording, swallowed information questions, placeholder service context and inability to converse with the current busy specialist. Actual current read-only fallback preserves authored rules when generated information fails validation. Later live chip reply correctly states cap/removal/transfer rules. Natural conditional payment questions explain optional restoration without changing consent or gold.

**This is not full live acceptance.** Raw stand/price/warning replies still sometimes require authored fallback; one low-trust referral invented operating-hours/contact details and one explanatory method answer hit an overly broad action validator. Existing operational casino/staff-source dependencies remain; controlled QA adapters do not establish production acceptance. Unpublished local backend changes have native tests but were not deployed or live-tested as a new worker; provider/deployment credentials are unavailable here. The earlier private Layla history criticism was incorrect: her source explicitly establishes a new store-bought persona without a past.

Evidence and coverage gaps: `docs/verification/live-ai-post-publication.json`, `work/live-ai-post-publication/acceptance-report.json`, source inventory275files, original raw/provider inspections, settled ledger and failed attempts preserved. Source-stable native receipt `live-post-publish-final-native`; actual live browser receipt `live-post-publish-final-browser`. No owner save use, commit or publication. Frozen Bible hashes are unchanged.

## Added room-display and resistance-cue fixes — 2026-12-02

Owner-added repair items: brief current-room text and a clearly green resistance drawer when a native resistance action is available. The shared display helper now shortens default room panels while preserving full authored data and existing Examine actions. The existing readiness selector has a brighter green border/header that remains visible when collapsed; eligibility and action mechanics are unchanged. Verified locally: **279 native checks across 16 suites, 17 room/readiness browser checks and 13 cat-control browser regressions**, zero browser errors; source-stable receipt `brief-room-green-resistance-final`, `work/room-display/summary.json`. Phone and desktop collapsed-ready screenshots were visually reviewed. No publication or owner-save use. The dedicated test server was stopped.

## Runtime bug fixes — locally verified 2026-12-02

Character-creation Save Retry now retains the confirmation continuation through repeated failed writes and enters the Hub once after success. Retrying an ordinary draft edit stays in creation. Other slots remain unchanged. Current evidence: `runtime-save-retry-final`, `work/runtime-bug-fixes/save-retry-summary.json`; actual retry browser cases, existing full creation browser regression and save-quota suite pass.

Priya cat controls now use one action selector at the top of the apartment panel; body/stay details are collapsed and current contact accept/end choices remain directly available. Speechless bodies cannot originate spoken activity suggestions, and bodies without hands do not see the manual television shortcut. Existing available NPC invitations support menu and contextual free-text acceptance/refusal, visible nods, continuation, pause/resume and stop. The same shared controller preserves progress through reload. Current integration evidence: `runtime-text-navigation-final`, `work/runtime-bug-fixes/navigation-summary.json`. The latest cat integration passes **161 native checks and 39 cat/language browser workflows**, no browser errors. Selector actions remain discoverable through the shared text matcher; contextual cat contact commands resolve before generic contact parsing. Existing cat behavior, collar recognition, schedules, sleeping, home permissions and generic language checks remain passing.

Repository image/header corrections are separately verified: sixteen actual 1100×733 exports, day/night location headers and full-image viewing; evidence `repository-artwork-header-standard-final` and `work/repository-artwork-fix/summary.json`.

Reproduced text navigation failures are repaired: “I walk into the kitchen” now resolves through the travel vocabulary, and “Please go to the kitchen” starts the same one-minute route as the menu. Capability questions retain previews, negation/private speech remains inert and staff-only storage stays restricted. The current integration also passes 29 native navigation checks, six text-action checks, seven real room-navigation workflows, seven general text-action workflows and five shopping workflows. The read-only context audit passes. Reusable regressions: `scripts/browser-priya-cat-controls.cjs` and `scripts/browser-save-retry.cjs` use disposable saves and actual controllers. Repository headers were rechecked after the runtime changes: all 35 checks pass.

Remaining unspecified Repository-arrow, office Work, Items and checkout/warning reports remain open. The original itemized message is omitted from the available transcript; an asynchronous request for its text is pending. Passing selected general workflows does not reproduce or close those missing specific cases. This is not an all-bugs-fixed claim. No owner saves, paid narrative calls, commit or publication.

## Room F — all approved decor and furniture interactions wired and verified2026-12-02

The owner explicitly confirmed that all appearance/furniture proposals are approved. Earlier statements that those proposals remained unapproved are superseded. All listed decor is in the actual shared room description. Examination,current-appearance mirror,actual owner-specific live service terminal,two customer seats and stand/departure handling are wired through native/menu/natural-language controls. Saved posture survives reload and accepted humanoid restoration;leaving F releases the seat. A single examination selector/button and contextual sit/stand button preserve the compact service panel.

Current verification:**763 checks across41 suites and25 phone workflows**,zero browser errors,current source stable;receipt `repository-room-f-approved-furnishings-final`,work/room-f-approved-furnishings/summary.json. Existing consultation/payment/optional-restoration,wall-art/friend provenance,Room E storage/gates and corridor regressions pass. Frozen release Bible hashes are unchanged. This completes the approved local Room F room/service/furnishing increment;no commit or publication. New cursed-item providers remain separate future content,not unfinished approved furniture work. Next established room:Room G,Spectra’s conversion suite.

## Room F consultation and optional restoration — current local increment2026-12-02

The approved flow is wired through actual Reception assessment,Anya’s physical C–D–E–F escort,control assessment,existing Erin persuasion,original-player response,direct-contact paid timing and a separate optional appearance choice. Same heels,earned mastery/progress/resources and receipts are preserved. No numeric influence reset is introduced:an inactive detached anchor cannot control the player while the retained appearance remains. Restoration is always offered and only accepted restoration reverses it.

One compact current-step service panel and contextual natural-language input share the native controller. AI-off dialogue varies by actual stage/knowledge;original appearance is known only after observed restoration. Actual unworn Erin heels and held unbound Priya flats support free item inquiry;the paid removal outcome remains Erin-specific. No universal cure,new gothic item,multiplayer server or publication is claimed.

Authoritative implementation/limits:FORM-REPOSITORY-ROOM-F-IMPLEMENTATION.md. Current machine verification and phone results:work/repository-room-f-runtime/summary.json and browser.json. Final completion requires a successful current workflow receipt;candidate results are not reused for changed source.

## Room E approved gate and storage systems — locally verified2026-12-02

The owner supplied the final gate contract. **Epic: one rune-only gate** for Lee,Aniya,Anya. **Legendary gate1: the same rune-only check. Legendary gate2: one live drop of blood from an obsidian pinprick panel plus the same operator’s optic scan.** The pinprick heals; no new damage, resource refill or blood inventory item is granted. **Spectra has an explicit trusted bypass for both Legendary gates.** No biometric scan is required at the first gates. Current native controller/UI/text and saved visit records enforce gate order, original worn ownership, same-operator samples and invalidation of earlier candidate unlocks.

All five form rarities digitize into progressively compressed cubes/miniature data discs at the appropriate D/E storage area and re-expand as the same original form on staff retrieval. Ownership,mastery,XP,resources and identities remain;legacy classified saves migrate without another charge/receipt. Missing rarity stays classification-pending. Ordinary Register C handovers and compulsory field overflow retain their actual rules.

Room E is a cool basic-concrete sublevel with a **consultation corridor** linking D to F(Anya’s removal suite) and G(Spectra’s conversion suite). It has no elevator landing. Rune/biometric vault checks do not restrict this ordinary corridor;actual specialist escort and lockdown controls remain.

Verification: **590checks across34suites and30phone workflows**,zero browser errors,source stable;receipt `repository-room-e-final-policy-second`,work/repository-room-e/summary.json. These are current final-policy results;earlier candidate runs do not define the final gate scheme. No paid call,owner-save use,commit or publication. This completes the approved local storage/gate systems increment,not a new Anya acquisition/form,multiplayer server or final illustrated room artwork. Next established review:Room F.

## Room D staff monitoring and lockdown — approved and implemented locally2026-12-02

The owner approved the Room D proposal and controlled lockdown exits. `repository-security.js` now supplies normal green/stable/cool server status, multi-screen algorithmic synchronization displays, aggregate storage counts and exact classification filters/sorts for rarity/archetype/gender/species/size, exterior recorded entry/exit cameras and explicit facility lockdown/release. Counts use actual stored records, exclude private ownership/character dossiers and do not invent multiplayer stock. Actual recorded denied attempts remain visible.

Lockdown blocks new customer arrivals and unsupervised departure. Actual specialist escorts retain logged overrides through secured doors; available staff can supervise a one-use body-bound Lobby A exit. Release restores ordinary private-access guards. Existing service custody/payment/progress, Cstaff storage and compulsory field overflow remain intact. Anya physically walks C–D for quiet server rounds and returns, yielding to customers/reservations; Aniya reconciles actual totals and transfer receipts; Lee reuses actual access/footage review with exterior-event and lockdown context.

Staff-only native/menu/text controls enforce actual authority. Existing NPC operators work natively. No playable Anya form/acquisition route was created: genuine staff-form use requires an authored source-identity adapter, and positive player-staff phone cases use a clearly labeled test-only adapter. A name, disguise, friendship score or copied save permission grants no authority. This is a completed local systems increment, not completion of Room D art or the whole Repository.

Verification: **560 checks across31 suites and14 phone workflows**, zero browser errors; `work/repository-room-d/summary.json`, receipt `repository-room-d-final`. No paid model call, owner-save use, commit or publication. Next location sequence remains Room E High-Security Storage; broader stock, consignment, housing and parked form gaps stay open.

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

## Shared shorter removal/conversion times —2026-12-02owneraddendum

Both services now use Common5/Uncommon10/Rare15/Epic20/Legendary25active game minutes.All older timing checkpoints below are historical for this subject.Shared quotes/Reception/native/provider/help and actual service clocks use the new values.Saved pending/active jobs shorten with paid credit retained,no secondcharge;actual receipt/completed history preserved.No changes to fees,mastery,outcomes,XPrefund,weight,escorts,recovery or multiplayer implementation.Local evidence:work/repository-short-service-times/.No publication.

## Native paid Spectra conversion — current local implementation2026-12-02

Owner resumed the unfinished paid service.Kibbles and actually authored supported form records now use native Reception assessment/handover,physical Spectra G-E-D-Ctravel,actual C-D-E-Gescort,SuiteGsinglepayment,approved rarity active clock,pause/recovery/resume,atomicconstruction/5percentweight/reset/revoke/exactXPrefund and actual collection.Full initial mastery is binding at assessment/start/completion.No core,no extra powers/factionmembership,resource refill,new stock or publication.Form custody prevents simultaneouswear/transfer/upgrade;Kibbles/currentappearance retain convertedweight.The phone lifecycle checks and native service cases are being finalized under work/repository-paid-conversion/.The current fee/service contract is FORM-REPOSITORY-SERVICE-PRICING-PROPOSAL.md.Earlier information-only checkpoints are historical for this implemented scope;unsupported item providers/legacy evidence and whole location remain open.

## Binding conversion full mastery requirement —2026-12-01

Owner explicitly requires fully completed initial mastery before conversion in either direction.No pre-mastery exception.Native requireMastery/outcome and target-specific fee estimates now reject unmastered/partial forms;Reception/native/provider policy states the same rule.Generic prices remain readonly.A paid conversion job/payment/outcome/refund is still unfinished.Current scoped verification:work/repository-conversion-mastery/.No publication.

## Approved conversion5percentweight/result planner —2026-12-01

Owner “Yes” approves cyberneticweight105%of biologicalbaseline,reversebaseline restoration,no stacking.Same species/shape/nonweightdimensions/baseattributes/resourcecaps preserved.Native readonly weight/result planner now combines actual ownedform mass/construction with exact recorded XPrefund estimate;shared Reception/staff/provider information uses the approved rules.Actual paid conversion/custody/job/reset/refund completion remains unfinished.Current scoped evidence:work/repository-conversion-weight-runtime/.Local only,no publication or owner-save testing.

## Conversion progression/refund — latest owner correction2026-12-01

Owner approved preserving identity/owner/rarity/basic mastery and unspentXP,resetting post-mastery upgrades/bonuses/abilities,and REFUNDING actual spentXP.No-refund proposal rejected.Core prerequisite proposal withdrawn.Native tier spending receipts,readonly exact refund estimates and Reception/staff policy are connected;actual conversion completion/reset/refund execution remains unfinished.Current scoped evidence:work/repository-conversion-refund/.Local only,no publication.

## Spectra conversion timing — approved local information integration,2026-12-01

Common30,Uncommon60,Rare120,Epic240,Legendary480active game minutes,in either biological/cybernetic direction;paused time does not count.These approved times now feed the existing shared estimates,Reception table,normal Location/NPC timing answers and authoritative AI facts.No conversion booking,payment,custody transfer,mastery change or procedure is implemented by the timing information.Existing paid Erin removal is unchanged.Local verification:work/repository-conversion-timing/.No publication.

## Paid Erin-heel removal — current local integration,2026-12-01

Owner approved Anya’s paid removal restoring the original body without awarding mastery,subject to other bindings/exclusive-handler restrictions.The native provider now uses Reception assessment/quote,unpaid actual C-D-E-Fescort,payment immediately before15-minute treatment,same canonical clock,outcome and escorted return.The1,000gold base uses one eligible existing discount.Native till/owner receipts,reload/replay,paused progress,resume/no-second-charge,resource/history/mastery preservation and secured access remain authoritative.

Actual menu and typed phone paths reach the original-body outcome.No other item/provider,conversion procedure,new refund policy,staff wage or publication is implied.Current verification:work/repository-erin-removal/.Earlier fee-information-only checkpoints below are historical;the Erin provider supersedes their blanket unavailable statements.

## Approved Repository service base fees — local pricing/info integration,2026-12-01

Owner rejected the initial cheap proposal and approved removal1,000/2,000/4,000/8,000/16,000and conversion2,000/4,000/8,000/16,000/32,000gold(Common→Legendary).The shared pricing source,read-only highest-single-discount estimates,collapsed Reception C fee table,equivalent Location text and native/AI-authoritative staff fee answers are connected. Storage stays free;payment timing remains immediately before the actual service. Base fee information itself does not book or charge;the later approved Erin-heel provider is now connected.

The first combined verification passed206named checks/11suites/7actualphone workflows,zero page errors.Evidence:work/repository-service-fees/summary.json;workflow receipts under work/assistant-workflow/.Earlier silent NPC fee routing was reproduced and corrected.No paid AI call,owner save,publication or frozen-Bible edit.Actual procedure eligibility,outcome,duration,interruption/custody/payment remain separate unfinished contracts.

## Autonomous-routines chip — local approved core complete,2026-12-01

Native chip purchase/install/remove and three-total-purchase quota,Kibbles follow/wait/own combat turn and both defeat outcomes,and independent Erin routines/real attendance/17:00exact25%share/relationship-preserving visits are connected and locally verified.Owner approved exact fractional carry and full existing3Capartment access.Hard equip prohibition supersedes earlier risky re-entry design.

Locally verified:727named checks across38suites and13phone workflows passed;zero browser errors.Source-stable receipt:chip-full-runtime-final-r2.Evidence:work/autonomous-chip-runtime/summary.json and work/assistant-workflow/chip-full-runtime-final-r2.log.Frozen Bible hashes unchanged.No publication or paid-provider trial.

Scope excludes additional form profiles,home stands,broader provisioning/starting clothing and whole Repository completion.D25/D26/D60/D62and parked work retain their actual remaining requirements.Next:continue the Repository stock and corresponding room/service review;do not resume parked advanced casino/Aiko/Layla/Markus work.

## Collaboration workflow controller — implemented and locally verified2026-11-26

Development-tooling scope only. The executable workflow controller is connected to AGENTS and the normal development verifier,with63corrective routes,59context-triggered deferred entries and75passing stateful/actual-CLI tests. It checks source grounding,actual approval scope,task sequence,progress notices,current evidence,completion and next actions;whole-location claims cannot ignore open triggered work. Coherence review raises real comparisons without inventing salaries or changing approved rates. Latest D55–D60and CrystalD54are tracked;existing Layla/Markus deferrals remain.

Evidence:verification/assistant-workflow/summary.json. Guide:ASSISTANT-WORKFLOW-CONTROLLER.md. Local ledger and failed/passing evidence:work/assistant-workflow/state.json. The tooling completion/next gates pass;no command remains running. No game publication or closure of the underlying complaints follows. This is instruction-backed CLI integration,not automatic host interception or a semantic guarantee. The existing next deliverable is Mika's full NPC draft;owner priority remains locations,basic services and essential attached NPCs.

## Current Aiko live-route integration — local, not published

Native unique offering,actual physical return,three approved intake supervisors,17guards/Elena,actual intake/20,000debt start,finite ordinary uniform/Room15B,unpaid24hour course,actual supervisor shift assignments and all three paid-release branches are connected. The20%service-decision module is implemented. Reached Appearance/prior-body comparisons remain intact. Detailed current scope,tests and remaining dependencies:AIKO-LIVE-ROUTE-IMPLEMENTATION.md and verification/aiko-live-route-summary.json.

**Retail sale is still closed.** The proposed operating economy awaits approval;actual bar/cashier/kitchen/customer/food task producers and full earned-repayment lifecycle are unfinished. The reviewed first18:00assignment link is now implemented;late/missed-shift policy remains unresolved. Endpoint tests use isolated paid accounts;no whole-route claim. Ordinary pay/promotions remain unapproved and explicitly gated. Exterior appointments for restored18–20-year-olds await review. Frozen Bible copies are unchanged;no deployment.

## Latest shared Reception C checkout — approved and locally verified

Shared form/cursed-item/register-goods checkout now uses actual stock, complete Anya analysis, category pricing, item-specific custody terms, explicit review/pay and atomic delivery receipts. Buttons and asserted typed actions share the controller.69focused checks across8suites and7phone-width browser checks pass. The browser test was corrected to click Accessible Rooms and the native item Back control instead of assuming a location drawer; it does not force hidden controls visible. Existing form prices and Aiko generic-equipment restrictions pass. No actual cursed merchandise/Aiko stock, activation or publication is created. Evidence:verification/repository-shared-checkout-summary.json.

Next approved step:first-wear transformation. Owner approves the presented stage handling and six-game-minute minimum with the explicit condition that transformation must finish by casino arrival. Approach time must include any minimum-duration remainder; arrival cannot precede completion. Intake/training/staff and authored custody source remain distinct dependencies. That historical pending status is superseded:the20%service-decision module is locally wired and tested;production customer sources remain absent.

## Current casino integration pass — local, unpublished

Owner directs the six-level Silver Shackle build. The historical no-staff restriction is superseded only for the specifically approved3supervisors,17guards andElena;other staffing requires concrete review. Facility/navigation,100slots/ten banks,five saved games,finite chips/house ledger,stock-backed dining,membership/Silver private suite access,optional entertainment booking,shift/payroll/performance/promotion adapters,actual drink-order delivery/tips/deadlines/supervisor exceptions and public-event surveillance are connected. Controls use a compact panel with separate scrolling; the browser verification checks actual live-feed visibility above the composer.

Exact new economics and ordinary career terms are proposed in SILVER-SHACKLE-CASINO-BUILD.md and remain disabled in production. Actual staff/customer authoring remains owner-led. Initial Aiko custody/transformation/intake/retraining/removal D52,commissary/makeup/personal-item and property sources remain explicit dependencies;D53is no longer wholly unbuilt. Existing NPC fields/state and frozen v1.0.141Bible are preserved. No publication or paid model calls.

## Latest Room C pricing/disclosure scope — connected locally

Forms use full fixed rarity prices with no courtesy discount or arcade voucher. Native review/pay, quote categories, UI buttons and staff descriptions are updated; stale discounted quotes fail and vouchers remain unspent. Cursed-item/register-goods purchases retain existing actual-attendant discounts and additive eligible vouchers. Service rules remain separate. Anya’s completed item/revision-matched disclosure is required for cursed quotes, inspection shares the same record and changed analysis invalidates prior quotes. This is not an active curse analyzer or complete merchandise/consignment checkout; live cursed stock is still unbuilt. No new stock/publication or paid calls. Next actual merchandise work is the first authored cursed-item definition and its real item controller. Verification:147focused checks across10suites,6phone-width browser checks and12module syntax checks pass. Evidence:verification/repository-discount-scope-summary.json.

## Room C approved commerce pricing — shared rarity ladder

Owner approves50% direct-sale/trade value and10% successful-listing commission, with free listing/unsold withdrawal and unchanged agreed seller proceeds under shop-funded buyer discounts. Cursed merchandise now uses the SAME retail base ladder as Room B forms:Common3500/Uncommon7000/Rare14000/Epic28000/Legendary56000gold. No Very Rare tier. These exact prices supersede both the individual cursed-item price proposal and the incorrect spoken50-based table. Shared base/quote and commerce calculation helpers are connected/tested; actual cursed stock/consignment/trade/custody/payment remain unfinished, no sale is simulated. Removal/conversion prices remain separate. No publication.

## Room C current review — cursed-item commerce terms

Owner confirms drawing includes cursed-object buying/selling/trading and accepts the plain listing label. Proposed secured Room C item cases, actual appraisal/custody and50% direct-sale/trade valuation with10% consignment commission are recorded in FORM-REPOSITORY-COMPLETION-PLAN.md. This historical proposal is superseded by the owner-approved terms above; no stock, buyer or payout is activated. Staff discount/voucher handling must preserve agreed seller proceeds and actual till funding. Next after reviewed terms is actual merchandise authoring. Layla remains parked.

## Current facility review — Room C Reception

Owner confirms leaving Layla for later and moving to Room C. Physical counter/customer flow and six-category service-board draft are in FORM-REPOSITORY-COMPLETION-PLAN.md, pending review. Existing A↔C public access, locked C↔D, manager coverage, free storage and standard checkout are retained. No new stock, service prices or specialist appointments activated.

## Active work — Layla parked; Repository facility resumes

Owner explicitly parks Layla. Preserve implemented components and tests; no complete playable sale form or live stock is claimed. Remaining lifecycle/training/resistance/delegation/relationships/needs/combat/gear/employment/adventure/expressive-coverage/tier/visual/acceptance/canon work isD29–D45; housing/debt remainD27/D28. Complete Repository facility merchandise, service contracts, layout/descriptions and integrated checks next (D25/D26/D23). Then Going Out of Business/phoneD46; owner paper designs and remaining Applewood/Technology Center building workD47–D51. No new publication.

## Layla housing-debt correction — approved direction, still deferred

Owner requires offline restyling to incur debt when Layla overspends/borrows; insufficient gold must not cancel an otherwise valid furnishing purchase. The itemized shortfall persists once per real logout/return transaction. While owing, play is restricted to reaching/doing approved performance/dancing work, necessary needs/care and repayment; incoming gold services debt first. Normal jobs, other forms and optional adventures stay unavailable. Actual residence, staged prices, wages, debt/repayment ledger and session receipts are unbuilt, so no spending/debt lock is activated. Revisit D27/D28 with a real earning route. This supersedes the prior insufficient-funds wait proposal.

## Layla permanent restrictions and housing/gear drafts — latest owner direction

Player choice remains, permanently filtered through Layla; do not portray total loss of control. Approved permanent restrictions are locally connected through layla-permanent.js: form lock reinforced from the saved permanent result, no ordinary work or leisure reading, performer/dancer work policy at the three named venues, ego composure and daily care/effective Presence rules. Existing enchanted gear/shopping stays available. Actual future venue jobs/adventure authorization remain unbuilt; production purse/supplies/spare outfits are draft only and not granted. Owner explicitly defers the entire player-residence system:D27; offline logout/login gold-spending restyling:D28. Staged changes/prices are proposals only; no offline purchase or invented tenancy occurs. Full drafts in FORM-REPOSITORY-OPENING-FORMS.md. Nothing newly published. Native restrictions verification:126focused checks across10suites and8phone-width browser checks pass. Evidence:verification/layla-permanent-summary.json.

## Layla approved55-point capability profile — locally registered

Owner approvesEndurance4,Fitness4,Intuition6,Reflexes5,Willpower4,Reasoning6,Stability3,Presence8,Insight7,Influence8. Uncommon55points; Arousal primary/Mental second/Physical third. Shared formulas giveHealth220/Stamina220/Resolve220/Arousal220 before modifiers. layla-capabilities.js registers this with scaled Arousal and applies it only to an owned fully worn active Layla record through form-living.current; saved damage/spent resources and original-player stats are preserved. No sale stock or independent NPC is created. Persona v5 reconciles the now-connected silence route. New permanent-ending side effects are drafted in FORM-REPOSITORY-OPENING-FORMS.md and not implemented pending review. Verification:163focused checks across8suites and6phone-width browser checks pass. Evidence:verification/layla-capabilities-summary.json. No publication or paid calls.

## Layla72-hour silence mastery — approved and connected locally

The actual world clock now counts4320eligible worn minutes, pauses on removal, and grants genuine mastery exactly once with progress100/influence0. Actual private replies reset before conversation time advances; accepted training and voluntary control reset through the shared engagement hook. Ignoring unsolicited dialogue, ordinary world activity and resistance do not reset. Normal needs/binding remain authoritative; combat-player Resolve prevents credit when a stored form pool is stale. Saved credit/reset receipts avoid duplicate ticks/replays; private source input and earned possessions/resources remain intact. At mastery, temporary speech/name effects stop; permanent Layla dominance cannot be cleared by this route. Ordinary lesson/handoff adapters remain separately unfinished, with an explicit shared hook ready for their authored entry paths. No stock/publication/owner-save use/paid calls. Verification:185focused checks across9suites and12phone-width browser checks pass. Evidence:verification/layla-quiet-summary.json. The later approved55-point capability profile supersedes this checkpoint; the current review is permanent-ending side effects in FORM-REPOSITORY-OPENING-FORMS.md.

## Layla approved final session and deceptive meter explanations — latest local increment

Final100/100 sequence is now wired through native controller, drawer buttons and explicit typed actions: saved free original-Intuition versus actual-Influence awareness, five normal clock minutes, then keep-control or let-Layla-lead. Missed awareness cannot seal the outcome alone. Explicit final lead saves permanent dominance/native binding; decline leaves meters and possessions unchanged. The result survives reload; old-peak retries reuse awareness and respect the30-minute start interval. Newly worn Layla initializes at0/0 without resetting saved progress. Private persona v4 and native fallback deliberately misrepresent influence as the player’s influence over her, and imply progress is mastery over her, concealing her real molding/dominance goal. Actual game meter values/outcomes remain accurate. Authored final conditioning praises effort, confidence and deserved rest. This supersedes earlier final-writer-pending headers below. This checkpoint preceded the now-connected silence timer. Ordinary training, actual production attributes/stock/lifecycle and autonomous action choices remain incomplete. No publication, paid calls or owner saves. Verification:214focused checks across11suites,6native final phone-width checks and5persona browser checks pass. Evidence:verification/layla-final-summary.json.

## Layla approved expression stages and permanent-result handling — local increment

Owner approves20/40/60/80% stages and permanent speech/action filtering after a resolved final Layla-dominant ending. Updated v3 private coaching uses positive affirmation/reassurance, teaching and deserved-rest framing. Shared layla-expression.js is connected to player-feed presentation, actual scene speech, NPC action input, provider messages and saved NPC memory, preserving source input/refusal/meaning. Permanent action style reaches recorded action presentation and narration; it cannot fabricate executed actions. A permanent player-scope result persists across reload/body/meter changes, requiring an actual resolved final receipt;100% alone and ordinary zero-Resolve binding never manufacture that ending. This historical checkpoint preceded the now-connected native final writer. Ordinary sessions, silence timer and autonomous action-selection rules remain unfinished. Current final-gate proposal is in FORM-REPOSITORY-OPENING-FORMS.md; no stock/publication or owner-save use. Verification:167focused checks across7suites,5phone-width expression checks and5existing persona/core browser checks pass. Evidence:verification/layla-expression-summary.json.

## Layla latest correction — influence-driven spoken identity and concise voice

Equipped identity is already Layla Hamza. The owner wants influence thresholds to restrict spoken use of the original name and progressively translate speech/mannerisms into short, simple, direct, authoritative delivery. This supersedes separate name/speech acceptance gates below; historical receipts remain readable. Keep intended meaning, refusals, targets and actual decisions intact. Layla praises improvement and reinforces enjoyment of being her. Her private persona/voice was updated as layla-persona-v2; the newer approved-stage implementation below uses v3 and supersedes this voice checkpoint. Shared speech-stage projection is now connected; final gate review remains in FORM-REPOSITORY-OPENING-FORMS.md. Focused verification:8persona and15immersion/awareness/cost checks pass; syntax and whitespace pass. Evidence:verification/layla-concise-voice-summary.json. Existing awareness checks remain free and neutral; proposed stage bonuses are not implemented. No publication.

## Layla correction — persuasion and Intuition awareness

Owner clarifies that Layla persuades the player to let her become the dominant personality. Use original-player Intuition versus her Influence to notice manipulation. Awareness success/failure is separate from accepted lessons, active control resistance and identity commitments; a failed awareness roll does not itself transfer control or grant training progress. Normal Willpower-based control resistance is preserved. The awareness core is implemented and saves one opposed-d20 result per opportunity; no automatic resource/time/meter/identity/commitment change follows. The new-code path no longer accepts unnoticed hypnosis as a completed exercise; old saved receipts remain replay-readable. The final commitment/binding presentation and the still-proposed session/silence-clock/speech-filter settings remain unfinished. No live session, stock or publication is claimed.

Verification:21focused checks (14immersion/awareness +7persona) pass, including original rather than borrowed Intuition, missed-cue neutrality, no automatic agreement, preserved source identity, actual-stat validation and replay without rerolls. No owner save or paid call. Evidence: verification/layla-intuition-awareness-summary.json. The free awareness check is now owner-approved; actual control resistance retains the existing cost. Next review is five-minute immersion sessions with a30-minute start-to-start cooldown. Other route configuration remains pending.

## Layla immersion training — approved core; final values pending

Owner approves the two-meter reversal and wants the pitch framed as immersion training: femininity/power, improvement, success and opportunities to make money. She may offer to handle actual situations/negotiations as demonstrations, without claims of already completed deals. Owner approves name/speech effects and a hidden three-day ignore direction; the latest correction makes those effects influence-driven, superseding separate acceptance gates; name remains Layla Hamza. Existing player identity/save/raw input stays preserved; public self-identification/speech enforcement needs the reviewed adapter, not merely a changed label.

Approved outcome core is implemented in layla-immersion.js with active-body/ownership/control guards and saved one-time receipts: actually followed training+10progress/+10influence; active resistance+10progress/−10influence; missed awareness is neutral; legacy separate name/speech receipts, now superseded as future enforcement gates. It does not charge, advance time, grant income, prematurely bind or claim an actual session occurred. Persona pitches are connected. Live sessions,72-hour timer reset/pause/mastery, final induction and speech projection await the concrete values/scope review in FORM-REPOSITORY-OPENING-FORMS.md. No stock or publication. Verification:82focused checks across3suites and five browser checks with synthetic active-body/resolved-session fixtures; see verification/layla-immersion-summary.json. No owner saves, paid calls or Worker changes.

## Layla mind — approved and locally implemented; hypnosis route proposed

Owner revises Layla to a conscious private seductress: self-possessed/observant/teasing, dark humor, vain/narcissistic, impatient when overlooked, self-serving, manipulative/cunning/deceitful, resenting dependence on the player. Registered in layla-persona.js/form-living.js and selected by the private-form target; complete authored voice and persona-versioned memory reach the existing backend projection. No independent NPC, inherited biography, new home/job, stock or numerical relationship policy is created. Prior kinder/clear-bargains draft is superseded.

Verification:205focused checks across10suites and four actual-browser checks pass, using a synthetic owned/active body. Dialogue alone leaves progress/influence/resources/binding unchanged. True mastery threshold and zero-Resolve binding remain intact. Full2931-check evidence below belongs to the preceding shared-origin increment; it is not a fresh broad run for this persona change. No owner saves, paid calls, Worker changes or new publication. Evidence: verification/layla-persona-summary.json. Current route implementation/value review is recorded above and in FORM-REPOSITORY-OPENING-FORMS.md. The route core is now approved and partially implemented as recorded above; live costs/timing/identity enforcement remain pending.

## Current form-design standard — approved, implemented and locally verified

Owner approves the dedicated eight-section form-design workflow. World-established cursed-item/given/quest/combat forms retain only their authored world history. Store-bought forms begin without inherited biography, calendar, residence, employer/clients, acquaintances or venue welcome; actual earned play history stays recorded. Separate store/world starters, origin validation, contextual no-calendar behavior, null-schedule clothing handling, retail stamping and existing private AI projection are implemented. Kibbles/Erin/native cat behavior stays intact. This is a shared foundation, not a finished Layla personality or playable transformation.

Verification:2,931automated checks/223suites, including17new origin cases, and nine390x844browser checks pass for real quote/payment, clock/body-input, storage, reload, image resolution and backend projection using synthetic fixtures. No owner save, paid dialogue call, Worker change or new publication. Earlier release test reports and frozen Bible bytes are preserved. Evidence: verification/form-origin-workflow-summary.json. Layla's appearance/outfit/V3 stand image are approved and in the shared catalogue; actual stock remains empty. The approved mind increment and next mechanical proposal are recorded above.

## Post-v1.0.141 local work — Layla Hamza appearance review

Owner now approves Layla's age28, height5ft6, curvy build with toned legs, warm medium-brown skin, dark brown eyes, defined cheekbones and long black hair; adds straight-cut forehead bangs and kohl-lined eyes. The accepted appearance slice is connected through layla-appearance.js, the shared24-field catalogue and actual hub script load. Remaining measurements/details stay unspecified; no stock, NPC actor, ownership, transformation, permissions or mastery route is created. This is an incremental appearance implementation, not a completed playable form. Feet are now approved and locally connected: US women’s size7, medium width, high arches, smooth soles, five toes per foot and pastel cream toenail polish. Legs are now approved and connected: proportionate, toned thighs, gently defined calves and smooth shaved skin; inseam remains unspecified. Hips are now approved and connected: wide, rounded and fuller relative to her waist; circumference remains unspecified. Buttocks are now approved and connected: full, rounded, lightly toned and proportionate to her wide hips, with smooth warm medium-brown skin. Waist and abdomen are now approved and connected: narrow waist, flat abdomen, subtle definition and smooth warm medium-brown skin; exact circumference remains unspecified. Back and shoulders are now approved and connected, including the crescent moon tattoo on her RIGHT shoulder and rising sun tattoo on her LEFT shoulder. Chest is now approved and connected: D cup, rounded shape, proportionate to her hips and frame; exact circumferences remain unspecified. Arms are now approved and connected: proportionate human arms, lightly toned upper arms/forearms and smooth shaved skin; exact length remains unspecified. Hands are now approved and connected: two small human hands with narrow palms and smooth warm medium-brown skin. Fingers and fingernails are now approved and connected: five long, slender fingers per hand with medium-length almond-shaped human nails in pastel cream polish. Neck and voice are now approved and connected: slender neck, warm clear medium-low voice with a lightly husky quality. Face is now approved and connected, with heavy-lidded kohl-lined eyes, naturally stern/aloof resting expression, and very full lips with a pronounced Cupid’s bow. Eye appearance is now approved and connected: medium-sized, almond-shaped, heavy-lidded, dark brown irises with faint hypnotic-looking spirals, white sclera and round pupils; kohl retained. This adds appearance only, not an unauthored hypnosis ability. Ears and hair are now approved and connected: small rounded ears close to the head, long straight black hair with blunt forehead bangs, smooth and well-kept. Skin is now approved and connected: smooth/soft, warm medium-brown, hairless torso, shaved arms/legs and both shoulder tattoos retained. Gender remains Female with standard human female anatomy in the existing private appearance field. Scent and physiology are now approved and connected: mild natural EXOTIC INCENSE scent, average perspiration and ordinary human skin warmth. Weight145lb is now approved and connected. Height remains5ft6. Torso measurements are now approved and connected: under-chest32.5/chest36/waist29/hips40.5in. Final lengths and Medium hair density are now approved and connected: shoulder15/arm22/inseam30.5in. The requested full-body reference image is generated as assets/character-art-review/layla-v1.png, with Egyptian-inspired silky/sheer fantasy attire; shown to the owner. Appearance and the teal/ivory/gold outfit are approved; latest reference is layla-v3.png, correcting barefoot stance and placing her on the requested physical cylindrical stand. V3 pose/stand revision is now owner-approved. Future Room B layout images must reuse the reviewed stand design. The broader form template remains incomplete. Height is already settled at5ft6. The current section-by-section record is FORM-REPOSITORY-OPENING-FORMS.md.

Verification: 18 focused appearance checks and three actual-browser integration assertions pass; module syntax and whitespace pass. Evidence: verification/layla-appearance-initial-browser.json. No owner save, paid call or new publication. The v1.0.141 release and frozen Bible below remain unchanged.

## v1.0.141 — published and publicly verified

Published on 2026-11-25 after the owner received the comprehensive scope. [Play](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.141). Runtime commit `3594ff90408c1793faa53a964e81d790cdb797a8` includes the original release `5762e7e` and the final learned-identity correction. Both production branches were updated without force. GitHub Pages run45614998484 and the existing Cloudflare Worker deployment succeeded; live request assembly is `request-handoff-v12-repository`. No model, secret, allowance or budget namespace change.

Published scope: Repository rooms/access, four staff and scoped social dialogue, lobby activities, three arcade cabinets, eleven display controls, standard Reception checkout foundation, universal prices/resource calculations/mastery tiers/resistance drawer, thirty-day VR calendar, approved portraits and reconciled records. Full itemized scope and exclusions: releases/v1.0.141-synopsis.md. Preserves the newer v1.0.140 save/travel/dialogue/current-appearance/cat fixes.

Verification: 2,913 named automated checks across222suites; 19 baseline public browser suites/136checks; nine new-feature public suites/85checks; four free live backend request-projection inspections; all302public files match the release manifest, including canonical and frozen Bible. The final privacy correction also passes the focused ten-case staff browser and all four published request projections. Browser dialogue uses controlled responses; request inspection is not generated dialogue or whole-character/open-ended model acceptance. No owner saves or new paid calls. Initial test/schema failures and the real nested-role name bug are retained in evidence with their final passing results.

Markus gameplay, forest/prey/packs, further Preeti/Pri development, opening stock and specialist/unbuilt mechanics remain deferred or unfinished. Markus modules are preserved but not loaded. The actual catalogue is empty: checkout/display foundations do not claim completed stock or specialist services. Layla Hamza is a named concept, not a stocked completed form. Next owner-directed design remains the Repository opening male/female Uncommon pair; two sale slots remain reserved. See DEFERRED-SYSTEMS-TRACKER.md.

Frozen Bible remains unchanged:144741bytes, SHA256 `8f1838c871b6aad8b8da0de8aa49fe92ad38adea9c72d668cd04a8ec4cf64639`. Deployment evidence: verification/release-1.0.141/ and releases/v1.0.141-release-summary.json. All checkpoints below describe their original authoring stage; their unpublished wording does not override this verified publication record.

# Earlier authoring checkpoints — historical

## Owner-directed deferral — Priya’s cat forms

Preeti and Pri (spoken as “Preity and Pre”) are explicitly added to the unfinished-work tracker asD24. Further design/build/integration and full acceptance are deferred while the current Repository male/female Uncommon opening pair is developed. Preserve existing approvals, implementation, verification history and saved player state; “deferred” does not mean earlier implemented behavior never existed or authorize deleting it. Resume when the owner returns to these cat forms; no forest dependency or date is inferred.

## Current owner direction — Markus deferred; two testable opening forms

Markus, the entire male werewolf form, is explicitly deferred until the northern forest, prey/pack systems and a real environment for integrated testing are built. Preserve his approved template, existing prototype code and verification history. Do not include him in opening sale stock, continue his design, or present his component tests as completed forest integration. Revisit and finish him with the forest build. See unfinished-work entriesD21/D22 in DEFERRED-SYSTEMS-TRACKER.md.

Current Repository opening plan: design and incrementally wire/test one male Uncommon form and one female Uncommon form that work with the existing map and interfaces. Both are store-produced and unmastered at sale; the universal Uncommon base price remains7000gold before applicable discounts. Species, appearance, exact attributes, capacities and individual mechanics still need design; no identities or stock quantities are invented. Two of the four sale slots remain open for later map/content expansion. This supersedes the earlier plan to finish four opening forms now with Markus first. Existing display, checkout, resource, mastery and calendar systems remain available. Track the current pair and later slots asD23.

## Forest, prey and packs — explicitly deferred by owner

Revisit only when the northern forest location is being designed. Defer forest layout/content, prey species and full animal profiles, wildlife populations/encounters, hunting behavior/combat integration, feeding, werewolf packs, pack finding, hierarchy/admission and related ecology as one coordinated forest build. Do not expand these systems or request animal/pack designs during current Repository/form work.

Preserve approved principles for that build: hunts use ordinary combat against actual prey animals, including deer, rabbits, elk, hogs, pigs and other appropriate prey; these examples are not a closed species list. Real kills trigger Markus's approved60-minute bloodlust; actual feeding or pack joining resets the secret mastery streak. Hunting gives disadvantage, asleep/idle gives advantage and actual pack presence otherwise gives normal resistance rolls. Resistance remains player-initiated through the universal highlighted drawer; voluntary approach/pursuit never forces a roll. Retain the settled three-day hidden mastery route and thirty-day conquest rules. No animal attributes, new odds, spawn rates, pack-entry rules or forest content are approved by this deferral. Existing native Markus mechanics,30-dayVRcalendar and standard Reception checkout stay implemented; stock remains separate unfinished Repository work.

## VR calendar and standard Reception checkout — local increment, unpublished

Owner confirms30-dayVRmonths and reuse of the established store flow. The shared clock now supplies closing lunar nights28/29/30 at19:00–07:00; Markus uses them automatically and restores the previous body at sunrise, including after reload. Reception checkout reuses shared pricing, vouchers, ownership and acquisition transport: review actual stock, revalidate, pay and record one durable receipt. Buttons and typed purchase/payment use the same controller. There is no production stock, new delivery quantity, restock schedule or consignment settlement. Opening forms and the northern forest/prey/pack system remain unfinished design/build work.

Verification:2351 checks /189suites /zero failures, including18clock and9retail cases. Phone-width checkout/calendar evidence: verification/repository-checkout-calendar-summary.json. QA supplies synthetic stock; actual production remains empty. No owner save, paid call, commit or publication. See FORM-REPOSITORY-CHECKOUT.md and MARKUS-NATIVE-IMPLEMENTATION.md. Previous checkpoint counts below retain their historical scope.

## Markus approved native wiring — implemented and locally verified

The approved-but-unwired native list is now connected: settled55-point profile and240/245/220/230capacities; owned-form wearing/appearance; shared resistance and bloodlust; actual secret-route credit/pause/reset/mastery; thirty-day final d50 with durable escape/binding; mastered release; and lunar replacement/sunrise restoration execution. Items/Equip, typed/menu actions, world-clock bridge, common blue/green drawer and private provider state use the native controller. No stock, free form, player-forced approach roll or new stat approval was invented.

Verification: 2,339 checks across 188 suites, 15 native Markus cases, six native phone-width checks and eight shared-drawer checks pass. Changed-module/inline syntax and whitespace pass. Actual world/clock/action/provider paths are exercised; forest events, ownership receipts and calendar windows are explicit QA fixtures. Evidence: verification/markus-native-wiring-summary.json and MARKUS-NATIVE-IMPLEMENTATION.md. No owner save, paid call, commit or publication.

Remaining actual connections are the unbuilt forest/prey/pack source and actual opening stock. The owner-approved30-dayVRcalendar and standard Reception checkout are now connected and tested locally; see the current increment below. Remaining design without a located final decision is exact special moves/costs, equipment/care compatibility, numerical feral relationship triggers and further conflict/retry extensions. These do not reopen the approved spread or completed native mechanics.

## Historical pre-wiring audit correction — settled approvals retained

Owner stops the renewed attribute proposal and confirms the spread has already been completed. The existing 55-point vector and derived 240/245/220/230 capacities are settled design; stale assistant “proposed/unapproved” labels were the cause of the repeat question. At that audit checkpoint native registration was absent; it is now connected as described above. MARKUS-DESIGN-AND-WIRING-AUDIT.md separates settled decisions, locally connected slices, approved-but-unwired gameplay and details without a located final decision. This is an audit/canonical-record correction only, with no gameplay change, new test claim or publication.

## Earlier assistant completion list — superseded by audit above

Secret mastery wording is now owner-approved and stored in native policy; eleven focused policy/feral checks pass, with no native streak runtime claimed. The template remains incomplete in implementation; attributes/capacities are settled. Other identified details: combat techniques/costs and body/sensory capabilities; diet/equipment/care and feral relationship triggers; transformation/release/defeat and exact deadline start; month/calendar placement and dawn restoration. Forest/pack/prey construction and later end-to-end runtime acceptance remain separate build dependencies. The repeated request to approve the existing spread was erroneous; see the current audit above. Evidence: verification/markus-secret-approval-summary.json. Nothing published.

## Markus hidden mastery wording — owner approved

A consolidated three-in-game-day secret route is drafted in MALE-WEREWOLF-TEMPLATE.md. It preserves player-initiated resistance, neutral voluntary approach, pack-ego appeals, existing roll modifiers, actual mastery on completion and continuing monthly full-moon effects. Owner approves first-success start, failure/actual joining/feeding reset and untouched-highlight neutrality (no advance or break). Native policy is updated; actual event/credit/streak/mastery integration remains unbuilt. Universal resistance UI remains locally verified and unpublished.

## Universal resistance drawer — locally complete, unpublished

Owner-approved common UI rule is now implemented: blue while unavailable, green for an actual eligible resistance roll, across Erin, Kibbles, Preeti/Pri and Priya’s flats. All room layouts use one common drawer. Menus and typed requests use the existing native controllers; highlighting/opening does not roll or spend resources. Voluntary pack/prey approach remains a player choice, with no forced resistance inferred from it.

Verification: 2,324 regression checks across 187 suites, eight phone-width browser checks and changed-module/inline syntax pass. Browser checks include actual native menu/text actions, cooldowns, colors, reload, combat, mastered/bound states and an unsupported Markus form staying blue. A real Priya-home combat render error was fixed by rendering blocked combat docks before guarded room controls. Evidence: verification/universal-resistance-summary.json. No owner save, paid call, commit or publication.

Markus’s approved bloodlust (+2 on the ordinary opposed roll only for sixty minutes, refresh/no stack, accepted atmospheric cues) is saved in native policy and a pure timing helper; actual kill/effect emission remains unbuilt with the forest. His proposed secret three-in-game-day mastery route, pack-ego appeals and player-initiated resistance are saved with exact event/streak rules still incomplete. No automatic approach roll or unsupported missed-check penalty is authored.

## Rarity-scaled conquest qualifiers — direction saved; bloodlust now approved

Owner directs higher-rarity forms to have more authored conquest-difficulty situations and risk, not simply larger attribute totals. Saved in the universal design template and combat guide. One concrete Markus proposal is bloodlust after an actual successful prey kill: +2 to his ordinary internal-resistance opposed total for sixty game minutes, refreshing without stacking, with actual rest/expiry counterplay. The owner now approves bloodlust and limits it to the opposed Willpower-versus-Reasoning roll; native kill/effect integration remains pending. No gameplay/source test or publication change is claimed by this design update. Existing verified roll modes and deadline d50 remain unchanged.

## Markus activity priority — approved, pure resolver verified

Hunting with a pack gives disadvantage; asleep/idle with a pack gives advantage; actual pack presence otherwise gives normal rolls. Native policy and pure context resolver are locally implemented. All 27 focused checks across four suites pass. Shared-stat explanation is source-checked and exact illustrative odds are enumerated; original-player Willpower opposes form Reasoning, not the entire rarity budget. Markus's full attribute vector/native conquest adapter remains incomplete. Evidence: verification/markus-roll-context-summary.json. No owner save, paid call or publication.

## Markus final resistance outcome — owner confirmed

Success releases the player without mastery; failure causes permanent entrapment. Native policy and the pure result evaluator now label those outcomes, and all 26 focused checks across four suites pass, including every natural d50 face in each influence band. This is not an implemented physical release/deadline event: exact timer start, native restoration, one-time event receipt and surrounding lifecycle remain unbuilt. No mastery, XP, healing, owner-save change or publication. Evidence: verification/markus-release-outcome-summary.json.

## Markus deadline update — owner-approved d50 resistance bands

At the thirty-day deadline use a resistance roll (owner correction from “reconnect”), one natural d50: influence 0–20 requires 10+, over20–40 requires20+, over40–60 requires30+, over60–80 requires40+, over80–100 requires45+. Inclusive success odds are 82/62/42/22/12 percent. Failure means permanent-entrapment risk resolves against the player; success releases the player without mastery. The exact start event and native deadline event persistence remain unresolved/unbuilt. Pure threshold/recorded-result helpers and focused boundary/face checks are locally implemented; no actual roll, transformation, mastery or binding is performed on an owner save. See MALE-WEREWOLF-TEMPLATE.md and verification/markus-resistance-summary.json. Nothing published.

## Current Markus correction — feral forest hunter; conquest and lunar consequences

Owner replaces the humanized persona and rejects a fixed human routine. Markus is feral until tamed/conquered, prefers seclusion or an actual pack, and primarily hunts in the northern forest (not built; other werewolves will exist there). Pack presence must be real. Conquest rolls: normal with an actual pack, disadvantage while hunting, advantage asleep/idle; activity modifiers take priority over pack presence. Thirty game days to conquer, followed by an influence-banded d50 resistance roll; failure leads to permanent entrapment, success releases the player without mastery; exact clock start remains unresolved. After conquest, month-end full moon forces the same owned form from carried/Repository custody, replacing another form, for three sunset-to-sunrise nights. Calendar and native lifecycle integration remain unbuilt.

Corrected feral dossier/private sensory context/AI-off impulses are locally wired. Earlier humanized dialogue is retained but excluded from current provider history. Policy descriptors and a pure 30-day window helper are implemented, not a running forest, native conquest countdown or monthly transformation event. Current evidence: 135 focused checks across six suites and three phone-width module/provider/reload checks pass; syntax and whitespace pass. See verification/markus-feral-summary.json. Name, appearance, rarity/price and tier rules remain saved. No owner save, paid call, commit or publication.

## Historical pre-feral-correction Markus character slice — superseded portrayal

Markus’s approved name, conscious personality, private voice and AI-off body responses are wired into the native partial form, appearance, living profile and provider packet. All 2,298 regression checks across 183 suites and three phone-width browser checks pass, including six new character cases. Unfinished schedule/clothing preferences remain explicit; no independent NPC, real stock, acquisition/mastery route or autonomous routine is created. This earlier routine proposal is superseded by the feral correction above. No owner save, paid call, commit or publication. Evidence: verification/markus-character-summary.json.

## Current authoring focus — finish the male werewolf template

Owner explicitly defers Tier 2/4 ability design until building Rare-or-higher forms; use the saved progression/cost/resource standards and relevant saved measurements then. The Uncommon werewolf has only Tier 1, so no such ability is needed for this build. Identity/consciousness and temperament are now owner-approved; he is named Markus. Native identity/appearance, living profile, private AI projection and AI-off body replies are connected locally. Schedule/clothing preferences remain explicitly unconfigured, without a borrowed work/sleep routine or new NPC actor. The human routine draft is rejected; current conquest/deadline review is in MALE-WEREWOLF-TEMPLATE.md. Approved physical appearance remains saved. The current character-slice evidence is verification/markus-character-summary.json; no full NPC completion, owner-save use or publication is claimed.

## Approved tier XP costs — locally implemented, unpublished

Owner correction: Tier 1 costs 500 XP, Tier 2 costs 1,000, Tier 3 costs 1,500, and Tier 4 costs 2,000. These are separate upgrade costs: cumulative 500 / 1,500 / 3,000 / 5,000. The lower assistant proposal is withdrawn. Runtime uses an immutable approved cost ladder; no temporary QA cost registry is needed. Tier 1 can be bought for an actual eligible mastered owned form with sufficient assigned XP. Missing form-specific abilities still block tiers 2/4 without charging XP. Existing rarity, earned tiers, banked XP, resources, ownership and base attributes are preserved; no owner save is used.

Verification: 50 focused checks across four suites and all five phone-width checks pass, including exact per-step and cumulative costs, insufficient funds, repeated spending and reload. Changed module syntax and whitespace pass. Prior broad regression evidence remains historical. Scope: verification/form-tier-costs-summary.json. Nothing committed or published. Further individual-form design and native ability activation remain incomplete.

## Current post-mastery tiers — approved within-rarity foundation

Common 0 / Uncommon 1 / Rare 2 / Epic 3 / Legendary 4 post-mastery tier caps replace the rejected rarity-promotion suggestion. Tier 1 awards+2selected/split form attribute bonus points; tier 3 adds +4. Tiers 2/4 require an authored passive, duration-limited ability or cooldown-limited activation. Native tier controller, exact distribution/ownership/sequencing/XP guards, source-labelled effective modifiers and UI/text controls are locally implemented. Common new XP allocations are blocked; prior banked XP/legacy records stay intact.

The owner-approved live XP costs are 500 / 1,000 / 1,500 / 2,000 per upgrade (cumulative 500 / 1,500 / 3,000 / 5,000). Tier 1 attribute advancement is enabled for eligible mastered forms with sufficient assigned XP. Tiers 2/4 still require actual authored abilities; native activation/timer systems remain incomplete. The Uncommon werewolf remains Uncommon and can earn tier 1 only after initial mastery. The earlier 150/300/600/1200 proposal is rejected and superseded by the approved costs. Rules/evidence: POST-MASTERY-FORM-TIERS.md,verification/form-tiers-summary.json. No owner save, paid call, commit or publication.


Verification: 2,289 checks across 182 suites pass, including 13 new tier-controller cases; all five phone-width checks and syntax checks (239 modules, five inline scripts) pass. This is historical pre-cost-approval evidence. Current native-cost verification is recorded in verification/form-tier-costs-summary.json.
## Current werewolf body-material approval

Owner-approved biological skin/tissues, canine/werewolf eye tissue, animal keratin claws and natural fangs are mapped in the24-field appearance record. Physical anatomy, physiology, voice and discovery-only quest eligibility retain prior approvals. Torso/hip proportions are now approved and mapped directly:52inchest,36inwaist,44inhips, broad prominent pectorals, defined abdomen and muscular rounded hindquarters. Exposed dark charcoal skin, black pads, pale sclera, round black pupils and unmarked coat are now approved and mapped, preserving the silver-gray coat pattern. Private anatomy is now approved and recorded as canine-type sheathed penis with penile knot, separate testes and9inlength, excluded from public projection. Showroom presentation is approved and stored as black leather shorts with tail opening, bare chest/paws. Current review is mastery/tier-to-rarity mapping; runtime XP allocation does not yet upgrade rarity; full form lifecycle/personality/combat/stock and shared Arousal migration remain pending. No new mechanics, actor or stock created; unpublished.

## Current werewolf voice and Spire discovery-only integration

Approved voice/neck is mapped. The native partial form definition supplies enhanced-senses/chicken-detection/discovery-only capability. Actual completed werewolf discovers the chicken at the Spire outside combat; its size blocks examine/scare/collect through the shared controller, disabled buttons and typed explanation. Discovery/progress survive reload/body changes; a fitting body can continue for exactly the existing rewards. No generic animal reclassification, arbitrary size threshold or new reward is inferred.

Verification:2,276checks/181suites,8new werewolf cases,22existing Easter Egg cases and4phone-width checks pass. The browser's body switch is a synthetic fixture, not a finished werewolf removal controller. Full werewolf personality/material/measurements/form lifecycle, stock and shared Arousal consumer integration remain pending. Records:MALE-WEREWOLF-TEMPLATE.md,EASTER-EGG-QUEST.md; evidence:verification/werewolf-spire-summary.json. No paid call, owner save, commit or publication.

## Current werewolf scent and warmth approval

Strong musky scent and warm skin are now approved and mapped into the existing24-field appearance profile, alongside High salivation and Very high perspiration. No exact temperature or gameplay modifier is inferred. Remaining voice/neck proposal and full form checklist:MALE-WEREWOLF-TEMPLATE.md. No live form actor, stock or publication.

## Current werewolf paw and physiology approval

Approved14inbroad hind paws/four clawed weight-bearing toes/tough textured pads are recorded with physical units. High salivation and Very high perspiration are mapped into their existing appearance-template fields. Remaining scent/temperature and other unapproved details remain pending in MALE-WEREWOLF-TEMPLATE.md. This updates the reusable appearance record; no live form actor, automatic fluid event, physics/rate modifier or stock has been created. No publication.

## Current werewolf appearance-template mapping

Owner approves the detailed visual block and requires the appearance template. A reusable24-field profile is mapped with schema validation, preserving actual humanoid arms/gripping hands versus digitigrade hind paws and avoiding automatic human measurements or unapproved tissue/private/physiology assumptions. Remaining appearance details and the full twelve-section form build are still pending; next proposal is paw dimensions/toe count. Current record:MALE-WEREWOLF-TEMPLATE.md. No actor, inventory or stock created; nothing published.

## Current male werewolf full-template review

Owner approves the shared Arousal formula and calls for the complete NPC/form template. The pure engine.arousalCapacity calculation is implemented with4new cases plus existing resource-profile checks passing; it does not migrate actors or resolve fixed100consumers. Full shared Arousal integration/damage tuning remain visible work. The werewolf's concept/rarity/price are approved; appearance and55-point allocation are proposals. Complete12-section matrix and current appearance draft:MALE-WEREWOLF-TEMPLATE.md. No werewolf runtime, stock, transformation or mastery controller exists. No publication.

## Current universal form prices and Arousal scaling direction

Owner sets Common3500/Uncommon7000/Rare14000/Epic28000/Legendary56000gold base prices. Shared helpers/quotes and shop/player display-price validation are locally implemented, preserving existing discounts, free storage and actual gold/ownership. Werewolf price is7000;2500is superseded. Owner also requires rarity-scaled Arousal and reality-based Common forms. The proposed Endurance/Willpower formula and230werewolf capacity remain review items; no runtime Arousal threshold/damage/migration change is claimed.

Verification:2,264checks/179suites,5new price cases and3phone-width checks pass; modified module syntax and whitespace validation pass. Actual stock/checkout and remaining opening-form template fields are pending. Records:FORM-REPOSITORY-OPENING-FORMS.md, COMBAT-RESOURCE-TIER-PROPOSAL.md; evidence:verification/repository-form-prices-summary.json. No paid call, owner save, commit or publication.

## Current ranked display gender rule and four-form opening plan — locally verified

The most-used and least-used pairs each select their highest-ranked eligible male/female. Popularity keeps an already mixed top three or replaces its lowest eligible slot with the highest-ranked missing male/female; authoritative ranks themselves are not rewritten. Published gender, actual physical availability, distinct forms, privacy and sale-filter independence remain enforced. The opening sale catalogue will be four store-produced forms. The first concept, an Uncommon adult male Physical-focused werewolf, is approved; its appearance, published attributes/capacities and listed price are proposed in FORM-REPOSITORY-OPENING-FORMS.md. The remaining three concepts and actual stock are unbuilt. The underlying wear-time/buyer-count ranking suggestion is still a proposal, not an approval inferred from this addendum. Current design work moves to the first opening form.

Verification:2,259checks/178suites,8new ranked-gender cases plus22existing display cases and3new phone-width checks pass. Modified module syntax and whitespace checks pass. Rules:FORM-REPOSITORY-DISPLAY.md; evidence:verification/repository-display-gender-summary.json. No paid call, owner save, commit, deployment or publication.

## Current Room B eleven-stand expansion — locally verified, unpublished

Owner specifies two most-used, two least-used, three most-popular and four sale stands. All four use shop stock initially; the latter two progressively use player listings. Left/right cycling retracts the old form and air-lifts its replacement. Actual archetype/gender search, per-stand rotation, saved filters/choices, single-copy occupancy, no neighbor reshuffle and controller-equivalent text/menu paths are implemented. No live catalog or ranking provider is registered. Usage/popularity definitions, initial forms, prices, actual checkout and full form artwork remain pending.

Verification:2,251checks/177suites,12new display-bank cases plus10existing display cases,7new phone-width checks plus the earlier7retested,58backend checks and syntax235modules/5inline scripts all pass. Rules:FORM-REPOSITORY-DISPLAY.md; evidence:verification/repository-display-bank-summary.json. No owner save, paid call, commit, deployment or publication. Previous single-display checkpoint below is historical where superseded.

## Earlier Room B inspection/rotation checkpoint — superseded by the eleven-stand expansion

Actual solid, hollow-looking forms sit on physical illuminated cylindrical podiums; the spoken clarification supersedes the earlier holographic-preview selection. Rotation is manual and stationary by default. Inspection exposes public appearance, rarity, attributes, capacities and authored base price only. Before purchase there is no form handling, equipping or use. All sale forms are actually unmastered, including player listings; inspection never resets private mastery or creates stock. Room/body/player/listing guards, saved orientation, exact-controller text/menu access and empty-stock UI are wired.

Verified:2,239checks/176suites,10new display cases included,7phone-width checks,58backend checks,235modules/5inline scripts syntax; all pass. Actual stock/prices, sale submission, checkout, usage rankings and complete form visuals depend on forthcoming form/catalog design. Fixture views test the adapter only. Rules:FORM-REPOSITORY-DISPLAY.md; evidence:verification/repository-display-summary.json. No paid calls or publication.

## Current Room A waiting-area block — approved and locally implemented

Owner approves seating/standing, chosen interruptible waiting, one-minute digital-table inspection and five-minute technology-magazine reading, with learned database entries only for completed articles. The magazines remain Room A fixtures. Actual movement to B/C stays available and interrupts the lobby activity without changing storage/escort permissions. The new adapter reuses shared activities, body/room/clock gates, world-object discovery and player-learned information; typed and menu paths share controllers. Verification:2,229checks/175suites,12new lobby cases included,9phone-width checks,58backend checks and syntax233modules/5inline scripts all pass. Rules:FORM-REPOSITORY-LOBBY.md; evidence:verification/repository-lobby-summary.json. No paid services/stock, model calls or publication.

## Current Repository arcade — approved, locally implemented; unpublished

Owner approves free five-stage games using Reflexes/Intuition, Lee’s900seed record, one five-percent single-item voucher per first cabinet record, additive percentage-point stacking, and exactly three uppercase scoreboard letters. Three playable time/roll-based cabinets now share the existing activity clock and preserve selected dice, body/room gates, interruption, scores and reward receipts across reload. Actual menus and text use the same controllers. Arcade events are fictional game outcomes. All seven Repository room descriptions use the approved bright futuristic digital-storage aesthetic.

The voucher quote/receipt adapter supports10→15and15→20percent on one item, with no consumption on preview and no replay double-use. Stock, prices and actual checkout still await facility design; synthetic checkout-hook tests do not make purchases playable. Verification:2,217checks/174suites,13arcade controller cases included,58backend and11phone-width checks pass; syntax231modules/5inline scripts passes. Full rules:FORM-REPOSITORY-ARCADE-PROPOSAL.md; evidence:verification/repository-arcade-summary.json. No publication or paid generation.

## Current four-staff social integration — local, unpublished

Owner now directs Repository facility design next and explicitly defers service/pricing/sale-stock acceptance until that build. Lee and Aniya retain their existing controllers; Anya and Spectra now have persistent actors, approved portraits, scoped dialogue/memory and shared social hooks. Spectra’s selected scar disclosure, slow relationship limits, player contact threshold and actual backup availability are wired; Anya’s parent-aware warnings, three-offense conduct, recognition and customer initiation are connected. All six staff pairings have actual ambient dialogue paths. No arbitrary tools, completed services, stock or hidden backstory may be supplied by dialogue.

Verification: **2204checks/173suites,58backend checks,10phone-width checks pass**. Twelve paid Cydonia calls cost$0.01454960; captured verbosity, invented-work-history and single-quoted-narration failures were patched and retained in regression evidence. Bounded live samples do not prove all open language. All-six-pair controller/browser coverage is separate from the two paid Lee/Aniya authored-delivery selections.

Final packet privacy checks also removed a hidden display-name field from specialist context; four free live worker projection inspections pass on the final snapshot. Written templates are closed for this stage. Paid services, catalog/pricing, actual Spectra reward/summon/spectral combat adapter, Anya’s special quest/arrangement controllers and autonomous family physical comfort remain unimplemented or dependent; do not claim full NPC runtime completion. Current records: ANYA-SINGH-COMPLETION-REVIEW.md, SPECTRA-COMPLETION-REVIEW.md and REPOSITORY-FOUR-STAFF-VERIFICATION.md. Preserve the newer public baseline and later release gate. No owner save, commit, push, worker deploy or publication.

## Earlier resource-only checkpoint — superseded by the four-staff integration

Owner approved base resource bands and the shared attribute formula, then directed applying it to existing NPCs/forms for the next publication. The local candidate now derives Health/Stamina/Resolve through the shared engine and reconciles NPCs, owned forms, current-body UI, encounter snapshots and recovery caps without restoring spent resources. Charity425/420/450; Lee335/335/345; Aniya425/425/435; Kibbles130/135/120; Erin120/120/130. Anya425/425/425and Spectra550/550/535are reference/registered profiles only, not newly created live actors. Future Michael remains Common with no invented attributes. Other actors without an authored combat profile are not given guessed attributes or new combat behavior.

Verification: **2,179cases/172suites,58AI-backend checks,11new resource-profile cases included in regression,6phone-width checks; all pass**. No owner save or paid call. Source/evidence: `verification/combat-resource-tiers-summary.json` and `COMBAT-RESOURCE-TIER-PROPOSAL.md`. Arousal and damage/cost/resistance tuning remain open. Base-human creation and earned attributes are unchanged; Erin retains existing current-resource ownership. Existing wounds, depletion, mastery and ownership persist through reloads/form changes; valid modifiers can exceed base ceilings.

At that resource-only checkpoint Spectra was still in character review and had no actor. The later four-staff integration supersedes that status; her playable summon and paid services remain pending. Keep family/facility sequencing and later public-v1.0.140 integration; do not publish this older authoring checkout or replace the deployed worker. No commit, push, deployment or publication occurred. Earlier checkpoints below are historical where superseded.

## Current Aniya implementation and live acceptance — unpublished,2026-11-24

Approved personal-compliment+5/follow-up, both feeding menu/text routes and independent custody-record review are now implemented alongside approved appearance/portrait, Epic/arousal, actual gifts, memory/familiarity, attendant discounts/shared negative suspension, aura and four-step conduct/escort/ban. The17 boundary phone checks and12 feature checks distinguish real effects from prose. A further shared-clock1440-minute phone run preserved forms/gold, kept family inside, continued peer exchanges and reloaded successfully. Whole-NPC acceptance is still incomplete; see ANIYA-SINGH-COMPLETION-REVIEW.md for all12sections and genuine design/facility dependencies.

Paid Cydonia testing is authorized and has run through the existing public request-handoff-v11 worker with fresh synthetic saves. This is an unpublished frozen authoring client, not the publicv1.0.140 game. Free inspection must exactly match reviewed public message assembly before each paid request. Completed batches keep source manifests, per-request billing and failures. No owner save, secret exposure, worker deployment, commit/push or publication.

Earlier free-prose peer replies invented records, props, deadlines, previous events and unheard names even when functional checks passed. Those batches are failed factual acceptance. New runtime keeps actual initiation distinct from a reply, isolates listener knowledge/history and uses npc-response-v1 to select **controller-authored peer deliveries**; generated free prose cannot enter feed/history through that path. Eight actual live choices passed across Lee↔Aniya, office and shop co-presence; the shop visitor is an explicit fixture, not a newly authored shopping schedule. Second speaker receives the first displayed selected line or fallback, never rejected prose. Input draft/focus and player affinity remain intact. Closed privacy/compliment outcomes and known Repository-fact answers keep their actual controller speech without a paid rewrite. Nearby peer talk defers during addressed or current NPC turns, while offscreen peers still advance. Normal player conversation remains open-ended, with topic packets, spoken extraction and safe fallbacks under continued factual/personality verification.

Verification checkpoint: 2,200 cases across 170 suites pass;15 whole-day phone checks and6 adversarial-response browser checks pass. All139 new paid calls are settled at $0.15839070, with no new uncertain charges. These totals include failed earlier native-dialogue experiments; they do not mean every model reply passed factual acceptance. Final runtime matches the frozen final-2 live-test manifest.

Current live/result accounting and limits: verification/aniya-live-acceptance-summary.json; source/test details under work/aniya-live. Keep Lee→Aniya→Anya→Spectra→facility→combined acceptance→publish. Preserve publicv1.0.140 repairs during later integration; do not deploy this checkout’s older worker bundle over the current backend.

## Historical authoring snapshots

The entries below preserve earlier checkpoints. Their pending approvals, old values and test totals do not override the current record above.

## Aniya latest anatomy/routine clarification

Owner adds tongue approximately3times normal human length and thicker salivary glands with more viscous saliva, within Face recorded anatomy. Salivation rate, precise tongue inches, speech impairment and extra powers are not inferred. Routine roughly follows Lee’s, focusing on storage stability, organization and detail/record accuracy. Confirmed source facts and full draft updated; five existing focused/provider checks pass. Core traits/routine are not missing design. Remaining personality review is the concrete ambition/flaw/hobbies/gifts/emotional-response/trusted-company block in ANIYA-SINGH-COMPLETION-REVIEW.md. Full actor/routine/social/aura/conduct wiring and final acceptance remain unfinished; nothing published.

## Historical checkpoint — Aniya appearance correction — owner facts recorded, draft revised

Owner replaces D proportions with approximately C; waspish waist and pronounced hips; styled mid-shoulder wavy hair. Sensitive skin rejects loose/shifting garments: minimal skin-tight supple leather stays against her flesh. She owns multiple such outfits and keeps leather from hardening; generally barefoot for her predatory instincts. Longer/sharper claws and fangs than Lee, longer pronounced pointed ears, selected5ft tail with heart-like sharp-edged spade tip that can be lethal. Female anatomy includes pronounced external fullness/swelling, with no further details inferred. Confirmed facts reach her existing support-actor brief;5focused/provider checks pass. No passive aura, full actor, damage table or portrait approval is claimed. Revised proposed26in waist and32.5under/35.5chest C values remain for review, along with exact leather outfit cuts/colours and other unapproved visual choices. Full12-section draft reconciled in ANIYA-SINGH-COMPLETION-REVIEW.md. No paid calls/publication.

## Historical checkpoint — work — Aniya full-template proposal; Lee latest slice locally verified

Owner approved Lee’s complete detailed appearance and actual portrait. Record/portrait are connected locally. Actual ice-cream consumption raises skin102→104°F for60game minutes, with reload/exact-boundary/replay guards. Lee checkpoint2089cases/159suites and eight new phone-browser checks pass; no paid calls/publication. Evidence: verification/lee-appearance-approved-summary.json. Earlier unknown-height/weight/portrait-pending statements below are historical. Final current-release/full-day/raw-provider acceptance remains the later combined stage.

Owner now directs Aniya. The new owner brief is recorded in the source profile and actual support-actor dialogue guidance;5focused brief/provider checks pass. Latest combined regression passes2094cases/160suites; see verification/aniya-brief-summary.json. ANIYA-SINGH-COMPLETION-REVIEW.md contains the full12-section draft, complete proposed24-field appearance, character/voice, capabilities, routine, belongings, clothing/care, relationships, services, special-route N/A, AI/persistence and acceptance. These new proposals are not approved runtime behavior. Owner confirms same physical-room aura range including sales floor/register,2arousal/5minutes, nonstacking, collar/shackle power inhibition, focused defensive sleep, one warning and normal12game-hour temporary exclusion, staff-controlled wake after escort or calming. Partial exposure, sleeping recipients and detailed staff-review/reset timing remain reviewable. No passive gain is active yet. Her sensitive skin, minimal comfortable clothing, faithfulness, intelligence, caring/playful nature, organization/stability focus and shared runic collar/shackles are established. Anya’s matching adornments are recorded only; her full build has not started.

Next: deliver/review the complete Aniya draft with settled aura/conduct answers retained, then wire approved sections; full passive-aura/conduct mechanics are not implemented yet. Hold publication until family, Spectra, facility and combined acceptance. Preserve publicv1.0.140 and all newer repairs when later integrating this older authoring checkout.

## Historical checkpoint — Lee appearance reconciliation — finished locally2026-11-24

All24 current appearance groups are reconciled with approved facts and explicit unknowns. Owner’s approximately three-foot red leathery spade-tipped tail, small horns, slightly pointed ears and mostly black eyes/red sclera are wired into the local record, room UI and compact AI facts. Red sclera supersedes red-rimmed irises. No body measurements, powers, portrait or player-body changes are inferred. Full missing-details table: LEE-SINGH-APPEARANCE-RECONCILIATION.md. Fresh regression2,087cases/159suites and five new real phone-browser checks pass; earlier42 social/physiology/pricing browser checks remain separate checkpoint evidence. No owner saves, new paid calls or publication. See verification/lee-appearance-summary.json.

Reconciliation is finished; Lee’s remaining appearance decisions and manager/routine review still precede the next character. Hold publication until family, Spectra, facility and combined acceptance are done. The original chat-layout image need not be resent during live conversation.

## Historical checkpoint — Lee wardrobe, physiology, voice and prices — locally verified2026-11-24

The approved clean matching wardrobe, conservative legacy migration, finite praline/dishes, supernatural staff needs exemptions, concise formal1950s–1960s voice and Lee50→10%/75→15% Repository-wide discount are implemented.2,080 cases/158 suites pass, including58 backend cases;42 phone-browser checks pass. Discount quotes do not charge gold; no paid Repository checkout is built. Storage/deposit/withdrawal remain free. No owner saves, paid calls, push or deployment.

Owner sequence: Lee character scope → Aniya/Anya → Spectra → facility layout/services → combined acceptance → publication. Latest appearance reconciliation is tracked in LEE-SINGH-APPEARANCE-RECONCILIATION.md; Lee remains incomplete. This older authoring checkout must be carefully integrated onto publicv1.0.140/request-handoff-v11 before final acceptance. Praline/gift procurement, curse removal/conversion, autonomous chips (estimated10000gold/max3, effects/cap semantics deferred), stands and future home remain later facility dependencies. Laundry is superseded. Original layout is an earlier chat upload; no fresh visual inspection is claimed and no resend is required during live conversation. See verification/lee-physiology-summary.json and verification/lee-pricing-summary.json.

Earlier checkpoints below are historical where superseded by this record and the active Lee matrix.

## Historical checkpoint — dialogue inspection follow-up — not published

Provider inspection confirms latest input arrives, but repeats current fallback and omits the failed warning from history. Shared NPC history/upsert/chronology and actual-player/spoken labeling are now fixed locally. Client inspection includes generation error metadata. Eight focused checks pass; dialogue-only isolated candidate at /workspace/epicenter-dialogue-fix passes its1993-case broad checkpoint and simulated-failure browser replay. No Repository/staff changes in that candidate. Actual Cydonia output and original failure cause remain unverified. UI-only v1.0.133 is published; dialogue publication needs separate authorization because the previous authorization was explicitly UI-only. See NPC-DIALOGUE-FOLLOWUP-QA.md.

## Authoritative current publication and dialogue follow-up

Public v1.0.133 is UI/help only, runtime6c28334, Pages run44836651593 publicly verified. No unpublished Form Repository/staff controllers or new dialogue fixes are part of that release. The original authoring workspace remains based on799454e with pending mixed changes; the isolated release checkout is /workspace/epicenter-ui-release. Preserve pending work and use the published release baseline for future scoped publication.

Dialogue follow-up is local and unpublished: narrow Tits interest/follow-up recognition expanded; current fallback excluded from shared NPC context history; short exact repetition validation added; unrelated Priya state no longer invalidates registered NPC/Eve replies; Richard home clock-only invalidation removed. Tits warning/choice/voice facts reach final provider messages. Reported transcript and shared character paths pass offline tests, including AI-enabled browser transport simulations. Full development regression checkpoint2037 named cases and58 backend cases pass. A real Cydonia call has NOT been tested: task has no AI access binding, shared browser controls or authenticated session. Owner is retrieving Settings/Inspect last request and status/error text; do not invent the cause of the reported AI-unavailable entry. Lee section7 draft still awaits approval.

Earlier checkpoints below are historical where superseded here.

## Historical checkpoint — Lee section2 checkpoint — approved and implemented locally

The complete character-and-voice draft is approved. Below+25 Lee is watchful and double-checks actual form registration; at25+ his manner may relax while all security/ownership criteria stay unchanged. Profile, fallback dialogue, text/menu registration and final Worker/provider projection are verified. Permanent draft-quality and progress-update rules are recorded in AGENTS.md and the NPC template. See verification/lee-character-caution-summary.json. Lee remains incomplete; next is the full section3 capability proposal in LEE-SINGH-COMPLETION-REVIEW.md. Public release remains v1.0.132; nothing new published.

## Active local build — Lee Singh / Form Repository

Lee is the sole current NPC build; full completion is still in progress. Corrected public route, actual Reception presence/dialogue, feeding, strict security/ownership, finite belongings and quiet-period security routine are wired and verified locally.2,008 automated cases and four browser checks pass. Actual break/handover and final complete-template verification remain next. See LEE-SINGH-COMPLETION-REVIEW.md and verification/lee-current-slice-summary.json. Nothing new published; public release remains v1.0.132.


## Published baseline and earlier checkpoints — historical context

The following published history is retained from v1.0.140. Current release scope and explicit deferrals above supersede earlier authoring-stage directions.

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

## Latest factual/personality follow-up — local, unpublished

Owner’s Tits wish clarification is implemented: “I wish I could be like you” is initially understood as wanting to be a sexy bimbo like her; a wish grants no action or consent, and clarification is allowed. Source-evidence checks, character-speech fallback, missing-body-detail handling and current-body response projection are strengthened. Final broad local regression passes 2,349 cases. Three complete real Cydonia batches used 65 additional calls / $0.12915830 confirmed; earlier uncertain allowance is retained. Targeted literal wish/cake, memory and family-attribution checks improved, but general factual/personality acceptance is still incomplete. Final body-only projection is verified by replaying exact known paid text in the browser, not by claiming a fresh model pass. Full changes, failed samples, verification boundaries and remaining work: [DIALOGUE-FACTS-PERSONALITY-FOLLOWUP.md](DIALOGUE-FACTS-PERSONALITY-FOLLOWUP.md). Evidence: `verification/facts-personality-after-v137/`. These additions and the earlier local continuity/Dart fixes remain unpublished. This verification round is finished; no tests run in the background. Earlier checkpoints below are historical.

## Latest local dialogue repair — after published v1.0.137, not deployed

Dart’s cropped ears and the natural-conversation repair candidate are implemented locally. Real Cydonia testing covers ordinary topics, random hypotheticals, memory, personality, relationship gains/losses, canine cues and current-body questions. Five batches used 169 paid calls: $0.29094970 confirmed, with $0.387882 conservative unresolved allowance retained (including the prior audit). Broad local regression passes 2,334 cases; final fallback-only repair passes its three related suites. Conversation ending, presence, scoped memory, Richard’s public-home request, relationship attribution and oversized-history handling improved. Factual/personality acceptance remains incomplete: invented props/history, body claims, literal-mindedness and animal-directed replies still fail in samples. No worker/game publication or owner-save change occurred. Full change list, per-character outcomes, costs and remaining work: [DIALOGUE-ACCURACY-AFTER-V137.md](DIALOGUE-ACCURACY-AFTER-V137.md). Durable evidence: `verification/dialogue-accuracy-after-v137/`. This batch is finished; nothing is running in the background. Earlier publication checkpoints below remain historical.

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

## Club neon-pink v2 approved and connected — unpublished

Owner viewed and approved actual neon-pink v2. The unchanged1024×1536 image is connected locally only for the completed club base appearance. Partial transformations,other variants,owned bodies,Erin and flats do not inherit it;cure retains the permanent-body reference. Gym v4 and sorority v1 keep their own approved images. All three variant portrait reviews/connections are complete. No missing portrait consumer remains among the current18 catalogue profile states;Dart remains in Nadia's existing shared image. Deferred/unbuilt people are outside that current catalogue.

Fourteen focused cases/two suites and eight simulated browser checks pass,including exact approved image loading,phone/desktop layout,reload,read-only lookup,current24-field inspection and body isolation. Approved club appearance,dimensions and High1.05 gain remain;later saved physical/cosmetic changes stay current. Image outfit/background do not grant equipment,change skin material or define a room. Black v1 is retained as an archive. No image generation,Cydonia call,worker change or publication. Evidence:verification/club-portrait-approved/results.json.

This completes the variant artwork pass. Earlier remaining gym/sorority full-template additions remain separately marked proposal-only;image approval does not silently implement those body additions.

## Historical checkpoint — neon-pink v2 before approval

Owner requests neon pink for dress and shoes. Actual1024×1536 v2 generated/displayed:assets/character-art-review/club-v2.png. Latex mini dress and all strappy stiletto components recoloured;character/body/pose/background retained. Original black v1 bytes remain archived unchanged. **V2 remains unapproved,unconnected and unpublished.** Existing approved club body,measurements,perspiration and other mechanics are unchanged. Image-only edit;no new gameplay tests or Cydonia calls. Earlier60-case/four-browser evidence is retained,not rerun. One image edit;tool price unreported. Evidence:verification/club-image-v2/results.json.

## Historical checkpoint — club appearance and black v1 before neon-pink revision

Owner approved the complete24-field club proposal and requested a sleeveless low-cut latex mini dress/tall strappy stilettos. club-appearance.js is now the approved authoring source. High arches,pink finger/toenail polish,High1.05 perspiration,Average salivation,deep suntan/bikini-line contrast and absent wings/tail are recorded. Exact5ft4/155lb/US women5/42in under-chest/Fcup/47.5in chest/20in waist/42in hips retained;approved generated shoulders14.5in/arms21.5in/inseam29.5in implemented. Exact waist remains10.5in below the narrow reference;no normalization. Actual saved player age/gender label/stable ID and existing stage,attribute,permanent-base,cure and owned-form rules remain.

Partial transformations expose only reached body regions;completed club reads the full approved baseline,with later cosmetic/physical changes remaining current. Current full-body awareness sends all24 fields in6496 characters. 60 focused cases/five suites and4 simulated browser checks pass,including stage gating,actual sweat gain/ordinary drying,reload,cure,owned-body/player isolation and later cursed lips and direct later height/weight/waist/foot-size/tail mutations.

Actual1024×1536 club v1 generated/displayed:assets/character-art-review/club-v1.png. Black used for dress/heels pending review. **Actual image unapproved,unconnected and unpublished.** Latex is clothing,not body material;no equipment or room grant. Gym/sorority approved images stay connected. One image consumer remains missing:club. One image generation,tool price unreported;no Cydonia call,worker change or publication. Evidence:verification/club-approved/results.json.

## Sorority v1 image approved and connected — unpublished

Owner viewed and approved actual v1. The unchanged1024×1536 image is connected locally only for the completed sorority base body's Appearance/character reference. Partial transformations,other variants,owned bodies,Erin and flats do not inherit it. Cure retains the permanent-body reference. Gym keeps its separate approved v4. Sorority High1.05 gain,arches and pink nails remain. Image clothing/background do not grant equipment or room facts. Nine focused physiology cases and eight simulated browser checks pass,including phone/desktop aspect ratio,reload,read-only lookup and body isolation. No image generation,Cydonia call,worker change or publication. **One portrait consumer remains missing:club.** Remaining full-template additions remain in review. Evidence:verification/sorority-portrait-approved/results.json.

Historical checkpoint before club approval:complete next24-field club proposal prepared in CLUB-APPEARANCE-PROPOSAL.md/.json:source5ft4/155lb/42in under-chest/Fcup/47.5in chest/20in waist/42in hips retained;new descriptors and reference estimates await review. No club image generated.

## Historical checkpoint — sorority before image approval

Owner requests high arches,pink finger/toenail polish,High perspiration,pink peep-toe heels,white designer-style pleated skirt and matching pink low-neckline top. Requested body amendments are implemented at the existing reached foot/finger milestones;the completed sorority base uses existing High1.05 sweat gain. Gym remains Very high1.10;other bodies retain their own tendencies. Cure retains the permanent body's tendency. Current inspection,read-only source/reload,stage gating and actual gain/drying are verified. Exact source5ft5/135lb/36in under-chest/Ecup/40.5in chest/24in waist/36in hips and player identity are retained. No wardrobe/room grant. Remaining full-template descriptors/generated measurements remain proposals.

Actual1024×1536 v1 generated/displayed:assets/character-art-review/sorority-v1.png. **Image unapproved,unconnected and unpublished.** Gym's approved v4 stays connected. Two portrait consumers remain missing:sorority and club. 55 focused cases/four suites and4 browser checks pass with simulated replies;no Cydonia calls,worker change or publication. Evidence:verification/sorority-amendments/results.json.

## Gym bunny v4 image approved and connected — unpublished

Owner viewed and approved the actual v4 photo. The unchanged1024×1536 asset is connected locally through the normal Appearance/character reference for the **completed gym-bunny base body**. It stays hidden during partial transformation,other variants,owned forms,Erin and object bodies. Cure retains the permanent-body reference. Clothing/sweat in the reference does not equip items or set live sweat state. Very high perspiration remains1.10 normal gain. Two focused Node suites and eight simulated browser checks pass,including phone/desktop sizing,reload and body isolation. No Cydonia calls,worker changes or publication. Two variant portrait connections remain missing:sorority and club. Remaining unapproved full-template additions are not implemented by image approval. Evidence:verification/gym-portrait-approved/results.json.
Historical checkpoint before owner amendments:complete24-field sorority appearance proposal in SORORITY-APPEARANCE-PROPOSAL.md/.json. Proposal only;no new runtime appearance or sorority image generation. Exact source5ft5/135lb/36in under-chest/Ecup/40.5in chest/24in waist/36in hips retained.


## Historical checkpoint — gym bunny v4 before image approval

Owner-requested current change: completed gym-bunny appearance/catalogue now says **Very high perspiration**,using existing **1.10 normal sweat gain**. Other tendency buckets retain their existing factors;owned forms use their own recorded tendency. Actual v4 image generated/displayed with natural light-tan skin,slightly softer abs and slightly more visible sweat;outfit/identity retained. V1–v3 originals preserved. **V4 is awaiting image approval,unconnected and unpublished;remaining full-template additions remain in review.** Four focused Node suites and four simulated browser checks pass,including current-body appearance,reload and form isolation. No new Cydonia call or worker change. Earlier2,297-case full regression is historical,not rerun. Evidence:verification/gym-image-v4/results.json.

## Gym bunny image v3 — tighter abs,unpublished

Owner prefers v2 and requests tighter abs. Actual1024×1536 v3 generated/displayed:assets/character-art-review/gym-bunny-v3.png. Firmer flatter abdomen with modest natural definition;v2 softer feminine face/silhouette,pink shorts/white edging,grey crop top,pink shoes,white ankle socks,pink nails and sweat retained. Earlier image bytes remain archived unchanged. **V3 remains unapproved,unconnected and unpublished.** No source measurements,attributes,gameplay or wardrobe inventory changes. One image edit;price unreported;no Cydonia call,worker change or new gameplay tests. Prior2,297-case/37-browser evidence is retained,not rerun. Evidence:verification/gym-image-v3/results.json.

## Gym bunny actual image v2 — owner-requested visual revision,unpublished

Owner requests pink workout shorts with white edging,a softer feminine face/silhouette and less overt muscularity. Actual1024×1536 v2 generated and displayed:assets/character-art-review/gym-bunny-v2.png. Keeps exercise bralette/crop top,pink running shoes,white ankle socks,pink fingernails and visible workout sweat. This represents the established underlying fitness beneath a soft outer layer;no source measurements,attributes or game mechanics changed. Prior v1 and original generated images remain archived unchanged. **V2 is unapproved,unconnected and unpublished.** Current full appearance review also remains open;order stays gym bunny → sorority → club. One image edit;tool price unreported;no new Cydonia call,worker change or gameplay tests. Earlier2,297-case/37-browser evidence is retained,not a new rerun. Evidence:verification/gym-image-v2/results.json.

## Unpublished gym-bunny amendments and pink carrier saliva

Owner requests high arches,pink polish on fingers/toenails,high salivation and heavy perspiration for gym bunny. These specific amendments are implemented at the reached physical foot/finger/face milestones;the remaining full template stays in review. Heavy maps to existing High tendency and1.05 sweat gain in the completed gym-bunny base body. Actual sweat amount still follows activity and drying;owned forms retain their own tendency. Exact source dimensions and saved age/gender label are unchanged.

All active carriers have pink saliva/drool,including Tits,explicit carrier NPCs and completed player variants. Shared bimbo-virus-physiology.js uses existing carrier/cure state. Current biological-body Face and NPC speaker-physiology metadata carry colour as a baseline trait,not proof of visible drooling. Object bodies gain no saliva. Already resolved infectious saliva source records now carry Pink colour;untyped fluids,sweat and noninfectious samples are not recoloured. Kissing registers its existing saliva source type;fluid-contact metadata carries actual emitted-source colour. No contact,source,consent,warning,exposure threshold,price,time or NPC decision is invented or bypassed. No new sexual narration or runtime tone tag.

Verification:2297 named runtime cases/167 suites,69 focused cases and37 browser checks (NPC24,current-body9,gym4). Actual face-inspection worker projection and Tits speaker-trait projection pass;reload,cure/player isolation,owned-form sweat isolation,non-biological bodies and recorded source metadata are checked. Simulated replies,no paid Cydonia calls or worker change. General real-model prose acceptance remains open.

The actual1024×1536 revised gym-bunny image is generated/displayed for review:assets/character-art-review/gym-bunny-v1.png. Opaque skin-tight workout shorts,exercise bralette/crop top,pink running shoes,white ankle socks,visible workout sweat and pink fingernails;toenails remain covered. Original image preserved;sha25614b4250f4a6995dc8dfd1a612abc9fd7cc0c482ff198c5ae3a17861feb7045c9. One image generation;tool price unreported. Full revised template and actual image remain in review;no image consumer connected. Owner order remains gym bunny appearance/image,then sorority,then club.3 variant image-consumer gaps remain. Publication and final combined release/canon freeze held. Evidence:verification/gym-amendments/results.json.

## Unpublished owner-approved flats appearance;gym bunny review next

Owner approved the full24-field object appearance and explicit **US women size7**. The shared flats-appearance.js record now supplies the current object body and catalogue. Black pointed-toe/low-heel/leather-like/lightly worn finish follows the existing approved images;actual material composition,lining/sole composition,mass and numeric object dimensions remain unspecified. One original player consciousness across one pair,no new mind,human anatomy,biological functions,movement,speech or human-reference estimates. Existing worn/unworn images remain connected unchanged.

Old generic object fields refresh only where missing or equal to known source defaults;actual/custom material alterations survive. Private sensory samples now carry current object material rather than a hard-coded unknown. Validation permits recorded leather-like appearance while continuing to reject unsupported genuine leather,suede or polish. Actual Attend/worker projection,phone/desktop,worn/unworn images,reload and solitary mastered reversion pass,with original player,belongings,resources and ownership preserved. Verification:2290 named runtime cases/166 suites,111 focused cases and37 browser checks (NPC24,current body9,object4);simulated replies,no paid model calls.14 connected images decode;3 variant image-consumer gaps remain. No image generation,worker change or publication. Evidence:verification/flats-approved/results.json.

Owner-directed next order is **gym bunny appearance/image → sorority appearance/image → club appearance/image**. Gym bunny’s complete24-field proposal is ready,but the owner-requested amendments are now implemented,but remaining new descriptions and actual portrait are still in review. Preserve source5ft6/145lb/US women6/38in under-chest/DD/42in chest/22in waist/38in hips. The narrow human-reference waist would be29in;the authored22in waist is intentional and is not normalized. Proposed generated shoulders16in,shoulder-to-wrist22in,inseam30.5in use the approved reference;actual saved age/gender label and permanent base-conversion/identity/stage/attribute rules remain. Actual portrait will be displayed for separate approval after appearance review. General live-model prose correctness and final combined release/canon freeze remain open;publication held.

## Unpublished Preeti actual-image approval and connection

Owner viewed Preeti’s actual photo and replied **“Approved”**. The exact1536×1024 PNG assets/character-art-review/preeti-v1.png is now connected locally through preeti-appearance.js and the existing Appearance/Character portraitMarkup. Male/female selection uses the current standard offered-cat identity:Pri shows his own image;Preeti hers. Accepted-but-inactive/released bodies and independently owned cats do not inherit the offered-cat portrait. Full3:2 contain sizing fits390px/1100px without cropping/overflow. Redraw/save/reload preserves original/current appearance,resources,gold and belongings. Image bytes unchanged;sha256453c03a5f8ba9273e939c0f3195b835d269320885787ba4dd00a65baf5ba2255.

Verification:68 focused cases and36 browser checks pass (portrait4,Preeti4,Pri4,NPC24). All14 connected image assets decode;3 missing consumers remain,all permanent variants. Prior2283-case/165-suite broad runtime evidence remains the earlier checkpoint,not a fresh full rerun. No image generation,paid Cydonia call,worker change or publication. Preeti appearance/image review is complete locally. Evidence:verification/preeti-portrait-approved/results.json. General real-model prose correctness and final combined release/canon freeze remain open.

That flats proposal has now been owner-approved and implemented locally. Preserve one physical pair/one original player consciousness,the existing size7,restricted footwear senses/no outward speech or movement,and both approved worn/unworn images. US women’s sizing is now explicitly owner-approved,not inferred from Priya’s character shoe size. Black pointed-toe,low-heel,leather-like/lightly worn finish follows the existing visual references;exact material composition,lining/sole composition,mass and numerical object dimensions stay unspecified. No human body measurements,biological anatomy or new capabilities. Publication held pending the combined release;gym bunny proposal awaits review.

## Historical checkpoint — Preeti appearance before subsequent photo approval

Owner approved Preeti’s full24-field female-cat appearance:3years,9in at shoulder/withers,8lb,amber eyes,short soft black-and-white coat,white facial blaze,small pink nose,lean feline limbs,five forepaw digits including dewclaws,four hind digits,retractile claws,long black tail and no wings. Species-specific neutral anatomy/physiology remains distinct from human fields. No human-reference estimates or unsupported paw/limb/circumference/tail measurements. Only the standard offered female Preeti changes;Pri keeps10in/10lb/green eyes and his approved connected image. Independently owned cats retain their own appearance.

Both offered appearances now use separate approved sources. The shared refresh adapter updates only missing or known generic source fields,retaining current custom/altered values,resources,mastery,history,original player and belongings. Acceptance alone does not equip. Actual accept/enter,body-inspection worker projection,mobile/desktop,reload and damaged-resource release/re-entry pass for both cats. Verification:2283 named runtime cases/165 suites,60 focused cases and41 browser checks (NPC24,current body9,Preeti4,Pri4);simulated responses,no paid Cydonia call or worker change. General live prose correctness remains open.

Actual1536×1024 realistic full-body female-cat photo generated and displayed:assets/character-art-review/preeti-v1.png. **Subsequently owner-approved and connected locally;see current image-approval checkpoint.** Original source preserved;sha256453c03a5f8ba9273e939c0f3195b835d269320885787ba4dd00a65baf5ba2255. One image generation;tool price unreported.13 currently connected image assets decode;4 profile consumers remain missing (Preeti pending approval,three variants). Preeti image review is now complete locally;Priya flats object-appearance proposal is next. Publication and final combined release/canon freeze stay held. Evidence:verification/preeti-approved/results.json.

## Unpublished Pri actual-image approval and connection

Owner viewed Pri’s actual photo and replied **“Approved imaage”**. Exact1536×1024 image assets/character-art-review/pri-v1.png is now connected through pri-appearance.js and the existing Appearance/Character portraitMarkup. It displays once only for the currently entered standard male Pri. Acceptance alone,released bodies,Preeti and independently owned cats do not display it. Full3:2 contain sizing fits390px/1100px without cropping/overflow. Redraw/save/reload preserves image and original/current data,resources,gold and belongings. Image bytes unchanged;sha25616fc69df3faed47ac4ce760d73b8a4e73f6e31a66838c71766d9f076f5bc0f78.

Verification:62 focused cases and32 browser checks pass (portrait4,current-body4,NPC24);all13 connected image assets decode. The prior2277-case/164-suite broad runtime report remains the earlier checkpoint,not a new full rerun. Missing portrait consumers fall to4:Preeti and3variants;Dart remains shared-only. No image generation,paid Cydonia calls,worker change or publication. Pri appearance/image review is complete locally. Evidence:verification/pri-portrait-approved/results.json.

The subsequently approved Preeti appearance began as a complete24-field proposal retaining the small black-and-white female domestic cat. Those proposed3years/9in at shoulder/8lb/amber eyes and detailed regional anatomy are now owner-approved and implemented locally. No human-reference measurements or unsupported paw/limb/circumference/tail lengths. Preeti’s actual realistic photo is now generated/displayed and awaiting separate image approval before connection. General real-model prose correctness and final combined release/canon freeze remain open; publication held.

## Historical checkpoint — Pri appearance before subsequent photo approval

Owner approved Pri’s complete24-field male-cat appearance:3years old,10in at shoulder/withers,10lb,green eyes,short soft black-and-white coat,lean small domestic-cat build,feline muzzle/whiskers,upright ears,retractile claws,five forepaw digits including dewclaws,four hind digits,long black tail and no wings. No human-reference or unsupported paw/limb/circumference/tail measurements. Only Pri’s standard offered male body is changed; Pri and Preeti now have separately approved age/size/coat/eye records;independently owned cats retain their own appearance. Only two offered-cat forms exist.

Acquisition/entry use the approved male source record. Existing generic male records update only missing or known generic fields,retaining custom/altered anatomy,resources,mastery,history,original player and belongings. Acceptance still does not equip; current-body inspection uses the actual entered body. Actual accept/enter controls,existing worker projection,mobile/desktop,reload and damaged-resource release/re-entry pass. Verification:2277 named runtime cases/164 suites;53 focused cases;37 browser checks (NPC24,current-body9,Pri4). These use simulated responses; no new paid Cydonia call or worker change. General live prose correctness remains open.

The actual1536×1024 realistic full-body Pri photo was generated,displayed and subsequently approved/connected as assets/character-art-review/pri-v1.png. **Subsequently owner-approved and connected locally; see current image-approval checkpoint.** Original image preserved;sha25616fc69df3faed47ac4ce760d73b8a4e73f6e31a66838c71766d9f076f5bc0f78. One image generation;tool price unreported. All12 existing connected image assets decode;5 profile states still lack consumers (Pri pending approval,Preeti,three variants). Pri appearance and actual-image implementation are now complete locally; Preeti is the next review. Publication and final combined release/canon freeze stay held. Evidence:verification/pri-approved/results.json.

## Unpublished owner-approved Kibbles appearance and age4

Owner approved the complete male/female canine appearance and specified **4years old**,resolving the previously deferred age. Shared24-field records now include black/tan double coat,brown eyes,canine tissue,forepaw5digits including dewclaws,hindpaw4digits,breed-specific muzzle/ears and long bushy tail. Male25in at shoulder/77.5lb and female23in/60lb and both existing photographs remain. No human-reference measurements,guessed paw/limb/circumference values,new resources,needs rates,combat rules or capabilities. One persistent form and permanent name/gender selection remain; unassigned state shares age4/common anatomy without selecting sex,size or ear carriage.

Current-only body awareness carries approved age4/canine appearance through the existing worker projection. Original player age and untouched partial regions stay intact; reload/release/re-equip preserve saved identity and damaged resources without healing. Verification:2271 named runtime cases/163 suites;88 focused cases;41 browser checks (NPC24,current-body9,identity/body8). Both saved-identity submissions and existing photographs are exercised at390px/1100px. All12 connected image assets decode;5 other profile states lack consumers. The broad rerun also reconciled an obsolete Stats test that still expected Erin’s replaced portrait. No image generation,paid Cydonia calls,worker change or publication. Evidence:verification/kibbles-approved/results.json. General live prose correctness and final combined release/canon preparation remain open.

The subsequently approved Pri appearance began as a proposal retaining the small black-and-white domestic cat and proposes3years,10in at shoulder,10lb,green eyes and species-specific regional details. Those new values are now owner-approved and implemented locally; the actual photo is generated/displayed and awaits separate image approval before connection. Preeti remains the other,female offered cat; no third cat form.

## Unpublished Erin full-body portrait approval and connection

Owner viewed the generated full-body Erin photo and replied **“Approved!”**. The exact1024×1536 PNG is now connected locally through index.html portraitMarkup on the existing Appearance/Character references. Full2:3 proportions use contain sizing without cropping at390px/1100px. Redraw/save/reload keeps one image and preserves player appearance,resources,inventory,equipment and gold. Partial/released Erin does not display the completed-form photo. The old legacy JPG remains archived unchanged; its runtime consumer now uses the approved full-body PNG.

Verification:22 focused cases and31 browser checks pass (portrait4,NPC24,current-body3); all12 connected assets decode. Prior2,267 runtime cases/162 suites remain the previous broad checkpoint,not a new full rerun. No image regeneration,paid Cydonia call,worker change or publication. Evidence:verification/erin-portrait-approved/results.json. Erin appearance/image review is complete locally. The following Kibbles proposal checkpoint is now superseded by its owner-approved age4 implementation: existing male25in-at-shoulder/77.5lb and female23in/60lb,one-time saved identity and both existing portraits stay; proposed black/tan double coat,brown eyes,species-specific paws/forelimbs,muzzle,ears and tail await review. Exact age remains explicitly deferred; unsupported measurements stay unspecified and never use the human matrix. Kibbles’ subsequent full appearance approval and age4 are implemented locally as recorded in the current checkpoint. General real-model prose acceptance and combined release/canon preparation remain open.

## Historical checkpoint — Erin appearance approval before subsequent photo approval

Erin’s complete24-field appearance is approved and implemented locally. Existing5ft4/114lb/high arches/green eyes/long copper-red hair/athletic full-bodied frame remain; approved additions include US women6 feet,DD cup,light skin and the reviewed regional details. Shared measurements:waist26in,hips36.5in,under-chest29.5in,chest33.5in,shoulders14in,arm21.5in,inseam29.5in. Exact age remains unspecified. Settled regions update at the existing milestones; unreached regions and the original player baseline stay intact. Current body/grooming/cursed-lip overlays and actual inventory/wait request projection are verified. No stage timing,mastery,control,needs or resource changes.

Runtime-only checks pass2,267 named cases across162 suites.38 browser checks pass (NPC24,current body9,inventory/wait2,Erin phase/inspection/grooming/reload3); all12 connected images decode. A new1024×1536 realistic full-body portrait was generated and displayed for review; **subsequently owner-approved and connected locally; see current portrait checkpoint**. The existing portrait stayed connected at that checkpoint; the approved full-body PNG is now connected. Five other profile-consumer gaps remain Pri,Preeti and the three variants; Dart stays shared-only. No paid Cydonia calls or worker changes. General live prose acceptance and final release/canon freeze remain open; publication held. Evidence:verification/erin-approved/results.json. That image review is now complete; Kibbles is the next full-form proposal.

## Current repair status — 2026-11-21

**Not a complete acceptance pass.** Worker request-handoff-v11 / 47b0852 remains deployed and configured through the original endpoint. Public client stays v1.0.136; game, UI and appearance changes remain local and held. No further worker deployment occurred in this pass. Existing model, sampling, credentials and allowance settings are unchanged.

The prior full checkpoint passed **2,247 named cases**. Current runtime-only regression passes **2,262 cases** across161 suites; publishing/canon verification remains pending as detailed below. Current browser checks pass6/6 Eve avatar,24/24 NPC alignment,9/9 current-body and2/2 Eve navigation; prior other portrait/creation/animal checks retain their earlier scope. The earlier repair browser sweep passed28/28 after two obsolete mock-contract fixtures were corrected; that earlier sweep is not a new full browser rerun of this creation integration. Original failure evidence is preserved. These automated/simulated passes do not prove live model accuracy.

Real Cydonia testing continued through fresh ordinary-UI creation/travel/shop/payment/reload/help and independent NPC/transformation fixtures. Payment charged six gold exactly once and persisted. A separate itemized-order writer check preserved one unpaid coffee and no invented candy. Charity's hallway permission and permanent suit warning were delivered after one correction; corrected Nadia H_W office replies retained Dart's recorded facts. Priya chose conversation, so no optional offer or entry was forced. Transformation checks exposed and repaired a contradictory outdoor/corridor source description, but later prose still invented unrecorded dimensions; the latest dimension-specific writer diagnostic passed its checks. **General prose correctness and full continuous-play acceptance remain open.**

The conserved repair ledger records **156 submitted calls**, known settled **$0.24172256**, and **$0.09136 retained for the historical unreadable request**. There are no active paid requests at this checkpoint; the earlier external $0.052984 production reservation is untouched. Since the prior 109-call checkpoint, 47 requests settled for $0.07341794. The test money ceiling remains $0.50; it was not increased.

The NPC/form appearance alignment is implemented locally for18 profile states in the same24-field order. The source-backed catalogue preserves exact details and raw controller inputs, marks unknowns and inapplicable structures explicitly, uses the human reference only with supported inputs, and updates the existing NPC/public/current-body consumers. Owner confirmed38/36/42 as variant under-chest; approved cup differences give chest42/40.5/47.5in. Exact waists22/24/20 and hips38/36/42 remain; their reference discrepancies are flagged. At the initial alignment checkpoint, missing portrait consumers were listed for10 profile states (now9 after Richard’s approved connection); approved Charity/Tits assets are unwired, Dart is shared-only, and unassigned Kibbles retains its existing female main fallback. At that checkpoint, all7 connected image files decoded (now8 including Richard). Full-body inspection now excludes unrelated venue/property/routine context while retaining requested facts. Verification passes2,247 named cases/160 suites and40 browser checks (creation17, NPC alignment14, current body9). At that initial alignment checkpoint, no paid model calls, worker changes, image connections, publication or bulk player-save rewrite occurred. Richard’s later approved image connection is recorded below. General Cydonia prose acceptance remains open. Detailed per-profile changes, unknown measurements and images: NPC-FORM-APPEARANCE-ALIGNMENT.md and verification/npc-appearance-alignment/results.json.

Latest catalogue correction: only two offered cat forms exist—Pri (male) and Preeti (female). Removed the erroneously counted unspecified placeholder; total is18 profile states, now9 without portrait consumers after Richard’s approved connection. Focused checks pass10 alignment cases,30 cat-controller cases and14 browser checks; no new full regression or paid call. Evidence:verification/cat-offer-correction/results.json. Richard’s complete appearance and actual portrait are approved and connected locally.

Richard’s complete24-field appearance is owner-approved and implemented locally, including authored40in chest and generated Build. Dimensions:waist30.5in,hips38.5in,under-chest34.5in,chest40in,shoulders17in,shoulder-to-wrist24in,inseam33.5in. Runtime-only regression passes2,248 cases across160 suites;14 NPC integration browser checks and4 approved-Richard browser checks pass, with no real Cydonia calls. The publishing/canon verification stopped before suites because the current edited Bible differs from the frozen old-version release; that gate remains intact until batch release preparation. The separate runtime suite does not constitute release verification. At the earlier appearance checkpoint, the portrait was generated and displayed awaiting separate approval. That approval and local portrait connection are now complete as recorded below; no worker change or publication.

Richard’s actual portrait was displayed, owner-approved and connected locally to his present character panel.60 focused cases and18 browser checks pass (4 portrait,14 NPC integration); all8 connected assets decode. Portrait keeps full2:3 proportions at390px/1100px, survives redraw/save/reload without duplication/data changes, and hides when Richard is absent. After Richard’s connection the catalogue had9 profile states without portrait consumers; now8 after Daniel’s connection. No new image generation, Cydonia calls, worker change or publication. Richard review is complete locally. Record reconciliation also restored his already-approved flat abdomen in the structured field;11 alignment cases pass again. Daniel’s subsequently approved complete24-field appearance is now applied locally. His40in chest is generated by the revised shared calculator. Actual portrait image approval and local connection are now complete as recorded below.

Daniel’s complete24-field appearance and portrait direction are owner-approved and implemented locally. His weight is185lb. Shared pectoral-girth-v2 now uses small/medium/large torso allowances3/4/5in at the reference, scaled by the existing girth formula; medium produces his approved40in chest with35.5in under-chest and no individual override. Exact authored values (including Richard40in), cup differences, nearest-half rounding, ±2in review bounds and confirmed player records are preserved. Runtime-only regression passes2,252 cases/160 suites;43 browser checks pass (creation18, NPC16, current body9). Actual worker projection receives Daniel chest facts under his identity; current-body checks still exclude superseded transformation/cursed-item states. No paid Cydonia calls or worker changes. At that checkpoint Daniel’s portrait awaited separate approval; the owner has now approved it and the local connection is verified below. All changes stay local; publication held. General Cydonia prose acceptance and final release/canon preparation remain open. Evidence: verification/daniel-approved/results.json.

Daniel’s actual portrait is now owner-approved, connected locally and verified:55 focused cases (alignment12,department25,office batch18),4 portrait browser checks and16 NPC browser checks pass. All9 connected image assets decode;8 profile states still lack portrait consumers. Full-body2:3 sizing fits390px/1100px, redraw/save/reload keeps one image and player data, and the image hides with the unavailable Daniel panel. No image regeneration, paid Cydonia calls, worker changes or publication. Daniel’s appearance/portrait review is complete locally. That Nadia proposal has now been owner-approved and implemented locally as recorded below. Proposed dimensions:waist27.5in,hips38.5in,under-chest31in,chest34in,shoulders14.5in,arm22in,inseam30.5in. Evidence:verification/daniel-portrait-approved/results.json.

Nadia’s full24-field appearance is now owner-approved and implemented locally through nadia-appearance.js and shared catalogue consumers. Approved130lb/Ccup generate waist27.5in,hips38.5in,under-chest31in,chest34in,shoulders14.5in,arm22in,inseam30.5in. Pale skin propagates to all relevant regions; established identity, face/hair/eyes and slender/shapely build remain. Existing approved Nadia/Dart portrait and Dart controllers remain unchanged.76 focused cases pass (alignment13,marketing28,integration14,household12,daily5,continuity4);27 browser checks pass (NPC18,current body9), including actual panel and existing-worker projection of her requested measurements, with current-body/stale-state checks intact. All9 connected images decode;8 profile states still lack portrait consumers. No paid Cydonia calls,image generation,worker change or publication. That Priya proposal was subsequently approved and implemented locally as recorded below. Evidence:verification/nadia-approved/results.json.

Priya’s complete24-field appearance is now owner-approved, implemented and verified locally through priya-appearance.js and shared catalogue consumers. Exact27years/5ft2.5in/115lb/tanned skin/dark-brown hair/Bcup supersede prior unspecified values and approximate-height-only status. Shared reference generates waist26.5in,hips35.5in,under-chest30in,chest32.5in,shoulders13.5in,arm21in,inseam29in. Established petite/slender build,delicate features,dark-brown eyes,flowing waves,natural Indian-accented voice and approved portrait remain.153 focused cases pass (alignment14,Priya26,household18,visits8,daily17,cat30,flats40);29 browser checks pass (NPC20,current body9), including panel measurements and speaker-specific existing-worker fact projection. Player state,existing cat/flats rules and all9 connected images remain;8 profile states still lack portrait consumers. No paid Cydonia calls,image generation,worker change or publication. That Charity proposal was subsequently approved with actual39/exact5ft6/exact122lb/freckles and connected portrait as recorded below. Coverage/mask/quest systems stay deferred and unchanged. Evidence:verification/priya-approved/results.json.

Charity’s complete24-field appearance is owner-approved and implemented with revised actual age39,height exactly5ft6,weight exactly122lb and freckles. This supersedes older apparent-mid-thirties/unknown chronology and approximate height/weight. Shared reference generates waist28in,hips35.5in,under-chest30in,chest33.5in,shoulders15in,arm22in,inseam30.5in withDcup. Freckles are recorded alongside subtle smile lines,with density/precise placement unspecified. Her existing owner-approved photograph is connected locally unchanged,with co-presence gating,responsive2:3 sizing and redraw/save/reload checks.2,255 runtime cases/160 suites and35 browser checks pass (NPC22,current body9,portrait4);84 focused checks also pass. A missing appearance-topic mapping was corrected so freckles/complexion questions receive recorded face facts. All10 connected image assets decode;7 profile states still lack portrait consumers. Player state and mask/coverage/quest controllers remain unchanged. No image generation,paid Cydonia call,worker change or publication. That Tits proposal was subsequently owner-approved with exact5ft3 and135lb confirmed; appearance and portrait connection are implemented locally as recorded below. Evidence:verification/charity-approved/results.json.

Tits’s complete24-field appearance is owner-approved,implemented and verified locally. Exact5ft3 and135lb confirmed; age26,Fcup,US women6 and the full regional proposal are applied. Shared reference generates waist28.5in,hips40in,under-chest32in,chest37.5in,shoulders13.5in,arm21in,inseam29in. Established distinctive face/hair/eyes,pink nail variations and external fragrances remain. Prior approved portrait connected unchanged,only at her actual counter,with full2:3 proportions,390px/1100px layout,reload and absence checks.2,256 runtime cases/160 suites and37 browser checks pass (NPC24,current body9,portrait4),including her outgoing requested appearance facts. All11 connected images decode;6 profile states lack image consumers (Eve,Pri,Preeti,three variants); Dart is shared-only. Existing player state,retail,speech,consent,loans and routines are preserved. No paid Cydonia call,new image,worker change or publication. That Dart proposal was subsequently approved and implemented locally as recorded below. Evidence:verification/tits-approved/results.json.

Dart’s full24-field canine appearance is owner-approved and implemented locally:4years,28in at shoulder/withers,82lb,black/rust coat,brown eyes and species-specific regional structure. Five forepaw digits include dewclaw; four hindpaw digits. Ear cropping and tail length/docking remain unspecified. No human matrix,cup/girth estimates,new speech,action permission,ownership or need-rate changes. Existing shared Nadia/Dart image remains; no standalone image added. Compact approved animal facts now accompany existing Dart recorded/animal-plan narration only during actual co-presence; actual Observe shortcut and existing-worker projection verified. Player body remains separate. NPC public Age label is species-neutral; human creation18–90 restriction remains. Custom surface-colour inheritance now carries the custom text as well as selector.2,257 runtime cases/160 suites and37 browser checks pass (NPC24,current body9,animal narration4); all11 connected images decode,6 profile states still lack consumers. No paid Cydonia call,image generation,worker change or publication. The earlier silver-haired corporate-uniform proposal for Eve is superseded by the owner blue-light pixie/suit/barefoot revision below. No physical body,mass,physiology or human reference; existing Spire/Central Hub projection geography and remote mode remain. Eve’s revised portrait has since been generated/displayed for review below; actual image approval and runtime integration remain pending. Evidence:verification/dart-approved/results.json.

Owner revised Eve’s visual design to barefoot size5 feet,bare hands,no gloves,a futuristic one-piece latex-like suit,short pixie hair and pixie-like face,all made of digital blue light with Tron female-guard styling. US women5 is used as the visual sizing convention. This supersedes the silver shoulder-length hair and corporate jacket/trousers/gloves/boots proposal. Revised24-field draft validates; actual1024×1536 portrait generated and displayed,awaiting separate image approval. Review asset:assets/character-art-review/eve-blue-pixie-v1.png. That design-preview checkpoint changed no runtime; current local appearance/image integration follows below. Worker and publication remain unchanged. Existing nonphysical physiology and Spire/Central Hub projection scope remain. Evidence:verification/eve-blue-pixie/results.json.

Eve’s revised full24-field avatar and actual displayed portrait are owner-approved,implemented and verified locally. Her adult female-presenting digital blue-light avatar has short pixie hair,a pixie-like face,cyan eyes,a futuristic latex-like one-piece suit with cyan circuit seams,bare hands and bare size5 visual feet (US women reference). Description is shared by the catalogue,existing NPC help-channel avatar card and outgoing context. Visible digits/nail outlines are projection shapes; no biological skin,organs,mass,needs,inventory or human-reference measurements. Genital/physiology fields remain inapplicable. The approved portrait is unchanged,displayed as a reference,with explicit remote/no-local-hologram status outside the existing Spire/eight-Central-Hub projection areas. Existing help and travel controls remain.2,262 runtime cases/161 suites and41 browser checks pass (avatar6,NPC24,current body9,navigation2). All12 connected assets decode;5 profile states lack consumers (Pri,Preeti,three variants); Dart remains shared-only. No paid Cydonia call,new image,worker change or publication. Erin’s subsequent full appearance and actual full-body image approvals are implemented locally. Source height/weight,high arches,identity,23-stage progression,mastery/heels/release and needs remain; approved US women6/DD/light skin details appear only in reached regions. Exact age remains unspecified. Current verification is recorded in verification/erin-approved/results.json. Evidence:verification/eve-approved/results.json.

Evidence and remaining limits: verification/request-handoff-repair/continuous-v11-review.md and continuous-v11-results.json. Earlier checkpoints below are historical and do not override this deployment/accounting status.

## Historical checkpoint: Active repair ledger — not accepted or published

Use AI-REPAIR-LEDGER.md for current work, verified limits and remaining dependencies. The local worker repair is undeployed; old-worker real trials still failed offer/result and factual consistency. Local controller/mocked browser passes do not close real-provider acceptance. Selected-Eve navigation and additional menu-result handoffs have local/browser repairs. Code-preview approval was withdrawn; production deployment remains separate.

## Historical checkpoint: Current local candidate — request interpreter and grounded outcomes

Implemented, not submitted or published. The combined roleplay/action decision is replaced by a dedicated structured interpretation pass, existing controller execution and a separate ordinary-prose pass. No MCP migration or model change is required. The old lost-dialogue parser failure is fixed. Stop variants reach the AI route; the shared parser also treats timing words as timing with AI off. Evidence-scoped modality checks preserve hypotheticals, negation, privacy and consent boundaries. Actual witnessed owned canine transitions update existing NPC knowledge without granting a relationship or permission.

Priya's host/guest roles, cat choice IDs and completed entry are explicit. Private resistance focuses on the original player and opposing feline instincts; irrelevant external NPC names, opaque form IDs and needs are excluded from that narration task. Milestones keep a known direction category, not an original restoration copy; worn items and stage chronology remain authoritative.

Verification: 2,077 automated cases and 32 simulated-transport browser checks pass. The latest real interpreter matrix passed 11/11; real varied-wording UI checks passed postponement, acceptance, stop, reload, hypothetical/actual gifts, menu contact and Nadia's watch. A provider preflight failure invalidated dependent cat checks; a separate real choice/entry sequence passed. Full prose-quality acceptance remains OPEN: samples still invent props, thoughts or extra scene detail. Do not convert successful controller checks into a blanket claim that all dialogue is correct. About $0.542 additional shared allowance was used during repair testing; the earlier $0.052984 ambiguous reservation is unchanged. No owner saves or credentials are in the evidence.

See NPC-ACTION-BRIDGE-REVIEW.md and verification/request-interpreter-v2/. Public client stays v1.0.136; worker stays v1.0.135. Form Repository/staff work is excluded. The separate Eve directional-routing issue remains open. No work continues after this review handoff.

## Earlier checkpoints (historical)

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

## Pending next release — Dev recovery tool

Owner approved local integration after reviewing the v1.0.135 recovery package. Dev → Return to human at Central Spire requires confirmation, operates on a copied save and preserves recorded identity, possessions, earned progress, resources and time. It interrupts form restraints, unfinished stays and encounters without completion rewards. Pending action-bridge work is cancelled while completed receipts remain. Unrelated illness is not cured. Normal gameplay reversion and binding rules remain unchanged.

Review correction: recovery now closes the actual private encounter controller for offered, escorting, active and shared-rest states, revokes its room invitation and schedules Tits’s return to the counter. Ending only the continuity record left an interrupted escort stuck in D. A regression covers all four states.

Not published. No Form Repository/staff changes. The independently reported Eve-help/“go north” routing defect remains a separate pending repair; this tool update does not claim to fix it. Real Cydonia validation remains open.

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

## v1.0.133 publication complete

UI-only release `6c28334` is live and publicly verified. Pages run44836651593 succeeded. Both live browser suites pass; exact published gameplay files, frozen Bible and excluded Repository/Worker baseline files match. No unpublished Repository, staff or dialogue follow-up changes are included. See releases/v1.0.133-release-summary.json.

# v1.0.133 UI-only release candidate

# v1.0.133 — UI and help cleanup

Scope: mobile quick-reference layout, player-facing room names, Journal navigation and AI-off Eve help only. No Form Repository implementation, staff profiles/controllers, feeding, ownership, security, arousal, AI Worker or other gameplay changes.

- At390×844 quick-reference controls size to their wrapped contents. Live Feed heading does not cover Help.
- Remove redundant Location and Quests controls below the header; retain the location/interactions popup and five regular header controls.
- Place Journal then Power after Items, ahead of Settings and Dev. Journal shows Active Quests with existing objectives/rewards, Available Quests where applicable, and Completed Quests. Text access uses the same Journal navigation.
- Hide internal room-letter prefixes in Cherished Touch and Burke’s layouts without changing room IDs, routes or permission checks.
- Eve explains actual Stamina recovery moves and the absence of a general outside-combat refill command; no recovery mechanics change.

Unpublished Form Repository and Lee work remains outside this release. Existing v1.0.132 repository references remain unchanged. Earlier release evidence and frozen canon remain intact.

Publication validation completed; records below retain the prepared scope. Prior checkpoints below are historical.

## v1.0.132 — published and publicly verified

Burke’s ten matched day/night headers and virus developer controls are live. Runtime `3daf221cc6f327d97cd6e9a367effc6860c66679`; Pages run44811674993 and Worker build succeeded. All1,985 automated cases, seven local browser checks and four public artwork/debug checks pass. All239 compared public files match, including ten images and frozen Bible/manifest. Worker reports1.0.132/configured. Initial deployment-timing and image-download harness checks passed on rerun; see releases/v1.0.132-release-summary.json. No owner saves or paid narrative calls. D17 artwork is complete; D10 Wet Lily/Tits’s apartment layouts remain deferred. Next owner-directed build: Form Repository. Earlier local/pending checkpoints below are historical.

## v1.0.132 — owner-authorized publication underway

Burke’s ten day/night headers and developer infection/incubation/progression/cure controls are approved for publication. Local1,985-case and four-browser-check evidence passes; release verification is running. D17 is complete locally; Wet Lily/Tits’s apartment design remains deferred. Form Repository is next after publication. See BURKES-ART-AND-VIRUS-DEBUG.md; earlier pending checkpoints are historical.

## Historical checkpoint: Current local work — Burke’s headers and virus developer controls

Ten photorealistic day/night storefront/room headers and explicit infection/incubation/progression/cure QA controls are implemented locally. Broad regression:1,985 cases and four browser checks pass. D17 artwork is complete locally; developer infection/incubation/progression/cure controls are verified, including reload and immediate final-sleep controls. See BURKES-ART-AND-VIRUS-DEBUG.md. Public release remains v1.0.131; nothing new published. Wet Lily layouts/Tits’s Unit1 remain explicitly deferred.

## v1.0.131 — published and publicly verified

All23 reviewed implementation groups are published. Runtime `d4534e1b22b0680bf5c45c62b88afff8413a6295`; Pages run44806977905 succeeded and Worker build succeeded. All1,977 automated cases, eight local browser suites and four public browser suites pass. All225 compared public files match, including canonical/frozen Bible and integrity manifest. Worker health reports1.0.131/configured. No paid model calls or owner saves. See releases/v1.0.131-release-summary.json. Deferred work remains in DEFERRED-SYSTEMS-TRACKER.md; earlier pending checkpoints below are historical.

## v1.0.131 — release candidate verified, deployment pending

Owner-authorized23-group release:1,977 automated cases and eight browser suites pass. Directed speech scoring was corrected and fully retested. See releases/v1.0.131-release-summary.json and NEXT-RELEASE-SYNOPSIS.md. Deferred scope remains in DEFERRED-SYSTEMS-TRACKER.md. Public verification will be recorded separately; no paid model calls or owner saves. Earlier local-only status below is historical.

## v1.0.131 — owner-authorized release preparation

Owner authorized publishing all23 reviewed implementation groups, including neutral vocabulary documents. NEXT-RELEASE-SYNOPSIS.md lists scope; DEFERRED-SYSTEMS-TRACKER.md lists exclusions. Local evidence:1,976 automated cases, full AI-off contact-to-carrier and text/menu browser checks. Version/canon/release verification and deployment are underway; this heading does not claim publication. Older pending/unfinished checkpoints below are historical.

## Historical checkpoint: Current review indexes — unpublished

See [Deferred systems and decisions](DEFERRED-SYSTEMS-TRACKER.md) for the active backlog, revisit triggers and superseded items, and [Next-release synopsis](NEXT-RELEASE-SYNOPSIS.md) for the full candidate since public v1.0.130. Historical unfinished checkpoints below are not the current backlog. Publication remains on hold.

## Unpublished — carrier gains, milestones and live Appearance cleanup

Active carriers now receive double positive arousal gains through shared runtime paths, including passive effects, NPC encounters and rolled combat gains. Combat rolls and standard combat rules remain unchanged. Transformation stages use concrete recorded appearance descriptions, highlighted live entries and a durable list under History. The redundant live Appearance expander is removed. Ordinary carrier affinity and text/menu shared-item refusals remain enforced. See CARRIER-GAINS-AND-MILESTONES.md for rules and verification scope. 1,976 automated cases and focused encounter/Appearance browser checks pass. The final AI-off typed contact → 72-real-hour incubation → fourteen stages → sleep → carrier browser run passes, including milestone retrieval after 200 routine messages and reload. Five text/menu carrier-refusal checks pass. Nothing published.

## Unpublished correction — Priya’s end-of-date kiss

The owner clarified that the +10 first-date kiss is offered at the end of the date. Reaching +10 early does not trigger it: all thirty shared minutes must finish, then the offer is made if the net date gain qualifies. Accept/decline remain optional and require actual co-presence. Verified with real typed relationship gains, the full date clock, shortcut/text acceptance and reloads. Ambient conversation no longer clears a recorded boundary used by the pressure rule. All 1,954 automated cases, the six relationship browser checks and the dedicated date-kiss browser checks pass. Nothing published.

## Unpublished — universal relationship interactions and preferred gifts

Implemented the owner-approved shared relationship template for current/future NPCs through the existing stable-player/entity ledger and actual hearing/dialogue controllers. Contextual interest follow-ups, personal sharing, shared media, considerate kindness, specific compliments, dismissal, pressure after an actual boundary and broken accepted commitments have saved outcomes and repetition protection. Actual preferred gifts transfer owned items; Priya crystals, Erin fox items, Charity rose/mint-chocolate-chip items, Daniel wine and Tits’s established gifts are supported. Tits’s +5/reset and other existing character rules remain intact. The real typed Priya date reaches +10 and offers an optional kiss. Text/shortcut gifts, history, body/presence guards, future actor registration and old-save scores are verified.

**1,954 automated cases and six new browser checks pass**, plus Room D and fluid-contact browser regressions. See UNIVERSAL-RELATIONSHIP-INTERACTIONS.md, UNIVERSAL-RELATIONSHIP-COVERAGE.md and verification/universal-relationships-summary.json. No owner saves or paid model calls. Nothing published; v1.0.130 and its frozen Bible are unchanged. Older checkpoints below are historical.

## Unpublished — sleeping contact and overnight encounter continuity

Implemented actual shared-sleep/direct-contact detection and regional doubled drying, documented reproducible math, and preserved standard sample freshness and thresholds. Nighttime routines no longer redress or move Priya/Erin/Tits during accepted encounters or overnight rest; native morning routines resume afterward. Automatic Tits illness advice is once per stable player across reloads and action families; explicit follow-up questions remain available. 1,909 automated cases, sixteen sleeping-contact cases, ten native routine cases and seven sleeping browser checks pass; ingestion/kissing browser regressions also pass. See SLEEPING-CONTACT.md, ENCOUNTER-ROUTINE-CONTINUITY.md and verification summaries. Nothing published.

## Historical checkpoint — sweat-contact calculation before sleeping-contact implementation

Calculated exposed vs proposed2x pressed-skin drying. Twenty minutes activity yields35 exposed drying minutes or70 under the proposed regional occlusion rule, making60 continuous minutes possible in the latter. That checkpoint is superseded by implemented SLEEPING-CONTACT.md. Fixed new sweat failing to start an already active contact timer;18 contact cases and existing exposure/kissing/browser checks pass. See PERSPIRATION-DESIGN.md and verification/sweat-transmission-math.json. Nothing published.

## Unpublished — typed fluid ingestion/contact wired

Tits’s approved public saliva/sweat requests now resolve through actual warnings, choice, willingness, regional fluid state, live-clock exposure and feed metadata. Private genital-fluid requests require an accepted private encounter and actual source. Separate contamination-point ingestion windows, stop/withdraw controls and legacy interval migration are wired. Other NPC policies, private transport and new genital-fluid/injury production are outside this implementation. 1,881 automated cases and eight new browser checks pass, along with existing kissing and language browser checks. See FLUID-CONTACT-INTERACTIONS.md and verification/fluid-contact-summary.json. Nothing published.

## Unpublished — separate checks for concurrent contamination points

Each qualifying exposure point rolls separately, including simultaneous thresholds; the first failure begins incubation and suppresses every later exposure roll. Renewed-contact qualification is now source/route/site-specific, preserving shared difficulty escalation. Focused tests cover simultaneous passes, early infection, reload suppression and a newly started different route retaining its own threshold. Full verification recorded in verification/concurrent-exposure-summary.json. No publication or new natural-language ingestion triggers.

## Unpublished — regional body sweat implemented

Canonical clock/travel and per-minute NPC schedulers now persist regional body sweat, inactivity drying, local qualitative visibility, garment moisture/soiling and shared Priya-flats sensory moisture. Shoes are exempt from sweat soiling and hamper access. No new ingestion triggers, NPC advice or publication. See PERSPIRATION-DESIGN.md and verification/perspiration-summary.json. 1,861 automated cases and eight targeted browser checks pass; existing kissing/language browser checks pass.

## Historical design checkpoint — superseded by implemented perspiration

Recorded the owner’s hidden numeric perspiration score and locally observable50+/dripping100 descriptions, without automatic comments or rest advice. Body-region and garment effects are location-specific. See PERSPIRATION-DESIGN.md for approved exertion timing, remaining region/decay details and proposed clothing-soiling probabilities. Runtime integration is unfinished.

## Unpublished — clinical fluid vocabulary

Added the owner-approved clinical fluid names and contact-record field definitions to the neutral wording reference. Existing authored `explicit_adult` classification and non-graphic encounter summary remain. Reference-only change; no runtime payload, transmission rules or action routing changed. JSON and required vocabulary validated.

## Unpublished — neutral scene wording reference

Added `explicit-action-types/neutral-scene-wording.json` and indexed it in the shared library: neutral verbs, chest/contact terms, general posture labels, modifiers, statuses and short authored-tone summaries. This is reference data only; no new commands, NPC permissions or transmission triggers. JSON and index references validated.

## Unpublished — kissing vocabulary and rolling contact

Tits’s text-driven kissing now includes warning/confirmation, actual acceptance and work interruptions, stop/resume, neutral feed metadata and twenty contact minutes in a rolling two-game-hour window. Each minute expires individually. See KISSING-INTERACTION.md for scope and verification. 1,846 automated cases, seven kissing browser checks and eight language browser checks pass. Published v1.0.130 and its frozen Bible remain unchanged.

## Unpublished — shared lexicon and structured language intents

39 action families and113 shared examples now connect the parser and Eve’s suggestions. Action, desire, quoted speech and purpose clauses are distinct. Actual pathing/body/ownership/participant restrictions and controller live-feed results remain authoritative. 1,834 automated cases and targeted browser checks pass locally, including actual flats restrictions, Dart’s reciprocal sniff and serialized AI context. See ACTION-LEXICON.md, LANGUAGE-INTENT-RECOGNITION.md and verification/language-lexicon-summary.json. This checkpoint is superseded for kissing by KISSING-INTERACTION.md; additional body-target vocabulary remains owner-led. Nothing from this follow-up is published.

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

## Historical checkpoint: Current local Charity65/35sales accounting

Owner approves65percent supplier/35percent Charity, applied to actual paid merchandise totals after existing discounts/bundle prices. Checkout now records each settlement once; Charity’s35percent transfers to her personal account and65percent remains in the till backing supplier payable. Gross revenue is separate. Exact hundredth-gold accounting retains fractional shares. Daily700base income and player wages remain independent; no customer price change or extra upfront supplier debit.

Final regression1579cases/93suites and isolated retail browser checks pass. Evidence: audits/CHARITY-SUPPLIER-SPLIT-VERIFICATION.json. Owner also records future paid grocery/care favor quests for trusted players; eligibility/reward/funding details remain to design in deferred quest work. Physical courier fulfillment, source-shop household prices and actual supplier remittance are still pending. Not published; no owner saves or paid provider calls.

## Historical checkpoint: Current local Charity household integration

Owner-authorized system connections are implemented locally: finite shared pantry/care, actual player/NPC servings, NPC-owned garment custody through existing equipment, laundry, connected rest/care through the existing autonomy scheduler, room UI, staffing and700gold/day personal base-income ledger. Temporary Charity role preserves player ID and cannot reveal/access the hatch. Personal rooms carry the approved floral/rose atmosphere. See CHARITY-HOUSEHOLD-INTEGRATION.md.

Final regression1575named cases/93suites and11isolated browser checks pass. No paid model or owner save used; no publication. Deferred limits: actual mask quest/rewards, authoritative multiplayer/offline world simulation, production household delivery prices/fulfillment and sales net-profit settlement. Actual participant/ordinary-coverage hooks are implemented; no public lock-start control or implied live quest. Evidence: audits/CHARITY-HOUSEHOLD-INTEGRATION-VERIFICATION.json.

## Historical checkpoint: Current Charity template review and complete-profile preservation

Completed twelve-section source/design review: CHARITY-TEMPLATE-COMPLETION-REVIEW.md. Prior inconsistent checkpoints are archived, not current rules. Major missing runtime work is ordinary household item/need fulfillment, autonomous routines, offline/customer staffing/payroll and lasting sourced report memory; approved mask quest remains deferred. Settled thresholds, hours, stats, wardrobe, stock and rotation are not reopened.

Review reproduced a real defect from recent dossier growth:4592assembled characters clipped to3200, losing permissions/prices. Owner directs preserving full authored detail. Removed silent per-dossier/voice cuts from registered NPC/saved-form frontend paths and backend packets; kept complete Charity portrayal and excluded the automatic city directory from her intentionally limited knowledge. Current4303-character Charity profile survives intact to provider messages. Long profiles preserve tail facts; whole-request model overflow rejects before paid generation/allowance reservation rather than silently truncating. Public/private filtering remains. No unlimited-context or implemented retrieval claim.

Focused Charity10cases, AI-context suite (including long actor/form paths) and backend52cases pass. Worker bundle regenerated. See audits/CHARITY-TEMPLATE-GAP-REVIEW.json. No actual provider generation, owner save, fresh broad/browser suite or live deployment verification. Changes remain local/unpublished.

## Historical checkpoint: Current development — approved rarity budgets and profile rebalance

Owner approves45/55/65/75/85base budgets and10per-stat cap, then authorizes rebalancing existing authored NPC/form profiles. Richard, Daniel, Nadia, Priya, Erin, Kibbles and offered cat now total45(Common); Charity totals75(Epic). Shared versioned migration preserves previous attribute records and relative earned differences under the base cap; player originals, resource damage, mastery and relationship state are preserved. Profiles retain mental/physical specialties. **1498cases across91suites pass**, and an isolated browser check confirms eight runtime profiles,10base/+1jewelry=11effective combat and unchanged synthetic-save resources/inventory/gold. No provider calls. See `audits/RARITY-PROFILE-REBALANCE-VERIFICATION.json`. Development only, not published. Charity’s coverage/bleed quest remains deferred.

## Third-shift bleed clarified; Charity Epic/Mental

Hourly residual appearance changes accumulate while wearing the mask in the third shift and persist after removal until cosmetic restoration; no off-mask progression clock. Private Charity-like inner commentary may lead to easily resisted compulsion near hour6. Attributes transfer one-for-one per2hours toward Charity strengths without changing the player’s total or equipment bonuses. Charity herself is Epic/Mental (engine budget60), not a free Epic-stat transformation. Definition records rarity/specialty/apparent age, but exact stats/resistance mechanics remain draft and no bleed controller is implemented. Proposed hours1–7 facial order and unresolved restoration scope/clinic spelling are recorded in CHARITY-COVERAGE-DESIGN.md.

## Third consecutive Charity shift — bleed design direction pending clarification

Owner approves ordinary per-shift settlement/counting and no arbitrary chain cap, but introduces identity/appearance/attribute bleed starting with the third consecutive coverage period. Working cadence:1point transferred toward Charity’s strengths per2hours;1residual cosmetic detail perhour, eyes then hair/direct-mask features. Removal timing/persistence/agency and exact notice event remain unclear; no implementation or save mutation. Current source confirms Charity has no finalized numeric stat profile; Erin’s resolver normally substitutes rather than rewrites base stats. See CHARITY-COVERAGE-DESIGN.md.

## Charity stock baseline / mint chocolate chip preference approved

Owner approves one-week backup food/care stock and two distinct work outfits; adds one half-gallon mint chocolate chip ice cream, her favorite anticipated treat during covered time off. Preference is connected to canonical profile/dossier/food dialogue without inventing a serving, pantry consumption, stock refill or bonus. Chaining is explicitly reaffirmed; checked existing reward notes before identifying open intermediate settlement/consecutive-limit choices. No publication or completed quest claimed.

## Next authorized household step drafted — starting stock

After saving voluntary consecutive coverage, prepared CHARITY-HOUSEHOLD-STOCK-DRAFT.md using existing menu, community meals, Monday personal-funded supply and physical wardrobe/laundry contracts. Proposes one-week fallback food/care buffer and two distinct work outfits (loan plus spare), with explicit proposed counts/top-up economics pending actual review. No initial inventory, free money, new public permissions or quest runtime created.

## Charity handover/reversion approved; voluntary continuation added

Owner approves ordinary takeover/private change/ten-minute reverse25stage reversion. At handover, the player may volunteer for another shift if able; Charity may offer the option too. Explicit acceptance keeps the same disguise, mask and real loaned clothes with actual needs/resources/condition; no forced reversion/retransformation or invented “you just worked” cooldown. The next accepted shift has separate timing/state under existing coverage rules. Declining follows normal finish. Quest/reward/loan-finalization implementation remains deferred. Source: CHARITY-COVERAGE-DESIGN.md. No runtime or publication added.

## Charity morning routine approved; handover review underway

Owner accepts5–10minute dry/groom,8minute dressing,10–15minute breakfast and a distinct owned clean spare outfit for Charity; eight-minute shower and actualroomtravel preserved. CHARITY-MORNING-CARE-DRAFT.md is reconciled as approved. Owner is ready to review handover; CHARITY-COVERAGE-DESIGN.md contains the concrete counter-takeover/loan-return proposal and a not-yet-approved10minute reverse-stage reversion outside the coverage clock. Existing rewards were checked, not redefined. Quest runtime remains deferred.

## Charity morning care draft prepared; automatic next-step rule

Owner approves drafting shower/dressing now. CHARITY-MORNING-CARE-DRAFT.md reconciles confirmed8minute shower, real8minute total doorway travel, approximate5–5.5hour sleep and6–7hour coverage. Proposes5–10minutes dry/groom,8minutes changing (existing preset reference),10–15minutes breakfast, and a distinct clean spare outfit because the player still wears her original loan. Proposed timing/spare-outfit use await review; no controller or quest implemented. AGENTS.md now requires identifying/beginning the next authorized step, with specific review questions only for genuinely unresolved substantive choices.

## Standing owner rule — check existing information before every question

Before **every** question, inspect the relevant latest owner decisions, canonical design, actual code/shared systems and pertinent verification. Determine whether the answer or implementation already exists, reconcile superseded notes, and only then propose a genuinely unresolved consequential decision. Do this consistently; do not make the owner repeat information or select routine technical steps. This is also recorded in the repository AGENTS.md so it applies to later work, not merely this conversation.

## Charity break cutoff and implementation audit

Owner confirms−50or lower and waiting for actual departure before an unattended break. Reconciled current household/review records. Code inspection confirms shared signed relationship/tier logic already exists in relationships.js, and staff/availability/entry guards in cherished-touch.js and business-availability.js. A full Charity short-break scheduling/visitor-recognition/handover controller is not yet present; reuse those systems rather than recreate them. No new permission/threshold question is needed. This update records decisions and workflow, not completed break runtime or a public release.

## Charity brief service pauses approved; negative cutoff unresolved

Owner accepts “Back shortly” bathroom/personal-care pauses that stop entry/checkout while preserving existing customers’ browsing, baskets, paid property and safe exit. Exception: recognized sufficiently negative-relationship players may be asked to leave before she steps away. Owner mentions−25/−50but has not fixed the cutoff; no arbitrary exclusion/forced removal/combat implemented. Next proposal is−50or lower, with actual departure/refusal behavior still to settle. Design record only.

## Charity community meals and household supplies confirmed

Owner confirms Charity is known by many, not all, Epi-Center characters, who often bring meals from their establishments throughout the day. Include those real prepared-meal visits in household design rather than assuming all meals require her cooking. No named giver/schedule/automatic relationship credit or private access inferred. Owner also approves Monday groceries/toiletries via Only on Time, paid from personal funds, separate from shop money. Source: CHERISHED-TOUCH-COMPLETE-LOCATION-DRAFT.md. Design update only; no new simulation/publication.

## Charity quick menu approved

Owner accepts toast/eggs or oatmeal/tea, sandwich/fruit, and reheatable soup or chicken-vegetable stew/leftovers, conditional on quick, short preparation. Fit actual breakfast/care/return around sleep within the approved6–7hour coverage; no long fresh stew cooking or fabricated leftovers in that window. Supply source/quantities/budget and exact timing remain to propose; no new delivery scope or runtime meal completion assumed. Next household checkpoint is restocking arrangements.

## Ordinary Charity mask resolved as disguise; quest deferred

Owner clarifies appearance-only advanced-skinsuit-like use: no opposing mind, identity erasure, Resolve/control challenge or ordinary mask mastery. It is not an unmastered competing form and does not itself cause permanent Charity binding; unrelated underlying form/needs rules remain separate. The coverage is explicitly a quest and its framework is deferred. Retain settled mask/body/clothing/coverage inputs for later; resume Charity household/character design now. No mask runtime or publication added. See CHARITY-COVERAGE-DESIGN.md.

## Charity mask work-clothing exchange approved

Owner confirms body-only transformation and a real clothing change: Charity lends the exact work outfit she was just wearing so the twin replacement keeps visible continuity. Preserve actual item identities/condition/loan ownership and the player’s belongings; no generated uniform or hidden stock/key access. Coverage begins only after transformation/change/counter readiness. Source: CHARITY-COVERAGE-DESIGN.md. Next unresolved rule is ordinary safe mask removal versus the universal zeroResolve unmastered-form binding consequence; no exemption or new entrapment is assumed. Design only.

## Charity mask 25-stage sequence approved

Owner accepts the exact descending25-stage sequence and10game-minute duration in CHARITY-COVERAGE-DESIGN.md. These are settled design decisions, not an implemented mask. Next design checkpoint is clothing/custody/private changing before the counter handover; then mask control/removal/reversion. Preserve75eligibility and6–7hour actual coverage after readiness.

## Charity mask duration approved at ten game minutes

Owner selects10in-game minutes to allow reading individual body-part changes. CHARITY-COVERAGE-DESIGN.md contains the requested proposed25-stage descending order, starting face/hair and ending feet/toes plus final skin/scent/proportions. Exact order/text is a draft pending review;10minutes is approved. Erin’s own23stage ordering/timing remains unchanged. No mask runtime or public release claimed.

## Charity mask appearance/age addendum; Kibbles age deferred

Owner requires mask progression and final appearance to reflect Charity’s actual canonical profile, including apparent age mid-thirties. Stage descriptions, body/HUD and AI facts must agree with completed changes; do not borrow Tits/Erin’s appearance or erase original-player identity. Kibbles’s missing age portrayal is pinned for later by explicit owner instruction, with no age invented and no sidetrack now. Source: CHARITY-COVERAGE-DESIGN.md. Design record only.

## Charity mask progression confirmed — design

Owner requires a few-game-minute staged transformation like Erin’s heels, but face/hair first and downward through the body because the item is a mask. See CHARITY-COVERAGE-DESIGN.md. Three total minutes and a descending phase breakdown are a review proposal, not an approved timing rule. Original identity/state and partial progress must persist; the coverage clock starts after actual completion/counter readiness. No runtime or release change.

## Latest owner coverage revision — supersedes +90 / fixed-six-hour notes

Canonical current rules: CHARITY-COVERAGE-DESIGN.md. **+75 relationship** qualifies for Charity’s actual mask-coverage offer. The coverage clock begins after transformation is complete and the player is ready at the counter. Charity sleeps promptly for roughly five hours, then showers (normal eight-minute shower), dries, dresses, eats a quick breakfast and returns. Owner confirms a **six-hour minimum / seven-hour maximum** with actual handover in that window; being ready earlier does not end the commitment before six hours. Her phase/return timing may vary within the cap, but exact distributions are not yet approved. Mask mechanics remain unresolved. The100relationship/twentieth-challenge hideout gate is unchanged.

Current action: design decisions saved only; no mask/coverage runtime or publication claimed.

## Approved player needs consequences — development

Owner selects1Health/Resolve/Stamina damage per5minutes at100hunger/bladder/fatigue,25%accident checks per10minutes of full bladder, accident-first on coincident deadlines, and retained zeroResolve binding. PLAYER-NEEDS-CONSEQUENCES.md records the controller, saved checks, exact worn-garment soiling, increasing wear-scent evidence, existing washer integration and AI/privacy boundaries. Danger-area creature encounter/detection balancing remains unimplemented; no creature/attack rules invented. No new publication or paid model call. Charity/Tits/Hub/coworker completion order remains in force.

## Charity behind-counter access and needs gap — current owner clarification

All behind-counter areas, including dining and bathroom, require75+relationship plus Charity’s actual permission. No full-bladder exception. Public register checkout remains available; protected stock/secrets are not granted. Bathroom/dining invitation purposes are now enabled under this explicit clarification; permission rechecks75and preserves safe exit on loss. Universal hunger/bladder/fatigue consequences remain a design gap; NEEDS-CONSEQUENCES-DRAFT.md records proposed directions for approval, not runtime penalties. Development only, not published.

## Owner scope correction and Charity fatigue request

Owner requires substantive permission/design additions to be proposed rather than assumed. Unapproved bathroom/dining grants are now draft-only and not available through the player controller; approved75plus explicit hallway invitation remains. Charity can request Daily Needs fatigue-reducing items in a bounded concern exchange before coverage is available; no product, reward, payment or recovery mechanics invented. Early Burke completion rows are reconciled against published retail/staffing/order behavior, and obsolete Cherished Mystery Box/enchanted status is corrected. Development only.

## Owner build order and Charity completion work — development

Fixed order: Charity, Tits, other Hub businesses/NPCs, then Erin’s coworkers. See HUB-NPC-COMPLETION-ORDER.md. Owner approves Charity’s existing household taste defaults and finalizes private-access eligibility at75, with purpose-specific invitation. Weekday24-hour service remains; no normal overnight shutdown. Charity now has scoped per-player/current-appearance visit permission, persistent heard safety warnings, explicit preference memory and improved follow-up/personal dialogue. Real household jobs/needs and covered rest remain unfinished. No new release. The Cloudflare Worker is now automatically deployed via GitHub and its required versions were verified; older manual-update-blocked statements are historical.

## Only on Time delivery service placed — tile322

Owner assigns **Only on Time** to **tile322, (1,8)**, directly right/east of tile112 (0,8) and above/north of tile151 (1,9). The square was empty; map data now includes this exterior and preserves the other321 tiles. Interior, courier identities, schedules and service simulation remain pending. Previously established shared courier/service dependencies remain; do not invent a distribution-center identity or active delivery jobs. Development change only, not published.

## Tits residence assigned — Wet Lily Apartments Unit 1

Owner assigns Tits’s current home to **Wet Lily Apartments, tile233, Unit1**, superseding the earlier unspecified west-side residence. BURKES-SWEETS-DESIGN.md is reconciled. Unit design, access and actual home/commute behavior remain pending; no apartment shell or runtime travel is invented and no release is published.

## Alia / Tits familiarity confirmed — deferred design dependency

Owner confirms Alia already knows Tits’s needs. This is recorded in DAILY-NEEDS-DESIGN.md and BURKES-SWEETS-DESIGN.md for the future Daily Needs design pass, including the existing fatigue-restorative context. Detailed service arrangements remain deferred; no gameplay change or publication.

## Going Out of Business — owner-corrected connections

Owner explicitly adds A↔D (sales floor to register) and removes B↔C (alterations to supplies). Current graph: exterior↔A, A↔B, A↔D, D↔C, C↔E by stairs. This resolves the previously flagged checkout circulation issue and supersedes the original drawing on those edges. GOING-OUT-OF-BUSINESS-DESIGN.md is reconciled; no runtime navigation or publication change.

## Daily Needs schematic received — design only

Owner supplied the Daily Needs sheet. See DAILY-NEEDS-DESIGN.md for reference66, rotated cardinal orientation/north entrance, A/B/C ground-floor connections, B–D stairs, six separate E cells, F research, Alia, hours/stock/quest transcriptions and open implementation requirements. Supersedes the prior no-Daily-Needs-layout finding. Tits’s fatigue-recovery purchase dependency is retained; private basement material is explicitly excluded from public AI context until authorized discovery. No runtime changes or new publication.

## New location sheets recorded — design only

Owner supplied two views of Going Out of Business and one Groceries Aplenty sheet. See GOING-OUT-OF-BUSINESS-DESIGN.md and GROCERIES-APLENTY-DESIGN.md. Ground/sublevel graphs, staff readings, hours, services, grocery aisle catalogue and quest concepts are transcribed, with unclear names, point-type discrepancy, checkout access and door topology flagged. No NPCs/services/quests are activated and no new release is published. These supersede the previous “last supplied individual location was Burke’s” answer.

## Owner naming correction and Zen layout record check

The coffee shop at reference218 is **Emergency Bean**, not Emergency Barn. Canonical map data and expanded-map notes are corrected; legacy location/visited/examined/discovered names migrate through the existing normalizer. Zen Shop and Spa remains mapped at reference68, coordinates(-2,-1); no dedicated schematic, room graph or supplied floor-plan asset was found in the current build records. Do not treat its exterior map placement as a completed interior design. This correction is saved on development, not a new published release.

## v1.0.125 — published and verified

Published runtime commit 9d99c834acaa353d16dc4c601d9ca7915514bbae; GitHub Pages deployment 44528555355 succeeded. All 1,500 automated cases across 88 suites, 22 local browser checks and 22 live browser checks passed. All 147 checked public runtime files match the release. Owner authorized publishing the verified shop staffing/entry checks and shared relationship changes. Tits is bound to Burke’s counter; closed or unstaffed shops refuse public entry while preserving exits. Shared relationship persistence and templates are included. GitHub Pages publication does not deploy Cloudflare: the updated Worker remains pending, and the client uses authored fallbacks until its required context/relationship version is available. No real-model acceptance is claimed.

## Universal relationship consolidation — local candidate

Owner requires a single per-player/per-entity signed bar, explicit tier meanings and tailored positive/negative triggers. See [current contract](DIRECTED-RELATIONSHIP-SYSTEM.md). This supersedes earlier separate social/cooperative-trust wording. Shared schema migration, native/future-form binding, ordinary Stats bars, scoped social memory/history and Dev targeting are implemented locally; exact verification is recorded separately. The latest prepared Worker requires `relationshipVersion: directed-pair-v2`; the earlier code pasted in chat is superseded. No public deployment or real-model acceptance claimed; owner deployment remains paused while driving/working.

## Charity/template review and shop availability — local candidate

Owner requested a comprehensive NPC-template review and Charity completion check, then required closed/unstaffed shops to refuse entry. See [current review](CHARITY-TEMPLATE-COMPLETION-REVIEW.md). The template now has explicit source/status/operational/AI evidence gates. Charity's established public profile and ordinary service dialogue are connected; full personal routines, scoped household invitations and quests remain incomplete. Burke's business module now binds its actual Tits counter worker and location together. Both implemented shops guard public entry using hours, closure and actual working staff, with visible messages and preserved exit. This supersedes the old foundation test that deliberately expected no Tits NPC. No new public release or Worker change; deployment remains paused until the owner's workday ends. See candidate verification for current tests, not historical release counts.

## Shared AI context repairs — candidate, not published

The owner requested an audit of our integration before replacing Cydonia, then authorized repairs. The audit reproduced context loss in our code. Repairs and a read-only authenticated provider-request inspection route are implemented; see [audit and evidence](audits/AI-CONTEXT-AUDIT.md) and [repair handoff](audits/AI-CONTEXT-REPAIRS.md). The prior model-comparison preference question is superseded by this audit-first instruction. Keep the current model and sampling settings. Local test evidence is separate from deployed request capture and actual model acceptance, which remain pending. No pull request or new public release is claimed. Public production remains v1.0.124.

## v1.0.124 actual model acceptance — failed; next experiment choice pending

Owner’s real two-case report still invents Burke’s opening/reputation and a park fountain. Source-level context audit confirms the supplied service/participant facts; no causal isolation of model/sampling/deployed prompt yet. No new runtime release or model change made. See REAL-MODEL-GROUNDING-INVESTIGATION.md. Owner preference requested: controlled instruction-focused model comparison (recommended) or keep Cydonia and investigate a grounding-validation pass. Do not claim the AI integration passes acceptance.

## v1.0.124 venue facts and visible participants — published; model review pending

The owner’s v1.0.123 real-model report passes core Bella/Dart behavior but still invents Burke’s services/reviews and park occupants. Actual venue descriptions/hours now reach NPC context, and world-event packets retain visible actors. A two-request venue/park recheck avoids repeating the passing cases. Existing grounded-turn-v1 worker is unchanged. See VENUE-FACTS-AND-VISIBLE-PARTICIPANTS.md and V1.0.124-OWNER-ACCEPTANCE.md. v1.0.124 published and infrastructure-verified: 1,449 automated cases across 86 suites; 376 local and 376 live browser checks passed. All 180 public files match runtime commit 378e27d06879b4c827113d3477feb4ce3e44dbf1. Pages deployment 44504738393 succeeded. Automated completions are mocked; actual model adherence to the new venue/participant facts remains pending. Existing grounded-turn-v1 worker is unchanged.

## v1.0.123 refinements from actual Cydonia replies — published; model review pending

Owner supplied a completed real-model report: core identity/continuity improved, with invented venue/scenery and excessive canine verbosity remaining. Canonical public-directory context, stricter fact-preservation briefs and forty-word canine response validation are implemented. Existing grounded-turn-v1 worker remains compatible; no replacement needed. See REAL-MODEL-GROUNDING-REFINEMENTS.md and V1.0.123-OWNER-ACCEPTANCE.md. v1.0.123 published and infrastructure-verified: 1,445 automated cases across 86 suites; 372 local and 372 live browser checks passed. All 180 public files match runtime commit d7347d4f203c8b6b900c9ba55d3ff59d2de21942. Pages deployment 44502845748 succeeded. Automated completions are mocked; actual Cydonia acceptance of this refinement remains pending. The owner’s v1.0.122 real-model report is retained as a partial pass. Existing grounded-turn-v1 worker is unchanged.

## v1.0.122 AI integration contract — deployed; real-model acceptance pending

Owner deployed the prepared Cloudflare worker. Public /health confirms grounded-turn-v1 and configured:true. v1.0.122 published: 1,441 automated cases across 86 suites, 369 local and 369 live browser checks passed; all 180 published files match runtime commit 2ac2f8c8ccf1ac81cef93e2bcf497e1b4f1efe93. Pages deployment 44500767952 succeeded. Owner-deployed worker health confirms grounded-turn-v1 and configured:true. Browser completions are mocked; authenticated real-model acceptance remains pending. No owner save or paid provider calls used by automated verification. Actual authenticated Cydonia acceptance remains pending; use Settings’ four-request diagnostic with the existing owner connection. See AI-INTEGRATION-AUDIT.md and V1.0.122-OWNER-ACCEPTANCE.md. Do not claim actual model quality has passed.

## v1.0.121 canine physical input and animal dialogue routing — published and verified

Owner exact composer inputs exposed physical actions being swallowed by a speech restriction and Dart included in human office exchanges. Physical inspection, panting, targeted signals/lick attempts, private canine dialogue and noncontact sniffing are routed correctly; animal events use a dedicated Doberman narrator. See CANINE-PHYSICAL-INPUT-CORRECTIONS.md and V1.0.121-OWNER-ACCEPTANCE.md. Published v1.0.121 verified: 1,432 automated cases across 86 suites; 361 local and 361 live browser checks passed. All 178 public files match runtime commit 408d3e44167a59de8266729bdfbf863ef5c3b3dd. Pages deployment 44450808636 succeeded. Synthetic saves and mocked AI only; no owner saves or paid provider calls used. No owner input pending.

## v1.0.120 personalized canine AI identity — published and verified

Saved canine name/gender now reach the AI identity, with Kibbles retained as the underlying form alias. Older identity-confused generation is excluded from new context. Known saved-name denials get one correction, preserving player identity and actual authority. See CANINE-AI-IDENTITY-CORRECTIONS.md and V1.0.120-OWNER-ACCEPTANCE.md. Published v1.0.120 verified: 1,427 automated cases across 86 suites; 348 local and 348 live browser checks passed. All 178 public files match runtime commit a92156f487c7def908264b41d61459d3d056ae2a. Pages deployment 44448324837 succeeded. Synthetic saves and mocked AI only; no owner saves or paid provider calls used. No owner input pending.

## v1.0.119 named conversation turns and narration paths — published and verified

Owner transcript exposed repeated workplace replies, Nadia speaking as Priya, invented room/footwear details and unchanged shelf spam. Personal/ambient histories are separated, latest named turns explicit, queued same-actor history refreshed, known bad replies corrected once, hidden event snapshots completed and unchanged unworn updates suppressed. See AI-CONVERSATION-ROUTING-CORRECTIONS.md and V1.0.119-OWNER-ACCEPTANCE.md. Published v1.0.119 verified: 1,424 automated cases across 86 suites; 344 local and 344 live browser checks passed. All 178 public files match runtime commit 625df64009a29c67cbc176cefc64b1d7aba55de1. Pages deployment 44447320820 succeeded. Synthetic saves and mocked AI only; no owner saves or paid provider calls used. No owner input pending.

## v1.0.118 footwear narration grounding — published and verified

Frozen recovery receipts, single-player consciousness, actual placement facts and bounded correction protect footwear narration from the three owner-reported contradictions. Mechanics unchanged. See NARRATION-GROUNDING-CORRECTIONS.md and V1.0.118-OWNER-ACCEPTANCE.md. Published v1.0.118 verified: 1,415 automated cases across 86 suites; 333 local and 333 live browser checks passed. All 178 public files match runtime commit 89e39abcd601861e0a2512d29aec5eee7de82f56. Pages deployment 44444959042 succeeded. Synthetic saves and mocked AI only; no owner saves or paid provider calls used. No owner input pending.

## v1.0.117 physical room headers and acknowledgment — published and verified

Owner requested room-aware headers/images across characters and replacement of the zero-Resolve banner with a red acknowledged feed warning. Shared physical-location context, separately labeled removed-player/wearer rooms, header art, stale wear reconciliation and a pre-cost acknowledgment gate are implemented. All prior116AI-first/pressure rules remain. See PHYSICAL-LOCATION-AND-RESOLVE-ACKNOWLEDGMENT.md and V1.0.117-OWNER-ACCEPTANCE.md. Published v1.0.117 verified: 1,406 automated cases across 85 suites; 323 local and 323 live browser checks passed. All 177 public files match runtime commit b46ce759b0c8655f01525a356cf78c5180125944. Pages deployment 44442414123 succeeded. Synthetic saves and mocked AI only; no owner saves or paid provider calls used. No owner input pending.

## v1.0.116 AI-first narrative and pressure-based footwear rolls — published and verified

Owner superseded115’s removed-but-not-alone normal-roll rule: removed flats now always receive advantage; release still requires solitude. Worn relaxed/unloaded contact is normal; walking/resting weight is disadvantage. Yoga and home leisure remove the flats. AI handles narrative updates when enabled/connected, with composing indicators and generated prose only; premade narrative is unavailable/off fallback, mechanical receipts remain authoritative. See AI-NARRATIVE-AND-FOOTWEAR-PRESSURE.md and V1.0.116-OWNER-ACCEPTANCE.md. Published v1.0.116 verified: 1,397 automated cases across 84 suites; 316 local and 316 live browser checks passed. All 176 public files match runtime commit b4669e3f4a8ec6864e839ec34326ea1f0ae8f09c. Pages deployment 44439904920 succeeded. Tests used isolated synthetic saves and no paid AI. No owner input pending.

## v1.0.115 Resolve binding and footwear corrections — published and verified

Owner requested permanent zero-Resolve binding for unmastered forms and reported Priya bathing/sleeping while still wearing the trapped player, missing room art and contradictory AI sensory/social text. Implemented saved irreversible binding, guarded existing release/equip/mastery paths, actual routine removal, object-dock art, neutral wear history, lighting validation and authored routine chatter while hidden. See RESOLVE-BINDING-AND-FOOTWEAR-CORRECTIONS.md and V1.0.115-OWNER-ACCEPTANCE.md. Published v1.0.115 verified: 1,393 automated cases across 84 suites; 308 local and 308 live browser checks passed. All 176 public files match runtime commit 9aa6d0d604f08a3faf834760d80f7b7902632a2e. Pages deployment 44438265894 succeeded. Tests used isolated synthetic saves and no paid AI. No owner input pending.

## v1.0.114 expanded map published and verified

Owner authorized publication of the expanded overworld.321 references transcribed; #300 corrected, Applewood relocated, intended building moves applied, physical alley identities preserved. New facilities are exterior placeholders pending their own layouts/services. No water or delivery-service location invented. See EXPANDED-OVERWORLD-MAP.md and V1.0.114-OWNER-ACCEPTANCE.md. Published v1.0.114 verified: 1,386 automated cases across 83 suites; 295 local and 295 live browser checks passed. All 176 public files match runtime commit 77ceb14e7f3c37cdd48ace6811f030a43c338b26. Pages deployment 44427968310 succeeded. Tests used isolated synthetic saves and no paid AI. No owner input pending.

## v1.0.113 takeaway-cup regression fix

Owner tested v1.0.112: 17/18 targeted scenarios and existing-content spot checks passed. Takeaway consumption at C incorrectly used the reusable-dish path. Disposable cups now remain carried both indoors and outdoors, persist on reload, offer Dispose, and vanish with particles narration. Disposal is single-use, grants nothing and leaves reusable dishes unchanged. Published v1.0.113 verified: 1,379 automated cases across 82 suites; 282 local and 282 live browser checks passed. All 176 public files match runtime commit 39504694b39a99b22d22f8d7501b82b0a00496db. Pages deployment 44424103095 succeeded. Tests used isolated synthetic saves and no paid AI.; direct URL and owner checklist in V1.0.113-OWNER-ACCEPTANCE.md.

## v1.0.112 published and verified — Burke’s retail

Checkout, physical basket contents, exact paid goods, saved preset/card drink preparation, collection, holding and free wrong-drink correction are implemented. Published and publicly verified v1.0.112: 1,376 automated cases across 82 suites, 277 local browser checks and 277 live browser checks passed. All 176 public files match gameplay commit 34fbaf95792325cbb3e67c24dfaea84dc0350204. Pages deployment 44415816678 succeeded. Existing owner saves and paid AI were not used in automated/browser testing. No owner input is pending. See V1.0.112-OWNER-ACCEPTANCE.md for direct play URL and testing checklist, and BURKES-SWEETS-IMPLEMENTATION.md for current scope and remaining work. Historical entries below must not be read as current release status.

## Burke public fixture/navigation foundation complete; retail authorized next

Working foundation on foundations: A/B/C public route, D restriction, shared fixture drawers, generic business navigation/scene registration, physical tracked basket pickup/return/Items/reload, mapped location references. 1,361automated cases/81suites and27local browser checks pass. See BURKES-SWEETS-IMPLEMENTATION.md and burkes-foundation reports. Not published; v1.0.111 remains public. Owner explicitly asked to proceed with checkout and drink preparation next; do not ask for permission again or wait for owner input. Preserve paid ownership, exact receipt/basket state, real prepared servings and all settled design.

## Burke customer route drafted without prep-room shortcut

Continue working independently; owner need not supply more general retail decisions. Proposed public flow: entrance/basket A↔bakery B; customer approaches C’s public-facing register position from sales floor, without stepping behind the counter. B↔D↔C staff circulation remains restricted; ordinary checkout never enters D. This is a service-position interpretation, not a newly approved door/new room or exact implemented graph. Concrete proposal recorded in BURKES-SWEETS-DESIGN.md, with any remaining physical counter-boundary ambiguity labelled. Next: fixture/action/permission inventory, then public-navigation implementation. Public v1.0.111 unchanged.

## Burke courier’s authorized shop key confirmed

Tits readily gave the shared courier a key when asked, after their frustration with her forgotten/excess/insufficient orders. They can admit themselves for21:30stocktaking and06:00delivery without her presence. Resolves after-hours access; do not ask again whether they have permission/key. No player duplicate or unrestricted property access inferred. Recorded in BURKES-SWEETS-DESIGN.md; no public gameplay change.

## Burke courier timing and stocktaking responsibility confirmed

Shared courier checks inventory personally at21:30 after normal closing because Tits repeatedly over/under-orders and cannot reliably count usage. Replenishment arrives06:00 daily (owner corrected05:30 to06:00). Stock count and delivery are separate actual events, not her estimates or automatic infinite stock. Owner is working on distribution/map expansion; courier route and access/key arrangement are not yet established. Updated BURKES-SWEETS-DESIGN.md. Public v1.0.111 unchanged; design only.

## Burke daily distribution deliveries confirmed

Same unnamed delivery person as Cherished Touch supplies Burke’s DAILY from a distribution center. Keep Cherished Touch’s own Monday06:00 schedule unchanged; shared courier does not mean identical cadence. Burke arrival time, quantities/contents, caps, payment and organizing behavior remain unspecified. Do not invent a named courier, distribution map location, Charity-specific pity motive for Burke, or infinite shelf restocking. Updated BURKES-SWEETS-DESIGN.md; design only, public v1.0.111 unchanged.

## Tits morning preparation and closing behavior confirmed

Owner approves early prep/service/lull breaks/cleanup and finishing existing queue before leaving. Baking is messy and carelessly hygienic: finger/skin/pan/surface licking and direct handling can leave visible product traces, for quick cleanup in her sincere judgment. Record actual batch handling without inventing medical outcomes or forcing consumption. Setup is energetic/happy, with excited self-talk hoping customers like the goods. Service remains friendly/chatty when available; cleanup includes a wipe-down. Existing queued customers are completed after closing because she would feel guilty disappointing them. Full details in BURKES-SWEETS-DESIGN.md. Design only; public v1.0.111 unchanged.

## Tits greetings and queue behavior confirmed

Single actual customer: enthusiastic greeting and possible attempt to reach across counter for a hug, without forcing a player response. Multiple actual customers: broad smile, excited wave/shimmy. Cheerful scatterbrained welcome with occasional “like,” not constant filler. She tries to complete current order before switching; chat can interrupt her place, requiring recheck with the approved prep-mistake chance. Owner explicitly confirms free corrections and stable waiting positions. Added to BURKES-SWEETS-DESIGN.md; no new gameplay/public change. Next grouped routine draft: preopening baking, short service pauses, cleanup/closing and unfinished-order handling.

## Tits familiarity/memory confirmed

She can recognize regular faces and invent silly appearance-based nicknames, particularly for people she likes. She remembers distinctive treat customization, exceptionally complicated/simple orders, or customers especially patient/forgiving about mistakes. Use actual salient encounter/order records, not perfect recall or invented preferences. Preserve separation of underlying player relationship and visible recognition across forms. Recorded in BURKES-SWEETS-DESIGN.md; design only, public v1.0.111 unchanged. Next service draft: queue attention, interruptions, preparation/correction and closure using the established template.

## Portraits accepted; Tits wardrobe/grooming confirmed

Owner approved the latest individualized Charity/Tits portraits. Tits’s shop outfit stays close to her accepted pink glitter dress/apron portrait, overriding the proposed separate top/skirt. Shop/going-out/casual categories otherwise accepted; ALL outfits pink/white and glittery/sparkly/flashy, including casual. Plentiful moisturizers/skincare, shaving (possible waxing), hair treatments/facials, intensely sweet candy-scented fragrances/oils/lotions confirmed. Home storage/schedule remain deferred; no invented Burke bathroom/spa. Details in BURKES-SWEETS-DESIGN.md and CHARACTER-ART-REVIEW.md. Next character block: familiarity/memory/relationships and personal-work boundaries, then full service routine. No new gameplay deployment; public v1.0.111 unchanged.

## Portraits revised using approved photographic references and distinct personality

Owner wants the natural photographic style of Erin/Priya/Nadia and different character-specific poses; interiors may be used if consistent with actual layout. Actual reference images were viewed and supplied to generation. Latest canonical review assets replaced in place: Charity helping with folded clothing and an open gesture in a bounded H sales-floor view; Tits cheek-poking/distracted with her coffee in a bounded C cafe-equipment view. Both displayed directly in chat. No current owner approval or live integration assumed. Details/provenance: CHARACTER-ART-REVIEW.md. User said Freya; only Priya-named portrait was available and that distinction was stated. Public v1.0.111 unchanged.

## Charity/Tits artwork corrected to plain standalone body shots

Owner explicitly rejected all shop/register-background attempts and requested only body shots. Canonical review assets `character-art-review/charity-v1.png` and `tits-v1.png` were replaced in place with full head-to-shoes portraits on plain light-gray studio backgrounds; all store scenery, counters, registers and cups removed. Actual images displayed directly in chat, Charity then Tits. These supersede the earlier contextual-background revisions. See CHARACTER-ART-REVIEW.md; updated universal portrait instructions. Unapproved review assets only; public v1.0.111 unchanged.

## Charity/Tits portrait backgrounds revised to match shop fixtures

Owner permits characters in front of counters to show full bodies; the actual requirement is layout consistency. Revised full-body assets replace `character-art-review/charity-v1.png` and `tits-v1.png` in place. Charity shows C oak counter/protected shelves/enhanced displays; Tits shows C cafe counter/register/coffee equipment without merging A candy or B bakery displays into C. Both final images displayed in chat. See CHARACTER-ART-REVIEW.md for source and proposal limits; universal portrait/background guidance added to NPC-AND-FORM-DESIGN-TEMPLATE.md. These are review-only assets; no owner approval or live-game replacement claimed. Public v1.0.111 unchanged.

## Charity and Tits portrait concepts generated for review

Owner requested an image of each while character design proceeds. Both generated portraits were displayed directly in chat and saved in `rebuild/hub/assets/character-art-review/` as `charity-v1.png` and `tits-v1.png`. See `docs/CHARACTER-ART-REVIEW.md` for sources/proposal boundaries. These are review assets, not approved/in-game replacements. Public v1.0.111 unchanged. Continue the grouped Burke/Tits design template; do not let art imply completion of missing wardrobe, relationships, routines or retail implementation.

## Tits appearance confirmed

Owner supplied the full adult visual:26years,about5foot3, exceptionally curvy/full chest/narrow waist/ample rear, slender neck, size6feet she is proud of, mid-back wavy blonde hair, blue heavy-lidded eyes, pouty lips, button nose and gently pointed narrow chin. Revealing pink/glitter/sparkle wardrobe, sparkling heels, clips/pulled-back hair, cotton-candy/bubblegum aroma, pink fingernails/toenails with optional glitter and occasional white accent nail. Recorded in `docs/BURKES-SWEETS-DESIGN.md`; do not ask for this profile again. Next grouped draft: actual garment/preset and care catalogue using that style, followed by familiarity/relationships and complete service routine. Quests/home remain deferred. Design only; public v1.0.111 unchanged.

## Burke’s template audit and approved wrong-order recovery

Owner queried why existing templates were not being used. Apply `NPC-AND-FORM-DESIGN-TEMPLATE.md` and `FORM-LIVING-TEMPLATE.md`; reuse actual residence spatial/presence/object contracts, shared drawer frames, Cherished Touch retail and carried servings. Full character + business coverage matrix is now in `docs/BURKES-SWEETS-DESIGN.md`. No standalone fully generic business-controller/template was found; do not misrepresent existing patterns as one complete factory. Lead grouped drafts against the matrix, not isolated piecemeal questions or quest design.

Also confirmed in intervening owner dialogue: actual wrong orders may arise from a random preparation roll; she apologizes/remakes for free when corrected. Rate/context modifiers remain unset; persist each resolved order outcome across reloads. Next missing character block: identity/appearance/work wardrobe, then capabilities, relationships/memory and work/service routines; approved personality need not be re-decided. Design only, public v1.0.111 unchanged.

## Burke hours approved; Daily Needs fatigue recovery added

Owner approved weekday08:00–20:00, preopening fresh baking and occasional late openings after all-nighters. Tits also buys/uses specific fatigue-recovery items from Daily Needs when she misses sleep or cannot find/remember her home. These can genuinely reduce fatigue; do not equate them with mere caffeine stimulation or require sleep as the only recovery. Product details, prices, amounts and the real purchase/travel integration are deferred to the Daily Needs pass. Track her funds/items, not the player’s. Updated `docs/BURKES-SWEETS-DESIGN.md`; design only, public v1.0.111 unchanged.

## Burke’s Sweets design consolidated; Tits’s residence pinned

Owner supplied the original diagram and approved physical tracked shop baskets, register checkout, served/inventory drinks, menu prices and exact BFBFF bracelet spelling/effect. Tits’s sincere literal-minded service personality and responses to rudeness, apology, compliments and direct flirting are confirmed. Consolidated source: `docs/BURKES-SWEETS-DESIGN.md`. This remains design, not implemented gameplay.

Latest: Tits lives in a future WEST-side apartment, not the shop. Address/interior/commute are explicitly deferred until housing expansion and later Burke quest work. She may go home but often forgets, prefers nightlife/casino/Fire and Ice/Bimbos365, may stay out all night and miss sleep, then rely on her shop drinks for stimulation. No invented apartment placement, venue implementation, named contacts or fatigue reset. Next design step: normal shop hours/preopening baking and fatigue exceptions. Public v1.0.111 unchanged.

## Owner acceptance and next location: Burke’s Sweets

Owner confirmed no faults in v1.0.110 and successful fixes in v1.0.111, explicitly confirmed current version1.0.111, and will report further issues if found. Acceptance is recorded; do not request another title-screen confirmation or redundant test summary.

Next selected location is **Burke’s Sweets, tile63**. Verified as mapped building(2,-1) with placeholder description and no playable retail interior. Source audit/design gaps: `docs/BURKES-SWEETS-LOCATION-AUDIT.md`. Start with the actual business/public layout and any owner diagram, then menu/service/stock using shared systems. Preserve the current surface graph and keep historical alley/quest material deferred. No new gameplay changes in this checkpoint.

## v1.0.111 patch published and publicly verified

Play directly: https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.111
Checklist: `docs/V1.0.111-OWNER-ACCEPTANCE.md`. Provide its actual test steps and direct play link inline in chat after publishing.

Gameplay release `58f33025a3b9a02d45d8e71020833cd719d0d0d1` is on main and foundations. Pages run44395405144 succeeded. All 170 public source/art files match. All 1,347 automated cases across80suites,250local browser checks and250live browser checks pass. Proof: `docs/releases/v1.0.111-tests.json`, `v1.0.111-local-browser-summary.json`, `v1.0.111-live-browser-summary.json`, and `v1.0.111-live-verification.json`.

Resolved: repeated automatic reading/activity invitation immediately after completion (90in-game-minute end-based cooldown, saved/history migration, manual invitations remain available); Richard refreshments and carried empty containers incorrectly labelled Priya-owned (shared host labels, source preserved); morning-only greeting at later times (clock-aware Priya/Richard/Daniel greetings, neutral overnight wording). Regression checks cover completed chapter/reload/manual choice, real rendered serving/container labels, return to correct host only, morning/noon/evening boundaries and actual evening NPC greeting. Owner saves and paid AI untouched; mastery need not reset.

Next is owner acceptance on the existing save using the five patch checks, including live AI wording where enabled. Patch is published; no approval or deployment step is pending.

## v1.0.111 patch — local verification complete, publishing

Fixes: shared-home automatic invitations now wait 90 in-game minutes after an activity ends, including completed reading; completion/history timestamps protect older saves after reload while player-initiated activities remain available. Richard’s prepared servings and empty containers display his real ownership through a shared host-label resolver. Priya, Richard and Daniel greetings use the actual game period, with neutral overnight wording and no stale morning-only follow-up.

All 1,347 automated cases across 80 suites and 250 local browser checks pass, including new completion/reload/cooldown-boundary, host-label/container-return, and greeting-time regressions. Public deployment and live verification are next. Owner saves and paid AI untouched.

Direct play link: https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.111
Checklist: `docs/V1.0.111-OWNER-ACCEPTANCE.md`. Always provide the direct playable link and the actual patch checklist inline in the final user response; do not send the user only to GitHub.

## v1.0.110 published and publicly verified

Play: https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.110
Owner checklist: https://github.com/Uderiel/Epi-Center/blob/main/docs/V1.0.110-OWNER-ACCEPTANCE.md

Gameplay release `bcd4f9cf0ceb647603879c1ba4f231385628a257` is published on main and foundations. Pages run44392963572 succeeded. All170public source/art files match the tested package. All1,340automated cases across79suites,245local browser checks and245live browser checks pass. Evidence: `docs/releases/v1.0.110-tests.json`, `v1.0.110-local-browser-summary.json`, `v1.0.110-live-browser-summary.json`, and `v1.0.110-live-verification.json`.

Release scope: configurable clothing, custom once-only45gold newcomer bundle, closed-stall fitting, saved owned items, Mystery Box type/attribute rolls and worn jewelry bonuses, enchanted display stocks, Monday06:00 cap refills, rolling24-hour display cooldown, maximum-resource gear with no equip refills, and bounded utility/environment consumers. Intro remains visit Cherished Touch then report to Eve, no purchase required. Approved existing NPC/household/room art flows also passed the live regression set. Owner saves and paid AI untouched; no mastery reset.

Next is owner save-file and live AI acceptance using the linked checklist. No further publication approval is needed or pending. Weather scheduling, roaming pack encounters and Charity’s full household/disclosure/mask/Resistance systems remain separate deferred work, not newly claimed by this release.

## v1.0.110 release in progress

Cherished Touch retail is packaged for release: configurable ordinary clothing, once-only custom newcomer bundle, private fitting, owned items, Mystery Box jewelry and worn bonuses, finite enchanted display, Monday06:00 restocks, rolling24-hour cooldown, maximum-resource gear and bounded utility consumers. Existing First Steps remains visit-and-report with no purchase. Weather scheduling, roaming packs and Charity’s mask/household/Resistance systems are not newly implemented here.

All1,340automated cases across79suites pass on the1.0.110 package. All245local browser checks also pass. Publishing and public file/browser verification are next. Public remains1.0.109 until the new deployment is verified. Checklist: `docs/V1.0.110-OWNER-ACCEPTANCE.md`, including the playable link. No owner save/reset or paid AI testing used.

## Enchanted display implemented — development verified, not published

The seven approved products are purchasable from Charity’s real counter through the shared drawer/basket/checkout system. Dryweave jacket350gold/cap2, scent-masking scarf600/cap1, lantern brooch250/cap2, Quietstep shoes500/cap1, Vitality shirt500/cap1, Endurance pants500/cap1 and Steadfast hat500/cap1. Canonical prices, available funds, finite stock, single display item per checkout and per-original-player rolling24-hour cooldown are revalidated before payment. Failed/stale purchases do not consume stock, money, vouchers or cooldown. Mystery Boxes remain separately limited to3lifetime and exempt from display restrictions. Invalidated baskets remain removable in the UI rather than breaking rendering.

Monday06:00 deliveries refill each display item UP TO its cap, including after skipped weeks; no stock accumulation and no cooldown reset. Canonical time advancement and counter access both settle due deliveries. Saved ownership, effects, stocks and purchase timestamps persist across reloads and form changes.

Resource gear adds10to the relevant maximum only while validly worn, with no grant to current resources and no stacking/refill from equip cycles. Removal clamps excess while retaining lower damaged values. Current Stats, normal Resolve recovery/composure, existing Easter Egg healing and both encounter-entry adapters consume effective maximums. Combat entry was browser-tested with maximum110/current100. A real render bug when entering combat with a shopping panel open was fixed by suppressing shop fixtures during encounters.

Utility effects now use a shared worn/environment resolver. Rain exposure records clothing wetness; Dryweave prevents only new rain wetness, not immersion or drying existing wetness. Actual outdoor travel records bounded scent/footstep trail history; the scarf masks only fresh scent, preserving older tracks and sight/sound. Quietstep halves the initial footstep hearing range from4to2distance units, retaining nearby footsteps and all other sound. The brooch provides modest local light within2distance units in explicitly dark conditions, visible to others, without revealing hidden entrances. These numeric ranges are initial implementation defaults rather than additional owner decisions. Inspection and bounded World/form AI context carry recorded effects, signals and local visibility. Human clothing effects are inactive on incompatible animal/object bodies.

**Practical scope:** This implements the equipment and environmental consumers; it does not invent a live weather scheduler, roaming dog-pack AI, new dark-area encounters or noise-triggered enemies. Rain protection consumes recorded `world.weather.condition` rain/storm. Existing and future perception callers must use the shared detection/tracking resolver rather than claim a scarf grants invisibility. No owner data, paid AI, hidden entrances or quest rewards were changed.

Validation: **1,340 named automated cases /79suites** and **40local retail browser checks** passed (17enchanted,13ordinary,10Mystery). New automated tests cover all7products, exact stock/cooldown boundaries, mixed boxes, failed and stale payment, Monday catches, resource recovery/removal/re-equip, incompatible forms, and utility boundaries. Browser checks use isolated synthetic saves, including recorded rain for the exposure hook. Reports: `docs/releases/cherished-enchanted-development-tests.json` and `cherished-enchanted-development-browser.json`.

Public build remains **v1.0.109**. No deployment has been performed for this development checkpoint. Next is release preparation and live verification for the completed retail slice; Charity’s full household/controller, guarded disclosure mechanics, mask quests, protected suits and Resistance hideout remain distinct deferred work. No retail design questions need repeating.

## Mystery Box purchase and worn-jewelry implementation — development verified

Implemented on foundations, not published; public gameplay remains v1.0.109. The counter now uses the shared drawer system for quantities of 1–3 boxes at 150 gold each before discounts. A per-original-player lifetime purchased-quantity counter survives split checkouts, visits, forms and reloads. All three may be bought together; no enchanted-item cooldown or weekly stock limit applies. Cart and payment revalidate the limit. Payment failure consumes neither rolls nor vouchers, and a paid receipt cannot replay.

Each paid box independently rolls one of five basic silver jewelry types (necklace, ring, bracelet, anklet or a pair of earrings) and one of the ten canonical combat attributes, without archetype input. The owned item permanently stores both rolls and exactly +1 to that attribute while worn. Checkout reveals the result; Items shows the bonus. Original attributes are never mutated. Current Stats and the actual encounter-entry attribute snapshot use the effective worn values. Unequipping removes the modifier; incompatible feline/inanimate bodies receive no human-jewelry bonus.

Shared placement enforces one ring per hand and one bracelet per arm, with automatic first-free left/right placement. Initial ordinary placement also allows one necklace, one earring pair and one anklet per ankle. Existing household jewelry and saved household outfits use the same capacity checks, retaining ownership rather than replacing or discarding another item. Jewelry may be worn with usable human hands without needing a clothing-changing stall.

Charity’s dialogue guidance now appreciates sincere, consistent kindness and concern, distinguishes intrusive probing, permits a lower-lip bite only when she reciprocates flirtation, and a hair tuck behind her LEFT ear when nervous. Gestures are contextual, not repeated every reply. Full household scheduling and guarded lore/access mechanics remain separate work.

Validation: 1,321 named automated cases across 78 suites passed, including 11 new Mystery Box cases and all 15 ordinary retail cases. Ten browser checks cover the counter quantity drawer, purchase, lifetime cutoff, reload, actual Items equip/remove, effective Stats, mobile width and uncaught errors. The existing ordinary-retail browser run also passed all 13 checks. Synthetic saves only; no owner data or paid AI requests used. Evidence: `docs/releases/cherished-mystery-box-development-tests.json` and `cherished-mystery-box-development-browser.json`.

Next exact implementation task: the already-approved limited enchanted display, Monday 06:00 cap refill, rolling 24-hour per-player cooldown, +10 maximum-resource gear and real utility hooks. Do not reopen Mystery Box design or claim weather/scent/light/noise effects functional before implementing their adapters. No new quest or hideout design is needed to finish retail.

## Scope correction and Charity interaction review

Owner prioritises store exploration/transactions, not quest/hideout expansion. Hidden entrance is not a separate quest: Charity invitation requires+100relationship AND completed20thmask mastery challenge, superseding5shiftaccess. Hideout is anti-Countess NPC/player Resistance seeking Hub Crystals to activate Departure Spire; details deferred. Ordinary retail is implemented/tested but UNPUBLISHED; boxes/enchanted coding stillpending. Do not claim all store functionality complete or re-ask approved mechanics/branch.

New personality proposal in CHERISHED-TOUCH-COMPLETE-LOCATION-DRAFT.md covers actual familiarity, kindness/rudeness/flirting/broken-trust reactions, forms and varied mannerisms; not yet owner-approved. Core traits/disclosure already established. Next actual work: implement agreed MysteryBox/enchanted purchase/equipment functionality on foundations; owner may refine new interaction defaults alongside it.

## Protected suit framework pinned for later

Suit1FireandIceadult service/bottle-worker profile saved in CHARITY-PROTECTED-SUITS-DESIGN.md; other2undefined. Owner prioritises location foundations and defers suit/venue depth. Any actual worn trap suit is replaced so Charity keeps3regardless of her wishes; separate from Monday retail deliveries/helper. No implementation or save changes. Next return to Cherished Touch’s broader framework and already-approved enchanted coding, without reopening decided retail rules or asking for more suit profiles now.

## Charity protected suits defined

Owner: exactly3Countess-supplied suits would permanently replace base form and assign NPC roles. Charity refuses sale/use, secures them and proactively warns admitted visitors of effects while withholding Countess provenance. Separate from coverage mask/20thtemporary trial. Owner suggests+70ordinary private-hall relationship threshold; not previously fixed (+75is lore,+90is coverage), so confirm precise value. No automatic room unlock/handling or NPC omniscience. No runtime changes; enchanted coding still outstanding on foundations.

## Organised stock — delivery-person support confirmed

Owner: stock remains organised because the delivery person tidies it out of sympathy for Charity. Preserve as genuine practical support, with no invented helper name/backstory/secret knowledge. Link actual organisation to delivery records when implemented; no inspection-based restock or secret reveal. Household/location draft updated; no new runtime change. Next continue genuinely new location/household/access refinements, without repeating approved frontage/shower/stock decisions.

## Charity review correction — eight-minute shower

Owner approves exterior/public-floor direction, and requires a shower-head attachment on the existing tub plus an8-IN-GAME-MINUTE normal shower for Charity. No default25-minute bath. Household runtime remains pending; this is a confirmed design requirement. Avoid repeating prior whole-house summaries or reopening approved frontage questions. Next review only genuinely new private-room/access details while continuing agreed shop implementation.

## Complete Cherished Touch/location-household proposal prepared

Owner wants the full physical store/private home assessed, not a household-only gap list. Complete review draft: CHERISHED-TOUCH-COMPLETE-LOCATION-DRAFT.md. Covers exterior/H/Ccounter spacing/access/Istalls/Ghall/Fstock and newly confirmed spare skinsuits/Charity-only guild reveal/A-B-Jbedroom-care-laundry/D-Efood-dining, preserving the actual diagram and all agreed shop rules. New finishes/personal preferences/access refinements are PROPOSED, not approved or implemented. No “Anders” entity recovered; use established Underworld/Guild terminology.

Next design discussion: review frontage/sales floor and counter/back-room access first, then storage/stalls and household selections. Enchanted coding remains outstanding on the same foundations branch, with no need to repeat already approved effects/prices. Ordinary retail remains implemented/tested but unpublished; live109unchanged.

## Cherished Touch first sales-floor implementation — development verified

Source `3c73f0e0194b148260f06bc29f42d9d2f1ececcd` on foundations. Existing room graph remains intact. Clothing racks now use the shared apartment-navigation layer frames for category -> male/female item style -> cut/sleeve -> color -> preview -> basket. Back and selected choices persist. Ordinary stock remains available. The once-per-player45goldbundle supports all five chosen pieces. Real closed-stall fitting previews shop property without granting ownership or losing the original outfit. Moving/changing body invalidates the try-on.

Basket review and payment require the actual counter and usable human hands/speech. Atomic checkout validates options/canonical prices, available gold, bundle history and current basket revision before issuing distinct owned items and a saved receipt. It applies the best permanent tier or a one-time10%checkout discount, consumes a voucher only after payment, and prevents replayed payment. Routine implementation detail: fractional discounted totals round UP once on the whole checkout to integer gold; this is visible in the UI and remains owner-reviewable. Earned voucher/shift data is the future quest adapter’s responsibility; no free customer-facing reward button was added. No returns.

Bought pieces appear in Items using the same shared layer frames for item selection. They can be worn/removed in a closed stall or accessible private changing space, appear in Equip/current appearance, and retain exact variant/condition/ownership through reload. Shared clothing-layer conflict checks protect existing belongings and reject overlapping household presets until the bought piece is removed. Cursed-footwear and body/encounter rules remain enforced. No original-player residence, delivery-to-nonexistent-storage, wardrobe laundering or bought-piece saved preset integration is claimed.

Validation: **1,310automated cases across77suites** and **118local browser checks** (13newretail,78legacy,27Erin) passed.15retail module tests cover hierarchy, strict variants, unlimited ordinary stock, exact paid ownership, bundle cap, discounts/failed payments/replay/reload, fitting and equipment interactions. Mobile screenshot visually inspected. Evidence: `docs/releases/cherished-sales-floor-development-tests.json` and `cherished-sales-floor-development-verification.json`. Owner saves untouched; no paid AI requests.

**Not published. Public gameplay remains1.0.109.** Next exact action: implement the separate counter slice—Mystery Box three-quantity cap/random jewelry/equipped attribute modifiers and slot limits, then limited enchanted stock/weekly caps/cooldown and functional resource/utility hooks. Do not sell practical effects as working before their real adapters exist. Charity’s real household/controller, dynamic dialogue/knowledge gates, six-hour mask coverage/rewards and twentieth mastery trial remain substantial later work. The source drawing and approved economics are retained; no new room design is needed.

## Enchanted prices and weekly caps approved

Owner accepts Dryweave350/cap2,scent scarf600/cap1,lantern250/cap2,Quietstep500/cap1,and+10Health/Stamina/Resolveclothing500/cap1each. Monday06:00refills UP TO caps, no unsold accumulation. Core retail design ready for first staged implementation: shared drawers/variants/fitting/cart/atomic checkout/discounts/owned items/box modifiers/stock/cooldowns. Utility enchantments require real functional hooks; Charity routines, coverage and20thtrial remain substantial later work. Current live109unchanged; no new gameplay implemented. Next exact action: build approved retail slice, then focused/full checks, with remaining major quest parameters explicit.

## Resource enchantment maximum-only rule approved

Owner confirms shirt+10maxHealth,pants+10maxStamina,hat+10maxResolveonly while validly worn. Normal recovery fills added capacity; equipping never refills or repeatedly accumulates bonuses. Removal restores underlying max and clamps excess current resource; preserve actual damage/spending. Next propose coherent pricing/Monday quantities for seven approved enchanted designs. Implementation still pending.

## First enchanted set approved; resource pieces added

Owner approves Dryweave jacket, scent scarf, Lantern brooch and Quietstep shoes; adds shirt+10Health, pants+10Stamina, hat+10Resolve. Pool/max/current semantics unresolved; proposed maximum-only while worn with normal recovery/no equip refill requires clarification. Prices/weekly quantities remain open. Designs only; functional effects not yet implemented. Next clarify resource effect then propose coherent prices and Monday stock for seven items.

## Practical enchanted display direction

Owner prefers utility rather than additional stat boosts: clothing stays dry in rain and wearer scent is masked against scent-based animal detection. Additional review ideas: modest local-light brooch and footstep-dampening shoes. Names/effects beyond owner examples, prices and weekly quantities pending. Scoped code has scent memories/animal behavior but no complete weather/wetness or roaming-pack scent-detection system; functional effect adapters required before sale. No universal danger immunity/secret reveals. Next: review first effect set, then price/limited stock and exact hooks. Design only.

## Universal item drawer requirement confirmed

Owner confirms layered item interactions across the game must reuse the shared drawer overlay system, not store-specific forms/many fields. One active layer, Back/parent and preserved choices. Tops example sufficient; no additional category sketch needed. Record in universal template and shop draft. Existing runtime compliance still requires implementation/audit; do not claim universal migration done. Next: continue Cherished Touch implementation planning/remaining transaction and limited-stock details using this contract.

## Shop drawer hierarchy and checkout discount approved

Owner confirms one-time10%covers entire successful checkout. Consume only after payment; display before. Use existing drawer overlays: Tops -> male/female style -> V/crew-neck and long/short-sleeve choices -> basic color -> item preview/basket/fitting. One active layer, Back and retained selections; equivalent category/bundle navigation. No forced body/gender change. Duplicate voice input is the same approval, not another action. Next: round out checkout rounding/voucher records and remaining limited enchanted stock, then implement the approved shop slice. Design only.

## Original Cherished Touch drawing visually reviewed

Owner reuploaded the drawing; visual comparison now completed. Current A–Jgraph appears consistent, including four stalls, bedroom-only bath/laundry, kitchen-dining link and distinct emergency/guild routes. See CHERISHED-TOUCH.md for room/fixture audit. The gap is functional shop/household/Charity/quest implementation, not an invented new layout. Original image visible in chat; no local image copy claimed. Next: finish remaining limited-enchantment/checkout/trial parameters and stage the approved shop build using this plan. Stay with Cherished Touch; personal residence remains future. No gameplay change.

## Mystery Box bulk-purchase exception confirmed

Owner exempts boxes from enchanted cooldown/one-per-transaction limit: buy up to3in one checkout or across visits, then permanent3quantity cap. Charity has plenty.450goldfor3before discounts; each item has its own persistent random+1roll. Boxes do not consume/reset ordinary enchanted cooldown; deliveries/forms/reload do not reset box cap. Next: actual limited enchanted catalogue/weekly restock amounts and remaining service details. Design only.

## Enchanted cooldown approved

Owner approves rolling24IN-GAMEhours between successful enchanted purchases per player, max1enchanted item per transaction. Persist across visits/forms/reload/midnight; Monday restock does not reset it. Ordinary goods unaffected; failed checkout/browsing does not consume it. Next clarify Mystery Box classification under this cooldown, then limited catalogue/weekly counts. Design only.

## Cherished Touch availability and deliveries confirmed

Ordinary clothing never sells out: purchased shelf item automatically replaced. Enchanted stock limited; one enchanted item per transaction plus persistent anti-reentry restriction. Deliveries everyMonday06:00in-game. Proposed rolling24in-game-hour enchanted cooldown NOT yet approved; exact limited-stock pool/counts and Mystery Box cooldown classification pending. Existing once-only bundle/max3box caps retained. Next: confirm cooldown, then enchanted stock/delivery details. Design only; live109unchanged.

## Checkout and personal wardrobe policies confirmed

Bundle is once per player. Discounts shown/applied before purchase. No returns for nondefective goods/wrong color. Bought clothes persist as selectable owned items for appropriate closet/dresser storage, washing and re-wear. Original player residence is FUTURE/unbuilt; no invented address, storage teleport or existing completed integration. One-time discount checkout scope/rounding and general wardrobe adapters remain to define. Design only; live109unchanged.

## Jewelry stacking approved with per-side caps

Owner allows same-attribute bonuses to stack across validly worn pieces. ONE bracelet per arm, ONE ring per hand (final spoken wording supersedes initial two-rings phrase). Mystery Box per-item roll remains+1only; stronger future jewelry deferred. Existing item-ID accessory slots do not enforce these caps; shared equipment integration is still needed. Necklace/anklet caps and full drop pool remain unresolved. Next: fitting/checkout/stock policies and remaining catalog choices. Design only.

## Mystery Box mechanics confirmed

150goldbase; wearable jewelry (necklace/bracelet/anklet examples), each with+1to one randomly rolled attribute independent of archetype, active ONLY while worn. Maximum3purchases per player; preserve roll/item/purchase identity across reload/form changes. No permanent stat point or invented curse. Stacking, jewelry-type selection/distribution and equipment-region limits remain to refine. Next clarify same-attribute stacking across valid worn pieces, then checkout/stock policy. Design only.

## Clothing variants and selectable starter bundle approved

Owner defines top neckline/sleeves/colors; briefs/boxers and hipsters/briefs; ankle/crew/thigh-high socks; cargo/booty/high-waisted shorts; male rain-resistant hoodie-like jacket and female rain-resistant fur-trim hood jacket; colors throughout.45gold bundle lets player customize each of its five included items. Category prices unchanged; selection must persist into real item/appearance/narration. Detailed remaining cuts/fit and one-bundle limit unresolved. Next: owner’s Mystery Box design. Design only; live109unchanged.

## Catalogue prices approved; legacy umbrella owner-only

Owner doubles individual clothing proposal: tops16,underwear10,socks6,shorts24,trousers/skirts36,dresses60,shoes50,jackets/cardigans50gold. Bundle45andMysteryBox150unchanged. Legacy umbrella removed from retail and reserved solely for explicit owner awards to selected players; old50price historical. Variant stock/checkout/rounding/bundle repeat policy and MysteryBox effects remain to design. No shop gameplay or owner-grant mechanism implemented.

## Charity+50cryptic hints; catalogue review begins

Owner permits guarded cryptic hints around+50without naming the threat, with gradual further disclosure. An actual Countess encounter provides legitimate knowledge for relationship-dependent private discussion; typed metagame name alone does not. Recorded in CHARITY-LEGACY-AUDIT.md. First ordinary catalogue/service proposal saved in CHERISHED-TOUCH-EXPANSION-DRAFT.md:8gold tops,18trousers,25shoes,45optional starter bundle; existing50umbrella/150Mystery Box anchors retained. New prices NOT approved or implemented. Next review catalogue price/style range and service/discount policies together.

## Charity public exhaustion deflection confirmed

Owner approves meals/tea at counter and chores/care in quiet windows. Asked about fatigue, she laughs and credits dedication to consistent customer service, with varied contextual deflections. Low-trust/unknowing players must not learn Countess pressure through narration; premature discussion itself may risk a physical Countess appearance. Preserve actual player knowledge, relationship75+, first-cylinder and privacy gates; no automatic spawn or keyword-script mandate. Next: draft ordinary catalogue/pricing and continue household/personality detail, leaving hidden encounter rules clearly pending. Design only.

## Charity routine pressure confirmed — hidden threat

Owner: Charity pushes until she must close, with at most roughly6hours recovery. Hidden motivation is prior resistance/attempts and the Countess targeting her. Rest/substitution risks antagonizing the Countess; detected replacement may cause a dangerous physical shop appearance. Conditional threat only; no automatic spawn, combat outcome or detection odds. Keep hidden cause out of ordinary player narration; detection/cylinder-gate integration remains unresolved. Next: meals/care/home chores and rest/reopening around the counter. Design only; live109unchanged.

## Charity twentieth-completion branch confirmed

Owner adds temporary mask binding after20completed missions: standard form mastery governs release, player lives alongside Charity under her relevant restrictions, and the form is not retained. Success awards2,000gold and a usable150-point mastery item for a chosen form. This is the special exception to ordinary safe shift-end removal; normal shifts still have no form-mastery reward. Exact rarity, restriction schedule, reward interaction with ordinary500pay and post-challenge repeats remain open. Existing Easter Egg150Tier Mastery XP is a source lead, not an already-functional equivalent item. Design only; live109unchanged. Next: refine this branch’s parameters, then finish catalogue/shop workflow before implementing the agreed package.

## Charity coverage correction — full commitment and role filter

Owner confirms six-hour in-game commitment once accepted, NO early leaving or handover (supersedes assistant proposal). Outward dialogue/behavior must be translated into Charity’s natural manner to maintain the substitution. Player need not initiate customer conversation; incoming customer interactions receive Charity-consistent responses, including routine operation. Private thoughts remain separate. Safe end-of-shift removal/return retained. Next: define mask/body/control/knowledge boundaries and shop task/customer model; no runtime implementation yet.

## Assist Charity permanent discount tiers confirmed

Owner adds permanent25%after10successful shifts and35%after15. Permanent10%starts at3; tiers replace, not stack. One-time10%rewards remain on first2; hidden-location service milestone remains5; gold and relationship rules unchanged. Next: shift workflow/handover and shop catalogue/checkout policies. Design only.

## Charity correction — +90relationship gates shift eligibility

Owner clarifies90trust means the existing per-player Charity relationship, not a separate trust meter. +90minimum to accept coverage; +5successful completion reward clamps at+100. Two shifts from exactly+90reach cap; further completions still earn gold/discount/access progress. Prior separate-mask-trust interpretations superseded. No gameplay change.

## Assist Charity repeat pay and relationship confirmed

Sixth and later successful completions pay500gold; prior250/300/350/400/450progression unchanged. Every successful completion grants+5individual Charity/player relationship, bounded−100to+100and awarded once. Staged10%discount and five-shift hidden-location milestone remain. No form mastery or automatic separate trust gain. Next: actual coverage/customer workflow, early handover and one-time discount use. Design only.

## Assist Charity reward schedule confirmed

Successful shifts1–5pay250/300/350/400/450gold respectively. First two completions give one-time10%discounts; third unlocks permanent10%, which continues. Fifth meets hidden-location service requirement; other access gates remain. Individual saved rewards, no mastery points. Unused voucher/rounding and post-fifth repeat/payment policy remain unresolved. Design only; current live game109unchanged.

## Assist Charity correction — five shifts

Owner confirms five successful completed shifts before the hidden-location service requirement is met. Replaces proposed three;250gold and10%discount remain proposals. Other trust/privacy/mask rules unchanged. Design only.

## Assist Charity quest rewards confirmed

Owner confirms gold plus future-purchase store discount, no form-mastery points, and several completed shifts before access to one hidden location beneath shop. Exact reward/discount/shift count pending. Review proposal only:250gold per six-hour completion,10%persistent noncompounding discount, three successful completions toward a private invitation. Keep trust90and existing privacy/cylinder conditions separate. Next discuss these proposed values and reliable completion/handover. No gameplay changes.

## Charity mask coverage — trust90supersedes legacy100

Owner permits periodic rest closures, inconvenient for Charity. At90trust she may offer voluntary appearance-mask coverage to a trusted friend so she can rest while the shop stays staffed. Keep trust90 separate from relationship75+disclosure; retain existing six-hour shift and safe mask return/removal rules. Next: compensation and actual shop handover/closure routine. Design only; no gameplay publication.

## Charity privacy and gradual disclosure confirmed

Initial consequence reminders are private to Charity; visible hesitation may reach the player. Owner references her arrival and brother history; exact lore not found in scoped local Markdown/0.8.71/0.8.84search, so preserve thread without inventing details. Relationship75+and first Hub Cylinder discovery open limited options gradually, not automatic full explanations. Sensitive discussion normally requires a genuinely private setting/audience, not floor/register chatter. Saved in CHARITY-LEGACY-AUDIT.md. Next: everyday shop operation/rest coverage; deeper lore details can wait. Design only.

## Charity disclosure refinement — relationship75+

Owner sets sensitive disclosure eligibility at per-player relationship75or higher. No direct speech block; the game reminds Charity of consequences for excessive explicitness/honesty. Exact reminder visibility, triggers and consequences remain to be designed. Keep75relationship separate from Assist Charity100%trust and cylinder progression. Next clarify whether reminders are private or observable, then author bounded disclosure topics. Design only; no gameplay change.

## Charity refinement — concealed resistance and continued captivity

Owner confirms big-talker conversational proposal and resistance beyond what the game detects, while Charity remains captive/restricted. Saved in CHARITY-LEGACY-AUDIT.md and universal template. Next: clarify how restrictions constrain disclosure/actions before designing actual enforcement. No gameplay changes or publication.

## Charity legacy recovered — next discussion grounded in existing design

Owner explicitly requests legacy-first review of Charity “The Gifted Gabber.” Audit saved in CHARITY-LEGACY-AUDIT.md: established personality/appearance, Countess opposition and bounded resistance/knowledge, five existing quest concepts, posted50gold umbrella/150gold Mystery Box, Mon–Fri24h display, temporary-mask6-hour shop coverage safeguards. These designs are largely informational, not playable services. Next: refine her actual voice/routine and store-hours coverage, then catalogue/economy and Advertising Job, then Assist Charity. Preserve First Steps and concealed disclosure gates. No gameplay change.

## Next active design — Cherished Touch and the shop economy

Owner redirects from a sales employee to Cherished Touch. Baseline/source audit and connected review proposal saved in CHERISHED-TOUCH-EXPANSION-DRAFT.md. No shop changes or prices implemented. Existing map, First Steps and concealed-feature restrictions preserved. Next: discuss service/operating style and entry-level versus premium pricing, then draft catalogue/transactions/Charity household in the universal template. v1.0.109 remains published; owner requests its acceptance checklist pasted directly in chat as basic text.

## v1.0.109 — published and publicly verified

**[Play v1.0.109](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.109)** · [Testing checklist](V1.0.109-OWNER-ACCEPTANCE.md). Runtime `383fc926b3fe3a1284a15fb068863a775e0d1597` is published on main and foundations. [Pages deployment44364156631](https://github.com/Uderiel/Epi-Center/actions/runs/44364156631) succeeded. **1,295automated cases across76suites,205local and205public browser checks passed;166public runtime/image files match**. Evidence: `docs/releases/v1.0.109-release-summary.json`, `v1.0.109-tests.json`, `v1.0.109-public-browser-summary.json`, `v1.0.109-live-verification.json`.

Included: reusable shared activities with Priya and equipped Erin in either home, saved invitations/progress/pause/departure, immediate delegation/reclaim lead updates, real meal preparation, local/private AI context, Priya’s mid-routine feedback and all31owner-approved room/utility illustrations connected in-game. No network multiplayer or additional NPC activity adapter is claimed. Existing owner saves were not modified; real AI prose, Android usability, owner saves and long-session balance remain owner acceptance. General restocking and additional recipes remain deferred.

**Next exact action:** owner testing through the linked checklist, then reproduce and fix concrete findings. No deployment/check is still running or waiting on owner approval. Documents and universal design template reflect this implementation. Earlier candidate/development-only entries below are historical.

## v1.0.109 release candidate — publication in progress

Owner authorized publication. Shared activities in both homes, Priya’s routine feedback and all31approved room-art integrations are included. Local browser verification passed205checks across8flows (78legacy,38cat,27Erin,21Nadia,18Richard,10corrections,8shared,5everyday). Final automated verification passed1,295cases across76suites, including immediate delegation/reclaim lead updates. Publication evidence follows.

[Playable link and owner checklist](V1.0.109-OWNER-ACCEPTANCE.md). Next exact action: commit the versioned candidate, push main and foundations, wait for Pages deployment, compare runtime/assets publicly, rerun the same public browser flows, and save final evidence. Public gameplay remains108until verified. Owner saves and paid AI remain acceptance items; multiplayer and wider NPC adapters remain deferred. No additional owner confirmation is needed.

## Shared activities — first development integration verified

Source `b09ffe290d0042260a6d5e5747357d5271488063` on `rebuild/1.0-foundations`; public gameplay remains v1.0.108. Generic shared activity lifecycle plus a home adapter support viewing, reading and cooking in Priya’s or Erin’s actual home. Present Priya or equipped Erin can suggest an optional activity. Suggestions expire and require explicit acceptance. Saved progress, pause/resume, stopping, per-person departure and changing the activity lead are implemented. Voluntary delegation/reclaim changes the lead without resetting progress or mastery. No network multiplayer or additional NPC integration is claimed.

Cooking commits real ingredients at start, creates one real meal at completion, and records interrupted preparation without a refund or completion exploit. Priya’s completed meal is usable in Items; Erin’s goes into her existing prepared-food list. Reading uses Erin’s actual selected chapter or a public fictional harbor story at Priya’s; it does not expose private manuscripts. Read-aloud wording is used if the player cannot handle a book. TV fiction, periodic dialogue and comfortable intervals remain bounded by actual events. AI context carries only local participation and current progress; internal form participation/control is withheld from NPC packets. Activity changes invalidate late AI replies.

Validation:1,294automated cases across76suites pass.156local browser checks pass:78legacy,38cat/hosting,27Erin,8shared activity and5everyday UI. Final read-aloud wording was followed by adapter tests and syntax checks. Evidence: `docs/releases/shared-activities-development-verification.json` and `shared-activities-development-tests.json`. Earlier isolated UI test required its new art dependency; corrected the fixture. One legacy-browser attempt targeted obsolete local port8766; reran successfully at8767. Existing released108screenshots/evidence preserved.

Next exact action: review owner feedback on this first shared slice, then prepare a versioned release and perform publication verification when publishing. Not deployed. Outstanding: actual paid AI narrative quality, owner saves/mobile acceptance, broader NPC adapters, interactive ingredients/recipe alternatives, long-term restocking, and multiplayer. Shared overworld/private homes and workplaces/group quest instances remain a future multiplayer direction only. Discord bridge remains deferred.

## Owner-approved room art connected — development only

Owner approves revised Erin/Priya images and all four utility closets; earlier Richard/Nadia approval retained. All31manifest entries now approved. Added shared room-art renderer to existing room views for Erin, Priya, Nadia and Richard; hall views additionally expose an expandable utility-cupboard illustration, including Richard’s bot charger. Removed Richard’s obsolete review label. No new rooms, inventory, access permissions or utility simulation are created by an illustration. Existing navigation controls access; no image appears in other object drawers.

Validation: all31approved mappings resolve to existing files; invalid-room guard and modified UI syntax pass. Five isolated local browser checks pass, covering art references and prior activity/progress/privacy/host-wait behavior. Public asset bytes were verified previously; new UI integration is not deployed. Foundations branch contains this plus the Priya everyday feedback slice. Public gameplay remains1.0.108. Next: continue Priya shared activity design/implementation, then release regression/browser verification before publishing the combined gameplay update.

## Priya everyday interaction — first refinement implemented on development

Actual household jobs now emit one mid-activity detail for writing, fictional television, stocked meal/lunch preparation and yoga. Audible remarks use a saved 45-minute cooldown and saved per-job detail marker, preventing reload repetition. Cat company remarks offer attention without creating contact or choosing the player response. Flats hear ordinary self-talk without revealing an undisclosed player. Only physically observable jobs emit feedback; no remote writing, imaginary ingredients or private manuscript contents. The UI shows elapsed/duration for a locally present routine, including a cat visitor. When Priya is elsewhere it hides her exact activity and progress, retaining the accepted refreshment preparation wait control.

Existing natural visit-wrap and physical departure behavior retained. This slice does not implement a shared player-driven sustained reading/cooking/TV controller, household restocking, new relationship scenes or room-art wiring. Those remain follow-up scope; do not describe this as all four refinement areas finished. Public gameplay remains1.0.108.

Validation:17daily tests (including6new locality/cooldown/reload/stock/cat/flats cases),28cat,40flats,18household cases;38existing cat/hosting browser checks and4new UI checks pass. Synthetic local saves and AI-off only; paid AI prose/owner save acceptance pending. One initial browser attempt used the interim hidden hosting controls; corrected the visibility behavior and reran successfully. Original release screenshot/evidence preserved.

Next: review this first interaction slice, then extend the shared sustained activity controls to Priya and review her contextual dialogue against actual owner testing. No new deployment performed. Discord remains deferred.

## Room-art refinement complete — publicly verified

31 current review assets: six Erin contemporary revisions, six Priya sparse-salt-lamp revisions, four new utility cupboard views. Replacements use canonical filenames; no duplicate rejected versions. Accepted Richard/Nadia room art unchanged. Floor briefs use Priya 2F, Erin 3C, Nadia 6E, Richard 7A. Manifest hashes and dimensions validated for all 31. Gameplay remains verified v1.0.108. Both branches published at asset commit ac60ed5; Pages run44346667354 succeeded and all31public PNG hashes match the manifest. Evidence: docs/releases/household-room-art-refinement-verification.json. Discord bridge deferred at owner request; later provide step-by-step setup. After art, review Priya gaps with owner before selecting refinements.

## Room-art refinement in progress — replacements, not duplicates

Erin's six room images have been revised in place for a younger contemporary, comfortable adult style; third-floor views were specified. Original filenames remain and rejected files are replaced, with previous hashes retained only as metadata/history. Priya's six edits are processing (second-floor views, sparse salt lamps, varied soft lighting and quartz/citrine/topaz). Four utility/laundry cupboard views still need generation, including Richard's bot charging stand. Accepted Richard/Nadia files are unchanged. No gameplay code changed by this art checkpoint.

Branch `rebuild/1.0-foundations`; parent `8c29811`. Live108 remains publicly verified. Exact next action: finish Priya edits, generate4utility views, verify31canonicalimages/no duplicates and accepted-file hashes, update gallery/manifest, commit/push both branches and verify deployed image bytes. Discord bridge discussed only; no Discord connection, bot or raw message import exists yet. Proposed bridge uses a read-only bot and private companion repository, with token kept in Actions secrets.

## v1.0.108 — published and publicly verified

**[Play v1.0.108](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.108)**. Tested runtime `662f1344ba8c0b5b292fc1b5e7ffa6e442cb4500` is on `rebuild/1.0-foundations` and `main`. Passed **1,266 automated cases across 74 suites**, **192 local and 192 public browser checks** (78 legacy, 38 cat, 27 Erin, 21 Nadia, 18 Richard, 10 corrections) and **52 deployed-file comparisons**. [Pages deployment succeeded](https://github.com/Uderiel/Epi-Center/actions/runs/44341634943). One initial public navigation hit the old five-second harness timeout; thirty-second navigation allowance and rerun passed. All requested checks actually ran. No remaining release-verification failure.

[Richard implementation/limits](RICHARD-HOUSEHOLD-IMPLEMENTATION.md) · [Owner testing checklist](V1.0.108-OWNER-ACCEPTANCE.md). Richard's suite/routines/owned belongings/authorized bot service and weekly100gold fee, individual signed NPC/player relationships, Nadia post-sniff park options and old lunch-booking rescheduling are implemented. Existing saves/mastery/possessions and work/pay are preserved; synthetic saves only were tested. Real paid AI quality, owner saves, native Android and long-session financial balance remain **owner acceptance pending**. Unbuilt venues/boutique/multiplayer and intimate equipment-use scenes are deferred.

**Next exact action:** complete owner-requested art refinements after this verified release: six Priya revisions with sparse salt lamps and varied quartz/citrine/topaz, six younger contemporary Erin revisions, and four utility/laundry cupboard views including Richard's bot charging stand. Preserve accepted Richard/Nadia images. These follow-up assets are not yet generated; no new gameplay change is needed to begin them. User will review saved assets later and does not want further failed inline-display attempts. Historical checkpoints below retain their original evidence status.

## v1.0.108 tested candidate — publication pending

Richard's first playable nine-space suite, routines/owned belongings/authorized bot service and100gold weekly fee are integrated, alongside directed NPC/player relationships and the two107testing corrections. **1,266automated cases across74suites** and **192local browser checks** pass (78legacy,38cat,27Erin,21Nadia,18Richard,10corrections). [Implementation and limits](RICHARD-HOUSEHOLD-IMPLEMENTATION.md) · [Owner checklist](V1.0.108-OWNER-ACCEPTANCE.md). New art corrections remain the next follow-up after this release.

Branch `rebuild/1.0-foundations`; prior checkpoint `8581dde`. Exact next action: commit tested candidate, promote fast-forward to main, verify Pages/runtime bytes and repeat192checks publicly, then save final evidence. Do not call108live before verification. Real provider quality, owner saves, Android and long-session balance remain pending; unsupported venues/boutique/multiplayer are deferred. Current public baseline107. Owner data untouched.

## Owner art review — follow-up after current release verification

Owner accepts Nadia's apartment and Richard's suite image sets. Refine Priya's six images: too many Himalayan pink salt lamps; use them sparingly and vary lighting/decor while retaining calm neutral holistic character. Refine Erin's six images: current art looks too old/grandmotherly; make it a younger adult woman's contemporary, comfortable, modest apartment, preserving her books, practical desk, throw and authored belongings rather than adding inherited/luxury styling.

Add **four separate hallway utility-closet illustrations**, one per residence. Show actual laundry machines and cleaning storage; Richard's suite utility cupboard also includes the maid-bot charging stand. These are fixture/detail views within existing halls, not new transit rooms or changes to room graphs. Existing hallway images show the broader entrance and do not substitute for utility interiors. Save accepted originals/revisions and record final selection; do not overwrite approved Richard/Nadia room art as part of this correction.

Owner explicitly asks to do this after finishing the current implementation/release. Current verification:1266automated cases pass; final6browser suites/publication pending. Exact next action: finish v1.0.108 tested publication, then generate revised Priya/Erin art and four utility detail views. User does not want further attempted inline image display. Current public107until verified108promotion.

## v1.0.108 active candidate — owner testing corrections and Richard implementation

Owner authorizes fixing Nadia/Dart post-sniff options, handling old lunch-overlap meetings, directed individual NPC-to-player relationship meters (including animals), and finishing Richard for the next tested publication. Approves interrupted-plan/late-night behavior and bot pausing new paid services when its100gold weekly fee cannot be paid. Published baseline stays107.

Implemented in development: fixed park invitations wrongly requiring Nadia at home; old booked meetings overlapping12:00–13:00return to approved with conflict reason and require a new Scheduler time, with no further attendance/reward and no erasure of completed historical records. Shared signed−100…+100relationship ledger stores independent NPC/player pairs, preserves legacy actor scalars through adapters and separates body-recognition metadata from the original player's relationship. Erin's cooperative trust/mastery remain distinct. Added8relationship tests, one actual post-sniff invitation test and2legacy-lunch tests, all passing. Existing Priya test now expects relationship continuity across forms while familiarity stays separate. First full run found that superseded expectation; full rerun and browser release checks are pending. Dev/public displays and universal interaction tuning still need completion.

Branch `rebuild/1.0-foundations`; parent `4d9d922`. Exact next action: finish Richard root/scene/navigation/UI/AI-privacy integration and household/billing/fixture behavior, then focused tests/full regression/browser before publication. Owner reports artwork missing because they viewedmain: confirmed27files on development branch via GitHub API; no new runtime promotion to main. Direct art folder: https://github.com/Uderiel/Epi-Center/tree/rebuild/1.0-foundations/rebuild/hub/assets/room-art-review . Do not claim108live. Existing owner saves untouched.

## 27-room art review batch complete — files verified and saved

All **27 images** are saved in `rebuild/hub/assets/room-art-review/`: Richard 9, Nadia 6, Erin 6 and Priya 6. Each file decodes successfully; dimensions, byte sizes, SHA-256 and source briefs are recorded in `docs/releases/household-room-art-manifest.json`. Twenty-six sources are 1536×1024; Nadia’s closet is 1535×1024. They match the approximately 3:2 composition of the 1100×733 display frame but have not been resized. Gallery: `docs/HOUSEHOLD-ROOM-ART-REVIEW.md`. These are generated environment concepts, awaiting owner review; written layout/permission rules remain authoritative. Existing approved artwork is unchanged. Not wired into game or promoted to main.

Branch `rebuild/1.0-foundations`; prior artwork commit `e913a16`. Richard’s implementation remains unfinished at checkpoint `3e4588e` plus later catalog refinements. Bot fee is confirmed **100 gold per week**, with entry-hall cupboard charging/cleaning supplies, laundry nearby and explicit spending permission before orders. Recurring billing is not implemented yet. No full new runtime regression/browser result is claimed by this art batch.

Exact next action: take owner image corrections, then finish Richard suite root/scene/navigation/UI/private-AI integration, functional furnishing/grooming/accessory/bot/stock/billing controls, focused tests and full regression/browser checks before promotion. Do not describe Richard as published or release-ready. User will review hub assets later; stop further attempted inline image displays. Current public game remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Bot weekly cost and four-household room-art request

Owner sets Richard's bot service to100gold/week, approves entry-hall utility charging cupboard/laundry nearby and reaffirms purchase authorization. Requests room illustrations for Richard/Nadia/Erin/Priya. Existing artwork frame verified1100×733 (~3:2), not730. Generating separate review assets for9Richard+6eachotherhome=27rooms; preserve approved artwork. No illustrations generated/wired/published yet at this checkpoint.

Branch `rebuild/1.0-foundations`; parent `e72ccf1`. Documentation-only decisions; Richard runtime integration remains unfinished. Next exact action: generate and save the room-art review batch and manifest, then return to suite integration, finances and functional tests. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard balcony confirmed — shade umbrellas and glass/metal railing

Owner accepts chairs/table/lighting/planters and adds small umbrellas shading the drinks table, plus glass railing with metal support posts and mounting brackets. Saved draft/design and unpublished fixture catalog. Umbrella controls and actual suite UI remain pending; no gameplay test/release claim.

Branch `rebuild/1.0-foundations`; parent `776b1a4`. Syntax check only. Exact next action: settle bot service/charging storage placement, consolidate approved suite inventory, then complete integration and functional tests before publishing. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard bathrooms and grooming confirmed

Owner accepts master walk-in shower/soaking tub and simpler guest shower/towels/toiletries; adds private moisturizers, facial creams and trimmer/shaver for presentable, clean appearance and deliberate stubble/hair grooming. Saved design/catalog. New tub/tool/care use actions and saved grooming effects remain pending; no automatic appearance change or implemented control claimed.

Branch `rebuild/1.0-foundations`; parent `406b3e5`. Syntax check only, no new runtime tests/publication. Exact next action: finish balcony/bot-area review, then integrate and test all approved suite fixtures and ownership/privacy rules. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard guest bedroom confirmed — neutral, impersonal, motorized blinds

Owner accepts conventional guest furnishings, tasteful generic subtly sensual artwork, and motorized blackout blinds with bedside remote. No personal/intimate belongings in guest room. Updated design and unpublished fixture catalog; remote state/controls and artwork asset remain pending. No new image or behavior test claimed.

Branch `rebuild/1.0-foundations`; parent `ee9f713`. Syntax check only; no new release. Exact next action: finish remaining bathroom/balcony/bot-station walkthrough, then connect and test suite controls including blind persistence. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard dressing details confirmed — shoes, socks, colognes and watches

Owner accepts upscale restrained grooming/wardrobe and adds multiple dress shoes, dresser sock storage, expensive cologne choices and tabletop watch collection with daily selection. Added dresser/child fixtures and proposed unbranded sock/watch/cologne catalog entries. Ownership, selected wear/scent, finite applications and actual selection controls still require integration/tests; no runtime use or publication claimed.

Branch `rebuild/1.0-foundations`; parent `6d293e6`. Syntax checks only. Exact next action: complete owner room walkthrough, then implement watch/shoe/sock/fragrance selection and persistence alongside suite integration. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard master bedroom — darker elegant private furnishings

Owner specifies steel four-poster bed, integrated foot-end stocks, under-bed cage/storage, attachment points and a dedicated private adult-equipment drawer. Recorded non-graphically in design notes; unpublished fixture catalog updated. No equipment-use or sexual-scene mechanics implemented; inspection and room access do not initiate contact or confinement. Bot confidentiality/private-room rules remain.

Branch `rebuild/1.0-foundations`; parent `68fabbb`. Documentation/catalog checkpoint only; syntax check, no behavior/browser/release claim. Exact next action: continue room walkthrough, then complete suite integration and permissions tests; private-equipment drawer must be included in private-storage guards before wiring UI. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard bar selection and fitness breakfast inventory confirmed

Owner requests distinct beers/wines/whiskeys/rums/vodkas/mixers plus whey, hemp hearts, berries and milk for varied fitness breakfasts, and suggests bot-organized personal vitamins. Saved requirements; expanded unpublished catalog with unbranded drink varieties, finite ingredients, shake/bowl/mixed-drink recipes and an organizer fixture. Actual UI selection, vitamin sorting/use and music controls remain pending. The spoken claim that sound controls were already added was premature; only the fixture was authored.

Branch `rebuild/1.0-foundations`; parent `ce93bcc`. Syntax check only, no new runtime/behavior/browser test or publication claim. Exact next action: finish owner room walkthrough, then implement stock/recipe choice and bot jobs with focused tests before suite release. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard living-room furnishings accepted; ambient sound system added

Owner accepts proposed seating/workspace/workout arrangement, throw/coasters/drinks trolley and adds soundbar/sound system for ambient music. Saved approval in draft/design and added sound-system fixture to the unpublished suite catalog. Music state/controls/narration and actual audio remain unimplemented; no playback or tests claimed. Living-room furnishings approved, not a new release.

Branch `rebuild/1.0-foundations`; parent `3e4588e`. Exact next action: continue owner room walkthrough, then finish suite UI/schedule/privacy integration and focused tests, including real music controls and local narration. Richard WIP is not live. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard runtime checkpoint — written, integration/testing incomplete

Branch `rebuild/1.0-foundations`; parent `480b9df`. Added individually authored nine-room Suite7A catalog (hall, living/workout/workspace, kitchen/bar, guest bedroom, guest bathroom, master bedroom, walk-in wardrobe, master bathroom, balcony), owned wardrobe/products/food, scoped guest permissions, Richard-authorized bot preparation/delivery/housekeeping/supply jobs, timed guest activities, explicit personal offers and once-per-rejection −3 behavior. Added daily-controller hooks and draft routine/correspondence module plus draft UI. Shared serving source now recognizes Richard. Existing Richard test file passes; new modules pass syntax checks. New household-specific tests, actual UI script/scene/navigation integration, full regression, browser checks and release remain pending. No new Richard gameplay is published; public v1.0.107 remains unchanged. Voice's “ready” statement was premature and corrected.

Known implementation review items: report-source signature must use actual department orders; UI/root/build/floor/scene/AI private-context integration is unfinished; standalone report review/correspondence needs acceptance coverage; household rules and all new helpers need atomicity/authorization tests. Unavailable city venues/actual dining-out services are deferred, so the draft routine must not be reported as complete Richard social travel. Prototype appearance and maid-bot name are not final assets. Exact next action after the owner's walkthrough: finish integration and source/privacy boundaries, author focused tests, then full regression/browser verification. Do not publish this WIP or describe it as tested/ready. Preserve all107 evidence and owner saves.

## Richard limited reciprocity and selfish advancement focus confirmed

Poor spontaneous personal follow-up, especially toward subordinates. A recent actual favor can prompt a personal check-in or immediate offer, but if it goes nowhere he considers his obligation fulfilled. Advancement/promotion remain central. Supersedes proposed consistently attentive friendship; no automatic leave grant or invented favor. Saved draft/design.

Branch `rebuild/1.0-foundations`; parent `482bfe5`. Documentation only; no runtime/tests/release. Next exact action: consolidate confirmed social profile and identify only consequential remaining gaps before implementing Richard's agreed household/social slice. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard selective vulnerability confirmed

With a trusted confidant Richard admits mistakes/shares worries as a request for practical advice. He expects limited judgment and solutions to prevent recurrence or correct consequences, and guards against appearing weak. No automatic numerical trust threshold, invented past mistake or public confession. Saved draft/design.

Branch `rebuild/1.0-foundations`; parent `5250d54`. Documentation only, no runtime/tests/release. Next exact action: refine reciprocal friendship follow-ups and then consolidate confirmed versus proposed social traits before implementing. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard flirting and Erin possibility confirmed

Suggestive banter first; actual receptivity leads to more direct, confident, often boastful pursuit. Richard can reciprocate Erin's expressed personal interest despite their workplace roles, but insists on privacy. No default relationship or automatic escalation. Keep secretary work/pay/bonuses separate and retain ordinary witnessed-presence/consent and bot-confidentiality rules. Saved draft/design.

Branch `rebuild/1.0-foundations`; parent `4e5a1af`. Documentation only; no runtime/tests/release. Exact next action: review friendship follow-ups and personal vulnerability, then consolidate remaining social design for implementation. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard rejection tuning confirmed — minus three points

Owner fixes personal rejection to −3 signed relationship points per resolved event, clamped to −100…+100, with calm demeanor/space and once-per-event saved memory. Exact tuning is now settled; older unspecified-amount notes are superseded. Existing workplace extra-task refusal rules remain separate.

Branch `rebuild/1.0-foundations`; parent `586ecc2`. Documentation only; no runtime/tests/publication. Next exact action: review Richard's flirting/interest expression and how he distinguishes social interest from professional attention, then remaining personal vulnerability and friendship follow-ups. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard personal rejection — calm demeanor, small signed relationship loss

Owner confirms Richard keeps composure and gives space, but records rejection and loses a small amount of relationship toward the specific interacting player/NPC on the existing −100…+100 scale. Exact amount remains unspecified. Saved in draft/design with once-per-event persistence and separate existing workplace-refusal rules. No runtime implementation or tests claimed.

Branch `rebuild/1.0-foundations`; parent `f30f733`. Exact next action: complete remaining social-design review and select small rejection tuning before implementing the agreed Richard package. Current public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 . Voice preference: no unsolicited spoken acknowledgments or backchannels during the user's explanation.

## Richard challenged-story and contradiction response confirmed

He can graciously concede some embellishment while standing by the general story. Direct contradiction first gets playful deflection; persistence increases irritation. No automatic retaliation or forced agreement. Saved in draft/design. User also requests uninterrupted voice turns: stop unsolicited “mm-hmm”/laughter/backchannel interruptions and allow their full reply.

Branch `rebuild/1.0-foundations`; parent `f32b69e`. Documentation only, no runtime/tests/release. Next exact action: allow owner to finish their thought, then continue remaining social-personality review without repetitive acknowledgments or interruptions. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard social voice confirmed — storyteller and guarded managerial status

Owner defines confident, boisterous banter and embellished stories/accomplishments, enjoying audience engagement. Jokes at his expense prompt subtle deflection/subject changes; he rationalizes social distance through managerial morale/efficiency. This supersedes proposed enjoyment of reciprocal teasing. Character claims are not objective event history or automatic morale/punishment mechanics. Saved in draft/design.

Branch `rebuild/1.0-foundations`; parent `1cbef48`. Documentation only; no runtime/test/release change. Exact next action: review response to others' choices/disagreement and personal boundaries, then consolidate social voice for implementation. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard social personality remains under review — networking distinction confirmed

Owner corrects premature design-complete claim: workplace personality exists, broader social behavior still needs review. Richard enjoys Erin/Nadia's company without requiring networking value; he takes networking opportunities with people in higher positions. Saved distinction and open social-personality questions in draft/design notes. Do not infer that every social exchange is instrumental.

Branch `rebuild/1.0-foundations`; parent `0cad3d0`. Documentation only; no runtime/test/release change. Exact next action: review off-duty humor and behavior, group dynamics, disagreement and personal boundaries before calling Richard's social design complete. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard evening rhythm, guest access and weekend report correspondence confirmed

Owner approves proposed outing rhythm and guest-access split. Before bed Richard may review actually updated sales/marketing reports. Nadia and Erin are his most likely weekend contacts for proposed Monday schedule additions. Preserve actual report sources, Daniel's sales role, saved correspondence and Scheduler booking; a message is not accepted extra work or an automatically booked appointment. Added to draft/design.

Branch `rebuild/1.0-foundations`; parent `e1b6b64`. Documentation only; no runtime/tests/release change. Exact next action: consolidate Richard's approved suite, routine, wardrobe, bot and correspondence into implementation scope; use actual available venues and distinguish deferred location services. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard bot confidentiality and restricted initiative confirmed

Bot socializes only at Richard's request and does not independently offer guest services. It may seek financial permission; routine authorized housekeeping continues. Richard's existing guest offer authorizes matching fulfillment without another approval. Private-area permission must come explicitly from Richard. Work information, overheard conversations and witnessed work remain confidential; public/guest AI contexts must not leak them. Updated earlier contradictory offer wording in both draft and design notes, plus shared template.

Branch `rebuild/1.0-foundations`; parent `23d1f68`. Documentation only; no runtime, tests or publication change. Next exact action: consolidate Richard's routine and suite implementation scope with these explicit bot permissions; do not claim a bot is already playable. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard wardrobe identity confirmed

Restrained colors across work/leisure; Richard sees professional attire as credibility, managerial status and personal appeal. Off-duty style remains consistent, with upscale semi-casual options for comfort or slightly showier detailing. These are character beliefs, not automatic social bonuses. Saved in Richard's draft/design; individual garment selections remain proposed.

Branch `rebuild/1.0-foundations`; parent `56c27dc`. Documentation only; no runtime/test/release change. Exact next action: refine Richard's outing frequency and home wind-down, then consolidate the complete approved household scope for implementation. Current public: https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard maid bot duties and host-offer authorization confirmed

Bot handles cleaning, laundry, routine supply management, guest refreshments and guest food prep with natural deference to Richard. Purchases/new private access require authorization. Richard's actual food/drink offer already authorizes fulfillment of a guest's matching selection; no duplicate approval prompt. Saved shared delegated-hospitality requirement, real stock/preparation and exactly-once handover boundaries in draft/design/template.

Branch `rebuild/1.0-foundations`; parent `44c3829`. Documentation only, no new runtime or test claim. Exact next action: continue broad Richard wardrobe/daily-social review, then implement the agreed suite and household jobs using these recorded service permissions. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard maid bot presentation confirmed

Initial owned household bot: clearly mechanical, efficient, competent and subtly dry-humored. A future flesh-covered model is Richard's likely upgrade preference when available, not an existing purchase or current bot. Saved in Richard's draft and design notes. Exact name/styling and household duty boundaries remain open.

Branch `rebuild/1.0-foundations`; parent `e424ced`. Documentation only; no runtime, tests or release change. Next exact action: refine bot initiative, guest service and private-room/workspace permissions, then finish the household design. Public game remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Applewood suite standard confirmed — Richard7A

Saved shared suite contract in APPLEWOOD-SUITE-DESIGN.md and linked it from Richard's draft, location sheets and universal template. Suites have larger rooms/storage/floor space, a guest bedroom between entry hall and master bedroom, guest bathroom closest to kitchen, attached master bathroom, improved city views and a balcony for sitting outside. Final door adjacency is still to be authored; Nadia's unit is not automatically reclassified.

Branch `rebuild/1.0-foundations`; parent `920dc79`. Documentation only, no runtime changes or new tests. Exact next action: draft Richard's expanded suite graph and real fixtures/household-bot jobs, review it with owner, then implement the agreed scope. Public build remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard suite requirements confirmed

Owner specifies upscale Suite7A with a living-space home gym, bar/drink-focused kitchen, snacks and quick meals, entertainment technology above Nadia's, an integrated living-room workspace networked to the TV, a personal cleaning/household maid bot, and a separate guest bedroom. Saved in Richard's draft and design notes. Exact gym equipment, bot identity/capability details and furnishings remain proposals; no unimplemented bot jobs or completed cleaning are claimed.

Branch `rebuild/1.0-foundations`; parent `a4c2a3f`. Documentation only; no runtime or test change. Next exact action: review the expanded suite layout and bot's ordinary household duties, then implement the agreed scope with real permissions, stock, job time and room navigation. Public remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard owner refinement — socialite and dining-out emphasis

Owner confirms Richard is outward-facing and enjoys exploring city venues/clubs; dining out takes priority over cooking or hosting. He is currently single. A possible Research Center romance is future scope, with no partner or relationship established. Updated Richard's review draft; earlier home-centered proposals are superseded. Unimplemented venues cannot become fabricated completed outings.

Branch `rebuild/1.0-foundations`; parent `2fd6d50`. Documentation only; no runtime change, new test run or release. Next exact action: continue reviewing his city/social rhythm and distinct household, then implement the agreed slice with actual venue availability and travel. Public build remains https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 .

## Richard household refinement — draft ready for owner review

Following published v1.0.107, Richard is the active next character; Nadia/Dart owner testing remains pending and does not block design work. Read [Richard household/refinement draft](RICHARD-HOUSEHOLD-REFINEMENT-DRAFT.md). Existing manager identity, Suite7A, secretary boundaries, task payments, office systems and civilian combat remain canon. New home atmosphere, routines, interests, wardrobe, food and social depth are explicitly proposed, not implemented or published. No new form, romance gate, faction allegiance or pet is assumed.

Branch `rebuild/1.0-foundations`; parent `06adfb5`. Documentation only; no gameplay change or new test claim. Exact next action: review the broad Richard draft with the owner, capture refinements, then implement the agreed household slice using shared systems. Keep v1.0.107 owner checklist active and resolve reported regressions. Public game: https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107 . Character queue: Richard → Daniel Mercer → sales employee.

## v1.0.107 — published and publicly verified

[Play v1.0.107](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.107). Tested runtime commit `a8e33b2a9d11c2e361bfca8819bda96d39ac6acf` on `rebuild/1.0-foundations` and `main`. Passed **1,235 automated cases across 70 suites**, **160 local and 160 public browser checks** (78 existing-world, 38 Priya-cat, 27 Erin, 17 Nadia), and **32 deployed runtime-file comparisons**. [Successful Pages deployment](https://github.com/Uderiel/Epi-Center/actions/runs/44319985615). Evidence: `docs/releases/v1.0.107-*`.

Nadia’s distinct Unit 6E, nested household drawers, owned wardrobe/makeup/care/food, actual supply payments/laundry, routines and lunch commute, independent Dart, canine input translation and optional visits/ordinary collar/kennel choices are implemented. [Implementation and limits](NADIA-DART-IMPLEMENTATION.md) · [Owner checklist](V1.0.107-OWNER-ACCEPTANCE.md). Shared boutique services remain deferred. Real paid AI quality, owner saves, native Android and long-session balance remain **owner acceptance pending**. Owner saves were never loaded or modified. Nadia’s supply budget is finite; no invisible daycare or automatic unpaid employee work is invented.

Relevant handoff, master plan, character draft, universal template, README and changelog are updated. Next exact action: owner tests the checklist and reports corrections; address those before starting Richard → Daniel Mercer → named sales employee. This completes the approved first playable Nadia/Dart release, not the deferred boutique project. Historical checkpoints below retain their original status.

## Nadia/Dart integration checkpoint — unpublished v1.0.107 candidate

Branch `rebuild/1.0-foundations`; parent `70256be`. Household drawers, six-room navigation, floor/scene presence, ongoing guest activities, optional canine visit/collar/kennel choices, finite restocking and laundry are now wired in the development candidate. The earlier targeted core checks passed; a fresh full regression run is in progress. New integration and browser acceptance remain pending. These changes are not a published or owner-accepted release.

Exact next action: verify guest permissions, collar/kennel cleanup on form release, real travel and save persistence; add integration coverage, run the full regression and browser suites, then update release evidence before promotion. Boutique boarding/daycare remains deferred. Public build remains [v1.0.106](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.106); owner saves are untouched. This checkpoint preserves unfinished implementation safely.

## Nadia/Dart runtime checkpoint — core routines pass, UI integration active

Branch `rebuild/1.0-foundations`; parent5ce83d3. Implemented independent Dart state/needs/scent marks/greeting/play/AI-intent validation; Nadia household ownership,77piece wardrobe/presets/products/makeup/food/serving/ideas; physical morning/lunch/evening jobs and building/world travel.13Dart,12household and5daily targeted cases pass, alongside13canine-input and6lunch cases. Actual lunch trip returns Nadia to H_W before13:00in the new route test; morning reaches work and evening performs feed→shower→water→casual outfit→Hub walk. Restored existing shared Back-frame API after targeted tests caught a wrapper mismatch. Serving source now supports Nadia while Priya serving tests still pass.

Not yet playable or published: scene/floor/navigation/composer/UI/AI integration, public/private visit and ordinary collar/home route, real fixture actions/restocking and full browser/regression release checks remain. Shared boutique services stay deferred. Latest earlier full suite was1,184cases before these new modules. Exact next action: finish household controls and actual encounter wiring, add integration tests, rerun full suite/browser and publish only tested candidate. Public106/runtimead28cc1 unchanged. Owner saves untouched. This development checkpoint preserves unfinished code safely.

## Canine intent parser checkpoint — core13cases pass, integration pending

Branch `rebuild/1.0-foundations`; parent7554252. Owner approves greeting flow and requires shared human-input→canine-expression translation. Added canine-expression.js and13targeted cases for explicit/starred signals, protest/withdrawal/sniff/play, private thought/form channel, negation/hypothetical/third-person guards and sanitized NPC packets. No runtime composer/Dart wiring yet; public106 unchanged. Exact next action: integrate this parser with actual body/presence/authority and independent Dart/household interaction reducers; preserve private raw wording and existing personalization. Lunch scaffold/core home/catalog remain at prior committed WIP; do not report new home playable.

## Safe implementation checkpoint — lunch patched, Nadia home scaffold unwired

Branch `rebuild/1.0-foundations`; parentd3b7098. Shared workplace-schedule module now supplies noon–one lunch to named employees and receptionist duties; booking excludes overlap and productive-minute accounting excludes lunch without retroactive wage edits. Six direct lunch cases and latest full1,184case run pass. Existing office workflow test updated for12:30being lunch. Began reusable character-home residence/navigation factory and Nadia-specific six-room/77piece wardrobe, makeup/product/food/fixture data. These new home files only pass syntax checks; they are not integrated or claimed playable.

Exact next action: implement Nadia household/state/timed jobs and independent Dart actor, wire scene/floor/navigation/UI/AI boundaries, verify complete lunch commute, add targeted/browser tests, then full release checks. Boutique service engine remains deferred. Public106/runtimead28cc1 unchanged; no107publication. Preserve historical106release evidence and owner saves. This WIP is committed to development for safe continuation.

## Canine personalization and actual territorial recognition confirmed

Branch `rebuild/1.0-foundations`; parentd59d0af with uncommitted lunch/home scaffolding. Owner confirms generic Kibbles has no default female identity; actual player personalization governs gender/name. Dart’s sniff greeting and chosen player response establish familiarity; both may recognize actual other-dog park marks and learn Dart’s scent. Added requirements and illustrative dialogue to Nadia/Dart draft/template. Lunch target/full regression most recently1,184cases passed before new home scaffolding; no107release or home integration/browser pass. Exact next action: provide requested sample lines, implement real Dart/mark/familiarity records and household adapter, preserve user choice and actual existing mark history.

## Shared one-hour lunch and Nadia morning/evening order confirmed

Branch `rebuild/1.0-foundations`; parent673d70a. Owner sets12:00–13:00lunch for all third-floor Tech Center employees and confirms morning calisthenics→shower→breakfast/marketing-email review, Dart nose-nudge→whimper→door-circling, physical midday check, and evening feed→shower→water→casual change→daily Central Hub walk/possible Kibbles encounter. Stone surfaces confirmed. Saved immediately; broad impact is not a reason to defer recording. Exact next action: patch common lunch scheduling/work/booking exclusions, run targeted/full tests, then implement Nadia/Dart household with actual complete commute/care timing. Public106 unchanged; no new runtime pass/publication claimed.

## Nadia/Dart stays active focus — daily-rhythm review

Branch `rebuild/1.0-foundations`; parent2480aef. Owner confirms disciplined/obedient/protective Dart and completion order Nadia/Dart→Richard→DanielMercer→sales employee. Recorded next spoken-review routine/mannerisms and actual16-minute outdoor one-way office route. Proposed longer lunch home-care trip remains unapproved and needs full edge/appointment timing; do not fabricate deferred daycare or caregiver. Owner asks to keep daily/home/Dart work moving. Exact next action: present the connected rhythm and care proposal verbally, then finish agreed household implementation (latest runtime still106). Documentation-only checkpoint; no new tests/runtime/publication.

## Boutique services moved to shared future venue project

Branch `rebuild/1.0-foundations`; parent033705a. Owner chooses universal boutique service design during the boutique project rather than Nadia-specific boarding mechanics. Saved shared service/client boundary, confirmed hours and future canine-play requirements. Nadia/Dart home/behavior work can proceed independently; full workday care coverage remains explicit and unimplemented services cannot be reported as real bookings/care. Documentation only; no runtime/tests/publication. Exact next action: review/implement agreed independent Nadia household slice and retain shared boutique service/care dependency in backlog. Public106 unchanged.

## Nadia household/canine route expanded — owner decisions saved

Branch `rebuild/1.0-foundations`; parent f23675a. Owner accepts coordinated direction and adds larger evening/outing wardrobe/designer heels, multiple makeup routines, charcuterie hosting, guest-context home kennel, gentle animal-focused side, Dart bed-sharing/protection/toys/fresh quality dog food and a possible actual Hub Kibbles-to-home/collar route. Consolidated at top of Nadia/Dart draft with ordinary-collar/kennel boundaries, existing form rules, real travel and proposed functional package. No runtime/tests/publication changes. Public106 unchanged. Exact next action: review cohesive package verbally and settle care coverage/ordinary collar/kennel mechanics, then implement the agreed tested slice; preserve existing saves and do not activate unrelated boutique systems.

## Nadia fixtures, food and wardrobe direction confirmed

Branch `rebuild/1.0-foundations`; parent2e27bc3. Owner specifies elegant stands/upscale lighting, more advanced kitchen, refined food tastes and elegant/expensive-looking casual and professional clothes reflecting vanity. Saved coordinated review proposals for fixtures/appliances/food/wardrobe/vanity while keeping exact stock/brands/tuning unapproved and real usability/ownership requirements intact. Documentation only; no runtime/tests/publication. Exact next action: walk through the coordinated selection verbally, then continue home/Dart/boutique review and settle service coverage before implementing. Public106 unchanged.

## Boutique weekend hours confirmed

Branch `rebuild/1.0-foundations`; parent4a53fd2. Owner confirms Saturday/Sunday09:00–17:00, weekdays24hours unchanged. Saved as design authority in Nadia/Dart review and mapped-location notes; overnight boarding care/staffing remains distinct from storefront opening. Documentation only, no runtime or test changes/publication. Exact next action: settle boarding coverage/play/pickup design, then reconcile the location catalog and Priya shopping gates to the approved shared hours during implementation. Public106 unchanged.

## Nadia/Dart spoken refinements saved

Branch `rebuild/1.0-foundations`; parent f971f96. Owner confirms elegant/upscale but restrained6E, inherited-money background, better TV/home marketing workstation, optional off-hours staff idea reviews and self-interested Countess sympathy without automatic evil alignment. Approves Dart behavior; requires dynamic AI-supported canine play/contact in actual boutique sublevel play area, including Kibbles, with player agency and validated physical actions. Recorded distinctions between barriers/real access, shop hours/staff/rest window and prototype09–19gate versus reference weekday24h/weekends unspecified. Documentation only, no runtime/test/publication changes. Exact next action: explain hours clearly in voice, continue design review and settle weekend/service coverage before implementing home/Dart/boutique slice. Public106 unchanged.

## Nadia and Dart holistic design started — review draft

Branch `rebuild/1.0-foundations`; parent da2526f. Owner selects Nadia/Dart next: home routine, playable6E, independent dog behavior, boutique and potential kenneled-canine-player interaction. Added NADIA-AND-DART-HOUSEHOLD-REVIEW-DRAFT.md using the universal template; preserves approved Nadia personality/work, Dart identity and actual address. New apartment, daily life, food/wardrobe and boutique/play details are proposals, not implemented/approved facts. Identified real dependencies: no current boarding/interior actor services, midday care coverage and weekday24-hour reference versus narrower cat-shop prototype/weekend hours unspecified.

Public v1.0.106/runtime ad28cc1 remains unchanged. Documentation only; no runtime/save/asset edits or gameplay tests. Exact next action: review broad household/Dart direction, settle care and service-hours design, then implement the agreed slice. Do not invent full Sal/Terrence/Trixie behavior, dog duplication, confinement effects or completed care from reference text.

## v1.0.106 — finished, published and verified

[Play v1.0.106](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.106). Runtime **`ad28cc1d3ba48a654f5ce15f1be6679a6e458abe`** is on `rebuild/1.0-foundations` and `main`. [Pages Actions run 44303324525](https://github.com/Uderiel/Epi-Center/actions/runs/44303324525) succeeded. All **25** checked deployed runtime files match the tested local bytes.

**1,178 named automated cases across 64 suites; 143 local and 143 public browser checks pass** (78 existing/regression, 38 cat/household, 27 Erin refinement). Syntax, module paths, whitespace and current documentation links pass. Browser tests use isolated synthetic saves and mocked generation, not owner data or paid-provider calls.

Implemented: ongoing Erin read/watch/bath/cook/eat/dishes/awake-rest/nap sessions and completion/satisfaction; couch blanket; revocable mastered interval/day/bedtime delegation through existing home/office adapters; occasional contextual private commentary; bounded natural departures for the four current NPCs; actual Priya writing/cat chatter; separate saved home personal email with Priya and AI expansion; day/state work inbox with stable references; separate Scheduler booking/cancellation. Existing art, original identity/resources, mastery, belongings and save slots remain intact. [Implementation](ERIN-REFINEMENT-IMPLEMENTATION.md) · [Owner checklist](V1.0.106-OWNER-ACCEPTANCE.md).

Limits: no new automatic city commute, independent offscreen Erin, phone, full Maya/Lena actors, new shops/restaurants or new weekly social scheduler. Future form activity/delegation adapters need their own authored capabilities. Real Featherless quality, private Worker deployment, native Android and the owner’s long-running saves still need acceptance. Existing Priya cat/flats/visits remain covered by regression; no owner save was reset.

Exact next action: owner acceptance when safely parked using the linked version/checklist, then reproduce corrections. In parallel, Nadia is the recommended next character-design review; established addresses remain Nadia 6E, Daniel/Crystal 4C and Richard 7A, with full interiors still to design. Universal template and Erin/handoff/design/README/changelog documents are updated. This following evidence commit changes no runtime; earlier pending notes below are historical.

## Final106resource correction tested — deployment verification pending

Branch `rebuild/1.0-foundations`; parent c35c4d1. Final audit retains normal awake fatigue progression during sustained activities, with direct automated and actual-browser coverage. All1,178named automated cases across64suites and143local browser groups pass (78existing,38cat/household,27Erin). No runtime scope addition. Exact next action: publish this corrected candidate, compare public runtime bytes and rerun all143public browser groups, then save exact runtime/public evidence. Owner saves remain untouched; paid AI quality/native Android still need acceptance.

## v1.0.106 — final verification candidate

Branch `rebuild/1.0-foundations`; prior runtime checkpoint fae9c56. Approved Erin refinements are implemented: saved sustained activities and satisfaction, couch blanket, revocable mastered delegation, contextual commentary, natural NPC departure, Priya audible household chatter, personal email, state-specific work inbox and separate Scheduler. Existing saves/art/core mastery and resources are preserved. [Implementation](ERIN-REFINEMENT-IMPLEMENTATION.md) · [Owner checklist](V1.0.106-OWNER-ACCEPTANCE.md).

Final candidate passes 1,177 named automated cases across64suites and142local browser checks (78regression,38cat/household,26Erin refinement). Syntax, module paths and whitespace pass. No106public success claimed yet. Public105 remains live until verification. Exact next action: freeze source, complete final regression and three browser suites, commit/push tested candidate, verify Pages bytes and public browser flows, then append exact runtime/evidence. Paid AI/private Worker/native Android acceptance remain unverified.

## Erin refinement runtime checkpoint — unpublished candidate

Branch `rebuild/1.0-foundations`; parent936b41e. First runtime candidate adds actual saved Erin read/watch/bath/awake-rest/nap/cooking/eating/dishes sessions, continue/stop, real couch blanket, recent-reading satisfaction, mastered interval/day/bedtime delegation and reclaim, bounded private commentary, personal home email/drafts/threads/AI expansion, day/state work email and separate Scheduler. Shared NPC departure guards and actual Priya writing/cat chatter are wired.15targeted cases pass; prior full run passed1,159named cases before the latest departure/ambience hooks. Full rerun active. No public106 or browser-success claim.

Exact next action: add direct departure/ambience/AI tests, inspect full regression, exercise actual UI with isolated browser saves, fix failures, then version/release docs and tested publication. Personal correspondence is in-game only. Public105/runtimeb55af9c remains unchanged. Owner saves untouched.

## Erin refinement implementation starting — correspondence and scheduler added

Branch `rebuild/1.0-foundations`; parent 3d63b98. Owner adds day/state-specific work correspondence, a separate home personal email app for integrated contacts, and appointment booking through a distinct Scheduler. Prior approved scope includes sustained activities/satisfaction, contextual commentary, natural departures, couch blanket and revocable mastered delegation. Design notes saved; runtime implementation and new tests are starting. Public v1.0.105 remains unchanged. Exact next action: implement correspondence/scheduler and shared activity/delegation adapters, run targeted/full regression and browser checks, update handoff before tested publication. No runtime success or106release claimed yet.

## Voluntary mastered-form delegation — owner decision saved

Branch `rebuild/1.0-foundations`; parent efdaea1. Owner authorizes a collaborative design where mastered active conscious forms may lead an agreed routine, interval or day until bedtime, with unconditional player reclaim and permanent mastery preserved. Recorded separate saved scope/expiry, physical interruption, body/authority boundaries and acceptance criteria in template and Erin draft. Existing routine delegation is not proof of full timed/day support. Documentation only; no new runtime/tests or publication. Exact next action: finish Erin design review, then implement agreed activity/delegation contracts through existing adapters and validate expiry/reclaim/reload/resource behavior. Public105 unchanged.

## Erin direction approved; living activity feedback required

Branch `rebuild/1.0-foundations`; parent 3688d2d. Owner approves Erin refinement direction and universal occasional contextual commentary (including mastered active forms), meaningful cooking/household interaction and present Priya’s audible self-talk/cat-directed speech. Template and draft distinguish voice from physical authority, real activity from invented outcomes, public speech from private thought and occasional engagement from constant chatter. Documentation only; no runtime/test/publication claim. Exact next action: finish review of proposed Erin additions, then implement the shared activity/satisfaction/commentary slice with ownership, interruption, privacy, reload and AI fallback checks. Public105 remains unchanged.

## Sustained activities and couch blanket — owner requirement saved

Branch `rebuild/1.0-foundations`; parent 81a637a. Owner requires real player-initiated ongoing watch/read/bath/rest/nap activities with contextual dialogue, and Erin’s usable long-couch throw blanket. Added shared activity lifecycle/completion/reload/interruption requirements and Erin-specific restoration detail to template/refinement. Source distinguishes existing autonomous jobs/Priya watch segments from the still-missing unified manual activity experience. Documentation only; no new runtime/tests or release. Public105 unchanged. Exact next action: continue holistic Erin review, then reconcile legacy blanket data and implement shared manual/autonomous activity state without duplicating clocks, effects or inventory.

## Erin reading reminder mismatch — source diagnosis saved

Branch `rebuild/1.0-foundations`; parent 7a522bc. Owner reports reading all short chapters but receiving another immediate generic reading desire. Manual/autonomous reading already saves lastReadAt; ordinary intention/preference generation does not consult it. Added completion-to-desire satisfaction requirement to Erin draft and universal template. No runtime fix or new tests yet. Public105 unchanged. Exact next action: continue owner review, then implement recent-reading acknowledgement and persisted reminder suppression with meaningful tests alongside agreed Erin refinements.

## Conversation continuity — owner decision saved

Branch `rebuild/1.0-foundations`; parent e0b3777. Owner confirms a universal natural-departure rule for engaged NPCs/forms: acknowledge commitments, close the exchange before leaving, and permit actual routine delays. Recorded in universal template and Erin refinement. Documentation only; no new runtime/test/publication claim. Exact next action: continue Erin review with an illustrative scene, then implement agreed shared departure behavior after reconciling current scheduler. Public v1.0.105 unchanged.

## Erin refinement and reusable authoring template — design checkpoint

Branch `rebuild/1.0-foundations`; parent `5ee54e6`. Owner selects Erin next and requires future broad-vibe briefs to produce complete NPC/form drafts. Added NPC-AND-FORM-DESIGN-TEMPLATE.md as the universal authoring checklist alongside the unchanged runtime living schema. Added ERIN-CHARACTER-REFINEMENT-DRAFT.md, preserving established Erin identity, body lifecycle, authority, household and work systems while proposing coherent voice, daily/social rhythm, reciprocal hosting and meaningful personal interactions. New details are proposals for review, not implemented or individually approved.

Public v1.0.105/runtime b55af9c remains unchanged. No runtime, save, artwork or balance edits; documentation whitespace/link checks only, no new gameplay tests. Exact next action: owner reviews Erin’s broad draft, then reconcile the agreed next slice against current runtime before implementation. Priya’s owner acceptance remains pending until safely parked. Checkpoint commit identifies these documents; no Pages promotion is needed for this design work.

## v1.0.105 — finished, published and verified

[Play v1.0.105](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.105). Tested runtime **`b55af9c3c78b4110ed8dad572cde0ad18663f508`** is pushed to `rebuild/1.0-foundations` and `main`. [Pages Actions run 44295892437](https://github.com/Uderiel/Epi-Center/actions/runs/44295892437) succeeded; all **32** checked deployed runtime files match the tested bytes.

**1,144 automated cases across 63 suites; 116 local and 116 public browser checks pass** (78 existing/regression plus 38 cat/household groups). Syntax, module paths and whitespace pass. Browser tests use isolated synthetic saves and mock AI; no owner saves or paid provider calls were used.

Implemented: approved first cat route, Common mastery and actual stay credit; voluntary contact, purring/private thoughts, care/litter, safe window route, collar belief/protest/removal, basic boutique purchases and separate fitting, a real scheduled home date; physical daily routines and interruptions; stock-backed real refreshment inventory with saved preparation/consumption; permanent conquered-flats revisits. Approved assets remain unchanged. [Implementation and limits](PRIYA-CAT-IMPLEMENTATION.md) · [Owner testing checklist](V1.0.105-OWNER-ACCEPTANCE.md).

Remaining limits: advanced boutique control products, full Maya/Lena NPCs, network multiplayer transport and automatic NPC income/general restocking are not implemented. Paid Featherless prose quality, private Worker deployment and native Android/established owner-save acceptance remain unverified. The home date is the implemented destination, with no automatic romance.

Exact next action: owner acceptance on the linked version, focusing on real AI text, existing saves, phone controls, interrupting routines/visits and optional cat/collar progression. Record version, form, location, game day/time, action and expected/actual outcome for corrections. All relevant handoff/design/plan/README/changelog documents are updated. Earlier candidate/deferred notes below are historical; this evidence commit changes no runtime.

## v1.0.105 — tested completion candidate, publication pending

Branch `rebuild/1.0-foundations`; previous checkpoint `923dba4`. The approved first Priya package is implemented: Common cat acquisition/mastery and stay agreement; voluntary contact, care, safe window route, collar belief/protest/removal, real basic boutique purchases and a scheduled home date; timed household routines and physical travel; real offered snack/drink inventory; permanent mastered-flats replay. Existing saves migrate additively. No owner save was opened or reset.

Validation: 1,144 named automated cases across 63 suites, 78 legacy and 38 cat/household local browser checks pass. Syntax/module paths and whitespace pass. Exact runtime commit and public evidence follow publication. See [implementation](PRIYA-CAT-IMPLEMENTATION.md) and [owner checklist](V1.0.105-OWNER-ACCEPTANCE.md). Current public release remains v1.0.104 until confirmed below. Exact next action: finish regression, commit the tested candidate, publish, compare deployed bytes and run both public browser suites.

## Priya105 integration checkpoint — browser fixes in progress

Branch `rebuild/1.0-foundations`; parentb6245cf; public104 unchanged. Daily controller now runs timed actual-room routines, pantry-backed meals/lunch/tea, private outfits, care, writing/TV, physical departures/returns, actual boutique trips/purchases and accepted guest refreshment preparation/handover.10daily-life and19cat-core targeted cases pass. Full automated run at the prior checkpoint passed1,132cases; one added retained-flats replay test has since passed separately. Existing78browser groups pass again after fixing irrelevant home-room state invalidating an office AI reply.

Dedicated cat browser flow covers offered form, capabilities, physical/negative signals, opt-in touch/lifting, litter/food, safe route, mastery/reload, saved stay, collar/removal and actual30minute home date. New enabled-daily hosting flow caught walking-in-home knock rejection; repaired by walking to the doorstep before granting entry. Full dedicated browser rerun is active; no final release/browser pass claimed yet.

Exact next action: finish dedicated hosting/inventory browser checks, add final capability/AI regression cases, rerun full suites and browsers, document prototype limits (advanced boutique control goods, unimplemented friend NPCs/private Worker) and publish only the tested105candidate. All owner saves remain untouched.

## Priya completion runtime checkpoint — unpublished work in progress

Branch `rebuild/1.0-foundations`; parent2b45f4d. Implemented first candidate: real inventory servings and legacy migration; permanent mastered flats replay; cat form/ownership/mastery, repeat use, stay progression/reset, feline speech/capabilities and action parsing, actual contact offers, litter/food/water, safe cat route, collar belief/protest/removal, basic boutique transaction reducer and home-date reducer. Cat UI and room fixtures are wired; no release verification yet. Existing household/flats tests and19new cat-core cases pass. First full regression has one harness failure for the new serving UI dependency; do not claim the full suite passes.

Still required: physical Priya daily-routine/host/outing/shopping integration, cat resource/AI/combat capability review, browser tests for actual controls/saves, full regression repairs, version105 release/handoff and public verification. Current public game is v1.0.104/runtime1931b6c; no candidate runtime has been promoted to main. Exact next action: implement the daily controller, then test the complete route through the browser rather than relying on pure reducers.

## Priya completion package authorized — implementation starting

Branch `rebuild/1.0-foundations`; parent `ff1d23f`; published game remainsv1.0.104/runtime1931b6c. Owner approves the consolidated daily-life/cat proposal for implementation and personalized testing, then publication after checks. Scope: Common cat form/mastery and six-day owned-cat default; actual stay/roaming; safe window/fire-escape; usable litter/food/care; optional present NPC interactions and authored sensory feedback; collar/recognition/protest/removal; real basic boutique purchases; actual date conclusion; permanent mastered-flats replay and usable snack/drink inventory. Advanced boutique control products still need their separate functional designs and are not silently activated.

Exact next action: implement real consumable serving inventory and durable flats replay first, then shared cat/body/lifecycle and home/schedule integrations. Add behavioral tests and browser flows, preserve owner saves, run full regression and publish only the tested candidate. Do not report this approved draft as implemented. No new tests or runtime deployment yet.

## Cat expression and boutique design follow-up

Branch `rebuild/1.0-foundations`; parent `a84aca0`; live runtime1931b6c unchanged. Owner confirms observable purring with or without asterisks, nearby NPC reaction, no cat human speech, persistent feline instincts with social-contact autonomy intact, and potential Pet Boutique shopping prompted by actual disruptive behaviour with collar pet-belief>=75. Recovered the actual boutique catalogue; only dog snacks are currently purchasable. Proposed cat-compatible goods, prices/funding and advanced catalogue effects remain review items, not newly active mechanics.

Updated PRIYA-CAT-ROUTE-REVIEW-DRAFT.md specifies action/thought/negation distinctions, local hearing, real travel/transactions and purchase/use separation. No runtime edits, tests or publication in this design checkpoint. Exact next action: owner review of shopping scope and remaining cat defaults, then implement the approved completion package and test before publishing. Saved locally.

## Cat engagement approvals — design checkpoint

Branch `rebuild/1.0-foundations`; parent `abddca2`; public remains v1.0.104/runtime1931b6c. Owner confirms Common mastery, roaming credit and safe window/fire-escape access. Adds a real usable apartment litter box; optional Priya and actual present guest/NPC interactions with the cat; prewritten sensory feedback; and player autonomy over accepting, avoiding and ending engagement. High Influence/instinct or collar belief must not stand in for interaction consent. No guest spawning, runtime implementation, new tests or publication in this documentation checkpoint.

Updated PRIYA-CAT-ROUTE-REVIEW-DRAFT.md distinguishes these approvals from still-proposed six-day owned-cat duration, collar milestones/re-equip and exact route geometry. Exact next action: complete owner review of remaining cat defaults and interaction coverage, then implement the approved package with real inventory servings, durable flats replay and household routines before publishing. Saved locally; no remote publication.

## Priya completion design — review before implementation/publication

Branch `rebuild/1.0-foundations`; parent draft checkpoint `46f3c8c`; public v1.0.104/runtime1931b6c unchanged. Owner approves the broad daily-life rhythm, repeatable per-save flats encounters with permanent conquered mastery and unchanged solitude gates, and real usable inventory servings for accepted snacks/drinks. Implementation has not started in this checkpoint. No new runtime tests or publication claimed.

Consolidated [cat route review draft](PRIYA-CAT-ROUTE-REVIEW-DRAFT.md) preserves the established cat/collar contract and separates proposed defaults: Common feline profile, six-day owned-cat stay, physical care/roaming/window access, recognition milestones, protest/re-equip handling and actual date conclusion. Owner explicitly asks to review this draft for gaps before proceeding; publication is held until the cat design and approved implementation package are completed.

Exact next action: present the consolidated draft, incorporate owner changes/approval, then implement durable flats replay, actual consumable inventory and approved routines/cat route with save/regression coverage. Draft is saved locally; no main promotion or remote publication.

## Daily-life proposal awaiting owner review

Branch `rebuild/1.0-foundations`; parent/evidence `27acb49`, published runtime `1931b6c` (v1.0.104). New review-only draft: [Priya daily life](PRIYA-DAILY-LIFE-REVIEW-DRAFT.md). Proposes a coherent weekday/weekend rhythm, home care/food/wardrobe, real guest/outing scheduling and future cat hooks, preserving established work/jog contracts. None of these proposed autonomous routines is approved or implemented by this documentation checkpoint. No runtime files changed; no new tests or deployment claimed. Existing1100automated/78public-browser results belong to published104.

Exact next action: owner reviews broad rhythm/social balance; revise/confirm the draft, then implement approved routines and consolidate the remaining cat contract. No main promotion/publication of this proposal before review. This checkpoint is saved locally; no remote push requested for the draft yet.

## v1.0.104 — published and publicly verified

Runtime **`1931b6c7a34d8cd2719c8d9f2518a7ba8cfb07b1`**, pushed to `rebuild/1.0-foundations` and `main`; evidence-only commit follows. [Play v1.0.104](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.104). Pages build1379607652 / Actions44221789929 succeeded. All36changed runtime files (including both owner-uploaded JPEGs and approved portrait) byte-match the published candidate. Owner image commits were preserved via merge35daf0e; no owner save was reset.

Ordinary dialogue now stays dialogue unless an explicit game action is requested. Recipient options, audible local speech and response invalidation share actual room/tile/floor presence. Meetings include Daniel/Richard exchanges; room-address speech includes present listeners. Priya can offer a real later invitation despite an earlier greeting, normal home entry uses actual floor/door controls, and an accepted invitation to Erin’s home produces a physical escort. Departures and worn-object travel/activity changes are reported immediately.

Applewood now has a lobby and floor corridors: Priya2F, Erin3C, Daniel4C, Nadia6E, Richard7A. Labels remain unknown until a real visit/answered knock; no names from an omniscient directory. Private homes cannot be crossed through the district map. Other residents’ private interiors remain unimplemented.

The full three-stage flats passage remains visible before/during/after AI enrichment; AI can expand but cannot replace the authored result. It is a faithful expanded passage, not a claim of recovered verbatim historical text. Uploaded worn/unworn JPEGs switch by actual state, unchanged: `assets/Priya-Flats-Worn.jpg`1080×1080 and `Priya-Flats-Unworn.jpg`300×300. The lower-resolution original is intentionally not regenerated.

Reception Work has one live checklist for daily source reports, document errands, meetings, current duties and lunch. Collection controls appear at the physical source; flags persist. New additional-report writing snapshots actual shipped/pending/cancelled ledger totals and marketing campaign; existing saved written answers retain their old source contract. No invented growth or returns. Dev supports current-form mastery fixtures and weekday/time selection (forward to next occurrence using normal elapsed simulation). A private, explicit non-graphic Erin action updates saved arousal; AI text does not grant consent or mechanical gains. Existing outfits, food/care ownership and finite stock remain intact.

Validation: 1,100 named automated cases plus entity assertions across61suites, syntax/module paths,78local and78public isolated Chromium groups PASS;36deployed runtime file comparisons PASS. [Owner checklist](V1.0.104-OWNER-ACCEPTANCE.md); [correction tracker](V1.0.104-CORRECTION-TRACKER.md). Tests use synthetic saves and mocked generation, never reset owner slots or spend provider credit.

Limits: paid Featherless prose quality and deployed private Worker revision are unverified. Source and self-contained Worker bundle are updated; Pages publishing does not deploy the Worker. Public health probe returned403 and is not evidence of an authenticated service failure. Current packets request expanded narration even with an older backend. Truly networked multiplayer delivery is not added: hearing applies to actual local presence records. No new NPC romance/climax system, cat/collar, automatically invented visits or household restocking. Native Android/owner-save acceptance remains necessary.

Exact next action: owner acceptance against this live version, especially actual Featherless dialogue/narration quality and native Android. Use V1.0.104-OWNER-ACCEPTANCE.md, preserve existing slots, reproduce further reported issues before the next change. Private Worker deployment requires the existing owner Cloudflare account; updated bundle is ready in services/ai/deploy-worker.mjs. No secrets should be sent in chat.

## v1.0.104 correction candidate — local checks passing, publication pending

Branch `rebuild/1.0-foundations`; previous checkpoint `928d23c`; public v1.0.103. Runtime includes dialogue/presence/floors, meetings, social following, full flats text/activity feed, work checklist/source-backed reports, mastery/day-time tools, lunch guidance and non-graphic arousal events. Local verification: 1,100 named cases plus entity assertions across 61 suites, syntax/module paths and 77 isolated browser checks pass. Exact count is recorded in release JSON.

New upstream owner uploads found on main `efb2444`: exact worn/unworn flats JPEGs (1080px/300px). Next: merge these additive image commits, wire the approved assets, test state/reload switching, update handoff, rerun regression/public checks and publish. No image blocker remains after merge. Paid-model quality/private Worker deployment remain unverified; backend source bundle is prepared, Pages alone does not deploy it. Preserve all owner saves.


## Owner correction pass in progress — v1.0.104

Branch `rebuild/1.0-foundations`; parent `4f6216a`. Received real mobile testing corrections covering AI keyword routing/prose, meetings/local hearing/presence, apartment floors/access/following, flats detail/travel/images, office workflow/reports/lunch and generic dev controls. [Tracked acceptance cases](V1.0.104-CORRECTION-TRACKER.md). Current public version remains v1.0.103. No fixes/tests/deployment claimed yet. Supplied image previews are visible but downloadable originals are not in the filesystem; asset wiring can proceed while original bytes are requested. Exact next action: reproduce and correct AI mechanics-vs-dialogue routing plus room-local presence.

## v1.0.103 — household interactions finished, published and verified

**[Play v1.0.103](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.103)**. Branch `rebuild/1.0-foundations`; tested gameplay commit **`76c4942569facb569160e8b2b003ff4157932cf1`** is pushed to rebuild and main. Pages build1379469596 and [Actions run44213172819](https://github.com/Uderiel/Epi-Center/actions/runs/44213172819) succeeded. All14checked public runtime files, including the unchanged approved portrait, match the tested local bytes. Evidence: `docs/releases/v1.0.103-live-verification.json`.

**1,090named automated cases plus entity assertions across60suites;65local and65public isolated Chromium groups PASS.** Syntax/module paths/whitespace PASS. Public checks exercise ordinary friend permission/entry/exit, actual private outfit change, stock decrement/preparation/consumption/meal/snack, saved ownership/stock/outfit, both apartments’ product/shower controls and reload, old drawers/NPCs/flats/Erin/jogging, and mocked AI/settings. Browser fixtures use consistent canonical scheduler clocks; no real save is reset. Paid-provider prose quality/native Android remain untested; cloud Chromium needed its certificate-trust workaround, while independent file verification used the validating HTTP client.

Implemented: Priya’s own17pieces/eight coordinated presets/three custom slots; timed private requested outfit changes with actual worn records; finite tea/snack/ingredient stock, additions, meals, consumption and dishes;23usable care products with saved body effects; functional Erin shower products and preserved bath preparation; normal identity-bound friend entry; whole-apartment neutral crystal styling and subdued hallway chakra/acupuncture charts. Ownership stays separate, original saves/appearance/resources and the unique flats lifecycle remain intact. [Full implementation](PRIYA-HOUSEHOLD-IMPLEMENTATION.md) · [Current owner checklist](V1.0.103-OWNER-ACCEPTANCE.md).

Limits: no new automatic restocking or complete autonomous household/social scheduler; outfit changes are requested actions and retain the existing footwear routine. Lena/Maya receive friend-identity policy without spawning their unimplemented full NPCs. No new cat/collar, disease or medical/combat system is introduced. Approved outfit and food actions are implemented, not merely reserved for a future draft. No runtime deployment blocker remains.

**Exact next action:** take the owner’s queued testing corrections, preserve their saves, reproduce each against this version, and fix them in the next candidate. All relevant handoff/status/plan/design/changelog/README documents are updated. This following evidence commit changes documentation/capture only; the gameplay commit above identifies the verified runtime. Earlier notes saying household interaction is still pending or publication is incomplete are historical and superseded.

## v1.0.103 — complete household candidate tested; publication in progress

Branch `rebuild/1.0-foundations`; parent `188590a`. Owner approves the concrete household selection and neutral holistic palette, and explicitly requires outfit/food interactability **before publishing**. This candidate implements it:17pieces/eight presets/three custom outfit slots, real private NPC outfit-change jobs, separate Priya ownership, finite food/tea/ingredients, preparation/additions/consumption/dishes,23usable care products and actual shower/grooming effects. No approved household selection is left as a description-only promise. [Implementation](PRIYA-HOUSEHOLD-IMPLEMENTATION.md).

Also includes normal identity-bound friend entry, Erin’s functional shampoo/conditioner and preserved bath preparation, whole-apartment soft neutrals/crystals and hallway chakra/acupuncture charts. Existing drawer/clock/resource/appearance systems are reused; original saves, unique flats and deferred cat rules are preserved. Player clothing is not forcibly changed or awarded. Footwear retains its established lifecycle.

Verification: **1,090named automated cases plus entity assertions across60suites;65local isolated browser groups PASS**, including real outfit/tea/snack/meal/care controls, saved ownership/stock/jobs, private changes, old drawers/NPCs/Erin/flats/AI and syntax/module paths/whitespace. [Owner checklist](V1.0.103-OWNER-ACCEPTANCE.md). Current reports: `docs/releases/v1.0.103-tests.json`, `docs/releases/v1.0.103-browser-checks.json`. Public verification follows; no completed live103claim yet.

Limits: finite stocks have no new automatic restocking; autonomous daily household scheduling is not added; Lena/Maya have friend-identity policy, not newly spawned full NPCs. Cat/collar, native Android and paid-model quality remain deferred/untested. Exact next action: commit/push, publish this tested candidate, verify public bytes/browser, record deployment evidence, then take the owner’s queued testing corrections. Earlier notes saying the approved catalogue is still unimplemented are superseded.

## Neutral holistic palette and hallway charts confirmed

Branch `rebuild/1.0-foundations`; parent `0167170`. Updated all six room descriptions and fixtures to soft neutral/holistic styling, with chakra/acupuncture charts and hallway closet browsing. Owner supersedes earlier high-contrast accents. See [apartment design](PRIYA-APARTMENT-DESIGN.md). No new public release; v1.0.103 functional-care/entry candidate remains on rebuild. Next: implement the approved distinct household catalogue/presets in this palette, preserve product usability, then validate and publish the consolidated build.

## Household selection approved — distinct Priya catalogue and coordinated presets

Branch `rebuild/1.0-foundations`; parent `83ac024`. Owner approves the reviewed household selection and requires Priya’s apartment to feel individual rather than copying Erin’s furniture/items. General room geometry and drawer technology may be shared; belongings, placement, food, care products and clothing are distinct. Wardrobe must include developed coordinated presets and browsable individual pieces. Saved concrete work/hosting/home/yoga/jog/bedtime combinations in [household selection](PRIYA-HOUSEHOLD-SELECTION-DRAFT.md).

This checkpoint records approval/design only. Existing v1.0.103 care/friend-entry code remains tested at1,074automated cases and59local browser groups; no new runtime/test/publication claim. Public is still v1.0.102. Exact next action: implement the approved Priya-owned household catalogue and functional care/finite-stock actions, preserve existing wardrobe/footwear ownership, then rerun full checks and publish the consolidated next build. Do not ask for approval of the same selection again unless the scope changes materially.

## v1.0.103 next-build candidate — care products and friend entry tested, unpublished

Branch `rebuild/1.0-foundations`; parent `fd389a4`. Owner requires actual usable care supplies and narrative references, including Erin’s previously inert shampoo/conditioner. Implemented available-product showering, saved explicit next-wash selection, hair projection/application records, persistent bath-only additives and pillow preparation, actual towel/oral/toilet supply use, and private AI care context. Existing bathing durations, resources and care caps remain. [Product-use contract](HOUSEHOLD-PRODUCT-USE-CONTRACT.md).

Also implements previously approved permission-based ordinary friend entry: Ask to visit while Priya is truly home/awake, then Enter Unit2F. Permission is identity-bound, expires for entry, and closes when leaving. All connected rooms are accessible to the invited guest; Priya dialogue uses her actual home-room presence. No flats, cat or romance requirement. Lena/Maya friend identity policy is included without inventing full NPC lives or spawning visitors. Registered future forms must actually be presented; mere ownership/display names cannot borrow recognition. Cat systems remain deferred.

Verification: **1,074named automated cases plus entity assertions across59suites;59local isolated browser groups PASS**. Actual item buttons,12-minute shower/products/receipts/private context/reload, normal friend permission/entry/dialogue/exit, old drawers/flats/NPC/AI behavior, syntax/module paths and whitespace pass. No public103deployment or owner-save/paid-provider test claimed. Public remains verified v1.0.102 at runtime `93226d6`.

Priya’s [wardrobe/personal-care/food selection](PRIYA-HOUSEHOLD-SELECTION-DRAFT.md) remains **a proposal for owner review**; no new proposed household stock/preferences were silently implemented. Exact next action: review/adjust that concrete selection, implement approved contents through functional drawer/use actions, then consolidate and publish the tested next build. Current care/entry candidate is committed safely; do not mistake it for the public game.

## Next build — friend access confirmed; household selection drafted for review

Branch `rebuild/1.0-foundations`; parent `f89ac30`. Owner confirms normal permission-based apartment visits/exploration for Priya’s friends, including **Maya Bennett, Lena Ortiz and Erin Lillard**, without flats/cat prerequisites. Friendship and a mutually chosen friend relationship do not require the future cat arrangement. Cat proposal remains optional future content for the already-designed excessively forward/vulgar romantic approach, not an automatic gate or punishment. Perceived identity, actual presence, private belongings and consent remain separate.

Owner requests a concrete wardrobe/personal-care/food/snack selection **for review**, to revise before implementation. Saved [household selection draft](PRIYA-HOUSEHOLD-SELECTION-DRAFT.md), with practical capsule clothing/shoes, care products, herbal scent notes and ordinary tea/snack preferences. These are proposals, not approved stock, diet, character routines or gameplay effects. Cat systems remain deferred; no runtime change or new test/deployment result in this checkpoint.

Public remains verified v1.0.102, runtime `93226d6`, with1,056automated cases and52public-browser groups. Exact next action: owner reviews the draft; then implement permission-based guest entry first, followed by approved drawer contents and stock using existing systems. Do not claim ordinary interior access is already shipped.

## v1.0.102 — apartment update published and verified

**[Play v1.0.102](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.102)**. Branch `rebuild/1.0-foundations`; gameplay commit **`93226d6f2d644f181e3d0a25bf4cb617a3bee8fa`** is pushed to rebuild and main. Pages build1378893792 and [Actions run44168376858](https://github.com/Uderiel/Epi-Center/actions/runs/44168376858) succeeded. All11checked deployed files (runtime changes since v1.0.101 plus Priya’s approved portrait) match the tested source. Evidence: `docs/releases/v1.0.102-live-verification.json`.

**1,056 named automated cases plus entity assertions across57suites;52local and52public isolated Chromium groups PASS.** Syntax/module paths/whitespace PASS. Public checks verify nested storage’s single active screen, one-layer Back,1-minute opening, saved depth/results/open state, mobile bounds, rom-com viewing, existing NPCs/Erin/flats/jogging and mocked sensory AI/settings. AI quality was not paid-provider tested. Cloud browser certificate-trust workaround was required; independent byte verification used the validating HTTP client. No owner saves were accessed.

All six general room designs and shared drawer navigation are implemented. Living-room choices include the larger sage sectional, separate storage ottomans, salt lamps/crystals, and the approved cozy/teasing fictional rom-com framework. Browsing/Back are free; physical examination/storage operation cost1minute; watching costs30minutes. Drawers do not award private possessions. Existing Erin/office behavior remains covered by regression.

**Next build scope, explicitly reserved by owner:** wardrobe, personal-care items, and personalized dietary/snack preferences. Do not invent their contents, stock, health effects or preferences during this release. Full guest hosting/watch scheduling, household inventory/consumption and broader social outings remain deferred; ordinary visits meet at the entrance. Interior access remains available after flats reversion. Native Android, real-save owner acceptance and live Featherless prose quality remain untested; no deployment blocker remains.

**Exact next action:** owner acceptance via [the v1.0.102 checklist](V1.0.102-OWNER-ACCEPTANCE.md), then design the reserved wardrobe/personal-care/food details in a consolidated next build. All relevant handoff/status/design/plan/changelog/README documents are updated. This following evidence commit changes documentation only; the gameplay commit above identifies the verified runtime. Earlier publication-pending entries are superseded.

## v1.0.102 — general apartment/drawer candidate ready to publish

Branch `rebuild/1.0-foundations`; parent `e4284a8`. Owner authorizes publishing the apartment’s general design together, reserving **wardrobe, personal-care items and personalized dietary/snack preferences for the next build**. Do not invent those stocks/preferences now.

Implements the confirmed large sage sectional, separate storage ottomans, pink salt lamps/crystals and approved cozy/teasing rom-com tone. Watch records30-minute fictional segments without inventing guest participation. All six rooms have general descriptions and browsable fixtures. Priya reuses Erin’s saved frame/push/pop helpers and existing dock/scroll-state styling: one active room/object/storage layer, free browsing/Back,1-minute examination/storage operation, saved nested depth/results/open state, connected room movement and the existing Layout drawer. Existing Erin and office behavior remains covered by regression.

Validation: **1,056 named automated cases plus entity assertions across57suites;52local isolated browser groups PASS**. Syntax/module paths/whitespace PASS. Reports: `docs/releases/v1.0.102-tests.json` and `docs/releases/v1.0.102-browser-checks.json`. Owner checklist: [v1.0.102 acceptance](V1.0.102-OWNER-ACCEPTANCE.md). Publication/source/live checks follow this checkpoint; no completed public102claim yet.

Limits: ordinary home visits remain at the entrance; full guest hosting/NPC watch scheduling, actual household/furniture inventories, wardrobe, personal care, food/snacks, broader social outings and cat/collar are deferred. Private storage viewing does not grant items or expose private writing. Existing saves are additive and preserved. Native Android, real owner saves and paid Featherless prose quality remain untested.

Exact next action: commit/push candidate to rebuild, publish the tested source to main, verify Pages bytes and run public-browser checks, then update this status with deployment evidence. Next build begins with the owner’s wardrobe/personal-care/dietary-preference design work after acceptance.

## Living-room media candidate saved — unpublished

Branch `rebuild/1.0-foundations`; parent `16a6c9c`. Owner confirms **separate storage ottomans** with the larger sectional, and approves cozy, lightly teasing rom-com narration. The short Priya/Erin example uses the familiar missed-explanation/airport clichés; it is illustrative dialogue, not a recorded visit or a command to insert those exact lines repeatedly.

Implemented on rebuild only: Watch a rom-com in the living room, with30game-minute segments, saved generic fictional story beats, explicit viewing context for optional AI expansion and no automatic guests/reactions or relationship reward. The film’s characters remain fictional on-screen figures, distinct from world NPCs. Only real presence records identify guests; being present does not mean watching. Ordinary interior hosting/NPC watch scheduling is still deferred. Storage ottomans remain descriptive furniture, not a new item-storage system.

Validation:1,046named automated cases plus entity assertions across56suites PASS;47local isolated browser groups PASS, including the actual watch button and existing flats/NPC/AI regression. Reports use `living-room-design-candidate-*` names so published v1.0.101 evidence remains unchanged. No paid-model check, new public deployment or main promotion for this follow-up. Public game remains v1.0.101 with runtime `0c40a99`.

Exact next action: continue owner-led living-room layout/details, then consolidate/version and publish the interior follow-up after validation. Do not claim the draft is already on the public game or invent interior guest attendance.

## Living-room lighting follow-up

Branch `rebuild/1.0-foundations`; parent `0d7289a`. Confirmed Himalayan pink salt lamps, illuminated crystals and warm rose/amber positive-energy ambience. Updated apartment source description/design and character contract. Verified module loads and description contains the confirmed lamp/crystal details; no mechanics changed. Previous sectional checkpoint passed 38 flats/schedule cases. Public remains v1.0.101 at `0c40a99`; these interior-design follow-ups are not deployed. Next action: continue room placement/details, then validate and publish the consolidated interior update. Footrest style remains unchosen.

## Living-room design follow-up — sectional and footrests

Branch `rebuild/1.0-foundations`; parent `efdb9fd`. Owner confirms a larger sectional plus footrests. Updated apartment description, apartment design, character contract and browser wording check. Public runtime remains verified v1.0.101 at `0c40a99`; this descriptive follow-up is not deployed. Next action: continue living-room design with sectional orientation and footrest arrangement, then consolidate and publish the interior update after validation.

## v1.0.101 — published and verified; implementation finished

**[Play v1.0.101](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.101)**. Branch: `rebuild/1.0-foundations`; tested gameplay commit **`0c40a99d97cc85b815bc225b46b0b05b2cf3af70`** is pushed to both rebuild and main. Pages build1378858795 and [Actions run44165405715](https://github.com/Uderiel/Epi-Center/actions/runs/44165405715) succeeded. All23checked public runtime files, including the unchanged approved Priya portrait, match local tested bytes. Public runtime evidence: `docs/releases/v1.0.101-live-verification.json`.

**1,038 named automated cases plus entity assertions across55suites;46local and46isolated public-browser groups PASS.** Syntax, module paths and whitespace PASS. Browser checks include all three NPCs, cubicles/portraits, Erin two-d20 regression, safe holding versus inventory curse, scheduler retrieval, worn recovery and reload, solitude gates, reverse reversion/retained shoes, apartment movement/mobile, jogging/time labels, private sensory fallback and mocked AI client/settings. Public tests used isolated synthetic saves; AI narration generation was mocked, with no paid provider call or owner-save access. Cloud Chromium required its certificate-trust workaround; independent source-byte verification used the validating HTTP client. One transient503during byte verification was retried successfully.

Implemented scope: full initial flats encounter/recovery/release, bounded six-room Priya apartment with safe closet placement and retained original shoes, practical footwear rotation, and private periodic sensory/optional AI narration. Owner explicitly approved publishing after hearing narration samples. All relevant status, master plan, handoff, implementation, character/world-life, changelog, README and framework/design documents are updated. This following evidence commit changes documentation/captures only; the gameplay commit above identifies the verified runtime.

**Remaining limitations:** ordinary visits stay at the entrance; full household stock/hosting/furniture simulation, broader real social outings, repeat curse acquisition after mastered release and cat/collar remain deferred. Sensory narration describes ordinary warmth/perspiration, herbal scent, pressure and limited perception; no infection or invented dialogue. AI does not create absences or outcomes. Furnishings and M/W/Fwork-wear versus Tu/Thalternate-footwear rotation are tunable implementation defaults. Paid Featherless prose quality, native Android and owner acceptance remain UNTESTED; no runtime blocker remains.

**Exact next action:** owner acceptance using [the current checklist](V1.0.101-OWNER-ACCEPTANCE.md) on the live link, without resetting existing mastery or slots. Test a spare-slot weekend encounter, long recovery/solitude/reversion, retained shoes and apartment exit; review narration quality and decor. Report PASS/FAIL/UNTESTED with version, weekday/time and exact receipt. Follow-up implementation should be driven by those results; do not add deferred social/cat systems implicitly. [Apartment design](PRIYA-APARTMENT-DESIGN.md) · [Narration framework](FOOTWEAR-NARRATION-FRAMEWORK.md). Publication-pending and “design only” entries below are historical.

## v1.0.101 — tested flats/reversion candidate; publication in progress

Branch `rebuild/1.0-foundations`; parent checkpoint `68645a0`. This candidate completes CP052–CP064’s initial flats lifecycle using existing clock, dice, internal mastery, exposure, navigation and save systems. Inventory acquisition alone triggers the one-save rapid transformation; safe examination/holding, weekend 06:00–06:32 jog (4 min/2 Stamina per tile), physical 06:49 retrieval/wearing, Erin-parallel Item-binding recovery, actual-space release, reverse stages and persistent original shoes are implemented. Preserved human state returns beside the pair in Priya’s distinct six-room walk-in-closet apartment. Default weekday footwear rotation provides both workday wear and real closet opportunities. New social events are not fabricated.

Owner additionally requested private periodic sensory narration, explicitly excluding infection. Bounded actual-activity snapshots, saved30-minute cadence, bulk coalescing, authored fallback, optional existing-backend AI expansion, independent opt-out, private narrator identity and late-response guards are implemented. No new provider credentials or backend deployment; AI cannot decide actions, outcomes, dialogue or absence.

Verification: **1,038 named automated cases plus entity assertions across55suites PASS;46local Chromium groups PASS**, including actual controls, reload, mobile, all three NPCs, Erin, jogging, reversion/apartment route and mocked sensory AI/settings. Syntax/module paths and whitespace PASS. Reports: `docs/releases/v1.0.101-tests.json` and `docs/releases/v1.0.101-browser-checks.json`. Live verification remains the next step; no public deployment claim in this candidate checkpoint.

Limitations: ordinary Priya visits remain at the entrance; full hosting/household/stock/furniture simulation, new social outings, repeat acquisition after a mastered release and cat/collar remain deferred. Closet tight-space fallback is synthetic-tested; default is a real walk-in. Native Android, owner saves and paid Featherless prose quality are UNTESTED. The furnishings and M/W/F-versus-Tu/Th shoe rotation are implementation defaults for owner review, not extra approved biography.

Exact next action: push this tested candidate, publish through Pages after the reported limitations, verify deployed source and run isolated public-browser checks; then record full commit/deployment evidence. [Owner checklist](V1.0.101-OWNER-ACCEPTANCE.md), [apartment design](PRIYA-APARTMENT-DESIGN.md), [narration framework](FOOTWEAR-NARRATION-FRAMEWORK.md). Earlier “design only” notes below are historical and superseded for this implemented scope.

## CP064 — final reversion placement and retained pair confirmed

Branch `rebuild/1.0-foundations`; parent `ce88757`. Original flats remain after release; restored human appears safely beside them, outside the closet if necessary. Priya has a walk-in closet and an apartment layout similar to Erin’s. CP063 placement/aftermath questions are now resolved. Documentation checkpoint only: no new runtime checks or deployment. Candidate remains unfinished; prior six solitude checks pass, full regression and browser checks remain outstanding. Exact next action: implement reverse-stage release, persistent original shoes and safe destination placement (including destination solitude), then finish encounter/recovery tests and resolve regression failures before publishing.

## CP063 — reverse reversion sequence confirmed

Branch `rebuild/1.0-foundations`; parent checkpoint `f716d39`. Owner confirms human reversion reverses the original three transformation stages. Documentation-only decision; no new automated or browser checks, no new deployment. Full candidate remains unfinished with six passing targeted solitude tests and outstanding full regression failures described below. Next: integrate reverse-stage presentation with preserved human state, settle body placement and physical-pair aftermath, then continue lifecycle and regression fixes.

## CP062 runtime checkpoint — candidate unfinished

Branch: `rebuild/1.0-foundations`. Parent commit: `75f20f3`; this checkpoint commit records the unfinished v1.0.101 candidate and same-space tests. No new public deployment.

Implemented solitude eligibility without any workplace check. Six targeted tests pass: off-work absence, sleeping Priya present, visitor present, separate apartment, outdoor same-tile actor, and existing progression/worn gates. Full regression is currently failing in isolated HTML test harnesses that lack the new `EpiPriyaFlats` dependency; latest run is not a passing release. Full encounter and jogging integration remain under development and need lifecycle/browser verification.

Exact next action: update the affected extracted-HTML test contexts for the new flats module, add complete encounter/jogging/recovery lifecycle tests, fix failures, run full regression and browser checks, then publish only the tested candidate. Keep main at v1.0.100 until those checks pass.

## CP062 correction — absence/same-space solitude, no workplace requirement

Owner supersedes CP061 workplace-only gate: Priya need only be out of the apartment, with nobody else in the player’s same tile/space. No need to be at work. Actual presence, not visibility/attention, governs reversion; separate households are distinct spaces. Same shared Erin-parallel recovery numbers and100mastery/0binding gates remain. Source implementation work continues on rebuild/1.0-foundations. Exact next action: implement generic same-space presence for the bounded flats lifecycle and test both ordinary absences and present-but-unseeing actors; do not retain the narrower workplace check. No new runtime/test/deployment claim in this checkpoint.

## CP061 implementation in progress

Owner approved reusing Erin recovery numbers, Item-binding0plus mastery100, and actual Priya-at-work/not-in-apartment solitude gate. Source design saved in the flats plan/dossier/audit/combat guide. Current branch rebuild/1.0-foundations; public gameplay remains v1.0.100 (`c3ba130`, evidence `5992fc3`). No flats release or new test PASS claimed yet. Exact next action: finish bounded flats object-state, weekend scheduler/retrieval, shared jogging and recovery/reversion integration; run deterministic/full/browser checks and update this checkpoint before publication. Preserve saves; cat/collar deferred.

## v1.0.100 — universal advantage live; CP060 implementation finished

**[Play v1.0.100](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.100)**. Gameplay commit `c3ba13021623b3440de8ed41e481b6eed69b1863` is on main/rebuild. Pages build1377513531 and [Actions run44064157205](https://github.com/Uderiel/Epi-Center/actions/runs/44064157205) succeeded. All8changed deployed runtime files match tested source byte-for-byte. **987 named automated cases plus entity assertions across53suites, syntax/module paths/whitespace,25local and25isolated public-browser groups PASS.** Source/runtime evidence: `docs/releases/v1.0.100-live-verification.json`; actual public control checks: `docs/releases/v1.0.100-live-browser-checks.json`.

Implemented universal advantage=2d20keep higher, disadvantage=2d20keep lower, selected-natural handling, shared combat/internal APIs and visible two-die influence-resistance receipts. Erin's existing sleep/relaxed-home/earned-work contexts use advantage instead of contextual+4/+2; original Willpower and genuine numerical modifiers remain separate. Costs/cooldowns/progression and existing saves are preserved. Public browser verified the actual Erin resistance button, kept die/original modifier, one3Resolvecost,30-minute cooldown/reload persistence and removal of stale home advantage, alongside all three NPC/cubicle checks. Public tests used fresh synthetic saves, AI off; cloud Chromium certificate-trust workaround was needed, while independent source-byte requests used the validating HTTP client. Native Android, paid-model quality and owner acceptance remain UNTESTED.

All relevant rules/status/handoff/plan/changelog/README and Erin compatibility documents updated. **Next owner test:** if your existing Erin is unmastered and eligible, use Internal Resistance in a qualifying home/sleep/work context; check2dice/kept higher, original modifier,3Resolveand30-minute cooldown. Reload and confirm saved receipt/cost. Do not reset a mastered form or slot to force this test. [Full current checklist](V1.0.100-OWNER-ACCEPTANCE.md). Report PASS/FAIL/UNTESTED with the displayed version and exact receipt.

**Still design only:** Priya's cursed flats lifecycle, Item-binding/Binding Strength resolution details, jogging runtime, retrieval, worn/unworn recovery and truly-alone release. Their eventual advantage/disadvantage will call this implemented universal helper. No flats encounter or new escape claim; cat/collar remains deferred. Earlier publication-pending CP060 notes below are superseded by this evidence.

## CP060 / v1.0.100 — universal two-d20 advantage implemented

Owner approved universal d20 advantage/disadvantage: advantage rolls2d20and keeps the higher natural die; disadvantage keeps the lower. It is not a flat modifier. Normal rolls still use1d20; original attributes and genuine numerical modifiers are added after selecting the die. Existing natural1/natural20and opposed tie rules inspect the selected die. Future explicitly advantaged/disadvantaged d20rolls use the same shared helper.

Implemented `EpiCombat.d20` and shared roll formatting, mode-aware combat saving throws/actions and internal opposed contests (each side independently supports a mode). Ordinary unflagged rolls preserve their one-die RNG consumption and existing rules. Erin's existing relaxed-home, actual-sleep and qualifying recent-work influence-resistance contexts now grant **advantage**, replacing their former contextual+4/+2. Those contexts now have the same two-die advantage semantics, not stacked+4/+2or different advantage strengths. Desperate Resistance's genuine−2modifier, original Willpower,3Resolvecost,30-minute interval, mastery/influence progression and worn exposure are retained. Current decision-resistance and other ordinary rolls gain no new context triggers by assumption. Existing separately authored numeric bonuses elsewhere are not automatically relabeled advantage.

Erin's dock labels advantage; action receipts show both player dice, kept result, unchanged modifier and opposing die. Saved old receipts and all character/form state remain intact. Flats' worn disadvantage/unworn-alone advantage will use this shared helper when their lifecycle is implemented; Item-binding+5/hour remains a meter change. This release does not implement flats, jogging, retrieval or escape merely because their designs are on this branch.

Verification:987 named automated cases plus entity assertions across53suites PASS, including14new dice/roll integration cases and exhaustive pair/contested comparisons; syntax/module paths/whitespace PASS.25local Chromium groups PASS, including real Erin button,2dice receipt, exact cost, cooldown/reload, loss of stale advantage and all three NPC/cubicle regressions. Full public source/browser verification follows deployment. Real-model quality/native Android and owner acceptance remain separate. No Worker deployment required. Exact next action: publish authorized v1.0.100to main/rebuild, verify Pages and actual deployed source/control behavior, update publication evidence and give the working owner test link.

## CP059 saved —100%initial Item-binding; worn disadvantage, unworn-alone advantage

Branch `rebuild/1.0-foundations`, following CP058 `c6c4b8c`. Owner sets initial Item-binding100%, worn recovery-roll disadvantage, and unworn/alone advantage (closet separate from Priya example). Saved in dossier/audit/flats plan/combat guide. Exact next action: resolve whether advantage/disadvantage uses two-d20 keep-best/worst or Erin-style flat modifiers; do not invent or combine them. Gains/losses and final reversion details remain open. Recovery advantage and genuinely-alone release are distinct conditions. No runtime changes or new tests/deployment; published v1.0.99 and its historical973 automated/21 public-browser evidence remain unchanged. Commit/push design checkpoint to rebuild only; cat/collar deferred.

## CP058 saved — Item-binding meter, distinct Binding Strength dice rating

Branch `rebuild/1.0-foundations`, following CP057 `c787315`. Owner chooses **Item-binding** as the inanimate counterpart of Erin's influence meter. Worn exposure adds5meter points/hour, never+5to the opposed-roll modifier. Binding Strength remains the separate curse rating. Prior proposed “Selfhood” label is not approved and must not become an additional required meter by assumption. Initial level/range, exact escape threshold and per-roll gains/losses/bonuses remain open. Exact next action: define those progression numbers and solitude handling before implementation. Dossier/audit/flats plan and guides updated; no runtime changes, new tests or deployment. Published v1.0.99 and its historical973 automated/21 public-browser evidence unchanged; cat/collar deferred. Commit/push design checkpoint to rebuild only.

## CP057 saved — Binding Strength and worn exposure clarification

Branch `rebuild/1.0-foundations`, following CP056 `e533c91`. Owner accepts Binding Strength as the inanimate curse opponent, requests continued+5while worn at Erin's heel-exposure rate (currently hourly), and strongest recovery when unworn/left alone. Saved in dossier/audit/flats plan/combat guide. Exact next action: clarify whether that+5raises the actual Binding Strength dice modifier or a separate binding/itemization meter; do not confuse Erin's influence-meter growth with an attribute bonus. Initial numerical Binding Strength, recovery gains/modifiers and exposure after mastery remain open. No runtime change, test or deployment; published v1.0.99 and historical973 automated/21 public-browser evidence remain unchanged. True solitude remains required for final human reversion; cat/collar deferred. Commit/push this design checkpoint to rebuild only.

## CP056 saved — two object-form progression gates and true solitude

Branch `rebuild/1.0-foundations`, following CP055 `9c9c680`. Owner establishes post-wearing recovery opportunities every30game minutes for inanimate-form mastery and a separate reclamation of the player's own identity/reality, rather than resisting a living form's influence. Escape requires100% mastery plus complete self-restoration. Human reversion additionally requires being truly alone, not merely unseen/unheard; a present wearer blocks it.

Saved in dossier/audit/flats plan and relevant combat/encasement guides. Second track name/scale/initial values, rolls/costs/gains/failure rules, off-foot eligibility and exact nearby-presence boundary remain undecided. Exact next action: define that supplementary track and resolution, then the solitude scope/reversion lifecycle. No runtime change, test execution or public deployment; v1.0.99 remains live with its historical973 automated/21 live-browser evidence. Preserve owner-testing status, saves and CP052 no-mid-transformation-save rule. Cat/collar deferred. Commit/push design checkpoint to rebuild only.

## CP055 saved — jogging4minutes and2Stamina per outdoor tile

Branch `rebuild/1.0-foundations`, following CP054 `28d31d4`. Owner approved standard jogging as a separate mode:4game minutes/2Stamina per adjacent outdoor move. Walking remains8minutes; sprinting and other costs remain unselected. Priya's full eight-park circuit is therefore32minutes/16Stamina, concretizing the earlier approximate30-minute weekend discovery window. Her subsequent homeward travel uses walking speed. Saved in time rules, combat guide, dossier/audit and flats plan.

No runtime changes, new tests or deployment claimed; published gameplay remains v1.0.99, with historical973 automated/21 public-browser checks applying to that NPC/cubicle build only. Exact next action: settle exact weekend jog start and insufficient-Stamina/current-body eligibility behavior, then implement the shared jogging action/time/resource path alongside the bounded flats lifecycle once its continuation rules are complete. Cat/collar deferred; preserve all saves and distinguish design approval from implementation. Commit/push this checkpoint to rebuild only.

## CP054 saved — weekend jog and flats discovery/retrieval sequence

Branch `rebuild/1.0-foundations`, following CP053 commit `21e8e45`. Owner's final schedule is Saturday/Sunday mornings within06:00–07:00: visible Priya jog around the Hub/Spire loop for about30minutes, with flats discoverable/available by the NE bench during that30-minute period. After jogging she heads home, notices the missing shoes after the first northward trip (about8minutes), returns legally and normally puts them on. Earlier evening times are superseded. No awareness/alarm about the transformed player disappearing.

Saved in dossier/audit/flats plan. Exact jog start and jogging route/pace still need reconciliation (a full peripheral route at8minutes/edge would exceed30minutes); no global travel-rate change was approved. Other item/escape lifecycle cases remain open. Exact next action: resolve start/route timing, then safe-held-item/window expiry and wearing/escape behavior. No runtime code, new test or deployment. Published v1.0.99 and its prior973 automated/21 public-browser evidence are unchanged; NPC owner acceptance pending. Commit/push design checkpoint to rebuild only; cat/collar deferred.

## CP053 saved — retrieved flats normally go back on

Branch `rebuild/1.0-foundations`, following CP052 commit `88a4215`. Owner says Priya likely picks up and puts on the recovered flats because she wants to stop wearing the tennis shoes used for jogging around the Central Hub. Updated dossier, gap audit and flats plan; treat this as the normal retrieval preference, with actual movement/change steps and availability still required. Exact delay, changing/storage details, senses while worn and escape/mastery remain open. No runtime change, tests or deployment claimed. Published game remains v1.0.99; prior973 automated cases/21 public-browser groups do not validate flats. Exact next action: design the real return/retrieval and footwear-change sequence, then perception and escape/release, preserving existing saves. Cat/collar deferred. Commit/push this documentation checkpoint to rebuild only.

## CP052 saved — one initial resistance roll approved

Branch: `rebuild/1.0-foundations`, following design checkpoint `bd0453f`; published gameplay remains v1.0.99 (`aa4e0cd`, evidence `8ac243c`). Owner approved `1d20 + original Willpower` vs DC15 on attempted inventory acquisition, existing natural rules; success aborts acquisition, failure commits the rapid three-stage object transformation. No mid-transformation resistance. Saved in Priya dossier, gap audit, flats plan and combat guide; no runtime change, new tests or deployment claimed. Prior973 automated cases/21 public-browser groups are historical NPC/cubicle evidence, not flats validation. NPC owner acceptance still pending; cat/collar deferred. Exact next action: settle retrieval/handling (immediate wearing or carrying), then route/timing and escape/release design. Later deliberate retries after successful resistance and action costs remain open. This documentation checkpoint is committed/pushed to rebuild only.

## Priya's cursed flats — design work resumed alongside owner testing

The owner clarified that “flats” refers to Priya Shah's cursed shoes, not housing; the other character name was corrected to Priya. Reviewed CP037–CP041 and saved a bounded continuation plan in [PRIYA-FLATS-IMPLEMENTATION-PLAN.md](PRIYA-FLATS-IMPLEMENTATION-PLAN.md). Safe pickup/examination, attempted-inventory activation, near-instant object transformation, shared pair awareness and later Priya retrieval are settled. Activation resistance, exact retrieval/handling, escape/release/mastery and object lifecycle still require decisions; do not invent them.

Current branch `rebuild/1.0-foundations`; existing published gameplay checkpoint `aa4e0cd19a50e35b75ac0c2a68b2d5c6537a1e15` (v1.0.99), evidence checkpoint `8ac243c`. Existing973 automated cases and21 public-browser groups are prior evidence, not rerun here. No runtime changes, new test PASS, deployment or owner acceptance claimed. Owner NPC/cubicle testing remains pending; cat/collar remains deferred. Exact next action: resolve whether the curse completes automatically or permits a resistance save, then record the answer and proceed through retrieval and escape design. Commit this design checkpoint to rebuild; do not promote it as new gameplay.

## v1.0.99 — numbered cubicles published and live verified

[Play v1.0.99](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.99). Gameplay `aa4e0cd19a50e35b75ac0c2a68b2d5c6537a1e15` is on main and rebuild. Pages [run44057136957](https://github.com/Uderiel/Epi-Center/actions/runs/44057136957) succeeded; all11 changed deployed runtime files match tested source. **973 named automated cases plus entity assertions, syntax/module paths/whitespace, and21 local plus21 isolated public-browser check groups PASS.** No paid model call or native-device acceptance is claimed.

Player-facing areas are Sales Cubicles (east) and Marketing Cubicles (west); H/H_W remain internal keys. Both fixture layouts now show fourteen individual cubicles in two columns: Daniel is Sales1 top left; Priya is Marketing1 top left; Nadia is Marketing2 top right. Remaining numeric positions use the left-to-right seven-row display. Old bay/leaf IDs still load with free Back navigation and unchanged NPC state/resources. No additional staff identities, permissions, rewards or combat mechanics were added.

Relevant status/handoff/plan/changelog/README, workplace and three-character notes, active task log and [current owner checklist](V1.0.99-OWNER-ACCEPTANCE.md) are updated. Next exact owner check: weekday workday → Accessible Rooms → the department's cubicle layout; confirm fourteen entries and the three named top-row desks. Open each assigned available character from that cubicle; check mobile two-column order and reload. Use the current playable link above; report PASS/FAIL/UNTESTED without resetting saves. Live source/browser reports are in `docs/releases/v1.0.99-live-verification.json` and `docs/releases/v1.0.99-live-browser-checks.json`. Remaining apartment/venue and deferred flats/cat/transformation work is unchanged.

## v1.0.99 — owner-confirmed individual cubicle layout correction

Owner confirms fourteen cubicles per Sales/Marketing side: east Sales cubicle1 top left is Daniel Mercer; west Marketing cubicle1 top left is Priya Shah, cubicle2 top right is Nadia Voss. Numbering is left-to-right from the top in seven rows of two. H/H_W are stable internal department keys, never intended as player cubicle names. The earlier eight paired workstation bays were an implementation default and are superseded.

Replaced generic paired-bay presentation with fourteen individually numbered cubicles per department and a responsive two-column layout. Assigned-cubicle controls expose the actual available occupant; panels and AI context carry the same confirmed workplace position. Original bay/leaf IDs, room routes, furniture state, NPC resources and saves are retained; no new employee identities or account access. Remaining personal cubicle belongings are still unauthored.

Verification: **973 named automated cases plus entity assertions**, syntax/module paths/whitespace PASS; local Chromium checks cover the fourteen-desk grid, first-row placements, mobile two-column fit and existing three-character interactions. Version1.0.99 is the publication target; source/live checks follow the authorized bug-fix deployment. Owner acceptance remains pending. New test guide: [numbered cubicle owner checks](V1.0.99-OWNER-ACCEPTANCE.md); intended current URL https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.99 . Exact next action: publish tested correction, verify Pages/runtime bytes and public-browser controls, then give the working link and request only the corrected cubicle checks. No Worker change; flats/cat and new transformation/combat systems remain deferred.

## v1.0.98 — published and live verified; owner testing ready

**Play:** https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.98 . Owner explicitly authorized public deployment. Gameplay commit `47b3de06cd4c82c768c52a002970ee03f542f425` is on main and rebuild; it reconciles current main/upload history with the tested Priya candidate. The empty renamed JPG artifact was removed; the exact approved PNG remains unchanged. GitHub Pages build1376486096 is built; [Actions run44000251527](https://github.com/Uderiel/Epi-Center/actions/runs/44000251527) succeeded. All **15 changed deployed runtime files/portrait match tested source byte-for-byte**.

**969 named automated cases plus entity assertions across51 suites PASS**; syntax/module paths/whitespace PASS. **18 local and18 fresh isolated public-browser check groups PASS**, including current title/three slots, both leaders' panels and room availability, Nadia/Dart and Priya portraits, Priya composer, exact dialogue timing, saved declines/reload/slot preservation, mobile width/portrait, civilian entry/conclusion/no acquisition and home welcome. Public browser used a fresh synthetic-save context, AI off, time paused; no owner save or paid inference. Cloud Chromium needed its certificate-trust workaround; independent deployed-byte checks used the validating HTTP client. Evidence: `docs/releases/v1.0.98-tests.json`, `docs/releases/v1.0.98-live-verification.json`, `docs/releases/v1.0.98-live-browser-checks.json` and release screenshots.

Master Plan, Current Status, historical Handoff, Changelog, README build index, Priya implementation/dossier, connections contract, Daniel/Nadia implementation notes and active task log now point to the current publication and [owner checklist](V1.0.98-OWNER-ACCEPTANCE.md). **Next exact action:** owner tests Daniel in Sales H and Nadia/Priya in Marketing H_W from the working link; report PASS/FAIL/UNTESTED with displayed version, device, game time and exact action. Continue existing saves; no reset or Worker deployment required. Publication/browser evidence is not owner acceptance.

**Remaining:** paid Featherless portrayal, native Android and owner acceptance; Unit2F interior/food services, new venues and minor-briefing pushback integration remain pending. Cursed flats, cat/collar and new transformation/combat systems stay deferred. Existing full-entry and later scoped acceptance records are preserved. Earlier candidate/unpromoted/portrait-blocked notes below are historical.

## v1.0.98 — Owner-authorized public publication checkpoint

The owner explicitly authorized public deployment and requested actionable self-test steps for Nadia, Daniel and Priya. Reconciled current main (including owner portrait-upload history) into the tested rebuild branch without a conflict or destructive replacement. Main will receive the tested merge by fast-forward; existing saves and unrelated legacy files remain preserved. Portrait original bytes remain unchanged.

Full regression rerun: **969 named cases plus entity assertions / 51 suites**, syntax and module paths PASS. Local browser coverage expanded to the three-save title, both team leaders' actual panels/room availability, approved portraits and Priya's full existing checks. Production build/source/browser verification follows publication; do not infer deployment or owner acceptance from this prepublication note.

Owner checklist and intended current entry: [Nadia, Daniel and Priya acceptance](V1.0.98-OWNER-ACCEPTANCE.md), https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.98 . Verify deployment before asking the owner to test that URL. No backend redeployment or paid inference. Unit 2F interiors/food, additional venue services, minor-briefing pushback, native Android and real-model quality remain limitations; flats/cat and new transformation/combat systems stay deferred. Exact next action: publish authorized main/rebuild commit, verify Pages and deployed runtime hashes, perform fresh isolated live-browser checks, then record evidence and give the working link plus concise expected-result tests. Preserve all prior acceptance records.

## Owner instruction — working links for every self-test request

Every reply asking the owner to conduct self testing must include a working, verified playable link to the intended build, its version/commit, and concise steps with expected outcomes. A GitHub source/commit link is not a playable test link. Do not ask for testing against a candidate that is not accessible; report the access/deployment blocker first. A version query on the main Pages URL does not select an unpublished rebuild candidate.

Current implementation/portrait candidate: `rebuild/1.0-foundations`, `1cb0b01010d05cbc6a4808383e95af47d5d2b76f`. Previous verification: 969 named automated cases plus entity assertions and 14 local Chromium check groups PASS. This documentation-only checkpoint runs whitespace checks, not gameplay tests. Candidate remains unpromoted; do not present main's v1.0.97 link as a test of Priya. Next: establish and verify access to the intended candidate before asking for owner acceptance testing; preserve the requirement to report limits before main promotion.

## November 16, 2026 — Approved Priya portrait imported and verified

**Branch:** `rebuild/1.0-foundations`; follows checkpoint `29cb850b9a66ac60c6b15edaa311d69e68400932` and implementation candidate `3d05b7bd1c8ff5ce55c7418dc1cc58f56b536d85`. This portrait follow-up is committed separately; `git log -1` identifies its revision. Candidate remains v1.0.98, not promoted to main.

**Portrait blocker resolved.** Recovered the owner's exact uploaded PNG from main upload commit `3456f5f` (`rebuild/hub/assets/file_000000005b1081f6b83e1302801b8170.png`). Later main rename commit `bace8ae` had replaced it with a blank text file; the intact original remains in history. Imported the original bytes into rebuild as `rebuild/hub/assets/priya-shah-approved.png` (1024 × 1536, SHA-256 `9eeb624f591999906691ca498f493f50b98566b4656112fffb504b5b6630a3e3`). Source and imported Git blobs match exactly. No regeneration, conversion, crop or image modification. The prior inline/Library access notes below are historical and superseded for this asset.

Replaced the pending-portrait message with the approved image, alt text and proportional contained display; refreshed the Priya UI cache key. Full regression rerun: **969 named automated cases plus entity assertions across 51 suites**, syntax/module paths/whitespace PASS. **14 local Chromium check groups PASS**, including actual desktop image decode, original dimensions, aspect ratio and 360px rendering. Mobile screenshot visually reviewed. Source/hash evidence: `docs/releases/v1.0.98-priya-portrait.json`; test/browser evidence and screenshots updated. No paid inference, owner acceptance or native-Android claim.

**Exact next action:** review the complete rebuild candidate and owner acceptance checklist in `docs/PRIYA-NPC-IMPLEMENTATION.md`, including separate paid Featherless portrayal tests. Remaining limits: Unit 2F interior/food services, new venues, minor-briefing pushback integration and native Android. Flats, cat/collar and new transformation/combat systems stay deferred. Report results and limits before any main promotion. This follow-up does not modify main or deploy gameplay; main's two owner asset-upload commits are preserved.

## November 16, 2026 — Saved implementation checkpoint and thread handoff rule

**Branch:** `rebuild/1.0-foundations`. **Implemented/tested candidate:** v1.0.98, commit `3d05b7bd1c8ff5ce55c7418dc1cc58f56b536d85`, already pushed to the same remote branch. This documentation checkpoint follows that commit; use `git log -1` for its own revision. Main has not been promoted. Latest documented published gameplay remains v1.0.97, distinct from owner acceptance.

**Confirmed standing rule:** save confirmed decisions and implementation progress to the repository regularly. Before changing threads, safely commit unfinished implementation and update `docs/CURRENT-STATUS.md` with the branch, implementation/checkpoint commit, checks actually run, remaining blockers and exact next action. Label unfinished work and test gaps honestly. Keep reproducible source/tests and useful evidence committed; disposable scratch files are not unfinished implementation and need not be committed. Never replace source evidence with chat memory. Preserve saves and the current Priya-only scope; flats, cat/collar and new transformation/combat systems remain deferred.

**Verification already executed on the candidate:** 969 named automated cases plus entity assertions across 51 suites; syntax/module paths/whitespace PASS; 12 local Chromium check groups PASS, zero uncaught browser exceptions. Evidence: `docs/releases/v1.0.98-tests.json` and `docs/releases/v1.0.98-browser-checks.json`. This update is documentation only; these tests were not rerun for this checkpoint. Paid Featherless quality, native Android and owner acceptance remain UNTESTED.

**Portrait reference confirmed again by the owner:** https://chatgpt.com/library?file_id=libfile_5d22233c95288191bb52413270b3b132&account_id=personal . The owner also supplied the approved inline image (teal draped blouse, cream trousers, office background). Its appearance was visible in chat, but no downloadable attachment bytes/file identifier were made available to the workspace. No substitute was generated, no image imported and no portrait verification claimed. This is an asset-access blocker, not an unresolved design approval.

**Other limits:** Unit 2F has no playable interior or food services; welcome/visit support is at the Applewood entrance. New venue services and minor-briefing pushback integration remain pending. Current candidate details/defaults are in `docs/PRIYA-NPC-IMPLEMENTATION.md`. All implementation source, reproducible browser runner and successful test evidence are committed. The untracked `work/` directory contains only disposable development scripts, logs and an earlier screenshot; canonical equivalents live in committed source/scripts/release evidence.

**Exact next action:** obtain downloadable bytes for that exact approved portrait through an available file attachment or accessible asset reference; copy it unchanged into `rebuild/hub/assets/`, replace the pending-portrait message in `priya-ui.js`, verify aspect-preserving desktop/mobile rendering, rerun relevant checks, update this status and handoff, then commit/push the follow-up to rebuild. Do not promote main until results and remaining limitations have been reported and promotion is directed. If the portrait remains inaccessible, preserve this checkpoint and report the blocker rather than recreate the image.

## v1.0.98 — Priya initial NPC tested candidate (not promoted)

CP051 NPC slice implemented using current office navigation, department minute/calendar pipeline, civilian combat, NPC composer and Featherless adapters. Additive per-slot state preserves original character/forms/resources; visible identity gates friendship and private context. Saved lateness, real work minutes, bounded relationship/invitation history and actual entrance visits are integrated. Cursed flats, cat/collar and new transformation/combat systems remain deferred.

Final verification: **969 named automated cases plus entity assertions / 51 suites**, syntax/module paths/whitespace and **12 local Chromium check groups PASS**. Evidence: releases/v1.0.98-tests.json and releases/v1.0.98-browser-checks.json. AI backend tests use mocks; no paid inference. Approved portrait is **pending owner asset transfer** (Library link inaccessible to available tools); the UI explicitly marks it pending. Unit 2F interior/food services, new venues, minor-briefing pushback integration, native Android and owner/model acceptance remain limitations. See [implementation, defaults and review checklist](PRIYA-NPC-IMPLEMENTATION.md).

Candidate targets `rebuild/1.0-foundations` only; main/Pages remain the documented v1.0.97 baseline. Existing full entry-flow acceptance v1.0.34 and later scoped passes remain distinct from publication and this candidate's tests. Next: import/verify the exact approved portrait, review the candidate and paid-model behavior, report remaining limits before any main promotion. No production deployment or new owner acceptance claimed.

## November 16, 2026 — Priya NPC authoring complete / connections contract CP051

CP051: Priya's initial NPC authoring is complete with clearly labeled adjustable schedule/civilian defaults and a consolidated Featherless persona/fallback contract. No further biography questions are required before implementation. Added CHARACTER-CONNECTIONS-AND-WORLD-LIFE.md: shared directed connections across NPCs, forms, people, locations, possessions and plans; separate knowledge gates, real route/availability checks, persisted invitation/encounter history and future-venue eligibility review. This develops Erin's life and social network. No runtime integration, new test execution or deployment is claimed. Executor remains unavailable, so local integration/tests cannot run in this session. Next: implement/test the Priya NPC slice using current shared adapters, then flats/object escape/combat-guide rules; cat deferred; comprehensive existing-cast review follows.

[Priya contract](Priya-Shah-Character-Design.md) · [Connections framework](CHARACTER-CONNECTIONS-AND-WORLD-LIFE.md) · [Audit](Epi-Center-Character-Design-Gap-Audit.md). Gameplay stays v1.0.97. Source documentation only on rebuild/1.0-foundations; original Library files remain unchanged.

## November 16, 2026 — Priya design checkpoint CP050

CP050 confirms that Priya gets up early to practice yoga and chakra alignment, treating this as morning spiritual cleansing and preparation for her day. Her morning is intentional rather than characterized by sleeping late; her previously confirmed home tea preparation and relaxed punctuality still apply. Exact wake time, duration and sequence relative to tea remain unselected. This establishes her personal spiritual practice without assigning a religious affiliation, supernatural powers or automatic attribute/resource bonuses.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: practical schedule defaults, civilian mechanics and consolidated AI portrayal. Documentation only; gameplay remains v1.0.97.

## November 16, 2026 — Priya design checkpoint CP049

CP049 confirms a warm, lived-in apartment with comfortable seating for friends, books and writing notes, a well-used kitchen and a dedicated tea corner. It is generally tidy, with small signs of her current activities. Priya prefers earthy, subdued surroundings: creams, beiges, light tans and related shades, with whites creating contrast between similar colors. There are no strong, shocking or vibrant colors. The apartment feels calming and relaxing; its strongest hue contrast is brown wood furniture against light cream surfaces/counter. Exact room layout, individual furniture pieces and interactive contents remain to be authored. This interior palette does not replace her approved personal wardrobe or portrait.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: routine timing, civilian mechanics and consolidated AI portrayal. Documentation only; gameplay remains v1.0.97.

## November 16, 2026 — Priya design checkpoint CP048

CP048 confirms Priya's content-strategy responsibilities: drafting campaign copy, adapting messaging for different audiences, checking product claims and reviewing edits from Nadia. These duties build on her confirmed ability to recognize overselling and make each product shine through its own strengths. Particular campaigns, deliverables, deadlines and Nadia edits must use current company products and actual authored/task state; the role does not establish completed work, invented product properties or a specific past dispute.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: household presentation, routine timing and civilian mechanics, then consolidated AI portrayal. Documentation only; gameplay remains v1.0.97.

## November 16, 2026 — Priya design checkpoint CP047

CP047 confirms that close friends can always drop by Priya's apartment unannounced. She is never opposed to their company and will alter her plans to be more accommodating as a host when someone shows up. Advance arrangements are not required for these friends. Preserve this as a strong hospitality preference, including flexibility around her scheduled plans; do not impose a prior-notice rule. Recognition still follows established appearance/voice and relationship knowledge. This does not grant unknown visitors the same friendship status, make Priya present when she is elsewhere, or establish unlocked doors/key access. Exact arrival/door interaction and apartment layout remain implementation design.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: concrete work activities, then remaining home/schedule and civilian implementation details. Documentation only; gameplay remains v1.0.97.

## November 16, 2026 — Priya design checkpoint CP046

CP046 confirms that when a friend declines an invitation, Priya usually teases once more with a pleading expression, phrasing the appeal around her own need for company and decompression when stressed. If the friend declines a second time, she accepts it. She does not keep pushing or restart the appeal through repeated dialogue clicks during the same invitation.

Repeated declined invitations across multiple separate occasions over time can genuinely disappoint her and make her worry that she has said or done something wrong. She checks in gently, for example, “Hey, is everything okay?” or “You're not mad at me, are you?”, seeking the reason for the repeated refusals. This is concern and a request for understanding, not an accusation, entitlement to company or automatic certainty that the friend is upset. Do not count two refusals in one conversation as the repeated-over-time pattern. No fixed number of occasions, relationship penalty or guaranteed reconciliation is selected.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: household/access and hosting, then practical NPC implementation requirements. Documentation only; gameplay remains v1.0.97.

## November 16, 2026 — Priya design checkpoint CP045

CP045 confirms Priya adapts her social initiative to her friends. With shyer, homebody friends she initiates invitations and playfully teases that they need to get out of their place. With more outgoing friends, including Lena Ortiz and Maya Bennett, she mentions her interest. This confirms Lena and Maya as friends and outgoing in this relationship context; it does not automatically confirm their entire earlier proposed biographies, occupations or other traits. Mentioning interest does not guarantee that the friend makes a plan. Teasing is an invitation style, not authority to move someone, force acceptance or fabricate a completed outing. Her initiative is relational and contextual, not a universal passive or assertive trait.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: response to declined invitations and relationship repair, followed by household/access and practical NPC requirements. Documentation only; gameplay remains v1.0.97.

## November 16, 2026 — Priya/Nadia design checkpoint CP044

CP044 confirms that lateness sometimes creates friction between Priya and Nadia. When Nadia has been exceptionally annoying recently, Priya may deliberately miss the opening minutes of a smaller briefing where she knows Nadia will be talking about unnecessary matters. This is a selective way of pushing back, distinct from her ordinary tea-related lateness. Priya does not do this for major meetings. The opening chatter is Priya's informed expectation, not permission for the AI to label all Nadia's briefings objectively pointless. Do not generalize this into missed major meetings, deliberate missed critical work, habitual absence or broad sabotage. Whether Nadia recognizes the intent and how a particular confrontation unfolds remain context-dependent and undesigned.

Synchronized [Priya dossier](Priya-Shah-Character-Design.md), [audit](Epi-Center-Character-Design-Gap-Audit.md) and [Nadia record](NADIA-VOSS-IMPLEMENTATION.md). Next: Priya's ordinary social initiative and relationship development; avoid further sidetracks into settled lateness. Documentation only; gameplay remains v1.0.97.

## November 16, 2026 — Priya/Nadia design checkpoint CP043

CP043 confirms Nadia generally does not mind ordinary lateness, framing it dismissively as “other people don't take their job roles seriously.” If there is a meeting or crunch time, she is annoyed when employees arrive late. This applies to employees generally, including Priya; it is not special favoritism toward Priya or blanket approval of lateness. No automatic disciplinary action, penalty, confrontation or response by Priya is established by this decision.

Synchronized [Priya dossier](Priya-Shah-Character-Design.md), [audit](Epi-Center-Character-Design-Gap-Audit.md) and [Nadia character record](NADIA-VOSS-IMPLEMENTATION.md). Next: Priya's response to time-sensitive lateness, then remaining NPC design. Documentation only; gameplay remains v1.0.97.

## November 16, 2026 — Priya design checkpoint CP042

CP042 confirms that Priya follows the same working day as the rest of the Technology Center's third floor. Use the current shared third-floor schedule rather than inventing a separate shift. She tends to arrive late because she likes preparing her morning tea at home. She is less strict about punctuality and less bothered by being late than Erin. This is a tendency, not guaranteed lateness every day or a fixed arrival offset. Exact delay/frequency, tea variety and Nadia's response remain unselected. Do not infer poor work quality, permission to be late, immunity from consequences or a different end-of-day schedule.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: workplace response to lateness, then remaining Priya NPC requirements; flats and cat remain outside current character-design focus. Documentation only; gameplay remains v1.0.97.

## November 16, 2026 — Priya-first scope CP041

Owner-confirmed sequence: finish Priya as a character first; then complete and implement her abandoned flats, the escape system and inanimate-transformation rules in the combat guide; then revisit the other established characters to comparable depth. The cat route and collar remain preserved future-build design and do not block Priya's initial NPC implementation.

Priya's remaining initial-release work: settle actionable daily schedule and availability; household/access and invitation behavior; ordinary social/relationship progression, boundaries and repair after disagreements; concrete content-strategy duties and workplace interactions; finalize civilian attributes/resources/actions; author fallback dialogue and a current AI dossier. Recover existing source facts before asking again or inventing them. Exact meals, TV titles and manuscript names need not block implementation.

Featherless should use established motives, relationships, sensory capabilities and actual circumstances to generate dynamic, in-character interactions and growth. Descriptive appearance, texture, scent and sensitivity are context facts, not automatic intimacy or permission for an action. Keep character desires distinct from player requests, private knowledge gated by supported triggers, and proposed actions subject to game rules. Verify ordinary conversation, initiative, refusals, disagreement, unfamiliar identities, repeated pressure and hidden-information requests; Eve's unsupported security escalation remains an explicit regression to address.

The owner approved the three-stage transformation passage beginning “The moment you try to put the flats away, something pulls back.” The transformation is nearly instantaneous in world time despite extended reading text. Its stages are drawn inward, losing human shape during descent, then immobile awareness beneath the bench. It includes brief stale-perspiration/herbal-perfume context and disorientation from the abrupt change in scale and perception; not intoxication. No need to breathe after completion is established by the approved passage. The full approved passage remains in the conversation pending verbatim incorporation into the flats content; do not claim it is implemented.

See [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Design only; gameplay remains v1.0.97. Next: Priya daily schedule and availability.

## November 16, 2026 — Priya design checkpoint CP040

Confirmed the flats slightly beneath a park bench, their gently worn long-use appearance, and one consciousness experiencing both shoes as one body. [Priya's dossier](Priya-Shah-Character-Design.md) and the [audit](Epi-Center-Character-Design-Gap-Audit.md) record the exact owner-specified body placement, dim ground-up sight without eyes, hearing and inability to move, speak or signal awareness. Next: transformation sequence and retrieval/handling lifecycle, then mastery/escape/release. Documentation only; gameplay remains v1.0.97. Original Library records remain unchanged pending writeback restoration.

## November 16, 2026 — Priya design checkpoint CP039

CP039 confirms that the player may pick up and examine Priya's flats without triggering the curse. The curse triggers the moment the player attempts to put them into inventory to take them. Temporary handling/inspection and an attempted inventory acquisition must be distinct interactions. Touch, pickup, examination and wearing are not the selected activation trigger. Do not require completed inventory insertion before activation or silently turn ordinary inspection into taking. Exact transformation timing/sequence, resistance and transaction/state behavior remain to be designed.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: flats-specific sensory experience, awareness and physical body placement, then transformation/retrieval lifecycle. Documentation only; gameplay remains v1.0.97. Original Library records remain unchanged pending writeback restoration.

## November 16, 2026 — Priya design checkpoint CP038

CP038 confirms discovery in the park at Northeast Central Hub. Priya switched into jogging shoes; her well-worn, size-seven flats fell out of her bag, and she forgot to check for them. After the player transforms into the flats, Priya returns shortly to retrieve them. The exact return delay and travel/retrieval mechanics remain undesigned. Other players and NPCs do not notice the transformation or notice the player going missing; do not create witness reactions, missing-person concern or security responses from this event. This does not establish a universal invisibility rule for every future transformation.

Owner-confirmed shared object-form presentation rule: inanimate-object transformation is the specific case where the appearance overlay should change to represent the object itself, such as shoes/flats, underwear, a bracelet, a toy or a doll. These examples are categories for future design, not approved new items. Do not use this instruction to remove the existing partial living-form appearance display or overwrite the original-player appearance record.

Sensory experience, awareness and physical body placement within an inanimate object must be authored individually for each object form as it is created. Do not infer universal vision, hearing, speech, mobility, merged consciousness across a pair or a particular body arrangement. Priya's flats still need those specifics. Activation trigger, exact transformation sequence, handling/wearing, control, mastery and escape/release also remain open.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: activation trigger, then flats-specific experience and retrieval/lifecycle mechanics. Documentation only; gameplay remains v1.0.97. Original Library records remain unchanged pending writeback restoration.

## November 16, 2026 — Priya design checkpoint CP037

CP037 confirms Priya's abandoned cursed footwear is a pair of well-worn, size-seven flats. This settles flats versus heels; the player transforms into the flats themselves. The sizing system, color, material and specific wear details have not been selected. Discovery location, activation trigger and object-form lifecycle remain open.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: discovery location, then activation trigger. Documentation only; gameplay remains v1.0.97. Original Library records remain unchanged pending writeback restoration.

## November 16, 2026 — Priya design checkpoint CP036

CP036 confirms that Priya left behind a pair of flats or heels; the exact footwear type remains unselected. This cursed footwear transforms the player into the footwear itself, rather than into Priya. It is intended to surprise players familiar with Erin's heels or Michael's shoes: discovering clothing must not imply a single predictable transformation outcome. Further varieties of clothing/item outcomes are planned for the future, without choosing them now. The bracelet suggestion is superseded. Discovery location, activation trigger, whether/how consciousness spans the pair, senses, communication, handling/wearing, custody, mastery and escape/release still need design. References to Michael's shoes describe the intended comparison, not a claim they are already implemented.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: choose flats versus heels, then discovery context and activation trigger. Documentation only; gameplay remains v1.0.97. Original Library records remain unchanged pending writeback restoration.

## November 16, 2026 — Priya and AI design checkpoint CP035

The player cannot return to human form while wearing Priya's collar. CP035 confirms a reversion lock, analogous to the owner's Kibbles restrictions while collared, kenneled or actively treated as a pet. The prior suggestion that human reversion could make this collar fall off is rejected. Removal must precede human reversion; actual removal immediately reverses Priya's collar-induced belief as already confirmed. Exact applicability of kenneling/active-pet-treatment locks to Priya's cat route still needs explicit design; the analogy alone does not choose those additional conditions.

The first inanimate-object transformation is to be related to Priya: a cursed possession she left behind somewhere. Unlike Erin's Favorite Red Heels, which transform the wearer into Erin, this item transforms the player into the object itself. Exact object, discovery location, trigger, awareness/senses, communication, handling, custody, control, mastery and escape/release remain open. This is distinct from Priya's offered cat form and does not establish Priya herself as a collectible form.

After Priya, flesh out the other characters to comparable depth using their recovered owner-confirmed records. AI portrayals should extrapolate from established details and support growth, surprise and new context-appropriate behavior, rather than only repeat dossier facts. Preserve core persona, knowledge boundaries and trigger-gated disclosures. Creative elaboration must not fabricate canonical world actions, dispatch security or reveal private/hidden knowledge without supported triggers and resolved game events.

Owner-reported Eve regression: after the player described being trapped as a dog during the Kibbles mission, her initial denial that this was possible was appropriate. Her subsequent worry and claim that security were on their way were outside her persona. Record this as an unresolved AI portrayal defect, not an approved incident or actual security dispatch. Future verification must cover sustained denial/normalization consistent with her cheerful corporate persona, pressure/repetition and trigger-gated lore/glitch behavior; exact transcript and current frontend/Worker context must be inspected before implementation. No fix or model test is claimed here.

Updated [Priya dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: choose Priya-linked object and discovery context. Documentation only; gameplay remains v1.0.97. Library source records remain unchanged pending content writeback restoration.

## November 16, 2026 — Priya design checkpoint CP034

Owner confirmed that earned collar-protest time, including partial four-hour intervals, stays saved through quiet periods; accrual pauses and later resumes with eligible protest and Priya present. Earned threshold reductions remain. Separate removal-check and belief clocks are unchanged. Updated [dossier](Priya-Shah-Character-Design.md) and [audit](Epi-Center-Character-Design-Gap-Audit.md). Next: reversion while collared/item compatibility, then exact protest start/stop detection. Documentation only; gameplay remains v1.0.97. Library source files remain unchanged pending writeback restoration.

## November 16, 2026 — Priya design checkpoint CP033

Character design now continues in [Priya's dossier](Priya-Shah-Character-Design.md) and the [character design audit](Epi-Center-Character-Design-Gap-Audit.md) on rebuild/1.0-foundations. Imported complete Library records (dossier version 3, audit version 29) and added owner-confirmed scheduled weekends, spontaneous weekdays, one-day-ahead workday meal preparation and leisure preferences. Original Library records remain at CP032 pending restored content writeback; repository records carry CP033. Next: remaining collar protest/partial-interval bookkeeping and reversion compatibility; do not repeat settled routine questions. Documentation only; gameplay remains v1.0.97 and no new runtime tests or deployment are claimed.

## v1.0.97 — published and live verified

[Play v1.0.97](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.97). Gameplay commit `bc5b8042ef9fcfdc6a7413279f09e18e0ee1b164` is on main and rebuild/1.0-foundations. The owner explicitly approved push/publication, resolving the earlier approval block. Published tree exactly matches tested local tree `d2187244a274468dee68ac99ef3ce887a7ec6c9e`. Pages run43636016544 succeeded; all eight changed deployed runtime files byte-match tested source. A fresh run passed **944 named automated cases plus entity assertions**, syntax, module paths and whitespace.

New isolated slot2 Intro97Tester: initial Eve guidance/acceptance, NPC recipient/draft across clock ticks and reload, actual heel pickup/equip with live appearance1/23, Wait to3/23, Form channel/draft persistence and separate unchanged original appearance all PASS. Current Hub and refreshed title show v1.0.97. Existing slots1/3 preserved; AI off and test live time paused at end. Screenshot and evidence: releases/v1.0.97-live-verification.json. Mastered release/canine layering have automated coverage; their full live loops, paid-model writing quality, native Android and full First Steps completion remain owner retests. No Worker redeployment. Next: owner retests INTRO-TARGET-APPEARANCE-FIXES.md; remaining staff/Michael/venues stay pending.

## v1.0.97 — intro guidance, stable addressing and live appearance (tested candidate)

Resumes v1.0.96 with the owner’s AI narration and interaction fixes. Composer redraws restore the saved channel and recipient; active-channel clicks preserve selection. First Steps shows actionable guidance. Current modified appearance appears beside the occurrence feed from first contact/partial encasement, preserving the original record. Erin release moves to Equip alongside Kibbles; mastered heels say Remove heels. Clock-driven transformations receive actual appearance context and can request narration; mechanical receipts remain canonical. Unhandled Location text gets contextual attempt narration without invented outcomes.

**944 named automated cases plus entity assertions PASS**; syntax, module paths and whitespace PASS. Candidate is committed locally. Automatic approval review rejected both main/rebuild publication and a separate candidate-branch push; explicit owner authorization to push/publish is pending. Live remains v1.0.96. Local Chromium could not launch because socket access was denied, so candidate browser verification remains pending. No Worker redeployment. Paid model quality and native Android remain owner retests. See [changes and acceptance steps](INTRO-TARGET-APPEARANCE-FIXES.md). Next: obtain explicit owner approval for GitHub push/publication, then verify deployed files and live interface before owner acceptance. Remaining staff/Michael/venue work stays pending.

## v1.0.96 — Nadia Voss, Dart and department performance (published and live verified)

Implements owner-approved Nadia (Marketing Team Lead,29, Mental primary/Arousal secondary, Applewood6E), her portrait with Dart, concise character dialogue, report handover, graph travel, occasional hub walks/boutique-front visits and shared civilian combat. Richard’s residence is corrected to Suite7A. Named remaining staff, Michael, nightlife interiors and boutique transactions remain future work.

Saved work-position calls/networking create itemized departmental sales. Monday’s prior-campaign result modifies later chances; Friday lunch12–13 precedes a13:00 review until agenda resolution. Both leaders conduct biweekly staff reviews. Real performance drives stress, correction assignments and zero/one/two weekend shifts, with unique-minute time-and-a-half pay. Michael call-in requests are recorded without inventing his attendance. Prices, thresholds and brief agenda durations are documented tuning defaults; phones remain unavailable.

Verification: release test report and [Nadia implementation / owner retest](NADIA-VOSS-IMPLEMENTATION.md). **933 named automated cases plus entity assertions PASS**; syntax/module paths/whitespace PASS. Published gameplay commit `293ee0ce3a29bad26933db31c0c2e8df71962ccb` on main and rebuild/1.0-foundations. Pages run43499105742 succeeded, and all17 changed deployed runtime files byte-match tested source. Live isolated-save checks passed portrait, Dart dialogue, NPC routing, report collection, itemized sales/reload persistence and the four-person Friday review. It completed13:34 with30 shared minutes and all agenda items resolved; smooth recorded results gave a normal weekend. Evidence: docs/releases/v1.0.96-live-verification.json. [Play v1.0.96](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.96). Owner retest: meet Nadia in Marketing Cubicles, collect both daily reports, review itemized sales, and attend Friday13:00 in ConferenceE. Next: owner acceptance of both leaders, then remaining staff character work. No Worker redeployment is required; paid AI dialogue and native Android remain untested.

## v1.0.95 — Daniel Mercer and secretary-mediated appointments (published and live verified)

Implements Daniel's approved character, weekday early arrival around08:30, tracked coffee supplies, actual sales-report preparation, concise authored/AI dialogue, legal routes and Mental-primary civilian combat with Physical secondary strengths. His marriage to Crystal, Applewood4C, wine recommendations and workplace friendship with Erin remain in context. The department product catalog follows the owner’s list; player phones remain planned and unavailable. Sales snapshots use validated recorded orders, with no fabricated revenue or employee NPCs.

Erin can relay Daniel's meeting requests to present Richard, book an approved conflict-free slot at reception and physically attend with both men. Shared elapsed presence controls completed/partial/missed status; meeting notes reflect actual products/ledger/briefing facts. Existing planner routines recognize the commitment. Monthly safety uses a documented30-game-day cycle. Other staff NPCs, Crystal’s workplace/home interiors, product purchases and customer sales generation remain future work. No Worker redeployment is needed.

**905 named automated cases plus entity assertions PASS**; syntax/module paths/whitespace PASS. Published gameplay commit `6dd353581a3753cac77132e811fce59049095b15` on main and rebuild/1.0-foundations; Pages run43479624120 succeeded. All 15 changed runtime files byte-match tested source. The isolated browser save passed Daniel dialogue/recipient routing and the complete request → relay → reception booking → physical attendance loop. Attendance showed 0/15 at 10:15, 14/15 at 10:29 and completed 15/15 at 10:30; completion survived reload. Evidence: `docs/releases/v1.0.95-live-verification.json`. [Play v1.0.95](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.95). Local preview connectivity/accessibility was unavailable; live browser verification covers this release. Paid AI quality, native Android and owner acceptance remain untested. Next: owner retest Daniel, then continue the remaining staff design.

## November 13, 2026 — Michael personality confirmed

Owner selected **earnest and eager to please; learning to set boundaries**. [Michael character and behavior design](MICHAEL-CHARACTER-DESIGN.md) carries that choice into adult dialogue, intern duties, mentoring, realistic overload/refusal choices, persistent personal growth and internal form voice. His desire to help does not bypass task acceptance, private thought boundaries or canonical form authority. Surname/age/appearance, numerical form design, housing/pay and NPC/form coexistence remain proposals or open decisions; they are not additionally approved by the personality selection. This is design work, not a gameplay release; playable build remains v1.0.94.

## November 13, 2026 — Erin daily-life expansion design

Owner scope: one sales leader plus 13 sales employees; one marketing leader plus 12 marketing employees. These 27 staff exclude Richard, Erin and junior intern Michael (30 workplace identities total). This supersedes the earlier two-leaders/eleven-workers count. Also requested: Michael, playable Groceries Aplenty and Prim and Proper Dry Cleaners, Erin's friends, and a restaurant/hangout.

[Full design draft](ERIN-DAILY-LIFE-EXPANSION.md) proposes named leads and a complete roster, work hooks, three friends, shop interiors/transactions, Richard's expense-backed errands, and Lantern & Laurel on existing Entertainment Row frontage. New names, schedules, prices and Michael's tentative profile are proposals, not owner-approved canon or shipped gameplay. Existing v1.0.94 remains the playable build. Staff count/unique-ID/document checks passed; no new gameplay test or deployment is claimed.

Next: settle Michael's character/lifecycle direction while beginning the shared staff/presence/workstation foundation; then build complete shop/errand and friend/venue loops using the existing clock, inventory, navigation and Erin autonomy. Preserve Erin's secretary role, 350 daily pay and separate 50 extra-task ledger. Worker v3 is owner-confirmed.

## v1.0.94 — Boutique Breeding Room amendment

Restores the owner’s Breeding Room (source H) below Treatment Room on the Pet Boutique sublevel, connected to Kennels / Play Area. Shared Location and Map references include the room, corrected Trixie role, and non-graphic reproductive-care service plans for adult, sapient humanoid participants, requiring their own informed agreement. The prior blanket exclusion is superseded. No pregnancy, treatment, form lock or purchase is executed by these references. Existing map positions, saves and services remain intact.

Owner also reports **Backend character-embodiment-v3** in game: Worker deployment is now owner-confirmed, superseding earlier deployment-pending notes. Actual model dialogue quality and Android acceptance remain separate tests.

Validation: 881 named automated cases plus entity assertions, syntax and module paths PASS. Published as gameplay commit `31e450a0819a61f642ed67ace9bfd9cff8287535` on main and rebuild/1.0-foundations; Pages run43408286857 succeeded. All four changed deployed runtime files byte-match tested source. Existing isolated slot3, AI off/time paused: Map view shows Trixie, the restored sublevel diagram and expandable Breeding Room description without travelling from Neko Cafe. Current title shows v1.0.94. Evidence: releases/v1.0.94-live-verification.json. [Play v1.0.94](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.94). Owner retest: inspect Pet Boutique, open Floor plan & room details, confirm the eighth room and its connection; check Trixie and planned care text. Full playable interiors and services remain future work.

## v1.0.93 — published and live references verified

[Play v1.0.93](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.93). Gameplay commit `e8ddd937086c44e5fcf854dca336a5f5ef43f348` is on main and rebuild/1.0-foundations. [Pages run43404169783](https://github.com/Uderiel/Epi-Center/actions/runs/43404169783) succeeded. All eight changed deployed rebuild files match tested source byte-for-byte (including the test source). A fresh run passed **880 named automated cases plus entity assertions**, syntax and module paths.

Existing isolated Floor86Tester slot3 resumed through the current title screen, with AI off and live time paused. Actual discovery/travel/inspection verified Repository, Boutique and Cafe references, staff, hours and named floor diagrams; Cafe menu and Map reference selection also passed. Unknown Cafe and unexamined Boutique details stayed gated. These are reference details; playable interiors, NPC schedules and services remain future complete slices. Evidence: releases/v1.0.93-live-verification.json and releases/images/v1.0.93-cafe.jpg. Native Android and paid AI quality remain untested. An old travel error in the feed did not recur after reload; no code fix is claimed.

Next: owner retests the three references through Map → Location references after visiting/inspecting. The separate Erin Worker update to **character-embodiment-v3** still requires deployment to the existing Cloudflare service; Pages does not deploy that backend. No owner acceptance is inferred. The candidate publication step below is superseded.

## v1.0.93 — owner location sheets mapped (tested candidate)

Added Form Repository #64, Pet Boutique #65 and Neko Cafe #67 reference details at their unchanged district coordinates. The shared catalog supplies examined-location descriptions, hours, staff directories, named room/floor diagrams, connections, menu/stock and service plans. Map reference buttons view known locations without starting travel; unknown/unexamined facts stay gated. Existing repository transport, dog snacks, coupons, resources, NPC state and quests are preserved. This is a map/reference pass, not completed playable interiors or new services. The Breeding Room was omitted in this initial pass; v1.0.94 restores it following the owner’s clarification. Source name/rarity ambiguities are documented.

**880 named automated cases plus entity assertions PASS**; syntax/module paths and whitespace pass. Ten new cases cover geography, room graphs, hours, inspection/fog, no service side effects and the real Map integration. See [scope and source interpretation](MAPPED-LOCATION-SHEETS.md). Next: publish authorized main/rebuild branches, verify deployed files and the live reference views. Worker deployment remains the separate v1.0.92 outstanding task.

## v1.0.92 — published and browser verified

[Play v1.0.92](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.92). Gameplay commit `f03cc5c1366d2b6908b6f79cefcf0357165d0ecd` is on main and rebuild/1.0-foundations and exactly matches tested tree `99452d435338a303c61a46ac910c8db22fe73dc8`. [Pages run43401457679](https://github.com/Uderiel/Epi-Center/actions/runs/43401457679) succeeded. Current public title/hub version verified; changed runtime byte comparisons are recorded in releases/v1.0.92-live-verification.json.

**870 named automated cases plus entity assertions PASS.** Isolated existing Floor86Tester slot3, AI off/live time paused: canine actual +4 familiar-home resistance roll earned20 progress without immediate mastery; Form shows remembered routine preferences. Dev trust100 plus one-minute advance exercised canonical cooperative Erin mastery, will-release, reload with no form equipped, ordinary-footwear guard, actual heel re-equip instantly restoring Erin23/23, and worn-heel release blocking. Screenshots and scoped checks are in release evidence. This is not owner save testing or owner acceptance.

Erin is a human woman whose body/voice are hers, with the original player consciousness inside. Mastered release stops her routines and dialogue while inactive; her human needs and context-sensitive personal desires are now explicit in frontend and prepared Worker instructions. **Worker deployment remains outstanding:** deploy current services/ai/deploy-worker.mjs to the existing epi-center-ai service, preserving secrets/bindings; verify **character-embodiment-v3**. Prior owner-confirmed backend was character-voice-v2. Paid model voice quality, native Android and full live canine routine loops remain unverified. Roaming-NPC canine interactions remain pending the scheduler. Next: Worker deployment and owner retests in ERIN-IDENTITY-AND-RELEASE.md. Candidate notes below are historical.

## v1.0.92 — Erin’s human identity and mastered release (tested candidate)

Erin’s body and voice belong to her; the original player consciousness is inside her. Corrected game/Worker guidance preserves her human needs, personal desires and context-sensitive intimacy without automatic refusals or promises. She has no independent offscreen existence while unequipped. Once mastered, heels off permits will-release to the original base form; putting on the mastered heels instantly restores Erin. Unmastered transformation remains gradual and cannot be willed away. Release preserves original state, trust and history, stops her routines, and invalidates late AI replies.

**870 named cases plus entity assertions PASS**, including release/save/re-equip and identity/lifecycle checks. Syntax/module paths and whitespace pass. Prepared Worker reports **character-embodiment-v3**; deployment and paid-model voice quality remain unverified. Existing owner-confirmed Worker is character-voice-v2. See [rules, deployment and retest](ERIN-IDENTITY-AND-RELEASE.md). Next: publish to authorized main/rebuild branches, verify deployed source, then exercise release/re-equip and canine context in an isolated browser save. Roaming-NPC canine interactions remain dependent on the future scheduler.

## v1.0.91 — two mastery gates, canine context and remembered routines (tested candidate)

Owner reports immediate Erin mastery from55 influence after sleeping +4. Cause: v1.0.89 erroneously let Common100 progress bypass remaining influence. Restore progress100 AND influence0; saved permanent mastery remains. Common consolidation at full progress prevents routine/curse setbacks and makes failed resistance reduce remaining influence5, retaining a bounded40-attempt/20-hour worst-case active route. Existing progression, costs, natural rolls and other-rarity final rules remain.

Kibbles gains displayed/actual+4 sleeping or calm/familiar resistance and+2 visible squirrel distraction, with truthful timed sleep rather than merely walking toward the crate. Saved favorite toilet/territory/patrol preferences, actual marking/travel memory and per-step routine progress support physical routes; new squirrels can interrupt discretionary routines within existing control budgets. Asterisks explicitly tag actions/thoughts/inner dialogue as unspoken; actual thoughts are distinct from dreams. Roaming-NPC random interactions are recorded as dependent future work, not fabricated encounters. See KIBBLES-ROUTINES-AND-MASTERY-GATES.md for defaults, details and acceptance.

858 named automated cases plus entity assertions PASS; syntax/module paths and whitespace PASS. No paid model call, save reset or Worker change. Live source/browser verification follows publication; native Android and owner/model acceptance remain UNTESTED. Next: publish to authorized branches, verify Pages and live controls, then owner retests both gates, canine bonuses, remembered routines and narration.

## v1.0.90 — published; source and narration route verified

[Play v1.0.90](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.90). Gameplay commit `31db67ca3a6d6569a8b73047d852e737cba3d2b6` is on main and rebuild/1.0-foundations; tested source tree matches local candidate `aaa8266`. Pages run43348397319 succeeded. All19 changed deployed runtime files match source byte-for-byte; public title verified. 843 named automated cases plus entity assertions PASS; syntax/module paths and whitespace PASS.

Live browser: existing isolated Slot3 resumed on v1.0.90 with AI off, paused time and unchanged save. The exact owner dream example remains in the player feed and receives a quiet nonverbal narration fallback, with no spoken request or sleep agreement. No paid call or backend change. Footwear migration/storage and named office prose have automated coverage; their full live manual loops, native Android and actual Featherless compliance remain UNTESTED/owner retest. Evidence: releases/v1.0.90-live-verification.json and images/v1.0.90-narration.jpg. Next: owner retests ROLEPLAY-FOOTWEAR-ROOM-NAMES.md. Existing Worker stays character-voice-v2; no redeployment needed. Candidate publication step below is superseded.

## v1.0.90 — footwear, narration semantics and named office destinations (tested candidate)

Owner correction: ordinary heels/shoes must never require hamper/washing; asterisk dreams/narration must not be heard as spoken dialogue; drawing letters must stay out of office task instructions. Footwear classification/condition and old-save placement repair now keep shoes out of laundry while preserving real clothes and active washes. A shared roleplay parser tags dreams, imagined/unspoken experience and action narration separately from expressed words; private narration cannot trigger dialogue commands, and AI context respects internal/external knowledge. Updated context history excludes old misinterpretations. Office tasks, stage labels, errors, work/report/calendar/intercom guidance and affected descriptions now use room names; internal graph/order IDs remain unchanged.

843 named automated cases plus entity assertions PASS; syntax/module paths and whitespace PASS. No backend change or new Worker deployment; owner-confirmed character-voice-v2 remains compatible. AI writing compliance and native Android remain owner testing/UNTESTED. See ROLEPLAY-FOOTWEAR-ROOM-NAMES.md for changes and retest. Next: publish to authorized main/rebuild branches, verify deployed source and current browser UI, then owner retests the three reported issues.

## v1.0.89 — published and browser verified

[Play v1.0.89](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.89). Gameplay commit `49be6d72bd1c79fe6f693f615f2248cc71c8d367` is on main and rebuild/1.0-foundations; its tree exactly matches tested local candidate `9f8a276`. All20 initial v1.0.89 changed deployed runtime files matched tested source byte-for-byte. The final laundry-decision refinement’s changed daily module and cache reference also match deployed bytes. Public title and actual browser build v1.0.89 verified. [Pages run43347030903](https://github.com/Uderiel/Epi-Center/actions/runs/43347030903) succeeded for the final gameplay commit.

**836 named automated cases plus entity assertions PASS; six live desktop check groups PASS.** Browser checks ran on initial v1.0.89 commit `997b507`; the final maintenance completion refinement at `49be6d7` passed a fresh full-suite run. Existing isolated save resumed; compact Dev edits actual Erin trust/influence; numeric/blank drafts survive actions and reload; a scrolled feed retained feed-22 at the same3px offset after new entries/history trimming; returning to bottom resumed following. Seven reading titles were available, chapter1 took15 minutes and survived reload. A casual outfit dressed in8 minutes; saved outfit1 survived reload and was reusable. Evidence: releases/v1.0.89-live-verification.json, v1.0.89-browser-checks.json and images/v1.0.89-dev.jpg / v1.0.89-outfits.jpg.

Owner confirms deployed Worker character-voice-v2. These are frontend changes and require no further Worker deployment. Paid-model voice quality remains owner testing; native Android and live manual repetition of office/laundry/heels loops remain UNTESTED (automated rules covered). No owner acceptance is inferred. Next exact action: owner retests ERIN-AGENCY-AND-COMFORT.md, especially office initiative, completed routines, sleep bonus, favorite heels/laundry and Common pacing. The candidate publication action below is superseded.

## v1.0.89 — agency, mastery pacing and comfort (tested candidate)

Owner confirmed the v1.0.88 Worker reports Backend character-voice-v2 and is testing dialogue. This update addresses office autonomy, direct-answer length, five daily trust, finite Common mastery, books, manual routines, sleeping bonus, current-form Dev controls, input drafts and feed scrolling; follow-up adds favorite-heel reuse/removal, outfit presets and laundry storage. See [rules and acceptance](ERIN-AGENCY-AND-COMFORT.md).

High-influence Erin now follows legal office routes and performs real timed routine desk work; manual professional work cooperates. Common resistance earns20 progress on success and5 on failure;100 grants mastery despite influence setbacks (at most20 active attempts/ten game hours). Other rarities retain their gates. Actual home sleep grants+4. Five distinct trust rewards/day and actual care/outfit timestamps preserve completed manual steps. Owned favorite heels can return in weekday dressing, with real removal saves and a120-minute accommodation after deliberate removal. Four outfit presets plus three saved combinations respect actual clean items; clean laundry returns to correct storage via physical routes. Original novel plus six locally generated shelf stories have separate saved chapter progress. Dev exposes actual Erin trust/influence and preserves numeric drafts; feed anchors preserve older replies while following only at the bottom.

836 named automated cases plus entity assertions PASS; syntax/module paths and whitespace PASS. No paid model generation or backend change. Worker availability is owner-confirmed; voice quality remains owner testing. Native Android and live v1.0.89 browser/publication checks remain UNTESTED until recorded. Balance timings and story/outfit defaults are implementation choices under the owner's request; not owner acceptance of results. Next: publish to authorized main/rebuild branches, verify Pages/source, test Dev, presets and feed in the isolated browser save, then owner follows the linked checklist.

## v1.0.88 — published; browser verified; Worker update outstanding

Gameplay commit `be1b310669b72342772af1e2470810886d86c917` is on main and rebuild/1.0-foundations. Pages run [43342677336](https://github.com/Uderiel/Epi-Center/actions/runs/43342677336) succeeded. All 7 changed deployed runtime files match the tested source byte-for-byte. The isolated existing Slot 3 resumed on v1.0.88 and Settings rendered correctly with AI off; no credentials or paid generation were used. Evidence: releases/v1.0.88-live-verification.json and releases/images/v1.0.88-settings.jpg.

810 named automated cases plus entity assertions PASS. This is frontend/source publication verification, not real-model dialogue acceptance. Cloudflare Worker deployment, paid Featherless writing quality and native Android remain UNTESTED. Next: deploy the existing Worker using services/ai/deploy-worker.mjs as described in CHARACTER-DIALOGUE-QUALITY.md, verify Backend character-voice-v2 in Settings, then owner tests control/identity, short voice, current room and Richard initiative. The previous candidate publication step is superseded.

## v1.0.88 — character voice, authority context and Richard initiative (tested candidate)

Owner supplied real Featherless transcripts showing repeated headers/mirror/hair narration, reflexive apologies, incorrect claims of player authority despite form-led routines, stale room facts, overlong/cut-off answers, and Richard rarely initiating conversation. Phase 10/11 dialogue correction; preserve identity, gameplay authority, work, mastery, resources and saves.

Frontend now supplies the actual interior room, explicit current authority (including resolved routines/temporary pauses), mastery progress/rules, trust and bounded completed experiences before optional appearance. Erin’s voice is practical, warm, occasionally stubborn/dry;2–4 short sentences rather than mandatory apologetic reassurance. Internal dialogue no longer receives the generic fallback as a writing script. Current state overrides old room descriptions. Previous form/Richard histories remain saved but are excluded from new voice requests; subsequent history uses eight recent messages with sentence-aware bounds. Display cleanup removes role headers and invented human gestures, and omits incomplete final sentences without a second paid request. Canine sensory style remains intact.

Richard has actual co-located greeting, recorded-document acknowledgement, ready-report and break conversation triggers. At most three ordinary initiated conversations per workday, at least60 game minutes apart, and no immediate interruption within30 minutes of a player exchange. Combat, absence, hostility, incapacitation, speech incapability, pending offers and in-flight generation block them. Initiation passes a conversation goal, not the previous clicked button as a fake player question. Generation writes prose only; movement/tasks/rewards still use their canonical actions. These frequency defaults await owner review.

Backend source now requests the same short voice, applies modest documented repetition settings, returns finish_reason/truncated status and keeps only complete thoughts if output is exhausted. Existing600-token ceiling,50-dollar ledger and no-auto-retry accounting remain. A single-file existing-Worker deployment is provided at services/ai/deploy-worker.mjs (generated from core/worker by scripts/bundle-ai-worker.cjs). Cloudflare deployment is not verified and cannot be inferred from Pages. Frontend packets/cleanup work with the older Worker; backend settings/status require its redeployment. No secrets are included and existing bindings/secrets remain.

**810 named automated cases plus entity assertions PASS**; syntax/module paths and whitespace PASS, including17 new voice/authority/initiative/completion/bundle cases. Provider responses are simulated; paid model writing quality, native Android and Worker redeployment remain UNTESTED. Source references: https://featherless.ai/docs/completions and /docs/api-reference-models. Runtime health request was unavailable (HTTP403); no provider credential or access code was retrieved. No live-model quality claim.

Next: publish/verify browser build and source, then owner deploys the prepared Worker if not automatically deployed and uses Settings → Check connection and usage to confirm Backend character-voice-v2. Retest the supplied identity/control conversation and Richard’s presence/initiative. Record actual quality PASS/FAIL; personality prompting is not a guarantee of model compliance. Mastery/trust balance and the unrelated daily-outfit availability pause in the supplied log are unchanged.

## v1.0.87 — published and live verified

[Play v1.0.87](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.87). Owner explicitly authorized publication. Gameplay commit `5b447adb29818576356d3b89608d288033bfec3b` is on main and rebuild/1.0-foundations. Its tree `bbbb3e86af8c6c2c7d69d92edccbbddeb84ce6ee` exactly matches tested local candidate `1c586a8`. Direct Git credentials were unavailable; connected GitHub publication preserved the entire tested tree. [Pages run 43308618761](https://github.com/Uderiel/Epi-Center/actions/runs/43308618761) succeeded. All 14 changed deployed runtime files match tested source byte-for-byte.

**793 named automated cases plus entity assertions PASS; 12 live desktop check groups PASS.** The existing v1.0.86 save resumed intact. Live tests accepted all three orders together, retrieved all originals with reload, printed/collected five copies, handed both Richard document sets over in one action directly in his view, placed conference packs and returned that original. Work shows compact controls and collapsed history/duties. Fridge-to-table lunch automatically supplied one setting and reduced hunger80.1→40.1; clearing worked. One17:00 salary receipt raised gold100→450 and reload retained450. Office resistance displayed+2; relaxed home displayed+4 and a real roll included the bonus, original attribute,3 Resolve cost and30-minute interval. Legal doors, elevator exit, world travel and all three title slots were also checked. Evidence: releases/v1.0.87-live-verification.json, v1.0.87-browser-checks.json and images/v1.0.87-work.jpg.

Native Android, paid-model dialogue and owner acceptance of this correction remain UNTESTED. Owner scoped room appearance/function PASS remains recorded. No save reset, backend deployment or paid inference is required. Next exact action: owner retests the previously blocked copying handover and lunch, simultaneous orders, cleaner Work, daily wage and resistance context using OFFICE-BATCH-WORK.md; record actual PASS/FAIL/UNTESTED. The350 rate is owner-authorized; qualifying worked weekday and17:00 settlement remain reviewable implementation defaults. Historical unpublished/approval-pending entries below are superseded by this publication record.

## v1.0.87 — batch document work, lunch, daily pay and contextual resistance (tested; unpublished)

Owner feedback: sales fax passed; briefing/copies handover failed, Work was cluttered, single-order restriction blocked parallel fax tasks, lunch failed at the table for lack of a place setting. Owner scoped PASS: the rooms otherwise look and work well. This Phase 10/11 correction preserves room graph/art, existing save IDs and report-summary rewards.

Equipment orders are independent. Accept individually or all available; retrieve every accepted original at L in one action; bulk-copy eligible originals with atomic supply checks, then collect all output. Hand all ready Richard document sets over together directly from his interaction, G room or equipment board. Text handovers for faxes/copies/documents use the same saved rules instead of being mistaken for the separate paid summary. Legacy orders remain recoverable without restarting. Conference copies retain their table destination and return-to-F original step. Active rows show the next physical step; instructions, cancellation, history and routine duty details fold away. Empty additional-report status and raw carried document IDs are removed from Work.

At a break table, a carried lunch automatically takes one plate, utensil and napkin if no fresh setting is carried (11 minutes including setup; 10 with an existing setting). Missing supplies leave food, needs and all stocks unchanged. Clear the used setting at the table or recycling. Fridge guidance explains the next step. Restroom need receipts round displayed numbers.

Erin earns **350 gold per recorded worked weekday**, settled once after 17:00 through elapsed game time, including if she has left the office. Actual document/routine/report work records the day; merely viewing, accepting or travelling does not earn pay. No pre-update retroactive or empty-day/weekend grant and no new attendance deductions. This pay timing/qualifying-work policy is an implementation default for owner review; the 350 rate is owner-authorized. The existing extra-summary 50-gold ledger stays separate.

Erin influence resistance receives **+4 original Willpower when relaxed at home** (living/bedroom, stress at most 30, no urgent need/current bodily routine/sleep), versus **+2 for recent professional work at the office** (current workday, qualifying productive credits and activity within 120 game minutes). Else +0. Completed equipment work and actual desk/report progress supply credits; acceptance/repeated clicks do not. Home relaxation thus offers better odds; tasks give a smaller work bonus. Bonuses are shown in resistance UI and roll receipts. Natural rolls, Resolve costs, 30-minute interval, original attributes, Kibbles and final mastery rules remain unchanged.

**793 named automated cases plus entity assertions PASS**; syntax/module paths and whitespace PASS. Eighteen new cases include concurrent/legacy/reloaded orders, exact five-copy supplies, bulk handover/presence, typed routing, lunch atomicity, once-only salary/slots and exhaustive 1,200 opposed-roll comparisons. Local browser preview connection was refused; v1.0.87 live browser, public deployment, Android and paid-model checks remain UNTESTED. Evidence: `docs/releases/v1.0.87-tests.json`. No paid model or backend changes.

Next exact action: obtain explicit permission to push/publish this completed candidate to main and rebuild/1.0-foundations, as automatic approval review previously rejected that remote mutation without explicit approval. Then verify Pages commit/source and the numbered checklist in OFFICE-BATCH-WORK.md. Do not describe v1.0.87 as live until verified. Current public baseline remains v1.0.86 `210dd1c`; v1.0.86 local verification commit `00f5ce5` is also awaiting sync.

## v1.0.86 — published and live verified; owner testing next

[Play v1.0.86](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.86). Gameplay commit `210dd1cd166f08bcf1351eb1f49b27a5f81ea21d` is on main and rebuild/1.0-foundations. [Pages run 43294685258](https://github.com/Uderiel/Epi-Center/actions/runs/43294685258) succeeded. All 24 changed deployed runtime/artwork files match tested source byte-for-byte. **775 named automated cases plus entity assertions PASS**, rerun on the published commit; syntax/module paths and whitespace PASS.

Eleven live desktop check groups PASS with an isolated slot-3 character and AI off: title/creation/Hub version and retained other slots; legal character/form/travel setup; floor routes including G through F; fax acceptance/retrieval/reload/repeat blocking/in-person delivery; preserved office hierarchy; requested tea preparation/carry/delivery; complete original/two-copy handover; nested workstation/locked account; independent conference blinds/reload; stall privacy/four-minute use and bladder relief; full equipment artwork viewer. Evidence: `docs/releases/v1.0.86-live-verification.json`, `v1.0.86-browser-checks.json` and release images. Native Android and paid-model dialogue remain UNTESTED. Conference-pack/lunch/refill and the remaining fixtures have automated coverage; their full live-browser loops were not run. Minor raw fractional bladder formatting in the new restroom receipt remains open.

The authorized physical third-floor expansion is ready for owner testing. The 11-item checklist in THIRD-FLOOR-WORKPLACE-EXPANSION.md remains the next exact action; record actual PASS/FAIL/UNTESTED. No owner acceptance is inferred. Coworker personalization, team-lead meetings and Michael’s NPC/form/work eligibility remain pending character design. Existing saves, approved F/G art, report/reward ledgers and the scoped v1.0.84 owner PASS are preserved; no paid inference, backend deployment or save reset.

## v1.0.86 — third-floor rooms and equipment work (tested candidate)

Owner authorized implementing the proposed third-floor design and varied equipment duties. Phase 10/11 scope: finish the existing floor’s physical rooms and services while preserving F/G, the corrected graph, form authority, report-summary/reward ledgers and saves. v1.0.84 has scoped work-flow PASS; v1.0.85 hierarchy owner retest remains pending. This authorization is not a new gameplay acceptance result.

Twelve generated 1100 × 733 location backgrounds cover sales/marketing, conference, both break rooms, both restroom suites, elevators, emergency stairs/cleaning, equipment, Michael’s unpersonalized cubicle and shared corridors. Existing approved F/G art remains byte-for-byte unchanged. New grouped fixtures support locked staff terminals/read-only references, internal phone availability checks, conference equipment tests and independent blinds, private lockable stalls, sinks/dryers, finite staff kitchen supplies and owned lunch handling. Cubicle controls represent paired work bays; no coworker identities/personal belongings or team-lead meetings are invented. Michael’s NPC/form/work eligibility remains pending character design.

Optional routine work: collect an identified incoming fax and hand it to present Richard; collect an authorized briefing original in F, copy/collect at L and return original/copies; prepare conference packs, place them in E and return the original. Coffee/tea/water can be requested by present Richard, prepared with actual stock and delivered once against the matching intercom request. Refills transfer finite central reserves through carried kits. Home kitchen can pack an existing prepared meal for work; staff refrigerator storage, heating, place settings, eating and clearing preserve ownership. Routine duties do not award an extra bonus; the existing report-summary bonus remains unchanged.

**775 named automated cases plus entity assertions PASS**, including 25 new rule/integration/rendering/artwork cases; syntax/module paths and whitespace PASS. Public deployment and live browser checks follow. See [floor implementation and acceptance](THIRD-FLOOR-WORKPLACE-EXPANSION.md), releases/v1.0.86-tests.json and releases/v1.0.86-artwork.json. Native Android and paid-model dialogue remain UNTESTED. Supply quantities, one initial labeled lunch, stall/bay counts, task copy quantities and durations are authored implementation defaults pending owner review. No offline restocking, penalties, team-lead NPCs or Michael transformation is introduced.

[Play v1.0.86 after deployment](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.86). Next: verify deployed source/art and live loops, then record owner PASS/FAIL/UNTESTED for the numbered checklist. No milestone is accepted merely because it is committed or published.

## 2026-11-12 — third-floor workplace variety recorded (design only)

Owner requests varied Erin/Michael duties: collect incoming fax reports, make copies, prepare coffee/tea or fetch water for Richard, and later coordinate with designed sales/marketing leads. Add each coworker’s and Michael’s cubicle personal details during their character design. Equipment, ownership, document/request state and NPC availability must support real task steps. See [third-floor workplace expansion](THIRD-FLOOR-WORKPLACE-EXPANSION.md) for scope, dependencies, sequencing and acceptance requirements. Existing Phase 10/11 baseline remains v1.0.85; no gameplay change, new test PASS or hierarchy acceptance is claimed. Next: a bounded equipment/document or beverage service slice; lead meetings and cubicle personalities depend on character design.

## v1.0.85 — Richard’s office interaction layers (published; owner retest pending)

Owner feedback: “Works fine now” records scoped PASS for the v1.0.84 work-flow correction. Preserve prior furniture, drawer-operation and blind passes. The next requested refinement is clutter reduction in G: drawers appeared both in the room and under the desk, and desktop objects needed a separate level. This Phase 10/11 interface correction adds no new room, task, reward or permission.

G’s object list now contains seven major fixtures: desk, display shelving, chairs, plants, windows/privacy blinds, filing cabinets and the east door. Individual drawers, computer, scheduler, pens/nameplate and intercom are hidden from the room list. Desk → Desktop → computer/scheduler/pens/intercom; Desk → Desk drawers → four drawers. Windows → individual north/west/south blinds. Back returns exactly one level; opening/back remains free. Room-level duplicate Work summary is removed from G; the accepted Work shortcut remains.

Existing fixture IDs, inspection/use actions, biometric/key restrictions, reports, independent blind state, artwork and saves remain. Legacy saves open on an individual drawer or desktop object acquire the correct parent path; reload preserves the current layer and room movement clears it. Typed direct interactions retain access but return through their canonical group on Back.

**750 named automated cases plus entity assertions PASS**; syntax/module paths and whitespace PASS. Five new checks cover room-list exclusion/count, separate desk groups, every Back level and free timing, legacy/reload/room/slot isolation, and independent grouped blinds. Existing office permissions, report lifecycle, Work and broader regressions pass. Published gameplay commit `b66a9cdfd6b06af03a3f502c700c6a11507507b8` is on main and rebuild/1.0-foundations. Pages run [43143551240](https://github.com/Uderiel/Epi-Center/actions/runs/43143551240) succeeded. All six changed deployed runtime files match tested source exactly. Ten live browser check groups PASS: title/Hub version and retained slots, seven room fixtures, separate desk groups, desktop leaves, scheduler Back, four drawer leaves, preserved lock restrictions, drawer reload, each drawer Back level and grouped blind choices. Evidence: docs/releases/v1.0.85-live-verification.json, v1.0.85-browser-checks.json and images/v1.0.85-office-layers.jpg. Native Android geometry remains UNTESTED; new hierarchy owner acceptance pending.

[Play v1.0.85](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.85). Next: owner verifies the room → desk → desktop/drawers → item sequence and one-level Back; record actual PASS/FAIL/UNTESTED, then resume the next unblocked agreed task. Other deferred work remains open.

## v1.0.84 — published and verified; scoped work-flow PASS recorded in v1.0.85

[Play v1.0.84](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.84). Gameplay commit `4022eafd7b3786e99a53c2dc5c7ce5a21f9c2ce9` is on main and rebuild/1.0-foundations. [Pages run 43138403834](https://github.com/Uderiel/Epi-Center/actions/runs/43138403834) succeeded for that commit. All 13 checked deployed entrypoints and office/AI/navigation modules match tested source exactly; live title and Hub display v1.0.84. Earlier source-hash checks/candidate notes refer to their stated historical commits.

**745 named automated cases plus entity assertions PASS.** Sixteen recorded live desktop check groups across the correction sequence verify saved natural acceptance, paused-time report checkpoints, three independent paraphrases with AI off, precise conflict feedback and draft retention/reload, twenty-minute completion, one 50-gold delivery reward and repeat blocking, filing of all three original written sections, drawer → desk → room Back, routine duty progress/reload/pause/partial Notes receipts, optional F check-in explanation, legal Work routing, frame/nested-scroll opening and final task-first Accept/Decline controls. Final v1.0.84 also verified declining an offered report at reception while Richard was elsewhere. Tests used a disposable browser character and existing gameplay/Dev time controls; no paid inference or owner native save was used. Source and browser evidence: releases/v1.0.84-live-verification.json and releases/v1.0.84-browser-checks.json; screenshot: releases/images/v1.0.84-work.jpg.

The requested Phase 10/11 office correction is implemented, tested, committed and published. Owner scoped PASS for furniture/drawer operations/blinds remains recorded. **Subsequent owner feedback “Works fine now” records scoped PASS for the work correction (see v1.0.85). Native Android/keyboard geometry and paid-model dialogue quality are UNTESTED.** Prompt constraints do not claim a real-model retest. No save reset or backend deployment is required. Routine half-hour/five-minute defaults await owner review; no new routine bonus, invented report deadline, room, visitor, commute or beverage fulfillment is added.

Master Plan, Current Status, historical Handoff, active work log, Changelog, README build index and OFFICE-WORKFLOW.md are updated consistently. Next exact action: the owner’s five practical retests below; record PASS/FAIL/UNTESTED before declaring accepted. Preserve all unrelated deferred work.

1. As Erin in F/G, use Work. A saved offer shows Accept/Decline at the top; natural acceptance changes the saved state.
2. With live time paused, prepare the report, work to each checkpoint and write short answers in your own words. Incorrect facts get specific feedback and preserve the draft; finish remaining work, deliver and file once.
3. Check daily duties and Notes progress. Scheduler explains that an optional check-in is a brief workload discussion at the existing Erin’s Reception F, independent of report acceptance.
4. In G: desk → drawer → Back returns to desk; the next Back returns to the office.
5. On Android, confirm Work opens at the top, controls remain reachable and typed answers/cursor survive updates/reload. Report actual failures without resetting the save.

## v1.0.84 — direct Work task view (tested candidate)

Final usability refinement of the same owner-requested office correction: Work at Erin’s Reception F now starts directly with the computer’s task controls. Furniture description and Examine actions no longer occupy the space above Accept/Decline or the report-writing controls in Work. Other desk tabs retain normal furniture interaction; Richard’s accepted Office G art/furniture/blinds and parent navigation remain. Offered Work shows its instructions once rather than duplicating task-status prose.

**745 named automated cases plus entity assertions PASS**, syntax/module paths and whitespace PASS. New rendering test verifies decision buttons appear before regular duties and the Work layer omits furniture inspection text. Existing tests cover natural saved acceptance, paraphrases/typos, conflict feedback/draft retention, twenty-minute written-report lifecycle, one-time reward rules, routines/persistence, frame/nested-scroll restoration and slot isolation. Live v1.0.82/83 checks already completed the paraphrased report through delivery/filing, verified the drawer parent, routine progress/reload and optional check-in explanation. Final v1.0.84 public entry/view/source verification follows. No paid inference, backend change or save reset.

Current phase remains the Phase 10/11 office work slice. Owner scoped furniture/drawer-operation/blind PASS is preserved; work usability and drawer Back owner retest remain pending. Half-hour routine blocks and five-minute explicit steps remain implementation defaults. No new rooms, commuters, financial data, NPC visitors or beverage fulfillment are added. See [office workflow](OFFICE-WORKFLOW.md). Next exact action: final live Work task-view verification and owner acceptance checklist.

[Play v1.0.84 after deployment](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.84).

### v1.0.83 final scroll-layer refinement

Live testing additionally found a nested office screen could retain its own scroll after the parent dock reset. Explicit Work reveal now resets the parent dock, current office screen and nested workspace scroll areas after frame restoration; a regression assertion covers the nested layer. Richard UI uses a fresh work2 asset cache key. All 744 automated cases still pass. Gameplay publication/source verification for the final revision follows; earlier candidate SHA checks remain historical.

## v1.0.83 — final Work visibility correction (tested candidate)

Final correction within the same owner-requested office workflow slice. Live v1.0.82 checks proved natural saved acceptance, all three paraphrased written sections with AI off, specific conflicting-fact feedback and saved draft, deliberate twenty-minute report completion, in-person 50-gold delivery, filing of all original written answers, routine progress/reload and desk → drawer → desk Back. A second animation-frame restoration could still close Work after it was explicitly opened; the reveal now runs after that restoration too, guarded against a changed save/location. Final report assembly has a clear Finish report label; duplicate ready-delivery controls are reduced.

**744 named automated cases plus entity assertions PASS**; syntax/module paths/whitespace PASS. The explicit Work test now simulates the later frame closing the panel and verifies it reopens. The broader v1.0.81/82 mechanics and owner acceptance boundaries remain unchanged. Fresh v1.0.83 asset URLs load the final scripts. Publication/source/browser verification follows; no paid inference, backend deployment or save reset.

Owner scoped furniture/drawer-operation/blind PASS is preserved. Owner acceptance of work usability, paraphrased reports, check-in clarity and drawer Back remains pending actual results; live browser checks are separate evidence. Next exact action: verify final Work across the later frame and after G→F travel, then present the concise acceptance checklist. See [office workflow](OFFICE-WORKFLOW.md).

[Play v1.0.83 after deployment](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.83).

## v1.0.82 — report wording flexibility and direct Work reveal (tested candidate)

Continues the owner-reported office work failures recorded for v1.0.79/80. v1.0.81 introduced the Work/report/duty corrections; live testing found preserved collapsed-panel state could conceal Work’s result, and the owner requested flexible answers beyond copied source text. This correction keeps the same assignment/payment/save IDs and Phase 10/11 scope.

Local report review now accepts concise factual paraphrases, synonym groups and light spelling errors, with AI off. It names missing/contradictory ideas and keeps drafts unchanged. Valid local answers bypass paid review; optional AI can assess additional paraphrases. Recognized conflicting facts cannot be accepted by an AI verdict. This is bounded language matching, not unlimited semantic interpretation. Richard’s canonical work state and no-deadline contract remain authoritative.

Work explicitly opens/focuses the reception workspace and resets its inner scroll, including after legal G→F travel; preserved disclosure state cannot hide that deliberate action. Removed duplicate task-status text in Work, and routine-duty controls explain when an active additional report must first be paused. Desk Back retains its parent as implemented in v1.0.81. Fresh v1.0.82 asset URLs prevent an earlier candidate’s scripts remaining cached.

**744 named automated cases plus entity assertions PASS**, syntax/module paths/whitespace PASS. Tests include the owner’s spoken acceptance phrases, written paraphrases/typos, specific revision feedback/draft retention, full paused-time report/reward rules, Work reveal after saved collapse, day duties and slot isolation. Live tests on v1.0.81 already demonstrated saved natural acceptance, manual five-minute report checkpoints and routine-duty progress surviving reload. Final v1.0.82 live-publication/browser verification follows; owner/native Android acceptance remains pending. No paid inference, backend change or save reset.

Owner scoped PASS remains furniture, drawer operations and blinds. Report/control usability and drawer-parent retest remain pending, not automatically accepted. See [office workflow](OFFICE-WORKFLOW.md). Next exact action: complete live v1.0.82 acceptance→paraphrased report→delivery/filing and Work/drawer navigation checks, then record actual owner results.

[Play v1.0.82 after deployment](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.82).

## v1.0.81 — office work usability and workday duties (tested candidate)

Baseline: v1.0.80 gameplay `00c3049`, documentation `7f0ddcc`. Owner scoped PASS: Richard’s furniture, drawer interactions and blinds. Owner FAIL: buried report acceptance/work controls, verbal acceptance not changing offered task, inability to find report creation, confusing check-ins, and drawer Back skipping the desk. Full report delivery/filing owner acceptance remains UNTESTED. This Phase 10/11 correction addresses those failures before further room expansion.

Added direct Work shortcut, visible saved-offer Accept/Decline at reception, natural acceptance/refusal routing, explicit five-minute report progression with source-backed written checkpoints and paused-live-time support, weekday reception duty blocks with saved progress/notes, clear optional workload check-ins at Erin’s Reception F, and desk-child Back navigation. Local report review accepts ordinary synonyms, concise paraphrases and light spelling errors, without requiring copied source prose. Specific missing-idea/conflict feedback preserves drafts; already-valid local answers skip paid AI review. Original report/payment/save IDs and approved artwork remain. Richard AI receives the canonical task/source facts and is forbidden to invent deadlines or new requirements; old inaccurate Richard AI history is retained but excluded from future prompts. Critical work transitions show canonical results directly.

**743 named automated cases plus entity assertions PASS**, syntax/module paths and whitespace PASS. Includes the exact owner acceptance phrases, full report completion/reward rules with live time off, routine workday blocks/pause/reload/three-slot isolation, desk parent state and AI-history grounding. Prepublication local browser preview is unavailable under browser protocol policy; no blocked preview is claimed passed. Live-publication/browser verification follows. No paid inference, backend deployment or save reset.

Implementation defaults: half-hour regular duty blocks on weekdays 09:00–17:00, lunch 12:00–12:30, explicit five-minute work steps; no new routine bonus or automatic attendance/commute. Existing beverage fulfillment and broader NPC content remain pending. See [office workflow correction](OFFICE-WORKFLOW.md) for scope, user evidence and six acceptance steps. Next: verify live v1.0.81 and record owner PASS/FAIL/UNTESTED before accepting the work slice.

[Play v1.0.81 after deployment](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.81). Until verified, v1.0.80 remains the recorded published build.

## v1.0.80 — published; office live verification complete

[Play v1.0.80](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.80). Gameplay commit `00c30498b9c30666a279da898287d4297dab49cc` is on main and rebuild/1.0-foundations. [Pages run 43125385851](https://github.com/Uderiel/Epi-Center/actions/runs/43125385851) succeeded for that exact commit. All eight checked deployed entrypoints/office modules/art assets match tested source byte-for-byte; the live Hub reports v1.0.80.

**728 named automated cases plus entity assertions PASS; 8 live desktop-browser checks PASS.** Verified legal world travel/entry, G routed through F, approved 1100 × 733 JPG/full viewer, furniture/drawer controls, north-blind reload, independently typed west-blind action with exactly one minute charged, and locked workstation/ordinary-body authorization denial. Browser tests used a disposable character with AI off. Initial local-preview browser checks were blocked by environment limitations; live checks supersede that blocker for the listed desktop scope only. Staff-authorized full browser cycles and native Android/mobile geometry remain UNTESTED; rules/integration cover staff access, reports, intercom and three-slot isolation. Existing optional-appearance creation review can still print undefined (previously recorded debt; not changed by this slice).

Master Plan Phase 10/11 bounded Office G slice is implemented/tested/published, **not owner accepted**. Artwork approval is preserved; coffee/water fulfillment and a full management communications app remain unbuilt. Four-report capacity and five-minute supervised access remain implementation defaults for owner acceptance. Existing report payment ledger remains unchanged. No paid inference, backend redeployment or save reset.

Updated master plan, current status, handoff, active work log, changelog, README build index, office contract and release evidence. Next exact action: owner checklist in RICHARD-OFFICE-G.md, record actual PASS/FAIL/UNTESTED before marking accepted; then choose the next agreed office service slice without expanding unready systems. Earlier candidate/publication-pending notes below are historical.

## v1.0.80 — Richard Carter’s Office G (tested candidate)

Source audit: main and rebuild/1.0-foundations matched `6b84084`; latest gameplay `ae046dd` (v1.0.79), previously recorded as published/source verified. Explicit full entry-flow owner acceptance remains v1.0.34 (5/5), with later scoped interface passes; conversation continuity records v1.0.62 accepted/live, but repository does not provide a newer full checklist PASS. v1.0.79 native-device acceptance remains pending. Historical baseline statements below are historical, not current instructions.

Phase 10/11 bounded office slice: approved byte-identical 1100 × 733 JPG, G-only-via-F access, written spatial descriptions, furniture and four drawers, independently persistent privacy blinds, supervised biometric/key access, original paid-report filing/archiving/retrieval and availability-aware intercom. Existing Reception F, report checkpoints, 50-gold/+2 once-only rewards and stable saves are preserved. See [office contract](RICHARD-OFFICE-G.md).

**728 named automated cases plus entity assertions PASS**; syntax/module paths and whitespace PASS. New cases cover access/authority, image hash, graph, privacy expiry, report identity, legacy saves and three-slot isolation. Local Chromium could not launch (socket permission); managed browser could not reach local preview. Prepublication real-browser checks are **BLOCKED/UNTESTED**, not passed. No paid inference or backend changes. Publication verification follows; no user acceptance claimed.

Implementation defaults: four current reports before archival; five-minute supervised computer/contracts access. Intercom records requests to embodied Erin without spawning an NPC or moving the body; coffee/water delivery requires an unbuilt real office beverage system. No new routine payouts. Bounded computer summary does not implement a separate communications app. Next: verify publication/UI and obtain actual owner office PASS/FAIL/UNTESTED. Other deferred work remains open.

[Play v1.0.80 after deployment](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.80). Existing published v1.0.79 remains until deployment is verified.

## v1.0.79 — published and source verified

[Play v1.0.79](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.79). Gameplay commit `ae046ddecfd221f5a953837acb0ef7190269e706` is on main and rebuild/1.0-foundations. [Pages deployment 43099690883](https://github.com/Uderiel/Epi-Center/actions/runs/43099690883) succeeded. All **70** checked public runtime files/assets match tested source; the live title reports v1.0.79. **709 named automated cases plus entity assertions and 12 managed-browser checks PASS.** No paid inference, backend redeployment or save reset. Earlier candidate/queued publication notes are historical.

Manual owner acceptance: (1) at unmastered 100% influence, remove/store the heels and let a home routine proceed; (2) with mastered Erin, send an action and confirm Erin Lillard (original name), with player control retained; (3) try foot massage with heels on, then after a successful removal; (4) inspect feet/hands/body with AI off and on, confirm one typed entry and one response; (5) reload and verify attribution and routine/wardrobe progress; (6) confirm Richard Carter and existing report/reward behavior in reception. Native-device acceptance remains with the owner. Future forms still require native physical routine adapters; the shared profile supplies identity, body feedback, clothing preferences and schedule intentions. See [contract/template](FORM-LIVING-TEMPLATE.md).

## v1.0.79 — form presence and embodied actions (tested candidate)

Player submissions now appear once, verbatim, under the worn form's name with the original player name in owner-only parentheses. Appearance identity persists after mastery and heel removal. Canonical names are Erin Lillard and Richard Carter; stable save/NPC IDs and Richard's original report/payment system are unchanged.

Neutral body inspection/touch/movement now uses shared anatomy, equipment and authority checks, with rotating private reactions and one AI request per eligible response. Foot massage is blocked until worn footwear is successfully removed. Added validated living profiles, schedule intentions, clothing comfort and future-form template documentation. Erin can dress known undercoverage using real wardrobe items; absent clean clothes produce bounded retries. Existing physical adapters remain authoritative; future forms still need their own detailed autonomous routine adapter.

Verified 100% heels-off Erin movement and morning grooming, 100% canine autonomy, and mastered player control. Existing heels-off Resolve recovery remains separate. Tests and managed-browser acceptance are recorded in `docs/releases/v1.0.79-*`; publication verification follows.

## v1.0.78 — published and source verified

[Play v1.0.78](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.78). Gameplay commit `835b7b67241fe4fad640c99743130e9aa62c691e` is on main and rebuild/1.0-foundations. [Pages deployment 43094361458](https://github.com/Uderiel/Epi-Center/actions/runs/43094361458) succeeded. All 67 checked public runtime files/assets match tested source, and the live title reports v1.0.78. **681 named automated cases plus entity assertions and12 managed-browser checks PASS.** No paid inference, backend redeployment or save reset. Use reception desk Inbox/Scheduler/Notes/Files, side-table magazines, and Form for current daily routine/delegation. Morning and recorded after-work home routines use actual rooms, clothes, food, laundry and saved progress. Richard check-ins require in-person agreement. Automatic city commuting and other NPC social invitations remain pending; owner/native-device acceptance is next. Earlier publication-pending entries are historical.

## v1.0.78 — usable reception workspace and daily life

Reception F now has an Inbox, Scheduler, saved notebook drafts/filed notes, reference Files and magazine interactions at the two side tables. The home laptop shares ordinary correspondence and the planner; department files and Richard's original report work stay at reception. The same existing report assignment and payment ledger remain authoritative.

Erin's home morning routine now handles hygiene, makeup, a real clean work/weekend outfit, appropriate forty-minute background laundry, an available breakfast and work email. After a recorded office visit, returning home after17:00 enables face care, casual clothes, footwear care, chores and quiet relaxation. Progress and pending actions persist. Mastery/zero influence require explicit delegation; ordinary control/urgent-need rules remain. Richard can agree in person to his next reception check-in; confirmed plans pause discretionary home routines and have real attendance/missed states, with no invented travel or reward.

681 named automated cases plus entity assertions and12 managed-browser checks PASS. No paid model calls, backend redeployment, save reset or artwork/navigation changes. See [daily life and office contract](ERIN-DAILY-LIFE-AND-OFFICE.md). Publication verification follows. Automatic city commuting, full-day office duties and other NPC social plans remain future work.

## v1.0.77 — published and source verified

[Play v1.0.77](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.77). Gameplay commit `bb4f3c9e56f976909fb8cad11433d748c13f6926` is on main and rebuild/1.0-foundations. [Pages deployment 42949980418](https://github.com/Uderiel/Epi-Center/actions/runs/42949980418) succeeded; all 64 checked public runtime files/assets match the tested source. Live title was also verified in the browser. **657 named automated cases plus entity assertions and 9 controlled browser checks PASS.** No paid inference, backend redeployment or save reset. Use Form for the earned trust allowance, Quiet rest and Start bedtime routine. Autonomous bedtime now performs grooming, sleepwear/accessory changes and the existing cursed removal save. Existing direct eight-hour sleep remains a deliberate player action with clothing as worn. Owner/native-device acceptance is next; earlier publication-pending entries are historical.

## v1.0.77 — Erin wellbeing and complete bedtime preparation

Trust is now earned through the same daily ledger across all private dialogue paths and completed practical help, with the existing two-point cap shown in Form. Real rest, reading, quiet TV, self-care and sleep now lower stress and print actual receipts. AI receives these metrics, grooming and worn clothing without making extra requests for mechanics.

Autonomous bedtime follows the apartment to the bathroom, cleanses/removes makeup, brushes teeth and moisturizes, changes into existing clean sleepwear, puts worn day clothes in the hamper and removes accessories, then addresses footwear before sleeping. Cursed heels use the existing removal save once per night; a failed save is explicit and does not create an endless retry loop. Phases/drafts of actions survive reload and midnight. Mastery/zero influence keep player authority; Start bedtime routine explicitly delegates the full chain. Existing direct eight-hour sleep is still a deliberate player action with clothing as worn.

657 named automated cases plus entity assertions PASS. Managed-browser checks with synthetic saves verify visible trust/stress receipts, shared daily cap, one simulated AI request with correct context, the full night chain and reload/other-slot persistence. No paid inference, new backend or save reset. See [wellbeing/bedtime contract](ERIN-WELLBEING-AND-BEDTIME.md) and releases/v1.0.77-browser-checks.json. Publication verification follows.

## v1.0.76 — explicit player, dialogue and mechanics routing

The screenshot exposed two additional generation sources after the v1.0.75 display fix. Loose speaker matching treated a player's Private thought to Erin header as Erin, and separate form-roll/resource receipts were each enriched. Exact speaker matching and explicit feed origins now keep player input intact, generate for the actual private dialogue reply only, and display mechanical results directly. Resistance makes zero AI requests. Ordinary form chat makes one request for the form's reply.

Older overwritten private player entries display their saved canonical input. Earlier form AI memory is retained in the save but excluded from subsequent prompts; newly routed dialogue carries an explicit-speaker tag alongside the shared-body context tag. Authoritative state and the ordinary feed remain available to the player.

633 named automated cases plus entity assertions PASS. A controlled browser test verified one generation for a private chat, zero added requests for decision resistance or the influence roll/Resolve-cost pair, immediate readable results and reload persistence. Validation uses simulated inference rather than paid provider calls. Reload the existing game tab for v1.0.76.

## v1.0.75 — one visible AI response

The feed previously appended generated text to the generic response whenever the original contained a number, mastery/resolve wording, or a narration event. Generated prose now appears once. Authoritative game results are available in an initially collapsed Game result entry in both live feed and history. Older saved concatenated entries display correctly without rewriting their stored text. Pending and completed entries reject repeated enrichment calls.

628 automated cases plus entity assertions pass. Managed-browser checks with controlled inference verified composing state, one visible response, expandable quest facts, persistence after reload, and immediate generic dialogue when AI is disabled. Regression coverage includes private forms, legacy entries, and duplicate generation calls. No save reset is required.

## v1.0.74 — Erin’s Reception F

Technology Center #98 now displays the approved 1100 × 733 reception art in F. Inspect the furniture, sit in the waiting area, or use the south and west doors. Richard’s existing 20-minute report assignment now asks for three brief written sections at minutes 5, 10 and 15. Drafts and completed sections save with the assignment. In-person delivery awards the existing 50 gold and +2 relationship once. See [Erin’s Reception F](ERIN-RECEPTION-F.md) for source notes and acceptance.

## v1.0.73 — published and source verified

[Play v1.0.73](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.73). Gameplay commit `3ce8b6fef305436fc7dc1a80f52b1fcb64e42335` is on main and rebuild/1.0-foundations. [Pages run 42303585711](https://github.com/Uderiel/Epi-Center/actions/runs/42303585711) succeeded. All 63 checked public runtime files/assets match tested source, including the new shop modules. **617 named cases plus entity assertions and 8 browser checks PASS.** Live hashes: releases/v1.0.73-live-verification.json. Cherished Touch has the A–J interior plan, four changing stalls, Layout navigation, local fixtures and physical exits. Manual: travel to the store, open Accessible Rooms, Enter, then Layout. No save reset or backend redeployment required. Underground exploration and expanded purchases remain future work. Earlier sections are historical.

## v1.0.73 — Cherished Touch interior from owner plan 4372

Cherished Touch now has a persistent interior using the owner’s upper-left pathing plan and lower-left room/fixture sketch. Ten authored room letters include four independent changing stalls (13 navigable spaces). A real front entrance/exit, Layout drawer, room routing and one room/fixture layer sit beneath the live feed. Bedroom → bathroom/laundry, kitchen ↔ dining, counter/hall/storage and sales-floor/stall connections follow the sketch. Existing location62 and First Steps exploration stay intact.

Public sales floor, counter and changing stalls are accessible after entering. An explicit two-minute request to Charity permits visiting the private back rooms; this is a baseline access policy, not a new quest or mastery reward. Fixtures examine locally; curtains toggle persistently; the bathroom toilet uses four minutes and the existing body/control rules. A deliberate hallway search reveals the concealed north emergency exit to NE Alley1. Storage inspection never reveals the other entrance: a Charity-only authored event hook is reserved for her later quest/dialogue. The underground area, expanded stock/purchases, household simulation and Charity’s full schedule are not implemented by this release. No new gold/item rewards or free food.

617 named deterministic cases plus entity assertions PASS, including19 new shop cases; syntax/module/whitespace checks PASS. Eight managed-preview browser checks verify entry/Layout, private room gating, permission, routed laundry travel, four stalls, curtain manipulation/reload, return route and exterior Path. Evidence: releases/v1.0.73-tests.json, releases/v1.0.73-browser-checks.json and CHERISHED-TOUCH.md. No paid model calls or backend changes. No save reset required; publication verification follows. Earlier sections are historical.

## v1.0.72 — published and source verified

[Play v1.0.72](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.72). Gameplay commit `054944c9f8dd707e5d16985e976527d8c007ed8c` is on main and rebuild/1.0-foundations. [Pages run 42300881291](https://github.com/Uderiel/Epi-Center/actions/runs/42300881291) succeeded. All 61 checked public runtime files/assets match tested source. **598 named cases plus entity assertions and 8 controlled browser checks PASS.** Live hashes: releases/v1.0.72-live-verification.json. AI responses wait behind a composing indicator, generic fallback remains immediate when AI is off, and indoor navigation says Layout. Reload the existing game tab; no save reset or backend redeployment required. Earlier sections are historical.

## v1.0.72 — AI response waiting and indoor Layout

Eligible AI responses now display “Composing a response…” in the live feed and turn history until generation finishes, without briefly showing the generic reply first. AI disabled continues showing generic text immediately. Failed/empty responses restore the existing generic fallback; interrupted reloads cannot leave a saved message stuck waiting. Canonical game receipts remain preserved after successful enrichment. Waiting is transient UI state and does not enter character saves. No additional generation, retry, provider or budget changes.

The quick reference button, drawer heading and accessible dialog label say Layout inside Unit 3C and the Technology Center; outdoor/overworld navigation says Path again. Indoor room-map buttons also say Layout map. Content, routes and time costs remain unchanged.

598 named deterministic cases plus entity assertions PASS; syntax/module/whitespace checks PASS. Eight managed-preview browser checks with a disposable slot and controlled mock backend verify waiting, completion, AI off, failure fallback, office Layout button/drawer, exit to Path, and apartment Layout. No paid inference or new backend deployment is needed. Evidence: releases/v1.0.72-tests.json, releases/v1.0.72-browser-checks.json and releases/v1.0.72-validation.md. Publication verification follows. No save reset required. Earlier sections are historical.

## v1.0.71 — published and source verified

[Play v1.0.71](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.71). Final gameplay commit `af5f7bf06bfc5ed91faf6582ab233e13e5090a0a` is on main and rebuild/1.0-foundations. [Pages run 42299115425](https://github.com/Uderiel/Epi-Center/actions/runs/42299115425) succeeded. All 61 checked public runtime files/assets match tested source, including the universal form context and UI packet builder. **593 named cases plus entity assertions PASS.** Seven neutral real-model calls verified shared-body perspective; final unmastered rechecks retained control limits. See releases/v1.0.71-live-verification.json and releases/v1.0.71-model-checks.json. No save reset required. Reload the existing game tab to use the new prompts; existing AI settings remain usable. Backend source deployment is separate; the tested client contract works with the previously deployed Worker. Earlier sections are historical.

## v1.0.71 — shared-body internal form dialogue

Private AI form context now explicitly places the original player consciousness and the speaking form consciousness inside one affected physical body. Applies to Erin, Kibbles and the generic authored-form path, mastered or unmastered. Mastery changes agency, not embodiment; existing influence, decisions and transformation stages remain authoritative. Fully transformed cursed Erin is identified even when activeForm is null. Partial transformation never becomes full through conversation. Kibbles retains canine sensory communication.

Pre-fix private form history is excluded from future model context using shared-body-v1 entries; saved history and feed are preserved within their existing retention caps. NPC conversation history is unaffected. The client carries the contract so it works with the already deployed backend; backend source also adds form-only system guidance and legacy-history filtering. No save reset or new credentials required.

Validation: 593 named deterministic cases plus entity assertions, syntax/module checks. Neutral real-model results and observed limitations: releases/v1.0.71-model-checks.json and releases/v1.0.71-validation.md. Publication/source verification follows. Earlier sections are historical.

## v1.0.70 — private backend live test verified

The owner deployed `epi-center-ai` and configured the separate provider/game-access secrets in Cloudflare's **Production runtime variables and secrets**, rather than build variables. Backend: https://epi-center-ai.jermil2008.workers.dev. `/health` returned configured=true; authenticated `/usage` succeeded with the GitHub Pages origin allowed. One synthetic neutral Eve dialogue request returned HTTP200 from TheDrummer/Cydonia-24B-v4.3: 315 input tokens, 174 output tokens, provider charge **$0.00042234**. The shared $50/month game ledger settled to $0.000423 used, $0 reserved, $49.999577 remaining. No actual provider key was received here; no player save was transmitted or changed. Evidence: releases/v1.0.70-backend-live-check.json.

Next: owner enters the backend URL and the existing game access code in game Settings, checks connection/usage and enables AI dialogue. In-game browser acceptance and broader model/canon quality remain pending. Source gameplay stays v1.0.70 (`6d404c5`); earlier backend-pending notes are historical. No save reset required.

## v1.0.70 — connection controls/source published; AI activation pending

[Play v1.0.70](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.70). Gameplay/frontend commit `6d404c5e0ae382b4a03489d91426f9deed411d06` is on main and rebuild/1.0-foundations. Pages run 42291766221 succeeded. All 61 checked runtime files/assets match tested source. **586 named deterministic cases plus entity assertions and 6 setup/fallback browser checks PASS.** Live hashes: releases/v1.0.70-live-verification.json.

**The private AI backend is not deployed or activated.** Its source and instructions are in services/ai/README.md. Cloudflare account/hosting setup, private provider/access-code secrets and a real-model test are next. No real key was supplied here and no paid generation was attempted. The game remains on canonical responses until configured. This publication does not claim AI-controlled autonomy or model-quality acceptance. No save reset required. Earlier sections are historical.

## v1.0.70 — shared AI connection foundation (activation pending)

Added an opt-in generative expression layer for Eve, Charity, Richard, Erin, Kibbles, future authored forms, world narration and recorded transformations. Identity-specific recent histories and bounded visible context feed one provider connection. Private form metrics are excluded from NPC context; canine intended words stay private. Resolved mechanical receipts and game state remain authoritative. This first pass does not add model-selected autonomous actions, universal long-term memory summaries or synthesized audio.

Settings accepts a private HTTPS backend address and a separate session-only game access code. A ready-to-deploy Cloudflare Worker source keeps the Featherless key server-side, checks live model pricing, uses persistent atomic $50/month shared reservations, records usage, prevents duplicate generation and holds ambiguous costs. This allowance is separate from the owner's stated $55 pay-as-you-go provider balance; no recurring subscription or automatic top-up is assumed. AI remains off without backend configuration; ordinary gameplay survives failures. Stale scene/save/disconnected replies are discarded; live time pauses during pending requests.

**586 named deterministic cases plus entity assertions PASS; syntax/module paths PASS; 6 setup/fallback browser checks PASS.** Provider tests use simulated responses. **Backend deployment, private secret configuration and real-model response/quality validation remain pending; no paid credit was spent.** See services/ai/README.md and releases/v1.0.70-validation.md. No save reset required. Earlier sections are historical.

## v1.0.69 — published and source verified

[Play v1.0.69](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.69). Gameplay commit `39255f6ad8e721e07783c7b8af503c86d9ca72ba` is on main and rebuild/1.0-foundations. [Pages run 42199359637](https://github.com/Uderiel/Epi-Center/actions/runs/42199359637) succeeded. All 59 checked runtime files/assets match tested source. **543 named deterministic cases plus entity assertions and 12 browser checks PASS.** Live hashes: releases/v1.0.69-live-verification.json. No save reset required. Manual acceptance: equipped as Kibbles, investigate the central Spire, examine the chicken, scare it away, collect the egg; check Items, Character and Journal.

## v1.0.69 — The Easter Egg hidden discovery quest

The central Spire now reveals a chicken only when an equipped, completed animal form with enhanced senses investigates/inspects/searches the surroundings. No quest is assigned by Eve. Kibbles qualifies; generic form traits support future enhanced-senses animals. Examine → scare → collect, with persistent clues and no repeat rewards. Collection grants 1 spendable original attribute point, 3,000 gold, 150 allocatable Tier Mastery XP, a one-use restorative pastel egg and a separate residence trophy. The egg restores current-body Health/Stamina/Resolve and clears Arousal; combat use consumes Minor on the player's turn. Character allocates earned points up to10. Completion is archived with timestamp; the trophy remains after eating the egg.

**543 named deterministic cases plus entity assertions PASS; syntax/module paths PASS; 12 browser checks PASS.** See [quest contract](EASTER-EGG-QUEST.md) and releases/v1.0.69-validation.md. No save reset required. Publication verification follows. Earlier sections are historical.

## v1.0.68 — published and source verified

[Play v1.0.68](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.68). Gameplay commit `1308e2c7b6cc90a2b70b7592a487e48753509512` is on main and rebuild/1.0-foundations. [Pages run 42135743065](https://github.com/Uderiel/Epi-Center/actions/runs/42135743065) succeeded. Public title reports v1.0.68; all 57 checked runtime files/assets match tested source. **522 named deterministic cases plus entity assertions and 8 browser checks PASS.** [Live hashes](releases/v1.0.68-live-verification.json). No save reset required. Earlier sections are historical.

## v1.0.68 — compact disclosures and steady live interactions

Equip’s nine body regions start collapsed with region and worn-item summaries. Appearance body fields start collapsed with current-appearance summaries and retain Original/Current details on expansion. Items opens as three collapsed groups: Forms, Cursed Objects and Items. Individual forms/objects show name, archetype and mastery status; normal items show name and quantity. Unequipped heels are nested under Cursed Objects. Existing actions and form details remain inside their expandable rows. Zero-balance consumable/XP/coupon rows are omitted.

Equip/Unequip attempts return to Play to show the live-feed response, including rejected inventory equip attempts. Existing removal saves, costs, transformations and ownership remain intact. Same-screen redraws preserve disclosures, nested panel scroll offsets, focus and caret by stable UI identity. Timed updates also preserve reference-drawer state. Room/furniture changes use distinct identities so stale scroll is not applied to new contents. Fresh tab entry/reload starts compact; no saved expanded-form preference overrides it. No save reset required.

**522 named deterministic cases plus entity assertions PASS; syntax/module paths PASS; 8 actual browser checks PASS.** See releases/v1.0.68-validation.md. Earlier sections are historical.

## v1.0.67 — published and source verified

[Play v1.0.67](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.67). Gameplay commit `efc340874a61c26b2dbaeb219bc91c08e63a2529` is on main and rebuild/1.0-foundations. [Pages run 42132302672](https://github.com/Uderiel/Epi-Center/actions/runs/42132302672) succeeded. Public title reports v1.0.67; all 56 checked runtime files/assets match tested source. **514 named deterministic cases plus entity assertions and 14 browser checks PASS.** [Live hashes](releases/v1.0.67-live-verification.json). No save reset required. Earlier sections are historical.

## v1.0.67 — body-region equipment and form carry storage

Equip restores Head, Neck, Torso, Back, Arms, Hands, Hips, Legs and Feet in order. It shows worn items only; dresses appear in each covered region as references to one garment. Explicit coverage metadata supports full skinsuits and partial coverage. Existing clothing layers remain independent; necklace, earrings and belt no longer replace each other through one accessory slot. A worn living form stays below the regional fields.

Items now owns carried household belongings, unequipped cursed heels, and a collapsed Forms disclosure. Three carried slots include both worn/carried forms and form-linked cursed objects (Erin’s unique heels count as Erin once). Owned forms stay in inventory until explicitly deposited. The Form Repository has deposit/retrieve controls in its room field and Items disclosure. A fourth acquisition waits outside the carried inventory in repository transport until the player chooses an unequipped form to deposit, including the new acquisition itself. Ownership is never discarded, and the prompt/progress survive reload. Stored forms cannot be equipped remotely; worn/attached forms cannot be deposited to bypass release, removal saves or escape.

Removing/storing/retrieving heels preserves Erin’s physical stage. Transport preserves identity, mastery, relationships, internal progress, remaining resources, currency and the clock. Existing voluntary Kibbles mastery requirements and unmastered resistance/escape remain intact. No new forms or clothing are added. The generic acquisition API supports later form additions; third/fourth mock forms exist only in local QA/tests. Old apartment-closet object storage remains compatible.

The furniture overlay is reduced from 56dvh/440px (phone52dvh) to 44dvh/350px (phone42dvh). It still expands upward, scrolls within its bounds and keeps the composer fixed. Internal Resistance retains its size.

**514 named deterministic cases plus entity assertions PASS; syntax/module paths PASS; 14 actual browser checks PASS.** See EQUIPMENT-AND-FORM-STORAGE-CONTRACT.md and the v1.0.67 release validation. No save reset required. Earlier sections are historical.

## v1.0.66 — published and source verified

[Play v1.0.66](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.66). Gameplay commit `dbfc805049da4fad23a424627e522d1614838207` is on main and rebuild/1.0-foundations. [Pages run 42121793833](https://github.com/Uderiel/Epi-Center/actions/runs/42121793833) succeeded. Public title reports v1.0.66; all 53 checked runtime files/assets match tested source. **490 named deterministic cases plus entity assertions and 16 browser checks PASS.** [Live hashes](releases/v1.0.66-live-verification.json). No save reset required. Future location development begins with path layout before detailed content. Earlier sections are historical.

## v1.0.66 — destination maps and upward interaction layers

World Map destinations now start the shortest known legal route with one tap. Indoor Path shows a simplified spatial mini-map matching the approved layout; tap a room to follow its actual doors, keeping Path open with Back to Play. Stop/Resume, exact game-time costs and intermediate feed entries are visible. Office exits remain A/I; G is reached only through F. Michael’s stable cubicle ID M now connects to sales H. The updated names distinguish north/south, inner and outer hallways.

Accessible Rooms and Internal Resistance are separate collapsible bars immediately above the composer channels. Their bodies overlay the feed upward, retain the current room’s brief description/fixtures and existing furniture/storage/item Back stack, and keep the input fixed. Resistance is gray when unavailable and illuminated when actionable. Clock and historical feed timestamps display Mon–Sun without changing the numeric schedule clock.

Travel uses the existing authority, walking, combat and canonical time pipeline. Focus loss, hidden state, page departure, reload, manual actions, combat, stale save changes and unexpected form movement pause the queue. There is no offline travel or automatic private-building entry. Resume replans from the actual position. Route redraw retains draft/caret and open Path scroll. Newer persisted saves win without stale inventory/resource overwrite. No save reset required.

**490 named deterministic cases plus entity assertions PASS; syntax/module paths PASS; 16 actual browser checks PASS.** See `docs/NAVIGATION-AND-PATH-LAYOUT-CONTRACT.md` and the v1.0.66 release validation. Future location work starts with an approved path/door layout before detailed furniture, fixtures or content. Earlier sections below are historical.

## v1.0.65 — published and source verified

[Play v1.0.65](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.65). Gameplay commit `1b1de4b44b8e2e72cae441dcc3a9b9d500179d53` is on main and rebuild/1.0-foundations. [Pages run 41955476770](https://github.com/Uderiel/Epi-Center/actions/runs/41955476770) succeeded. Public title reports v1.0.65; all 49 checked runtime files/assets match tested source. **464 named deterministic cases plus entity assertions and 12 browser checks PASS.** [Live hashes](releases/v1.0.65-live-verification.json). No save reset required. Earlier sections are historical.

## v1.0.65 — Original Willpower, clear rolls, and Erin's physical needs

Fixed a creation/runtime schema mismatch: creation stored `Focus / Willpower`, while internal mastery and form-decision resistance read only `Willpower` and could silently use +0. Creation now uses the canonical key; old allocations migrate intact, and resistance adapters retain a legacy fallback. Explicit canonical zero remains zero. Equipped-form attributes never replace original Willpower for internal resistance. Creation alignment now includes the allocated points correctly.

Repeated identical failed decisions in the same game minute retain the existing anti-reroll guard, but say **No new roll** rather than replaying numerical dice as if newly rolled. The d20 algorithm, natural rules, tie rule, resistance costs and cadence are unchanged. The supplied feed had 19 distinct contests: raw player mean 7.316 vs form 11.158; this small, selected sample does not establish biased randomness. Exhaustive mapping of all 400 d20 pairs verifies that each face maps equally for both participants; no dice boosting or outcome filtering was added.

At high influence, urgent bladder and hunger now interrupt leisure and use real connected routes, time and household state. Home: toilet/hygiene, recipe preparation from existing stock and eating with need relief. Office: G→F and legal corridors to the women's stalls B, never a wall shortcut. No remote apartment-food consumption or automatic purchases. Mastered/zero-influence forms retain player authority; successful resistance preserves its thirty-minute choice window. Wait processes minute-by-minute with chronological feed timestamps rather than one routine step per hour.

Fixed the nighttime wake check that treated 22:00 as later than morning wake and caused repeated sleep/wake cycles. Needs can still wake Erin. Automatic changes now identify themselves: worn transformation/exposure, recovery, need relief and imposed-activity influence. Capped influence displays 100→100/no increase rather than a fictitious +5; resistance displays actual Resolve costs and capped/durable changes. Day 6 work questions correctly explain the weekend.

**464 named deterministic cases plus entity assertions PASS; syntax/module paths PASS; 12 actual browser checks PASS.** No save reset, resource refill, mastery reset, retroactive dice rewrite or automatic compensation. Existing office/Richard/Kibbles regressions pass. See release validation and ERIN-NEEDS-AND-RESISTANCE-CONTRACT.md.

## v1.0.64 — published and source verified

[Play v1.0.64](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.64). Gameplay commit `2712e751d0401f8164ca2806b3beca1f90139759` is on main and rebuild/1.0-foundations. [Pages run 41950651197](https://github.com/Uderiel/Epi-Center/actions/runs/41950651197) succeeded. Public title reports v1.0.64; all 49 checked runtime files/assets match tested source. **443 named deterministic cases plus entity assertions and 16 browser checks PASS.** [Live hashes](releases/v1.0.64-live-verification.json). No save reset required. Earlier sections are historical.

## v1.0.64 — Richard NPC, autonomous schedule and additional work

Richard is now a persistent civilian Sales and Marketing Manager, available through the room-local NPC channel and the existing office interaction layer. His weekday routine uses actual third-floor doors for check-ins, printer collection, lunch and team rounds. He commutes along the district graph in eight-minute edges, enters/leaves through A, and returns to his recorded Applewood residence offscreen. Live foreground time uses the same schedule pipeline; no offline catch-up or new private-home interior is added. Weekends default home; events and Sin-Thetic Pleasure remain unbuilt.

The first extra assignment is a report summary: explicit offer → accept → begin at Erin’s desk F → 20 game minutes of work → deliver to Richard in person. Leaving F pauses progress; reload preserves it. A completed qualifying task pays exactly **50 gold once**, with a separate receipt and work Journal entry. Richard's dialogue only promises extra pay and never says its amount. Refusals receive adaptive responses, lengthen the request cooldown, and stop requests for the day after three boundaries/refusals, without relationship penalties. No automatic acceptance, regular wages, missed-work fines, grocery purchases or dry-cleaning services.

Richard uses the shared combat engine and standard Mental moves/costs, normal initiative, reactions, natural dice rules and civilian physical defense. His implementation allocation calculates Mental-primary; earlier assistant-proposed values were not final and calculated Arousal-primary. Civilian results preserve resources without Kibbles acquisition, encasement, mastery or reward side effects. Surrender ends the fight; no death, imprisonment, police or confiscation system is invented. The floor-plan contract remains: G only through F; exits only A/I.

**443 named deterministic cases plus entity assertions PASS; syntax/module paths PASS; 16 browser checks PASS.** See release validation and Richard's implementation contract. No save reset is required. Office room/furniture refinements, coworkers, Michael's alternate shoes, regular work attendance/wages and store errands remain future work.

## v1.0.63 — published and source verified

[Play v1.0.63](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.63). Gameplay commit `269f2bacd9ece255cb89ac649fa0901a7e131cb1` is on main and rebuild/1.0-foundations. [Pages run 41948268633](https://github.com/Uderiel/Epi-Center/actions/runs/41948268633) succeeded. All 46 checked runtime files/assets match tested source; public title reports v1.0.63. **403 named deterministic cases plus entity assertions and 19 browser checks PASS.** [Live hashes](releases/v1.0.63-live-verification.json). No save reset is required. Richard NPC remains next. Earlier sections are historical.

## v1.0.63 — Technology Center baseline and floor-plan navigation

Technology Center is #98, north of tile #26 at (1,-6). Applewood #97 remains at (1,-4); Groceries Aplenty #99 is at (2,-4), and Prim and Proper Dry Cleaners #100 at (3,-4). The original map geometry is retained with an extra northern row. The two shops currently provide mapped exteriors only.

The third floor follows owner drawing 4289.jpg and the latest doorway correction: explicit corridors, separate restroom/cubicle sides, G accessible only through F, conference side doors, and no direct connection between the two break rooms. Building exit is available only at A (elevators) or I (stairs). Interior travel cannot bypass these exits through Map or district routes.

One bounded interaction field below Live Feed uses first tap to move, second tap on the current room to view its contents, and Back to remove that layer. Entry, movement, exit and examination each take one game minute; viewing/back are free. Typed actions use the same authority, anatomy, adjacency and clock pipeline. Save/reload retains room, view and examination state without resetting resources or inventory.

**403 named deterministic cases plus entity assertions PASS; syntax/module checks PASS.** Browser checks cover office routes, blocked shortcuts/exits, exact typed timing, reload, mobile layout, shops, and the existing apartment dresser/item stack. Richard's NPC, coworkers, office work/rewards, detailed furniture actions and shop transactions remain pending owner design. Existing Form/Stats, live foreground time, cursed-object exposure and high-influence control remain in place. No save reset is required.

## v1.0.62 — Form status, two-tap rooms and live foreground time

Owner revised the drawer layout: Form has influence/mastery/relationship bars, physical needs, and unmastered routine/current/desired activity details. Form has no portrait or combat-resource table. Stats owns the compact portrait and effective combat resources/attributes. Appearance retains its bottom tab and paired details; its top shortcut and needs are removed. Mastered influence is normalized to0, mastery display100; recorded tier/allocated XP and implemented mastery benefits are shown. Missing tiers remain “Not assigned”; no upgrade costs or new numerical perks are invented. Erin's relationship uses recorded relationship/Dev override, otherwise existing trust; Kibbles uses its recorded relationship or neutral0, without inventing bond penalties.

Room selector: first tap physically moves to a directly connected room while keeping the updated room list visible. Tapping the current room again opens its furniture/contents for free. Living→hall→bedroom→closet needs no Back between moves; the existing single-field furniture/storage/item stack remains.

Live time defaults on for focused foreground Play: **one game minute per10 active real seconds** (one game hour per10 real minutes). It advances the same canonical pipeline for routines, worn exposure and needs. Pauses during combat, outside Play, loss of focus, hidden/background state, or explicit pause. Pause/resume is available in Play and Settings and persists. Suspended/closed time is not caught up. A per-slot lease coordinates focused sessions; latest saved state is refreshed before ticking. Timed redraw preserves draft/caret/focus and open-reference scroll/expansion. No auto-submission or resource reset.

**383 named deterministic cases plus entity assertions PASS**, syntax/module paths PASS; **15 actual browser checks PASS**. Live unmastered Erin walked living→hall→bedroom and began sleep preparation with no submitted action; draft/cursor persisted. Focus-loss, explicit pause, reload and active-combat pause verified. Hidden-state/no-offline guards are deterministic-tested; this cloud browser kept separate tabs marked visible/focused, so a literal tab-background transition remains a native-device acceptance item. See [release validation](releases/v1.0.62-validation.md).

Upcoming owner designs recorded: Erin's workplace/floor, boss and coworkers; an alternative pair of men's dress shoes with a male transformation. Details/attributes/rarity/content remain pending the owner's designs; no placeholder location/NPC/form has been created.

## v1.0.61 — published and source verified

[Play v1.0.61](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.61). Gameplay commit `34ba399f52736e114bd6dbb5453944048e3b307d` is on main and rebuild/1.0-foundations. [Pages run 41910235908](https://github.com/Uderiel/Epi-Center/actions/runs/41910235908) succeeded. All 42 checked deployed files match tested source and public title reports v1.0.61. **372 named deterministic cases plus entity assertions and 12 browser checks PASS.** [Live hashes](releases/v1.0.61-live-verification.json).

Title has one working save interface. At75–100 influence the unmastered form initiates its available decisions without a control roll; the player's explicit objection rolls original Willpower against form Reasoning. Failed resistance retains the form plan; successful resistance interrupts it. Current decisions are shown above the composer; text resistance and persuasion are supported. Mastered forms retain player authority. Native owner-device acceptance remains pending; earlier sections are historical.

## v1.0.61 — form-led decisions at high influence; clean title

At 75–100 influence, an unmastered form owns its available physical decisions. Shared control rules start independent decisions without a form-attacker roll. A player who explicitly resists or chooses a conflicting physical action rolls original Willpower first against form Reasoning; player victory interrupts the routine, failure leaves it active, ties preserve the form's decision, and natural rules remain. This decision save is separate from influence reduction/mastery/escape. Successful overrides retain the existing thirty-minute choice window; identical explicit resistance at the same game time cannot reroll. Mastered forms and zero influence retain player control; below75 contest behavior is preserved.

Erin's authored apartment routines and Kibbles' legal canine activities use this model, their real elapsed durations and existing world/anatomy guards. No invented office routine or new form/world content is implied. High Erin can accept a persuasive request and change her actual plan without requiring player authorization afterward. Physical movement, household actions and cursed-footwear actions route through authority guards; successful resistance rolls appear in the live feed. The Play resistance dock shows the current decision; “I resist this decision” works in the text field. Existing two decisions per30 game minutes plus one unique actual triggering-event opportunity remain.

Title artwork is framed to its city scene, excluding painted save slots/title/footer widgets beneath the live interface. Exactly three real save cards remain at mobile and desktop widths. Unchanged save data no longer triggers focus-time DOM replacement that could swallow a Continue click. Artwork bytes and save identity are preserved.

**372 named deterministic cases plus entity assertions PASS**, syntax/module paths PASS; **12 actual browser checks PASS** on disposable local saves. Sixteen added regressions cover threshold semantics, natural rolls/ties, cadence, routine persistence, persuasion, mastered/zero cases, typed resistance and authority reporting/footwear. Native owner-device acceptance remains pending. See [release validation](releases/v1.0.61-validation.md).

## v1.0.60 — published and source verified

[Play v1.0.60](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.60). Gameplay commit `1711b5a1cf19b2c569dc6866e75d78ff7f057d4a` is on main and rebuild/1.0-foundations. [Pages run 41906753767](https://github.com/Uderiel/Epi-Center/actions/runs/41906753767) succeeded. All 42 checked deployed files match tested source and public title reports v1.0.60. **356 named deterministic cases plus entity assertions and 12 browser checks PASS.** [Live hashes](releases/v1.0.60-live-verification.json).

Top Appearance restored; Form is current-form image and stats only. Appearance order matches the annotated request: portrait → physical needs → paired appearance details. Full Erin stats name Erin; original baseline and live resource values are preserved. Heel controls stay in Equip and removal rolls appear in the live feed. Native owner-device acceptance remains pending; earlier release sections are historical.

## v1.0.60 — restore separate Form and Appearance references

Appearance is restored in the top quick-reference row. Form is a compact current-form portrait, live combat resources, alignment and ten effective attributes. It contains no original-player comparison, appearance fields, physical needs, routine dossier or cursed-heel controls. Full Erin uses her identity and Mental attributes; incomplete Erin exposes no baseline statistics in Form. Stats correctly names the effective body (including full Erin); existing live resource values remain unchanged. Routine reference is on Character. Equip owns heel controls; removal outcomes remain in the live feed.

Appearance drawer and tab share physical needs below the portrait and above appearance details and the aligned original/current fields. Settled Erin regions now use concrete body descriptions rather than transformation-event captions such as “Toes and soles reshaped.” Qualitative descriptions use her existing human traits/frame; no new numeric bust/hip/foot sizes or target age are invented. Legacy 5′4″/114 lb/athletic full-bodied measurements remain. Partial transformation, saved original appearance, grooming overlays and Kibbles priority are preserved.

Validation: **356 named deterministic cases plus entity assertions PASS**, syntax/module paths PASS; **12 actual browser acceptance checks PASS**, including 360px/1100px shortcuts, full and partial Erin, Kibbles equip/release, preserved damaged resources, Equip removal → live-feed roll, and reload. Native owner-device acceptance remains pending. See [release validation](releases/v1.0.60-validation.md).

## v1.0.59 — published and source verified

[Play v1.0.59](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.59). Gameplay commit `d5d8682b11dd3fb0ed18d8cb33b024fe59efa4c0` is on main and rebuild/1.0-foundations. [Pages run 41903185730](https://github.com/Uderiel/Epi-Center/actions/runs/41903185730) succeeded. All 42 checked deployed files match tested source; live title reports v1.0.59. **349 named deterministic cases plus entity assertions, syntax/module paths and 12 browser checks PASS.** [Live verification](releases/v1.0.59-live-verification.json).

One fixed interaction field: accessible rooms → room objects → furniture → compartment → item actions. Back removes one current layer; clothing offers Equip or Carry immediately. Desk-item Back closes the drawer, then returns through desk, living-room objects and accessible rooms. Native owner-device acceptance remains pending; historical sections below do not override this release.

## v1.0.59 — one apartment interaction field

Supersedes the v1.0.58 presentation: only the current layer renders in one fixed field below the live feed. Location opens accessible rooms; selection replaces the screen with room objects, furniture, compartment, then item actions. Back at the top left pops one saved frame and stays pinned during scrolling. Previous menus no longer extend down the page. Clothing offers Equip or Carry immediately; direct equip acquires one item atomically. Selection and Back are free; physical room travel/actions keep their existing costs and guards.

Dresser has six drawers; closet sections lead to individual clothing. Desk opens directly to its options; selecting its drawer opens it, then exposes pens/pencils, sticky notes and paperclips. Back from a drawer item closes the physical drawer while preserving discovery; further Back returns desk, living-room objects, then accessible rooms. Reload preserves selected clothing and navigation history. No save reset required. Existing cursed worn-time and Kibbles behavior remain unchanged.

Validation: **349 named deterministic cases plus entity assertions PASS**, syntax/module paths PASS, and **12 browser acceptance checks PASS** on disposable local fixtures, including 360px/1100px layouts. Native owner-device acceptance remains pending. See [release validation](releases/v1.0.59-validation.md).

## v1.0.58 — published and source verified

[Play v1.0.58](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.58). Gameplay commit `db57c21f8a5a31d9d98ff7d35416f981f48f0b07` is on main and rebuild/1.0-foundations. [Pages run 41836111932](https://github.com/Uderiel/Epi-Center/actions/runs/41836111932) succeeded. All 42 checked deployed files match tested source; live title reports v1.0.58. [Live hashes](releases/v1.0.58-live-verification.json). **345 deterministic cases plus entity assertions and 17 actual browser checks PASS.**

Owner’s exact layer clarification is implemented: Bedroom→Dresser→Drawer→Item pushes four saved overlays; Back removes only the current overlay, revealing the unchanged previous menu and scroll position. Primary apartment UI is beneath the live feed, not hidden behind Path. Household fixture/clothing/kitchen actions and timed cursed exposure are included; see [acceptance checklist](releases/v1.0.58-validation.md). Current Erin worn-time tuning is +5 influence per game hour; removal/storage pause and mastery stops it. No save reset is required. Native owner-device acceptance remains pending; earlier sections are historical checkpoints.

## v1.0.58 — legacy apartment layers and cursed-object worn exposure

Owner directed worn game time to contribute to cursed-object influence and apartment navigation to remain below the live feed with a saved stack of overlapping room/object/storage/item layers. Each selection pushes a layer; Back pops exactly one and restores the prior menu, result and scroll position. The Play apartment panel now provides that flow directly, with free browsing and Back that pops exactly one overlay, current room routes, six dresser drawers, wardrobe/apparel/shoe selection, fixture actions, desk photographs, kitchen stock, cooking and dining. Path is a secondary reference. Physical actions keep canonical costs, anatomy, authority and item identity; selecting an object never performs it.

Repaired the v1.0.57 focus bug: selected object pages hid all household controls; clothing pickup then closed the panel and removed the item from its source list. Controls now belong to the selected object, and carried/worn items remain selectable from their source section. A selected item stays open through pickup/equip and reload. Added visible local toilet, medicine cabinet, freezer, pantry and laundry fixtures backed by the existing household actions. Existing 86 belongings, 27 food definitions and five recipes remain authoritative. Typed household and object-examination intentions use those same actions and gates.

Cursed exposure is a reusable per-object elapsed-wear adapter. **Erin’s initial implementation tuning is +5 influence per 60 worn game minutes**, independent of her 23 physical stages and alternating Wait +2/+3. Owner approved the worn-time mechanism; this numeric rate is implementation tuning, not a separately approved balance constant. Partial minutes persist across reload and pause when removed/stored; mastery and canine overlay stop accrual. Existing fully transformed saves gain on future worn time without a reset or retroactive grant. Timed equipment pressure can grow from zero; the form itself still cannot impose actions at zero. Durable mastery, original resources and identity remain unchanged. No per-click grants or offline/wall-clock timer.

**345 deterministic cases plus entity assertions PASS**, syntax/module paths PASS. Actual disposable 360px/1100px browser checks cover layered apartment/chair/photo, fridge inventory, consuming ingredients and prepared meals, persistent blouse/shoe equip, toilet/shower, full eight-hour sleep, dresser perfume, typed cooking, 0→5 influence after one worn hour, and unchanged influence after removal plus another hour/reload. [Release validation](releases/v1.0.58-validation.md). Native owner-device acceptance remains pending; publication verification follows deployment. Existing unrelated tasks remain open.

## v1.0.57 — navigation published; influence decision remains open

[Play v1.0.57](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.57). Gameplay `be1e8a6df7564baffff8ab814b5ee7e7d84c5a55` is on main and rebuild/1.0-foundations. [Pages run 41745184196](https://github.com/Uderiel/Epi-Center/actions/runs/41745184196) succeeded; all 41 checked deployed files match tested source and live title reports v1.0.57. [Live verification](releases/v1.0.57-live-verification.json). 327 deterministic cases plus entity assertions and eight browser checks PASS. Manual check: enter Unit 3C, use Rooms, browse desk/Back, examine explicitly, move and reload. Native-device acceptance pending. Owner chose to settle Erin’s initial influence-growth rule before implementing it; influence is not fixed by this release.

## v1.0.57 — contextual apartment navigation; influence rule pending

Restored visible interior navigation for Unit 3C. Entry immediately opens the living-room panel, Play names the actual room, and the Path quick control becomes Rooms with actual connected interior routes and the corridor exit. Room/object/desk views have contextual Back controls; browsing does not advance time or examine objects. Examination and physical room travel remain explicit one-minute actions through the existing authority checks. Typed connected room travel uses the same route; no city-route teleport from indoors. Nested desk, drawer, bookcase, table and plant views retain discovery gates and current saves.

327 deterministic cases plus entity assertions, syntax and module paths PASS. Eight new navigation regressions cover six rooms, free views, nested discoveries/back paths, reset on movement, reload/reentry, typed connected travel and UI routing. Actual browser checks at 360px/1100px cover entry, Rooms, free desk view, explicit examinations/drawer stationery, connected room movement, typed Bedroom travel, exact seven-minute lifecycle, and reload. [Validation](releases/v1.0.57-validation.md).

**Erin influence is intentionally unresolved:** the owner selected “Set the rule first” rather than restoring legacy +5 per anatomical event. Current ordinary initial influence remains zero while imposed routines need existing influence, so initial curse buildup has no normal bootstrap path. Existing resistance-failure/forced-activity effects and mastery safeguards remain; this navigation release does not claim an influence fix. Decide initial buildup trigger/rate and its relationship to worn/removed heels, durable resistance and zero-influence authority before implementation. Do not substitute Kibbles’ starting 100 or silently restore per-message pressure. All other prior open tasks persist. Native-device acceptance and publication verification are recorded separately.

## v1.0.56 — published and deployed-source verified

[Play v1.0.56](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.56). Gameplay commit `7195c4242070039a996adaf0039d376bd3f6d14e` is published on main and rebuild/1.0-foundations. [Pages deployment 41742898005](https://github.com/Uderiel/Epi-Center/actions/runs/41742898005) succeeded. All 40 checked deployed entrypoints/modules/styles/portrait match tested source; live title reports v1.0.56. [Live hashes](releases/v1.0.56-live-verification.json), [11 actual browser checks](releases/v1.0.56-browser-checks.json), [319 deterministic cases plus entity assertions](releases/v1.0.56-tests.json). For the owner’s stuck save: set mastered, Unequip once, then verify Form/Appearance and reload; no new loss or save reset is required. Native-device acceptance remains pending. Historical sections below retain earlier checkpoints.

## v1.0.56 — Kibbles release, Play resistance dock and typed autonomy

Fixes the owner-reported stale canine appearance after unequipping and after Dev mastery of a retained defeat. Will-release now clears retained coverage, encasement continuation, routine and body flags together, including partial attachments. Existing previously released saves reconcile on load. Original appearance, attributes, saved identity and both resource pools are preserved; underlying Erin changes remain intact.

Internal resistance is a collapsible Play drawer immediately above the text composer, sharing the encounter layout. Equip contains equipment/identity only; Form provides read-only awareness rather than a second behavior menu. Activities are entered as text (first-person rest, play, scents, internal actions, equip/release, training and adjacent direction/location travel); questions and negations cannot perform them. This is deterministic intent recognition, not unrestricted language understanding. Physical freeform actions and route travel use the same influence contests.

Dev unmastered resets its test control session to 100 influence without healing; permanent earned mastery stays permanent outside this explicit Dev fixture. Local impulses can contest travel without a pre-existing destination. At high influence ordinary boredom no longer suppresses autonomous patrol indefinitely. Real elapsed game turns accumulate legal routine steps; mastered/zero-influence bodies never force them. No background wall-clock timer was introduced.

319 deterministic cases plus entity assertions PASS. Actual browser checks in disposable 360px/1100px game iframes verified release from full defeat, original Appearance and Form after reload, equipment menu removal, resistance dock layout above the composer with visible feed, typed travel losing a real contest (form15 vs player9), a subsequent spontaneous patrol (form21 vs player5), typed internal cooldown/recovery, and mastery/unmastered QA reset. A CSS row-precedence bug and a missing legacy Dev minutes default found during browser QA were corrected and rechecked. Native owner-device acceptance remains pending. See [release validation](releases/v1.0.56-validation.md). Publication verification is recorded separately after deployment. Prior unrelated open tasks remain open.

## v1.0.55 — focused Kibbles Form-chat integration

Ordinary private questions now use actual canine needs/perception/memories and known cues. No action, trust, food or mastery is granted by a question; existing commands and mastered player authority remain intact. 307 deterministic cases plus entity assertions and eight actual 360px/1100px browser checks passed. [Handoff](releases/v1.0.55-validation.md). Publication verification follows deployment. Erin conversation follow-through is the next bounded increment; future world-provider work and owner acceptance remain open.

## v1.0.54 — published and deployed-source verified

[Play v1.0.54](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.54). Gameplay commit `f9ddef11748604322f01f380996b2294c7cd47aa` is on main and rebuild/1.0-foundations. [Pages deployment 41729145057](https://github.com/Uderiel/Epi-Center/actions/runs/41729145057) succeeded. All 39 checked deployed entrypoints, modules, styles and original Erin portrait match tested source; the live title visibly reports v1.0.54. [Verification](releases/v1.0.54-live-verification.json).

298 named deterministic cases plus entity assertions PASS; 29 real desktop/360px browser checks PASS. [Manual acceptance](releases/v1.0.54-validation.md) remains pending, including the owner’s existing-device save. No live save was altered during verification. Current legacy scope and remaining work: [Erin parity contract](ERIN-LIFE-RESTORATION-CONTRACT.md), [active continuation log](OPEN-TASKS-AND-DECISIONS.md). Earlier sections preserve historical checkpoints.

## v1.0.54 — heels controls and Erin legacy life, tested implementation

Equip now distinguishes discovered/carried/worn/stored heels, offers explicit pickup/equip/removal controls and persists the removal saving-throw result. Existing ownership is migrated once without auto-collecting discovered heels. Original 23 stages, hourly Wait+2/+3, persistent changes, saves and Kibbles personalization are preserved.

Restored source-derived Erin routines, contextual request/refusal dialogue, original portrait and 86 physical household items, kitchen/groceries, laundry and grooming. Real activity requires elapsed time and current universal control authority; permanent mastery never overrides the player. Final source weekday/weekend leisure/night scheduling is functional. No invented office/commute or automatic meal/groom schedule.

**298 deterministic cases plus entity assertions PASS; 29 real desktop/360px browser checks PASS.** [Handoff](releases/v1.0.54-validation.md) · [Source/parity/scope](ERIN-LIFE-RESTORATION-CONTRACT.md). Publication and deployed-source verification are recorded above. Owner/native-device acceptance, broad inventory migration, workplace/commute design, extended dialogue calibration, future locations/images and other prior unresolved tasks remain open. Prior release sections below are historical checkpoints, not current completion claims.

## v1.0.53 — publication verified; ready for owner acceptance

[Play v1.0.53](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.53). Final gameplay commit `d482c119ac658a1f0091302945079295b2d08cb5` is on main and rebuild/1.0-foundations. [Pages run 41713854449](https://github.com/Uderiel/Epi-Center/actions/runs/41713854449) succeeded; all 33 checked deployed entrypoints/modules/styles match tested source. The live title screen reports v1.0.53. [Live verification](releases/v1.0.53-live-verification.json).

257 named deterministic cases plus entity assertions PASS. 82 browser assertions are recorded across the release increments: 78 shared feature/regression assertions and 4 focused v1.0.53 permanence assertions on desktop/360px. [Acceptance handoff](releases/v1.0.53-validation.md). Owner/native-device acceptance and tuning of explicit implementation defaults remain pending. The notes below preserve earlier release checkpoints; final gameplay is v1.0.53. The test runner now derives its report filename from the build version, preserving earlier release evidence.

## v1.0.53 — permanent mastery guard, verified release candidate

Includes all v1.0.52 exploration/item/Unit 3C/form-mind implementation below. A second defeat/Continue encasement cannot revoke permanent Kibbles mastery; mastered characters are not offered that unmastered continuation. Fresh v1.0.53 entrypoint/module URLs avoid stale caches. **257 named deterministic cases plus entity assertions pass.** 82 total browser assertions cover the shared implementation: the 78 recorded v1.0.52 checks plus 4 focused desktop/360px v1.0.53 guard checks. The guard also has its own deterministic regression. Owner/native-device acceptance remains pending. Publication and deployed-source verification will be recorded separately.

[Current handoff](releases/v1.0.53-validation.md) · [Implementation/defaults](KIBBLES-IMPLEMENTATION-CONTRACT.md) · [Active tasks](OPEN-TASKS-AND-DECISIONS.md). All previously open world-provider and Erin household/autonomy tasks remain open; no unrelated work is closed by this guard.

## v1.0.52 — publication verified

[Play v1.0.52](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.52). Gameplay commit `42e6eae2b3672dfa519c7ef593a802f0a8a7ee06` is on main and rebuild/1.0-foundations. [Pages run 41712351440](https://github.com/Uderiel/Epi-Center/actions/runs/41712351440) succeeded. The live title visibly reports v1.0.52; 33 deployed entrypoints/modules/styles match tested source after line-ending normalization. [Live verification](releases/v1.0.52-live-verification.json).

256 named deterministic cases plus entity assertions and 78 recorded desktop/360px browser assertions pass. [Manual acceptance / scope](releases/v1.0.52-validation.md). Owner/native-device acceptance remains pending; publication does not approve implementation defaults or close unrelated restoration/world-content tasks.

## v1.0.52 — exploration repair and form minds (2026-11-03)

Implementation and verification complete; publication verification will be recorded separately. Owner/native-device acceptance remains pending. This checkpoint supersedes the older design-only/unimplemented notes below for the systems listed here; historical notes remain for context.

- Fixed Zen Shop and Spa with additive old-ID migration; canonical composer/Path inspection, explicit world-object examination/pickup/equip, delayed Red Heels identification, visible feedback, saved removal/storage, unchanged 23 stages and alternating +2/+3 hourly Wait.
- Applewood now lists Unit 3C immediately in Location/Path with Examine and Attempt entry. The original-body/partial-body refusal remains; all six interior rooms and saved apartment state remain intact.
- Added shared internal contests and Kibbles' save-aware nonverbal behavior: archetype emphasis, needs/routines, control cadence, qualitative relationship/event memories, learned cues and scent-marked routes, sensory assistance and persistent eligibility. Added post-defeat full encasement, regurgitation escape, Common/Uncommon automatic mastery, rarity finals and the world-origin Hangry Fangs/Eve completion hook. Mastered Kibbles never forces actions. Erin uses the same internal engine and retains the independent +100 cooperative route.
- **Verification:** 256 named deterministic cases plus entity assertions, module/entrypoint syntax and module-path checks pass. 78 recorded real browser assertions cover desktop and a 360×800 game iframe, including a freshly created character, migrated saves, actual d20/d50 rolls, internal mastery → release → Eve's exact rewards, and one-/two-day learning. [Release validation](releases/v1.0.52-validation.md), [engine tests](releases/v1.0.52-tests.json), [browser checks](releases/v1.0.52-browser-checks.json).

**Explicit defaults for owner acceptance:** new unmastered Kibbles starts at 100 influence; existing saved pressure is retained. Erin retains an existing saved influence or starts at its legacy zero. Fully encased physical release uses original Fitness with the approved hourly d50 rules; a bored, unrestrained play appeal uses original Influence through the same independent hourly escape opportunity. A closed kennel blocks an unconfirmed safe release. Archetype emphasis follows original-character alignment (deterministic Physical tie fallback). Existing provisional physical-needs rates are unchanged; urgency uses the existing full bladder/fatigue cap or an actual outside request. No new numerical relationship penalties, cooperative mastery thresholds, handler roll bonuses, healing, tier costs or live wall-clock progression were introduced. See [implementation contract](KIBBLES-IMPLEMENTATION-CONTRACT.md).

**Still open:** owner acceptance and tuning of these explicit defaults; real multiplayer/handler equipment providers, roaming pack/storm world populations and severe-boundary repair storylines; exact numerical handler modifiers if later approved; broader Erin household/autonomy restoration and location artwork. Event reducers for those canine contexts are functional/tested, but nonexistent actors/items are not spawned as placeholder gameplay. All unrelated active task IDs below remain open. Applewood remains temporarily placed east of reference #12.

## Documentation review and internal mastery discussion — November 1, 2026

Verified the v1.0.51 status, changelog, handoff, master plan, restoration matrix, active log, Mental profile and stored release evidence against repository head `694d76c`. The recorded 201 deterministic cases/entity assertions and 32 browser checks are existing v1.0.51 results, not tests newly rerun by this documentation review; owner acceptance remains pending. Confirmed the successful Pages run for gameplay `2de3ca3`.

Reconciled stale active entries for Wait pacing, Erin's effective attributes, removed courtyard, reference range and continuation priority. Recorded the owner's slow cooperative Erin route and proposed internal-resistance/zero-influence/final-save route in [INTERNAL-MASTERY-DESIGN-PROPOSAL.md](INTERNAL-MASTERY-DESIGN-PROPOSAL.md). Recommendation: durable earned progress alongside temporary influence, bounded action-based regain and separate cooperative eligibility. Numerical rules/final mastery conditions remain unapproved and unimplemented. The shared game clock supports explicit helpful actions/eligible active time without AI; actual TV distraction and internal mastery remain unfinished.

**Gameplay/version remains v1.0.51.** Next requested work is discussing ENC-01/REST-13/16 and KB-01/02, not automatically porting old control behavior. Maintain the [active log](OPEN-TASKS-AND-DECISIONS.md). Existing Erin evidence is preserved; proposal test cases are design requirements, not passed checks.

**v1.0.51 publication verified:** gameplay `2de3ca30df4d2cb8851fcd0b4d2cfabe322eb8fd` is on main and rebuild/1.0-foundations. [Pages run 41377002291](https://github.com/Uderiel/Epi-Center/actions/runs/41377002291) succeeded. Nine deployed entrypoints/modules match the tested source after line-ending normalization; all three entrypoints report v1.0.51. [Live verification](releases/v1.0.51-live-verification.json). **201 deterministic cases plus entity assertions and 32 isolated browser checks PASS; owner/native-device acceptance pending.**

## v1.0.51 — owner-directed Wait pacing and Erin Mental attributes

Owner decisions on 2026-11-01 supersede REST-14's open question: preserve the dedicated legacy Wait acceleration and establish Erin toward a Mental archetype. Wait one hour now alternates +2/+3 changes, replacing that hour's ordinary exposure rather than double-counting it. Ordinary travel/conversation exposure remains +1/60 min. Contact, 23-stage cap, saved residual minutes/count and dormant/canine exclusions persist.

At 23/23, Erin's effective attributes become Endurance 2, Fitness 2, Intuition 3, Reflexes 2, Willpower 4, Reasoning 6, Stability 4, Presence 2, Insight 4, Influence 1 (existing Common reference budget 30; Mental alignment score 16 versus 7.5 Physical / 8.5 Arousal). Original saved attributes remain intact; current resource balances/maxima remain player-owned, with no invented Erin pool or refill. Character/Stats/encounter setup/removal use the effective attributes, while Kibbles retains its own profile. See [ERIN-MENTAL-PROFILE.md](ERIN-MENTAL-PROFILE.md) for the exact rationale and ownership boundary.

Implementation complete: 201/201 named deterministic cases plus entity assertions, module/entrypoint syntax checks and 32/32 isolated browser checks PASS. Publication verified in the newest note above. Owner acceptance remains pending. v1.0.50's audited heels/apartment/dialogue content is retained. REST-14 is implemented, not owner-accepted; REST-13 attribute direction is implemented, while resource-pool/mastery/control decisions remain unfinished. REST-15..17 and all prior ENC/KB/XP/REP/SHOP deferred work persist. Continue the source-backed apartment activity/belongings and broader dialogue adapters in separate manageable slices; do not claim full legacy parity.

[Play v1.0.51](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.51) · [Verification](releases/v1.0.51-validation.md) · [Active log](OPEN-TASKS-AND-DECISIONS.md).

**Publication verified:** gameplay commit `758dbc9cec8c1648681d87fae5c41a7397e6a1c2` is on main and rebuild/1.0-foundations. [Pages run 41375079927](https://github.com/Uderiel/Epi-Center/actions/runs/41375079927) succeeded. Nine deployed entrypoints/modules match the tested source after line-ending normalization; title and Hub report v1.0.50. See [live hashes](releases/v1.0.50-live-verification.json). Owner acceptance remains pending.

## v1.0.50 — audited legacy restoration increment (2026-11-01)

Implemented, verified and published. Owner acceptance remains pending. Current work is the compatible legacy-content restoration gate, preserving the ten-attribute/combat/form/clock/map redesign. Latest explicit entry-flow owner acceptance remains v1.0.34; later individual accepted behaviors and all prior deferred work remain authoritative. Publication never implies blanket acceptance.

Inspect Central Hub NW to discover and collect Erin’s unique cursed heels (owner's new location decision; Old Transit Courtyard must not exist). Restore the final 23 authored physical stages, timed exposure, current-body descriptions, Reflexes DC12 removal through current resolution, and persistent closet storage. Original appearance/attributes/resources remain owned by the player; no mental takeover, automatic healing or mastery is added.

Temporary Applewood entrance #97 is immediately east of unchanged #12 at (1,-4); placement is centralized. Unit 3C retains stable erinhome/six room/object IDs and transformed-form access restrictions. Existing drawers show authored examination/nested desk objects and four novel passages. Private Erin conversation remembers context and grants the authored capped home-topic trust benefit; Eve has four authored local lore replies. Kibbles remains a separate authored entity and retains player intent.

Actual verification: **196/196 named deterministic cases plus entity assertions**, Hub/combat module and entrypoint compilation, and **28/28 isolated Chromium browser checks** at 1100x800/360x640. Original-save enrichment, timed boundaries, removal outcomes/storage, room navigation/discovery/access/return, reading/dialogue/trust, reload/slot protection and quest regression pass. Native-device and owner acceptance UNTESTED. Full legacy parity, Erin autonomous actions/mastery/resistance/form attribute registration, wardrobe/laundry/grooming/meal adapters and additional quests remain unfinished. Historical tests below are historical, not new runs.

[Playable entry](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.50) · [Audit/matrix](LEGACY-0884-RESTORATION-MATRIX.md) · [Verification and manual checks](releases/v1.0.50-validation.md) · [Active work log](OPEN-TASKS-AND-DECISIONS.md).

Continuation: read the newest checkpoint and active log before historical lower sections. Local branch restoration/legacy-0884 in .restoration-worktree is based on 9b9f7c0; preserve parent development/v0.8.68 and its three untracked Phase1 notes. Confirm the final published SHA/Pages evidence, then address REST-12 through REST-17 in dependency order, keeping owner acceptance distinct. Do not place Old Transit Courtyard or grant invented Erin attributes/mastery/control. All ENC/KB/XP/REP/SHOP/coupon tasks persist.

## v1.0.49 — Hangry Fangs, exploration fog and maintained unfinished-work log

Eve offers Hangry Fangs immediately when awarding First Steps; accept through the visible quest control or subsequent Eve conversation. Risky briefing, NE Alley Crate (owner #73), two-stage crate inspection, text/button encounter triggers, independent discovery and once-only reporting are integrated with the existing Kibbles engine. Independent discovery initially records only title and report contact; completion fills Eve's metadata. Combat and snack mastery count. Reporting is blocked during combat, retained encasement or canine appearance; release mastered Kibbles first. Existing mastered Kibbles saves migrate to a reportable result without respawn or automatic rewards; later Dev grants do not fabricate world quest progress.

Pet Boutique sells dog snacks for **5 gold**, available after inspecting the location. A snack at the examined crate grants mastery peacefully and consumes one; the existing encounter snack remains a Minor. Rewards upon reporting once: **300 gold, 75 Tier Mastery XP, one 50%-off-one-item Neko Cafe coupon**. Inventory XP opens an owned-form selector and transfers the chosen amount into that form's persistent XP balance; no undefined tier upgrades. New characters start with **100 gold**; existing balances are preserved.

Map now retains explored areas and neighboring names while hiding unknown territory under fog; location details require examination. Player labels omit numeric segment suffixes; Dev → Show location reference numbers defaults off and displays the actual owner sheet reference when enabled. NE Alley Crate preserves internal ID NE Alley (4). Path remains the centered local compass with diagonal travel/alley walls. Hub inspection no longer reveals hidden cylinder/receptacle status; visible covers/arrows remain. Cylinder-return behavior awaits design.

**171/171 deterministic cases** plus entity assertions, all Hub/combat module syntax and three entrypoint inline-script compilation PASS. Focused browser QA PASS: immediate First Steps offer/acceptance on desktop and 360px; purchased-snack route through actual paths; crate search/examination; independent discovery; return/report; reward/XP persistence; in-combat snack and real combat finishing action; canine report lock/release; repeated-report protection; fog/detail gating; owner-reference toggle; hidden-cylinder exclusion; new-slot100gold. The purchase route ended at gold395 (100−5+300),75XP,one coupon; assigning25XP left50inventory/25onKibbles after reload. A separate combat-snack route reported once at gold400. Browser tests use isolated local Slot1 and new draft Slot3. Native owner acceptance remains pending. Initial missing-script and quest-panel layout errors were corrected and affected checks rerun; evidence records them honestly.

**Read and maintain [OPEN-TASKS-AND-DECISIONS.md](OPEN-TASKS-AND-DECISIONS.md) with every build.** It records current decisions, stable unfinished-task IDs, dependencies, completion evidence and acceptance gates. **Deferred:** general encased-player resistance/mastery supplement and post-defeat Kibbles mastery; Kibbles routines/influence/relationship/communication; rarity/tier costs; Repository host/storage; coupon redemption; roaming dog pack; district content/art and cylinder system. Mastered Kibbles retains player intent. Route/quest implementation is verified; owner acceptance and the deferred third mastery path are not claimed complete.

Manual acceptance:
1. Report First Steps to Eve at the Spire; verify her immediate risky quest offer and accept it.
2. Inspect Pet Boutique, buy a5gold snack, find/examine NE Alley Crate and test feeding or calling/approaching for combat.
3. Return to Eve after mastery (release canine appearance), report once; check300gold/75XP/coupon, allocate XP and reload.
4. Compare map fog, examination details and Dev reference toggle; inspect Hub parks for no hidden-cylinder disclosures.

[Play v1.0.49](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.49). Quest contract: docs/HANGRY-FANGS-QUEST.md. Evidence: docs/releases/v1.0.49-tests.json and docs/releases/v1.0.49-validation.md.

## v1.0.48 — full district Map and adjacent diagonal travel

Implemented the owner's 4248.jpg layout as 96 locations on an 11×11 grid: the nine Hub areas, four main street arms, Outerloop Road, twelve named buildings and four six-section alleys. Map shows every mapped location regardless of distance, with Fit whole map / 2× / 3× controls and selectable location details. Reference-sheet numbers are internal only; street/alley segment names retain their authored segment suffixes. Path shows all legal adjacent moves including diagonals. Blank cells remain impassable; alleys connect to their own passages and street exits, with no direct alley-to-building travel in either direction.

Cherished Touch is now north of Central Hub NE per this sheet; First Steps instructions follow Spire → NE park → north to Cherished Touch and return. Existing store IDs, saves, Charity and once-only quest rewards are preserved. New buildings have mapped travel access and explicit pending-content descriptions; no shop inventories, quests or new NPC schedules were invented. Existing Hub day/night art and eight-minute travel remain. NPC recipients outside Hub/Charity locations no longer offer an absent Eve.

Validation: **151/151 deterministic cases** plus entity assertions PASS, Hub module and three entrypoint inline-script compilation PASS. Browser QA passed for whole-map visibility, distant selection without teleport/time cost, 2×/3× zoom, N-park diagonal routes, actual alley progression and blocked building entry, new-location reload, absent NPC filtering, and Map/Path combat travel locks. Whole-map fit has 96 nodes and no horizontal page overflow at 360px and 1100px; fit map widths 299px and 782px. First Steps accepted/reported/repeated-report: gold 37→137, EXP 8→58, one completed Journal entry; resources stay 63/41/52. No observed site-origin errors; extension metadata errors excluded. Disposable local Slot 1 used.

Manual acceptance: open the bottom Map tab and compare all areas to the sheet; use zoom/select a distant location; from Central Hub N test a diagonal move; enter an alley and confirm neighboring shops cannot be entered directly; reload your position. Owner acceptance remains pending.

[Play v1.0.48](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.48). Source/custody: docs/CENTRAL-DISTRICT-MAP-DESIGN.md; evidence: docs/releases/v1.0.48-validation.md and docs/releases/images/v1.0.48-map.jpg. This is the mapped district/travel foundation. **Kibbles' canonical encounter placement, full authored quest route, Eve's Kibbles quest assignment/details/tasks and later influence behavior remain unconfirmed/pending; neither reminder milestone is satisfied.** Mastered Kibbles cannot override player intentions.

## v1.0.47 — full map names, shared world clock and Hub day/night artwork

Map tiles now show the same full names as Path (for example **Central Hub NW** and **Central Hub Spire**). Removed the owner-reference numbers from player-visible tiles; internal reference numbering and Path geography remain unchanged.

Implemented the supplied daytime/nighttime collages as eighteen individually extracted location images. Both use NW/N/NE; W/Spire/E; SW/S/SE. Every exported image is 1100×733, with collage gutters removed and aspect-preserving crops rather than stretching. The West café sign and East Burke's Sweets sign stay with their correct locations. Play and fullscreen artwork select from the same location/clock resolver.

Restored the temporary action-driven clock from the audited v0.8.84 source: new saves start Day 1 at 09:00; successful route steps cost 8 min; inspection/ordinary short Location text actions 1 min; conversations 2 min; route survey 5 min; Wait one hour 60 min. Tab/drawer/map/artwork navigation and reload are free. Dev Advance time uses the same clock and existing needs rates, with no resource refills. The header and new feed messages show game-time measurements. Legacy simulation time migrates once, without repeating prior needs growth. **Day artwork is active from 07:00 through 18:59; night artwork from 19:00 through 06:59.** No wall-clock timer or offline catch-up. Combat retains its existing engine without invented round duration; waiting and wider survey/inspection are gated while an encounter is active. Details/source anchors: `docs/TEMPORARY-WORLD-TIME.md`.

Validation: **145/145 deterministic cases** (131 prior cases + 14 clock/art cases), entity assertions, all combat/Hub modules and HTML script compilation, eighteen asset dimension checks and whitespace checks PASS. Focused browser QA PASS: all nine day and all nine night location panels load at 1100×733; full Map names/no reference-number spans; exact 18:59→19:00 and 06:59→07:00 transitions via one inspection; two-minute dialogue; five-minute survey; 60-minute wait and developer advance; Day 2 rollover at midnight; reload persistence; legacy 120 simulated minutes become 11:00 with original needs retained; navigation/fullscreen does not spend minutes; correct nighttime fullscreen source; combat wait blocked without time gain. Nine travel steps measured exactly 72 minutes; resources remained 63/41/52 during time-only checks. The 360px phone grid has no horizontal overflow and artwork renders proportionally at 310×206.56. One rapid scroll/click test opened artwork instead of Path; after observing/closing the overlay, a settled-state rerun opened Path correctly. No site-origin errors observed; extension metadata errors excluded. QA uses isolated local Slot 1.

Manual acceptance:
1. Map: verify full Central Hub names and no reference numbers; Path names/directions stay consistent.
2. Travel the nine Hub areas and compare each daytime/nighttime image to the corresponding collage position.
3. Use Wait one hour or Dev → Advance time to cross 07:00/19:00, check the automatic artwork change, and reload. Inspect/chat/travel to verify 1/2/8-minute progression and feed timestamps.

[Play v1.0.47](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.47). Evidence: `docs/releases/v1.0.47-tests.json`, `docs/releases/v1.0.47-art-assets.json`, and `docs/releases/images/v1.0.47-night.jpg` / `v1.0.47-map.jpg`. Saves, forms, relationships, quest rewards and accepted combat behavior are preserved. Full Kibbles route/quest/influence milestones remain pending.

## v1.0.46 — nine-area Central Hub map and connected parks

Replaced the placeholder Map tab with the supplied numbered 3×3 Hub layout: NW/N/NE, W/Spire/E, SW/S/SE. Players start at **Central Hub Spire**. Eight outward paths and a neighboring-park ring use one shared geography module for Map, Path, location details and travel validation. Map highlights the current tile and directly reachable destinations; distant tiles cannot teleport the player. Travel returns to Play and logs direction/location in the feed.

Added the eight peaceful grassy park locations, four benches at corners/six on cardinals, landscaping, night lamps and Eve hologram descriptions. Inspect surroundings from Location/Path or the Location text channel to find the inward-pointing circular covers; NE correctly points SW. A single saved squirrel moves among the peripheral parks and becomes locally known when found by inspection. Cylinder activation/return mechanics and Easter Egg/Elizabeth quest interactions remain pending.

Cherished Touch remains northeast beyond the NE park: **Spire → Central Hub NE → Cherished Touch**, with the reverse route returning through NE. Survey preserves existing store discovery behavior, and legacy saves already inside the store gain a valid return route even if the old discovery flag is missing. Existing `Central Hub`/`hub` starting locations migrate in place to Spire; save keys, character data, Kibbles identity/resources and other progress remain intact. First Steps instructions follow the expanded route; report to Eve at the Spire still awards 100 gold/50 EXP exactly once and retains Journal completion. Existing Spire artwork is retained; parks do not reuse it as misleading location art. New Hub artwork remains a later task under the 1100×733 standard.

Validation: **131/131 deterministic cases** (120 prior combat/form/text cases + 11 Hub geography/migration cases), entity assertions, JavaScript/entrypoint compilation and whitespace checks PASS. Focused browser checks passed: legacy Hub/store migration; all nine positions; full outer-ring walk; Map/Path travel returning to feed; NE cover inspection; store/Charity/out-and-back; First Steps acceptance/report/repeated report/Journal; reload position and visited parks; all Map travel disabled during combat. The quest audit confirmed gold 37→137, EXP 8→58, one Journal entry after repeated report, unchanged 63 Health/41 Stamina/52 Resolve and preserved Rex/male identity. Grid has no horizontal overflow at 360px (291px grid) and 1100px (778px grid) embedded layouts. Browser extension metadata errors excluded; no observed site-origin errors. QA uses disposable local Slot 1, not production saves.

Manual acceptance:
1. Continue an existing character: old Central Hub becomes Central Hub Spire; open Map and verify the numbered compass layout.
2. Tap a park, inspect Location/Path, then use the ring to an adjacent park and return to Spire; check the feed and reload.
3. Survey, travel NE to Central Hub NE, then NE to Cherished Touch; return SW twice. Existing First Steps can still be reported to Eve once at the Spire.
4. Inspect the NE park for its SW-pointing cover; test Map on phone and confirm encounter travel stays blocked.

[Play v1.0.46](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.46). Evidence: `docs/releases/v1.0.46-tests.json`, `docs/releases/images/v1.0.46-map.jpg`. Owner source and remaining work: `docs/CENTRAL-HUB-EXPANSION-DESIGN.md`. **The full route to Kibbles is not complete; Eve's Kibbles quest setup and the later influence/relationship/communication design remain gated.** Existing milestone reminders must not fire from this immediate-Hub expansion alone.

## Central Hub expansion intake — October 31, 2026

Owner's nine-area Hub design and original handwritten reference are preserved in [CENTRAL-HUB-EXPANSION-DESIGN.md](CENTRAL-HUB-EXPANSION-DESIGN.md). Eight park areas surround the central Spire; the sheet specifies benches, landscaping, lamps, hidden directional cylinder slots, a roaming squirrel, NPC/quest notes and a conditional Easter Egg quest. The Hub replacement image is pending and must follow the 1100×733 artwork standard. Exact travel edges and the onward Kibbles route remain to be designed.

Required sequence: **build locations and complete the path to Kibbles → return to Eve's Kibbles quest giver/details/tasks → design Kibbles influence, relationship gains/damage and communication**. Two daily milestone condition watches are enabled and should notify only when their respective prerequisites are complete. The existing starter quest does not satisfy the Kibbles quest milestone. Mastered Kibbles retains player intent.

Documentation-only intake; existing v1.0.45 gameplay remains unchanged. See the design document's milestone checklist and unresolved implementation details. No new gameplay build or test claim.

## v1.0.45 — full-frame landscape Kibbles photographs

Recomposed both realistic German Shepherd photographs into landscape scenes and exported each at **1100 × 733 pixels**, exactly matching the decoded Central Hub image. Male remains seated with left head tilt, upright ears and alert eyes; female remains seated with right head tilt, floppy ears and tongue out. The garden fills the entire canvas. Active game references now use versioned `kibbles-male-photo-v2.jpg` and `kibbles-female-photo-v2.jpg` so cached portrait files are replaced automatically for existing saved genders. Historical assets remain for custody.

Removed portrait `max-height` / `contain` constraints. Saved portraits and both gender previews now use the Central Hub aspect ratio, natural proportional height and `object-fit:cover`, so there are no black side bars or stretched dogs. Matching HTML dimensions reserve the correct layout space. Equip, Appearance, Character and the Form drawer share the profile resolver. Permanent identities, height/weight, player resources and save keys are preserved.

**Future artwork standard:** every new game image must be 1100 × 733, scene content to all four edges, using the same responsive landscape display. See [ARTWORK-STANDARD.md](ARTWORK-STANDARD.md) for generation, export and display requirements.

Validation: **120/120 deterministic cases** plus entity assertions PASS; all combat modules and HTML scripts compile; whitespace checks PASS. Asset checks confirm both files exactly match Central Hub dimensions and all active references/frame rules. Focused browser QA PASS: both preview photos load at 1100×733; saved male/female profiles load new paths; desktop male frame fills 778×518.42; 360px embedded phone layout female fills 291×193.91; Character and Form drawer use the same landscape image without pillarboxing (drawer 278.19×185.36). Screenshot review confirms intact ears/paws and edge-to-edge backgrounds. Isolated preview QA slots only; original player identity remains preserved. Native phone/device acceptance remains owner testing.

Manual acceptance: (1) Equip → preview both genders; (2) inspect saved Kibbles in Appearance, Character and Play → Form; (3) reload and confirm the complete image fills its frame without black side bars.

[Play v1.0.45](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.45). Evidence: `docs/releases/v1.0.45-art-assets.json`, `docs/releases/v1.0.45-tests.json`, and `docs/releases/images/v1.0.45-previews.jpg`. Deployment verification follows in this release record.

## v1.0.44 — realistic Kibbles previews and gender-based dimensions

Equip now shows both previously presented photorealistic German Shepherd portraits before one-time identity saving. Clicking a photo selects its gender; the select control also updates the highlighted photo and live preview summary. Preview is temporary until Save. Once saved, the shared Kibbles profile supplies the matching photo automatically in Equip, Appearance, Character and the Form drawer. Existing saved male/female identities adopt the new photo and measurements on load without asking players to rename their form.

Representative adult dimensions are **male: 25 inches at the shoulder, 77.5 lbs; female: 23 inches at the shoulder, 60 lbs**. These are range midpoints, not measured population means: published ranges are male 24–26 inches / 65–90 lbs and female 22–24 inches / 50–70 lbs ([Purina breed reference](https://www.purina.com/dogs/dog-breeds/german-shepherd-dog); AKC height standard agrees). Shared profiles also update body-inspection replies and form-information fields. Original human appearance, resource pools, attributes, combat rules, permanent identity and save keys are preserved.

Validation: **120/120 deterministic cases** (34 adapter, 38 AI, 21 form/help, 27 presentation/text), entity assertions, all combat modules/HTML entrypoint script compilation and whitespace checks PASS. Focused browser QA passed with disposable preview Slots 1 and 3: both photo choices visible/loaded; card and select synchronization; male/female saves and photographs; numeric current-body fields; saved identity/reload; Character and Form portrait propagation; release restores human dimensions and hides active canine portrait; re-equip restores saved female photo. Preview screenshot width 485px. No observed site-origin errors (extension metadata errors excluded). Prior browser counts are historical, not claimed as rerun.

Manual acceptance after publication:
1. Equip → mastered Kibbles with no saved identity: preview both photos by tapping them or changing gender; save the chosen name/gender once.
2. Equip and inspect Appearance, Character and Play → Form; confirm the matching realistic photo and height/weight.
3. Reload, release and re-equip; confirm identity/photo persist and original human appearance returns on release. Already-saved identities update automatically.

[Play v1.0.44](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.44). Art custody: docs/releases/v1.0.44-art-assets.json. Release checks: docs/releases/v1.0.44-tests.json. Screenshot: docs/releases/images/v1.0.44-female.jpg. Publication verification is appended to the release validation record after deployment.

## v1.0.43 — paired appearance, permanent Kibbles identity and restored text cases

Owner acceptance from v1.0.42: equip/profile/techniques, underlying restoration, unmastered release gate, treat consumption and seek-help test passed. Appearance presentation and Dev feedback required correction. Those passed mechanics are retained; this candidate addresses the reported display/text issues and the newly requested one-time identity setup.

Appearance now uses one ordered row per field, with **Original Appearance:** in muted gray and **Current Appearance:** in white, following the paired-region pattern in legacy v0.8.84 `detailedBody67` (around lines 682 and 3216–3222). Original/current values share a consistent grid column and wrap within it. There are no separate duplicated original/current field lists. A compact Appearance navigation tab exposes the paired display; Character retains attributes/current identity and links to Appearance. The Form drawer uses the same paired renderer. Every equipped canine field is projected explicitly, including gender, genital anatomy, scent, height, weight and build. Human grooming, incense scent, 5-foot-4 height, 127-pound weight and curvy build stay only in the archived original row, never as current dog traits. Numerical canine height/weight remain explicitly unauthored, consistent with legacy; no guessed measurements or resource changes.

Equip offers mastered Kibbles a one-time name (1–24 characters) and male/female choice. Saving is permanent for that physical item; reload, re-equip, mastery toggles and subsequent award enrichment retain it. Existing saves are not silently finalized. Current appearance is labelled `Kibbles (chosen name)`; selected gender drives body descriptions, equip narration and a matching bundled portrait. The original player identity/resources are untouched. This permanent-identity contract should also be used as future forms are migrated; Kibbles remains the implemented wearable. Matching portraits were generated through the built-in image tool; exact prompts and repository asset paths are in the release art manifest.

Restored limited canine input cases from the actual cumulative v0.8.84 source: `examineBody70`, `resolveWorld71/72`, `movementIntent75` and the canine branch of `resolveCheckAction78`. Body/region inspection, gait and explicit negation, one-paw balance, absent objects versus real inventory, round knobs versus push/lever doors, writing, public barking/gestures, private intent and the bounded unscripted fallback now share a pure resolver. Explicit unmastered taken-state writing/dream flavor exists without inventing an influence threshold or schedule; mastered forms retain player intent. No obsolete zipper rescue, old attributes/checks, timers, chat XP, forced per-message transformation or free recovery was restored. Combat movement still requires a real Main action.

Each Kibbles Dev control now reports its actual result near the buttons and in the live feed, including current treat quantity and help simulation enabled/disabled status. Mastery controls identify the affected named form. Feedback persists in the slot; rejected operations also give a visible reason.

Validation: **119/119 deterministic cases** (34 adapter + 38 AI + 21 form/help + 26 presentation/text), entity assertions, compilation of all combat modules and HTML entrypoints, and whitespace checks PASS. **39 focused browser checks PASS** across phone 390×780, small phone 360×640 and desktop 1100×780: unique paired rows, column alignment/colors, stale-human exclusion, both portraits, one-time setup and permanence, gender-correct narration, old-save enrichment, original restoration, legacy inputs, Dev feedback, fixed composer and combat/Main locks. Testing caught and fixed hard-coded female equip narration before publication. No observed site-origin errors; browser-extension metadata errors excluded. Local browser fixtures use isolated QA Slot 2. Existing three production save keys/schema and accepted combat outcomes remain unchanged.

Manual acceptance: inspect Appearance while equipped; save the one-time name/gender in Equip and reload; try the restored text cases; click each new Dev tool and inspect its immediate result. Previously passed resource restoration, release gating, treats and seek-help behavior remain regression-covered. See [validation](releases/v1.0.43-validation.md), [browser checks](releases/v1.0.43-browser-checks.json) and [art prompts/assets](releases/v1.0.43-art-assets.json). Portrait/appearance screenshot: releases/images/v1.0.43-appearance.jpg. Publication/live verification is recorded after deployment.

Next world work remains **Kibbles location, quest trigger, quest connection and repeat-trigger rules**; actual helper intervention and unmastered internal escape/routine design are still separate pending work.

[Play v1.0.43](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.43).

## v1.0.42 — Kibbles wearable, treat mastery and help-seeking test

Restored the v0.8.84 German Shepherd Skinsuit as one persistent Kibbles item in Equip, including the legacy ownership/worn fields and authored body descriptions. Mastered equip selects a complete appearance/attribute/resource/technique overlay; will-release restores the untouched original profile. Remaining form pools persist across release/re-equip/reload, including zero Health/Resolve from approved combat victories; no automatic healing. A regression test caught stale partial-body descriptions after mastery release; resolved encounter anatomy now stops overriding the restored original body and speech. Old v1.0.41 victory records are enriched in place, without duplicate items. Character shows current and original appearance separately; Form/Stats use the active profile. Public canine voice cannot trigger NPC quest dialogue; private thoughts retain intent. Four-paw movement and lack of precision grip are reflected in temporary text responses. No zipper or seam.

Dev now sets Kibbles mastered/unmastered without refilling pools or inventing influence progression, and adds test dog treats. Inventory feeding an available unmastered Kibbles consumes one treat and grants base mastery with placeholder acceptance narration. During combat use the encounter Inventory tab: one Minor, one treat, immediate mastered completion using Kibbles' remaining resources. Canine paws cannot manipulate the treats. Already mastered feeding does not consume another item. Cherished Touch purchasing remains unavailable. Habits, routines, preferences and internal unmastered escape routes remain unbuilt.

The opt-in Dev help-seeking simulation uses three adjacent test tiles, not a world location. Move is Main and preserves unused Minor; Call for help is a test Minor. Actual restraint/leg/speech eligibility applies, attachment persists, and enemy turns continue. Calling for help can provoke a paid, rolled head Grapple without free coverage. Reaching the simulated bystander offers assistance; it does not invent an unauthored rescue/peeling power or award mastery. World Path remains locked during combat. Approved Health/Resolve mastery, player defeat, submission and escape outcomes remain distinct. Helper ability, reduction amount and sealed-form escape rules need owner definition before real rescue is built.

Validation: **93/93 deterministic cases** (34 adapter + 38 AI + 21 wearable/help), entity-rule assertions, all combat JavaScript and HTML entrypoint compilation, and whitespace checks PASS. **36 local automated browser assertions PASS** across 390×780, 360×640 and 1100×780: overlay/restoration, old-save enrichment, depleted pools, moveset replacement, canine speech/private thought, mastered/unmastered controls, both treat routes and single consumption, help movement/AI/arrival/reload, navigation lock and pinned composer/feed. Two harness expectations were corrected for resource clamping and action-budget precedence; one stale-screen assertion was rerun after explicit navigation. Live verification also caught canine help-arrival narration claiming human speech; corrected to visible gestures and covered by unit/browser regression tests before final handoff. No observed site-origin errors; browser-extension metadata errors excluded. Local QA uses an isolated Slot 2 fixture, never the owner's production slots. Save keys/schema unchanged.

Manual acceptance pending: use Dev to grant mastered Kibbles, Equip/unequip and compare current/original appearance and damaged pools; test Bite/Wrap menus, reload, unmastered release gate, inventory/encounter treats, and help-seeking with usable versus blocked legs/head. See [release validation](releases/v1.0.42-validation.md) for scope, evidence and publication verification. **Next world work: location, quest trigger, quest connection, repeat-trigger rules.**

[Play v1.0.42](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.42).

## v1.0.41 — approved Kibbles enemy abilities and AI candidate
Implemented the owner's enemy-combat decisions in a separate Kibbles policy module: Bite 8 STA / 12 Health, Pouncing Bite 12 STA / 20 Health, hidden two/three opening attempts capped at two by a player Grapple attempt, no pounce while attached, and re-entry after complete detachment. Grapple earns head/neck/hand contact without free transformation; connected Skin Wrap continues on retained attachment after restraint ends. Bite is disabled at any head coverage. Legal Bite/Grapple or Bite/Wrap choices use the approved mix; head-occupied wrapping has priority. Prior unearned right-hand contact at encounter start is removed.

Wriggle Free uses the approved first-failure recovery / threshold Bite fallback, then hidden one/two retry cycles; occupied-head attached wrapping takes priority. Analyze is once only, senses passive. Stamina reserve floor 32 / recover until at least 60; two-successful-Wrap finishing opportunity may dip below the floor but never bypass actual costs. Main budget is protected before optional reactions. Enemy Quick Sidestep costs 8 STA for +3 physical defense on one attack; Counterbite costs 10 STA, rolls Fitness for 12 Health retaliation after a hit or miss when capable/head-free. Attached autonomous movement reactions are blocked. One Reaction per round; recovery forfeits it. All combat rolls/costs/outcomes reach the feed; hidden AI decision draws persist with the encounter RNG. Confuse/Distract correctly apply to the next qualifying enemy attack, including Counterbite and Wrap.

Validation: 34 adapter cases + 38 AI cases = 72/72, entity assertions, all combat module/entrypoint compilation and whitespace checks PASS. 29 focused browser assertions PASS: opener/Minor variety, reactions with real rolls/defense DC, phase/reload locks, head/hands restrictions, successful tethered unrestrained wrapping, reserve recovery, escape fallback, old-active-save migration, pinned composer, phone/desktop layout and character navigation. Harness expectations were corrected for seeded misses and checking the settled post-reload identity; previous attack-specific tests were adapted to isolate their intended next attack now that reactions exist. No local site-origin errors observed; extension metadata errors excluded. Save keys/schema and character pools remain; old active encounters do not replay a fresh pounce opening.

Scope is enemy abilities/AI for checklist step 1, owner acceptance pending. Not a claim that all Kibbles systems are finished: physical peeling UI, post-defeat/internal mastery paths, Equip/current-appearance restoration, playable-form moves, habits/routines/preferences and quest/location remain later work. Existing victory/loss fixtures and provisional non-Kibbles balance values are retained. Detailed decisions: [KIBBLES-COMBAT-AI-DECISIONS.md](KIBBLES-COMBAT-AI-DECISIONS.md). Screenshot: releases/images/v1.0.41-phone.jpg. Production verification is recorded in the release validation file after publication.

Manual acceptance: start a fresh encounter from Dev for the opening phase; observe Pouncing Bite, then Bite/Grapple/Wrap variety and once-only Analyze; test player Grapple/Wriggle behavior; verify Counterbite and pre-attachment Sidestep, no movement dodge while attached and no Bite at any head coverage; inspect 32/60 recovery and reload turn locks. Existing active saves skip the fresh opening by design.

[Play v1.0.41](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.41).

## Kibbles AI approvals — Pouncing Bite, escape cycles and Stamina reserve
Owner approved Pouncing Bite 12 STA / 20 Health only; hidden random two-or-three opening attempts, reduced to two on a player Grapple attempt; Pounce available again once all attachment is removed and movement is physically legal. Wriggle Free Minor: first failure -> recovery Main; second failure -> legal Bite Main same turn; subsequent retry-cycle length uses a hidden one-or-two roll rather than fixed reset. If head encasement blocks Bite, prioritize attached Skin Wrap over escape. Stamina lower floor 32, recover to at least 60, with floor ignored when two successful legal Wraps can finish encasement (actual costs still required). Details in [KIBBLES-COMBAT-AI-DECISIONS.md](KIBBLES-COMBAT-AI-DECISIONS.md). Next define enemy Reactions; approved earlier rules are not to be re-asked. Documentation-only, not yet wired into v1.0.40; no new gameplay/test/publication claim.

## Kibbles abilities/AI — owner approvals recorded, design step in progress
Recorded Health-or-encasement strategy; Bite 8 STA / 12 Health only, Fitness physical attack; head coverage >0 disables Bite; Grapple/contact separate from Skin Wrap; head/neck/hands priorities; tether remains after restraint escape and permits connected wrap; 50/50 legal Bite/Wrap mix; Wriggle priority with Bite fallback after two successive failures; once-only Analyze; maintain Stamina reserve; Pouncing Bite used before the Grapple/Wrap sequence. See [KIBBLES-COMBAT-AI-DECISIONS.md](KIBBLES-COMBAT-AI-DECISIONS.md) for approved vs still-open numerical/timing details. First three questions in the previous batch were already answered in the guide; do not re-ask. Owner requests batches of up to ten genuine remaining questions. Documentation-only; v1.0.40 gameplay unchanged, no new tests/publication claimed.

## Owner correction — mastered Kibbles overlay and undeveloped behavior
Settled rules, not open questions: mastered Kibbles cannot override player intentions. Equip immediately applies Kibbles appearance, attributes and combat-resource overlay while preserving the original player's profile separately; will-based unequip removes the overlay and restores the preserved original appearance, attributes and resources. There is NO zipper or seam, mastered or unmastered. Fully sealed unmastered Kibbles needs alternative internal escape/mastery routes; these have not been designed. Routine, habits and preferences are also unbuilt for Kibbles. Reviewed Erin's ERIN817 / ERIN_AUTONOMY867 / control-authority / private-dialogue framework as a structural reference, without copying Erin's personality or claiming it is integrated in the rebuild. Audit corrected in [KIBBLES-RESTORATION-AND-MASTERY-DESIGN.md](KIBBLES-RESTORATION-AND-MASTERY-DESIGN.md). v1.0.40 remains available for interface testing. Documentation-only checkpoint; no gameplay publication or test rerun. Do not re-ask the two resolved mastery questions or revive legacy external-unzip mechanics.

## Kibbles restoration/mastery design checkpoint — after v1.0.40
Owner clarified the next milestone must restore v0.8.84 Kibbles appearance-field descriptions, equipped movement/speech/action restrictions, high-influence temporary responses, and physical skinsuit placement in Equip, alongside a clearer mastery lifecycle. Bite/AI alone is insufficient. Source audit and proposed lifecycle: [KIBBLES-RESTORATION-AND-MASTERY-DESIGN.md](KIBBLES-RESTORATION-AND-MASTERY-DESIGN.md). Canonical source SHA-256 recorded there; legacy Bella/Kibbles aliases refer to one item. Newer approved combat mastery-on-victory remains authoritative over legacy rescue-only mastery. No gameplay changes or new publication in this design checkpoint; v1.0.40 remains playable. Those two questions were subsequently resolved by the owner: see the authoritative overlay/control correction above. Do not silently restore old stat names, healing, per-chat progression, timers or location placement. Current source was audited; gameplay tests were not rerun for this documentation-only change.

## v1.0.40 — text input pinned to the Play viewport
Owner correction: the text input must remain fixed at the bottom of Play regardless of scrolling. Composer/channel/recipient/Send controls are viewport-fixed above compact mobile navigation (desktop: bottom of content viewport). Artwork, feed and encounter resources can scroll independently without moving the composer. Its measured height reserves a workspace row, including expanded NPC/player recipient controls, so the feed and combat actions do not sit underneath it at the full workspace position. ResizeObserver is disconnected/rebound on each render. Android-compatible viewport metadata requests content resizing when the software keyboard opens; physical-phone keyboard acceptance remains pending.

Validation: 22 focused browser checks pass in ordinary Play and active combat at 390×780, 360×640 and desktop: fixed position across actual artwork/feed/resource scrolling, measured recipient expansion, no feed/dock/navigation overlap at the full workspace, draft persistence/reload, Send to feed, and combat layout. Scroll-wheel animations required checking settled position rather than immediately sampled offsets; browser checks were rerun after confirming the actual scroll. 34/34 deterministic combat cases plus entity assertions pass; all entrypoint scripts compile and diff whitespace checks pass. No site-origin errors observed (extension metadata errors excluded). Save schema/three slot keys, character attributes/resources and combat rules unchanged. Tests use an isolated local QA fixture and do not alter production player slots. Earlier version results remain historical, not claimed as rerun.

Manual acceptance pending: scroll the full artwork into/out of view, scroll feed and encounter details, and confirm text input stays above bottom navigation; type with the phone keyboard, change channel/recipient, send, and reload a draft. Production verification is recorded in the release validation file after deployment. Screenshot: releases/images/v1.0.40-phone.jpg.

[Play v1.0.40](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.40).

## v1.0.39 — compact navigation and Dev-only encounter access
Creation age range is reduced from 18–120 to **18–90** (label, numeric maximum and validation). Existing saved characters are not rewritten.

Owner feedback: bottom navigation consumes too much space, inactive Kibbles launcher obstructs Play, mixed-case availability and duplicate budget reminder repeat information. Mobile app navigation is now 48px plus device safe inset, with 16px icons, 9px labels and 56px-wide horizontally scrollable items; Dev remains reachable from that row. Play height accounts for the compact navigation.

The Kibbles test launcher/form-release card is moved to Dev until the encounter quest/location is authored. Starting from Dev opens combat in Play; an already-active encounter offers Resume, preserving its state. Release remains available for a worn Kibbles form after combat. Normal/post-combat Play has no launcher or empty dock row; active combat controls stay in Play. The encounter summary uses sentence case (Your turn · Main available · Minor available), and the duplicate yellow budget paragraph below the actions is removed. Required End turn / Begin next turn controls and feed history remain. The recovered reminder space is explicitly allocated to the live feed rather than enlarging the resource pane.

Validation: 34/34 deterministic combat cases plus entity assertions pass; new renderer and all three entrypoint scripts compile, diff whitespace checks pass. 32 browser checks pass across 390×780, 360×640 and desktop: compact navigation and Dev access, sentence case/no duplicate, active and post-combat layout, feed/composer bounds, Main/Minor and reload locks, review, Dev launch/resume, character identity/navigation. Phone active feed measured 161px, small phone 124px, post-combat phone 536px. Automated play continued through a full Kibbles loss, then started a fresh encounter from Dev. Preview hot reload reset the screen during one initial harness assertion; retested Dev/resume after observing current state and passed. No site-origin errors observed in final local checks; browser extension metadata errors excluded. Existing save keys/character data preserved; no combat rule/cost changes. Prior broader results are historical and not claimed as rerun. New v1.0.39 module URLs invalidate stale browser script/style caches.

Age boundary browser checks: max attribute 90; rejects 17, 91, 120 and non-integer 90.5; accepts 18 and 90 through age validation. An age-90 character completed review/confirmation and retained age 90 after reload/navigation.

Manual acceptance pending: age range 18–90; compact bottom navigation including Dev; no Kibbles launcher on ordinary/post-combat Play; launch/resume from Dev; one sentence-case budget summary; more visible feed with all actions reachable. Evidence: releases/images/v1.0.39-phone.jpg. Production deployment and live checks are recorded in the release validation file after publication.

[Play v1.0.39](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.39).

## v1.0.38 — approved alignment ties and Confuse clarification
Owner approved: when alignment scores tie, compare Fitness (Physical), Reasoning (Mental), and Influence (Arousal) among the tied archetypes. Highest selects techniques automatically. If those also tie, player chooses only among the remaining tied archetypes, once per encounter; choice persists and spends no action/resource. This is a tie resolution, not an additional Hybrid archetype. Moves retain their individual Stamina/Resolve/split costs. Existing active saves can make the required choice without resetting spent allowances.

Confuse is a Mental Main move and is usable against Kibbles. A successful application affects the next attack: self-damage is 25% of attack damage; non-damaging or missed attacks yield zero and consume the effect. Recovery does not consume it. Engine preserves fractional damage exactly (10 → 2.5) instead of inventing a rounding rule. Kibbles still has Grapple/Skin Wrap in the fixture; Bite is not implemented in this bounded correction. Confuse 10 RES and Distract 5+5 remain provisional costs; this approval settles targeting/effect and alignment ties, not those numbers.

Validation: 34/34 deterministic adapter/engine cases plus entity assertions; browser renderer/adapter fixture verified exact-tie choices, Mental cost labels, serialization, Confuse availability/cost, remaining Minor, opponent review, zero self-damage narration, and Arousal split-cost labels. Existing three save keys and character records unchanged. Prior v1.0.37 browser results remain historical, not claimed as rerun. Production deployment/live verification recorded separately. Manual acceptance pending: normal automatic archetype; tie choice only when both comparisons tie; reload retention; Confuse versus wrap zero-damage feed and Main/Minor limits.

[Play v1.0.38](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.38).

## v1.0.37 — published mechanics verified; mobile panel refinement
The four owner v1.0.36 interface checks are recorded **4/4 PASS**. v1.0.37 implementation `9d4de19ad80aa0adaa18847e44c8de9bdad4d4ca` was promoted as `7c278d15181fad5e6cea09ceb2179b571222180d`; [Pages deployment succeeded](https://github.com/Uderiel/Epi-Center/actions/runs/40982614377). Live verification resumed an old character, confirmed automatic archetype/no selector, correct 8 STA Physical basic cost label, Main-first remaining Minor, reload persistence, Analyze for 4 RES, and narrated Kibbles Minor. No new v1.0.37 site-origin errors observed (an earlier v1.0.36 cross-origin test-frame missing-save error is historical).

Final automated totals: **42/42 browser assertions** and **29/29 deterministic adapter cases**, plus entity assertions and entrypoint syntax. A final CSS refinement gives the ordinary phone resource pane more room while preserving at least 100px of feed and unclipped Main controls; small-phone geometry is retained. The CSS gets a fresh cache key. See `docs/releases/images/v1.0.37-phone.jpg` for the 390×780 same-source preview. These final geometry checks supersede the earlier 39-check count below. Final deployment is verified again after this documentation/style commit; no rules change in this follow-up.

[Play v1.0.37](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.37). Owner retest pending for the new economy/image changes; earlier four interface passes remain accepted. Distract 5+5 remains explicit provisional test tuning; Confuse/non-damaging-wrap handling remains guarded rather than invented.

## v1.0.37 — archetype economy and mobile corrections
**Owner acceptance recorded:** all four v1.0.36 interface retests PASS: one Main locks, opponent/review/next-turn flow, reload phase persistence, and feed visible across collapses. Owner also confirmed Minor greying and turn resolution. This is scoped acceptance, not completion of all combat testing.

This patch corrects implementation errors against `COMBAT-FOUNDATIONS-GUIDE.md` (owner-approved starter menu/costs, recovery Main actions and flexible ordering). Archetype was incorrectly selectable and Mental techniques incorrectly paid Stamina; Arousal specialization had also been incorrectly disabled against Kibbles. Archetype is now calculated from effective attributes; a hybrid uses the highest allocation/attack attribute deterministically. No manual archetype/approach selector remains.

- Physical attacks pay Stamina; Mental attacks pay Resolve; Arousal techniques split costs 50/50. Basic costs 8 / 8 / 4+4; strong costs 12 / 12 / 6+6. Arousal Disrupting Strike affects Health and Overwhelming Pressure affects Resolve against Kibbles; neither builds a sexual/arousal meter on this animal-like entity. Distract is nonsexual and spoils the next attack, including Skin Wrap, without gaining contact/coverage.
- Recovery Main moves: Physical Defensive Posture +12 STA; Mental Focus Mind +12 RES; Arousal Clear Mind +6 STA/+6 RES. Each forfeits Reaction but preserves an unused Minor. Analyze costs 4 RES; physical escape 8 STA; mental resistance 6 RES; arousal resistance 3+3; Dodge 8 STA; Counter Attack 10 STA; Flee 8 STA. All labels and validation use the same definitions and check both halves atomically.
- Main and Minor work in either order. Main-first prominently opens the remaining Minor choices; the player may use one or explicitly skip it. Main cannot repeat, and Minor greying is retained. Submit forfeits only the remainder of the current initiative turn. Main/Minor status is prominent in the turn header and action panel, rather than tiny footer guidance.
- Kibbles now considers Minor actions: Observe for 4 RES when not yet analyzed; Wriggle Free for 8 STA if restrained; Resist Mental for 6 RES when influenced and affordable. A skipped Minor is explicitly narrated. Main costs/recovery and enemy Minor costs appear in the same live feed. These are fixture AI policies, not a claim of finalized encounter balance.
- Location image is restored at its original full content width/aspect ratio and placement. Only that header portion scrolls above the viewport; the outer page cannot drift the combat workspace away. Feed, action dock and composer retain independent viewport space. Condition summary has a full-width 44px touch target and explicit Show/Hide indicator; preference persists.
- Accepted cost values replace the erroneous 4/8/3 integration costs; historical feed entries are not rewritten. Existing slots, attributes, equipped forms, original appearance and saved resource values are retained.

**Explicit remaining numerical boundaries:** the guide has no approved final Confuse/Distract/Help cost. Distract uses the already-proposed ten discipline points (5 STA + 5 RES) as PROVISIONAL TEST TUNING, not an owner-approved final value. Confuse remains guarded for this non-damaging wrap encounter because its non-damage resolution is explicitly undecided; no self-damage payload is fabricated. Player attack payloads retain the prior provisional 12/20 fixture magnitudes. This patch does not finalize movement tiles, general inventories or all post-encounter consequences.

**Validation:** 29/29 deterministic adapter cases; entity assertions and all changed script/entrypoint syntax pass. 39/39 browser assertions with a real newly created Arousal character and prior saves: automatic moves, split-cost deductions, Health/Resolve targeting, correct recovery, Minor either order, phase locks/reload, enemy Minor, image dimensions and image-only scrolling, 44px touch area, 390×780/360×640 layout bounds, feed visibility and character navigation. Outer scroll drift discovered during browser testing was fixed and the geometry assertion rerun successfully. No local site-origin console errors in final checks. Publication/live verification follows passing tests; manual owner retest pending.

Retest: [Play v1.0.37](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.37). (1) Continue your character; confirm automatic Arousal techniques and no archetype selector. (2) Verify basic 4+4 / strong 6+6 costs and Health/Resolve effects on Kibbles. (3) Use Clear Mind; verify +6/+6, no Reaction, Minor still available. (4) Test Minor→Main and Main→Minor/Skip; read Kibbles' Minor narration. (5) Pull the full-size location image into view and push it above the workspace; test larger Show/Hide targets and reload. Broader acceptance remains separate from the four already passed interface checks.

## v1.0.36 — publication verified, manual retest ready
GitHub Pages [deployment succeeded](https://github.com/Uderiel/Epi-Center/actions/runs/40978265016) for release commit `d4190b7b97cb75f9ab10644bec5e5b1bc677b3a6`; development implementation commit `91f1c017b71b95229fdd66b0364c52cf5643dbe3` on `rebuild/1.0-foundations`. Live title identifies v1.0.36; an existing live v1.0.35 character resumed with its previous encounter resources and Minor usage intact. Verified live Strong Attack → locked Main / automatic Reaction → reload still locked → enemy full dice card → review / Begin next turn. No live site-origin console errors observed. Automated local evidence: 38/38 browser assertions, 18/18 adapter cases; entity assertions and all entrypoint/module syntax checks pass. [Play v1.0.36](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.36).

Owner testing remains pending; v1.0.35 was blocked by interface feedback, and broader acceptance tests were not completed. Retest the specific interface/turn checks below first. Publication-pending language below is superseded by this record. This evidence-only update does not change gameplay files. Phone preview evidence: `docs/releases/images/v1.0.36-phone.jpg` (390×780, same tested source; direct live combat also separately verified).

## v1.0.36 — encounter layout, turn boundaries and roll feed correction
Owner acceptance of v1.0.35 was **blocked**, not completed: buttons worked, but the encounter field obscured the feed, did not match the supplied sketch, and consecutive turns were indistinguishable. Last accepted gameplay baseline remains v1.0.34. This correction follows the attached 4207.jpg design.

- Play uses separate viewport rows for location/quick references, the always-visible scrollable live feed, the encounter dock, and text input. No fixed composer overlaps the feed or combat controls. Phone layout stacks opponent resources, expandable player condition/transformation, then four action tabs and two-column actions; desktop adapts the same sections. Small screens scroll the resource section independently while action controls stay visible. Location artwork remains available through a thumbnail/full-image viewer.
- Explicit persisted phases: **Your turn → Kibbles turn/reaction → Turn complete/review → Begin your next turn**. One Main action cannot be repeated by rapid clicks or reloads. Review is an acknowledgement gate, not an extra combat action. Minor use persists until the next player turn. Reactions auto-display only when targeted; Defensive Posture resolves its defense without a second reaction, as sketched. Submit remains one of six Main actions.
- Live-feed turn separators and individual roll cards show actor/action, natural d20, modifier, total, target number and success/failure. Both initiative rolls, enemy Grapple/Skin Wrap rolls, player attacks, saves and flee are included. Actions requiring no roll say so. Historical v1.0.35 entries are retained without fabricating missing dice.
- Kibbles does not feature arousal combat per the sketch: no enemy/player arousal meter or attack approach in this encounter; the general engine still supports it for other definitions. Undefined inventory/allied-player actions remain guarded. Resource costs, anatomy progression, unique mastery, underlying character data and existing three save keys are retained. Old active encounters without a phase resume as player turn without resetting resources.
- Automated verification: **18/18 deterministic adapter cases**, existing entity assertions, entrypoint/module syntax checks. **38/38 browser assertions** through real UI, including 390×780 and 360×640 phone frames and a 1100×780 desktop frame; measured feed/dock/input separation, all Main controls within dock, enemy/review reload gates, complete player/enemy/save/initiative roll cards, collapse/reopen, Minor, reaction, defend, Submit, flee, outcome feed visibility and character navigation. An observed small-phone clipping defect was fixed and the failed geometry assertion rerun successfully. No local site-origin console errors in the final browser run.

Publication is gated on these passing checks. Manual owner acceptance remains pending. Next acceptance: (1) resume existing slot; (2) verify feed stays visible with the dock expanded/collapsed; (3) use Strong Attack once and confirm another Main is unavailable; (4) read player roll, choose Reaction or continue, read enemy roll; (5) use Begin your next turn; (6) reload in each phase; (7) test condition expansion and text input on phone; (8) confirm original character/other slots and navigation. Play link after deployment: https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.36 .

## Publication verified — v1.0.35 (2026-10-29)
**Published and ready for owner manual acceptance.** Gameplay source: development commit `1040efc142a40b0890422a0aae9f862acf1de1e2`; release commit `830c94fe8539e99250a1b62ad2e0f81fd481069f`. GitHub Pages [run 535](https://github.com/Uderiel/Epi-Center/actions/runs/40975427952) completed **success**. Live title displays v1.0.35; live new-character creation routes to Hub v1.0.35; Kibbles starts, Basic Attack resolves through the engine, stamina changes to 96, enemy Health to 68, round advances to 2, and refresh preserves that state. No site-origin console errors observed. Local Chrome: 31/31 checks. Pure adapter: 12/12 cases, entity assertions and script syntax pass. Phone-sized local and desktop-sized live layouts inspected. Physical-device/manual owner acceptance remains pending. This publication evidence supersedes all publication-pending statements below.

[Play v1.0.35](https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.35). Open Play → **Encounter Kibbles**. See the numbered manual checklist below and release validation document. Gameplay files are unchanged by this evidence-only update.

## v1.0.35 — integrated Kibbles encounter (2026-10-29)
This checkpoint supersedes the earlier guarded UI candidate and stale next-work instructions below. Last user-accepted baseline: **v1.0.34, 5/5**. Current build: **v1.0.35**, automated validation complete; manual owner acceptance pending. Development branch: `rebuild/1.0-foundations`; GitHub Pages serves `main`.

- Play now starts a real solo Kibbles encounter with **Encounter Kibbles**. This is an explicit integration entry, not a new canonical world location or invented crate route. No query preview, alternate save namespace, new permanent encounter tab, or automatic encounter on loading a save.
- Approved compact Main/Minor/Reaction/Inventory field: six Main actions including Submit / Surrender; Physical/Mental/Arousal attack approach; initiative, targeting, resource pools, conditions, connected anatomical coverage, action costs and live feed. Solo ally and undefined inventory actions remain disabled with reasons.
- `play-encounter.js` adapts the actual `engine.js` and authored `entity-rules.js`. Copy-before-dispatch prevents invalid-action partial mutation. Serialized RNG seed, round, turn, anatomy, minor usage and reaction persist inside the selected existing slot. No save keys changed.
- Physical or mental defeat of Kibbles grants its unique mastery, completes transformation, equips authored attributes and remaining enemy resource values, emits the private local feed notice once, and retains underlying player data/resources. Arousal incapacitation grants no Kibbles mastery. Full anatomical coverage loses without mastery. Flee and terminal results restore normal navigation. Release Kibbles restores the prior player/form selection; mastered form stays in the collection.
- Stamina values are **provisional integration tuning**, not a claim of previously approved final balance: Basic 4, Strong 8, Grapple 5, Escape/Resist/Dodge 3, Counter 5, Analyze/Defend/Flee/Submit 0; enemy grapple/wrap 5. One Minor and prepared Reaction per player turn, Main advances combat. Submit passes the turn without a bonus or free wrap. World-time/needs combat rates and universal post-capture consequences remain future work.
- Existing title/creation/Hub routes agree on v1.0.35. Slot schema, character creation, original appearance, discovery, quests/journal and v1.0.34 navigation are retained. Dev resource adjustments bridge into the real current pool after combat.

**Validation:** 12/12 deterministic adapter tests; existing entity-rules assertions pass; inline scripts and combat modules compile. **31/31 automated Chrome browser assertions** on local preview: real creation→Hub, active encounter, Main/Minor/Reaction/Inventory, stamina, mental damage, Submit, connected coverage narration, reload, character navigation, mastery, no duplicate outcome, form release, three slots, cross-slot isolation, accepted travel, Dev pool/reset, travel blocking, flee persistence. Browser automation selector/whitespace test failures were corrected and affected assertions rerun. One existing creation-review display defect (`undefined` for optional blank appearance) was observed; it does not alter saved fields and is deferred.

**Publication:** publish only after this validation; verify main Pages deployment and live version before handoff. Physical Android/PC manual acceptance is pending. Broader multiplayer, final combat balancing, general inventory actions, and canonical exploration encounter placement are outside this slice.

**Manual checklist:** open https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.35 ; (1) Continue existing slot; verify name/appearance. (2) Play→Encounter Kibbles; inspect six Main actions and all four tabs. (3) Choose attack approach; verify rolls, stamina and enemy turn. (4) Use Minor/Reaction; verify per-turn guards. (5) Submit consumes Main turn; no separate surrender section. (6) Reload mid-fight; verify pools, turn and coverage. (7) Navigate Character/Stats and return; encounter persists; travel is blocked. (8) Win via Health/Resolve; verify private mastery and Kibbles stats, reload without duplicate reward; release restores underlying player. (9) Flee; verify normal travel returns. (10) Logout and inspect other slots; unchanged. Report PASS/FAIL/UNTESTED per item.


## 2026-10-29 — v1.0.35 encounter field integration candidate
- User-approved sketch implemented as responsive guarded encounter field, mounted in Play after live feed; existing command input remains. Main/Minor/Reaction/Inventory tabs, target selector, resources, conditions and transformation display. Submit/Surrender is a Main action. No encounter is spawned, and buttons are disabled until canonical action engine, cost validation and persistence are wired. Source commits c6f7f96, 60d8d7f, ead08fe on rebuild/1.0-foundations. No automated browser tests, Pages deployment or user acceptance claimed. Last accepted gameplay v1.0.34. Next: validate actual HTML mounting and connect deterministic Kibbles action dispatcher, then test and publish.

## Encounter outcome contract — Chunk 1 (2026-10-28)
- Added `rebuild/combat/encounter-contract.js` on main and rebuild branches. Pure, standalone outcome record: separate tactical result, objective result, per-participant freedom, consequences and available actions, events, and `appliedToPersistentState:false`. Validates enumerated states and unique participant IDs. No gameplay UI, save mutation, mastery, transformation-stage or faction behavior changed. **Source committed; automated execution/browser validation and user acceptance not claimed.** Next chunk: map both combat prototype outcome shapes into this contract without changing rules, then decide the first post-encounter continuation rules with owner.

## NEXT WORK — evidence reconciliation (2026-10-28)
- Accepted: v1.0.31 9/9 resource/needs simulation, time, persistence and slot isolation; v1.0.32 5/5 player-owned needs and form UI overlays; v1.0.33 relationship ±10; v1.0.34 5/5 entry/creation/persistence. **Do not re-test these as if unbuilt.**
- Source inspection confirms Dev QA stores needs/resources under `save.devVitals`; Dev resource changes are not established as canonical gameplay actions. This is an integration gap, NOT an accepted-test failure. Before any new implementation inspect existing game action dispatcher, save shape and form effective-state logic. Build only the missing bridge to a real action with exact resource/time effect, then move to Phase 2/3. No extra entry paths or test harnesses.
- This checkpoint supersedes stale Phase 0 and v1.0.35 pending instructions lower in this file. Last accepted playable build remains v1.0.34.

## CORRECTION — 2026-10-28: single entry restored
- User rejected unapproved v1.0.35 development-save mode. Its code has been reverted on BOTH branches (title, creation, Hub). **Accepted baseline remains v1.0.34, 5/5 PASS**; normal storage keys unchanged. No additional login, save namespace or dev URL is part of the intended design. Previous v1.0.35 candidate sections below are historical and SUPERSEDED, not instructions to test.
- Return to main plan: Phase 1 canonical state/resources/needs. Do not gate gameplay on speculative release tooling. Any optional engineering work requires explicit relevance and approval.

## Phase 0 v1.0.35 candidate — isolated development saves
- Last user-accepted v1.0.34 (5/5 PASS). New v1.0.35 source committed to main and rebuild: optional `dev=1` title, creation, Hub and logout route; development keys `epicenter_v1_dev_slot_1..3` instead of normal `epicenter_v1_slot_1..3`. No migration, copy, deletion or overwrite of normal saves. Clear development labels on title and Hub. **Browser acceptance pending**.
- Next test: inspect normal slots, enter `?v=1.0.35&dev=1` and verify three empty independent dev slots, create dev character, reload and logout, verify dev persists; return to normal URL and confirm original characters unchanged. Note dev mode is same origin/code, isolated storage only.
- Phase 0 still open: immutable snapshots, automated release tests, rollback proof.

## v1.0.34 acceptance update — 2026-10-28
- **Last user-accepted build is now v1.0.34: 5/5 PASS.** User verified title lists existing saves, Continue enters Hub, fresh character creation routes to Hub v=1.0.34, reload retains character, and another slot remains unchanged. Supersedes earlier v1.0.34 acceptance-pending notes below.
- Phase 0 remains IN PROGRESS. Next: immutable release artifacts/snapshots, development save isolation, reproducible automated route checks and rollback proof. No new gameplay release in this documentation update.

## Historical checkpoint: Active Phase 0 checkpoint — v1.0.34 candidate
- v1.0.33 remains last user-accepted build. v1.0.34 source committed on both branches: fixed character-creation header and completion route from v1.0.28 to v1.0.34, aligned title and Hub version/entry routes. No save key changes. Pages deployment and browser acceptance PENDING.
- Phase 0 issue: https://github.com/Uderiel/Epi-Center/issues/1 . Remaining Phase 0 work: immutable releases, save isolation, release/route tests, rollback proof.
- Branching policy: log user-requested detours as active blocking corrections if prerequisite; otherwise create follow-up issue with return-to-main-path note, then resume first unblocked gate.
- Next user test after Pages Action: open universal v1.0.34, continue existing slot, then in an EMPTY slot complete character creation and confirm Hub URL uses v=1.0.34; reload and verify other slots unchanged.

# Epi-Center — Current Status (read first in a new chat)
**Updated:** 2026-10-28. **Accepted live baseline:** v1.0.33. **Next work:** Master Plan Phase 0, then Phase 1; do not jump to combat UI or new quests.  
**Playable:** https://uderiel.github.io/Epi-Center/rebuild/title-screen/?v=1.0.33  
**Branches:** `rebuild/1.0-foundations` development; `main` GitHub Pages. **Current acceptance:** v1.0.31 9/9 PASS; v1.0.32 5/5 PASS; v1.0.33 relationship ±10 PASS. User verified Actions published before testing v1.0.33.  
**Authoritative next-step document:** [DEVELOPMENT-MASTER-PLAN.md](DEVELOPMENT-MASTER-PLAN.md). Follow its phase gates. Handoff is a historical record, not a replacement for this status.
## Working and accepted
Three local save slots with name/last-played; character creation and Central Hub entry; Path navigation; Dev QA for simulated time, needs, resources, relationship selection, ±10 buttons with Eve neutral; Form physical-needs bars and activity labels; equipped-form relationship display; expandable Stats combat resource panel; reload persistence and slot isolation.
## Not yet accepted as gameplay
Dev resource values are overrides, not integrated combat resources; needs accrual rates provisional; healing/recovery and real action time costs not established; form/encasement overlay transitions untested; combat engine/outcome prototypes not wired to Play; canonical quests and encounter vertical slices incomplete; multiplayer not implemented.
## Confirmed technical risks
Hub monolithic HTML; source `rebuild/character-creation/index.html` still hardcodes old version link on completion; historical `?v=` links are not immutable snapshots; README acceptance statuses stale until corrected; no separate confirmed dev-save origin; rules/state schemas need reconciliation.
## Next exact scoped work
Phase 0: inventory current source/Pages/links; repair all entry routes and labels; establish immutable release strategy and test harness; verify no save loss. Then Phase 1: consolidate canonical player resources, needs and time, eliminate Dev-only overrides, test full state lifecycle and form overlay without requiring a finished encounter. Do not add locations/quests/combat UI until gates pass.
## Release checklist
Update master plan gate, this file, CHANGELOG, handoff and README; commit branch and main; verify Actions deployment and live route; give user version, link, commit, numbered expected-result checks; record user PASS/FAIL/UNTESTED verbatim.
## New-chat command
"Continue Epi-Center. Read docs/DEVELOPMENT-MASTER-PLAN.md and docs/CURRENT-STATUS.md first, then handoff, changelog, README and code. Start with next unblocked dependency gate, protect saves and accepted v1.0.33 behavior, verify Pages/slot routing, and update all documents with real test evidence."

## Standing conversation and handoff protocol (confirmed 2026-10-28)
- Every substantive development reply must identify the accepted baseline, current dependency phase, exact change or analysis, verification status, known gaps, and next unblocked action. Always include the current playable link.
- Every repository change must update the Master Plan gate, Current Status, Changelog, historical Handoff, and README build index as applicable; avoid gratuitous commits for conversational acknowledgments. If an update is not performed, explicitly state that fact.
- Maintain four separate evidence statuses: implemented, committed/published, automated checks actually run, and user browser acceptance. Never infer a PASS from a source commit or a green Pages Action.
- Before conversation limits, ensure pending commits and status/handoff are recorded. New chats must read the source-of-truth documents from GitHub, inspect actual code and branch, then continue the first unblocked gate rather than guessing from chat memory.
- Preferred response shape: **Baseline → Current phase/dependency → Work performed → Verification (PASS/FAIL/UNTESTED) → Exact playable URL and commit → Documentation changes → Next step**. For planning-only answers, state no gameplay release.


## 2026-11-04 — Richard / Erin / Michael / Technology Center design handoff (NOT IMPLEMENTED)
See [Richard NPC design notes](RICHARD-NPC-DESIGN-NOTES.md) for the full character, NPC-template, quest, location and schedule design record. Critical: Richard NEVER states the exact bonus amount in dialogue; he promises a little extra pay for going above and beyond. Actual reward is 50 gold per completed qualifying additional task, awarded once. Erin is the Sales and Marketing Manager's SECRETARY (not sales leader). Richard resides at Applewood Apartments floor 7 Suite D. Technology Center location #97 north of tile #26, third-floor layout pending implementation. Michael's dress shoes are the alternative to Erin's red heels in unbuilt Central Hub quest; unchosen footwear remains in place. These are design decisions only, not shipped features.


## 2026-11-04 — Technology Center incremental implementation checkpoint
Created `rebuild/hub/technology-center.js` and `technology-center.test.js`: authored third-floor rooms A–M, descriptions, provisional reciprocal interior exits, state persistence and room traversal. **Not yet wired to live Play/Path/Map UI or published. Tests authored but not executed in this checkpoint.** IMPORTANT MAP CONFLICT: existing `hub-world.js` uses number **97** for a TEMPORARY Applewood Apartments placement, while owner's map specifies **Technology Center #97 north of tile #26**. Resolve the temporary Applewood number/coordinate without losing saved games before adding Technology Center to the district grid. Owner's drawing is authoritative for final room adjacency; current exit graph is provisional. Richard NPC deliberately deferred to next iteration. No version increment or release claim.


## 2026-11-04 — Owner-approved location numbering correction
Canonical district assignments: **#97 Applewood Apartments** (unchanged); **#98 Technology Center**, directly north of #26; **#99 Groceries Aplenty**, one tile east of #97; **#100 Prim and Proper Dry Cleaners**, one tile east of #99. The Technology Center's third-floor data and map reference use #98. #99/#100 are mapped exterior placeholders only; store services and Richard's errands are not yet implemented. Because #26 sits at the north edge of the 11x11 map, #98 is represented as an additional north-edge node rather than shifting legacy coordinates. Tests were updated but not executed in this session. No publication claim.


## Aiko service enforcement — latest local checkpoint

Current authorized rules are in AIKO-CASINO-ENFORCEMENT.md, superseding interim permanent indenture and the earlier per-shift fine draft. Common conquest/mastery restored; actual repayment enables casino-only removal assessment. New native controller consumes confirmed venue receipts for30minute nonstacking service overrides and one shared500gold/game-day fine triggered by ordinary uniform noncompliance OR fourth service failure. Supervisor departures/override incidents excluded; sexual-device refusal excluded, decorative leotard-tail alternative accepted, no costume bonus. Current authority/private context, resistance UI/text and limited-care/direct-body gates connected. Maintenance source comment/index added, with no tone-field change.

Verification: aiko-enforcement-tests.json and aiko-enforcement-browser.json (synthetic completed-body and source-ledger fixtures only). Actual casino events, full outward action/service dispatcher, work, wages, repayment, acquisition/intake/transformation and physical removal remain unbuilt. No active production account/fine, owner-save mutation, paid call or publication. Next physical removal/body/history outcome is a proposal only. Earlier published Bible/release evidence is unchanged.

Latest verification checkpoint:335focused checks across17suites and9phone-width browser checks pass. Evidence:verification/aiko-enforcement-summary.json. The preview connection failure was resolved before the successful final run. Controller integration only; real Casino source events/service/repayment/removal remain unbuilt. Nothing published.


## Aiko retained legacy headband — narrow local form outcome

Owner directs keeping the older device after real paid-debt casino release/transfer. Source-receipt-backed retained custody, native mastered re-wear/removal, storage/carry handling, Items menu/composer, learned A.S.S. help and actual-custody private context are connected; earned resources/mastery/memories persist without new debt, money or gear grants. The initial casino procedure remains source-dependent. Ordinary employment/performance-based promotion is approved direction and remains D53, with rank/threshold/pay unauthored. AIKO-RETENTION-AND-RETURN.md and verification/aiko-retention-tests.json / aiko-retention-browser.json hold current scope/evidence.

Scope deviation from the NPC template is explicitly acknowledged; this later-authorized equipment patch does not complete that review. Next character response after freedom is a proposal, not an implemented personality rewrite. No owner save, paid call, Bible change or publication.

Latest retention verification:345focused checks across18suites,6phone-width retention checks,player-guide regression and text-action source audit pass. Evidence:verification/aiko-retention-summary.json. Initial venue release and career systems remain separate; no publication.


## NPC section4 — approved daily rhythm, now connected

Owner directs applying the reviewed clock schedule. Source shift18:00–06:00, including breaks21:00–21:15,00:00–01:00and03:00–03:15. This is720elapsed shift minutes with90break minutes, not a shift extended by breaks.06:00–07:00post-shift food/basic hygiene;07:00–15:00preferred sleep;15:00–18:00permitted off-duty activities and preparation. Grooming, casino face-mould makeup and inspection finish inside that last window, before18:00reporting. No normal-employee/post-release rota is assigned from this source indenture schedule.

The immutable Aiko routine/living-profile facts, private AI dossier and native timetable/sleep answers are updated. sourceRhythm(at) describes exact clock/break boundaries without executing an activity. Actual schedule questions go through the private composer; observing windows does not create attendance, sleep, meals, travel, wages or resource recovery. Profile version8 excludes superseded context without deleting saved history. Evidence:verification/aiko-rhythm-summary.json,355focused checks/19suites and4phone-width composer/reload checks. Nothing published.


## NPC section6 — drink and snack preferences, implemented under delegated continuation

After the owner explicitly directs continuing the NPC-template work and choosing the pending details, the assistant applies the immediately preceding preference draft: properly made iced coffee and sparkling water; fresh fruit and good dark chocolate. These are assistant-selected details under that continuation, not earlier owner-specified tastes. The approved sushi/pasta/steak/salad main meals and complaints about provided food remain unchanged.

Aiko routine/source profile, private character context and native drink/snack replies are connected. Questions cannot grant food, money, commissary access, consumption or social rewards. Profile version9 preserves old private history while filtering superseded context. Verification:358focused checks across19suites and3phone-width private-composer/reload checks; verification/aiko-preferences-summary.json. No publication.


## NPC relationship card — gift taste connected under delegated continuation

The owner directs continuing the NPC build and asks for factual progress updates. Assistant applies the preceding gift-taste draft: a quality sushi meal, with entitled/backhanded approval rather than gratitude. This is an assistant-selected detail grounded in the already approved sushi preference, not a new owner-specified biography. Routine/source profile, private context and native gift-preference questions now carry that taste. Actual item custody, serving and gift effects remain separate; no new reward, food, money, access or second Aiko body is created. Existing relationship rates are unchanged. Persona version10 preserves saved history and filters superseded context.

Verification:359focused checks/19suites and2phone-width private-composer/reload checks; verification/aiko-gifts-summary.json. This completes the narrow preference pass, not the full NPC/venue acceptance. No publication.


## NPC section6 — off-duty and sleepwear descriptions connected

Under the ongoing instruction to continue the NPC build, the assistant applies the presented wardrobe draft: off-duty low-cut black cropped tank and fitted short shorts, with barefoot rest after legal removal of work heels; sleepwear black satin camisole with lace edging and matching briefs. These are the displayed assistant-authored draft choices, not an earlier owner-specified wardrobe. Work uniform and six-inch black stilettos/white ankle-strap bows remain unchanged.

Routine/source profile, private context and native off-duty/sleepwear questions are connected. Descriptions are preferences/presets, not proof of owned garments or a completed outfit change; questions do not supply items or remove shoes. Actual provisioning and changing remain with real source inventory/permissions. Ordinary physical strain and profanity are not banned; the owner's sarcastic prohibitions are not design instructions. Existing traits, relationship rules, resources and equipment are preserved. Persona version11 keeps prior private history and filters superseded context.

Verification:360focused checks across19suites and3phone-width private-composer/reload checks; verification/aiko-wardrobe-summary.json. NPC-card update only, not full NPC/venue completion. Nothing published.


## Completed local integration verification

51casino checks across games,ledger,access/services/career/security and drink-order suites;125relevant existing navigation/world/location/Aiko regression checks;16fresh-browser checks including390×844phone and1440×900desktop. The browser explicitly checks live-feed intersection/clearance above the composer while the casino panel is open,not merely DOM existence or height. No page errors. Frozen Bible SHA256 remains8f1838c871b6aad8b8da0de8aa49fe92ad38adea9c72d668cd04a8ec4cf64639for both copies. Evidence:docs/verification/silver-shackle-casino-summary.json. This integration pass is finished;economic approval and actual staff/source authoring remain pending.
