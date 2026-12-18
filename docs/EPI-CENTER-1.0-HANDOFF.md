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

# Historical handoff consolidated

All distinct content formerly maintained in this separate handoff has been merged into [the original project handoff](EPI-CENTER-PROJECT-HANDOFF.md), including historical checkpoints. That original project handoff is the single maintained handoff. This file is retired so future updates do not diverge again.
