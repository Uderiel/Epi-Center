/* Approved finite animal sales. Registration C -> payment B -> physical handover C. */
(function(r,f){const a=f((p,k)=>typeof module==='object'&&module.exports?require(p):r[k]);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiBoutiqueSales=a;})(globalThis,function(get){
'use strict';
const A=()=>get('./pet-boutique-animals','EpiBoutiqueAnimals'),H=()=>get('./pet-boutique-habitats','EpiBoutiqueHabitats'),P=()=>get('./pet-boutique','EpiPetBoutique'),R=()=>get('./pet-boutique-retail','EpiPetBoutiqueRetail'),F=()=>get('./business-freight','EpiBusinessFreight'),copy=x=>JSON.parse(JSON.stringify(x)),now=s=>s.worldClock?.minutes||0,who=s=>get('./relationships','EpiRelationships').player(s),workers=['sal','terrence','trixie'];
const peek=s=>s.world?.boutiqueSales||null;
function state(s){s.world||={};return s.world.boutiqueSales||={schema:1,sequence:0,orders:{},receipts:{},restockOrders:{},transportPackages:29};}
function current(s){return Object.values(peek(s)?.orders||{}).find(o=>o.ownerId===who(s)&&!['complete','cancelled'].includes(o.status))||null;}
function assigned(s,id){return Object.values(peek(s)?.orders||{}).find(o=>o.worker===id&&!['complete','cancelled'].includes(o.status))||null;}
function busy(s,id){return id==='trixie'&&get('./pet-boutique-room-h','EpiBoutiqueRoomH').busy(s)||!!assigned(s,id)||get('./pet-boutique-boarding','EpiBoutiqueBoarding').busy(s,id);}
function visitAllowed(s){return !!current(s);}
function atRoom(s,room){return s.hub?.location==='Pet Boutique'&&s.world?.petBoutique?.inside&&s.world.petBoutique.room===room;}
function capable(s){const c=get('../combat/kibbles-form','EpiKibblesForm').capabilities(s);if(s.encounter?.active||!c.speech||!c.manipulation||get('./animal-comprehension','EpiAnimalComprehension').assess(s).animal)throw Error('An awake buyer with speech and manipulating hands must complete registration and payment.');}
function saleUnit(s,id){const p=A().profile(s,id),ids=A().catalogue(s).filter(x=>A().peek(s).animals[x.id].groupId===p.groupId).map(x=>x.id),count=get('./pet-boutique-display-layout','EpiBoutiqueDisplayLayout').dimensions(p).occupants;if(ids.length!==count||ids.some(i=>A().peek(s).animals[i].handler))throw Error('The whole established animal group must be available and not in a staff transfer.');return {p,ids,total:A().price(p)};}
function start(s,id){if(!atRoom(s,'A')&&!atRoom(s,'C'))throw Error('Review an actual animal in the boutique sales area.');capable(s);if(!get('./sal-aggression','EpiSalAggression').canServe(s))throw Error('Resolve the store confrontation before beginning another sale.');if(current(s))throw Error('Finish or cancel your current animal registration first.');const {p,ids,total}=saleUnit(s,id);if(H().jobs(s).some(j=>j.animalIds.some(i=>ids.includes(i))))throw Error('Staff are still handling this group;wait until they finish.');const worker=workers.find(id=>H().free(s,id)&&!busy(s,id)&&scheduled(s,id,now(s)+30));if(!worker)throw Error('No on-duty animal-sales staff member is free with enough shift time.');const q=state(s),orderId='boutique-sale:'+ ++q.sequence,o={id:orderId,ownerId:who(s),worker,status:'review',animalIds:ids,templateIds:ids.map(id=>A().peek(s).animals[id].restockTemplateId||A().definition(s,id).templateId||id),names:Object.fromEntries(ids.map(i=>[i,A().peek(s).animals[i].name])),totalGold:total,createdAt:now(s),lastAt:now(s),escrow:0};q.orders[o.id]=o;for(const i of ids)Object.assign(A().peek(s).animals[i],{status:'reserved',saleOrderId:o.id});return {minutes:0,text:'The actual '+p.name+(ids.length>1?' companion group':'')+' is reserved for registration in Room C: '+total+' gold total,registration included.',orderId:o.id};}
function ownOrder(s,id){const o=peek(s)?.orders[id];if(!o||o.ownerId!==who(s))throw Error('Use your own actual animal-sale record.');return o;}
function staffHere(s,o,room){const a=s.world?.[o.worker];return !!a&&a.location==='Pet Boutique'&&a.room===room&&!a.travel&&!a.sleeping&&!a.onBreak&&(a.resources?.health??0)>0&&(a.resources?.resolve??1)>0&&!H().busy(s,o.worker)&&!get('./trixie-care-bot','EpiTrixieCareBot').responding(s,o.worker)&&scheduled(s,o.worker,now(s));}
function register(s,id,{names}={}){const o=ownOrder(s,id);capable(s);if(o.status==='payment')return {minutes:0,text:'Your registration is already reviewed;pay at B.',duplicate:true};if(o.status!=='review'||!atRoom(s,'C')||!staffHere(s,o,'C'))throw Error('Meet the assigned staff member in Room C to review your registration.');const chosen={...o.names};if(names){for(const [key,value]of Object.entries(names)){if(!o.animalIds.includes(key)||typeof value!=='string'||!value.trim()||value.trim().length>60||/[\x00-\x1f\x7f]/.test(value))throw Error('Use a valid chosen name for an animal in your own group.');chosen[key]=value.trim();}}o.names=chosen;o.registeredAt=now(s);o.status='payment';return {minutes:2,text:'Registration reviewed with '+o.worker+'. The existing names are kept unless you chose replacements. Pay '+o.totalGold+' gold at Register B.'};}
function pay(s,id){const o=ownOrder(s,id);capable(s);if(['paid','complete','stowing'].includes(o.status))return {minutes:0,duplicate:true,text:'This animal invoice has already been paid.'};if(o.status!=='payment'||!atRoom(s,'B')||!staffHere(s,o,'B')||!H().registerReady(s))throw Error('Meet the assigned cashier at the working Register B for your reviewed registration.');if(!o.animalIds.every(i=>A().storeCustody(s,i)&&A().peek(s).animals[i].saleOrderId===o.id))throw Error('The reserved animal records changed.');if(o.totalGold!==A().price(A().definition(s,o.animalIds[0])))throw Error('The approved price changed;review registration again.');if(!(s.gold>=o.totalGold))throw Error('You do not have enough gold;no payment was taken.');if(!(state(s).transportPackages>0))throw Error('No suitable handover transport package is available.');const permit=get('./form-minds','EpiFormMinds').allowActivity(s,'shop-purchase',Math.random);if(!permit.allowed)throw Error(permit.messages.join(' ')||'The form keeps its decision.');s.gold-=o.totalGold;o.escrow=o.totalGold;o.paidAt=now(s);o.status='paid';o.stage='collect-kit';o.remaining=2;o.waitSince=null;return {minutes:1,text:o.totalGold+' gold is held for this handover. Return to Room C;staff will bring the same animals in suitable secure transport.'};}
function scheduled(s,id,at){return id==='sal'?get('./sal','EpiSal').onShift(at)&&!(at%1440>=780&&at%1440<810):get('./'+id+'-schedule',id==='terrence'?'EpiTerrenceSchedule':'EpiTrixieSchedule').window(at).working;}
function kitId(id){return id==='sal'?'carrier':'carrier-'+id;}
function eKitPlacement(s,o){return kit(s,o)?.placement;}
function kit(s,o){return H().peek(s)?.equipment[kitId(o.worker)];}
function workerGoal(s,id,base,at,{blocked=false}={}){const o=assigned(s,id),a=s.world?.[id];if(!o)return get('./pet-boutique-boarding','EpiBoutiqueBoarding').workerGoal(s,id,base,at,{blocked});const carrying=!!o.carrying;if(blocked||!a||a.sleeping||a.onBreak||s.encounter?.active||(a.resources?.health??0)<=0||(a.resources?.resolve??1)<=0||!scheduled(s,id,at)&&!carrying&&!o.kitTaken){o.reason='Assigned staff member is unavailable or outside the work window.';return base;}
 if(carrying&&(!H().effective(s,kitId(id))||kit(s,o)?.placement!=='carried:'+id)){o.reason='Secure transfer kit is unavailable;handover is paused.';return {location:a.travel?.to||a.location,room:a.travel?.room||a.room,saleJob:true};}
 delete o.reason;let room;if(o.status==='review')room=atRoom(s,'C')?'C':null;else if(o.status==='payment')room=atRoom(s,'B')?'B':null;else if(o.stage==='await-buyer'){if(!atRoom(s,'C'))return base;o.stage='collect-kit';o.waitSince=null;room='A';}else if(o.stage==='collect-kit'||o.stage==='stow-kit')room='A';else if(o.stage==='pickup'){const rows=o.animalIds.map(i=>A().peek(s)?.animals[i]);room=rows[0]?.room;if(!['A','E'].includes(room)||rows.some(a=>a?.handler||a?.room!==room)||H().jobs(s).some(j=>j.animalIds.some(i=>o.animalIds.includes(i)))){o.reason='Waiting for the actual group to be safely available in its habitat.';return base;}}else if(o.stage==='return')room='E';else if(o.stage==='handover'){if(!atRoom(s,'C')){o.waitSince??=at;if(at-o.waitSince>=10){o.stage='return';o.remaining=2;room='E';}else room='C';}else{o.waitSince=null;room='C';}}if(!room){if(s.hub?.location!=='Pet Boutique'||!s.world?.petBoutique?.inside)return base;room=a.room||'A';}if(id==='sal')a.clinicRoute=true;return {location:'Pet Boutique',room,saleJob:true};}
function restore(s,o){for(const id of o.animalIds){const a=A().peek(s)?.animals[id];if(a?.owner===A().OWNER&&a.saleOrderId===o.id){a.status='available';delete a.saleOrderId;}}}
function cancel(s,id){const o=ownOrder(s,id);if(['complete','cancelled','stowing'].includes(o.status))return {minutes:0,duplicate:true,text:'That transaction is already settled.'};if(o.escrow){s.gold=(s.gold||0)+o.escrow;o.refund={id:o.id+':refund',gold:o.escrow,at:now(s)};o.escrow=0;}o.cancelRequested=true;if(o.carrying){o.stage='return';o.remaining=2;}else if(o.kitTaken)o.stage='stow-kit';else{restore(s,o);o.status='cancelled';}return {minutes:0,text:'The unfinished sale is cancelled and any held gold refunded once. Staff return carried animals and equipment before releasing the reservation.'};}
// The handover receipt is the historical record, including while staff stow the kit.
// Keep owner identities, payment and current custody out of the public gallery.
function gallery(s){
 const boutique=s.world?.petBoutique;
 if(s.hub?.location!=='Pet Boutique'||!boutique?.inside||boutique.room!=='D')return [];
 const photos=[],clock=get('./world-clock','EpiWorldClock');
 const receipts=Object.entries(peek(s)?.receipts||{}).sort(([,a],[,b])=>b.at-a.at);
 for(const [key,r] of receipts){
  if(key!==r.id||r.room!=='C'||!Number.isSafeInteger(r.at)||r.at<0||!Array.isArray(r.animalIds))continue;
  const pets=[];
  for(const id of new Set(r.animalIds)){
   const name=r.names?.[id];
   // Older receipts stored registered names but relied on the original species record.
   const species=r.species?.[id]||A().definition(s,id)?.species;
   if(typeof name==='string'&&name&&typeof species==='string'&&species)pets.push({name,species});
  }
  const {month,dayOfMonth}=clock.calendar({worldClock:{minutes:r.at}});
  if(pets.length)photos.push({month,day:dayOfMonth,pets});
 }
 return photos;
}
function complete(s,o,at){if(o.escrow!==o.totalGold||!atRoom(s,'C')||!staffHere(s,o,'C')||!o.carrying||!(state(s).transportPackages>0)||o.animalIds.some(id=>{const a=A().peek(s)?.animals[id];return !A().storeCustody(s,id)||a.saleOrderId!==o.id||a.handler!==o.worker||a.room!=='C';}))throw Error('Actual payment,buyer,staff,transport and reserved animals must all be present for handover.');
 const host=R().state(s),draft=copy(host),receipt={id:o.id+':receipt',at,ownerId:o.ownerId,animalIds:[...o.animalIds],names:copy(o.names),species:Object.fromEntries(o.animalIds.map(id=>[id,A().definition(s,id).species])),totalGold:o.totalGold,registeredAt:o.registeredAt,worker:o.worker,room:'C'};get('./business-economy','EpiBusinessEconomy').recordRetail(draft,{id:receipt.id,at,totalGold:o.totalGold,managers:['sal']});draft.till+=o.totalGold;
 const packageId=o.id+':transport',transport={id:packageId,name:'Secure species-suitable pet transport',owner:o.ownerId,holder:o.ownerId,kind:'pet-transport',animalIds:[...o.animalIds],receiptId:receipt.id,location:'inventory'};const q=state(s),patches=[{target:host,key:'till',value:draft.till},{target:host,key:'retailEconomy',value:draft.retailEconomy},{target:q.receipts,key:receipt.id,value:receipt},{target:q,key:'transportPackages',value:q.transportPackages-1}];s.inventory||={};s.itemDefinitions||={};patches.push({target:s.inventory,key:packageId,value:1},{target:s.itemDefinitions,key:packageId,value:transport});for(const id of o.animalIds){const a=A().peek(s).animals[id],b={...copy(a),owner:o.ownerId,status:'owned',name:o.names[id],location:'carried-by-owner',room:null,housingId:packageId,transportId:packageId,purchaseReceiptId:receipt.id,registeredAt:at};delete b.handler;delete b.saleOrderId;patches.push({target:A().peek(s).animals,key:id,value:b});}
 const stockId='pet-intake:'+o.id;patches.push({target:q.restockOrders,key:stockId,value:{id:stockId,sourceSaleReceipt:receipt.id,templateIds:[...o.templateIds],status:'awaiting-order',createdAt:at}});patches.push({target:o,key:'escrow',value:0},{target:o,key:'status',value:'stowing'},{target:o,key:'stage',value:'stow-kit'},{target:o,key:'carrying',value:false},{target:o,key:'receiptId',value:receipt.id});const tx=get('./legacy-autonomy','EpiLegacyAutonomy').transaction(patches.map(p=>({...p,label:'Actual animal sale '+p.key})));if(!tx.ok)throw Error(tx.reason);return receipt;
}
function workerStep(s,id,at){const o=assigned(s,id),a=s.world?.[id];if(!o)return get('./pet-boutique-boarding','EpiBoutiqueBoarding').workerStep(s,id,at);if(!a||at<=o.lastAt)return [];o.lastAt=at;if(o.carrying)for(const animalId of o.animalIds){const p=A().peek(s)?.animals[animalId];if(p&&p.owner===A().OWNER)Object.assign(p,{location:a.location,room:a.travel?null:a.room,handler:id,housingId:kitId(id)});}if(o.reason||a.travel||a.location!=='Pet Boutique'||s.encounter?.active||get('./trixie-care-bot','EpiTrixieCareBot').responding(s,id))return [];if(o.kitTaken&&(!H().effective(s,kitId(id))||eKitPlacement(s,o)!=='carried:'+id)){o.reason='The actual secure transfer kit is unavailable;the animals have not been handed over.';return [];}if(!['paid','stowing'].includes(o.status))return [];const e=kit(s,o);if(o.stage==='collect-kit'&&a.room==='A'){if(!e||!H().effective(s,e.id)||e.placement!=='Pet Boutique:A:staff-cabinet'){o.reason='The actual transfer kit is unavailable.';return [];}e.placement='carried:'+id;o.kitTaken=true;o.stage='pickup';o.remaining=2;}else if(o.stage==='pickup'){const rows=o.animalIds.map(i=>A().peek(s)?.animals[i]);if(!rows.every(p=>p?.room===a.room&&!p.handler&&p.saleOrderId===o.id&&A().storeCustody(s,p.id)))return [];if(--o.remaining>0)return [];for(const h of Object.values(H().peek(s).habitats))if(h.occupants.some(i=>o.animalIds.includes(i))){h.occupants=h.occupants.filter(i=>!o.animalIds.includes(i));h.clean=false;}o.carrying=true;o.stage='handover';o.remaining=2;for(const p of rows)Object.assign(p,{handler:id,housingId:kitId(id)});}else if(o.stage==='handover'&&a.room==='C'&&atRoom(s,'C')){if(--o.remaining>0)return [];try{const r=complete(s,o,at);return [{speaker:'World',text:'Registration and handover complete: '+Object.values(r.names).join(', ')+'. The same animals are now yours in suitable transport. '+r.totalGold+' gold paid;housing is separate.',at,space:'Pet Boutique:C'}];}catch(e){o.reason=e.message;o.remaining=1;}}else if(o.stage==='return'&&a.room==='E'){if(--o.remaining>0)return [];for(const id of o.animalIds){const p=A().peek(s).animals[id];Object.assign(p,{room:'E',location:'Pet Boutique',housingId:'boutique-housing:'+p.groupId});delete p.handler;}o.carrying=false;o.stage='stow-kit';}else if(o.stage==='stow-kit'&&a.room==='A'){if(!e||e.placement!=='carried:'+id){o.reason='The actual transfer kit is missing;stow completion is not recorded.';return [];}e.placement='Pet Boutique:A:staff-cabinet';o.kitTaken=false;if(o.status==='stowing')o.status='complete';else if(o.cancelRequested){restore(s,o);o.status='cancelled';}else{o.stage='await-buyer';o.remaining=2;if(!atRoom(s,'C'))o.reason='Waiting for the buyer to return to Room C.';}}return [];}
function submitRestocks(s,at=now(s)){const q=peek(s);if(!q)return;R().configureFreight();const a=s.world?.sal;if(!a||!scheduled(s,'sal',at)||a.location!=='Pet Boutique'||a.travel||a.sleeping||a.security?.incident)return;for(const o of Object.values(q.restockOrders)){if(o.receipt)continue;if(!F().order(s,'Pet Boutique',o.id)){F().submit(s,{business:'Pet Boutique',id:o.id,address:'Pet Boutique',at,dueAt:at+1440,lines:[{id:o.id,quantity:1,packageClass:'bulky'}]});o.orderedAt=at;}const b=F().batch(s,'Pet Boutique',o.id);o.status=b.status;o.dueAt=b.dueAt;o.transportFeeGold=b.feeGold;}}
const namePool=['Acorn','Bramble','Cedar','Dune','Ember','Fern','Ginger','Harbor','Ivy','Jasper','Kestrel','Lark','Maple','Nettle','Orchard','Pecan','Quince','Reed','Sorrel','Topaz','Umber','Violet','Willow','Yarrow','Zephyr'];
// Only new supplier deliveries use these profiles. Keep the catalogue identities
// and existing receipt-backed pets as they were, including unconfirmed records.
const adultArrivals={
 'boutique-pet:sunspot':{
  ageMonths:96,size:'Adult painted turtle, about 19 cm in shell length.',
  markings:['Olive shell with fine gold seams and crimson marks along the rim.','Dark shell with a copper sheen and twin yellow stripes behind each eye.','Green-black shell with narrow amber rings and red flecks along the edge.'],
  habits:['Basks on the dry ledge and slips into the water when the room gets busy.','Patrols the planted edge before settling under the basking light.','Swims up to familiar keepers and rests among the shaded roots.']},
 'boutique-pet:koi-dapple':{
  ageMonths:60,size:'Adult koi, approximately 65 cm long.',
  markings:['White scales with a single vermilion circle on the crown.','Pearl-grey scales with a dark net pattern and orange fins.','Black and orange patches along a white back, with a white tail.'],
  habits:['Cruises the deeper end and follows familiar footsteps along the pond.','Surfaces beside the aerator at feeding time.','Circles the shaded end before gliding up to the viewing edge.']}
};
function supplierProfile(template,generated,sequence,index,intakeId){
 const tetra=template.groupId==='fish-neon-shoal';
 const adult=adultArrivals[template.id];
 if(!tetra&&!adult)return {...copy(template),appearance:template.appearance+' Intake identifier '+sequence+'-'+(index+1)+'.'};
 // Alternate by completed deliveries of this species, independent of other
 // freight. Every member of a new shoal gets the same confirmed sex.
 const prior=new Set(Object.values(generated).filter(p=>p.species===template.species&&p.stage==='adult'&&p.intakeReceiptId&&p.intakeReceiptId!==intakeId).map(p=>p.intakeReceiptId));
 const sex=prior.size%2?'male':'female',n=prior.size;
 const p={...copy(template),sex,stage:'adult'};
 if(tetra){
  p.ageMonths=18;
  p.size='Adult neon tetra, approximately 4 cm long.';
  p.appearance=template.appearance+' '+['A bright silver belly.','A pale gold glint at the gill covers.','A faint amber tint to the fins.'][n%3];
 }else{
  p.ageMonths=adult.ageMonths;
  p.size=adult.size;
  p.appearance=adult.markings[n%adult.markings.length];
  p.temperament=adult.habits[(n+Math.floor(n/3))%adult.habits.length];
 }
 return p;
}
function intakePatches(s,orders,receipt){const q=peek(s),registry=A().peek(s),generated=copy(registry.generatedProfiles||{}),animals=copy(registry.animals),receipts=copy(registry.intakeReceipts||{}),used=new Set([...A().definitions(s).map(p=>p.name),...Object.values(animals).map(p=>p.name)]);let sequence=registry.intakeSequence||0,packages=q.transportPackages;const patches=[];for(const order of orders){const o=q.restockOrders[order.id];if(!o||o.receipt||!q.receipts[o.sourceSaleReceipt]||order.lines.length!==1||order.lines[0].id!==o.id||order.lines[0].quantity!==1)throw Error('Animal replenishment requires the actual completed sale and unchanged supplier order.');const intakeId='animal-intake:'+receipt.id+':'+o.id,ids=[],group='intake-group:'+ ++sequence;for(const templateId of (o.localAnimalId?[]:o.templateIds)){const template=A().data.animals[templateId];if(!template)throw Error('Unknown supplier species profile.');const id='boutique-pet:intake-'+sequence+'-'+ids.length;let name;for(let n=0;!name;n++){const candidate=namePool[(sequence+ids.length+n)%namePool.length]+(n>=namePool.length?' '+(Math.floor(n/namePool.length)+1):'');if(!used.has(candidate))name=candidate;}used.add(name);const p={...supplierProfile(template,generated,sequence,ids.length,intakeId),id,name,groupId:group,templateId,templateGroupId:template.groupId,intakeReceiptId:intakeId};generated[id]=p;animals[id]={id,profileId:id,name,groupId:group,owner:A().OWNER,status:'available',location:'Pet Boutique',room:'E',housingId:'boutique-housing:'+group,initialAgeMonths:p.ageMonths,intakeAt:receipt.at,provenance:intakeId,baselineCare:copy(A().careBaseline)};ids.push(id);}receipts[intakeId]={id:intakeId,localAnimalId:o.localAnimalId||null,...(o.localAnimalIds?{localAnimalIds:o.localAnimalIds}:{}),at:receipt.at,freightReceiptId:receipt.id,sourceSaleReceipt:o.sourceSaleReceipt,animalIds:ids};packages++;patches.push({target:q.restockOrders,key:o.id,value:{...o,status:'received',receipt:{...receipt,intakeReceiptId:intakeId,animalIds:ids}}});}patches.push({target:registry,key:'generatedProfiles',value:generated},{target:registry,key:'animals',value:animals},{target:registry,key:'intakeReceipts',value:receipts},{target:registry,key:'intakeSequence',value:sequence},{target:q,key:'transportPackages',value:packages});return patches.map(p=>({...p,label:'Actual supplier intake '+p.key}));}
// One paid intake fills one vacancy. A reserved shop animal still counts.
function vacancy(s,type){
 const {category,count,templates}=type;
 const held=Object.values(A().peek(s).animals).filter(a=>a.owner===A().OWNER&&
  (A().storeCustody(s,a.id)||a.status==='incoming')&&A().stockType(A().definition(s,a.id))===type);
 if(held.length+count>templates.length)throw Error('The Boutique has enough '+category+' right now.');
 const order=Object.values(peek(s)?.restockOrders||{}).find(o=>!o.receipt&&!o.localAnimalId&&o.templateIds.length===count&&
  o.templateIds.every(id=>templates.includes(id)));
 const templateIds=order?.templateIds||templates.slice(0,count);
 return {orderId:order?.id||null,templateId:templateIds[0],...(count>1?{templateIds}:{})};
}
function recipients(s,child,amount){
 const h=s.world.boutiqueRoomH,life=h.receipts[child.appointmentId]?.result?.lifecycle;
 const r=h.requests[child.appointmentId];
 for(const parent of life?.parents||[]){
  if(!parent.key.startsWith('form:'))continue;
  // Earlier receipts encode the wearer in the stable form key.
  const wearer=parent.participant||r?.owners.find(id=>parent.key.startsWith('form:'+id+':'));
  if(wearer&&wearer!==parent.ownerId&&[wearer,parent.ownerId].includes(child.owner))
   return [wearer,parent.ownerId].map(id=>({id,gold:amount/2}));
 }
 return [{id:child.owner,gold:amount}];
}
function availableChild(s,id){
 const k=get('./pet-boutique-boarding','EpiBoutiqueBoarding'),child=s.world?.boutiqueRoomH?.offspring?.[id];
 const seller=who(s),a=A().peek(s)?.animals[id];
 if(!child||child.id!==id||child.owner!==seller||child.allocationPending||child.saleId||seller===A().OWNER)
  throw Error('Only the assigned owner can sell this offspring once.');
 const profile=A().definition(s,id);
 if(!A().stockType(profile)||profile.ageDays<15)throw Error('Offers begin on day 15 for known species.');
 if(child.collectedAt!=null){
  const box=s.itemDefinitions?.[a?.transportId];
  if(!a||a.owner!==seller||a.status!=='owned'||a.location!=='carried-by-owner'||a.handler||a.roomHId||
    a.pregnancy?.active||k.activeFor(s,id)||!box||box.owner!==seller||box.holder!==seller||box.location!=='inventory'||
    !s.inventory?.[a.transportId]||!box.animalIds?.includes(id))throw Error('Bring the available animal in its own carrier.');
 }else if(a||child.handler||child.room!=='E')throw Error('The animal must be in nursery care or with its owner.');
 return child;
}
// Companion compatibility is for shared housing. Reproductive pairing rules
// (including exclusions for relatives) do not apply to a household pair.
function saleGroup(s,id,companions=[],partial=false){
 const ids=[id,...(Array.isArray(companions)?companions:[companions])];
 const first=availableChild(s,id),type=A().stockType(A().definition(s,id));
 if(ids.length>type.count||(!partial&&ids.length!==type.count)||new Set(ids).size!==ids.length)
  throw Error(first.category==='rabbits'?'Choose two different rabbit kits.':'Offers require '+type.count+' distinct animals of the same species.');
 const animals=[first,...ids.slice(1).map(k=>availableChild(s,k))];
 for(const c of animals){
  if(A().stockType(A().definition(s,c.id))!==type)throw Error('Choose animals of the same species.');
  if(type.count>1&&type.category!=='rabbits'&&(!['male','female'].includes(c.sex)||c.sex!==first.sex))
   throw Error('Offers require a compatible same-sex group.');
  const a=A().peek(s).animals[c.id];
  if([c,a].some(x=>x&&(x.recovering||x.sedated||x.pregnancy?.active||x.boardingArea||
   x.groupId&&x.groupId!==x.id||type.count>1&&(x.incompatible||ids.some(k=>k!==c.id&&x.incompatibleWith?.includes(k))))))
   throw Error('These animals cannot share a habitat or are unavailable.');
 }
 return animals;
}
function companionChoices(s,id){
 const options=[],kids=s.world?.boutiqueRoomH?.offspring||{};
 for(const c of Object.values(kids)){
  if(c.category!==kids[id]?.category||c.id===id||c.owner!==who(s)||c.saleId)continue;
  try{saleGroup(s,id,[c.id],true);options.push({id:c.id,name:c.name});}catch{/* Ineligible companion. */}
 }
 return options;
}
function offerTerms(s,id,companions){
 const animals=saleGroup(s,id,companions),seller=who(s),profile=A().definition(s,id);
 const type=A().stockType(profile),stock=vacancy(s,type),amount=type.retail/2;
 const host=R().state(s),reserved=Object.values(host.retailEconomy?.freightReservations||{}).filter(r=>r.status==='reserved').reduce((n,r)=>n+r.amount,0);
 if(!(Math.round(host.till*100)-reserved>=amount*100))throw Error('The Boutique has insufficient unreserved funds.');
 // Each animal carries its own proceeds rule. Pay each wallet only once.
 const totals=new Map();
 for(const c of animals)for(const share of recipients(s,c,amount/animals.length))
  totals.set(share.id,(totals.get(share.id)||0)+share.gold);
 const shares=Array.from(totals,([id,gold])=>({id,gold}));
 return {animalId:id,seller,name:animals.map(c=>c.name).join(' and '),amount,retail:A().price(profile),shares,...stock,
  ...(animals.length>1?{animalIds:animals.map(c=>c.id)}:{})};
}
function currentDesk(s,id){
 const K=get('./pet-boutique-boarding','EpiBoutiqueBoarding'),b=K.peek(s)?.nurseryJobs?.[who(s)];
 if(!b||b.stage!=='desk'||b.animalIds[0]!==id||!K.nurseryReady(s,b))throw Error('Meet your associate at Register B from Room A.');
 return b;
}
function quoteOffspring(s,id){
 const b=currentDesk(s,id),terms=offerTerms(s,id,b.animalIds.slice(1));
 if(b.offer)throw Error('Confirm or decline your existing offer.');
 b.offer={id:'offspring-offer:'+ ++state(s).sequence,terms};
 return copy(b.offer);
}
function declineOffspring(s,id){
 const jobs=get('./pet-boutique-boarding','EpiBoutiqueBoarding').peek(s)?.nurseryJobs;
 const b=jobs?.[who(s)];
 if(!b||b.stage!=='desk'||b.animalIds[0]!==id)throw Error('No open offer for this animal.');
 delete jobs[b.ownerId];
}
function payShares(s,receipt,patches){
 for(const share of receipt.shares){
  if(share.paidAt!=null)continue;
  const wallet=share.id===who(s)?s:share.id==='npc:nadia'?s.world.marketing?.nadia?.wallet:
   share.id.startsWith('npc:')?s.world[share.id.slice(4)]?.wallet:null;
  if(!Number.isFinite(wallet?.gold))continue;
  patches.push({target:wallet,key:'gold',value:Math.round(wallet.gold*100+share.gold*100)/100});
  share.paidAt=now(s);
 }
}
function settleShares(s){
 const q=peek(s);
 for(const [key,receipt] of Object.entries(q?.offspringReceipts||{})){
  if(receipt.shares.every(x=>x.paidAt!=null))continue;
  const draft=copy(receipt),patches=[];
  payShares(s,draft,patches);
  if(patches.length)get('./legacy-autonomy','EpiLegacyAutonomy').transaction([...patches,
   {target:q.offspringReceipts,key,value:draft}].map(p=>({...p,label:'Offspring proceeds '+key})));
 }
}
function confirmOffspring(s,id,offerId){
 const b=currentDesk(s,id),q=state(s);
 if(!offerId||b.offer?.id!==offerId)throw Error('Review the current offer before confirming.');
 const terms=offerTerms(s,id,b.animalIds.slice(1));
 if(JSON.stringify(terms)!==JSON.stringify(b.offer.terms))throw Error('Terms changed. Decline and request a new offer.');
 const h=s.world.boutiqueRoomH,reg=A().peek(s),at=now(s);
 const receipt={...terms,id:offerId,at,worker:b.worker,room:'B'};
 const host=R().state(s),draft=copy(host),ledger=get('./business-economy','EpiBusinessEconomy');
 ledger.recordAnimalPurchase(draft,{id:offerId,at,amountGold:terms.amount});
 const ids=terms.animalIds||[id],groupId=terms.animalIds?'offspring-group:'+offerId:id;
 const incoming=ids.some(k=>reg.animals[k]);
 const patches=[];
 const set=(target,key,value)=>patches.push({target,key,value});
 set(host,'till',(Math.round(host.till*100)-terms.amount*100)/100);
 set(host,'retailEconomy',draft.retailEconomy);
 payShares(s,receipt,patches);
 set(q,'offspringReceipts',{...q.offspringReceipts,[offerId]:receipt});
 for(const [index,key] of ids.entries()){
  const c=h.offspring[key],prior=reg.animals[key];
  const animal={...prior,id:key,profileId:key,name:c.name,owner:A().OWNER,status:incoming?'incoming':'available',
   groupId,room:prior?'B':'E',location:'Pet Boutique',housingId:prior?'counter:'+key:'boutique-housing:'+groupId,
   bornAt:c.bornAt,parents:c.parents,traits:c.traits,intakeAt:at,initialAgeMonths:A().definition(s,key).ageMonths,
   provenance:offerId,restockTemplateId:terms.templateIds?.[index]||terms.templateId,lastFeedAt:prior?.lastFeedAt??c.lastFeedAt??null,
   nextFeedAt:prior?.nextFeedAt??c.nextFeedAt??null};
  const sold={...c,assignedOwner:c.owner,owner:A().OWNER,ownerIds:[A().OWNER],saleId:offerId,soldAt:at};
  if(terms.animalIds)sold.groupId=groupId;
  delete sold.housingId;delete sold.room;delete sold.location;delete sold.boardingArea;
  set(h.offspring,key,sold);set(reg.animals,key,animal);
  if(prior){
   const box=s.itemDefinitions[prior.transportId];
   if(!patches.some(p=>p.target===box))set(box,'animalIds',box.animalIds.filter(x=>!ids.includes(x)));
   delete animal.transportId;animal.handler=b.worker;
  }
 }
 if(terms.orderId){
  const order=q.restockOrders[terms.orderId];
  set(order,'localAnimalId',id);
  if(terms.animalIds)set(order,'localAnimalIds',ids);
 }
 if(incoming){
  set(b,'stage','collect-kit');set(b,'shopIntake',true);set(b,'remaining',2);
 }
 const result=get('./legacy-autonomy','EpiLegacyAutonomy').transaction(patches.map(p=>({...p,label:'Offspring purchase '+offerId})));
 if(!result.ok)throw Error(result.reason);
 get('./pet-boutique-boarding','EpiBoutiqueBoarding').finishOffer(s,b,at);
 return copy(receipt);
}
function view(s){const o=current(s);return o?copy(o):null;}
return Object.freeze({gallery,saleGroup,companionChoices,rabbitPair:saleGroup,rabbitChoices:companionChoices,quoteOffspring,declineOffspring,confirmOffspring,settleShares,peek,state,current,assigned,busy,visitAllowed,start,register,pay,cancel,workerGoal,workerStep,view,submitRestocks,intakePatches});
});
