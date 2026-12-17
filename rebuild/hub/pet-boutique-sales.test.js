const assert=require('node:assert/strict'),S=require('./pet-boutique-sales'),A=require('./pet-boutique-animals'),P=require('./pet-boutique'),H=require('./pet-boutique-habitats'),Sal=require('./sal'),T=require('./terrence'),X=require('./trixie'),R=require('./pet-boutique-retail'),F=require('./business-freight'),Sup=require('./pet-supplies'),C=require('./pet-catalogue'),L=require('./pet-boutique-display-layout');let n=0;const clone=x=>JSON.parse(JSON.stringify(x));
function test(name,f){try{f();console.log('PASS '+name);n++;}catch(e){console.error('FAIL '+name);throw e;}}
function fresh(at=600){const s={slot:3,playerId:'animal-sales-qa',name:'QA',hub:{location:'Pet Boutique',feed:[]},world:{},worldClock:{minutes:at},forms:{},appearance:{age:30,gender:'Male'},inventory:{keepsake:1},equipment:{},gold:3000,attributes:{},combatResources:{health:80,stamina:70,resolve:60,arousal:0}};P.install();T.install();X.install();A.state(s);Sal.state(s);T.state(s);X.state(s);H.state(s).autoStocking=false;R.state(s);P.enter(s);return s;}
function advance(s,m){for(let i=0;i<m;i++){const from=s.worldClock.minutes;s.worldClock.minutes++;Sal.tick(s,from,from+1);T.tick(s,from,from+1);X.tick(s,from,from+1);H.tick(s,from,from+1);}}
function walk(s,to){const path=X.roomPath(P.state(s).room,to);for(const room of path.slice(1)){const r=P.move(s,room);advance(s,r.minutes);}}
function until(s,f,max=70){for(let i=0;i<max&&!f();i++)advance(s,1);assert(f(),JSON.stringify({order:S.view(s),sal:s.world.sal,terrence:s.world.terrence},null,2).slice(0,3000));}
function reviewed(s,id='boutique-pet:pip',names){const r=S.start(s,id),o=S.current(s);walk(s,'C');until(s,()=>s.world[o.worker].room==='C'&&!s.world[o.worker].travel);const result=S.register(s,r.orderId,{names});advance(s,result.minutes);walk(s,'B');until(s,()=>s.world[o.worker].room==='B'&&!s.world[o.worker].travel);return o;}
function paid(s,id,names){const o=reviewed(s,id,names),r=S.pay(s,o.id);advance(s,r.minutes);walk(s,'C');return o;}
function finished(s,id,names){const o=paid(s,id,names);until(s,()=>o.status==='complete');return o;}
test('all14approvedgrouppricesandnoextraRegistrationFee',()=>{const s=fresh(),expected={biscuit:200,fig:100,pip:30,waffles:15,poppy:15,copper:100,cinder:75,pebble:60,hazel:80,kiwi:60,sunny:100,'tetra-glimmer':30,'platy-marmalade':30,'koi-dapple':100};for(const [id,gold]of Object.entries(expected))assert.equal(A.profile(s,'boutique-pet:'+id).purchasePriceGold,gold);});
test('actualCregistrationBescrowCworkerHandoverPreservesPairAndEntersTillOnce',()=>{const s=fresh(),o=paid(s),trace=[];assert.equal(s.gold,2970);assert.equal(R.state(s).till,0);assert.equal(A.owned(s).length,0);assert.equal(P.canEnter(s,'E'),false);for(let i=0;i<80&&o.status!=='complete';i++){advance(s,1);trace.push(s.world.sal.travel?.room||s.world.sal.room);}assert.equal(o.status,'complete',JSON.stringify(o));assert(trace.includes('E'));assert(trace.includes('D'));assert.equal(A.owned(s).length,2);assert.deepEqual(A.owned(s).map(p=>p.name),['Pip','Crumble']);assert.equal(R.state(s).till,30);assert.equal(Object.keys(S.peek(s).receipts).length,1);assert.equal(S.peek(s).transportPackages,28);assert.equal(H.peek(s).equipment.carrier.placement,'Pet Boutique:A:staff-cabinet');const before=JSON.stringify(s);assert(S.pay(s,o.id).duplicate);assert(S.cancel(s,o.id).duplicate);assert.equal(JSON.stringify(s),before);});
test('insufficientFundsAndUnavailableRegisterDebitNothing',()=>{const s=fresh(),o=reviewed(s);s.gold=0;assert.throws(()=>S.pay(s,o.id),/enough gold/);assert.equal(o.escrow,0);s.gold=100;delete H.peek(s).equipment['register-terminal'];assert.throws(()=>S.pay(s,o.id),/working Register/);assert.equal(s.gold,100);});
test('cancellationRefundsExactlyOnceWithoutOwnershipTransferOrRestock',()=>{const s=fresh(),o=paid(s);S.cancel(s,o.id);S.cancel(s,o.id);until(s,()=>o.status==='cancelled');assert.equal(s.gold,3000);assert.equal(R.state(s).till,0);assert.equal(A.catalogue(s).length,47);assert.equal(Object.keys(S.peek(s).restockOrders).length,0);assert.equal(H.peek(s).equipment.carrier.placement,'Pet Boutique:A:staff-cabinet');});
test('midCarryingCancellationPhysicallyReturnsBeforeReservationReleased',()=>{const s=fresh(),o=paid(s);until(s,()=>o.carrying);S.cancel(s,o.id);assert.equal(A.peek(s).animals[o.animalIds[0]].status,'reserved');until(s,()=>o.status==='cancelled');for(const id of o.animalIds){assert.equal(A.peek(s).animals[id].room,'E');assert.equal(A.peek(s).animals[id].status,'available');assert(!A.peek(s).animals[id].handler);}assert.equal(s.gold,3000);});
test('ownedNameChangesAreExplicitAndCareTrainingHistorySurviveSaleAndReload',()=>{let s=fresh();A.peek(s).animals['boutique-pet:pip'].trainingRecord='Actual later training recorded';A.peek(s).animals['boutique-pet:pip'].trainingStatus='started';const o=paid(s,'boutique-pet:pip',{'boutique-pet:pip':'Pipster'});s=clone(s);const saved=S.current(s);until(s,()=>saved.status==='complete');assert.equal(A.owned(s)[0].name,'Pipster');assert.equal(A.owned(s)[0].trainingRecord,'Actual later training recorded');assert.equal(A.owned(s)[1].name,'Crumble');assert.equal(S.peek(s).receipts[o.id+':receipt'].ownerId,'animal-sales-qa');});
test('foreignPlayersCannotPayCancelOrGainPrivateRoomAndGuestsNeverEnterSales',()=>{const s=fresh(),o=reviewed(s);s.playerId='other';assert.throws(()=>S.cancel(s,o.id),/own actual/);assert.throws(()=>S.pay(s,o.id),/own actual/);assert.equal(S.current(s),null);assert.equal(P.canEnter(s,'C'),false);s.playerId='animal-sales-qa';S.cancel(s,o.id);walk(s,'A');assert.throws(()=>S.start(s,'npc:dart'));assert.throws(()=>S.start(s,'person:original:3'));});
test('newPondCosts900ActualGoldAndIssuesDryOwnedKitWithoutAHomeFishOrWater',()=>{const s=fresh();Sal.askRegister(s);advance(s,3);walk(s,'B');until(s,()=>s.world.sal.room==='B'&&!s.world.sal.travel);const q=R.quote(s,1,{product:'koi-pond'}),r=R.checkout(s,q.id),item=Sup.item(s,r.receipt.itemId);assert.equal(C.get('koi-pond').price,900);assert.equal(s.gold,2100);assert.equal(item.owner,'animal-sales-qa');assert.equal(item.location,'inventory');assert.equal(R.state(s).supplyStock_koi_pond,undefined);assert.equal(R.state(s)['supplyStock_koi-pond'],4);assert.throws(()=>Sup.place(s,{itemId:item.id}),/D27/);assert.equal(item.placement,undefined);assert.equal(A.catalogue(s).length,47);assert(!s.world.playerResidence);assert.equal(Sup.owned(clone(s))[0].id,item.id);});
test('paidAnimalRestockUsesNextDayFreightRealBusinessFundsAndReceivingStaff',()=>{const s=fresh(),o=finished(s),old=JSON.stringify(A.owned(s));S.submitRestocks(s);const order=Object.values(S.peek(s).restockOrders)[0];assert(order.orderedAt);let r=F.receive(s,'Pet Boutique',order.id);assert(r.pending);assert.equal(A.catalogue(s).length,45);const future=order.dueAt;s.worldClock.minutes=future;Object.assign(s.world.sal,{location:'Wet Lily Apartments',room:null,travel:null});r=F.receive(s,'Pet Boutique',order.id);assert(r.pending);Object.assign(s.world.sal,{location:'Pet Boutique',room:'A',travel:null,sleeping:false,onBreak:false,security:null});r=F.receive(s,'Pet Boutique',order.id);assert(r.receipt);assert.equal(A.catalogue(s).length,47);const generated=A.definitions(s).filter(p=>p.templateId);assert.equal(generated.length,2);assert(generated.every(p=>!['Pip','Crumble'].includes(p.name)));assert.equal(new Set(A.definitions(s).map(p=>p.name)).size,49);assert.equal(A.profile(s,generated[0].id).companions.length,1);assert.equal(A.profile(s,generated[0].id).trainingStatus,'not-started');assert.equal(JSON.stringify(A.owned(s)),old);assert.deepEqual(L.dimensions(generated[0]).internalMetres,L.dimensions(A.data.animals['boutique-pet:pip']).internalMetres);const before=JSON.stringify(s);assert(F.receive(s,'Pet Boutique',order.id).duplicate);assert.equal(JSON.stringify(s),before);});
test('replenishedFishRetainShoalSizePriceSpeciesHabitatAndFreshIdentity',()=>{const s=fresh(),o=finished(s,'boutique-pet:tetra-glimmer');S.submitRestocks(s);const order=Object.values(S.peek(s).restockOrders)[0];s.worldClock.minutes=order.dueAt;Object.assign(s.world.sal,{location:'Pet Boutique',room:'A',travel:null,sleeping:false,onBreak:false,security:null});const r=F.receive(s,'Pet Boutique',order.id);assert(r.receipt);const ps=A.definitions(s).filter(p=>p.templateId);assert.equal(ps.length,6);assert.equal(A.profile(s,ps[0].id).companions.length,5);assert.equal(A.profile(s,ps[0].id).purchasePriceGold,30);assert.equal(H.bayFor(ps[0]).id,'neons');assert.equal(L.dimensions(ps[0]).key,'neons');const before=JSON.stringify(s);A.context(s,'Tell me about '+ps[0].name);A.reply(s,'What is '+ps[0].name+' price?');assert.equal(JSON.stringify(s),before);});

