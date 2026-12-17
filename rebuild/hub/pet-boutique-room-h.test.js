const A=require('node:assert/strict'),K=require('./pet-boutique-boarding'),Pets=require('./pet-boutique-animals'),Sale=require('./pet-boutique-sales'),H=require('./pet-boutique-habitats'),P=require('./pet-boutique'),Sal=require('./sal'),T=require('./terrence'),X=require('./trixie'),Bot=require('./trixie-care-bot'),R=require('./pet-boutique-retail');let count=0;const copy=x=>JSON.parse(JSON.stringify(x));function test(name,f){try{f();count++;console.log('PASS '+name);}catch(e){console.error('FAIL '+name);throw e;}}
function fresh(at=600){const s={slot:3,playerId:'boarding-qa',name:'QA',hub:{location:'Pet Boutique',feed:[]},world:{},worldClock:{minutes:at},forms:{},appearance:{age:30,gender:'Male'},inventory:{keepsake:1},equipment:{},gold:5000,attributes:{},combatResources:{health:80,stamina:70,resolve:60,arousal:0}};P.install();T.install();X.install();Pets.state(s);Sal.state(s);T.state(s);X.state(s);H.state(s).autoStocking=false;R.state(s);K.state(s);P.enter(s);return s;}
function advance(s,n){for(let i=0;i<n;i++){const from=s.worldClock.minutes;s.worldClock.minutes++;Sal.tick(s,from,from+1);T.tick(s,from,from+1);X.tick(s,from,from+1);H.tick(s,from,from+1);K.tick(s,from+1);}}
function until(s,f,max=100){for(let i=0;i<max&&!f();i++)advance(s,1);A(f(),JSON.stringify({now:s.worldClock.minutes,bookings:K.peek(s)?.bookings,desks:K.peek(s)?.deskRequests,sal:{room:s.world.sal.room,travel:s.world.sal.travel},bot:{room:Bot.peek(s)?.room,travel:Bot.peek(s)?.travel}},null,2));}
function walk(s,to){for(const id of X.roomPath(P.state(s).room,to).slice(1)){const r=P.move(s,id);advance(s,r.minutes);}}
function buy(s,id='boutique-pet:pip'){const r=Sale.start(s,id),o=Sale.current(s);walk(s,'C');until(s,()=>s.world[o.worker].room==='C'&&!s.world[o.worker].travel);advance(s,Sale.register(s,r.orderId).minutes);walk(s,'B');until(s,()=>s.world[o.worker].room==='B'&&!s.world[o.worker].travel);advance(s,Sale.pay(s,r.orderId).minutes);walk(s,'C');until(s,()=>o.status==='complete');walk(s,'A');return o;}
const Rm=require('./pet-boutique-room-h'),Clin=require('./clinical-effects'),B='boutique-pet:biscuit',M='boutique-pet:mabel',O='boutique-pet:otis';
function form(s,gender='male'){
 s.activeForm='kibbles';
 s.forms.kibbles={completedTransformation:true,owned:true,mastered:true,personalization:{gender,name:'Oak'}};
 require('../combat/kibbles-form').ensure(s);
 return Rm.currentForm(s);
}
test('Public preview is free for real purchased animals and forms with production lifecycle terms',()=>{
 const s=fresh();buy(s,B);const f=form(s);
 const before=JSON.stringify(s);
 for(const id of [B,f]){
  A.match(Rm.preview(s,id,M).terms,/45 game days/);
 }
 A.equal(JSON.stringify(s),before);
});
test('Dapple is too young and cannot be paired with an unrelated species',()=>{
 const s=fresh();A.match(Rm.preview(s,B,'boutique-pet:koi-dapple').reason,/incompatible/);
 A.equal(Rm.identity(s,'boutique-pet:koi-dapple').adult,false);
});
test('Dog and cat odds and family terms are disclosed before payment',()=>{
 const s=fresh(),before=JSON.stringify(s);
 for(const [male,female] of [[B,M],['boutique-pet:fig','boutique-pet:pippa']]){
  for(const [a,b] of [[male,female],[female,male]]){
   const v=Rm.preview(s,a,b);
   A.equal(v.baseline,0.30);A.equal(v.chance,0.30);A.equal(v.ok,true);
   A.match(v.terms,/No automatic sale/);
  }
 }
 A.equal(JSON.stringify(s),before);
 A.equal(Rm.preview(s,B,'boutique-pet:pippa').chance,undefined);
 A.throws(()=>Rm.registerPair({id:'conflicting',species:['cats','cats'],baseline:0.4,terms:'QA',compatible:()=>true,resolve:()=>({})}),/already has a policy/);
});
test('Dog and cat previews multiply each G adjustment once in either participant order',()=>{
 const s=fresh();
 for(const [male,female] of [[B,M],['boutique-pet:fig','boutique-pet:pippa']]){
  for(const [x,y,expected] of [[1,1,.3],[1.5,1,.45],[1,1.5,.45],[1.5,1.5,.675],[.5,1,.15],[1,.5,.15],[.5,.5,.075],[1.5,.5,.225]]){
   Clin.state(s).bodies['animal:'+male]={virility:{factor:x,expiresAt:1041}};
   Clin.state(s).bodies['animal:'+female]={fertility:{factor:y,expiresAt:1041}};
   for(const ids of [[male,female],[female,male]]){
    A(Math.abs(Rm.preview(s,...ids,1040).chance-expected)<1e-9);
    A.equal(Rm.preview(s,...ids,1041).chance,.30);
   }
  }
 }
});
test('Budgerigars now have the shared baseline and cannot pair with cockatiels',()=>{
 const s=fresh(),birds=Rm.roster(s).filter(p=>p.category==='birds'&&p.species.includes('Budgerigar'));
 const v=Rm.preview(s,birds.find(p=>p.sex==='male').id,birds.find(p=>p.sex==='female').id);
 A.equal(v.chance,.30);A.match(v.terms,/25 game days.*1–4 chicks/);
 A.match(Rm.preview(s,'boutique-pet:kiwi','boutique-pet:luna').reason,/incompatible/);
});
function pair(s,first=B,second=M,startAt=860,scent=false){
 const id=Rm.request(s,{first,second,startAt,scent,firstPick:s.playerId});Rm.decide(s,id,true);return id;
}
function checkin(s,id,at=820){
 advance(s,at-s.worldClock.minutes);Rm.desk(s);until(s,()=>s.world.trixie.room==='B'&&!s.world.trixie.travel);Rm.book(s,id);
}
function inspect(s){const q=Rm.peek(s);return JSON.stringify({at:s.worldClock.minutes,room:s.world.trixie.room,stage:q?.active,receipts:q?.receipts});}
for(const asForm of [false,true])test('Real escort, private clock, payment and reset for '+(asForm?'active form':'purchased pet'),()=>{
 let s=fresh();if(!asForm)buy(s,B);const first=asForm?form(s):B;
 const id=pair(s,first,M,860,asForm),initial=s.gold;
 checkin(s,id);
 A.equal(s.gold,initial-300);A(!Pets.retail(s,M));
 advance(s,860-s.worldClock.minutes);
 A.equal(Rm.peek(s).active?.phase,'private',inspect(s));A.equal(s.world.trixie.room,'G');
 A.equal(Pets.peek(s).animals[M].room,'H');A.equal(P.state(s).room,asForm?'H':'A');
 A.equal(Rm.peek(s).stock.scent,asForm?29:30);
 s=copy(s);advance(s,179);A(!Rm.peek(s).receipts[id]);
 const t=s.world.trixie.wallet.gold,mg=s.world.sal.wallet.gold;
 advance(s,1);A.equal(Rm.peek(s).receipts[id]?.amount,300,inspect(s));
 A.equal(s.world.trixie.wallet.gold-t,240);A.equal(s.world.sal.wallet.gold-mg,60);
 A.equal(Rm.peek(s).receipts[id].result.chance,0.30);
 advance(s,19);A(!Rm.peek(s).active,inspect(s));A.equal(Rm.publicState(s),'Available');
 A.equal(Rm.peek(s).stock.cleaning,39);A.equal(Pets.peek(s).animals[M].room,'E');
 A.equal(Pets.retail(s,M),!Rm.peek(s).receipts[id].result.conceived);A.equal(P.state(s).room,'A');
 if(!asForm)A.equal(Pets.peek(s).animals[B].location,'carried-by-owner');
 Rm.cancel(s,id);A.equal(s.gold,initial-300);
});
function quote(s,plan='daycare',animalId='boutique-pet:pip'){K.requestDesk(s);until(s,()=>{const d=K.peek(s).deskRequests[s.playerId],a=s.world[d.worker];return a.room==='B'&&!a.travel;});return K.quote(s,{animalId,plan});}
function intake(s,plan='daycare',id='boutique-pet:pip'){const q=quote(s,plan,id),r=K.pay(s,q.id),b=K.peek(s).bookings[r.bookingId];advance(s,r.minutes);until(s,()=>b.status==='boarding'&&!b.stage);return b;}
test('Booking fails closed for sterile, pregnant, incompatible, related or absent participants',()=>{
 const s=fresh(),f=form(s),m=Pets.peek(s).animals[M];
 m.reproductive={sterile:true};A.match(Rm.preview(s,f,M).reason,/sterile/);
 m.reproductive={pregnant:true};A.match(Rm.preview(s,f,M).reason,/pregnancy/);
 m.reproductive={};m.incompatibleWith=[f];A.match(Rm.preview(s,f,M).reason,/incompatible/);
 m.incompatibleWith=[];m.closeRelatives=[f];A.match(Rm.preview(s,f,M).reason,/relatives/);
 m.closeRelatives=[];s.activeForm=null;A(!Rm.preview(s,f,M).ok);
});
test('Insufficient funds, broken register and empty supplies never reserve or debit',()=>{
 const s=fresh(820),id=pair(s,form(s),M,860,true);Rm.desk(s);advance(s,7);
 for(const [o,k,v] of [[s,'gold',299],[Rm.peek(s).stock,'cleaning',0],[Rm.peek(s).stock,'scent',0],[H.peek(s).equipment['register-terminal'],'enabled',false]]){
  const before=o[k];o[k]=v;A.throws(()=>Rm.book(s,id));A(!Rm.peek(s).active);A(Pets.retail(s,M));A.equal(o[k],v);o[k]=before;
 }
});
test('Active form interruption, stock use, safe return and one refund through a reload',()=>{
 let s=fresh(820);const id=pair(s,form(s),M,860,true);checkin(s,id);advance(s,60);
 A.throws(()=>P.move(s,'E'),/escorted/);Rm.cancel(s,id);s=copy(s);Rm.cancel(s,id);
 advance(s,20);A.equal(s.gold,5000);A.equal(P.state(s).room,'A');A(!Rm.peek(s).active);
 A.equal(Rm.peek(s).stock.scent,29);A.equal(Rm.peek(s).stock.cleaning,39);A.equal(Rm.peek(s).receipts[id].refund,300);
});
test('Owner can leave, partner returns and the original guest waits for actual collection in E',()=>{
 const s=fresh();buy(s,B);const id=pair(s);checkin(s,id);advance(s,50);P.leave(s);advance(s,190);
 A.equal(Rm.peek(s).active?.phase,'awaiting-owner',inspect(s));A.equal(Pets.peek(s).animals[B].room,'E');A.equal(Pets.peek(s).animals[M].room,"E");A.equal(Pets.retail(s,M),!Rm.peek(s).receipts[id].result.conceived);
 P.enter(s);Rm.collect(s,id);advance(s,18);A(!Rm.peek(s).active,inspect(s));A.equal(Pets.peek(s).animals[B].location,'carried-by-owner');
});
test('No extra treatment stacking or persistence past exact expiry',()=>{
 const s=fresh(820),f=form(s),id=pair(s,f);
 const boost={factor:1.5,expiresAt:1040};
 Clin.state(s).bodies[f]={virility:boost};
 Clin.state(s).bodies['animal:'+M]={fertility:{factor:0.5,expiresAt:1041}};
 checkin(s,id);advance(s,221);A.equal(Rm.peek(s).receipts[id].result.chance,0.15);
});
test('An admitted animal is reserved against collection and resumes its original boarding stay',()=>{
 const s=fresh();buy(s,B);const stay=intake(s,'boarding',B),id=pair(s);
 checkin(s,id);advance(s,55);A.throws(()=>K.requestCollection(s,stay.id),/Room H/);
 A.equal(Pets.peek(s).animals[B].room,'H');advance(s,180);const h=K.peek(s).habitats[stay.habitatId];A(h.activity.startedAt>=1040);A.equal(h.activity.area,'canine-play');advance(s,46);A.equal(Pets.peek(s).animals[B].housingId,stay.habitatId);
 A.equal(K.activeFor(s,B).id,stay.id);A.equal(Pets.peek(s).animals[B].room,'E');
});
test('A second registered owner can approve only their own appointment and withdraw it',()=>{
 const s=fresh();buy(s,B);const m=Pets.peek(s).animals[M];m.owner='other';m.status='owned';m.breedingListed=true;
 const id=pair(s),me=s.playerId;A.throws(()=>Rm.book(s,id),/approve/);
 s.playerId='stranger';A.throws(()=>Rm.decide(s,id,true));s.playerId='other';Rm.decide(s,id,true);
 A.deepEqual(Rm.peek(s).requests[id].approvals,[me,'other']);Rm.cancel(s,id);s.playerId=me;
 A.equal(Rm.peek(s).requests[id].status,'cancelled');A.equal(s.gold,4800);
});
test('Weekend afternoon is prepared before lunch, vacated during lunch and returned by closing',()=>{
 const d=5*1440,s=fresh(d+750),f=form(s),id=pair(s,f,M,d+825);
 checkin(s,id,d+750);advance(s,d+781-s.worldClock.minutes);
 A.equal(s.world.trixie.room,'G');A.equal(Rm.peek(s).active?.phase,'waiting',inspect(s));
 advance(s,239);A.equal(Rm.peek(s).receipts[id]?.amount,300,inspect(s));A.equal(P.state(s).room,'A');A(!Rm.peek(s).active);
});
test('A two-owner match uses the offered boarding identity and both approvals',()=>{
 const s=fresh();buy(s,M);const stay=intake(s,'boarding',M);
 Rm.offer(s,M,true);s.playerId='second-owner';const f=form(s),id=pair(s,f);
 A.throws(()=>Rm.book(s,id),/approve/);s.playerId='boarding-qa';Rm.decide(s,id,true);
 s.playerId='second-owner';checkin(s,id);advance(s,245);
 A.equal(Rm.peek(s).receipts[id]?.amount,300,inspect(s));A.equal(K.activeFor(s,M).id,stay.id);
 A.equal(Pets.peek(s).animals[M].owner,'boarding-qa');A.equal(s.activeForm,'kibbles');
});
test('Signature invalidates scent or time changes after an approval',()=>{
 const s=fresh(820),id=pair(s,form(s));Rm.peek(s).requests[id].scent=true;
 A.throws(()=>Rm.book(s,id),/approve/);A.equal(s.gold,5000);
});
test('Closed days give no check-in, eligible appointments avoid the lunch escort',()=>{
 const s=fresh(1440+600);A.throws(()=>Rm.desk(s));A(Rm.slots(s).every(x=>![1,2].includes(Math.floor(x/1440)%7)));
});
test('No signal from private session leaks names or settings to observers',()=>{
 const s=fresh(820),id=pair(s,form(s),M,860,true);checkin(s,id);advance(s,48);
 const q=Rm.context(s);A.equal(q.status,'Occupied');
 A.doesNotMatch(JSON.stringify(q),/Oak|Mabel|room-h-1|emittedAt/);
 A.equal(P.canEnter(s,'E'),false);
});
test('A Room G priority prevents an escort or charge',()=>{
 const s=fresh(820);form(s);s.world.trixieWork={cases:{g:{status:'active',room:'G'}}};
 A.throws(()=>Rm.desk(s));A.equal(s.gold,5000);
});
test('Cancel before collection restores reservations without a reset or supply use',()=>{
 const s=fresh(820),id=pair(s,form(s));checkin(s,id);Rm.cancel(s,id);
 A.equal(Rm.peek(s).stock.cleaning,40);A.equal(Rm.publicState(s),'Available');A(Pets.retail(s,M));A.equal(s.gold,5000);
});
test('A different owned active feline form is compared using its actual sex and species',()=>{
 const s=fresh(820);s.activeForm='qa-cat';s.forms['qa-cat']={id:'qa-cat',owned:true,completedTransformation:true,bodyType:'feline',appearance:{gender:'Male cat',age:'Adult cat',species:'Domestic shorthair',build:'Small cat'}};
 const f=Rm.currentForm(s);A.equal(Rm.identity(s,f).category,'cats');
 const p=Rm.roster(s).find(p=>p.category==='cats'&&p.sex==='female');
 A.match(Rm.preview(s,f,p.id).terms,/1–5 kittens/);A.match(Rm.preview(s,f,M).reason,/incompatible/);
});
function treatedForm(sex,service){
 const s=fresh(),f=form(s,sex),W=require('./trixie-work');
 walk(s,'B');W.requestDesk(s);until(s,()=>W.ready(s,'B'));
 W.intake(s,{request:service});advance(s,3);
 const c=W.current(s);W.assign(s,c.id,'clinic:'+service);walk(s,'G');
 until(s,()=>W.ready(s,'G')&&c.retrievedAt!=null);W.start(s,c.id);advance(s,10);
 A.equal(c.status,'completed');A.equal(c.recipientKey,f);
 W.clean(s,c.id);walk(s,'B');W.requestDesk(s);until(s,()=>W.ready(s,'B'));W.pay(s,c.id);
 A.equal(s.gold,4850);walk(s,'A');return {s:copy(s),f};
}
for(const [sex,channel] of [['male','virility'],['female','fertility']]){
 for(const [direction,factor] of [['increase',1.5],['decrease',0.5]]){
  test('Room G '+channel+' '+direction+' follows the treated form through reload and H checkout',()=>{
   const {s,f}=treatedForm(sex,sex+'-'+channel+'-'+direction);
   const partner=sex==='male'?M:B;
   const before=JSON.stringify(s),v=Rm.preview(s,f,partner,1040);
   A(v.ok);A.equal(v.treatments[0].factor,factor);A.equal(v.treatments[0].channel,channel);
   A.equal(Rm.preview(s,B,M,1040).treatments.length,0);
   A.equal(JSON.stringify(s),before);
   const id=pair(s,f,partner);checkin(s,id);advance(s,225);
   A.equal(Rm.peek(s).receipts[id].result.chance,0.30*factor);
   A.equal(s.gold,4550);
  });
 }
}
test('A G injection expiring exactly at the H outcome boundary contributes no modifier',()=>{
 const {s,f}=treatedForm('female','female-fertility-increase');
 const boost=Clin.state(s).bodies[f].fertility;
 A.equal(boost.expiresAt-boost.appliedAt,7*1440);
 // Move the original treatment window to a fixture ending exactly at the end of the visit.
 boost.expiresAt=1040;boost.appliedAt=1040-7*1440;
 A.equal(Rm.preview(s,f,B,1039).treatments[0].factor,1.5);
 const v=Rm.preview(s,f,B,1040);
 A.equal(v.treatments[0].factor,1);A.deepEqual(v.treatments[0].expired,['fertility']);
 const id=pair(s,f,B);checkin(s,id);advance(s,225);
 A.equal(Rm.peek(s).receipts[id].result.chance,0.30);
});
test('Heat changes are visible without multiplying conception odds, and sterilization blocks the form',()=>{
 const s=fresh(),f=form(s,'female');
 Clin.state(s).bodies[f]={persistentHeat:{expiresAt:1100},heatIntensity:{factor:0.5,expiresAt:1100}};
 const v=Rm.preview(s,f,B,1040);
 A.equal(v.treatments[0].persistentHeat,true);A.equal(v.treatments[0].heatIntensity,0.5);A.equal(v.treatments[0].factor,1);
 const id=pair(s,f,B);checkin(s,id);advance(s,225);
 A.equal(Rm.peek(s).receipts[id].result.chance,0.30);
 Clin.state(s).bodies[f].sterilization={permanent:true};
 const blocked=Rm.preview(s,f,B,2000);A(!blocked.ok);A(blocked.treatments[0].sterilized);
});
test('Two dirty covers join Friday rotation and return Monday without replenishing the scent unit',()=>{
 const laundry=require('./pet-boutique-laundry'),s=fresh(820),id=pair(s,form(s),M,860,true);
 laundry.state(s);checkin(s,id);advance(s,245);
 const q=Rm.peek(s),used=Object.values(q.linens).filter(x=>x.condition==='used');A.equal(used.length,2);
 const friday=4*1440+1080,monday=7*1440+600;
 laundry.tick(s,s.worldClock.minutes,friday);A(used.every(i=>i.laundryShipmentId));
 laundry.tick(s,friday,monday);A(used.every(i=>i.condition==='clean'&&i.location==='Pet Boutique:H'&&!i.laundryShipmentId));A.equal(q.stock.scent,29);
});
test('No sale, boarding or display reservation overlaps Room H and the room expands to fit',()=>{
 const s=fresh(820);const id=pair(s,form(s));Pets.peek(s).animals[M].requiredHabitatMetres=[17,13,7];checkin(s,id);
 A.deepEqual(Rm.peek(s).active.internalMetres,[17,13,7]);A(!Pets.catalogue(s).some(p=>p.id===M));A.throws(()=>Pets.profile(s,M));
 Rm.cancel(s,id);A(Pets.retail(s,M));
});

