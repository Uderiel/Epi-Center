/* Owner-approved compensation and fabrication policy. Native callers supply actual work/sale evidence. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiBusinessEconomy=api;})(globalThis,function(){
'use strict';
const REVISION='worked-days-fabrication-1',DAY=1440;
const lowerStores=Object.freeze(['Cherished Touch','Burke\u2019s Sweets',"Burke's Sweets",'Form Repository','Pet Boutique','Daily Needs','Neko Cafe','Groceries Aplenty','Going Out of Business','Zen Shop and Spa']);
const representations=new Map();
function baseRate({venue,role='employee',actorId}={}){
 if(lowerStores.includes(venue))return ['manager','owner','owner-manager'].includes(role)?500:role==='employee'?350:null;
 if(['Technology Center','Research Center'].includes(venue))return actorId==='richard'?1500:actorId==='erin'?900:role==='employee'?750:null;
 // High-value service venues and special employment contracts require their authored adapters.
 return null;
}
function cents(n){if(!Number.isSafeInteger(n)||n<0)throw Error('A nonnegative gold-hundredths amount is required.');return n;}
function distribute(total,entries){
 cents(total);if(!Array.isArray(entries)||!entries.length)throw Error('Actual profit participants are required.');
 const ids=new Set();for(const x of entries){if(!x.id||ids.has(x.id)||!Number.isSafeInteger(x.weight)||x.weight<=0)throw Error('Profit participants need unique identities and positive weights.');ids.add(x.id);}
 const sum=entries.reduce((n,x)=>n+x.weight,0);if(!Number.isSafeInteger(sum))throw Error('Invalid profit weights.');
 const divisor=BigInt(sum),amount=BigInt(total),rows=entries.map(x=>{const product=amount*BigInt(x.weight);return {...x,amount:Number(product/divisor),remainder:product%divisor};});
 let left=total-rows.reduce((n,x)=>n+x.amount,0);
 for(const row of [...rows].sort((a,b)=>a.remainder===b.remainder?String(a.id).localeCompare(String(b.id)):a.remainder>b.remainder?-1:1)){if(!left)break;row.amount++;left--;}
 return Object.fromEntries(rows.map(x=>[x.id,x.amount]));
}
function retailSplit(total,managers,employees=[]){
 const management=[...new Set(managers||[])],staff=[...new Set(employees)].filter(id=>!management.includes(id));
 if(!management.length)throw Error('Retail management must be an actual registered payee.');
 return distribute(total,[...management.map(id=>({id,weight:4})),...staff.map(id=>({id,weight:3}))]);
}
function serviceSplit(total,manager,workers){
 const staff=[...new Set(workers||[])];if(!manager||!staff.length)throw Error('A service needs its actual manager and workers.');
 if(staff.length===1&&staff[0]===manager)return {[manager]:cents(total)};
 if(staff.includes(manager))throw Error('Mixed owner/employee service work needs an authored allocation, not duplicated shares.');
 const pool=distribute(cents(total),[{id:'management',weight:1},{id:'workers',weight:4}]);
 return {[manager]:pool.management,...distribute(pool.workers,staff.map(id=>({id,weight:1})))};
}
function registerRepresentation(id,resolver){if(!id||typeof resolver!=='function')throw Error('A native representation resolver is required.');representations.set(id,resolver);return ()=>representations.delete(id);}
function workIdentity(save,npcId,workerId=npcId,context={}){
 if(workerId===npcId)return npcId;
 // Possession, a name, prose and a costume label do not qualify. The authored route must prove the mask is WORN.
 for(const resolver of representations.values())if(resolver(save,{npcId,workerId,...context})===true)return npcId;
 return null;
}
function markWork(wallet,at,{id,workerId=id,minutes=1}={}){
 if(!id||!workerId||!Number.isSafeInteger(at)||!Number.isSafeInteger(minutes)||minutes<1)throw Error('Actual timed work and payee/worker identities are required.');
 const day=Math.floor(at/DAY);if(day<=Number(wallet.lastPaidDay??-1))return false;
 wallet.workedDays||={};const row=wallet.workedDays[day]||={day,firstWorkedAt:at,lastWorkedAt:at,workers:{},policy:REVISION};
 row.lastWorkedAt=Math.max(row.lastWorkedAt,at+minutes);row.firstWorkedAt=Math.min(row.firstWorkedAt,at);row.workers[workerId]=true;return true;
}
function settleWork(wallet,from,to,{id,rate}={}){
 if(!Number.isFinite(from)||!Number.isFinite(to)||to<=from)return null;
 if(!id||!Number.isSafeInteger(rate)||rate<0)throw Error('An approved daily rate and actual payee are required.');
 const closed=Math.floor(to/DAY)-1;if(closed<=Number(wallet.lastPaidDay??-1))return null;
 const eligible=Object.values(wallet.workedDays||{}).filter(d=>d.day>Number(wallet.lastPaidDay??-1)&&d.day<=closed&&!d.paidAt).sort((a,b)=>a.day-b.day);
 wallet.transactions||=[];wallet.lastPaidDay=closed;if(!eligible.length)return null;
 const amount=eligible.length*rate;if(!Number.isSafeInteger(amount)||!Number.isSafeInteger(Math.round(Number(wallet.gold||0)*100)+amount*100))throw Error('Salary exceeds supported account size.');
 wallet.gold=Number(wallet.gold||0)+amount;
 for(const day of eligible){day.paidAt=to;day.amount=rate;day.payee=id;}
 const receipt={id:id+'-worked-salary-'+eligible.map(d=>d.day).join('-'),kind:'salary',policy:REVISION,payee:id,workedDays:eligible.map(d=>d.day),fromDay:eligible[0].day,toDay:eligible.at(-1).day,amount};
 wallet.transactions.push(receipt);wallet.transactions=wallet.transactions.slice(-100);return {...receipt,days:eligible.length};
}
function fabricationQuote(lines,{transportFee=0}={}){
 if(!Number.isFinite(transportFee)||transportFee<0||!Number.isSafeInteger(Math.round(transportFee*100))||Math.abs(transportFee*100-Math.round(transportFee*100))>1e-7)throw Error('A valid recorded transport fee in gold hundredths is required.');
 const contents={};for(const [id,n]of Object.entries(lines||{})){if(!Number.isSafeInteger(n)||n<0)throw Error('Actual nonnegative order quantities are required.');if(n)contents[id]=n;}
 return {contents,prices:Object.fromEntries(Object.keys(contents).map(id=>[id,0])),goodsCost:0,transportFee,total:transportFee,catalogRevision:REVISION};
}
function retailLedger(host){return host.retailEconomy||={policy:REVISION,days:{},sales:{},closedDay:-1};}
function retailDay(host,day){const ledger=retailLedger(host);return ledger.days[day]||={day,grossHundredths:0,expenseHundredths:0,managers:{},employees:{},sales:[],payouts:{},settled:false};}
function recordRetail(host,{id,at,totalGold,managers}={}){
 const ledger=retailLedger(host);if(!id||!Number.isSafeInteger(at)||!Number.isSafeInteger(totalGold)||totalGold<0||!managers?.length)throw Error('An actual paid retail receipt and management identities are required.');
 if(Object.hasOwn(ledger.sales,id))return ledger.sales[id];
 const day=Math.floor(at/DAY);if(day<=ledger.closedDay)throw Error('A closed retail day cannot receive invented backdated sales.');
 const row=retailDay(host,day),amount=cents(totalGold*100);cents(row.grossHundredths+amount);row.grossHundredths+=amount;row.sales.push(id);for(const manager of managers){if(!manager)throw Error('Actual management payee required.');row.managers[manager]=true;}
 const receipt=ledger.sales[id]={id,day,totalGold,policy:REVISION,supplierHundredths:0,supplierPercent:0,profitPending:true};reservePendingTransport(host,at);return receipt;
}
function recordRetailWorker(host,at,id){const ledger=retailLedger(host),day=Math.floor(at/DAY);if(!id||!Number.isSafeInteger(at))throw Error('Actual worker and minute required.');if(day<=ledger.closedDay)return false;const row=retailDay(host,day);if(row.settled||row.allocations)return false;row.employees[id]=true;return true;}
function recordAnimalPurchase(host,{id,at,amountGold}){
 const ledger=retailLedger(host),day=Math.floor(at/DAY);
 if(!id||!Number.isSafeInteger(at)||!Number.isFinite(amountGold)||Math.abs(amountGold*100-Math.round(amountGold*100))>1e-7||amountGold<0.01||day<=ledger.closedDay)throw Error('Invalid or closed animal purchase.');
 const row=retailDay(host,day);
 if(row.settled||row.allocations)throw Error('Retail day already settled.');
 row.animalPurchases||={};
 if(Object.hasOwn(row.animalPurchases,id))throw Error('Already paid.');
 const amount=cents(Math.round(amountGold*100));
 row.animalPurchases[id]=amount;
 row.animalCostHundredths=(row.animalCostHundredths||0)+amount;
 row.expenseHundredths=cents(row.expenseHundredths+amount);
}
function recordRetailTransport(host,{id,at,amountGold}={}){
 const ledger=retailLedger(host);ledger.transportReceipts||={};if(Object.hasOwn(ledger.transportReceipts,id))return ledger.transportReceipts[id];
 if(!id||!Number.isSafeInteger(at)||!Number.isFinite(amountGold)||amountGold<0||Math.abs(amountGold*100-Math.round(amountGold*100))>1e-7)throw Error('An actual transport payment receipt is required.');
 const day=Math.floor(at/DAY),row=retailDay(host,day);if(day<=ledger.closedDay||row.settled||row.allocations)throw Error('Transport cannot be backdated into a settled retail day.');
 const amount=cents(Math.round(amountGold*100));row.expenseHundredths=cents(Number(row.expenseHundredths||0)+amount);
 return ledger.transportReceipts[id]={id,day,amountHundredths:amount,kind:'actual-transport-expense'};
}
function reserveTransport(host,{id,at,amountHundredths}={}){cents(amountHundredths);if(!id||!Number.isSafeInteger(at))throw Error('Actual freight reserve identity and minute required.');const l=retailLedger(host);l.freightReservations||={};const old=l.freightReservations[id];if(old?.paidAt!=null){if(old.amount!==amountHundredths)throw Error('A paid freight invoice cannot be repriced.');return {ok:true,duplicate:true};}if(old?.status==='reserved'&&old.amount===amountHundredths)return {ok:true,duplicate:true};const reserved=Object.entries(l.freightReservations).filter(([k,r])=>k!==id&&r.status==='reserved').reduce((n,[,r])=>n+r.amount,0);if(Math.round(Number(host.till||0)*100)-reserved<amountHundredths)return {ok:false,reason:'Insufficient actual unreserved business funds.'};const day=Math.floor(at/DAY);if(day<=l.closedDay)throw Error('Cannot create a new freight reserve in a closed day.');if(old){const prior=retailDay(host,old.day);prior.reservedTransportHundredths=(prior.reservedTransportHundredths||0)-old.amount;}const row=retailDay(host,day);row.reservedTransportHundredths=(row.reservedTransportHundredths||0)+amountHundredths;l.freightReservations[id]={id,day,amount:amountHundredths,status:'reserved',reservedAt:at};return {ok:true};}
function releaseTransport(host,id){const l=retailLedger(host),r=l.freightReservations?.[id];if(!r||r.status!=='reserved')return false;if(r.day<=l.closedDay)throw Error('A closed-day freight reserve cannot be cancelled.');retailDay(host,r.day).reservedTransportHundredths-=r.amount;r.status='released';return true;}
function payReservedTransport(host,{id,at}={}){const l=retailLedger(host),r=l.freightReservations?.[id];if(!r)return {ok:false};if(r.status==='paid')return {ok:true,duplicate:true};if(r.status!=='reserved'||Math.round(Number(host.till||0)*100)<r.amount)return {ok:false};const row=retailDay(host,r.day);host.till=(Math.round(host.till*100)-r.amount)/100;row.reservedTransportHundredths-=r.amount;row.expenseHundredths+=r.amount;r.status='paid';r.paidAt=at;if(l.freightDemands)delete l.freightDemands[id];l.transportReceipts||={};l.transportReceipts[id]={id,day:Math.floor(at/DAY),amountHundredths:r.amount,reservationDay:r.day,kind:'actual-transport-expense'};return {ok:true,amount:r.amount/100};}
function reservePendingTransport(host,at){const l=retailLedger(host);if(Math.floor(at/DAY)<=l.closedDay)return;for(const d of Object.values(l.freightDemands||{}))reserveTransport(host,{id:d.id,at,amountHundredths:d.amount});}
function settleRetail(host,at,credit){
 if(!Number.isSafeInteger(at)||typeof credit!=='function')throw Error('A completed game minute and native payout adapter are required.');
 reservePendingTransport(host,Math.max(0,at-1));const ledger=retailLedger(host),closed=Math.floor(at/DAY)-1,out=[];
 for(const row of Object.values(ledger.days).filter(x=>x.day<=closed&&!x.settled).sort((a,b)=>a.day-b.day)){
  if(!row.sales.length){row.settled=true;continue;}
  row.profitHundredths??=Math.max(0,row.grossHundredths-Number(row.expenseHundredths||0)-Number(row.reservedTransportHundredths||0));
  row.allocations||=retailSplit(row.profitHundredths,Object.keys(row.managers),Object.keys(row.employees));
  if(!row.tillDebited&&Math.round(Number(host.till||0)*100)<row.profitHundredths)throw Error('Recorded retail profit must remain funded until distribution.');
  for(const [id,amount]of Object.entries(row.allocations)){
   const receiptId='retail-profit:'+row.day+':'+id;
   if(!row.payouts[id]){credit(id,amount,{id:receiptId,day:row.day,grossHundredths:row.grossHundredths,profitHundredths:row.profitHundredths,transportHundredths:Number(row.expenseHundredths||0)-(row.animalCostHundredths||0),animalCostHundredths:row.animalCostHundredths||0,reservedTransportHundredths:Number(row.reservedTransportHundredths||0),sales:row.sales.slice(),policy:REVISION});row.payouts[id]={id:receiptId,amount};}
  }
  if(!row.tillDebited){host.till=(Math.round(Number(host.till||0)*100)-row.profitHundredths)/100;row.tillDebited=true;}
  row.settled=true;row.settledAt=at;out.push({day:row.day,allocations:{...row.allocations}});
 }
 ledger.closedDay=Math.max(ledger.closedDay,closed);return out;
}
return Object.freeze({REVISION,DAY,lowerStores,baseRate,distribute,retailSplit,serviceSplit,registerRepresentation,workIdentity,markWork,settleWork,fabricationQuote,retailLedger,recordRetail,recordRetailWorker,recordAnimalPurchase,recordRetailTransport,reserveTransport,releaseTransport,payReservedTransport,settleRetail});
});