test('weekendSalesUseActualTerrenceWithoutInventingSalShift',()=>{const s=fresh(5*1440+600),o=finished(s,'boutique-pet:fig');assert.equal(o.worker,'terrence');assert.equal(s.world.sal.location,'Wet Lily Apartments');assert.equal(A.owned(s).length,1);assert.equal(H.peek(s).equipment['carrier-terrence'].placement,'Pet Boutique:A:staff-cabinet');});
test('missingTransferKitPausesWithoutOwnershipMoneyOrStockFabrication',()=>{const s=fresh(),o=paid(s);until(s,()=>o.kitTaken);delete H.peek(s).equipment.carrier;advance(s,15);assert.equal(o.status,'paid');assert.equal(A.owned(s).length,0);assert.equal(R.state(s).till,0);assert(o.reason);assert.equal(o.escrow,30);assert.equal(A.peek(s).animals[o.animalIds[0]].status,'reserved');});
test('buyerAbsenceReturnsCarriedPetsBeforeLaterHandoverCanResume',()=>{const s=fresh(),o=paid(s);until(s,()=>o.carrying);walk(s,'D');walk(s,'A');advance(s,22);assert.equal(o.carrying,false);assert.equal(A.owned(s).length,0);assert.equal(o.escrow,30);assert.equal(A.peek(s).animals[o.animalIds[0]].room,'E');S.cancel(s,o.id);until(s,()=>o.status==='cancelled');assert.equal(s.gold,3000);});
test('displayedAnimalsAreRemovedFromActualHabitatOnlyDuringPhysicalPickup',()=>{const s=fresh();H.request(s,{kind:'display',animalId:'boutique-pet:pip'});until(s,()=>!H.pending(s));assert.equal(H.habitat(s,'gerbils').occupants.length,2);const o=paid(s);assert.equal(H.habitat(s,'gerbils').occupants.length,2);until(s,()=>o.status==='complete');assert.equal(H.habitat(s,'gerbils').occupants.length,0);assert.equal(H.habitat(s,'gerbils').clean,false);assert.equal(A.owned(s).length,2);});
test('freshIntakeProfilesAndNamesPersistWithoutReplenishmentOnReadOrReload',()=>{let s=fresh();finished(s,'boutique-pet:fig');S.submitRestocks(s);const order=Object.values(S.peek(s).restockOrders)[0];s.worldClock.minutes=order.dueAt;Object.assign(s.world.sal,{location:'Pet Boutique',room:'A',travel:null,sleeping:false,onBreak:false,security:null});F.receive(s,'Pet Boutique',order.id);s=clone(s);const before=JSON.stringify(s);A.state(s);A.catalogue(s);S.view(s);A.owned(s);assert.equal(JSON.stringify(s),before);const profile=A.definitions(s).find(p=>p.templateId);assert(profile);assert(A.matches(profile.name,s).some(p=>p.id===profile.id));assert(A.relevant(profile.name,s));assert.equal(A.profile(s,profile.id).purchasePriceGold,100);});
test('forgedGeneratedProfileWithoutActualIntakeReceiptCannotBecomeSaleStock',()=>{const s=fresh(),q=A.peek(s),id='boutique-pet:intake-forged';q.generatedProfiles={[id]:{...A.data.animals['boutique-pet:fig'],id}};q.animals[id]={id,owner:A.OWNER,status:'available'};assert.equal(A.retail(s,id),false);assert.throws(()=>S.start(s,id));assert.equal(A.catalogue(s).length,47);});