function resolveVisit(s,one,two,roll,countRoll=0){
 const id=pair(s,one,two);
 return finishVisit(s,id,roll,countRoll);
}
function finishVisit(s,id,roll,countRoll){
 checkin(s,id);advance(s,1039-s.worldClock.minutes);
 const original=Math.random;
 // Control only H's outcome and inheritance rolls at the exact end minute.
 try{
  const values=[roll,countRoll];
  Math.random=()=>values.shift()??0.25;
  s.worldClock.minutes=1040;Rm.tick(s,1040);
 }finally{Math.random=original;}
 const result=Rm.peek(s).receipts[id].result;
 advance(s,20);
 return result;
}
function jump(s,at){s.worldClock.minutes=at;Rm.tick(s,at);}
test('A failed roll settles the appointment without creating a pregnancy',()=>{
 const s=fresh(820),f=form(s,'female');
 const r=resolveVisit(s,f,B,.30);
 A(!r.conceived);A.equal(s.gold,4700);A(!s.forms.kibbles.pregnancy);A(!Rm.peek(s).expecting);
 jump(s,100000);A.deepEqual(Rm.families(s),[]);A(!Rm.peek(s).offspring);
});
for(const cat of [false,true])for(const max of [false,true])test((cat?'Feline':'Canine')+' form delivers the '+(max?'maximum':'minimum')+' litter exactly once',()=>{
 let s=fresh(820);
 if(cat){
  s.activeForm='priya-cat';s.forms['priya-cat']={owned:true,mastered:true,completedTransformation:true,bodyType:'feline',appearance:{gender:'Female cat',age:'Adult cat',species:'Domestic shorthair',build:'Small cat'}};
 }else form(s,'female');
 const f=Rm.currentForm(s),mate=cat?'boutique-pet:fig':B;
 const r=resolveVisit(s,mate,f,0,max?.999:0),due=1040+45*1440;
 A.equal(r.lifecycle.dueAt,due);
 const storage=require('./form-storage'),release=cat?require('./priya-cat').release:require('../combat/kibbles-form').release;
 s=copy(s);jump(s,due-1);A(storage.pregnancyLocked(s));
 A.throws(()=>release(s),/until delivery/);A.throws(()=>storage.assertNoAutonomousChip(s,'erin'),/until delivery/);
 A(!storage.canEquip(s,'erin'));A.match(Rm.preview(s,f,mate).reason,/pregnancy/);
 A.match(Clin.applicability(s,'female-fertility-increase').reason,/pregnant/);A(!Rm.peek(s).offspring);
 s.world.trixie.routine.lastMinute=due-1;s.worldClock.minutes=due;X.tick(s,due-1,due);A(!storage.pregnancyLocked(s));
 const kids=Rm.families(s)[0].children;
 A.equal(kids.length,max?(cat?5:6):1);A.equal(new Set(kids.map(k=>k.id)).size,kids.length);
 for(const k of kids){
  A.deepEqual(k.parents,[f,'animal:'+mate]);A.equal(k.bornAt,due);
  A.deepEqual(k.traits.map(t=>t.from).sort(),k.parents.slice().sort());
  A.deepEqual(k.ownerIds,max?[]:[s.playerId]);A.equal(k.allocationPending,max);A.equal(k.owner,max?null:s.playerId);
  A(!Pets.retail(s,k.id));A(k.traits.every(t=>t.value));A.equal(k.status,'newborn');
 }
 const gold=s.gold;s=copy(s);jump(s,due+86400);
 A.deepEqual(Rm.families(s)[0].children,kids.map(c=>({...c,status:"adult"})));A.equal(s.gold,gold);A(!Rm.peek(s).expecting);
 if(!cat){release(s);A(!s.activeForm);}
 s.playerId='another-player';A.deepEqual(Rm.families(s),[]);
});
test('A pregnant form resists full-moon replacement and ordinary escape',()=>{
 const s=fresh(820),f=form(s,'female');
 resolveVisit(s,f,B,0);
 const Q=require('./markus'),S=require('./form-storage');
 S.acquire(s,Q.ID,Q.createRecord(s.combatResources));Q.ensure(s).mastered=true;
 const stop=Q.registerLunarCalendar(()=>[{id:'locked',night:1,start:1140,end:1860}]);
 try{Q.tick(s,1139,1140);A.equal(s.activeForm,'kibbles');A(s.forms.kibbles.completedTransformation);}finally{stop();}
 A.throws(()=>require('./form-minds').escape(s),/until delivery/);
});
test('A pregnant retail animal cannot be sold and a large clock jump delivers only once',()=>{
 let s=fresh(820);const r=resolveVisit(s,form(s),M,.01);
 A(!Pets.retail(s,M));A(Pets.peek(s).animals[M].pregnancy.active);
 A(!s.forms.kibbles.pregnancy);s=copy(s);
 jump(s,r.lifecycle.dueAt+1000);A(Pets.retail(s,M));
 A.equal(Rm.families(s)[0].children[0].bornAt,r.lifecycle.dueAt);
 A.equal(Pets.peek(s).animals[M].owner,'business:pet-boutique');
});
test('Two owned animals keep one owner for their offspring, with no auto-sale',()=>{
 const s=fresh();buy(s,B);buy(s,M);
 const r=resolveVisit(s,B,M,0);jump(s,r.lifecycle.dueAt);
 const kid=Rm.families(s)[0].children[0];
 A.equal(kid.owner,s.playerId);A(!kid.allocationPending);A(!Pets.retail(s,kid.id));A.equal(s.gold,4300);
});

