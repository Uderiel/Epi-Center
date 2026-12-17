const A=require('node:assert/strict'),K=require('./pet-boutique-boarding'),Pets=require('./pet-boutique-animals'),Sale=require('./pet-boutique-sales'),H=require('./pet-boutique-habitats'),P=require('./pet-boutique'),Sal=require('./sal'),T=require('./terrence'),X=require('./trixie'),Bot=require('./trixie-care-bot'),R=require('./pet-boutique-retail');let count=0;const copy=x=>JSON.parse(JSON.stringify(x));function test(name,f){try{f();count++;console.log('PASS '+name);}catch(e){console.error('FAIL '+name);throw e;}}
function fresh(at=600){const s={slot:3,playerId:'boarding-qa',name:'QA',hub:{location:'Pet Boutique',feed:[]},world:{},worldClock:{minutes:at},forms:{},appearance:{age:30,gender:'Male'},inventory:{keepsake:1},equipment:{},gold:5000,attributes:{},combatResources:{health:80,stamina:70,resolve:60,arousal:0}};P.install();T.install();X.install();Pets.state(s);Sal.state(s);T.state(s);X.state(s);H.state(s).autoStocking=false;R.state(s);K.state(s);P.enter(s);return s;}
function advance(s,n){for(let i=0;i<n;i++){const from=s.worldClock.minutes;s.worldClock.minutes++;Sal.tick(s,from,from+1);T.tick(s,from,from+1);X.tick(s,from,from+1);H.tick(s,from,from+1);K.tick(s,from+1);}}
function until(s,f,max=100){for(let i=0;i<max&&!f();i++)advance(s,1);A(f(),JSON.stringify({now:s.worldClock.minutes,bookings:K.peek(s)?.bookings,desks:K.peek(s)?.deskRequests,sal:{room:s.world.sal.room,travel:s.world.sal.travel},bot:{room:Bot.peek(s)?.room,travel:Bot.peek(s)?.travel}},null,2));}
function walk(s,to){for(const id of X.roomPath(P.state(s).room,to).slice(1)){const r=P.move(s,id);advance(s,r.minutes);}}
function buy(s,id='boutique-pet:pip'){const r=Sale.start(s,id),o=Sale.current(s);walk(s,'C');until(s,()=>s.world[o.worker].room==='C'&&!s.world[o.worker].travel);advance(s,Sale.register(s,r.orderId).minutes);walk(s,'B');until(s,()=>s.world[o.worker].room==='B'&&!s.world[o.worker].travel);advance(s,Sale.pay(s,r.orderId).minutes);walk(s,'C');until(s,()=>o.status==='complete');walk(s,'A');return o;}
const Rm=require('./pet-boutique-room-h'),Clin=require('./clinical-effects'),B='boutique-pet:biscuit',M='boutique-pet:mabel',O='boutique-pet:otis';
const W=require('./trixie-work');
const pet=name=>'boutique-pet:'+name;
const koi=pet('koi-dapple');
function atDesk(s){
 walk(s,'B');W.requestDesk(s);until(s,()=>W.ready(s,'B'));
}
function held(s,id){
 const a=Pets.peek(s).animals[id];
 Object.assign(a,{owner:s.playerId,status:'owned',location:'carried-by-owner',room:null});
 return a;
}
function asForm(s,species,gender,age){
 s.activeForm='test-patient';
 s.forms[s.activeForm]={completedTransformation:true,owned:true,appearance:{species,gender,age}};
 return Rm.currentForm(s);
}
test('Actual Dapple purchase and reload cannot open an intake, reserve supplies or take payment',()=>{
 const before=fresh();
 A.equal(buy(before,koi).status,'complete');
 const s=copy(before);atDesk(s);
 const frozen=copy(s);
 A.throws(()=>W.intake(s,{request:'Sterilization',animalId:koi}),/sex is unconfirmed/);
 A.deepEqual(copy(s),frozen);
 A(!Clin.applicability(s,'sterilization',{animalId:koi}).ready);
});
test('All seven unsexed fish fail all seven service checks and have no Room H match',()=>{
 const s=fresh(),stock=Pets.peek(s);
 const ids=Object.keys(stock.animals).filter(id=>Pets.definition(s,id).sex==='not determined');
 A.equal(ids.length,7);
 for(const id of ids){
  held(s,id);
  for(const service of Object.keys(Clin.specs))A.match(Clin.applicability(s,service,{animalId:id}).reason,/sex is unconfirmed/);
  const list=Rm.roster(s);
  A.equal(Rm.partnerOptions(s,list,list.find(p=>p.id===id),1000).options.length,0);
 }
});
test('A carried pet that becomes ineligible between intake and assignment cannot reserve supplies',()=>{
 const s=fresh(),a=held(s,M);atDesk(s);
 W.intake(s,{request:'Clinic',animalId:M});advance(s,2);
 a.reproductive={mature:false};
 const snap=copy(s);
 A.throws(()=>W.assign(s,W.current(s).id,'clinic:sterilization'),/Adult status/);
 A.deepEqual(copy(s),snap);
});
test('Explicit life stages survive reloads, with Sunspot still growing',()=>{
 const s=copy(fresh());
 for(const name of ['copper','mochi','cinder','juniper','pebble','sunspot']){
  const id=pet(name);held(s,id);
  const p=Rm.identity(s,id);
  A.equal(p.adult,name!=='sunspot');
  A.equal(Clin.applicability(s,'sterilization',{animalId:id}).ready,p.adult);
  const f=asForm(s,p.species,p.sex==='male'?'Female':'Male','Adult');
  A.equal(Rm.preview(s,id,f).ok,p.adult);
 }
});
test('A legacy supplier profile gets its source stage without modifying the saved profile',()=>{
 const s=fresh(),q=Pets.peek(s),id=pet('intake-qa'),template=pet('juniper');
 q.generatedProfiles={[id]:{...Pets.definition(s,template),id,templateId:template,intakeReceiptId:'qa',size:'21 cm'}};
 delete q.generatedProfiles[id].stage;
 q.intakeReceipts={qa:{animalIds:[id]}};
 q.animals[id]={...q.animals[template],id};
 const snap=copy(q);
 A(Rm.identity(s,id).adult);A.deepEqual(copy(q),snap);
 q.generatedProfiles[id].templateId=null;q.generatedProfiles[id].size='adult';
 A(!Rm.identity(s,id).adult);
});
test('Active animal forms need a confirmed sex and adulthood at both counters',()=>{
 for(const [gender,age] of [['not determined','Adult'],['Male','juvenile'],['Male','not adult']]){
  const s=fresh(),f=asForm(s,'Beagle',gender,age);
  A(!Rm.preview(s,f,M).ok);
  A(!Clin.applicability(s,'sterilization').ready);
  walk(s,'B');A.throws(()=>W.requestDesk(s),/unconfirmed|Adult status/);
 }
});
test('Partner choices follow native previews, exclude wrong species, and preserve stock',()=>{
 const s=fresh(),id=asForm(s,'Syrian hamster','Male','Adult');
 const list=Rm.roster(s),first=list.find(x=>x.id===id),before=copy(s);
 const opts=Rm.partnerOptions(s,list,first,1000).options;
 A.deepEqual(opts.map(x=>x.name),['Nutmeg']);A.deepEqual(copy(s),before);
 Clin.state(s).bodies['animal:'+pet('nutmeg')]={sterilization:{permanent:true}};
 A.equal(Rm.partnerOptions(s,list,first,1000).options.length,0);
});
test('Actual stock offers matching forms a partner in 15 groups without generating stock',()=>{
 const s=fresh(),types=Pets.stockTypes;
 const missing=[];
 for(const t of types){
  const p=t.template,id=asForm(s,p.species,p.sex==='male'?'Female':'Male','Adult');
  const list=Rm.roster(s);
  if(!Rm.partnerOptions(s,list,list.find(x=>x.id===id),1000).options.length)missing.push(p.name);
 }
 A.equal(types.length,18);A.deepEqual(missing.sort(),['Dapple','Glimmer','Sunspot']);
 A.equal(Object.keys(Pets.peek(s).animals).length,47);
});
test('Room inspections and service listings agree with active routes and fees',()=>{
 const s=fresh(),d=require('./location-details').get('Pet Boutique');
 const text=d.rooms.map(r=>r.description).join(' '),directory=d.offerings.join(' ');
 A.doesNotMatch(text+directory,/proposed registration|No ownership, pet identity|boarding: planned|RoomFand|EandF|Existing80gold/i);
 for(const price of [25,40,80,160,300])A(d.rooms[1].description.includes(price+' gold'));
 A.match(directory,/18 stock types/);
 A.match(d.rooms[2].description,/ownership transfers at handover/);
 A.match(JSON.stringify(Pets.context(s,'What are the enclosure dimensions?')),/18 × 21 × 3.2 m/);
});
