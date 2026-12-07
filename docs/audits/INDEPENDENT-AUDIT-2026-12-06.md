# Independent audit — 6 December 2026

Audited build: v1.0.142, runtime commit `68175d1` on `main`. This is a fresh clone, so the session-specific `work/` evidence was not available. All player-flow probes ran with AI dialogue and narration **off**, which exercises the native scripted fallback that the owner rules require. Model-driven replies were not tested, and no paid calls or owner saves were used.

## 1. Regression results

| Layer | Result |
| --- | --- |
| Native suite (`scripts/verify-development.cjs`) | **PASS**: 3,746 checks across 292 suites; matches the release record |
| Browser suites (all 138 in `scripts/browser-*.cjs`) | **110 pass, 28 fail.** Failures were re-run one at a time to rule out load. |

**Process gap.** The v1.0.142 release ran only 15 of the 138 browser suites. The other 123 were never run against the release, so 28 had silently broken. Several broke because of v1.0.142's own changes: the resistance drawer, the compact cat controls, the AI packet restructure, and the travel-without-AI-wait change.

### Failure triage

| Category | Suites | Meaning |
| --- | --- | --- |
| **Real game issues** | charity-availability, pri-appearance, preeti-appearance, expanded-map, priya | See section 2 |
| Stale tests (game changed on purpose; test not updated) | burkes-foundation, burkes-queue, burkes-retail, lip-cosmetics, tits-social, tits-return (tests force-open every panel, so the new resistance drawer covers the buttons); transformation-experience (symptoms moved to `bodyInspection.currentSymptoms`); npc-appearance-alignment (profile count 18→20); remote-help-presence (travel no longer waits for narration); priya-cat, cat-narrative-frame (compact cat controls removed old selectors); footwear-regressions (panel removed); npc-followup (interpreter now runs first); lee-repository (aura ticks added after the test was written) | Tests need updating; not player-facing |
| Environment-only | restoration (hard-coded Windows Chrome path), real-repair-smoke (needs a live AI access session) | Cannot pass in this environment |
| **Unresolved; need a closer look** | tits, virus-audit, continuous-dialogue, ai-context-inspection, ai-integration, layla-expression, charity-household | Cause not yet determined |

Logs are kept outside the repo for this session only.

## 2. Confirmed player-facing issues

### High

1. **Addressing Eve traps later actions (AI off).** After "Eve, hello", typed actions go to Eve. "go north" gets generic help text and the player does not move. "I walk north" gets movement tips but no movement. Before Eve is addressed, the same "go north" works. This conflicts with the text-first rule that separates asserted actions from speech.
2. **Wrong Repository staff answer.** In Lobby A, "Lee, what forms do you have for sale?" was answered by **Aniya**, and "Lee, can I buy a display stand?" by **Anya**. A/B/C is one shared perception space, so the named NPC (Lee) should answer.
3. **New characters spawn naked with an empty inventory (D62 confirmed).** Character creation sets only `gold: 100`; no clothing, equipment or inventory is ever created. The only source of clothes is buying them at Cherished Touch. NPC side: Anya, Spectra, Daniel and Eve have appearance text but no garment or worn-item state; others have partial wardrobe modules.
4. **The Form Repository sells no forms.** `EpiRepositoryRetail.receive` (form stock) has no production caller; only QA fixtures use it. A real player's catalogue holds only the 10,000-gold chip and the 1,500-gold display stand. Records describe this as gated (D23/D25), but nothing in the game tells the player. Asked "what forms do you have for sale?", Lee replies with his greeting.
5. ~~Tits never answers ordinary speech with AI off.~~ **Retracted:** Tits does reply; the suite only failed because it required the word "register", which her current greeting does not use. It was a stale test.

### Medium

6. **Repository room navigation by text fails.** The game says "Form Display B and Reception C are directly accessible", yet "go to form display B", "go to room C", "go to the display room" and "walk to the counter" all return "No known reachable route". Only "go to the reception desk" worked.
7. **Repository entry phrasing.** At the storefront, "enter", "enter the building" and "enter the form repository" fail; only "go inside" works.
8. **Lee's native answers miss the question.**
   - "How much is a display stand?" gets deployment instructions, not the 1,500-gold price.
   - "What services do you offer?" gets his greeting.
   - "How much does cursed item removal cost?" gets "Bring the actual heels…", which assumes the player owns Erin's heels; the approved fee schedule is never given.
   - "Is there anything I can afford with 100 gold?" gets a generic reply.
9. **"Look around" inside Lobby A** returns the exterior storefront summary, not the lobby.
10. **Priya's AI remarks exceed the context limit.** With the player present as a cat at Applewood 2F, Priya's initiative lines fail with "The recorded scene exceeds the AI context limit; no request was sent" and fall back to script (pri/preeti suites).
11. **No text access to inventory or clothing.** "what am I wearing", "check my inventory" and "inventory" produce nothing useful (spoken to no one, or generic Eve help).

### Low

12. **Stale version labels.** The title-screen footer and the character-creation header say **v1.0.140**; the live build is v1.0.142. The expanded-map suite fails on this.

## 3. Repository operational status (D25/D60)