function privatePair(){
 const s=fresh();buy(s,M);intake(s,'boarding',M);Rm.offer(s,M,true);
 s.playerId='second-owner';
 const first=form(s);
 return {s,options:{first,second:M,startAt:860,firstPick:'boarding-qa'}};
}
function privateDelivery(count){
 const {s,options}=privatePair(),id=Rm.request(s,options);
 Rm.decide(s,id,true);s.playerId='boarding-qa';Rm.decide(s,id,true);
 s.playerId='second-owner';
 const r=finishVisit(s,id,.02,(count-.5)/6);
 jump(s,r.lifecycle.dueAt);
 return {s,id};
}
test('A private booking requires an agreed owner and invalidates edits to first pick',()=>{
 const {s,options}=privatePair();
 for(const firstPick of [undefined,'other','business:pet-boutique'])A.throws(()=>Rm.request(s,{...options,firstPick}),/first pick/);
 const id=Rm.request(s,options),r=Rm.peek(s).requests[id];
 Rm.decide(s,id,true);s.playerId='boarding-qa';
 r.firstPick='second-owner';A.throws(()=>Rm.decide(s,id,true),/closed/);
 r.firstPick='boarding-qa';Rm.decide(s,id,true);
 s.playerId='second-owner';r.firstPick='second-owner';
 const before=s.gold;A.throws(()=>Rm.book(s,id),/approve/);A.equal(s.gold,before);
});
test('A single puppy belongs to the agreed first owner even when the other owner paid',()=>{
 const {s,id}=privateDelivery(1),[family]=Rm.families(s);
 A.equal(family.children[0].owner,'boarding-qa');A.equal(family.next,null);
 A.throws(()=>Rm.pick(s,id,family.children[0].id),/unassigned/);
});
for(const n of [4,5])test('Private owners alternate for '+n+' offspring with saved picks and no duplicates',()=>{
 let {s,id}=privateDelivery(n);
 const payer=s.playerId,other='boarding-qa',gold=s.gold;
 const before=copy(Rm.families(s)[0].children),young=before.map(c=>c.id);
 A.throws(()=>Rm.pick(s,id,young[0]),/turn/);
 s.playerId='outsider';A.throws(()=>Rm.pick(s,id,young[0]),/party/);A.deepEqual(Rm.families(s),[]);
 for(let i=0;i<n-1;i++){
  s.playerId=i%2?payer:other;
  const next=young[n-1-i];
  A.equal(Rm.families(s)[0].next,s.playerId);
  A.throws(()=>Rm.pick(s,id,'room-h-9-young-1'),/unassigned/);
  Rm.pick(s,id,next);
  s=copy(s);jump(s,s.worldClock.minutes+1);
  A.throws(()=>Rm.pick(s,id,next),/unassigned/);
 }
 const f=Rm.families(s)[0];A.equal(f.next,null);
 for(const [i,kid] of f.children.entries()){
  A.equal(kid.owner,(n-i)%2?other:payer);A.deepEqual(kid.ownerIds,[kid.owner]);A(!kid.allocationPending);
  A.deepEqual(kid.traits,before[i].traits);A.deepEqual(kid.parents,before[i].parents);A(!Pets.retail(s,kid.id));
 }
 A.equal(s.gold,gold);
});
test('The shop follows the paying customer and takes only the first unclaimed child on each turn',()=>{
 let s=fresh(820);const f=form(s,'female');
 A.throws(()=>Rm.request(s,{first:f,second:B,startAt:860,firstPick:'business:pet-boutique'}),/first pick/);
 const r=resolveVisit(s,f,B,0,.99);jump(s,r.lifecycle.dueAt);
 const id=r.lifecycle.id,keys=Rm.families(s)[0].children.map(k=>k.id);
 for(const j of [5,4,3]){
  A.equal(Rm.families(s)[0].next,s.playerId);
  Rm.pick(s,id,keys[j]);s=copy(s);
 }
 const shop='business:pet-boutique',me=s.playerId;
 A.deepEqual(Rm.families(s)[0].children.map(c=>c.owner),[shop,shop,shop,me,me,me]);
 A.equal(s.gold,4700);A(!Pets.retail(s,keys[0]));
});
test('Legacy private litters remain unassigned until both original owners agree',()=>{
 let {s,id}=privateDelivery(3);
 const q=Rm.peek(s);delete q.requests[id].firstPick;delete q.pickVersion;delete q.receipts[id].result.lifecycle.order;
 jump(s,s.worldClock.minutes+1);
 A.equal(Rm.families(s)[0].next,null);Rm.agreeFirst(s,id,'second-owner');s=copy(s);
 s.playerId='boarding-qa';Rm.agreeFirst(s,id,'boarding-qa');A.equal(Rm.families(s)[0].next,null);
 Rm.agreeFirst(s,id,'second-owner');A.equal(Rm.families(s)[0].next,'second-owner');
 A.throws(()=>Rm.agreeFirst(s,id,'boarding-qa'),/already/);
});

