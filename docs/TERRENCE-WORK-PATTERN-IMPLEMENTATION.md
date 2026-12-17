# Terrence approved work pattern — local implementation

Owner approved9December2026:Wednesday–Friday10–18,Saturday/Sunday09–17,lunch13–13:30,Monday/Tuesdayoff. This supersedes the Mon–Fri/weekends-off proposal.

terrence-schedule.js reads the actual Monday-first game clock. Exact shift/lunch boundaries and duration guards reject off-day work,overlapping lunch and running past closing. Existing boutique information panels show the posted hours. Both existing AI scene-assembly paths read Terrence-specific schedule context without adding state or treating a planned shift as actual presence. The clothing custody controller does not own scheduling.

The module creates no actor,commute,home,salary,appointment or grooming result. Full personal daily rhythm and physical movement remain existing unfinished sections. The posted hours are information,not proof the unimplemented grooming service is available. No publication or paid calls/owner saves.

## Clock-path defect found and corrected

Full-client clock testing exposed an existing error in the local,unpublished pet-enrichment component:an expired play job could remain queued for shared tick cleanup while autonomous Dart tried to start another session. The stale job caused a current-session exception and stopped the clock action. The autonomous guard now yields while a job remains queued;it never overwrites the job or bypasses elapsed-play costs/rewards. The shared tick remains the completion authority. A native regression reproduces the exception before the fix and passes afterward. This is not evidence that the publicv143Claude release introduced that local component defect.

## Verification

901native checks pass across58existing/relevant suites,including the two new Terrence component suites and narrow play regression. The runner explicitly excludes the eight pre-existing missing test-file names recorded in its receipt;this is not full-game acceptance.76browserchecks pass:18work-window/UI/clock/reload/provider checks,20wardrobe checks,and38catalogue/play/feeding/diet checks acrossdesktop/phone. No uncaught browser errors. Current scripts/inline code/module paths pass syntax/path checks. Source hashes and original failure logs are retained in work/terrence-schedule/verification-summary.json and its directory. Browser actor context is explicitly synthetic;no naturally encountered Terrence or full routine is claimed.
