# Pet Boutique — nurse care bot

## Owner-approved equipment and duties

One business-owned nurse care bot is stored and charged at a charging station in Room G,the treatment room. It provides overnight observation,required emergency medical aid/intervention,and calls a staff member in an emergency. Trixie’s existing daytime shifts remain unchanged;no separate night attendant is added. Apartment layouts/interiors remain deferred D10.

## Current runtime

`trixie-care-bot.js` adds the saved bot,Room G station,actual-patient observation records,medical-event records,finite native emergency-procedure dispatcher and staff-call records. The actual Room G description and existing treatment controls display the equipment and current availability. The existing work clock ticks observation while Trixie follows her real route home and sleeps.

Admission requires a recorded completed overnight treatment,its actual patient in Room G and an operational bot/station. Sterilization additionally requires its real sedation record. Observation credits actual consecutive game-clock minutes while the patient/body/bot remain available. Power loss,absence or a changed body pauses that progress. An unobserved time gap gets no invented credit. Crossing midnight records a night boundary;it does not discharge the patient. Checkout cannot bypass an open observation stay.

Resolved native medical events produce one emergency record and staff call. A known zero current Health pool also raises one critical-health alert for the actual observed patient. An unavailable bot retains a pending call until operational again. An outgoing call is distinct from an acknowledged call and actual staff arrival. No call teleports staff or silently changes the approved work schedule.

Registered native medical procedures validate their actual resources and apply their actual results once per event/procedure. The bot dispatches applicable authored procedures without requiring the player to perform its care. Missing resources retain a pending reason. Recording an alert never fabricates recovery. Specific production medical protocols and resources still require design;QA procedures are used to test the finite executor.

Read-only AI context includes current equipment and only the actual interacting patient’s own observation/emergency facts. Reloads preserve the same equipment,conditions,calls,observed time and one-time interventions. No free replacement bot,medical supplies,battery capacity/drain,clinical effect or apartment is inferred.

## Verification

Current response/discharge/portrait integration passes243named native cases across16suites,54full desktop/phone checks,and4additional current RoomA browser checks after the latest case-design amendment. No uncaught browser errors. Proof:work/trixie-nurse-bot-approved/verification-summary.json. The exact approved portrait pixels match the generated original. Tests use actual actors,room routes,clock,emergency wake/arrival,09:00review,reports and real Sal checkout on Trixie’s day off. Clinical effects/resources and clearance criteria are explicit QA fixtures,not production medicine/dose/reproductive effects. Native tests cover the real primary and backup clinic routes without teleporting staff. Earlier iteration failures and fixture corrections remain in their logs. No owner saves,paid calls or publication.

## Owner-approved response,discharge and checkout rules

### Emergency escalation

The bot contacts Trixie first and calls Sal as backup if Trixie cannot respond. It continues monitoring and providing the actual required authored aid while a responding staff member travels to Room G. Staff answers,departure and arrival are recorded separately. Actual emergency calls may interrupt off-duty routines;ordinary overnight observation does not create a night shift.

### Routine discharge

At09:00 the following morning,the bot reviews the patient’s actual condition and overnight record. If suitable for release,it records clearance and prepares the case report for Trixie’s next shift. Unresolved medical concerns keep clearance pending and trigger staff contact. This is not confinement;leaving affects actual observation rather than inventing locked doors or form restrictions.

### Report and checkout

The saved report lists actual treatment,observation,interventions and alerts. Cleared patients settle their existing package invoice at register B with an actual on-duty cashier. No extra payment or completed staff review is created by reading the report. Specific discharge criteria depend on the treatment effects still to be authored.

The owner approved these response/discharge/checkout rules. Runtime now wakes/dispatches an actually capable Trixie or Sal,records answers and actual clinic arrivals,and uses their real timed routes. At09:00after admission,the bot runs the actual authored treatment-specific clearance assessment. Missing medical criteria or unresolved concerns keep clearance pending;actual concerns contact staff. A cleared case gets one report and existing package invoice;Sal can handle actual register checkout on Trixie’s day off. Report delivery to Trixie is recorded on her next actual staffed shift. No production medical criteria,effect,medicine,dose or sedation is inferred;clearance execution is tested with explicit QA medical protocols. The exact owner-approved nurse portrait is displayed in Room G.