function nurseryFixture(cat=false,n=2){
 const s=fresh(600),id='room-h-1',q=Rm.state(s),at=600;
 const planned=Array.from({length:n},(_,i)=>({id:id+'-young-'+(i+1),name:(cat?'Kitten ':'Puppy ')+'1-'+(i+1),
  category:cat?'cats':'dogs',sex:i%2?'male':'female',traits:[{from:'animal:'+M,value:'Golden'},{from:'animal:'+B,value:'Gentle'}]}));
 q.requests[id]={id,ownerIds:[s.playerId,s.playerId],owners:[s.playerId],payer:s.playerId,status:'completed'};
 const parents=[M,B].map(k=>({ownerId:s.playerId,key:'animal:'+k,name:k}));
 q.receipts[id]={id,result:{lifecycle:{id,parents,planned,status:'expecting'}}};
 Pets.peek(s).animals[M].pregnancy={active:true,appointmentId:id};
 q.expecting={[id]:{animalId:M,dueAt:at}};
 Rm.tick(s,at);K.tick(s,at+1);
 return s;
}
function ageTo(s,elapsed){
 const at=600+elapsed;
 jump(s,at);K.tick(s,at);
 // Set routine cursors at the fixture boundary, then run actual minute steps.
 for(const k of ['trixie','sal','terrence'])if(s.world[k].routine)s.world[k].routine.lastMinute=at;
 return Rm.families(s)[0].children;
}
function meet(s,id){
 K.nurseryDesk(s,id);const b=K.peek(s).nurseryJobs[s.playerId];
 until(s,()=>s.world[b.worker].room==='B'&&!s.world[b.worker].travel);
 return b;
}
for(const cat of [false,true])test((cat?'Kittens':'Puppies')+' stay together in E then age at exact day 15, 30 and 60 boundaries',()=>{
 let s=nurseryFixture(cat);
 const kids=Rm.families(s)[0].children,ids=kids.map(c=>c.id),traits=copy(kids[0].traits);
 A.deepEqual(K.peek(s).habitats[kids[0].housingId].animalIds,ids);
 for(const [day,stage] of [[1,'newborn'],[15,'young'],[30,'juvenile'],[60,'adult']]){
  const t=(day-1)*1440;
  if(day>1){
   const [prior]=ageTo(s,t-1);A.notEqual(prior.status,stage);
   if(day===15)A.throws(()=>K.nurseryDesk(s,prior.id),/day 15/);
  }
  s=copy(s);const [k]=ageTo(s,t);
  A.equal(k.status,stage);A.equal(Pets.definition(s,k.id).stage,stage);
  A.equal(k.owner,s.playerId);A.deepEqual(k.traits,traits);A.equal(k.room,'E');
  A(!Pets.retail(s,k.id));A(!Pets.owned(s).some(p=>p.id===k.id));
  A.equal(K.peek(s).habitats[k.housingId].animalIds.length,day===1?2:1);
 }
 const [k]=ageTo(s,140*1440);advance(s,2);
 A(K.peek(s).habitats[k.housingId].careMinutes>0);A.equal(k.status,'adult');A.equal(k.owner,s.playerId);
});
test('Counter naming, pickup from E, carrier handover at B, later growth and duplicate protection',()=>{
 let s=nurseryFixture(),[c]=ageTo(s,14*1440);
 const {id}=c,me=s.playerId,price=s.gold,qty=Sale.state(s).transportPackages;
 s.playerId='other';A.throws(()=>K.nurseryDesk(s,id),/assigned/);s.playerId=me;
 A.throws(()=>K.nurseryOrder(s,id,'Name'),/associate/);
 meet(s,id);A.throws(()=>K.nurseryOrder(s,id,'x'.repeat(61)),/name/);
 K.nurseryOrder(s,id,' Juniper ',false);A.equal(c.name,'Juniper');A.equal(c.room,'E');
 const job=meet(s,id);K.nurseryOrder(s,id,'Juniper');A.throws(()=>K.nurseryOrder(s,id,'Again'));
 until(s,()=>job.carrying);A.equal(s.world[job.worker].room,'E');A(!Pets.owned(s).length);
 s=copy(s);until(s,()=>!!Rm.peek(s).offspring[id].collectedAt);
 A.equal(s.world[job.worker].room,'B');A.equal(s.gold,price);A.equal(Sale.state(s).transportPackages,qty-1);
 until(s,()=>!K.peek(s).nurseryJobs[me]);s=copy(s);
 const a=Pets.owned(s).find(x=>x.id===id);A.equal(a.name,'Juniper');A.equal(a.location,'carried-by-owner');
 A.deepEqual(s.itemDefinitions[a.transportId].animalIds,[id]);A.deepEqual(a.parents,c.parents);
 A.throws(()=>K.nurseryDesk(s,id),/already/);A(!Rm.identity(s,id).adult);A(!Pets.retail(s,id));
 ageTo(s,29*1440);A.match(Pets.definition(s,id).appearance,/Developing/);
 ageTo(s,59*1440);A(Rm.identity(s,id).adult);A.match(Rm.preview(s,id,B).reason,/relatives/);
 A.equal(Pets.owned(s).filter(p=>p.id===id).length,1);A.equal(Sale.state(s).transportPackages,qty-1);
});

