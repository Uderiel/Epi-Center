/* The player stays in A. The shared retail ledger owns profit distribution. */
(function(root,factory){
 const node=typeof module==='object'&&module.exports;
 const api=factory((path,key)=>node?require(path):root[key]);
 if(node)module.exports=api;else root.EpiDailyRetail=api;
})(globalThis,function(get){
'use strict';
const D=()=>get('./daily-needs','EpiDailyNeeds');
const economy=()=>get('./business-economy','EpiBusinessEconomy');
const owner=s=>get('./relationships','EpiRelationships').player(s);
const clock=s=>s.worldClock?.minutes??0;
const copy=o=>JSON.parse(JSON.stringify(o));
const prices=Object.freeze({
 'pocket-relief':14,'mini-vibrator':45,'wand-massager':75,'personal-sleeve':40,'vibrating-ring':35,
 'lubricant-everyday':12,'lubricant-sensitive':15,'lubricant-long-lasting':20,
 'homehand-male':1500,'homehand-female':1500,'tablet-spark':20,'tablet-settle':20
});
function price(p){
 if(!p)return;
 if(p.id.startsWith('bladder-chew-'))return ({1:8,5:35,10:60})[p.servings];
 for(const [prefix,gold] of [['energy-drink',12],['energy-bar',9],['jerky',10],['protein-bar',6]])if(p.id.startsWith(prefix))return gold;
 return prices[p.id];
}
function product(id){
 if(!Object.hasOwn(D().catalogue,id))throw Error('Unknown merchandise.');
 const p=D().catalogue[id];
 if(!Number.isSafeInteger(price(p))||price(p)<=0)throw Error('Item has no current price.');
 return p;
}
function onFloor(s){
 return D().inside(s)&&s.world.dailyNeeds.room==='A'&&D().availability(s).open&&!s.encounter?.active&&!s.hub?.travel;
}
function staffed(s){
 const a=s.world?.alia;
 return onFloor(s)&&D().atCounter(s)&&a?.location===D().id&&a.room==='B'&&!D().counterBusy(s);
}
function allow(s,counter=false){
 if(!onFloor(s))throw Error('Shop from the Daily Needs sales floor.');
 if(counter&&!staffed(s))throw Error('Wait for Alia at Register B or ring the chime.');
 get('./clinical-sedation','EpiClinicalSedation').assertAwake(s);
 if(!get('../combat/kibbles-form','EpiKibblesForm').capabilities(s).manipulation)throw Error('You cannot handle a purchase in this form.');
}
function edit(s,id,delta){
 const p=product(id);
 allow(s,delta>0&&p.category==='Behind Register B');
 const q=D().state(s),who=owner(s);
 if(![-1,1].includes(delta)||q.basket&&q.basket.owner!==who)throw Error('Review your own basket.');
 const n=q.basket?.items[id]??0,available=q.stock[id];
 if(!Number.isSafeInteger(n)||n+delta<0||delta>0&&(!Number.isSafeInteger(available)||n>=available))throw Error('Check the available stock.');
 const basket=q.basket??={owner:who,items:{}};
 if(n+delta)basket.items[id]=n+delta;else delete basket.items[id];
 if(!Object.keys(basket.items).length)delete q.basket;
 q.cartRevision=(q.cartRevision||0)+1;
 D().recordFloor(s,delta>0?'selection':'return',1);
 if(!q.basket)D().putDownBasket(s);
}
function clear(s){
 const q=D().state(s);
 if(q.basket?.owner===owner(s)){D().putDownBasket(s,true);delete q.basket;q.cartRevision=(q.cartRevision||0)+1;}
}
function quote(s){
 const q=D().state(s),who=owner(s),b=q.basket;
 const lines=[],revision=q.cartRevision||0;
 let total=0,count=0;
 if(b?.owner===who)for(const [id,n] of Object.entries(b.items)){
  const p=product(id),unit=price(p);
  if(!Number.isSafeInteger(n)||n<1)throw Error('Check the requested quantity.');
  lines.push({id,name:p.name,n,unit,amount:n*unit});total+=n*unit;count+=n;
 }
 const token=JSON.stringify([s.slot,who,revision,lines.map(l=>[l.id,l.n,l.unit])]);
 return {lines,total,count,token};
}
function checkout(s,token,rng=Math.random){
 // Rebuild the quote from saved counts. Apply the sale as one validated change.
 const draft=copy(s);allow(draft,true);
 const q=D().state(draft),bill=quote(draft),who=owner(draft);
 if(!bill.count||bill.token!==token)throw Error('Your basket changed. Review the current total.');
 const funds=Math.round(draft.gold*100),due=bill.total*100;
 if(!Number.isFinite(draft.gold)||!Number.isSafeInteger(funds)||!Number.isSafeInteger(due)||funds<due)throw Error('Not enough gold. Your basket is still here.');
 const permit=get('./form-minds','EpiFormMinds').allowActivity(draft,'shop-purchase',rng);
 if(!permit.allowed)throw Error(permit.messages.join(' ')||'This form cannot complete the purchase.');
 const at=clock(draft),id='daily-'+(draft.slot||1)+'-'+q.cartRevision;
 if(q.receipts?.[id]||q.retailEconomy?.sales?.[id])throw Error('That purchase is already complete.');
 const inventory=draft.inventory??={},definitions=draft.itemDefinitions??={};
 for(const line of bill.lines){
  const sku=line.id,p=product(sku),held=inventory[sku]??0,old=definitions[sku];
  if(!Number.isSafeInteger(q.stock[sku])||q.stock[sku]<line.n)throw Error(p.name+' is short on stock. Adjust your basket.');
  if(!Number.isSafeInteger(held)||held<0||!Number.isSafeInteger(held+line.n)||old&&(old.source!=='daily-needs'||old.owner!==who))throw Error('Check your inventory before paying.');
  const bot=p.category==='Domestic androids';
  definitions[sku]={id:sku,name:p.name,owner:who,source:'daily-needs',kind:bot?'domestic-android-package':'daily-needs-product',servings:p.servings,...(bot?{includesChargingStand:true}:{})};
  inventory[sku]=held+line.n;q.stock[sku]-=line.n;
 }
 const till=Math.round((q.till??0)*100)+due;
 if(!Number.isSafeInteger(till))throw Error('Register B is unavailable.');
 const receipt={id,at,owner:who,register:'B',items:bill.lines,count:bill.count,total:bill.total};
 draft.gold=(funds-due)/100;q.till=till/100;
 (q.receipts??={})[id]=receipt;q.lastReceipt=id;
 economy().recordRetail(q,{id,at,totalGold:bill.total,managers:['alia']});
 D().recordFloor(draft,'checkout',bill.count);
 clear(draft);D().afterSale(draft);
 Object.assign(s,draft);
 const handoff=D().cautious(s)?'Alia waits for you to set the coins in the tray. “Thanks! Have a lovely day.” She sets your bag and receipt down for you to collect, steps back and draws the tray toward her. '+D().wipeLine:'Alia hands you your purchase and folds the receipt.';
 return {receipt:copy(receipt),minutes:1,text:handoff+' You paid '+bill.total+' gold at Register B.'};
}
function settle(s){
 const q=s.world?.dailyNeeds;
 if(!q?.retailEconomy||q.retailEconomy.closedDay>=Math.floor(clock(s)/1440)-1)return;
 economy().settleRetail(q,clock(s),(id,amount,receipt)=>{
  if(id!=='alia')throw Error('Unknown Daily Needs manager.');
  const a=get('./alia-capabilities','EpiAliaCapabilities').state(s);
  const w=a.wallet??={gold:0};
  const records=w.profitReceipts??={};
  if(records[receipt.id])return;
  const total=Math.round(w.gold*100)+amount;
  if(!Number.isSafeInteger(total))throw Error('Check Alia’s account.');
  w.gold=total/100;records[receipt.id]={...receipt,amount};
 });
}
function restriction(s,id){return get('./combat-restoratives','EpiCombatRestoratives').restriction(s,id);}
function description(p){
 const changes=get('./combat-restoratives','EpiCombatRestoratives').effect(p.id);
 if(changes)return Object.entries(changes).map(([k,v])=>'−'+v+' '+k).join(', ')+(p.servings>1?' per chew':'');
 if(p.id==='tablet-spark')return '+20 base arousal';
 if(p.id==='pocket-relief')return 'Empty bladder · 3 min';
 if(p.category==='Domestic androids')return 'Domestic maintenance · charging stand included';
 if(p.category==='Lubricants')return 'Six uses · '+({'lubricant-everyday':'water-based','lubricant-sensitive':'fragrance-free','lubricant-long-lasting':'silicone-based'})[p.id];
 return ({'personal-sleeve':'Washable liner','mini-vibrator':'Three speeds','wand-massager':'Rechargeable · adjustable','vibrating-ring':'Two settings'})[p.id];
}
function carried(s){
 const list=[];
 for(const p of Object.values(D().catalogue)){
  const quantity=s.inventory?.[p.id];
  if(!Number.isSafeInteger(quantity)||quantity<1)continue;
  const def=s.itemDefinitions?.[p.id];
  if(def&&def.owner!==owner(s))continue;
  const remaining=(quantity-1)*p.servings+(s.dailyPackRemaining?.[p.id]??p.servings);
  list.push({...p,quantity,remaining,usable:p.category==='Restoratives'||p.category==='Behind Register B'});
 }
 return list;
}
function use(s,id){
 const item=carried(s).find(x=>x.id===id);
 if(!item?.usable||s.encounter?.active||D().locked(s)||s.hub?.travel)throw Error('Use a carried item while free to act outside combat.');
 const blocked=restriction(s,id);
 if(blocked)throw Error(blocked);
 get('./clinical-sedation','EpiClinicalSedation').assertAwake(s);
 if(!get('../combat/kibbles-form','EpiKibblesForm').capabilities(s).manipulation)throw Error('This form cannot handle the item.');
 const draft=copy(s),needs=get('./needs-consequences','EpiNeedsConsequences'),R=get('./combat-restoratives','EpiCombatRestoratives');
 const kit=id==='pocket-relief',fields=kit?{bladder:100}:R.effect(id);
 const changes=[];
 if(item.category==='Behind Register B'){
  const f=draft.forms?.[draft.activeForm],pool=f?.completedTransformation?f.resources:draft.combatResources;
  if(!Number.isFinite(pool?.arousal))throw Error('Arousal is unavailable in this form.');
  const before=pool.arousal;
  if(id==='tablet-spark')get('./arousal-effects','EpiArousalEffects').gain(draft,pool,20);
  else pool.arousal=Math.max(Math.min(before,f?.resourceFloors?.arousal??draft.resourceFloors?.arousal??0),before-fields.arousal);
  if(before!==pool.arousal)changes.push('arousal '+before+' → '+pool.arousal);
 }else{
  for(const [key,n] of Object.entries(fields)){
   const before=draft.devVitals?.needs?.[key];
   if(!Number.isFinite(before)||before<=0||!needs.applicable(draft,key))continue;
   const after=Math.max(0,before-n);
   draft.devVitals.needs[key]=after;
   delete needs.state(draft).full[key];
   changes.push(key+' '+before+' → '+after);
  }
 }
 if(!changes.length)throw Error('That item would have no effect.');
 R.takeServing(draft,item);
 if(kit){
  draft.inventory['sealed-relief-pouch']=(draft.inventory['sealed-relief-pouch']||0)+1;
  (draft.itemDefinitions??={})['sealed-relief-pouch']={id:'sealed-relief-pouch',name:'Sealed disposal pouch',owner:owner(s),kind:'waste',disposable:true};
 }
 Object.assign(s,draft);
 return {minutes:kit?3:1,text:'You use '+item.name+'. '+changes.join(', ')+'.'+(kit?' You seal the pouch for disposal.':'')};
}
return Object.freeze({description,restriction,carried,use,price,onFloor,staffed,edit,clear,quote,checkout,settle});
});
