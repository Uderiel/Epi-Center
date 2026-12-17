/* Private earned wages for real, timed office work. No inferred attendance or player debit. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./business-economy'):root.EpiBusinessEconomy);if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiNPCPayroll=api;})(globalThis,function(P){
'use strict';
const implemented=new Set(['richard','nadia','daniel','priya']);
const wallets=new Map();
function registerWallet(id,resolver){if(!implemented.has(id)||typeof resolver!=='function')throw Error('A real employee account adapter is required.');wallets.set(id,resolver);}
function account(save,id,at){
 if(!implemented.has(id))throw Error('This employee has no native payroll adapter.');
 save.world||={};save.world.businessEconomy||={schema:1,payroll:{}};const all=save.world.businessEconomy.payroll||={};
 const row=all[id]||={payee:id,policy:P.REVISION,wallet:{gold:0,lastPaidDay:Math.floor(at/P.DAY)-1,transactions:[]}};
 return row.wallet;
}
function flush(save,id,at){
 const pending=save.world?.businessEconomy?.payroll?.[id]?.wallet;
 // Payroll cannot load/activate an optional home controller or change a character's routine.
 if(!pending||!pending.gold||!wallets.has(id))return 0;
 const target=wallets.get(id)(save),amount=pending.gold,before=Number(target.get());
 if(!Number.isFinite(before)||before<0||!Number.isSafeInteger(Math.round((before+amount)*100)))throw Error('Invalid private wage destination.');
 target.set(before+amount);pending.gold=0;pending.transactions.push({kind:'personal-account-transfer',at,amount,payee:id});return amount;
}
function tick(save,id,{at,working,venue='Technology Center',role='employee'}={}){
 if(!Number.isSafeInteger(at)||!implemented.has(id))throw Error('Actual native employee and game minute are required.');
 const rate=P.baseRate({venue,role,actorId:id});if(rate===null)throw Error('This role has no approved base pay.');
 if(!working&&!save.world?.businessEconomy?.payroll?.[id])return null;
 const wallet=account(save,id,at);
 if(working)P.markWork(wallet,at,{id,workerId:id});
 const receipt=P.settleWork(wallet,at-1,at,{id,rate});flush(save,id,at);return receipt;
}
function balance(save,id,at){const pending=account(save,id,at).gold;return pending+(wallets.has(id)?Number(wallets.get(id)(save).get()):0);}
return Object.freeze({tick,balance,account,registerWallet,flush});
});
