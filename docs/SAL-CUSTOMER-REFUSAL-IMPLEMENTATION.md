# Sal declined purchases — approved and locally implemented

Owner said “Agreed” to the single proposed behavior:one smart-ass quip and one final pitch;after another decline,let the customer browse or leave,no discount. This is an existing character/work behavior,not a new relationship-template field.

## Actual behavior

- Native expressed purchase refusals while speaking locally to Sal use per-player/per-visit saved state. First refusal consumes the final pitch;second changes state to browsing. Subsequent refusals do not restart that pitch. A new visit is a new interaction.
- The player composer resolves this native outcome before the optional AI conversation path. Current bounded AI context also states whether the final pitch is used or browsing was chosen. No remote or speechless response,private thought,hypothetical question or third-party quote is treated as a live purchase refusal. A plain no to a newer dating discussion is not hijacked as a purchase refusal.
- At the counter,a second refusal cancels that player's pending register request;Sal physically returnsB→D→A rather than completing a sale. Ordinary refusal changes no gold,inventory,relationship score,bat equipment or combat resources. It grants no discount and starts no fight.
- Actual heard-event receipts prevent reprocessing the same event. JSON reload retains first/second refusal state. Existing source-authored initial greeting is not repeated in the same visit.

## Verification

work/sal-customer-refusal/verification-summary.json:121native cases across5suites;12dedicated desktop/phone checks plus10shared roster checks. Dedicated actualcomposer checks cover firstno,actualreload,secondno,nofurtherpitch,unchangedfunds/inventory/score/equipment and actualcurrentcontext. AI priority is tested with an instrumented guard;this does not claim paid/live-provider prose acceptance. No owner save,paid call or publication. Checkout,prices/stock beyond the retained prototype and other staff/services remain incomplete.

The first syntax check caught an invalid increment expression in a newly written optional receipt ID;corrected before running the native/browser acceptance. No failed syntax run is counted as passing.
