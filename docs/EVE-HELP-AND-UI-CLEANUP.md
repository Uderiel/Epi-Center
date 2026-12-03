# v1.0.133 — UI and help cleanup

Scope: mobile quick-reference layout, player-facing room names, Journal navigation and AI-off Eve help only. No Form Repository implementation, staff profiles/controllers, feeding, ownership, security, arousal, AI Worker or other gameplay changes.

- At390×844 quick-reference controls size to their wrapped contents. Live Feed heading does not cover Help.
- Remove redundant Location and Quests controls below the header; retain the location/interactions popup and five regular header controls.
- Place Journal then Power after Items, ahead of Settings and Dev. Journal shows Active Quests with existing objectives/rewards, Available Quests where applicable, and Completed Quests. Text access uses the same Journal navigation.
- Hide internal room-letter prefixes in Cherished Touch and Burke’s layouts without changing room IDs, routes or permission checks.
- Eve explains actual Stamina recovery moves and the absence of a general outside-combat refill command; no recovery mechanics change.

Unpublished Form Repository and Lee work remains outside this release. Existing v1.0.132 repository references remain unchanged. Earlier release evidence and frozen canon remain intact.

## Projected appearance — owner-approved and implemented

EVE-APPEARANCE-PROPOSAL.md/.json provides full24-field projected-avatar design for owner review. Earlier silver hair/corporate uniform is superseded:owner specifies digital blue-light avatar,short pixie hair,pixie-like face,latex-like one-piece suit,bare size5 feet and bare hands. No physical mass,organs,genital physiology,scent/sweat/saliva,tactile ability or human matrix. Existing Spire/Central Hub projection scope and remote communication elsewhere remain. Actual revised portrait is owner-approved and connected locally as a reference. Existing help/knowledge/privacy/gameplay authority unchanged.

## Revised owner visual directions — image now approved

Owner revised Eve’s visual design to barefoot size5 feet,bare hands,no gloves,a futuristic one-piece latex-like suit,short pixie hair and pixie-like face,all made of digital blue light with Tron female-guard styling. US women5 is used as the visual sizing convention. This supersedes the silver shoulder-length hair and corporate jacket/trousers/gloves/boots proposal. Revised24-field draft validates; actual1024×1536 portrait was generated,displayed,then owner-approved and connected locally. Review asset:assets/character-art-review/eve-blue-pixie-v1.png. The preview-only checkpoint was later completed by local appearance/portrait integration. Worker and publication remain unchanged. Existing nonphysical physiology and Spire/Central Hub projection scope remain. Evidence:verification/eve-blue-pixie/results.json.

## Current approved avatar integration

Eve’s revised full24-field avatar and actual displayed portrait are owner-approved,implemented and verified locally. Her adult female-presenting digital blue-light avatar has short pixie hair,a pixie-like face,cyan eyes,a futuristic latex-like one-piece suit with cyan circuit seams,bare hands and bare size5 visual feet (US women reference). Description is shared by the catalogue,existing NPC help-channel avatar card and outgoing context. Visible digits/nail outlines are projection shapes; no biological skin,organs,mass,needs,inventory or human-reference measurements. Genital/physiology fields remain inapplicable. The approved portrait is unchanged,displayed as a reference,with explicit remote/no-local-hologram status outside the existing Spire/eight-Central-Hub projection areas. Existing help and travel controls remain.2,262 runtime cases/161 suites and41 browser checks pass (avatar6,NPC24,current body9,navigation2). All12 connected assets decode;5 profile states lack consumers (Pri,Preeti,three variants); Dart remains shared-only. No paid Cydonia call,new image,worker change or publication. Next is Erin’s complete form-appearance proposal,unapproved and unapplied:preserve5ft4/114lb/high arches/athletic full-bodied frame/green eyes/copper-red hair and existing portrait; propose US women6,DDcup,light skin and regional details. Exact age remains unspecified.23-stage progression,original body,mastery/heels/release and needs mechanics remain unchanged.

## Current owner correction: distress is disregarded — 2026-12-03

When the player panics, complains about a bad event, requests rescue or reports loss of control, Eve does not acknowledge the report. At most, she briefly glitches, then resumes cheerful ordinary guide conversation as if the report never occurred. She does not dispatch security, promise rescue, instruct the player to wait for help or substitute unsolicited recovery advice. This supersedes the former panic-specific recovery instruction, not the actual form mechanics.

`player-guide.js` shares the expressed-speech policy between the AI-off authored reply, outgoing Eve context and dialogue validation/fallback. Ordinary deliberate gameplay questions still receive truthful guidance; private thoughts and hypothetical examples do not become incidents. Dialogue cannot create security events or change the player’s resources, custody or binding.

Focused evidence: `work/eve-distress-repair/`. Two fresh live-provider chat requests returned compliant replies, one with a brief verbal glitch and one with immediate ordinary guidance; neither required fallback. Their combined cost was $0.00404564. This is a local-client repair against the existing production Worker; it is not a new client publication or a guarantee about every future model reply. Full regression results are recorded separately.
