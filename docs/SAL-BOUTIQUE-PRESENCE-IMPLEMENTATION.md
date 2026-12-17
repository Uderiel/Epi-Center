# Sal sales-floor/register presence — local implementation

Owner approved: Sal normally works the sales floor actively pitching customers, moves to the register to take payment, and keeps the bat under the register. Existing character, map65 and originalA–Hsheet remain the source. This component is not completion of the entire boutique or Sal's whole life.

## Implemented player flow

- During actual staffed weekday10:00–18:00 availability, enter from the existing Pet Boutique map tile intoA. Public routes areA↔D↔B. C and the sublevel retain reference descriptions but require an arranged service; no service access is invented.
- Sal is a registered scene actor with the full recorded appearance/voice and all12 relationship fields. Look at Sal and actual NPC-channel conversation are available while physically nearby. A native sales pitch occurs once per player/visit without points, repeated gifts or fabricated purchases.
- Ask Sal to meet at the register, by control or native text. He startsA→D→B,one actual minute per doorway; he is not remotely available from another room or while moving. Reload midway retains his destination,request ownership and remaining route.
- Return to browsing sends himB→D→A. Leaving the visit clears the register request. The bat remains under the register and unequipped; this increment does not retrieve it or start a fight.
- The establishedweekday08:45departure,65minute Wet Lily→boutique commute,10–18shift and18:10departure use actual district edges and interior entry. Baseline initialization does not create past attendance,wealth or fulfilled work. Weekendsoff means no invented Sal/otherstaff weekend coverage. Full meals,needs,optionaloutings,staffhandover and home life remain unfinished.
- Shop reference hours now match the later explicit owner decision: weekdays24h,weekends09–17. Admission also requires actual staff; these hours do not spawn Trixie/Terrence. Exit remains available after closing. Body,formdecision,encounter,roomroute and physicalhearing guards remain shared.
- `sal-character.js`, `sal.js`, `pet-boutique.js` and `pet-boutique-ui.js` feed the actual hub. Optional registered-actor context in ai-context supplies Sal's bounded current position/activity/request state. Private rebellion/Countess lore is excluded from public appearance and constrained in his own dossier.

## Verification and limits

Current acceptance:work/sal-boutique-presence/verification-summary.json.173namednative checks across8suites;12dedicateddesktop/phone checks plus10shared actualroster checks. Tests use isolated saves,no owner save,paid model call or publication. Native/browsers cover actual controls,NPC composer,proactivepitch,roomtravel,midroute reload,exit,originalbody/encounter guards,unavailablehours,realcommute,existingcombatresources and separateplayerrecords. They do not claim live-provider prose quality.

No checkout,stock,till,payroll/profit settlement,new gifts,adoption,boarding,grooming,treatment,breeding,lifecycle or autonomous-chip service is added. Register request means Sal reaches a counter; it does not pretend payment happened. The old5gold snack prototype is unchanged. Full counter commerce is a later complete slice using the approved shared economy,not an implied source of free stock or fake revenue.

## Retained initial test failures

The first native test used nonexistent packet.state instead of the actual JSON scene; corrected only the test after inspecting the packet. A requested scene-presence.test.js was not a real repository suite; its missing-module log is retained and excluded from totals. Existing npc-social-response suite was used. Initial browser selector matched both live panel and drawer; scoped to the actual opened drawer. The composer uses actionInput and the existing submit button. A review also found proactive pitching initially missing; actual once-per-visit pitch was added and regression-tested before acceptance. These are not presented as preexisting game defects or concealed passing runs.
