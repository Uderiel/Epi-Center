/* Approved rarity pricing and resale mathematics. No custody/stock/payment is changed here. */
(function(r,f){const a=f(typeof module==='object'&&module.exports?require('./repository-pricing'):r.EpiRepositoryPricing);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiRepositoryCommercePricing=a;})(globalThis,function(P){
'use strict';
const BUYOUT_PERCENT=50,COMMISSION_PERCENT=10;
function amount(n,{zero=false}={}){if(!Number.isSafeInteger(n)||n<(zero?0:1))throw Error('Use an approved whole-gold amount.');return n;}
function buyout(baseGold){return Number(BigInt(amount(baseGold))*50n/100n);}
function listing(baseGold){amount(baseGold);const commission=Number((BigInt(baseGold)*10n+99n)/100n);return {baseGold,commission,sellerProceeds:baseGold-commission,listingFee:0,unsoldWithdrawalFee:0};}
function settlement(baseGold,buyerTotal=baseGold){const terms=listing(baseGold);amount(buyerTotal,{zero:true});if(buyerTotal>baseGold)throw Error('Use the actual discounted buyer total, not an unauthored markup.');const tillDelta=buyerTotal-terms.sellerProceeds;return {...terms,buyerTotal,tillDelta,requiredTill:Math.max(0,-tillDelta)};}
function trade(purchaseTotal,tradeBaseGold){amount(purchaseTotal,{zero:true});const credit=buyout(tradeBaseGold),balance=purchaseTotal-credit;return {purchaseTotal,tradeCredit:credit,playerPays:Math.max(0,balance),shopPays:Math.max(0,-balance)};}
function rarity(rarity,kind='form'){if(!['form','cursed-item'].includes(kind))throw Error('Choose form or cursed-item merchandise.');const baseGold=kind==='form'?P.formBasePrice(rarity):P.cursedItemBasePrice(rarity);return {rarity,kind,baseGold,buyout:buyout(baseGold),tradeCredit:buyout(baseGold),...listing(baseGold)};}
return Object.freeze({BUYOUT_PERCENT,COMMISSION_PERCENT,buyout,listing,settlement,trade,rarity});
});
