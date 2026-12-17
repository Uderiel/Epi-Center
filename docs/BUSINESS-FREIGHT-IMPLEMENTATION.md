# Approved universal business freight — local implementation

The pricing and replenishment decisions were already approved on4December2026. Owner resumed implementation on5December2026;no new fee,quantity,trigger or delivery-time interview was needed. Actual code inspection found the unfinished paths:Sal’s orders required a manual quote and Burke’s new unquoted counted deliveries defaulted to zero transport. This implementation closes those paths. Prior spoken completion claims are not evidence of this work.

## Shared policy and lifecycle

`business-freight.js` implements the approved formula:10gold per store/address/calendar-day batch,+2per combined rounded-up crate-equivalent,+1per additional distinct confirmed nonempty order. Packaging is small1/50crate,standard1/10,bulky1,pallet4crates;unclassified packages default standard. Supplier catalogue units are the counted shipped packages;no invented conversion to arbitrary bulk-pack sizes. Empty/cancelled orders,retries and amendments do not create another order fee. Amendments keep identity and stop at the previous-day shipping cutoff. Separate businesses,addresses or order days do not share a fictitious shipment.

Actual business funds reserve transport before profit payout. `business-economy.js` records each reserve and any pending demand. Later actual sales protect that pending amount before distribution. At real receipt,the same reserved funds pay the invoice once and become an expense against the original reserve;there is no second deduction from the next day’s profits. Owner salary,player funds and retail prices remain separate. Shared deterministic hundredth-gold allocation apportions one batch invoice across actual payer accounts by unrounded freight load.

Order/quote/arrival/authorized receiving/stock receipt remain distinct. Insufficient funds cannot create inventory or raid personal accounts. Funding a previously unfunded order on a later day schedules the actual next-day service from that funding;it does not invent an earlier shipment. Scheduled deliveries wait for a real authorized receiver. Exact idempotent receipts and rollback protect funds and stock across reloads and failed stock callbacks.

## Current consumers

- **Pet Boutique:** dog snacks retain initial50,target50,trigger5,price5. At five remaining,actual Sal orders45small packages:one crate,one order,12gold freight. The order reserves12from actual business cash before profit. Native weekday manager at the entrance receives only after next-day arrival;travel,sleep,breaks and security incidents block receiving. Same-day sales can amend the same order to restore the target without creating another order/fee. Frozen shipments deliver their actual confirmed packages;later sales do not manufacture extra stock.
- **Burke’s:** actual21:30courier counts and next06:00cadence remain. Consumables and base cosmetics submitted that day consolidate into one batch while stock remains in its actual separate store/preparation records. The established courier’s key and delivery-only authority receive the shipment;Tits need not be invented awake at06:00. Base cosmetics still require Tits’s existing finishing job before retail sale. One missing coffee supply and one base cosmetic create two confirmed orders/one crate:13gold combined freight,one actual invoice.
- **Other stores:** no new replenishment schedule,inventory,shipment or supplier is invented for stores with no authored physical orders. Existing separate personal groceries retain pickup/normal/instant delivery and bag/put-away rules;they are not next-day business freight.

## Future stores and migration

Future applicable stores register actual account,order-authority,receiving and stock-plan adapters with `registerBusiness`. The package table,formula,batching,reserve-before-profit,atomic receipts and `tickAll` lifecycle are inherited. The shared game clock invokes the lifecycle automatically;there is no new per-store delivery loop or fee approval. The stock-plan callback uses the existing transaction engine and cannot complete payment while its stock effects fail.

Previously paid receipts and explicitly quoted pending fees remain unchanged. Old unquoted pending orders adopt the shared rule when actual authority/funds permit;new orders cannot override the approved formula with arbitrary manual quotes. Existing quoted legacy amounts reserve/pay their same actual fee without repricing. No old wage/profit receipt or owner/player balance is reset to fund a delivery.

## Evidence and next existing boutique item

Verified locally:423 native checks across32 available suites and30 desktop/phone browser checks;no uncaught browser errors. Three absent standalone suites are excluded. The corrected future-store funding path uses the actual reservation time rather than delaying an already-funded shipment. Actual source-stable receipt and counts:`work/business-freight/verification-summary.json`. Native cases cover formula,combined rounding,cutoff/amend/cancel,different addresses/days,insufficient funds,clock/receiver guards,multiple payers,reserve-to-expense accounting,rollback,reloads,Sal’s actual checkout and future lifecycle. Real desktop/phone tests use register quote/pay controls,actual next-day game time,receipt/reload and the courier/future-store paths. No paid model calls,owner saves or publication.

Next is wiring the already-priced pet name tag into real boutique stock/checkout,including Priya’s existing purchase path. Its price is already6gold in `priya-cat.js`;do not propose another price. Names/front-owner/reverse are already established. The pending proposal adds opening stock50and actual shared sale/custody/restock wiring;it does not redo ownership,collar or fitting rules. See PET-BOUTIQUE-NAME-TAG-PROPOSAL.md.
