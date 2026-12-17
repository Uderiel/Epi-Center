/* Worked-day manager income; historical receipts and private accounts are retained. */
(function(r,f){const a=f(typeof module==='object'&&module.exports?require('./business-economy'):r.EpiBusinessEconomy);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiOwnerIncome=a;})(globalThis,function(P){
function mark(wallet,at,options){return P.markWork(wallet,at,options);}
function settle(wallet,from,to,{id,rate=500}={}){return P.settleWork(wallet,from,to,{id,rate});}
return Object.freeze({mark,settle});});