function saleFixture(cat=false){
 const s=nurseryFixture(cat);
 const [c]=ageTo(s,14*1440);
 const o=buy(s,cat?'boutique-pet:fig':B);
 return {s,id:c.id,o};
}
function sellDesk(s,id){
 K.nurseryDesk(s,id,true);
 const b=K.peek(s).nurseryJobs[s.playerId];
 until(s,()=>K.nurseryReady(s,b));return b;
}
for(const cat of [false,true])test('Approval, stock replacement and retail handover for a '+(cat?'cat':'dog'),()=>{
 let {s,id,o}=saleFixture(cat);const price=cat?50:100,gold=s.gold,till=R.state(s).till;
 sellDesk(s,id);const quote=Sale.quoteOffspring(s,id);
 A.equal(quote.terms.amount,price);A.equal(quote.terms.retail,2*price);
 A.equal(s.gold,gold);A.equal(R.state(s).till,till);
 s=copy(s);A.throws(()=>Sale.confirmOffspring(s,id,'bad-id'),/Review/);
 const receipt=Sale.confirmOffspring(s,id,quote.id);
 A.equal(receipt.worker,s.world.boutiqueSales.offspringReceipts[quote.id].worker);
 A.equal(s.gold,gold+price);A.equal(R.state(s).till,till-price);
 A.equal(Pets.profile(s,id).purchasePriceGold,2*price);
 A.equal(Pets.catalogue(s,cat?'cats':'dogs').length,4);
 A.equal(K.peek(s).habitats['nursery:'+id],undefined);
 const order=Sale.peek(s).restockOrders['pet-intake:'+o.id];
 A.equal(order.localAnimalId,id);
 const patches=Sale.intakePatches(s,[{id:order.id,lines:[{id:order.id,quantity:1}]}],{id:'delivery',at:s.worldClock.minutes});
 A(require('./legacy-autonomy').transaction(patches).ok);
 A.equal(Pets.catalogue(s,cat?'cats':'dogs').length,4);
 s=copy(s);A.throws(()=>Sale.confirmOffspring(s,id,quote.id));A.equal(s.gold,gold+price);
 const buyback=buy(s,id);A.equal(buyback.totalGold,2*price);
 A.equal(Pets.owned(s).filter(p=>p.id===id).length,1);
 A(Pets.data.animals[buyback.templateIds[0]]);A.throws(()=>K.nurseryDesk(s,id,true));
});
test('Full stock, premature offers, wrong owner and free decline cannot change custody or pay',()=>{
 const s=nurseryFixture(),[c]=ageTo(s,14*1440-1),id=c.id;
 A.throws(()=>K.nurseryDesk(s,id,true),/day 15/);
 ageTo(s,14*1440);s.playerId='another';A.throws(()=>K.nurseryDesk(s,id,true),/assigned/);s.playerId=c.owner;
 sellDesk(s,id);A.throws(()=>Sale.quoteOffspring(s,id),/enough dogs/);
 Sale.declineOffspring(s,id);buy(s,B);sellDesk(s,id);
 const gold=s.gold,till=R.state(s).till,q=Sale.quoteOffspring(s,id);
 Sale.declineOffspring(s,id);A.throws(()=>Sale.confirmOffspring(s,id,q.id));
 A.equal(s.gold,gold);A.equal(R.state(s).till,till);A.equal(c.owner,s.playerId);A(!c.saleId);A.equal(c.room,'E');
});
test('Recheck stock and unreserved funds before paying, with no double claim',()=>{
 const {s,id}=saleFixture();sellDesk(s,id);const q=Sale.quoteOffspring(s,id),gold=s.gold;
 const host=R.state(s),till=host.till;
 host.retailEconomy.freightReservations={test:{amount:till*100,status:'reserved'}};
 A.throws(()=>Sale.confirmOffspring(s,id,q.id),/unreserved/);A.equal(s.gold,gold);
 delete host.retailEconomy.freightReservations;
 const a=Pets.peek(s).animals[B];a.owner=Pets.OWNER;a.status='available';
 A.throws(()=>Sale.confirmOffspring(s,id,q.id),/enough dogs/);A.equal(s.gold,gold);A.equal(host.till,till);
});
test('A separate form owner and wearer are paid once across reload and identity change',()=>{
 let {s,id}=saleFixture(true);
 const life=Rm.peek(s).receipts['room-h-1'].result.lifecycle;
 life.parents[0]={ownerId:s.playerId,participant:'wearer',key:'form:wearer:cat'};
 sellDesk(s,id);const q=Sale.quoteOffspring(s,id),gold=s.gold;
 A.deepEqual(q.terms.shares.map(x=>x.gold),[25,25]);
 Sale.confirmOffspring(s,id,q.id);A.equal(s.gold,gold+25);
 s=copy(s);s.playerId='wearer';s.gold=10;jump(s,s.worldClock.minutes+1);A.equal(s.gold,35);
 s=copy(s);jump(s,s.worldClock.minutes+1);A.equal(s.gold,35);
});
test('A collected puppy is removed from its carrier and escorted from B to E before listing',()=>{
 let {s,id}=saleFixture();
 meet(s,id);K.nurseryOrder(s,id,'Maple');until(s,()=>!K.peek(s).nurseryJobs[s.playerId]);
 const box=Pets.peek(s).animals[id].transportId;
 sellDesk(s,id);const q=Sale.quoteOffspring(s,id);Sale.confirmOffspring(s,id,q.id);
 A(!Pets.retail(s,id));A(!s.itemDefinitions[box].animalIds.includes(id));
 s=copy(s);until(s,()=>!K.peek(s).nurseryJobs[s.playerId]);
 A.equal(Pets.profile(s,id).room,'E');A.equal(Pets.profile(s,id).name,'Maple');
});

