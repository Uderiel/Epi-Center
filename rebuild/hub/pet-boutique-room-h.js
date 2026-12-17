/* Room H uses the same identities and clock as G. Only a defined pair policy
   can author an outcome. Viewing matches is always read-only. */
(function(root, factory) {
 const api=factory((path,key)=>typeof module==='object'&&module.exports?require(path):root[key]);
 if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiBoutiqueRoomH=api;
})(globalThis,function(get){
'use strict';
const SHOP='Pet Boutique', STORE='business:pet-boutique', PRICE=300, DURATION=180, RESET=10;
const pets=()=>get('./pet-boutique-animals','EpiBoutiqueAnimals'),
 bays=()=>get('./pet-boutique-habitats','EpiBoutiqueHabitats'),
 boarding=()=>get('./pet-boutique-boarding','EpiBoutiqueBoarding'),
 clinical=()=>get('./clinical-effects','EpiClinicalEffects'),
 hours=()=>get('./trixie-schedule','EpiTrixieSchedule'),
 who=s=>get('./relationships','EpiRelationships').player(s),
 now=s=>s.worldClock?.minutes||0, peek=s=>s.world?.boutiqueRoomH,
 here=(s,room)=>s.hub?.location===SHOP&&s.world?.petBoutique?.inside&&s.world.petBoutique.room===room;
const habitats=Object.freeze({
 dogs:'Grassy meadow, open run, shaded banks and shallow stream',
 cats:'Sheltered garden, warm shelves and climbing ledges with multiple exits',
 rabbits:'Soft meadow with burrows and covered runs',
 gerbils:'Deep bedding, sheltered nesting areas and tunnels',
 hamsters:'Deep burrowing substrate with separate hides',
 mice:'Nesting chambers, deep bedding and covered tunnels',
 birds:'Planted flight space with sheltered perches and shallow baths',
 snakes:'Species-matched terrain, sheltered retreats and warmth gradients',
 lizards:'Species-matched rock or planted cover, warm ledges and climbing space',
 turtles:'Species-matched water access, dry resting areas and cover',
 fish:'Submerged transfers with matching water conditions and a planted tank or pond'
});
const fixtures=Object.freeze({entrance:'E',doorWidth:3,vestibule:[4,4],chamber:[12,12,6],adaptive:true,retreats:2,
 description:'An offset entrance screens a recessed habitat panel and service cupboard. A twelve-metre-square chamber expands around two sheltered retreats with separate water and resting areas. The floor, daylight, air, water and scents adapt together. No observation window or recording feed.'});
function initialLinens(){
 return Object.fromEntries(Array.from({length:32},(_,i)=>{
  const id='room-h-rest-cover-'+(i+1);
  return [id,{id,kind:'linen',owner:STORE,holder:STORE,condition:'clean',location:SHOP+':H',storageSpot:'professional-clean-linen'}];
 }));
}
function state(s){
 s.world||={};
 return s.world.boutiqueRoomH||={schema:1,owner:STORE,stock:{scent:30,cleaning:40},linens:initialLinens(),sequence:0,requests:{},receipts:{},resetUntil:0};
}
function requireThat(ok,reason){if(!ok)throw Error(reason);}
function publicState(s){
 const q=peek(s),b=q?.active;
 return !b?(q?.resetUntil>now(s)?'Resetting':'Available'):b.enteredAt!=null?'Occupied':'Reserved';
}
function context(s){
 return {room:'Breeding Room',status:publicState(s),priceGold:PRICE,minutes:DURATION,
  rule:'Adult same-species pairs including forms start at 30% before Room G effects at completion. Private, escort only. Dogs and cats 45 game days, rabbits 30, all others 25.'};
}
// A defined chance alone allows a projection, never a paid booking.
const youngNames={hamsters:['Pup','pups'],mice:['Pup','pups'],birds:['Chick','chicks'],
 snakes:['Hatchling','hatchlings'],lizards:['Hatchling','hatchlings'],turtles:['Hatchling','hatchlings'],fish:['Fry','fry']};
const litterRules=Object.freeze({
 ...Object.fromEntries(pets().stockTypes.filter(t=>youngNames[t.category]).map(t=>{
  const [label,plural]=youngNames[t.category];
  return [t.key,{category:t.category,templateId:t.template.id,days:25,max:4,label,plural,group:t.count>1}];
 })),
 dogs:{days:45,max:6,label:'Puppy',plural:'puppies'},
 cats:{days:45,max:5,label:'Kitten',plural:'kittens'},
 rabbits:{days:30,max:4,label:'Kit',plural:'kits'},
 gerbils:{days:25,max:4,label:'Pup',plural:'pups',species:'Mongolian gerbil'}
});
function baseChance(types){
 return types[0]===types[1]&&Object.hasOwn(litterRules,types[0])?0.30:undefined;
}
const policies=new Map();
function registerPair(policy){
 requireThat(policy?.id&&Array.isArray(policy.species)&&policy.species.length===2&&policy.species.every(Boolean)&&
  Number.isFinite(policy.baseline)&&policy.baseline>=0&&policy.baseline<=1&&policy.terms?.trim()&&
  typeof policy.compatible==='function'&&typeof policy.resolve==='function','A complete pairing and lifecycle policy is required.');
 const key=JSON.stringify([...policy.species].sort());
 requireThat(!policies.has(key),'This pair already has a policy.');
 const baseline=baseChance(policy.species);
 requireThat(baseline===undefined||policy.baseline===baseline,'The lifecycle policy must use the approved species odds.');
 policies.set(key,Object.freeze({...policy}));
}
// The settlement fixes the parents, birth time and inheritance rolls once.
// Future clock ticks only deliver the saved litter, even after a long time jump.
function parent(p){
 const body=p.record.appearance||p.record.livingProfile?.body||p.record.body||{};
 const coat=p.appearance||body.coat||body.fur||body.markings||p.record.personalization?.coat;
 return {key:p.key,name:p.name,ownerId:p.owner,participant:p.participant,species:p.species,
  coat:typeof coat==='string'?coat:null,temperament:typeof p.temperament==='string'?p.temperament:null};
}
function litter({id,at,result,pair}){
 if(!result.conceived)return {id,status:'no-conception'};
 const dam=pair.find(p=>p.sex==='female'),sire=pair.find(p=>p.sex==='male');
 const parents=[parent(dam),parent(sire)],rule=litterRules[speciesKey(dam)];
 const count=1+Math.floor(Math.random()*rule.max);
 const dueAt=at+rule.days*1440;
 const planned=Array.from({length:count},(_,i)=>{
  const [a,b]=Math.random()<0.5?parents:[parents[1],parents[0]];
  return {id:id+'-young-'+(i+1),name:rule.label+' '+id.slice(7)+'-'+(i+1),
   category:dam.category,...(rule.templateId?{templateId:rule.templateId}:{}),sex:Math.random()<0.5?'female':'male',
   traits:[{from:a.key,value:a.coat||a.species},{from:b.key,value:b.temperament||b.species}]};
 });
 return {id,status:'expecting',conceivedAt:at,dueAt,parents,planned};
}
for(const [category,rule] of Object.entries(litterRules)){
 registerPair({id:category+'-litter-v1',species:[category,category],baseline:baseChance([category,category]),
  terms:rule.days+' game days to delivery · 1–'+rule.max+' '+rule.plural+'. A pregnant form stays equipped until birth. Parent ownership is recorded. No automatic sale.'+
   (rule.group?' Established companions travel together and stay beside the private habitat.':
    category==='gerbils'?' Bonded gerbils travel together. Each companion stays in a separate adjoining burrow.':
    category==='rabbits'?' Bonded rabbits travel together. The companion stays in an adjoining sheltered burrow.':''),
  compatible:pair=>pair.every(p=>speciesKey(p)===category),resolve:litter});
}
// The owner of a form can differ from its wearer. Only a Boutique match
// substitutes the paying customer for the non-shop side of the selection.
function pickOrder(ownerIds,payer,firstPick){
 const owners=[...new Set(ownerIds)];
 if(owners.length===1)return owners;
 if(owners.includes(STORE))return [payer,STORE];
 if(!owners.includes(firstPick))return [];
 return [firstPick,owners.find(o=>o!==firstPick)];
}
function orderFor(r){
 return pickOrder(r.ownerIds,r.payer,r.firstPick);
}
function assign(child,owner){
 child.owner=owner;
 child.ownerIds=[owner];
 child.allocationPending=false;
}
function remaining(q,life){
 return life.offspringIds.map(id=>q.offspring[id]).filter(k=>k.allocationPending);
}
function nextOwner(q,life){
 const left=remaining(q,life);
 if(!left.length||!life.order?.length)return null;
 return life.order[(life.offspringIds.length-left.length)%life.order.length];
}
// A human chooses any available youngster. The shop takes the first remaining
// identity in birth order. The last child has only one possible destination.
function automaticPicks(q,life){
 while(life.order?.length){
  const owner=nextOwner(q,life),left=remaining(q,life);
  if(!owner||(owner!==STORE&&left.length>1&&life.order.length>1))return;
  assign(left[0],owner);
 }
}
function pick(s,id,childId){
 const r=own(s,id),q=peek(s),life=q.receipts[id]?.result?.lifecycle;
 requireThat(here(s,'A')&&r.status==='completed'&&life?.status==='delivered','Choose from a delivered litter at the counter.');
 const child=remaining(q,life).find(c=>c.id===childId);
 requireThat(child&&child.appointmentId===id,'Choose an unassigned newborn from this litter.');
 requireThat(nextOwner(q,life)===who(s),'It is not your turn to choose.');
 assign(child,who(s));
 automaticPicks(q,life);
}
// Older two-owner appointments did not record a first pick. Neither owner
// receives priority unless both confirm the same choice.
function agreeFirst(s,id,firstPick){
 const r=own(s,id),q=peek(s),life=q.receipts[id]?.result?.lifecycle,me=who(s);
 requireThat(here(s,'A')&&life?.parents&&!life.order?.length&&!orderFor(r).length&&
  r.ownerIds.includes(me)&&r.ownerIds.includes(firstPick),'First pick is already settled or unavailable.');
 const votes=life.firstPickVotes||[];
 life.firstPickVotes=votes.filter(v=>v.by!==me).concat({by:me,firstPick});
 if(r.ownerIds.every(o=>life.firstPickVotes.some(v=>v.by===o&&v.firstPick===firstPick))){
  life.order=pickOrder(r.ownerIds,r.payer,firstPick);
  if(life.status==='delivered')automaticPicks(q,life);
 }
}
function migratePicks(q){
 if(q.pickVersion)return;
 for(const receipt of Object.values(q.receipts)){
  const life=receipt.result?.lifecycle;
  if(!life?.parents||life.order)continue;
  life.order=orderFor(q.requests[receipt.id]);
  if(life.status==='delivered')automaticPicks(q,life);
 }
 q.pickVersion=1;
}
function startPregnancy(s,r,data,dam){
 data.order=orderFor(r);
 const q=peek(s);
 const info={active:true,appointmentId:r.id,conceivedAt:data.conceivedAt,dueAt:data.dueAt};
 dam.record.pregnancy=info;
 (q.expecting||={})[r.id]={dueAt:data.dueAt,formId:dam.form?(s.activeForm||s.form.id):null,animalId:dam.form?null:dam.id};
}
// Birth is day one. Derive age from the saved birth minute, never from time
// spent in the shop, and never reset it on assignment or handover.
function growth(child,at){
 const day=1+Math.floor(Math.max(0,at-child.bornAt)/1440);
 const stage=day>=60?'adult':day>=30?'juvenile':day>=15?'young':'newborn';
 return {day,stage,eligible:day>=15,mature:day>=60};
}
function grow(s,q,at){
 if(!q.offspring||at<q.nextGrowthAt)return;
 let next=Infinity;
 for(const child of Object.values(q.offspring)){
  const {day,stage,mature}=growth(child,at);
  child.status=stage;
  if(!mature)next=Math.min(next,child.bornAt+(day<15?14:day<30?29:59)*1440);
 }
 if(Number.isFinite(next))q.nextGrowthAt=next;
 else q.nextGrowthAt=Number.MAX_SAFE_INTEGER;
}
function related(s,p,o){
 const children=peek(s)?.offspring;
 if(!children)return false;
 const a=children[p.id],b=children[o.id];
 return a?.parents.includes(o.key)||b?.parents.includes(p.key)||
  !!(a&&b&&a.parents.some(key=>b.parents.includes(key)));
}
function deliver(s,q,at){
 for(const [id,entry] of Object.entries(q.expecting)){
  if(at<entry.dueAt)continue;
  const life=q.receipts[id].result.lifecycle;
  const body=entry.formId?s.forms?.[entry.formId]:pets().peek(s)?.animals[entry.animalId];
  if(life.status!=='expecting'||body?.pregnancy?.appointmentId!==id)continue;
  life.order??=orderFor(q.requests[id]);
  const children=q.offspring||={};
  life.offspringIds=life.planned.map(child=>{
   children[child.id]={...child,bornAt:entry.dueAt,appointmentId:id,parents:life.parents.map(p=>p.key),
    ownerIds:[],owner:null,allocationPending:true,status:'newborn'};
   return child.id;
  });
  automaticPicks(q,life);
  delete q.nextGrowthAt;
  delete life.planned;
  life.status='delivered';
  life.deliveredAt=entry.dueAt;
  body.pregnancy.active=false;
  body.pregnancy.deliveredAt=entry.dueAt;
  delete q.expecting[id];
 }
 if(!Object.keys(q.expecting).length)delete q.expecting;
}
function families(s){
 const q=peek(s);
 if(!q)return [];
 return Object.values(q.receipts).filter(x=>q.requests[x.id]?.owners.includes(who(s))&&x.result?.lifecycle?.parents)
  .map(x=>{
   const l=x.result.lifecycle;
   return {id:x.id,parents:l.parents.map(p=>p.name),status:l.status,dueAt:l.dueAt,
    order:l.order||orderFor(q.requests[x.id]),next:l.status==='delivered'?nextOwner(q,l):null,
    vote:l.firstPickVotes?.find(v=>v.by===who(s))?.firstPick,
    children:(l.offspringIds||[]).map(id=>q.offspring[id])};
  });
}
function kindOf(species){
 const profile=pets().speciesProfile(species);
 if(profile)return profile.category;
 const v=String(species||'').toLowerCase();
 if(/\b(dog|canine|german shepherd)\b/.test(v))return 'dogs';
 if(/\b(cat|feline|domestic shorthair|domestic longhair)\b/.test(v))return 'cats';
 if(/\b(mouse|mice)\b/.test(v))return 'mice';
 return Object.keys(habitats).find(k=>new RegExp('\\b'+k.replace(/s$/,'')+'s?\\b').test(v));
}
function formProfile(s){
 const f=s.forms?.[s.activeForm||s.form?.id];
 if(!f?.completedTransformation)return null;
 const body=f.appearance||f.body||f.livingProfile?.body||{};
 const species=f.species||body.species||f.livingProfile?.species||(s.activeForm==='kibbles'?'German Shepherd':body.build);
 const category=Object.hasOwn(habitats,f.category)?f.category:kindOf(species)||kindOf(f.bodyType||f.livingProfile?.bodyType);
 if(!category)return null;
 const age=String(body.age||'').trim();
 const adult=f.reproductive?.mature??f.adult??body.adult??(s.activeForm==='kibbles'||/^(?:young )?adult\b/i.test(age));
 return {species,category,adult:adult===true,body};
}
// The same animal record is checked before clinical intake and private appointments.
function eligibilityIssue(p){
 if(!['male','female'].includes(p.sex))return 'The animal’s sex is unconfirmed.';
 if(p.adult!==true)return 'Adult status must be confirmed for this animal.';
 if(p.record.reproductive?.reproductive===false)return 'No compatible reproductive function is recorded.';
 return '';
}
function identity(s,id){
 if(id&&id===currentForm(s)){
  const target=clinical().recipient(s),f=target.record,profile=formProfile(s);
  requireThat(profile&&target.kind==='form'&&target.key===id,'Choose an active animal form.');
  const {species,category,adult,body}=profile;
  return {id,key:id,form:true,record:f,owner:f.ownerId||who(s),participant:who(s),name:f.personalization?.name||target.name,
   species,category,sex:target.sex,age:body.age,adult,size:body.build||body.height,temperament:f.temperament};
 }
 const a=pets().peek(s)?.animals[id],p=a&&pets().definition(s,id);
 requireThat(a&&p&&a.owner&&(a.owner===STORE?a.status==='available':a.status==='owned'),'The selected animal is unavailable.');
 return {id,key:'animal:'+id,record:a,name:a.name,owner:a.owner,species:p.species,category:p.category,appearance:p.appearance,age:p.ageDays?'Day '+p.ageDays:p.ageMonths+' months at intake',
  sex:p.sex,adult:a.reproductive?.mature??(p.stage==='adult'),size:p.size,temperament:p.temperament};
}
function currentForm(s){
 const id=s.activeForm||s.form?.id;
 return id&&s.forms?.[id]?.completedTransformation?'form:'+who(s)+':'+id:null;
}
function speciesKey(p){
 return pets().stockType(p)?.key||'unlisted:'+String(p.species).toLowerCase().trim();
}
function card(p){return {id:p.id,name:p.name,category:p.category,species:p.species,age:p.age,size:p.size,sex:p.sex,adult:p.adult,temperament:p.temperament,form:!!p.form,shop:p.owner===STORE};}
function roster(s){
 const rows=[];
 for(const a of Object.values(pets().peek(s)?.animals||{})){
  if(a.roomHId||a.handler||a.owner!==STORE&&a.owner!==who(s)&&!a.breedingListed)continue;
  if(a.owner===STORE?a.status!=='available':a.status!=='owned')continue;
  if(!a.collectionReceiptId||identity(s,a.id).adult)rows.push(card(identity(s,a.id)));
 }
 const f=currentForm(s);
 if(f)try{rows.unshift(card(identity(s,f)));}catch{/* Other active bodies are not candidates. */}
 return rows;
}
// Read the exact G recipient key at the outcome minute, even for a future slot.
function treatment(s,p,at){
 const effects=clinical().modifiers(s,p.key,at);
 const channel=p.sex==='female'?'fertility':'virility';
 return {effects,channel,factor:effects[channel]};
}
function health(s,p,at){
 const r=p.record,n=r.reproductive||{},input=treatment(s,p,at),m=input.effects;
 const issue=eligibilityIssue(p);
 requireThat(!issue,issue);
 requireThat(!m.sterilized&&!n.sterile&&n[p.sex==='male'?'virility':'fertility']!==0,'A sterile or non-reproductive body cannot be booked.');
 requireThat(!n.pregnant&&!r.pregnancy?.active,'A current pregnancy prevents booking.');
 requireThat(!Object.values(s.world?.trixieWork?.cases||{}).some(c=>(c.recipientKey===p.key||!p.form&&c.animalId===p.id||p.form&&!c.animalId&&c.ownerId===p.participant)&&!['closed','cancelled'].includes(c.status)),'Finish treatment and clearance first.');
 requireThat(!r.incompatible&&!r.recovering&&!r.sedated,'This participant is unavailable.');
 return input;
}
function pairing(s,ids,at){
 requireThat(ids.length===2&&ids[0]!==ids[1],'Choose two different participants.');
 const pair=ids.map(id=>identity(s,id)),[a,b]=pair,types=pair.map(speciesKey).sort(),policy=policies.get(JSON.stringify(types));
 requireThat(a.category===b.category&&habitats[a.category]&&(types[0]===types[1]||policy),'These species are incompatible.');
 if(a.category==='rabbits')requireThat(!pair.some(p=>p.sex==='male'&&p.owner===STORE&&!p.form),'Bring a male rabbit or use a compatible active form.');
 const inputs=pair.map(p=>health(s,p,at));
 requireThat(a.sex!==b.sex,'The selected pair does not have complementary reproductive functions.');
 for(const [p,o] of [[a,b],[b,a]]){
  requireThat(!related(s,p,o)&&!p.record.closeRelatives?.includes(o.id),'Known close relatives cannot be paired.');
  requireThat(!p.record.incompatibleWith?.includes(o.id),'The pair is incompatible.');
 }
 const baseline=baseChance(types)??policy?.baseline;
 requireThat(baseline!==undefined,'Preview only. Conception odds and offspring terms are pending for this pairing. No payment taken.');
 const chance=Math.min(1,baseline*inputs[0].factor*inputs[1].factor);
 requireThat(policy,'Preview only. Offspring rules are pending. No payment taken.');
 requireThat(policy.compatible(JSON.parse(JSON.stringify(pair)),at,inputs.map(x=>x.effects)),'Size, temperament, cycle or group requirements prevent this match.');
 return {pair,policy,baseline,chance};
}
// Use the actual session end so a treatment expiring before then is not counted.
function partnerOptions(s,list,first,at){
 const issue=eligibilityIssue(identity(s,first.id));
 if(issue)return {options:[],reason:issue};
 const same=list.filter(p=>p.id!==first.id&&p.category===first.category&&speciesKey(p)===speciesKey(first));
 const options=[];
 let reason='';
 for(const p of same){
  const v=preview(s,first.id,p.id,at);
  if(v.ok)options.push(p);
  else if(!reason||p.sex!==first.sex)reason=v.reason;
 }
 return {options,reason:options.length?'':reason||'No other animal of this species is currently available.'};
}
function preview(s,first,second,at=now(s)){
 const treatments=[];
 try{
  for(const id of new Set([first,second])){
   const p=identity(s,id);
   // The panel never discloses a partner owner's treatment history.
   if(p.owner!==who(s)&&p.participant!==who(s))continue;
   const current=clinical().modifiers(s,p.key,now(s));
   if(!Object.keys(current.effects).length)continue;
   const {channel,factor,effects}=treatment(s,p,at);
   treatments.push({name:p.name,channel,factor,sterilized:effects.sterilized,
    persistentHeat:effects.persistentHeat,heatIntensity:effects.heatIntensity,
    expired:Object.keys(current.effects).filter(k=>!effects.effects[k])});
  }
  const {pair,policy,baseline,chance}=pairing(s,[first,second],at);
  return {ok:true,ownerIds:pair.map(p=>p.owner),baseline,chance,habitat:habitats[pair[0].category],terms:policy.terms,policyId:policy.id,treatments};
 }catch(e){return {ok:false,reason:e.message,treatments};}
}
function slots(s){
 const day=Math.floor(now(s)/1440),out=[];
 for(let i=day;i<day+7;i++){
  const w=hours().window(i*1440);
  if(!w.dayOff)for(const m of w.dayIndex>=5?[570,825]:[640,860]){
   const t=i*1440+m;
   if(t>=now(s)+(m===825?60:25))out.push(t);
  }
 }
 return out;
}
function offer(s,id,listed){
 const p=identity(s,id),b=boarding().activeFor(s,id);
 requireThat(here(s,'A')&&!p.form&&p.owner===who(s)&&!reserved(s,id)&&b?.status==='boarding'&&!b.stage,'Only the owner of an admitted guest can change its listing.');
 p.record.breedingListed=!!listed;
 if(!listed)for(const r of Object.values(peek(s)?.requests||{})){
  if(r.status==='pending'&&r.ids.includes(id)&&r.payer!==who(s))r.status='cancelled';
 }
}
function signature(r){
 const terms=[r.ids,r.ownerIds,r.startAt,r.scent,r.terms,r.policyId,r.payer];
 if(r.firstPick!==undefined)terms.push(r.firstPick);
 return JSON.stringify(terms);
}
function request(s,{first,second,startAt,scent=false,firstPick}){
 requireThat(here(s,'A')&&slots(s).includes(startAt),'Choose an available time at the Room A counter.');
 const ids=[first,second],{pair,policy}=pairing(s,ids,startAt+DURATION);
 requireThat(pair.some(p=>p.owner===who(s)||p.participant===who(s)),'Bring your own animal or active form.');
 requireThat(pair.every(p=>p.owner===STORE||p.owner===who(s)||p.form||p.record.breedingListed),'This partner has not been offered.');
 const ownerIds=pair.map(p=>p.owner),order=pickOrder(ownerIds,who(s),firstPick);
 requireThat(order.length&&(!firstPick||order[0]===firstPick),'Choose an eligible owner for first pick.');
 const q=state(s),id='room-h-'+ ++q.sequence;
 const owners=[...new Set(pair.flatMap(p=>[p.owner,p.participant]).filter(x=>x&&x!==STORE))];
 q.requests[id]={id,ids,owners,ownerIds,firstPick:order[0],payer:who(s),names:pair.map(p=>p.name),
  startAt,scent:scent===true,terms:policy.terms,policyId:policy.id,approvals:[],status:'pending'};
 q.requests[id].signature=signature(q.requests[id]);
 return id;
}
function own(s,id){
 const r=peek(s)?.requests[id];
 requireThat(r?.owners?.includes(who(s)),'Only a party to this appointment can act.');
 return r;
}
function decide(s,id,yes){
 const r=own(s,id);
 if(!yes)return cancel(s,id);
 requireThat(orderFor(r).length,'Withdraw this earlier request and choose the first owner in a new one.');
 requireThat(r.signature===signature(r)&&r.status==='pending'&&r.startAt>now(s),'This request is closed.');
 if(!r.approvals.includes(who(s)))r.approvals.push(who(s));
}
function clinicalBusy(s){
 return Object.values(s.world?.trixieWork?.cases||{}).some(c=>['recording-intake','prepared','paused','active'].includes(c.status));
}
function staffFree(s){
 return !clinicalBusy(s)&&bays().free(s,'trixie')&&!get('./trixie-care-bot','EpiTrixieCareBot').responding(s,'trixie');
}
function desk(s){
 requireThat(here(s,'A')&&staffFree(s)&&!peek(s)?.active,'Trixie must be free and on shift. Request the desk from A.');
 state(s).desk={owner:who(s),until:now(s)+20};
}
function busy(s){
 const q=peek(s),b=q?.active;
 return !!q?.desk||!!b&&!['private','waiting','settling','awaiting-owner'].includes(b.phase);
}
function source(s,p){
 if(p.form){requireThat(here(s,'A'),'The participant must be at the counter.');return 'form';}
 const a=p.record;
 requireThat(!a.handler&&!a.roomHId&&!a.boardingArea&&!bays().jobs(s).some(j=>j.animalIds?.includes(p.id))&&
  !Object.values(s.world?.boutiqueGroomingRoom?.jobs||{}).some(j=>j.animalIds.includes(p.id)&&!['complete','cancelled'].includes(j.status)),'An animal is already receiving care.');
 if(a.owner===STORE){
  requireThat(a.location===SHOP&&['A','E'].includes(a.room),'Partner unavailable.');
  return a.room;
 }
 const stay=boarding().activeFor(s,p.id);
 if(stay){
  requireThat(stay.status==='boarding'&&!stay.stage&&a.room==='E'&&stay.ownerId===p.owner,'Wait for the boarding transfer.');
  return 'boarding';
 }
 const box=s.itemDefinitions?.[a.transportId];
 requireThat(p.owner===who(s)&&a.location==='carried-by-owner'&&box?.holder===who(s)&&box.owner===who(s)&&box.location==='inventory'&&box.animalIds?.includes(p.id)&&s.inventory?.[a.transportId],'Bring the actual pet in its carrier or arrange a stay in E.');
 return 'carrier';
}
// Travel companions share custody and transport only. The signed pair alone
// determines approvals, treatment effects, payment and parentage.
function bondedCompanions(s,pair,origins){
 const companions=[];
 for(const [i,p] of pair.entries()){
  if(p.form||!(pets().stockType(p)?.count>1))continue;
  const stock=pets().peek(s),group=p.record.groupId;
  if(!group||group===p.id)continue;
  const profiles=p.record.restockTemplateId?peek(s).offspring:
   stock.generatedProfiles?.[p.id]?stock.generatedProfiles:pets().data.animals;
  for(const profile of Object.values(profiles)){
   if(profile.groupId!==group||pair.some(a=>a.id===profile.id))continue;
   const other=identity(s,profile.id);
   requireThat(other.owner===p.owner&&other.record.groupId===group&&source(s,other)===origins[i]&&
    (origins[i]!=='carrier'||other.record.transportId===p.record.transportId),'Bring both bonded '+p.category+' together.');
   companions.push({id:other.id,owner:other.owner,origin:origins[i],partnerId:p.id});
  }
 }
 return companions;
}
function travelers(r,b){
 return r.ids.map((id,i)=>({id,owner:r.ownerIds[i],origin:b.origins[i]})).concat(b.companions||[]);
}
function checkinLabel(t){
 return t%1440===825?'60–75 minutes (before lunch)':'25–40 minutes';
}
function book(s,id){
 const q=state(s),r=own(s,id),a=s.world.trixie,at=now(s);
 requireThat(orderFor(r).length,'Withdraw this earlier request and agree on first pick before booking.');
 requireThat(r.signature===signature(r)&&r.payer===who(s)&&r.status==='pending'&&r.owners.every(o=>r.approvals.includes(o)),'All parties must approve this exact appointment.');
 requireThat(!q.active&&q.resetUntil<=at&&here(s,'A')&&q.desk?.owner===who(s)&&q.desk.until>at&&a?.room==='B'&&a.location===SHOP&&!a.travel&&!a.sleeping&&!a.busy&&hours().window(at).working&&!clinicalBusy(s)&&bays().registerReady(s),'Request an available Trixie at Register B.');
 const lead=r.startAt-at;
 requireThat(slots(s).includes(r.startAt)&&(r.startAt%1440===825?lead>=60&&lead<=75:lead>=25&&lead<=40),'Check in '+checkinLabel(r.startAt)+' before the session.');
 const {policy,pair}=pairing(s,r.ids,r.startAt+DURATION);
 requireThat(policy.id===r.policyId&&policy.terms===r.terms&&pair.every((p,i)=>p.owner===r.ownerIds[i]),'Ownership or terms changed. Request a new appointment.');
 requireThat(pair.every(p=>p.owner===STORE||p.owner===who(s)||p.form||p.record.breedingListed),'This partner is no longer offered.');
 const origins=pair.map(p=>source(s,p)),companions=bondedCompanions(s,pair,origins);
 requireThat(!s.encounter?.active&&bays().peek(s)?.utilities.water&&bays().peek(s)?.utilities.electricity,'The room is unavailable.');
 const internalMetres=fixtures.chamber.map((n,i)=>Math.max(n,...pair.map(p=>Number(p.record.requiredHabitatMetres?.[i])||0)));
 requireThat(q.stock.cleaning>0&&(!r.scent||q.stock.scent>0)&&bays().effective(s,'carrier-trixie')&&kit(s).placement==='Pet Boutique:A:staff-cabinet','Transfer or room supplies unavailable.');
 requireThat(Number.isFinite(s.gold)&&s.gold>=PRICE&&s.world.sal?.wallet&&a.wallet,'Insufficient gold or unavailable register.');
 const covers=['dogs','cats','rabbits'].includes(pair[0].category)?
  Object.values(q.linens).filter(i=>i.condition==='clean'&&i.owner===STORE&&i.holder===STORE&&i.location===SHOP+':H'&&!i.laundryShipmentId).slice(0,2).map(i=>i.id):null;
 requireThat(!covers||covers.length===2,'Wait for clean retreat covers.');
 s.gold-=PRICE;
 r.status='booked';
 q.active={id,phase:'pickup',covers,internalMetres,origins,companions,escrow:PRICE,habitat:habitats[pair[0].category],moving:[],lastAt:at};
 delete q.desk;
 for(const t of travelers(r,q.active))if(t.origin!=='form')pets().peek(s).animals[t.id].roomHId=id;
}
function kit(s){return bays().peek(s)?.equipment['carrier-trixie'];}
function participant(s){return !!peek(s)?.active?.origins.includes('form')&&peek(s).requests[peek(s).active.id].payer===who(s);}
function reserved(s,id){return !!pets().peek(s)?.animals[id]?.roomHId;}
function setPhase(b,phase,at){
 b.phase=phase;
 (b.history||=[]).push({phase,at});
}
function settle(s,b,at,result,pair){
 const q=peek(s),r=q.requests[b.id];
 if(q.receipts[b.id])return;
 const split=get('./business-economy','EpiBusinessEconomy').serviceSplit(PRICE*100,'sal',['trixie']);
 for(const [id,cents] of Object.entries(split)){
  const w=s.world[id].wallet;
  w.gold=Math.round(w.gold*100+cents)/100;
  w.transactions.push({id:b.id+':payment',payee:id,amount:cents/100,kind:'service',at});
 }
 b.escrow=0;
 r.status='completed';
 q.receipts[b.id]={at,id:b.id,amount:PRICE,split,result};
 if(result.conceived&&Object.hasOwn(litterRules,speciesKey(pair[0])))startPregnancy(s,r,result.lifecycle,pair.find(p=>p.sex==='female'));
 setPhase(b,'fetch',at);
}
function close(s,b,at){
 const q=peek(s),r=q.requests[b.id];
 for(const {id} of travelers(r,b)){
  const a=pets().peek(s)?.animals[id];
  if(a?.roomHId===b.id)delete a.roomHId;
 }
 r.returnedAt=at;
 r.history=b.history;
 if(kit(s)?.placement==='carried:trixie'&&b.hasKit)kit(s).placement='Pet Boutique:A:staff-cabinet';
 delete q.active;
}
function abort(s,b,at,reason){
 const q=peek(s),r=q.requests[b.id];
 if(!b.escrow)return;
 // A different owner may withdraw. Credit the original payer only.
 if(who(s)===r.payer)s.gold+=b.escrow;
 else (q.refunds||={})[b.id]={payer:r.payer,gold:b.escrow};
 q.receipts[b.id]={id:b.id,at,refund:b.escrow,reason};
 b.escrow=0;r.status='cancelled';
 if(!b.hasKit)return close(s,b,at);
 setPhase(b,b.enteredAt!=null?'fetch':'return-E',at);
}
function cancel(s,id){
 const r=own(s,id),q=peek(s);
 if(r.status==='pending')r.status='cancelled';
 else if(q.active?.id===id)abort(s,q.active,now(s),'Appointment stopped');
}
function collect(s,id){
 const r=own(s,id),b=peek(s)?.active;
 requireThat(b?.id===id&&b.phase==='awaiting-owner'&&r.payer===who(s)&&here(s,'A')&&staffFree(s),'Collect at the Room A counter during Trixie’s shift.');
 requireThat(travelers(r,b).every(({id:k,origin})=>origin!=='carrier'||canReturn(s,pets().peek(s).animals[k])),'Bring the original transport.');
 setPhase(b,'get-kit',now(s));
}
function canReturn(s,a,escorted=false){
 const box=s.itemDefinitions?.[a.transportId];
 return (here(s,'A')||escorted&&here(s,'E')&&participant(s))&&a.owner===who(s)&&box?.owner===who(s)&&box.holder===who(s)&&box.location==='inventory'&&s.inventory?.[a.transportId]>0;
}
function move(s,b,room){
 for(const id of b.moving){
  const a=pets().peek(s).animals[id];
  a.location=SHOP;a.room=room;a.handler='trixie';a.housingId='transfer:'+b.id;
 }
 if(participant(s)&&b.withForm&&room){
  const q=s.world.petBoutique;
  q.room=room;q.visited[room]=true;
 }
}
function stepIn(s,b,at){
 const r=peek(s).requests[b.id];
 const a=s.world.trixie;
 if(!here(s,'A')||travelers(r,b).some(({id,origin})=>origin==='carrier'&&!canReturn(s,pets().peek(s).animals[id]))||!bays().effective(s,'carrier-trixie')||kit(s).placement!=='Pet Boutique:A:staff-cabinet')
  return abort(s,b,at,'The party or transfer kit is missing.');
 kit(s).placement='carried:trixie';b.hasKit=true;
 travelers(r,b).forEach(({id,origin:o})=>{
  if(o==='form'){b.withForm=true;return;}
  if(!['carrier','A'].includes(o))return;
  const p=pets().peek(s).animals[id];
  if(o==='carrier'){
   const box=s.itemDefinitions[p.transportId];
   box.animalIds=box.animalIds.filter(k=>k!==id);
  }else{
   for(const h of Object.values(bays().peek(s).habitats))if(h.occupants.includes(id)){
    h.occupants=h.occupants.filter(k=>k!==id);
    if(!h.occupants.length)h.clean=false;
   }
  }
  b.moving.push(id);
 });
 move(s,b,a.room);
 setPhase(b,'gather',at);
}
function unload(s,b,at){
 const q=peek(s),r=q.requests[b.id],animals=pets().peek(s).animals;
 if(b.enteredAt!=null){
  for(const id of b.covers||[])Object.assign(q.linens[id],{condition:'used',usedAt:at,storageSpot:'used-linen'});
  q.resetUntil=at+RESET;
  q.stock.cleaning--;r.resetAt=at;r.resetUntil=q.resetUntil;
  delete b.enteredAt;
 }
 const visiting=[];
 for(const id of b.moving){
  const p=animals[id],o=travelers(r,b).find(t=>t.id===id).origin;
  if(o==='carrier'&&canReturn(s,p,b.withForm)){visiting.push(id);continue;}
  p.handler=null;p.location=SHOP;p.room='E';
  p.housingId=o==='boarding'?'adaptive-habitat:'+p.boardingBookingId:o==='carrier'?'awaiting-owner:'+b.id:'boutique-housing:'+p.groupId;
  if(o==='carrier')b.awaiting=true;
  if(o==='boarding'){
   const h=boarding().peek(s).habitats[p.housingId];
   if(h&&!h.animalIds.includes(id))h.animalIds.push(id);
  }
  if(o!=='carrier')delete p.roomHId;
 }
 b.moving=visiting;
 setPhase(b,'return-A',at);
}
function handover(s,b,at){
 if(b.moving.some(id=>!canReturn(s,pets().peek(s).animals[id]))){
  setPhase(b,'return-E',at);return;
 }
 for(const id of b.moving){
  const a=pets().peek(s).animals[id],box=s.itemDefinitions[a.transportId];
  a.location='carried-by-owner';a.room=null;a.handler=null;a.housingId=a.transportId;
  if(!box.animalIds.includes(id))box.animalIds.push(id);
  delete a.roomHId;
 }
 b.moving=[];b.withForm=false;
 if(b.awaiting){
  kit(s).placement='Pet Boutique:A:staff-cabinet';b.hasKit=false;
  setPhase(b,'awaiting-owner',at);
 }else close(s,b,at);
}
function finish(s,b,at){
 const q=peek(s),r=q.requests[b.id];
 try{
  const {pair,policy,chance}=pairing(s,r.ids,at);
  requireThat(r.signature===signature(r)&&policy.id===r.policyId&&policy.terms===r.terms&&pair.every((p,i)=>p.owner===r.ownerIds[i]),'The pairing has changed.');
  requireThat(pair.every(p=>p.form?here(s,'H'):p.record.room==='H'&&p.record.roomHId===b.id),'A participant is absent.');
  const result={chance,conceived:Math.random()<chance,keys:pair.map(p=>p.key)};
  // Compute on snapshots. Commit the approved lifecycle data only after a valid result.
  const data=policy.resolve(JSON.parse(JSON.stringify({id:b.id,at,result,pair})));
  requireThat(data&&typeof data==='object','Outcome unavailable.');
  result.lifecycle=JSON.parse(JSON.stringify(data));
  settle(s,b,at,result,pair);
 }catch(e){abort(s,b,at,e.message);}
}
const goals={pickup:'A',gather:'E',enter:'H',exit:'E',fetch:'H','return-E':'E','return-A':'A',recollect:'E','get-kit':'A'};
function tick(s,at){
 const q=peek(s);
 if(!q)return;
 get('./pet-boutique-sales','EpiBoutiqueSales').settleShares(s);
 migratePicks(q);
 if(q.expecting)deliver(s,q,at);
 grow(s,q,at);
 for(const [id,refund] of Object.entries(q.refunds||{})){
  if(refund.payer===who(s)){s.gold+=refund.gold;delete q.refunds[id];}
 }
 const b=q.active;
 if(q.desk&&(at>=q.desk.until||!here(s,'A')||!hours().window(at).working))delete q.desk;
 if(b&&b.lastAt<at){
  b.lastAt=at;
  const r=q.requests[b.id];
  if(b.escrow&&s.world?.boutiqueHabitats?.utilities?.electricity===false)abort(s,b,at,'Room unavailable.');
  if(b.escrow&&b.origins.includes('form')&&who(s)===r.payer&&!r.ids.includes(currentForm(s)))abort(s,b,at,'Active form changed.');
  if(b.escrow&&at>r.startAt&&b.phase!=='private')abort(s,b,at,'The escort missed the private appointment.');
  if(b.phase==='waiting'&&at>=r.startAt-(r.scent?5:10)){
   if(r.scent&&q.stock.scent<1)return abort(s,b,at,'Scent supply unavailable.');
   if(r.scent){q.stock.scent--;r.emittedAt=at;}
   b.readyAt=at+(r.scent?5:10);
   setPhase(b,'settling',at);
  }
  if(b.phase==='settling'&&at===r.startAt){
   if(at<b.readyAt)abort(s,b,at,'Insufficient settling time.');
   else {setPhase(b,'private',at);b.endAt=at+DURATION;}
  }
  if(b.phase==='private'&&at>=b.endAt)finish(s,b,b.endAt);
 }
}
function goal(s,base,at){
 const q=peek(s);
 if(!q||!hours().window(at).working||clinicalBusy(s)||base.emergency)return base;
 const room=q.desk?'B':goals[q.active?.phase];
 return room?{location:SHOP,room}:base;
}
function step(s,at){
 const q=peek(s),b=q?.active;
 if(!b)return;
 const a=s.world.trixie,r=q.requests[b.id];
 if(a.location===SHOP)move(s,b,a.travel?null:a.room);
 if(a.travel||a.location!==SHOP||a.room!==goals[b.phase]||clinicalBusy(s)||!hours().window(at).working)return;
 switch(b.phase){
 case 'pickup':stepIn(s,b,at);break;
 case 'gather':{
  const waiting=travelers(r,b).filter(t=>['boarding','E'].includes(t.origin));
  for(const {id,owner} of waiting){
   const p=pets().peek(s).animals[id];
   if(!p||p.room!=='E'||p.handler||p.roomHId!==b.id||p.owner!==owner)return abort(s,b,at,'Partner unavailable.');
  }
  b.moving.push(...waiting.map(t=>t.id));
  move(s,b,'E');setPhase(b,'enter',at);break;
 }
 case 'enter':
  for(const id of b.covers||[])q.linens[id].storageSpot='retreat';
  for(const id of b.moving){
   const p=pets().peek(s).animals[id];
   const companion=b.companions?.find(c=>c.id===id);
   p.handler=null;
   const category=pets().definition(s,id).category;
   p.housingId=!companion?b.id:category==='gerbils'?b.id+':burrow:'+companion.partnerId:
    category==='rabbits'?b.id+':companion-retreat':b.id+':adjoining:'+companion.partnerId;
  }
  b.inRoom=b.moving;b.moving=[];b.withForm=false;b.enteredAt=at;
  setPhase(b,'exit',at);break;
 case 'exit':
  setPhase(b,'waiting',at);break;
 case 'fetch':
  b.moving=b.inRoom;b.withForm=b.origins.includes('form');
  move(s,b,'H');setPhase(b,'return-E',at);break;
 case 'return-E':unload(s,b,at);break;
 case 'return-A':handover(s,b,at);break;
 case 'get-kit':
  if(!bays().effective(s,'carrier-trixie')||kit(s).placement!=='Pet Boutique:A:staff-cabinet')return;
  kit(s).placement='carried:trixie';b.hasKit=true;setPhase(b,'recollect',at);break;
 case 'recollect':
  b.moving=travelers(r,b).filter(t=>t.origin==='carrier'&&reserved(s,t.id)).map(t=>t.id);
  b.awaiting=false;move(s,b,'E');setPhase(b,'return-A',at);break;
 }
}
return Object.freeze({fixtures,habitats,PRICE,DURATION,RESET,peek,state,context,publicState,checkinLabel,identity,roster,slots,preview,registerPair,
 currentForm,formProfile,eligibilityIssue,partnerOptions,families,growth,pickOrder,pick,agreeFirst,offer,request,decide,desk,book,cancel,collect,busy,participant,reserved,tick,goal,step});
});
