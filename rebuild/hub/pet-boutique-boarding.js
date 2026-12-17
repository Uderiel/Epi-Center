/* First-half VR boarding: adaptive habitats, dependable included care, actual custody. */
(function(r,f){const a=f((p,k)=>typeof module==='object'&&module.exports?require(p):r[k]);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiBoutiqueBoarding=a;})(globalThis,function(get){
'use strict';
const SHOP='Pet Boutique',A=()=>get('./pet-boutique-animals','EpiBoutiqueAnimals'),H=()=>get('./pet-boutique-habitats','EpiBoutiqueHabitats'),P=()=>get('./pet-boutique','EpiPetBoutique'),Bot=()=>get('./trixie-care-bot','EpiTrixieCareBot'),who=s=>get('./relationships','EpiRelationships').player(s),now=s=>s.worldClock?.minutes||0,copy=x=>JSON.parse(JSON.stringify(x)),peek=s=>s.world?.boutiqueBoarding||null,workers=['sal','terrence','trixie'];
const plans=Object.freeze({daycare:Object.freeze({id:'daycare',name:'Daycare',minutes:480,goldPerAnimal:40}),boarding:Object.freeze({id:'boarding',name:'Boarding',minutes:1440,goldPerAnimal:80})});
function state(s){s.world||={};return s.world.boutiqueBoarding||={schema:1,setting:'first-half-vr',capacityMode:'adaptive-no-fixed-cap',sequence:0,bookings:{},quotes:{},deskRequests:{},habitats:{},receipts:{},nurseRequests:{},events:{},lastMinute:now(s)};}
function here(s,room){return s.hub?.location===SHOP&&s.world?.petBoutique?.inside&&s.world.petBoutique.room===room;}
function scheduled(id,at){return id==='sal'?get('./sal','EpiSal').onShift(at)&&!(at%1440>=780&&at%1440<810):get('./'+id+'-schedule',id==='terrence'?'EpiTerrenceSchedule':'EpiTrixieSchedule').window(at).working;}
function activeFor(s,id){return Object.values(peek(s)?.bookings||{}).find(b=>b.animalIds.includes(id)&&!['quoted','cancelled','complete'].includes(b.status))||null;}
function assigned(s,id){return Object.values(peek(s)?.nurseryJobs||{}).find(j=>j.worker===id)||Object.values(peek(s)?.bookings||{}).find(b=>b.worker===id&&!!b.stage&&!['complete','cancelled'].includes(b.status))||Object.values(peek(s)?.deskRequests||{}).find(d=>d.worker===id&&!d.closed)||null;}
function busy(s,id){return !!assigned(s,id)||get('./pet-boutique-grooming-room','EpiBoutiqueGroomingRoom').busy(s,id);}
function capable(s){const c=get('../combat/kibbles-form','EpiKibblesForm').capabilities(s);if(!c.speech||!c.manipulation||s.encounter?.active||get('./animal-comprehension','EpiAnimalComprehension').assess(s).animal)throw Error('A capable customer must confirm the boarding and payment at the counter.');}
function ownerHere(s,owner){if(owner===who(s))return here(s,'A');if(owner==='npc:nadia'){const a=s.world?.marketing?.nadia;return !!a&&a.location===SHOP&&a.room==='A'&&!a.commute&&!a.sleeping;}return false;}
function payer(s,owner){if(owner===who(s))return s;if(owner==='npc:nadia')return s.world?.marketing?.nadia?.wallet||null;return null;}
function ownedAnimal(s,id){if(id==='npc:dart'){const a=s.world?.dart;return a?{id,name:a.name,owner:'npc:nadia',category:'dogs',species:'Doberman Pinscher',record:a,source:'actor'}:null;}const a=A().peek(s)?.animals[id],p=A().definition(s,id);return a&&p&&a.status==='owned'?{...p,name:a.name,owner:a.owner,record:a,source:'retail-identity'}:null;}
function unit(s,id,owner){if(get('./pet-boutique-room-h','EpiBoutiqueRoomH').reserved(s,id))throw Error('Reserved for Room H.');const p=ownedAnimal(s,id);if(!p||p.owner!==owner||activeFor(s,id))throw Error('Choose your actual owned animal,not shop stock,a form or another owner’s pet.');const ids=p.source==='actor'?[id]:Object.values(A().peek(s).animals).filter(a=>a.groupId===p.record.groupId&&a.owner===owner&&a.status==='owned').map(a=>a.id);if(ids.some(i=>activeFor(s,i)||get('./pet-boutique-room-h','EpiBoutiqueRoomH').reserved(s,i)))throw Error('The actual companion group already has a stay.');return ids;}
function carriedAtCounter(s,id,owner){const p=ownedAnimal(s,id);if(!p||p.owner!==owner||!ownerHere(s,owner))return false;if(p.source==='actor')return p.record.location===SHOP&&p.record.room==='A'&&!p.record.commute;const box=s.itemDefinitions?.[p.record.transportId];return p.record.location==='carried-by-owner'&&box?.owner===owner&&box.holder===owner&&box.location==='inventory'&&!!s.inventory?.[box.id]&&box.animalIds?.includes(id);}
function kitId(worker){return worker==='sal'?'carrier':'carrier-'+worker;}
function kit(s,b){return H().peek(s)?.equipment[kitId(b.worker)];}
function staffReady(s,id,at=now(s)){const a=s.world?.[id];return !!a&&a.location===SHOP&&!a.travel&&!a.sleeping&&!a.onBreak&&!a.busy&&!a.security?.incident&&(a.resources?.health??0)>0&&(a.resources?.resolve??1)>0&&scheduled(id,at)&&!H().busy(s,id)&&!get('./pet-boutique-sales','EpiBoutiqueSales').assigned(s,id)&&!Bot().responding(s,id);}
function requestDesk(s,{ownerId=who(s)}={}){if(ownerId===who(s))capable(s);if(!ownerHere(s,ownerId))throw Error('Request boarding assistance from the RoomA side of RegisterB.');const q=state(s);if(Object.values(q.bookings).some(b=>b.ownerId===ownerId&&b.stage&&!['complete','cancelled'].includes(b.status)))throw Error('Finish your current staff transfer first.');const old=q.deskRequests[ownerId];if(old&&!old.closed)return {minutes:0,duplicate:true,text:'Your boarding counter request is already saved.'};const worker=workers.find(id=>H().free(s,id)&&!busy(s,id)&&scheduled(id,now(s)+25));if(!worker)throw Error('No on-duty staff member is free for boarding intake yet.');q.deskRequests[ownerId]={id:'boarding-desk:'+ ++q.sequence,ownerId,worker,stage:'desk',lastAt:now(s),closed:false};return {minutes:0,text:'Your boarding request is saved. '+worker+' will walk to Register B.'};}
function cancelDesk(s){const d=peek(s)?.deskRequests[who(s)];if(d)d.closed=true;return {minutes:0,text:'Your unfinished boarding counter request is closed.'};}
function cashier(s,owner){const desk=peek(s)?.deskRequests[owner];if(desk&&!desk.closed&&staffReady(s,desk.worker)&&s.world[desk.worker].room==='B')return desk.worker;return workers.find(id=>!busy(s,id)&&staffReady(s,id)&&s.world[id].room==='B')||null;}
function quote(s,{animalId,plan='daycare',ownerId=who(s),days=1}={}){if(ownerId===who(s))capable(s);if(!plans[plan]||!ownerHere(s,ownerId))throw Error('Review a real boarding package with the owner at Register B.');const ids=unit(s,animalId,ownerId);if(ids.some(id=>!carriedAtCounter(s,id,ownerId)))throw Error('Bring the actual animals and suitable owned transport to the RoomA counter.');const worker=cashier(s,ownerId);if(!worker||!H().registerReady(s))throw Error('Wait for the assigned boarding cashier at the working register.');const periods=plan==='boarding'?days:1;if(!Number.isSafeInteger(periods)||periods<1||!Number.isSafeInteger(plans[plan].minutes*periods)||!Number.isSafeInteger(plans[plan].goldPerAnimal*ids.length*periods))throw Error('Choose a positive whole number of boarding days.');const q=state(s),id='boarding-quote:'+ ++q.sequence,o={id,ownerId,animalIds:ids,plan,periods,minutes:plans[plan].minutes*periods,totalGold:plans[plan].goldPerAnimal*ids.length*periods,worker,status:'quoted',at:now(s),disclosure:'Morning and evening meals;three activity periods at08:00,noon,and before daytime service closes. Dogs/cats use their designated play areas;small prey keep enriched habitats. The checking-in associate escorts the same animals downstairs.'};q.quotes[id]=o;o.disclosedAt=now(s);return copy(o);}
function pay(s,id){const q=state(s),o=q.quotes[id];if(!o||o.ownerId!==who(s)&&!ownerHere(s,o.ownerId))throw Error('Use your own actual boarding quote.');if(o.status==='paid')return {minutes:0,duplicate:true,bookingId:o.bookingId,text:'This boarding invoice is already paid.'};if(o.ownerId===who(s))capable(s);const plan=plans[o.plan],wallet=payer(s,o.ownerId);if(!plan||!Number.isSafeInteger(o.periods)||o.periods<1||o.totalGold!==plan.goldPerAnimal*o.animalIds.length*o.periods||o.minutes!==plan.minutes*o.periods||!ownerHere(s,o.ownerId)||!staffReady(s,o.worker)||s.world[o.worker].room!=='B'||!H().registerReady(s)||o.animalIds.some(id=>!carriedAtCounter(s,id,o.ownerId)||activeFor(s,id)||get('./pet-boutique-room-h','EpiBoutiqueRoomH').reserved(s,id)))throw Error('The quote,actual animal custody,owner or cashier changed.');if(!wallet||!Number.isSafeInteger(wallet.gold)||wallet.gold<o.totalGold)throw Error('There is not enough actual gold;no payment was taken.');if(!H().effective(s,kitId(o.worker))||kit(s,o)?.placement!=='Pet Boutique:A:staff-cabinet')throw Error('The actual business transfer kit must be available for intake.');if(o.ownerId===who(s)){const permit=get('./form-minds','EpiFormMinds').allowActivity(s,'shop-purchase',Math.random);if(!permit.allowed)throw Error(permit.messages.join(' '));}const bookingId='boarding-stay:'+ ++q.sequence,b={id:bookingId,ownerId:o.ownerId,animalIds:[...o.animalIds],names:Object.fromEntries(o.animalIds.map(id=>[id,ownedAnimal(s,id).name])),plan:o.plan,minutes:o.minutes,totalGold:o.totalGold,worker:o.worker,status:'intake',stage:'collect-kit',lastAt:now(s),remaining:2,escrow:o.totalGold,paidAt:now(s),returnBoxes:Object.fromEntries(o.animalIds.map(id=>[id,ownedAnimal(s,id).record.transportId||null])),careMinutes:0,careDisclosure:o.disclosure,disclosedAt:o.disclosedAt,disclosingWorker:o.worker};wallet.gold-=o.totalGold;q.bookings[bookingId]=b;o.status='paid';o.bookingId=bookingId;const desk=q.deskRequests[o.ownerId];if(desk)desk.closed=true;return {minutes:1,bookingId,text:o.totalGold+' gold is held for the confirmed stay. Staff will collect the same animals and take them to their adaptive habitat.'};}
function habitatFor(s,b){const q=state(s),id='adaptive-habitat:'+b.id;const h=q.habitats[id]||=( {id,bookingId:b.id,kind:'guest',owner:'business:pet-boutique',room:'E',animalIds:[],mode:'adaptive-nanotech',size:'Adapts to actual occupants;full usable habitat,compressed external footprint',environment:'Automatically maintained species-appropriate habitat',community:'Actual established compatible group only',lastCareAt:null,careMinutes:0} );adapt(s,h,b.animalIds);return h;}
function record(s,id){return id==='npc:dart'?s.world?.dart:A().peek(s)?.animals[id]||s.world?.boutiqueRoomH?.offspring?.[id];}
function moveAnimals(s,b,room,handler){for(const id of b.animalIds){const a=record(s,id);if(!a)continue;a.location=SHOP;a.room=room;a.handler=handler||null;a.housingId=handler?'transfer-kit:'+b.id:'adaptive-habitat:'+b.id;if(id==='npc:dart'){a.withNadia=false;a.commute=handler&&s.world[handler]?.travel?copy(s.world[handler].travel):null;a.boardingBookingId=b.id;}else a.boardingBookingId=b.id;}}
function revenue(s,b,at){const manager=s.world?.sal;if(!manager?.wallet||!s.world?.[b.worker]?.wallet)throw Error('Actual service payee accounts are required.');const E=get('./business-economy','EpiBusinessEconomy'),split=E.serviceSplit(b.totalGold*100,'sal',[b.worker]),patches=[];for(const [id,cents]of Object.entries(split)){const wallet=s.world[id].wallet;patches.push({target:wallet,key:'gold',value:Math.round((wallet.gold+cents/100)*100)/100,label:'Actual boarding service earnings '+id},{target:wallet,key:'transactions',value:[...wallet.transactions,{id:b.id+':payment',payee:id,amount:cents/100,kind:'service',at}],label:'Once-only boarding payment '+id});}patches.push({target:b,key:'escrow',value:0,label:'Boarding held funds settled'});const tx=get('./legacy-autonomy','EpiLegacyAutonomy').transaction(patches);if(!tx.ok)throw Error(tx.reason);state(s).receipts[b.id+':payment']={id:b.id+':payment',bookingId:b.id,totalGold:b.totalGold,splitHundredths:split,at};}
function own(s,id){const b=peek(s)?.bookings[id];if(!b||b.ownerId!==who(s)&&!ownerHere(s,b.ownerId))throw Error('Use your own actual boarding record.');return b;}
function cancel(s,id){const b=own(s,id);if(b.cancelledAt||b.status==='complete')return {minutes:0,duplicate:true,text:'This stay is already settled.'};if(b.startedAt!==undefined)throw Error('The stay has started;request actual collection at the counter.');if(b.escrow){const wallet=payer(s,b.ownerId);wallet.gold+=b.escrow;b.refundGold=b.escrow;b.escrow=0;}b.cancelRequested=true;if(b.carrying){b.stage='return-owner';b.remaining=2;}else if(b.kitTaken)b.stage='stow-kit';else{b.status='cancelled';b.stage=null;b.cancelledAt=now(s);}return {minutes:0,text:'The unfinished intake is cancelled and held gold refunded once. Staff return any carried animals before ending custody.'};}
function requestCollection(s,id){const b=own(s,id);if(b.animalIds.some(k=>get('./pet-boutique-room-h','EpiBoutiqueRoomH').reserved(s,k)))throw Error('Wait for the Room H return.');if(!['boarding','awaiting-collection'].includes(b.status)||!ownerHere(s,b.ownerId))throw Error('Request collection of an admitted stay at Register B.');if(b.ownerId===who(s))capable(s);if(b.animalIds.some(id=>{const box=b.returnBoxes[id];return box&&(!s.inventory?.[box]||s.itemDefinitions?.[box]?.owner!==b.ownerId);}))throw Error('Bring the actual owned transport for the returning animals.');const worker=workers.find(id=>H().free(s,id)&&!busy(s,id)&&scheduled(id,now(s)+20));if(!worker)throw Error('No on-duty staff member is free to fetch the animals yet.');b.worker=worker;b.collectRequestedAt=now(s);b.stage='collect-kit';b.collecting=true;b.remaining=2;return {minutes:0,text:'Staff will fetch your same registered animals from E and return them at the RoomA counter. No new fee is charged.'};}
function workerGoal(s,id,base,at,{blocked=false}={}){const b=assigned(s,id),a=s.world?.[id];if(!b)return get('./pet-boutique-grooming-room','EpiBoutiqueGroomingRoom').workerGoal(s,id,base,at,{blocked});if(b.stage==='desk'&&(!ownerHere(s,b.ownerId)||b.nursery&&!scheduled(id,at))){if(b.nursery)delete peek(s).nurseryJobs[b.ownerId];b.closed=true;return base;}if(b.stage==='pickup'&&!b.collecting&&!b.carrying&&!ownerHere(s,b.ownerId)){b.ownerAwaySince??=at;if(at-b.ownerAwaySince>=5&&b.ownerId===who(s)&&b.escrow>0){payer(s,b.ownerId).gold+=b.escrow;b.refundGold=b.escrow;b.escrow=0;b.cancelRequested=true;b.stage='stow-kit';}}else delete b.ownerAwaySince;if(blocked||!a||a.sleeping||a.onBreak||s.encounter?.active||(a.resources?.health??0)<=0||(a.resources?.resolve??1)<=0||!scheduled(id,at)&&!b.carrying&&!b.kitTaken){b.reason='The assigned worker is occupied or outside the work window.';return base;}delete b.reason;let room=b.stage==='desk'?'B':b.stage==='collect-kit'||b.stage==='stow-kit'?'A':b.stage==='pickup'?(b.shopIntake?'B':b.collecting?'E':'A'):b.stage==='deliver'?(b.shopIntake?'E':b.nursery?'B':b.collecting?'A':'E'):b.stage==='return-owner'?'A':a.room;if(b.carrying&&(!H().effective(s,kitId(id))||kit(s,b)?.placement!=='carried:'+id)){b.reason='The actual transfer is paused;its kit is unavailable.';return {location:a.travel?.to||a.location,room:a.travel?.room||a.room,saleJob:true,boardingJob:true};}if(id==='sal')a.clinicRoute=true;return {location:SHOP,room,saleJob:true,boardingJob:true};}
function restoreOwner(s,b){for(const id of b.animalIds){const a=record(s,id);if(id==='npc:dart'){a.location=SHOP;a.room='A';a.withNadia=true;a.commute=null;}else {a.location='carried-by-owner';a.room=null;a.housingId=b.returnBoxes[id];const box=s.itemDefinitions?.[b.returnBoxes[id]];if(box){box.animalIds||=[];if(!box.animalIds.includes(id))box.animalIds.push(id);}}delete a.handler;delete a.boardingBookingId;delete a.breedingListed;if(A().peek(s)?.guests[id]?.bookingId===b.id)delete A().peek(s).guests[id];}const h=peek(s)?.habitats['adaptive-habitat:'+b.id];if(h)h.animalIds=[];b.carrying=false;}
function workerStep(s,id,at){const b=assigned(s,id),a=s.world?.[id];if(!b)return get('./pet-boutique-grooming-room','EpiBoutiqueGroomingRoom').workerStep(s,id,at);if(!a||at<=b.lastAt)return [];b.lastAt=at;if(b.nursery)return nurseryStep(s,b,a,at);if(b.carrying)moveAnimals(s,b,a.travel?null:a.room,id);if(b.reason||a.travel||a.location!==SHOP||s.encounter?.active||Bot().responding(s,id))return [];if(b.stage==='desk')return [];const k=kit(s,b);if(b.kitTaken&&(!H().effective(s,kitId(id))||k?.placement!=='carried:'+id)){b.reason='The actual transfer kit is unavailable.';return [];}if(b.stage==='collect-kit'&&a.room==='A'){if(!H().effective(s,kitId(id))||k?.placement!=='Pet Boutique:A:staff-cabinet'){b.reason='The actual intake kit is not here.';return [];}k.placement='carried:'+id;b.kitTaken=true;b.stage='pickup';b.remaining=2;}else if(b.stage==='pickup'&&a.room===(b.collecting?'E':'A')){if(!b.collecting&&(!ownerHere(s,b.ownerId)||b.animalIds.some(i=>!carriedAtCounter(s,i,b.ownerId))))return [];if(--b.remaining>0)return [];if(b.collecting){if(b.animalIds.some(i=>record(s,i)?.room!=='E'||record(s,i)?.boardingBookingId!==b.id)){b.reason='The original occupants are not in their habitat.';return [];}habitatFor(s,b).animalIds=[];}else for(const animalId of b.animalIds){const box=s.itemDefinitions?.[b.returnBoxes[animalId]];if(box)box.animalIds=box.animalIds.filter(i=>i!==animalId);}b.carrying=true;moveAnimals(s,b,a.room,id);b.stage='deliver';b.remaining=2;}else if(b.stage==='deliver'&&a.room===(b.collecting?'A':'E')){if(b.collecting){if(!ownerHere(s,b.ownerId))return [];if(--b.remaining>0)return [];restoreOwner(s,b);b.collectedAt=at;b.status='collecting';}else {if(--b.remaining>0)return [];try{revenue(s,b,at);}catch(e){b.reason=e.message;b.remaining=1;return [];}moveAnimals(s,b,'E',null);const h=habitatFor(s,b);h.animalIds=[...b.animalIds];for(const animalId of b.animalIds){A().peek(s).guests[animalId]={actorId:animalId,ownerId:b.ownerId,bookingId:b.id,habitatId:h.id};}b.habitatId=h.id;b.startedAt=at;b.dueAt=at+b.minutes;b.status='boarding';b.carrying=false;b.careMinutes=0;}b.stage='stow-kit';}else if(b.stage==='return-owner'&&a.room==='A'){if(!ownerHere(s,b.ownerId))return [];if(--b.remaining>0)return [];restoreOwner(s,b);b.stage='stow-kit';}else if(b.stage==='stow-kit'&&a.room==='A'){k.placement='Pet Boutique:A:staff-cabinet';b.kitTaken=false;b.stage=null;if(b.cancelRequested){b.status='cancelled';b.cancelledAt=at;}else if(b.collecting){b.status='complete';b.completedAt=at;}delete b.reason;}return [];}
function adapt(s,h,ids=h.animalIds){const L=get('./pet-boutique-display-layout','EpiBoutiqueDisplayLayout'),dimensions=[];for(const id of ids||[]){const a=record(s,id),p=A().definition(s,id),base=p?L.dimensions(p)?.internalMetres:id==='npc:dart'?[4,3,2.4]:[3,2,2.1],required=a?.requiredHabitatMetres;if(base)dimensions.push(base);if(Array.isArray(required)&&required.length===3&&required.every(x=>Number.isFinite(x)&&x>0))dimensions.push(required);}if(dimensions.length){const next=[0,1,2].map(i=>Math.max(...dimensions.map(d=>d[i])));if(JSON.stringify(h.internalMetres)!==JSON.stringify(next)){h.internalMetres=next;h.adaptedAt=now(s);h.adaptationRevision=(h.adaptationRevision||0)+1;}}h.shape='adaptive';h.externalFootprint='Nanotech-compressed independently of full internal habitat dimensions';h.fixedCapacity=null;h.presentAnimalIds=(ids||[]).filter(id=>!record(s,id)?.boardingArea);}
function dailySchedule(at){const weekend=Math.floor(at/1440)%7>=5,careClose=weekend?1020:1080;return {meals:[450,1080],activities:[480,720,careClose-60],activityMinutes:45,closingBasis:'Before staffed daytime service ends;does not change the shop public opening hours'};}
function care(s,h,at){adapt(s,h);h.lastCareAt=at;h.careMinutes++;h.care='Included VR nanotech care maintains food,water,cleanliness,climate and species-appropriate enrichment;no random illness or injury.';for(const id of h.animalIds){const a=record(s,id);if(a?.needs)for(const key of ['hunger','thirst','bladder','fatigue'])if(Number.isFinite(a.needs[key]))a.needs[key]=0;}const schedule=dailySchedule(at),m=at%1440;if((schedule.meals.includes(m)||h.roomHMealDue)&&h.lastMealAt!==at){delete h.roomHMealDue;h.lastMealAt=at;h.mealCount=(h.mealCount||0)+1;h.meals||=[];h.meals.push({at,animalIds:[...h.animalIds],source:'Included smart-kennel meal'});h.meals=h.meals.slice(-14);for(const id of h.animalIds){const a=record(s,id);a.lastFeedAt=at;a.nextFeedAt=at+(m===450?630:810);}}const p=ownedAnimal(s,h.animalIds[0])||A().definition(s,h.animalIds[0]),category=p?.category;if(h.activity&&at>=h.activity.endsAt){for(const id of h.activity.animalIds){const a=record(s,id);if(a){delete a.boardingArea;a.housingId=h.id;a.activity=h.kind==='guest'?'Resting in adaptive kennel':a.activity;}}h.activity.completedAt=at;h.activities||=[];h.activities.push(h.activity);h.activities=h.activities.slice(-21);delete h.activity;}if((h.kind!=='nursery'||family().growth(record(s,h.animalIds[0]),at).eligible)&&(schedule.activities.includes(m)||h.roomHPlayDue)&&!h.activity&&['dogs','cats'].includes(category)){delete h.roomHPlayDue;h.activity={startedAt:at,endsAt:at+schedule.activityMinutes,animalIds:[...h.animalIds],area:category==='dogs'?'canine-play':'feline-play',separation:'Species-specific area with an adaptive private/familiar-group lane',source:'Scheduled VRcare gate opens to the designated Eplay area'};for(const id of h.animalIds){const a=record(s,id);a.boardingArea=h.activity.area;a.housingId='adaptive-play:'+h.id+':'+h.activity.area;a.activity='Active time in the '+h.activity.area+' area';}h.activityCount=(h.activityCount||0)+1;}h.presentAnimalIds=h.animalIds.filter(id=>!record(s,id)?.boardingArea);h.enrichment='Complete species-appropriate habitat enrichment is maintained continuously;no forced external play for small prey or aquatic/reptile occupants.';}

// Nursery groups use the same adaptive E care clock as boarding guests.
// Keep each litter together for 14 full days, then give each its own habitat.
function syncNursery(s,at){
 const q=state(s),kids=s.world?.boutiqueRoomH?.offspring;
 if(!kids)return;
 const groups=new Map();
 for(const child of Object.values(kids)){
  if(child.saleId||child.collectedAt!=null||child.handler)continue;
  const age=family().growth(child,at);
  const id='nursery:'+(!age.eligible?child.appointmentId:child.id);
  const ids=groups.get(id)||[];
  ids.push(child.id);groups.set(id,ids);
  child.location=SHOP;child.room='E';
  if(!child.boardingArea)child.housingId=id;
 }
 for(const [key,h] of Object.entries(q.habitats)){
  if(h.kind==='nursery'&&!groups.has(key))delete q.habitats[key];
 }
 for(const [id,ids] of groups){
  const h=q.habitats[id]||={id,kind:'nursery',room:'E',mode:'adaptive-nanotech',
   environment:'Species-specific nursery with a sheltered resting area',careMinutes:0};
  h.animalIds=ids;adapt(s,h);
 }
}
const family=()=>get('./pet-boutique-room-h','EpiBoutiqueRoomH');
function pickupChild(s,id,sale=false){
 const c=s.world?.boutiqueRoomH?.offspring?.[id];
 if(!c||c.id!==id||c.owner!==who(s)||c.allocationPending||c.owner===A().OWNER)throw Error('Only the assigned owner can collect this animal.');
 if(!sale&&c.collectedAt!=null)throw Error('This animal has already been collected.');
 if(!family().growth(c,now(s)).eligible)throw Error('Collection begins on day 15.');
 if(!here(s,'A')||s.encounter?.active)throw Error('Visit Register B from Room A.');
 return c;
}
function nurseryDesk(s,id,sale=false,otherId){
 const c=pickupChild(s,id,sale),q=state(s);
 const animalIds=sale?
  get('./pet-boutique-sales','EpiBoutiqueSales').saleGroup(s,id,otherId).map(p=>p.id):[id];
 const existing=q.nurseryJobs?.[c.owner];
 if(existing?.stage)throw Error('Finish the current collection first.');
 const worker=workers.find(w=>H().free(s,w)&&!busy(s,w)&&scheduled(w,now(s)+25)&&
  H().effective(s,kitId(w))&&kit(s,{worker:w})?.placement==='Pet Boutique:A:staff-cabinet');
 if(!worker)throw Error('No associate with a transport kit is available for collection.');
 (q.nurseryJobs||={})[c.owner]={nursery:true,sale,ownerId:c.owner,worker,stage:'desk',animalIds,lastAt:now(s),id:'collection:'+id};
}
function nurseryReady(s,b){
 return here(s,'A')&&!s.encounter?.active&&b.ownerId===who(s)&&staffReady(s,b.worker)&&s.world[b.worker].room==='B'&&H().registerReady(s);
}
function finishOffer(s,b,at){
 delete b.offer;
 if(!b.shopIntake)delete peek(s).nurseryJobs[b.ownerId];
 syncNursery(s,at);syncResidents(s);
}
function nurseryOrder(s,id,name='',collect=true){
 const c=pickupChild(s,id),q=state(s),b=q.nurseryJobs?.[c.owner];
 if(!b||b.stage!=='desk'||b.offer||b.sale||b.animalIds[0]!==id||!nurseryReady(s,b))throw Error('Wait for your associate at Register B.');
 if(typeof name!=='string'||name.trim().length>60||/[\x00-\x1f\x7f]/.test(name)||(!collect&&!name.trim()))throw Error('Use a name of 1–60 characters.');
 if(collect){
  const sales=get('./pet-boutique-sales','EpiBoutiqueSales').state(s);
  if(!(sales.transportPackages>0))throw Error('A secure transport is required for handover.');
  if(c.room!=='E'||c.handler||A().peek(s)?.animals[id])throw Error('This animal is unavailable for collection.');
  sales.transportPackages--;b.reservedCarrier=true;
  b.collecting=true;b.stage='collect-kit';b.remaining=2;
 }else delete q.nurseryJobs[c.owner];
 if(name.trim())c.name=name.trim();
 c.registeredAt=now(s);
}
function nurseryStep(s,b,a,at){
 const q=peek(s),id=b.animalIds[0],c=b.shopIntake?record(s,id):s.world.boutiqueRoomH.offspring[id],k=kit(s,b);
 if(!c||c.owner!==(b.shopIntake?A().OWNER:b.ownerId))return [];
 // A sold pair may have one kit already in E and the other in a carrier at B.
 const intake=b.shopIntake?b.animalIds.map(key=>record(s,key)):[];
 if(intake.some(x=>!x||x.owner!==A().OWNER))return [];
 const moving=b.shopIntake?intake.filter(x=>x.handler===b.worker):[c];
 if(b.carrying)for(const pet of moving)pet.room=a.travel?null:a.room;
 if(b.reason||a.travel||a.location!==SHOP||s.encounter?.active||Bot().responding(s,b.worker))return [];
 if(b.kitTaken&&(!H().effective(s,kitId(b.worker))||k?.placement!=='carried:'+b.worker))return [];
 if(b.stage==='collect-kit'&&a.room==='A'){
  if(!H().effective(s,kitId(b.worker))||k?.placement!=='Pet Boutique:A:staff-cabinet')return [];
  k.placement='carried:'+b.worker;b.kitTaken=true;b.stage='pickup';
 }else if(b.shopIntake&&b.stage==='pickup'&&a.room==='B'){
  if(!moving.length||moving.some(x=>x.room!=='B')||--b.remaining>0)return [];
  for(const pet of moving)pet.housingId='transfer-kit:'+b.id;
  b.carrying=true;b.stage='deliver';b.remaining=2;
 }else if(b.shopIntake&&b.stage==='deliver'&&a.room==='E'){
  if(intake.some(x=>x.room!=='E')||--b.remaining>0)return [];
  for(const pet of intake){
   pet.status='available';pet.housingId='boutique-housing:'+pet.groupId;delete pet.handler;
  }
  b.carrying=false;b.stage='stow-kit';
 }else if(!b.shopIntake&&b.stage==='pickup'&&a.room==='E'){
  if(c.room!=='E'||c.handler||--b.remaining>0)return [];
  delete c.boardingArea;c.handler=b.worker;c.housingId='transfer-kit:'+b.id;
  b.carrying=true;b.stage='deliver';b.remaining=2;syncNursery(s,at);
 }else if(!b.shopIntake&&b.stage==='deliver'&&a.room==='B'){
  if(!b.reservedCarrier||!ownerHere(s,b.ownerId)||!H().registerReady(s)||--b.remaining>0)return [];
  const registry=A().state(s),box=b.id+':transport';
  if(c.collectedAt!=null||registry.animals[id]||s.itemDefinitions?.[box])return [];
  s.inventory||={};s.itemDefinitions||={};
  s.itemDefinitions[box]={id:box,name:'Secure species-suitable pet transport',kind:'pet-transport',
   owner:c.owner,holder:c.owner,location:'inventory',animalIds:[id],receiptId:b.id};
  s.inventory[box]=1;
  registry.animals[id]={id,profileId:id,name:c.name,owner:c.owner,status:'owned',location:'carried-by-owner',room:null,
   transportId:box,housingId:box,groupId:id,bornAt:c.bornAt,parents:[...c.parents],traits:copy(c.traits),
   registeredAt:c.registeredAt,provenance:'Room H litter',collectionReceiptId:b.id};
  c.collectedAt=at;c.collectedBy=b.ownerId;delete c.handler;delete c.housingId;delete c.room;delete c.location;
  (q.nurseryReceipts||={})[b.id]={id:b.id,animalId:id,name:c.name,at,room:'B',worker:b.worker,ownerId:c.owner,transportId:box,totalGold:0};
  b.carrying=false;b.reservedCarrier=false;b.stage='stow-kit';
 }else if(b.stage==='stow-kit'&&a.room==='A'){
  k.placement='Pet Boutique:A:staff-cabinet';delete q.nurseryJobs[b.ownerId];
 }
 return [];
}
function syncResidents(s){const q=state(s),groups=new Map();for(const a of Object.values(A().peek(s)?.animals||{}))if(A().storeCustody(s,a.id)&&a.location===SHOP&&a.room==='E'&&!a.handler){const ids=groups.get(a.groupId)||[];ids.push(a.id);groups.set(a.groupId,ids);}for(const h of Object.values(q.habitats))if(h.kind==='resident')h.animalIds=[];for(const [groupId,ids]of groups){const id='adaptive-resident:'+groupId,h=q.habitats[id]||={id,kind:'resident',groupId,room:'E',mode:'adaptive-nanotech',size:'Full species-appropriate usable space;compressed external footprint',careMinutes:0,lastCareAt:null};h.animalIds=ids;}}
function deferCare(s,at){
 const q=peek(s),schedule=dailySchedule(at),m=at%1440;
 if(!s.world?.boutiqueRoomH?.active||(!schedule.meals.includes(m)&&!schedule.activities.includes(m)))return;
 for(const h of Object.values(q.habitats)){
  if(!h.bookingId||!h.animalIds.some(id=>record(s,id)?.roomHId))continue;
  if(schedule.meals.includes(m))h.roomHMealDue=true;
  if(schedule.activities.includes(m)&&['dogs','cats'].includes(A().definition(s,h.animalIds[0])?.category))h.roomHPlayDue=true;
 }
}
function tick(s,at){const q=state(s);if(!Number.isSafeInteger(at)||at<=q.lastMinute)return [];const consecutive=at===q.lastMinute+1;q.lastMinute=at;syncResidents(s);syncNursery(s,at);if(consecutive)deferCare(s,at);if(consecutive)for(const h of Object.values(q.habitats))if(h.animalIds.length&&h.animalIds.every(id=>record(s,id)?.room==='E'&&!record(s,id)?.handler&&!record(s,id)?.roomHId)){care(s,h,at);if(h.bookingId){const b=q.bookings[h.bookingId];b.careMinutes++;if(at>=b.dueAt&&b.status==='boarding')b.status='awaiting-collection';}}return [];}
function requestAssessment(s,{animalId,eventId,requiresStaff=false,reason='Native kennel assessment request'}={}){const q=state(s),h=Object.values(q.habitats).find(h=>h.animalIds.includes(animalId));if(!h||record(s,animalId)?.room!=='E'||!eventId||typeof eventId!=='string'||!reason||typeof requiresStaff!=='boolean')throw Error('An actual Eoccupant and explicit native assessment event are required.');if(q.nurseRequests[eventId])return {minutes:0,duplicate:true,text:'That assessment request is already recorded.'};q.events[eventId]={id:eventId,animalId,habitatId:h.id,at:now(s),requiresStaff,reason};q.nurseRequests[eventId]={id:eventId,animalId,habitatId:h.id,stage:'requested',requestedAt:now(s),lastAt:now(s)};return {minutes:0,text:'The nurse bot is informed first;no illness or intervention is invented.'};}
function nurseTick(s,at){const q=peek(s),bot=Bot().peek(s);if(!q||!bot||!bot.online||bot.owner!=='business:pet-boutique')return;if(bot.kennelReturningAt!=null){if(at<bot.kennelReturningAt)return;bot.room='G';bot.docked=true;delete bot.travel;delete bot.kennelReturningAt;}const r=Object.values(q.nurseRequests).find(r=>!['complete','escalated','cancelled'].includes(r.stage));if(!r){if(bot.kennelReturningAt!=null&&at>=bot.kennelReturningAt){bot.room='G';bot.docked=true;delete bot.travel;delete bot.kennelReturningAt;}return;}if(at<=r.lastAt)return;r.lastAt=at;if(!q.habitats[r.habitatId]?.animalIds.includes(r.animalId)||record(s,r.animalId)?.room!=='E'){r.stage='cancelled';r.reason='The original occupant is no longer in E.';if(bot.room==='E'){bot.travel={from:'E',to:'G',due:at+1};bot.room=null;bot.kennelReturningAt=at+1;}return;}if(r.stage==='requested'&&Object.values(s.world?.trixieWork?.cases||{}).some(c=>c.sedation&&!['completed','closed','cancelled'].includes(c.status))){r.reason='Nurse is attending a current Room G sedation/recovery case.';return;}if(r.stage==='requested'&&bot.room==='G'&&!bot.travel){delete r.reason;bot.docked=false;bot.travel={from:'G',to:'E',due:at+1};bot.room=null;r.stage='travelling';r.notifiedAt=at;}else if(r.stage==='travelling'&&bot.travel?.to==='E'&&at>=bot.travel.due){bot.room='E';delete bot.travel;r.stage='assessing';r.arrivedAt=at;r.dueAt=at+2;}else if(r.stage==='assessing'&&bot.room==='E'&&at>=r.dueAt){const e=q.events[r.id];r.assessment={at,occupantId:r.animalId,requiresStaff:e.requiresStaff,summary:e.requiresStaff?e.reason:'Occupant assessed;VRkennel care is maintaining normal needs. No further intervention required.'};if(e.requiresStaff){Bot().reportKennelEscalation(s,{eventId:r.id,animalId:r.animalId,reason:e.reason,assessmentAt:at});r.stage='escalated';}else r.stage='complete';bot.travel={from:'E',to:'G',due:at+1};bot.room=null;bot.kennelReturningAt=at+1;}}
function context(s){const own=Object.values(peek(s)?.bookings||{}).filter(b=>b.ownerId===who(s)&&!['complete','cancelled'].includes(b.status));return {setting:'first-half-vr',capacity:'Adaptive nanotech;no numerical cap',plans,care:'Dependable included automatic care;no random illness or injury',ownStayCount:own.length,ownStays:own.slice(-3).map(b=>({id:b.id,names:Object.values(b.names),status:b.status,startedAt:b.startedAt,dueAt:b.dueAt,totalGold:b.totalGold,careMinutes:b.careMinutes,stage:b.stage,reason:b.reason})),nursePolicy:'NursebotGtoEassessmentfirst;Trixie/Salonlyifadditionalhelprequired'};}
return Object.freeze({nurseryReady,finishOffer,nurseryDesk,nurseryOrder,plans,dailySchedule,adapt,peek,state,activeFor,assigned,busy,requestDesk,cancelDesk,quote,pay,cancel,requestCollection,workerGoal,workerStep,tick,requestAssessment,nurseTick,context});
});
