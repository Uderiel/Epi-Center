/* Finite Daily Needs stock and paid inventory are the only sources for these two visits. */
(function(root,factory){
 const node=typeof module==='object'&&module.exports;
 const api=factory((path,key)=>node?require(path):root[key]);
 if(node)module.exports=api;else root.EpiDailyFatigue=api;
})(globalThis,function(get){
'use strict';
const shop=()=>get('./daily-needs','EpiDailyNeeds');
const retail=()=>get('./daily-needs-retail','EpiDailyRetail');
const rel=()=>get('./relationships','EpiRelationships');
const house=()=>get('./charity-household','EpiCharityHousehold');
const store=()=>get('./cherished-touch','EpiCherishedTouch');
const effects=()=>get('./combat-restoratives','EpiCombatRestoratives');
const now=s=>s.worldClock?.minutes||0;
function relief(needs,id){
 const amount=effects().effect(id);
 const before=needs.fatigue;
 for(const k of ['fatigue','hunger'])if(amount[k]&&Number.isFinite(needs[k]))needs[k]=Math.max(0,needs[k]-amount[k]);
 return before-needs.fatigue;
}
function regular(s,a,r,time){
 const stop=r.dailyNeeds;
 if(!stop||stop.departedAt!=null||s.world?.burkesSweets?.staff!==a||s.world.burkesSweets.bathroomRoutine?.workReturn!==r||
    r.stage!=='daily-needs'||a.location!==shop().id||!a.enteredVenue||time!==now(s)||time<=stop.arrivedAt||time>r.due)return;
 if(stop.receipt){
  if(stop.consumedAt==null&&time>stop.paidAt&&a.inventory?.[stop.sku]>0){
   if(!--a.inventory[stop.sku])delete a.inventory[stop.sku];
   stop.recoveryApplied=relief(a.needs,stop.sku);
   stop.consumedAt=time;stop.purchaseStatus='consumed';
   a.activity='Finishing '+stop.purchasedItems[0]+' before work';
  }
  return;
 }
 if(time>=r.due)return;
 if(a.eveningPlan?.mode!=='nightlife'||!(a.needs?.fatigue>0)){stop.purchaseStatus='rested';return;}
 const D=shop(),R=retail();
 if(!D.serveRegular(s)){stop.purchaseStatus='unavailable';return;}
 const q=D.state(s),wallet=a.wallet,funds=Math.round(wallet?.gold*100);
 const options=Object.values(D.catalogue).filter(p=>effects().effect(p.id)?.fatigue>0&&Number.isSafeInteger(q.stock[p.id])&&q.stock[p.id]>0);
 const p=options.find(x=>Number.isSafeInteger(funds)&&funds>=100*R.price(x));
 if(!p){stop.purchaseStatus=options.length?'insufficient funds':'sold out';return;}
 const price=R.price(p),id='tits-fatigue-'+stop.arrivedAt;
 if(q.receipts?.[id]||q.retailEconomy?.sales?.[id])return;
 const till=Math.round((q.till??0)*100)+price*100,held=a.inventory?.[p.id]??0;
 if(!Number.isSafeInteger(till)||!Number.isSafeInteger(held+1)||held<0)return;
 const line={id:p.id,name:p.name,n:1,unit:price,amount:price};
 get('./business-economy','EpiBusinessEconomy').recordRetail(q,{id,at:time,totalGold:price,managers:['alia']});
 (q.receipts??={})[id]={id,at:time,owner:'npc:tits',register:'B',items:[line],count:1,total:price};
 q.stock[p.id]--;q.till=till/100;wallet.gold=(funds-price*100)/100;
 (wallet.transactions??=[]).push({id,at:time,kind:'daily-needs',amount:-price,sku:p.id});
 (a.inventory??={})[p.id]=held+1;
 Object.assign(stop,{receipt:id,sku:p.id,paidAt:time,purchasedItems:[p.name],goldSpent:price,purchaseStatus:'paid'});
 a.activity='Buying '+p.name+' at Register B';
 D.recordFloor(s,'regular checkout',1);
 D.afterSale(s);
}
// Bind the favor to the player, even if their appearance changes between visits.
function request(s){
 const R=rel(),saved=R.peekRecord(s,'charity')?.memory?.dailyFatigue;
 if(saved)return saved;
 const who=R.player(s);
 for(const [key,m] of Object.entries(s.world?.charity?.conversations||{})){
  if(m.fatigueRequestAt==null)continue;
  if(key.startsWith('['+JSON.stringify(who)+',')||(!who.includes('|')&&key.startsWith(who+'|')))return {askedAt:m.fatigueRequestAt};
 }
 return null;
}
function present(s){
 const C=store(),H=house();
 return C.inside(s)&&C.charityPresent(s)&&H.duty(s)===H.NPC&&!s.encounter?.active&&!s.hub?.travel;
}
function ask(s){
 if(request(s)||!present(s))return false;
 rel().record(s,'charity').memory.dailyFatigue={askedAt:now(s)};
 return true;
}
function choices(s){
 const help=request(s);
 if(!help||help.resolvedAt!=null||!present(s))return [];
 const player=rel().player(s),receipts=Object.values(s.world?.dailyNeeds?.receipts||{}).reverse();
 const wallet=house().state(s).wallet;
 const result=[];
 for(const p of retail().carried(s)){
  if(!effects().effect(p.id)?.fatigue||s.itemDefinitions?.[p.id]?.source!=='daily-needs'||s.itemDefinitions[p.id].owner!==player)continue;
  const sale=receipts.find(r=>r.owner===player&&r.register==='B'&&r.items.some(i=>i.id===p.id&&i.n>0));
  const price=sale?.items.find(i=>i.id===p.id)?.unit;
  if(Number.isSafeInteger(price)&&price>0)result.push({id:p.id,name:p.name,receipt:sale.id,price,canPay:wallet.goldHundredths>=price*100});
 }
 return result;
}
function savedServing(h,at){
 const item=h.fatigueSupplies?.[0],actor=h.actor;
 if(!item||actor.sleeping||!(actor.needs.fatigue>=effects().effect(item.id).fatigue))return;
 item.recovery=relief(actor.needs,item.id);item.usedAt=at;h.fatigueSupplies.shift();
 h.lastFatigueServing=item;
}
function handover(s,sku,mode){
 if(!['reimburse','decline'].includes(mode))throw Error('Choose whether to accept reimbursement.');
 const d=JSON.parse(JSON.stringify(s)),R=rel(),item=choices(d).find(p=>p.id===sku);
 if(!item)throw Error('Bring one purchased energy drink or energy bar to Charity while her request is open.');
 if(!get('../combat/kibbles-form','EpiKibblesForm').capabilities(d).manipulation||!get('./erin-restoration','EpiErin').hands(d))throw Error('You need to be able to hand Charity the item.');
 get('./clinical-sedation','EpiClinicalSedation').assertAwake(d);
 const paid=mode==='reimburse',h=house().state(d),wallet=h.wallet,at=now(d);
 if(paid&&!item.canPay)throw Error('Charity cannot cover the price yet. You can come back later.');
 const who=R.player(d),amount=paid?item.price:0,bonus=paid?3:6;
 const help={...request(d),resolvedAt:at,player:who,sku,receipt:item.receipt,mode,amount,bonus};
 const event=R.event(d,'charity','daily-fatigue','first-request',{delta:bonus});
 if(!event.applied)throw Error('That request has already been fulfilled.');
 if(paid){
  const balance=Math.round(d.gold*100)+amount*100;
  if(!Number.isSafeInteger(balance))throw Error('Check your gold balance.');
  d.gold=balance/100;wallet.goldHundredths-=amount*100;
  wallet.transactions.push({kind:'fatigue-reimbursement',at,recipient:who,receipt:item.receipt,amount:-amount});
 }
 effects().takeServing(d,shop().catalogue[sku]);
 if(h.actor.needs.fatigue>0)help.recovery=relief(h.actor.needs,sku);
 else (h.fatigueSupplies??=[]).push({id:sku,receivedAt:at,receipt:item.receipt});
 R.record(d,'charity').memory.dailyFatigue=help;
 Object.assign(s,d);
 const thanks=paid?'“Here’s the '+amount+' gold you spent. Thank you for making the trip.”':'“You’re sure? That’s very kind of you. Thank you.”';
 return {amount,delta:event.delta,text:'You give Charity one '+item.name+'. '+thanks+' '+(help.recovery?'She takes a moment to enjoy it.':'She puts it aside for later.')+' Relationship +'+event.delta+'.'};
}
return Object.freeze({regular,request,ask,choices,savedServing,handover});
});