const hazel='boutique-pet:hazel',thistle='boutique-pet:thistle',pepper='boutique-pet:pepper',pudding='boutique-pet:pudding';
function rabbitForm(s){
 s.activeForm='qa-rabbit';
 s.forms[s.activeForm]={id:s.activeForm,name:'Oak',owned:true,completedTransformation:true,bodyType:'rabbit',
  appearance:{gender:'Male rabbit',age:'Adult rabbit',species:'Rabbit',build:'Small rabbit'}};
 return Rm.currentForm(s);
}
function ownedBuck(s){
 const stock=Pets.state(s),id='boutique-pet:intake-qa-male';
 stock.generatedProfiles={[id]:{...copy(Pets.data.animals[hazel]),id,name:'Oak',sex:'male',groupId:id,intakeReceiptId:'fixture'}};
 stock.intakeReceipts={fixture:{animalIds:[id]}};
 stock.animals[id]={...copy(stock.animals[hazel]),id,profileId:id,name:'Oak',owner:s.playerId,status:'owned',groupId:id,
  location:'carried-by-owner',room:null,transportId:'qa',housingId:'qa'};
 s.itemDefinitions={qa:{holder:s.playerId,owner:s.playerId,location:'inventory',animalIds:[id]}};s.inventory.qa=1;
 return id;
}
test('Rabbit preview keeps four female residents, same-species rule and body-specific Room G expiry',()=>{
 const s=fresh(820),f=rabbitForm(s);
 for(const id of [hazel,thistle,pepper,pudding]){
  A.equal(Rm.identity(s,id).sex,'female');
  const v=Rm.preview(s,id,f);A.equal(v.chance,.30);A.match(v.terms,/30 game days.*1–4 kits/);
 }
 A(!Rm.preview(s,hazel,pepper).ok);A(!Rm.preview(s,f,M).ok);
 Clin.state(s).bodies[f]={virility:{factor:1.5,expiresAt:1041}};
 A(Math.abs(Rm.preview(s,f,hazel,1040).chance-.45)<1e-9);A.equal(Rm.preview(s,f,hazel,1041).chance,.3);
 Clin.state(s).bodies['animal:'+hazel]={fertility:{factor:0.5,expiresAt:1042}};
 A.equal(Rm.preview(s,f,hazel,1041).chance,.15);
 Clin.state(s).bodies[f].sterilization={permanent:true};
 A(!Rm.preview(s,f,hazel).ok);A.equal(s.gold,5000);
});
for(const [dam,friend,max] of [[hazel,thistle,false],[pepper,pudding,true]])test('Rabbit '+dam+' keeps companion through escort and delivers '+(max?'four kits':'one kit')+' once',()=>{
 let s=fresh(820);
 const buck=max?ownedBuck(s):rabbitForm(s),id=pair(s,buck,dam);
 const r=finishVisit(s,id,.299,max?.999:0),due=1040+30*1440;
 A.equal(s.gold,4700);A.equal(r.lifecycle.dueAt,due);
 A.equal(r.keys.length,2);A(!r.keys.includes('animal:'+friend));
 const animals=Pets.peek(s).animals;
 A(animals[dam].pregnancy.active);A(!animals[friend].pregnancy);
 A.equal(animals[dam].housingId,animals[friend].housingId);
 A(!Pets.retail(s,friend));A(!Pets.retail(s,dam));
 for(const k of [dam,friend]){A.equal(animals[k].room,'E');A(!Rm.reserved(s,k));}
 if(max)A.deepEqual(s.itemDefinitions.qa.animalIds,[buck]);
 s=copy(s);jump(s,due-1);A(!Rm.peek(s).offspring);
 jump(s,due);K.tick(s,due);s=copy(s);jump(s,due+1);
 const kids=Object.values(Rm.peek(s).offspring);A.equal(kids.length,max?4:1);
 for(const k of kids){
  A.match(k.name,/^Kit /);A.equal(k.bornAt,due);A.equal(k.room,'E');
  A.deepEqual(k.parents,['animal:'+dam,max?'animal:'+buck:buck]);
  const p=Pets.definition(s,k.id);A.equal(p.species,'Rabbit');A.equal(p.size,'newborn rabbit');A.deepEqual(p.care,Pets.data.animals[hazel].care);
 }
 A(!Pets.peek(s).animals[dam].pregnancy.active);
 A(Pets.retail(s,friend));A(Pets.retail(s,dam));
});
test('Rabbit partner cancellation after reload returns both residents without payment or pregnancy',()=>{
 let s=fresh(820);const id=pair(s,rabbitForm(s),thistle);
 checkin(s,id);advance(s,861-s.worldClock.minutes);s=copy(s);
 const a=Pets.peek(s).animals;
 A.equal(a[hazel].housingId,id+':companion-retreat');A.equal(a[thistle].housingId,id);
 A(Rm.reserved(s,hazel));A(!Rm.reserved(s,pudding));
 Rm.cancel(s,id);advance(s,25);A.equal(s.gold,5000);
 for(const k of [hazel,thistle]){A(!Rm.reserved(s,k));A.equal(a[k].room,'E');A(!a[k].pregnancy);}
});
test('Unavailable rabbit companion stops check-in before payment or reservation',()=>{
 const s=fresh(820),id=pair(s,rabbitForm(s),hazel);
 Pets.peek(s).animals[thistle].handler='sal';
 A.throws(()=>checkin(s,id),/receiving care/);A.equal(s.gold,5000);A(!Rm.reserved(s,hazel));
});
test('Purchased bonded rabbits travel and return together on a failed roll',()=>{
 const s=fresh();buy(s,hazel);
 const a=Pets.peek(s).animals,box=a[hazel].transportId;
 A.equal(a[thistle].transportId,box);A(box);
 const f=rabbitForm(s);const r=resolveVisit(s,f,hazel,.30);
 A(!r.conceived);A.deepEqual([...s.itemDefinitions[box].animalIds].sort(),[hazel,thistle]);
 for(const id of [hazel,thistle]){A.equal(a[id].owner,s.playerId);A(!Rm.reserved(s,id));}
});

function kitOfferFixture(){
 const s=nurseryFixture(),kids=Object.values(Rm.peek(s).offspring);
 for(const [i,k] of kids.entries())Object.assign(k,{category:'rabbits',sex:'female',name:['Mint','Rose'][i]});
 ageTo(s,14*1440);
 return {s,ids:kids.map(k=>k.id)};
}
function askPair(s,ids){
 K.nurseryDesk(s,ids[0],true,ids[1]);
 const b=K.peek(s).nurseryJobs[s.playerId];
 until(s,()=>K.nurseryReady(s,b));
 return Sale.quoteOffspring(s,ids[0]);
}
test('Rabbit desk excludes singles, duplicate, incompatible, unassigned, different-owner, too young and non-rabbit companions',()=>{
 const {s,ids:[x,y]}=kitOfferFixture(),kids=Rm.peek(s).offspring,base=copy(kids[y]);
 for(const other of [undefined,x])A.throws(()=>K.nurseryDesk(s,x,true,other),/different/);
 for(const invalid of [{category:'cats'},{owner:'other'},{allocationPending:true},{bornAt:601},{incompatibleWith:[x]},{recovering:true},{saleId:'old'}]){
  kids[y]={...base,...invalid};
  A.deepEqual(Sale.rabbitChoices(s,x),[]);A.throws(()=>K.nurseryDesk(s,x,true,y));
 }
 kids[y]=base;A.equal(Sale.rabbitChoices(s,x)[0].id,y);
 A.throws(()=>askPair(s,[x,y]),/enough rabbits/);
 Sale.declineOffspring(s,x);A.equal(s.gold,5000);
});
test('Rabbit offer requires two stock spaces, rechecks both owners and compatibility, and can be declined for free',()=>{
 const {s,ids}=kitOfferFixture(),[x,y]=ids;
 const a=Pets.peek(s).animals;
 a[hazel].owner='other';A.throws(()=>askPair(s,ids),/enough rabbits/);Sale.declineOffspring(s,x);
 a[thistle].owner='other';
 R.state(s).till=80;
 const gold=s.gold,host=R.state(s),till=host.till,offer=askPair(s,ids),kids=Rm.peek(s).offspring;
 kids[y].owner='other';A.throws(()=>Sale.confirmOffspring(s,x,offer.id),/assigned/);kids[y].owner=s.playerId;
 kids[y].incompatibleWith=[x];A.throws(()=>Sale.confirmOffspring(s,x,offer.id),/share/);delete kids[y].incompatibleWith;
 a[thistle].owner=Pets.OWNER;A.throws(()=>Sale.confirmOffspring(s,x,offer.id),/enough/);a[thistle].owner='other';
 host.till=39;A.throws(()=>Sale.confirmOffspring(s,x,offer.id),/unreserved/);host.till=till;
 Sale.declineOffspring(s,x);A.equal(s.gold,gold);A.equal(host.till,till);
 for(const id of ids){A(!kids[id].saleId);A(!a[id]);A.equal(kids[id].owner,s.playerId);}
});
for(const collected of [0,1,2])test('Confirmed rabbit offer with '+collected+' collected, single payment, group restock and resale',()=>{
 let {s,ids}=kitOfferFixture();const [x,y]=ids;
 const order=buy(s,hazel),boxes=[];
 for(const id of ids.slice(2-collected)){
  meet(s,id);K.nurseryOrder(s,id);
  until(s,()=>!K.peek(s).nurseryJobs[s.playerId]);boxes.push(Pets.peek(s).animals[id].transportId);
 }
 const gold=s.gold,till=R.state(s).till,offer=askPair(s,ids);
 A.equal(offer.terms.amount,40);A.equal(offer.terms.retail,80);A.deepEqual(offer.terms.animalIds,ids);
 s=copy(s);const sold=Sale.confirmOffspring(s,x,offer.id);
 A.equal(sold.name,'Mint and Rose');A.equal(s.gold,gold+40);A.equal(R.state(s).till,till-40);
 for(const box of boxes)A.deepEqual(s.itemDefinitions[box].animalIds,[]);
 if(collected){
  for(const id of ids)A(!Pets.retail(s,id));
  until(s,()=>K.peek(s).nurseryJobs[s.playerId]?.carrying);
  s=copy(s);until(s,()=>!K.peek(s).nurseryJobs[s.playerId]);
 }
 s=copy(s);A.throws(()=>Sale.confirmOffspring(s,x,offer.id));A.equal(s.gold,gold+40);
 for(const id of ids){
  const p=Pets.profile(s,id);A.equal(p.room,'E');A.equal(p.purchasePriceGold,80);A.equal(p.companions.length,1);
  A.equal(Rm.peek(s).offspring[id].saleId,offer.id);A(!K.peek(s).habitats['nursery:'+id]);
 }
 A.equal(Pets.profile(s,x).housingId,Pets.profile(s,y).housingId);
 const o=Sale.peek(s).restockOrders['pet-intake:'+order.id];A.deepEqual(o.localAnimalIds,ids);
 const patches=Sale.intakePatches(s,[{id:o.id,lines:[{id:o.id,quantity:1}]}],{id:'delivery',at:s.worldClock.minutes});
 A(require('./legacy-autonomy').transaction(patches).ok);
 A.equal(Pets.catalogue(s,'rabbits').length,4);
 const purchase=buy(s,y);A.deepEqual([...purchase.animalIds].sort(),ids);A.equal(purchase.totalGold,80);A.equal(s.gold,gold-40);
 A.deepEqual([...purchase.templateIds].sort(),[...order.templateIds].sort());
 A.equal(Pets.peek(s).animals[x].transportId,Pets.peek(s).animals[y].transportId);
 A.throws(()=>K.nurseryDesk(s,x,true,y));
});
test('Rabbit pair proceeds honor the form split once for both kits across saves',()=>{
 const {s,ids}=kitOfferFixture();
 buy(s,hazel);
 const life=Rm.peek(s).receipts['room-h-1'].result.lifecycle;
 life.parents[0]={ownerId:s.playerId,participant:'wearer',key:'form:wearer:bunny'};
 const price=s.gold,offer=askPair(s,ids);
 A.deepEqual(offer.terms.shares,[{id:'wearer',gold:20},{id:s.playerId,gold:20}]);
 Sale.confirmOffspring(s,ids[0],offer.id);A.equal(s.gold,price+20);
 const visitor=copy(s);visitor.playerId='wearer';visitor.gold=0;Sale.settleShares(visitor);Sale.settleShares(visitor);
 A.equal(visitor.gold,20);
});
test('A sold rabbit pair still travels together at maturity after retail handover',()=>{
 const {s,ids}=kitOfferFixture();
 buy(s,hazel);
 const offer=askPair(s,ids);
 Sale.confirmOffspring(s,ids[0],offer.id);
 buy(s,ids[0]);ageTo(s,59*1440);
 const at=s.worldClock.minutes+260,id=pair(s,rabbitForm(s),ids[0],at);
 checkin(s,id,at-40);
 A(Rm.reserved(s,ids[1]));advance(s,at+1-s.worldClock.minutes);
 A.equal(Pets.peek(s).animals[ids[1]].housingId,id+':companion-retreat');
 Rm.cancel(s,id);advance(s,25);
 const box=Pets.peek(s).animals[ids[0]].transportId;
 A.deepEqual(s.itemDefinitions[box].animalIds,ids);
});