test('Room D retains polished concrete, photographs and the existing restricted routes',()=>{
 const s=fresh();assert.match(P.rooms.D.description,/polished concrete/);assert.match(P.rooms.D.description,/photographs/);
 assert.deepEqual(P.rooms.D.routes,['A','B','C']);assert.equal(P.intent(s,'View adoption gallery'),null);
 walk(s,'D');assert.deepEqual(P.intent(s,'Look at the adoption photos'),{action:'gallery'});
 assert.equal(P.intent(s,"don't inspect the adoption photos"),null);assert.deepEqual(S.gallery(s),[]);
 assert(!P.canEnter(s,'C'));assert.throws(()=>P.move(s,'C'),/arranged/);walk(s,'B');assert.deepEqual(S.gallery(s),[]);
});
test('Only physical handover creates a dated group with each registered pet',()=>{
 const s=fresh(),o=paid(s,undefined,{'boutique-pet:pip':'Pip & Co.'});walk(s,'D');
 assert.deepEqual(S.gallery(s),[]);walk(s,'C');until(s,()=>o.status==='stowing');
 assert.deepEqual(S.gallery(s),[]);walk(s,'D');
 const expected=[{month:1,day:1,pets:[{name:'Pip & Co.',species:'Mongolian gerbil'},{name:'Crumble',species:'Mongolian gerbil'}]}];
 const before=JSON.stringify(s);assert.deepEqual(S.gallery(s),expected);assert.equal(JSON.stringify(s),before);
 S.gallery(s)[0].pets[0].name='changed';A.peek(s).animals[o.animalIds[0]].name='Later name';
 const t=clone(s);S.pay(t,o.id);S.cancel(t,o.id);assert.deepEqual(S.gallery(t),expected);
 delete S.peek(t).receipts[o.receiptId].species;
 const old=JSON.stringify(t);assert.deepEqual(S.gallery(t),expected);assert.equal(JSON.stringify(t),old);
});
test('No photo for a refunded sale even when staff have collected the animals',()=>{
 const s=fresh(),o=paid(s);until(s,()=>o.carrying);S.cancel(s,o.id);until(s,()=>o.status==='cancelled');
 walk(s,'D');assert.deepEqual(S.gallery(clone(s)),[]);assert.equal(s.gold,3000);
});
test('Most recent handovers come first and use their own VR calendar dates',()=>{
 const s=fresh(30*1440+600);finished(s,'boutique-pet:biscuit');walk(s,'A');
 finished(s,'boutique-pet:fig');walk(s,'D');
 const snapshots=S.gallery(s);assert.equal(snapshots.length,2);
 assert.deepEqual(snapshots.map(p=>p.pets[0].name),['Fig','Biscuit']);
 assert.equal(snapshots[0].month,2);assert.equal(snapshots[0].day,1);
 s.worldClock.minutes+=1440*30;assert.deepEqual(S.gallery(s),snapshots);
});
const RoomH=require('./pet-boutique-room-h');
function nextShipment(s,id){
 const sale=finished(s,id),old=clone(A.owned(s));
 S.submitRestocks(s);
 const order=S.peek(s).restockOrders['pet-intake:'+sale.id];
 assert(!order.receipt);s.worldClock.minutes=order.dueAt;
 Object.assign(s.world.sal,{location:'Pet Boutique',room:'A',travel:null,sleeping:false,onBreak:false,security:null});
 assert(F.receive(s,'Pet Boutique',order.id).receipt);
 assert.deepEqual(clone(A.owned(s)),old);
 const snapshot=JSON.stringify(s);
 assert(F.receive(s,'Pet Boutique',order.id).duplicate);assert.equal(JSON.stringify(s),snapshot);
 return S.peek(s).restockOrders[order.id].receipt.animalIds;
}
for(const [key,count,price] of [['sunspot',1,60],['tetra-glimmer',6,30],['koi-dapple',1,100]]){
 test(key+' adult arrivals, group custody, matching forms and idempotent freight',()=>{
  let s=fresh();const id='boutique-pet:'+key,original=clone(A.definition(s,id));
  assert.equal(A.definitions(s).length,47);
  const ids=nextShipment(s,id);
  s=clone(s);
  assert.equal(ids.length,count);assert.equal(A.catalogue(s).length,47);
  assert.deepEqual(A.definition(s,id),original);assert(!RoomH.identity(s,id).adult);
  const profiles=ids.map(k=>A.definition(s,k));
  assert.equal(new Set(profiles.map(p=>p.appearance)).size,count);
  assert.equal(new Set(A.definitions(s).map(p=>p.name)).size,47+count);
  assert.equal(new Set(profiles.map(p=>p.groupId)).size,1);
  for(const p of profiles){
   assert.equal(p.species,original.species);assert.equal(p.stage,'adult');assert.equal(p.sex,'female');
   assert(p.ageMonths>original.ageMonths);assert(!/young fish|juvenile|still growing/i.test(p.temperament+p.size));
   assert.equal(A.profile(s,p.id).purchasePriceGold,price);
   assert.equal(A.profile(s,p.id).companions.length,count-1);
   assert.equal(H.bayFor(p).id,H.bayFor(original).id);
   assert(RoomH.identity(s,p.id).adult);
  }
  s.activeForm='test';s.forms.test={completedTransformation:true,owned:true,appearance:{species:original.species,gender:'Male',age:'Adult'}};
  const f=RoomH.currentForm(s),list=RoomH.roster(s);
  assert.deepEqual(RoomH.partnerOptions(s,list,list.find(p=>p.id===f),s.worldClock.minutes+180).options.map(p=>p.id).sort(),ids.slice().sort());
  assert.equal(RoomH.preview(s,f,ids[0]).chance,.3);
  s.forms.test.appearance.gender='Female';assert(!RoomH.preview(s,f,ids[0]).ok);
 });
 test(key+' subsequent deliveries rotate confirmed sex and preserve the previous adult group',()=>{
  const s=fresh(),ids=nextShipment(s,'boutique-pet:'+key);
  walk(s,'A');advance(s,8);
  const more=nextShipment(s,ids[0]);
  assert.equal(more.length,count);
  for(const id of ids){assert.equal(A.definition(s,id).sex,'female');assert.equal(A.peek(s).animals[id].owner,s.playerId);}
  for(const id of more){assert.equal(A.definition(s,id).sex,'male');assert(!ids.includes(id));}
  assert.equal(RoomH.preview(s,ids[0],more[0]).chance,.3);
  assert.equal(A.catalogue(s).length,47);
 });
}
console.log('TOTAL '+n);
