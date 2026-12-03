# Room D — staff operations and security

Status: owner approved the presented proposal on 2026-12-02. The systems described below are implemented locally; 560 checks across31 suites and14 phone workflows passed with zero browser errors. Evidence: work/repository-room-d/summary.json and repository-room-d-final. Room art and a playable Anya form route remain separate. Nothing published.

## Binding owner requirements

- Keep the existing Room D Standard Storage / Sublevel Access floorplan, servers, security station and stairs. Ordinary customers traverse this area under an actual specialist escort toward the downstairs consultation rooms. This does not give customers server or console access.
- Staff perform server checks. Normal indicators are green and stable; cooling maintains a relatively cool temperature. No exact temperature, failure rate or damage mechanism has been specified.
- The security station is a comprehensive multi-screen system, including shifting algorithmic clock displays, security stability, lockdown status, unauthorized-access attempts and exterior cameras covering who entered and exited.
- The console can lock down the entire facility. The authorization, actual door effects and release/escort handling must remain consistent with the existing access and service controllers.
- Show the total forms actually stored in Repository systems. Support searching/filtering/sorting by rarity, archetype, gender, species and size, using actual recorded metadata. The overview excludes detailed form-character descriptions and player-specific information.
- Ordinary storage deposits and named withdrawals remain staff-managed at Register C. The compulsory remote-acquisition transport exception remains intact. Neither console inspection nor an escort grants a new transfer route.
- Staff operations should also be available when the player genuinely operates as authorized staff, with Anya given as the owner's example. This needs a real identity/authority integration, not a name change, friendship score or ordinary escorted visitor permission.

## Existing systems to reuse

The A–G room graph already places D between the public display/reception area and E/downstairs suites. Standard Storage contains Common, Uncommon and Rare forms; E contains Epic and Legendary forms. A facility-wide total can cover both tiers without moving their contents or exposing individual ownership records.

Lee already reviews actual access logs and camera-event records, performs security/configuration/maintenance checks and applies only genuinely queued in-game updates. Quiet work yields to desk customers and actual interruptions. Extend these records and routines rather than adding a second contradictory security history.

Actual resolved entry, exit and denied-access events already provide the camera/access history. Empty history must be presented as no recorded events; do not invent visitors or footage. Cameras report observed entry/exit and apparent identities, not secret player identity or events outside their coverage.

## Approved console organization

Use four compact groups rather than a wall of buttons:

1. **System status:** server green/stable indicators, cooling status, security status and current lockdown state. A normal clean record shows no unauthorized attempts; actual denied attempts remain visible and are never overwritten to force a reassuring zero.
2. **Stored-form overview:** actual total, counts by rarity and combined filters for the requested five metadata fields. Results contain aggregate counts and classification only, without owner names, player identifiers or detailed character dossiers. Unknown metadata remains unspecified. Do not invent populated multiplayer stock while no authoritative shared-server inventory exists.
3. **Exterior cameras and access history:** timestamped actual arrivals/departures and recorded denied access. Selecting a recorded event shows its observed facts, not a newly invented incident.
4. **Facility lockdown:** an explicit staff action and an explicit release action, with actual operator, game time and reason recorded. Shifting algorithmic clocks supply the requested visual presentation without revealing access codes or creating a new player hacking mechanic.

## Approved lockdown behavior

An authorized operator at the security console can secure the facility's external access and internal secured doors. The console visibly changes to lockdown status. Staff retain controlled overrides for escorted movement and supervised exit; release restores the ordinary door rules rather than unlocking private areas to everyone.

Existing accepted services, held forms, paid receipts and credited treatment time remain recorded. Lockdown alone does not confiscate belongings, charge again, finish a procedure, create an offender or teleport staff/customers. The implementation maps every entry/exit and D–E–F/G escort path to these rules, including unpaid return/cancellation and a player already downstairs. This does not establish arrests, combat, new punishments, forced capture, remote customer control or automatic emergency triggers.

## Approved staff interactions

- **Anya: server round.** During available quiet time, inspect the existing server indicators and cooling readout, record the actual result, then return to specialist availability. A player genuinely operating with her staff authority could perform the same check. No fabricated breakdown, repair reward or customer permission follows from checking.
- **Aniya: storage reconciliation.** Compare the actual aggregate stored-form counts against Register C's real transfer receipts; note a completed review without manufacturing missing forms or changing ownership. Do not make routine work expose individual customer details to visitors.
- **Lee: security review.** Extend his existing access-log and footage review to the exterior-camera view and lockdown status. He may relay a real relevant observation to co-present staff; no invented breach or new conversation with absent colleagues.

Routine work yields to the staff member's real counter/specialist duty and current availability. Use actual movement within the recorded floorplan when a task requires a physical console; do not teleport an NPC or make a customer wait because a decorative loop cannot be interrupted.

## Implementation and verification checklist

- [x] Review the proposed lockdown/override behavior and suggested staff interactions with the owner; do not reopen binding requirements above.
- [x] Add one shared native controller for authorized status, aggregate search, cameras and lockdown/release; connect menu and explicit text actions to it.
- [x] Enforce real staff authority at the controller boundary. The current Anya NPC exists, but no owned Anya-form/player-authority adapter was found in this review; do not pretend that use case is already wired or create an unrequested full form route to hide the gap.
- [x] Connect server indicators/cooling to explicit game state; use the approved normal state without invented random failures or unapproved temperature numbers.
- [x] Query actual stored records and metadata; preserve per-player ownership/privacy and any future authoritative shared inventory boundary.
- [x] Reuse real access/footage events, including recorded denied attempts; keep the visual clocks separate from actual secret credentials.
- [x] Map lockdown across facility entry, exit and every connected secured passage; verify authorized override, supervised exit and release.
- [x] Check existing specialist escorts, active/paused services, held-form return, ordinary C deposits/withdrawals and compulsory field transport against lockdown.
- [x] Verify staff routines yield to customers and do not move absent/busy NPCs or invent repairs, incidents, transfers or rewards.
- [x] Test ordinary visitor denial, escorted visitor denial, genuine staff use, actual metadata filters, empty/real camera history, save/reload and menu/text parity through normal controls.
- [x] Report implemented, tested and published states separately; broader Repository gaps remain open.

## Source inspection

- `rebuild/hub/location-details.js`: existing Repository A–G graph, D/E security and storage classification.
- `rebuild/hub/form-repository-access.js`: real specialist/service/player/body-bound escorts, no relationship access bypass.
- `rebuild/hub/form-repository.js`: actual room movement, access/security event recording and staff presence.
- `rebuild/hub/lee-routine.js`: actual access/footage review, quiet-time maintenance and customer interruption.
- `rebuild/hub/form-storage.js`: actual stored form state, ownership, staff-managed C transfers and compulsory overflow exception.
- `docs/FORM-REPOSITORY-COMPLETION-PLAN.md`: Room D sequence and outstanding location scope.

Implemented native controller: `repository-security.js`; compact controls: `repository-security-ui.js`; normal composer/menu integration: `index.html` and `form-repository-ui.js`. Access/movement, Lee/Aniya duties, Anya’s physical quiet-time round and Spectra travel use the same actual records. Native tests: `repository-security.test.js` and `repository-security-services.test.js`; real phone checks: `work/repository-room-d/browser.cjs`. Staff player-source integration is validated using a test-only registered adapter; no live Anya acquisition/form is claimed. See the current implementation checkpoint in FORM-REPOSITORY-COMPLETION-PLAN.md.