const [pip,crumble,tansy,bracken]=['pip','crumble','tansy','bracken'].map(name=>'boutique-pet:'+name);
function gerbilForm(s,sex='Male'){
 s.activeForm='qa-gerbil';
 s.forms[s.activeForm]={name:'Oak',owned:true,completedTransformation:true,bodyType:'gerbil',
  appearance:{gender:sex+' gerbil',age:'Adult gerbil',species:'Mongolian gerbil',build:'Small gerbil'}};
 return Rm.currentForm(s);
}
test('Mongolian gerbil terms respect species, adult status and existing Room G rules for both participants',()=>{
 const s=fresh(820),f=gerbilForm(s);
 for(const male of [pip,crumble,f])for(const female of [tansy,bracken]){
  const v=Rm.preview(s,female,male);
  A.equal(v.chance,.30);A.match(v.terms,/25 game days.*1–4 pups.*separate adjoining burrow/);
 }
 A(!Rm.preview(s,pip,crumble).ok);A(!Rm.preview(s,f,hazel).ok);
 const body=s.forms[s.activeForm].appearance;
 body.species='Fat-tailed gerbil';A(!Rm.preview(s,f,tansy).ok);
 body.species='Mongolian gerbil';body.age='juvenile';A(!Rm.preview(s,f,tansy).ok);body.age='adult';
 Clin.state(s).bodies[f]={virility:{factor:1.5,expiresAt:1040}};
 Clin.state(s).bodies['animal:'+tansy]={fertility:{factor:.5,expiresAt:1041}};
 A(Math.abs(Rm.preview(s,f,tansy,1039).chance-.225)<1e-9);
 A.equal(Rm.preview(s,tansy,f,1040).chance,.15);
 A.equal(Rm.preview(s,tansy,f,1041).chance,.30);
 Clin.state(s).bodies[f].sterilization={permanent:true};
 A(!Rm.preview(s,f,tansy).ok);A.equal(s.gold,5000);
});
test('Two bonded gerbil pairs get distinct adjoining burrows, one charge and exactly two parents',()=>{
 let s=fresh();buy(s,pip);
 const before=s.gold,id=pair(s,pip,tansy),box=Pets.peek(s).animals[pip].transportId;
 checkin(s,id);advance(s,860-s.worldClock.minutes);s=copy(s);
 const q=Rm.peek(s),a=Pets.peek(s).animals;
 A.equal(q.active.phase,'private');A.equal(q.active.endAt,1040);
 A.equal(s.gold,before-300);A.equal(q.active.companions.length,2);
 for(const k of [pip,crumble,tansy,bracken]){A.equal(a[k].room,'H');A(Rm.reserved(s,k));}
 A.equal(a[crumble].housingId,id+':burrow:'+pip);A.equal(a[bracken].housingId,id+':burrow:'+tansy);
 A.equal(a[pip].housingId,id);A.equal(a[tansy].housingId,id);
 A.deepEqual(s.itemDefinitions[box].animalIds,[]);
 advance(s,179);A(!q.receipts[id]);
 const roll=Math.random;
 try{Math.random=()=>.25;jump(s,1040);}finally{Math.random=roll;}
 const receipt=q.receipts[id];
 A.equal(receipt.amount,300);A.equal(receipt.result.lifecycle.dueAt,1040+25*1440);
 A.deepEqual(receipt.result.lifecycle.parents.map(x=>x.key),['animal:'+tansy,'animal:'+pip]);
 advance(s,20);
 A.equal(s.gold,before-300);A.deepEqual(s.itemDefinitions[box].animalIds.sort(),[crumble,pip]);
 A.equal(a[tansy].room,'E');A.equal(a[tansy].housingId,a[bracken].housingId);
 A(!Pets.retail(s,bracken));A(!a[bracken].pregnancy);
 for(const k of [pip,crumble,tansy,bracken])A(!Rm.reserved(s,k));
 jump(s,receipt.result.lifecycle.dueAt);A(Pets.retail(s,tansy));A(Pets.retail(s,bracken));
});
for(const max of [false,true])test('Gerbil '+(max?'form':'resident')+' delivers '+(max?'four pups':'one pup')+' on day 25 once across reload',()=>{
 let s=fresh(820);
 const f=gerbilForm(s,max?'Female':'Male'),mate=max?crumble:bracken;
 const result=resolveVisit(s,mate,f,.299,max?.999:0),due=1040+25*1440;
 A.equal(result.lifecycle.dueAt,due);
 s=copy(s);jump(s,due-1);A(!Rm.peek(s).offspring);
 A.equal(require('./form-storage').pregnancyLocked(s),max);
 jump(s,due);K.tick(s,due);s=copy(s);jump(s,due+1);
 A(!require('./form-storage').pregnancyLocked(s));
 const kids=Rm.families(s)[0].children;
 A.equal(kids.length,max?4:1);
 for(const c of kids){
  A.equal(c.bornAt,due);A.match(c.name,/^Pup /);A.equal(c.room,'E');
  const p=Pets.definition(s,c.id);A.equal(p.species,'Mongolian gerbil');A.equal(p.size,'newborn gerbil');
  A.equal(p.care.diet,Pets.data.animals[pip].care.diet);A.match(p.care.housing,/deep-bedding/);A.doesNotMatch(p.care.housing,/named established/);
 }
 const id=kids[0].id;
 if(max)Rm.pick(s,result.lifecycle.id,id);
 A.equal(Rm.peek(s).offspring[id].owner,s.playerId);
 jump(s,due+14*1440);K.tick(s,s.worldClock.minutes);
 A.throws(()=>K.nurseryDesk(s,id,true),/Offers/);
 jump(s,due+59*1440);A.equal(Pets.definition(s,id).size,'adult gerbil');
});
test('Gerbil companion unavailable blocks payment, cancellation after reload restores both pairs',()=>{
 let s=fresh();buy(s,tansy);
 const gold=s.gold,id=pair(s,bracken,crumble),a=Pets.peek(s).animals;
 a[pip].handler='sal';A.throws(()=>checkin(s,id),/receiving care/);A.equal(s.gold,gold);
 a[pip].handler=null;Rm.book(s,id);advance(s,861-s.worldClock.minutes);
 s=copy(s);Rm.cancel(s,id);advance(s,25);A.equal(s.gold,gold);
 const animals=Pets.peek(s).animals;
 for(const k of [pip,crumble,tansy,bracken])A(!Rm.reserved(s,k));
 A.equal(animals[pip].room,'E');A.equal(animals[pip].housingId,animals[crumble].housingId);
 A.deepEqual(s.itemDefinitions[animals[bracken].transportId].animalIds.sort(),[bracken,tansy]);
 A(!Rm.peek(s).expecting);
});
test('A Room G change expiring at settlement cannot inflate the gerbil outcome',()=>{
 const s=fresh(820),f=gerbilForm(s);
 Clin.state(s).bodies[f]={virility:{factor:1.5,expiresAt:1040}};
 const r=resolveVisit(s,f,tansy,.3);A.equal(r.chance,.3);A(!r.conceived);
 A.equal(s.gold,4700);A(!Rm.peek(s).expecting);A(Pets.retail(s,bracken));
});

