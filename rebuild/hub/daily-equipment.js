/* Equipment issued by Daily Needs. Household jobs use the existing apartment and clock. */
(function(root,factory){
 const node=typeof module==='object'&&module.exports;
 const api=factory((path,key)=>node?require(path):root[key]);
 if(node)module.exports=api;else root.EpiDailyEquipment=api;
})(globalThis,function(get){
'use strict';
const who=s=>get('./relationships','EpiRelationships').player(s);
const now=s=>s.worldClock?.minutes||0;
const home=s=>get('./residential-display-stands','EpiResidentialDisplayStands').home(s);
const household=s=>get('./erin-household','EpiErinHousehold').state(s);
const grocery=()=>get('./grocery-flow','EpiGroceryFlow');
const gear=s=>s.world?.dailyEquipment;
const jobs=Object.freeze({sweep:'Sweep floors',dishes:'Wash dishes',laundry:'Wash and dry laundry',groceries:'Put away groceries'});
function held(s,id,category){
 const item=get('./daily-needs-retail','EpiDailyRetail').carried(s).find(x=>x.id===id&&x.category===category);
 const def=s.itemDefinitions?.[id];
 if(!item||def?.source!=='daily-needs'||def.owner!==who(s))throw Error('Carry your own purchased item first.');
 return item;
}
function transaction(s,apply){
 if(s.encounter?.active||s.hub?.travel||get('./daily-needs','EpiDailyNeeds').locked(s))throw Error('Wait until you are free to act.');
 const draft=JSON.parse(JSON.stringify(s));
 get('./clinical-sedation','EpiClinicalSedation').assertAwake(draft);
 if(!get('../combat/kibbles-form','EpiKibblesForm').capabilities(draft).manipulation||
    !get('./erin-restoration','EpiErin').hands(draft)||
    get('./sleeping-contact','EpiSleepingContact').sleeping(draft,who(draft)))throw Error('You need to be awake and able to handle the controls.');
 const state=draft.world.dailyEquipment??={serial:0,units:[]};
 const result=apply(draft,state);
 Object.assign(s,draft);
 return result;
}
function list(s){return (gear(s)?.units||[]).filter(u=>u.owner===who(s));}
function install(s,sku){
 return transaction(s,(d,state)=>{
  const p=held(d,sku,'Domestic androids'),room=home(d);
  if(!room)throw Error('Set up the charging stand inside an accessible residence in Applewood, Unit 3C.');
  const permit=get('./form-minds','EpiFormMinds').allowActivity(d,'furnishing');
  if(!permit.allowed)throw Error(permit.messages.join(' '));
  household(d);
  const id='homehand-'+ ++state.serial;
  state.units.push({id,owner:who(d),sku,name:p.name+' #'+state.serial,stand:room,job:null});
  if(!--d.inventory[sku])delete d.inventory[sku];
  return {id,minutes:3,text:p.name+' is paired with its charging stand in '+room.name+'. Take the controller under Items.'};
 });
}
function pack(s,id){
 return transaction(s,(d,state)=>{
  const u=list(d).find(unit=>unit.id===id);
  if(!u||home(d)?.key!==u.stand.key)throw Error('Return to the room with your charging stand.');
  if(u.job)throw Error('Wait for the Homehand to dock.');
  const def=d.itemDefinitions?.[u.sku],count=d.inventory[u.sku]??0;
  if(def?.kind!=='domestic-android-package'||def.owner!==u.owner||!Number.isSafeInteger(count)||count<0)throw Error('Check the original package record.');
  d.inventory[u.sku]=count+1;
  state.units.splice(state.units.indexOf(u),1);
  return {sku:u.sku,minutes:3,text:'Your Homehand and its stand are packed together.'};
 });
}
function laundryItems(s,h){
 return {...h.items,...Object.fromEntries(Object.entries(s.playerClothing?.items||{}).filter(([,v])=>v.owner===who(s)))};
}
function command(s,id,key){
 return transaction(s,(d,state)=>{
  const unit=list(d).find(u=>u.id===id);
  if(!unit||!home(d))throw Error('Use your Homehand controller inside Unit 3C.');
  if(!Object.hasOwn(jobs,key))throw Error('Unknown household job.');
  if(unit.job)throw Error('Finish the current job first.');
  if(state.units.some(u=>u.job?.key===key))throw Error('Another Homehand is already doing that job.');
  const h=household(d),job={key,started:now(d)};
  let duration=10;
  if(key==='dishes'){
   job.count=h.kitchen.dirty;
   if(!Number.isSafeInteger(job.count)||job.count<1)throw Error('The sink is already clean.');
   duration=Math.ceil(job.count/2);
  }
  if(key==='laundry'){
   const items=laundryItems(d,h);
   job.load=Object.keys(items).filter(k=>items[k].location==='hamper');
   if(!job.load.length)throw Error('The hamper is empty.');
   if(h.laundry.cycle!=='empty'||[...Object.values(items),...Object.values(d.playerClothing?.items||{})].some(i=>i.location==='machine'))throw Error('Empty the washer first.');
   for(const k of job.load)items[k].location='machine';
   Object.assign(h.laundry,{cycle:'loaded',operator:id});
   duration=43;
  }
  if(key==='groceries'){
   const bag=grocery().adopt(h.groceries,'erin').bags.find(b=>b.location==='household-entry'&&b.lines.every(l=>l.kind==='food'&&Object.hasOwn(h.kitchen.stock,l.id)));
   if(!bag)throw Error('No delivered grocery bag is waiting at the entrance.');
   job.bag=bag.bagId;
   duration=grocery().PUT_AWAY_MINUTES;
  }
  job.due=now(d)+duration;unit.job=job;
  return {minutes:0,text:jobs[key]+' · '+duration+' min. Your Homehand will return to its stand afterward.'};
 });
}
function finish(s,h,u){
 const j=u.job;
 if(j.key==='sweep')h.lastSweptAt=j.due;
 if(j.key==='dishes')h.kitchen.dirty=Math.max(0,h.kitchen.dirty-j.count);
 if(j.key==='laundry'){
  if(h.laundry.operator!==u.id||h.laundry.cycle!=='loaded')return 'Washer already handled.';
  const items=laundryItems(s,h);
  for(const k of j.load)if(items[k]?.location==='machine'){
   items[k].condition='clean';delete items[k].soiling;
  }
  Object.assign(h.laundry,{cycle:'clean',operator:u.owner});
  return 'Clean laundry ready in the washer.';
 }
 if(j.key==='groceries'){
  const bag=h.groceries.bags.find(b=>b.bagId===j.bag&&b.location==='household-entry');
  if(!bag)return 'The delivery was already moved.';
  grocery().putAway(h.groceries,'erin',{bagId:j.bag,consumerId:u.id,at:j.due,apply:lines=>{
   const stock={...h.kitchen.stock};
   for(const l of lines){
    if(l.kind!=='food'||!Object.hasOwn(stock,l.id)||!Number.isSafeInteger(l.quantity)||l.quantity<1||!Number.isSafeInteger(stock[l.id]+l.quantity))throw Error('Check the delivered groceries.');
    stock[l.id]+=l.quantity;
   }
   Object.assign(h.kitchen.stock,stock);
  }});
 }
 return jobs[j.key]+' complete.';
}
function tick(s){
 if(!gear(s)?.units?.length)return;
 for(const u of list(s)){
  if(!u.job||u.job.due>now(s))continue;
  const h=s.world.applewood?.household;
  if(!h)continue;
  u.last={at:u.job.due,text:finish(s,h,u)};
  u.job=null;
 }
}
const devices=Object.freeze({
 'mini-vibrator':{levels:['Low','Medium','High']},
 'wand-massager':{levels:['Low','Medium','High','Max'],rechargeable:true,allowSilicone:true},
 'personal-sleeve':{levels:['Manual'],washable:true},
 'vibrating-ring':{levels:['Low','High'],rechargeable:true}
});
function compatible(sku,lube){
 return Object.hasOwn(devices,sku)&&(['lubricant-everyday','lubricant-sensitive'].includes(lube)||
   (lube==='lubricant-long-lasting'&&!!devices[sku].allowSilicone));
}
function settings(s,sku){
 // One saved state per physical device, even when the inventory row is stacked.
 return gear(s)?.accessories?.[sku]||[];
}
function accessory(s,sku,index,action,level=0,lube=''){
 return transaction(s,(d,state)=>{
  const p=held(d,sku,'Personal devices'),model=devices[sku];
  if(!model||!Number.isSafeInteger(index)||index<0||index>=p.quantity)throw Error('Choose a carried device.');
  const all=state.accessories??={},units=all[sku]??=[];
  const unit=units[index]??={uses:0};
  if(action==='charge'&&model.rechargeable&&unit.uses>0){
   unit.uses=0;return {minutes:10,text:'The charge indicator turns green.'};
  }
  if(action==='wash'&&model.washable&&unit.uses){
   unit.uses=0;return {minutes:1,text:'The liner is clean and ready.'};
  }
  if(action!=='use'||!Number.isSafeInteger(level)||!model.levels[level])throw Error('Choose an available setting.');
  if(model.rechargeable&&unit.uses>=6)throw Error('Recharge the device first.');
  if(model.washable&&unit.uses)throw Error('Wash the liner first.');
  if(lube){
   if(!compatible(sku,lube))throw Error('That lubricant is incompatible with this device.');
   get('./combat-restoratives','EpiCombatRestoratives').takeServing(d,held(d,lube,'Lubricants'));
  }
  const f=d.forms?.[d.activeForm],pool=f?.completedTransformation?f.resources:d.combatResources;
  const result=get('./arousal-effects','EpiArousalEffects').gain(d,pool,5*(level+1)+(lube?2:0));
  if(!(result.delta>0))throw Error('No change possible. Supplies were left untouched.');
  unit.uses++;unit.level=level;
  return {minutes:1,text:'Arousal '+result.before+' → '+result.after+'.'};
 });
}
return Object.freeze({jobs,devices,compatible,list,settings,accessory,install,pack,command,tick});
});
