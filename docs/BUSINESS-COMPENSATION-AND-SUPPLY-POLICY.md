# Shared business compensation and fabricated supplies — owner3December2026

Status: owner decisions approved; existing native implementation locally verified, unpublished. Sal’s NPC authoring resumes after this economic increment. Nothing in this increment is published; tests use isolated saves. Historical paid receipts remain unchanged.

## Current rules

- **Base pay:** system funded, distinct from profit distributions; never deducted from the owner's personal money. Pay only days actually worked; no base pay on days off. This supersedes the earlier passive/calendar-day interpretation, including owning a shop without working that day. A recorded actual work interval qualifies its represented NPC identity; a break or partial cover does not erase it. Mere possession of a mask does not qualify.
- **Lower-value stores:** Cherished Touch, Burke's Sweets, Form Repository, Pet Boutique, Daily Needs, Neko Cafe, Groceries Aplenty, Going Out of Business, Zen Shop and Spa. Employee base **350 per worked day**. **Owner/manager base500per worked day, explicitly confirmed by the owner.** This resolves the earlier half-versus1000spoken mismatch; do not reopen it. Employee350likewise confirmed.
- **Technology/Research:** Richard1500per worked day; Erin900(the owner's800was immediately corrected); ordinary staff750, including named Nadia/Priya/Michael and others. Owner also said “David”; recover actual roster identity rather than invent a new actor or silently rename a character. Universal role rule can cover real ordinary staff independently of that spoken name.
- **Clubs:** manager1500per worked day plus applicable revenue share; employee rates may differ under venue-specific rules. Do not silently rewrite existing approved casino/indenture arrangements.
- **Craft Ink and Piercings:** owner identifies Nancy as manager/working owner. Earlier general shop/service baseline1000/700 exists; latest owner direction puts higher-value intrinsic services outside automatic low-tier pay; exact rates need their venue review. No new NPC actor is spawned by this record. Nip Tuck Cosmetics is the existing mapped cosmetic-business name; owner referred to it as Nip-Tight.

## Profit: two arrangements, not one accidental universal split

1. **Ordinary retail:** after daily base payroll is processed independently, distribute actual retail profit to management and employees. Manager gets a slightly larger **individual** cut than each employee. The owner approved four shares per manager and three per eligible employee. With Sal, Trixie and Terrence this is40/30/30; with different headcounts the same weights divide one conserved pool. Actual paid transport is deducted before distributing retail profit; system-funded wages remain separate.
2. **Employee-performed services:**80percent of actual earnings to the worker(s),20percent to management for providing the location. An owner doing the work keeps100percent of those earnings. No duplicated manager cut/second employee commission. Shared-job distribution and retail transactions must be tied to actual recorded work/sales; wages do not debit the owner's wallet.

## Zero goods cost and transport

Only on Time warehouse uses an owner-authored fabricator: program the customer's order, fabricated goods appear on a pallet, then delivery transports them. **Fabricated-goods procurement cost is zero.** Keep the actual delivery/transport fee; a fixed transport charge is acceptable, but no new numerical fee is invented here. The prior Charity65percent supplier/35percent retained-sales model is superseded for this design.

This removes supplier goods cost, not customer retail prices or actual inventory/custody/delivery. Preserve quotes, discounts, finite stock where actually authored, order IDs and actual fulfillment. No immediate infinite inventory follows from a fabricator. At implementation identify every affected merchandise/household warehouse line; direct fabrication supply must not quietly retain its old goods charge. Ordinary consumer retail purchases remain retail purchases. Outstanding supplier payable and old paid receipts require an explicit safe migration: preserve history and never invent retroactive profits, blanket refunds or copied money. Open transport/delivery charges remain separately traceable.

## Local implementation and verification scope

Existing native adapters cover Charity and Tits500on actual worked days; Erin900with her existing weekend multiplier and separate autonomous agreement; Richard1500and Nadia, Daniel and Priya750. Household wage destinations remain private; no NPC salary debits player funds. The actual locked Charity mask wearer qualifies Charity’s day and credits Charity’s account. The player’s existing agreed compensation remains independent. The undisclosed future Tits likeness quest is deferred.

Charity and Burke replenishment goods cost0; actual orders, stock, receiving, configured transport fees and repeat/reload guards remain. No new standard delivery-fee amount is approved. A five-gold charge in an isolated test is test data, not a production price or coffee-delivery surcharge.

Charity and Burke paid retail checkout feed day-end profit settlement. Repository stock checkout feeds the same4:3policy; completed paid removal/conversion jobs distribute80percent to Anya/Spectra and20percent to the Repository management account. The personal allocation of that management pool between co-managers is not invented. Pending/paused/unpaid services do not distribute fees, and repeating completion cannot pay twice. System salary and sales profit have distinct receipts/accounts.

Current verification:3765native checks/293suites and45browser checks, source stable; `work/shared-compensation/verification-summary.json`, receipt `shared-economy-current-native-browser`. D55remains open for unbuilt venues, bespoke higher-value rates and later actual employee adapters; this increment does not instantiate them. No publication was requested for this policy block.

## Player-facing economy objective — owner-confirmed

The goal is to give **players meaningful reasons to earn and save gold**, through useful/desirable goods, services, resources and aspirational purchases. It is not to drain NPC owners’ or employees’ wallets or add goods-production costs to manufacture scarcity. Salaries and profit distribution support a functioning world; NPC expense attrition is not the target. Existing retail prices still matter for the player's purchases. Zero fabricated procurement cost and separate system-funded base wages remain authoritative.

Compare total eligible player income—including actual commissions/profit/bonuses, not just salary—with the value and time-to-afford of actual products. Example, before additional earnings/expenses: an existing1500gold display stand takes5worked days at350or2atErin900. More lucrative authored work/form eligibility can accelerate access. Do not automatically increase prices, add arbitrary money drains or change mastery/rarity merely from this comparison.

### Retail allocation — owner approved

Give management4shares and each employee3shares, drawn from the same actual retail-profit pool among eligible workers. With Sal and2employees:40percentSal,30percentTrixie,30percentTerrence. With1employee:4/7management,3/7employee. With3employees:4/13management and3/13eachworker. This preserves management's slightly larger individual cut across headcounts; exact eligibility/partial-day treatment and cent rounding must use existing payroll/accounting contracts. The80/20service-work rule is separate and remains unchanged. Owner confirmed the exact proposal: “Yes, that matches. Done.”