// Price and unit expectations independent of the runtime catalogue.
const units=[
 ['pip',2,30],['waffles',1,15],['comet',1,15],['poppy',3,15],
 ['copper',1,100],['mochi',1,100],['cinder',1,75],['juniper',1,75],
 ['pebble',1,60],['sunspot',1,60],['kiwi',2,60],['sunny',2,100],
 ['tetra-glimmer',6,30],['platy-marmalade',3,30],['koi-dapple',1,100]
];
function stockLitter(key,count){
 const s=nurseryFixture(false,count),kids=Object.values(Rm.peek(s).offspring);
 const p=Pets.data.animals['boutique-pet:'+key];
 for(const [i,c] of kids.entries())Object.assign(c,{category:p.category,templateId:p.id,sex:'female',name:'Young '+(i+1)});
 ageTo(s,14*1440);
 return {s,ids:kids.map(c=>c.id),p};
}
for(const [key,n,retail] of units){
 test('Stock unit sale, restock and handover · '+key,()=>{
  let {s,ids,p}=stockLitter(key,n);
  R.state(s).till=250; // Leave room for the existing freight reservation.
  const o=buy(s,p.id),gold=s.gold,till=R.state(s).till;
  A.equal(o.totalGold,retail);A.equal(o.animalIds.length,n);
  K.nurseryDesk(s,ids[0],true,ids.slice(1));
  const b=K.peek(s).nurseryJobs[s.playerId];until(s,()=>K.nurseryReady(s,b));
  const offer=Sale.quoteOffspring(s,ids[0]);
  A.equal(offer.terms.amount,retail/2);A.equal(offer.terms.retail,retail);
  s=copy(s);Sale.confirmOffspring(s,ids[0],offer.id);
  A.equal(s.gold,gold+retail/2);A.equal(R.state(s).till,till-retail/2);
  const order=Sale.peek(s).restockOrders['pet-intake:'+o.id];A.equal(order.localAnimalId,ids[0]);
  const patches=Sale.intakePatches(s,[{id:order.id,lines:[{id:order.id,quantity:1}]}],{id:'delivery',at:s.worldClock.minutes});
  A(require('./legacy-autonomy').transaction(patches).ok);
  A.equal(Pets.catalogue(s).length,47);
  for(const id of ids){
   const item=Pets.profile(s,id);A.equal(item.species,p.species);
   A.equal(item.displayPlan.dimensions.occupants,n);A.equal(item.companions.length,n-1);
   A.equal(item.purchasePriceGold,retail);
  }
  A.throws(()=>Sale.confirmOffspring(s,ids[0],offer.id));
  const sold=buy(s,ids[0]);A.deepEqual([...sold.animalIds].sort(),ids);
  A.equal(sold.totalGold,retail);A.equal(s.gold,gold-retail/2);
  A.deepEqual([...sold.templateIds].sort(),[...o.templateIds].sort());
  A.equal(new Set(ids.map(id=>Pets.peek(s).animals[id].transportId)).size,1);
 });
 if(key==='pip')continue;
 test('Species visit, treatment, young and exact delivery · '+key,()=>{
  let s=fresh(820);
  const id='boutique-pet:'+key,p=Pets.data.animals[id],a=Pets.peek(s).animals[id];
  // The fixture supplies mature participants for each species without altering the actual roster.
  a.reproductive={mature:true};
  if(p.sex==='not determined'){
   A(!Rm.preview(s,id,tansy).ok);
   const stock=Pets.peek(s),profileId='boutique-pet:intake-'+key;
   stock.generatedProfiles={[profileId]:{...p,id:profileId,sex:'female',groupId:profileId,intakeReceiptId:'fixture'}};
   stock.intakeReceipts={fixture:{animalIds:[profileId]}};
   stock.animals[profileId]={...a,id:profileId,profileId,groupId:profileId};
  }
  const mate=p.sex==='not determined'?'boutique-pet:intake-'+key:id;
  const gender=p.sex==='male'?'Female':'Male',f=gerbilForm(s,gender),body=s.forms[s.activeForm];
  body.bodyType=p.category;body.appearance={gender,age:'Adult',species:p.species.split(' (')[0],build:'adult'};
  A.equal(Rm.preview(s,f,mate).chance,.3,JSON.stringify(Rm.preview(s,f,mate)));
  Clin.state(s).bodies[f]={[gender==='Male'?'virility':'fertility']:{factor:1.5,expiresAt:1041}};
  const result=resolveVisit(s,f,mate,.40,.999),due=1040+25*1440;
  A(result.conceived);A.equal(result.lifecycle.dueAt,due);A.equal(s.gold,4700);
  s=copy(s);jump(s,due-1);A(!Rm.peek(s).offspring);
  jump(s,due);K.tick(s,due);s=copy(s);jump(s,due+1);
  const children=Object.values(Rm.peek(s).offspring);A.equal(children.length,4);
  for(const c of children){A.equal(Pets.definition(s,c.id).species,p.species);A.equal(c.room,'E');}
  A.equal(Pets.peek(s).animals[mate].room,'E');A(!Rm.reserved(s,mate));
 });
}
test('Stock units reject mixed sex, missing or repeated members, cross-species groups and incompatible companions',()=>{
 for(const [key,n] of units.filter(([,n])=>n>1)){
  const {s,ids}=stockLitter(key,n),kids=Rm.peek(s).offspring;
  const check=()=>Sale.saleGroup(s,ids[0],ids.slice(1));
  A.throws(()=>Sale.saleGroup(s,ids[0],ids.slice(2)));
  A.throws(()=>Sale.saleGroup(s,ids[0],ids.slice(0,-1)));
  const last=kids[ids.at(-1)];
  last.sex='male';A.throws(check,/same-sex/);last.sex='female';
  last.incompatibleWith=[ids[0]];A.throws(check,/share/);delete last.incompatibleWith;
  last.owner='other';A.throws(check,/assigned/);last.owner=s.playerId;
  last.bornAt++;A.throws(check,/day 15/);last.bornAt--;
  A.equal(check().length,n);
 }
 const {s,ids}=stockLitter('kiwi',2);
 Rm.peek(s).offspring[ids[1]].templateId='boutique-pet:sunny';
 A.throws(()=>Sale.saleGroup(s,ids[0],ids[1]),/species/);
});
test('Different species sharing a category cannot pair or fill one another’s vacancy',()=>{
 const {s,ids}=stockLitter('comet',1);
 A(!Rm.preview(s,'boutique-pet:waffles','boutique-pet:comet').ok);
 buy(s,'boutique-pet:waffles');sellDesk(s,ids[0]);A.throws(()=>Sale.quoteOffspring(s,ids[0]),/enough/);
});
test('Fractional offers and form shares settle in exact hundredths without double payment',()=>{
 const {s,ids,p}=stockLitter('comet',1);
 R.state(s).till=200;buy(s,p.id);
 Rm.peek(s).receipts['room-h-1'].result.lifecycle.parents[0]={key:'form:wearer:hamster',participant:'wearer',ownerId:s.playerId};
 const before=s.gold,till=R.state(s).till;
 sellDesk(s,ids[0]);const offer=Sale.quoteOffspring(s,ids[0]);
 A.deepEqual(offer.terms.shares.map(x=>x.gold),[3.75,3.75]);
 Sale.confirmOffspring(s,ids[0],offer.id);
 A.equal(s.gold,before+3.75);A.equal(R.state(s).till,till-7.5);
 s.playerId='wearer';s.gold=0;Sale.settleShares(s);Sale.settleShares(s);A.equal(s.gold,3.75);
 A.throws(()=>require('./business-economy').recordAnimalPurchase(R.state(s),{id:'fraction',at:s.worldClock.minutes,amountGold:1.005}),/Invalid/);
});