These are working from source, as recorded: storage and security (D/E), Anya's Erin-heel removal (F), Spectra's conversion (G), checkout, display stands and chips.

Still missing for a new player:
- any purchasable forms (empty display stands);
- removal for any cursed item other than Erin's heels;
- consignment and trade;
- the Reception service board;
- working text routing for rooms and named staff (items 2, 6–9 above).

## 4. Suggested fix order

1. Text routing: release the Eve/NPC channel when the input is an asserted action (item 1); route named staff across the shared A/B/C floor (item 2); accept the game's own room labels and entry phrasing (items 6–7).
2. Native answers for Lee and Tits, covering price, services, stock and removal fees (items 4, 5, 8).
3. A D62 starting-clothing proposal for owner approval (no free outfits until approved).
4. Update the 14 stale browser suites and add all 138 to the release gate.
5. Investigate the 7 unresolved suites and Priya's context size.

## 5. Fixes applied — 6 December 2026 (local, not committed or published)

| # | Issue | Fix | Files |
| --- | --- | --- | --- |
| 1 | Addressing Eve traps later actions | Typed movement, entry and look-around actions now run as Location actions even while an NPC is selected. The selected recipient (e.g. Eve) is restored afterwards, preserving the existing "travel while Eve remains selected" design. | `rebuild/hub/index.html` |
| 2 | Wrong Repository staff answer | A leading name ("Lee, …") now directs speech to that NPC when they can hear. This is a shared scene rule, so it applies game-wide. | `rebuild/hub/scene-presence.js` |
| 6–7 | Room names and entry phrasing | Navigation accepts room letters, "room C", name+letter, name parts and room aliases (counter, display room, lobby, …). "enter", "enter the building", "go in" and similar work at the Repository and Burke's. | `navigation.js`, `form-repository.js`, `text-actions-ui.js` |
| 8 | Lee's answers | Lee now states form stock (honestly: none yet, with the approved price ladder), stand/chip prices, services, removal/conversion fees and what fits the player's gold. Fee questions no longer trigger the heel-removal flow. | `form-repository.js`, `repository-removal-ui.js` |
| 9 | Lobby "look around" | Describes the current Repository room and its exits. | `index.html` |
| 10 | Priya context overflow | Oversized scenes are compacted (duplicated or reference-only detail shortened, never silently dropped) before the 10,000-character limit check. | `ai-context.js` |
| new | NPCs received a cut-off appearance | `clip(appearance,1000)` cut the JSON mid-field. NPCs now receive valid JSON with "Not applicable/specified" fields removed and any omitted fields listed. | `ai-context.js` |
| 11 | Inventory/clothing text | "check my inventory", "inventory", "what am I wearing", "am I naked" now answer and open Inventory. | `text-actions-ui.js` |
| 12 | Stale version labels | Title footer and character-creation header now read v1.0.142. | `title-screen/index.html`, `character-creation/index.html` |

New regression file: `rebuild/hub/independent-audit-fixes.test.js` (6 cases).

Test-suite updates:
- 17 browser suites no longer force-open the resistance drawer.
- The Lee suites wait for in-building travel to finish.
- The transformation-experience, charity-availability and appearance-count assertions now match deliberate game changes.

### Owner-approved follow-ups (6 December 2026)

- **D62 starting clothing — approved and implemented (owner revision, 6 Dec 20:39).** A newly created character receives an owned, worn and removable outfit, issued exactly once at creation (`rebuild/hub/starter-outfit.js`): gray T-shirt, black pants, white crew socks and white tennis shoes, plus white cotton briefs (male) or a white cotton bra and panties (female). Existing saves are not changed.
- **Quadruped limbs — corrected per owner for Pri, Preeti, Kibbles (all variants) and Dart.** Owner confirmed front limbs are forelegs, not arms. Legs now read 4 (two forelegs, two hind legs) and feet 4 paws (five toes on each front paw including the dewclaw, four on each hind; cat claws retractile, dog claws non-retractile). Arms, hands and fingers are recorded as not applicable. Body awareness maps "front paws" questions to the paw record for these bodies (`current-appearance.js`).
- **Form stock (D23/D25):** no forms were invented. Lee now tells players honestly that none are for sale.

### Regression after fixes

- **Native suite:** 3,753 checks pass, including the new audit cases.
- **Browser suites:** 118 of 138 pass, up from 110. All 20 remaining failures were failing before these fixes, and no suite that passed before now fails. This was re-confirmed after the owner-approved outfit and quadruped-limb revisions.
- **Remaining 20 failures:**
  - **Stale tests** needing selector or fixture updates: burkes-foundation, cat-narrative-frame, footwear-regressions, npc-followup, priya-cat, remote-help-presence, transformation-experience, lee-repository (aura timing), priya (old version URL), pri-appearance and preeti-appearance (now past the AI overflow; they stop on the compact cat "Revert" button, which is hidden while a contact choice is pending).
  - **Need a live AI session or Windows:** real-repair-smoke, restoration.
  - **Not yet diagnosed:** ai-context-inspection, ai-integration, charity-household, continuous-dialogue, layla-expression, tits, virus-audit.
