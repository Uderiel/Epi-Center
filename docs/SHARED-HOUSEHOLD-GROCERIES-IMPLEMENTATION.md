# Approved shared household groceries and Sal personal pantry

Owner approved the Sal food collection and explicitly required Erin's existing acquisition/storage rule across all applicable current and future households. Additional owner directions establish Richard's attendant as the default put-away worker, optional self-service, and Charity's receiving through couriers/helpers followed by her own put-away when available.

The shared kernel is `rebuild/hub/grocery-flow.js`; real accounts, catalogues, physical permissions and routines connect through `household-groceries.js`. Standard orders arrive after eight game minutes; instant delivery adds three gold; actual store pickup takes one minute. Every method leaves bags. A separate four-minute put-away adds actual contents to stock. Existing authored scheduled deliveries keep their own cadence and already paid legacy bags/orders are adopted without another payment. New quotes snapshot quantities and prices; receipts prevent duplicate payment, pickup or stock additions on reload.

## Actual applicable stores

| Household | Actual stock and funds | Receiving/put-away |
| --- | --- | --- |
| Erin | Existing kitchen, household-controller gold | Existing kitchen controls; physical store pickup; four-minute put-away. Autonomous sandbox keeps its existing account mapping. |
| Nadia | Existing food/care stock and her wallet | Computer order, real route for pickup, native hall/kitchen put-away. Dart's food uses this same store. |
| Richard | Existing food/care/maintenance stock and his wallet | Existing attendant purchase queue, arrival bags, attendant's separate hall task. Optional owner put-away remains available in a suitable room. |
| Priya | Existing pantry and earned personal payroll account | Recognized-home-visit request controls, physical pickup, native kitchen put-away. No invented opening balance. |
| Charity | Existing personal food/care stock and her wallet | Existing scheduled courier supplies or authorized helper pickup; bags remain unavailable until she is free to store them in D. No shopping trip assigned to Charity. |
| Sal | Approved 52-unit finite pantry and his actual wallet | Native at-home order interface, real district pickup route, separate at-home put-away. No player access to an unbuilt apartment. |

Sal starts with six burritos, four ready meals, two small pizzas, four snack bags, four cheese portions, four salami portions, six beers, six sugary drinks, four patties, four sausages and eight buns. Initialization is once only; depletion and saved stock persist. Personal stock is separate from the boutique's dog snacks, till and business freight.

Actual pickup places a household-owned bag in its collector's inventory. Helpers need authorization from the present owner; collection requires the actual store; handover requires co-presence and actual carried custody. Put-away cannot remotely take a bag from another carrier. Richard can deposit his collected bags at home for the attendant.

## Future consumers and actual interface

`registerHousehold` requires an existence predicate, real resolver/account/stock/permission adapter, home location and actual physical routine driver. Missing lifecycle registration is rejected. New registrations are discovered by shared controls and the live clock automatically drives their services and timed put-away. Native conformance tests exercise a future household without adding it to a hardcoded list. The development verifier now runs `scripts/audit-household-groceries.cjs` before its suites. The existing section6 dietary/storage authoring baseline specifies this contract; no new NPC template section was added.

Controls use the existing Location/Accessible Rooms interfaces, including the separate apartment panels. Native owners retain their existing work/visit priorities. New location/actor modules still need their authored catalogue, account, physical permissions and real route; the shared factory does not invent those facts. Commercial shop sales stock, office supplies and actors without authored personal pantries are not fabricated into new households.

## Verification and limits

Current acceptance: `work/shared-groceries/verification-summary.json`. Failed development logs are retained. The native suites cover paid/empty/absent/replay/legacy flows, all six consumers, the future lifecycle, actual Sal district travel, Charity helper custody, existing salaries/routines and shared dialogue/relationship regressions. Desktop and phone checks exercise actual controls and reloads, plus native Sal, Richard-attendant and Charity routine completion in the browser. Erin's store/home test positions are explicit isolated QA fixtures; those checks do not claim a fully simulated player journey.

This completes the approved finite-pantry/shared grocery integration component. It does not complete Sal's full character, actual cooking/serving/cleanup, private home interior, grill, shower or laundry. Those facility-dependent jobs remain under D65. No new venues, home access, visits, served meals or catch-up barbecues were created. Existing initial stock is not permission to grant future refills. The separate approved business next-day freight engine remains unfinished/paused; its delivery formula is not substituted for the personal-household 8-minute/+3-gold policy. No publication, paid AI calls or owner saves were used.

Next existing-template proposal: `SAL-GIFTING-PROPOSAL.md`.
