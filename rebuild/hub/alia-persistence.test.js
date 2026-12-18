// Test the game save codec itself, including alternating packed and legacy JSON reads.
const A=require('node:assert/strict'),Store=require('../save-storage'),D=require('./daily-needs'),
 R=require('./daily-needs-retail'),L=require('./relationships'),S=require('./scene-presence'),
 F=require('./daily-fatigue'),C=require('./cherished-touch'),H=require('./charity-household'),
 Gifts=require('./relationship-interactions'),Body=require('./current-appearance');
D.install();
const test=(name,fn)=>{fn();console.log('PASS '+name)};
const key=i=>'epicenter_v1_slot_'+i;
function slots(){
 const rows=new Map(),storage={getItem:k=>rows.get(k)??null,setItem:(k,v)=>rows.set(k,v)};
 const read=i=>Store.read(storage,key(i));
 return {read,save(s){Store.write(storage,key(s.slot),s);return read(s.slot)},
  seed(s){const text=JSON.stringify(s);storage.setItem(key(s.slot),s.slot===2?Store.pack(text):text);return read(s.slot)}};
}
function fresh(slot,playerId='guest-'+slot){
 return {slot,playerId,status:'ready',schema:1,world:{},hub:{location:D.id},worldClock:{minutes:720},name:'Visitor',
  forms:{},appearance:{age:32,skin:'human'},gold:6000,inventory:{},equipment:{},attributes:{},devVitals:{needs:{fatigue:44,bladder:94,hunger:30}}};
}
function enter(s){D.enter(s);L.set(s,'alia',75);return s;}
function unchanged(s,fn){const before=JSON.stringify(s);A.throws(fn);A.equal(JSON.stringify(s),before);}
test('Same player and basket in copied slots require separate purchase confirmations',()=>{
 const db=slots(),pack='bladder-chew-cool-mint-5';
 const saves=[1,2,3].map(i=>{
  const s=enter(db.seed(fresh(i,'copied')));R.edit(s,pack,1);return db.save(s);
 });
 for(const s of saves){
  const bill=R.quote(s);
  for(const t of saves)if(t.slot!==s.slot)unchanged(t,()=>R.checkout(t,bill.token));
  const paid=db.read(s.slot);R.checkout(paid,bill.token);R.use(paid,pack);
  const x=db.save(paid);unchanged(x,()=>R.checkout(x,bill.token));
  A.equal(x.gold,6000-bill.total);A.equal(x.inventory[pack],1);A.equal(R.carried(x).find(i=>i.id===pack).remaining,4);
  A.equal(D.state(x).stock[pack],49);A.equal(Object.keys(D.state(x).receipts).length,1);
 }
});
test('A reconstruction confirmation belongs to its slot and one vial restores the same trained identity once',()=>{
 const db=slots();let s=enter(db.seed(fresh(2)));
 D.volunteer(s);D.begin(s);s.worldClock.minutes+=65;s=db.save(s);
 A.equal(D.progress(s).changes.length,13);A.throws(()=>D.separate(s));
 s.worldClock.minutes+=55;D.separate(s);D.trainGuard(s);D.leave(s);s.hub.location='Nip Tuck Cosmetics';
 const offer=D.reconstructionOffer(s);A(offer.token);s=db.save(s);
 const other=db.save({...db.read(2),slot:1});
 unchanged(other,()=>D.reconstruct(other,offer.token));
 const {vialId}=D.reconstruct(s,offer.token);s=db.save(s);
 A.equal(+Body.current(s).age,32);A(!D.guard(s));A.equal(s.gold,1000);A.equal(s.inventory[vialId],1);
 unchanged(s,()=>D.reconstruct(s,offer.token));D.consumeVial(s,vialId);s=db.save(s);
 A(D.trained(s));A.equal(+Body.current(s).age,25);A.equal(D.guardGear(s).length,2);
 unchanged(s,()=>D.consumeVial(s,vialId));A.equal(Object.keys(s.world.nipTiht.receipts).length,1);
 A.equal(db.read(1).gold,6000);A(!db.read(1).inventory[vialId]);
});
test('Legacy shelves, relationship and pre-training guard keep their evidence without unearned progress',()=>{
 const db=slots(),s=fresh(3);delete s.playerId;
 const owner='legacy-player';
 s.world.relationships={schema:1,localPlayerId:owner,actors:{alia:{[owner]:{value:57,memory:{universalInteractions:{aliaFollowUp:'orchard'}}}}}};
 s.world.dailyNeeds={stock:{jerky:0},reserveStock:{jerky:2},till:23,guard:{marker:'royal-guard:'+owner,completed:600}};
 let t=db.seed(s);
 for(let n=0;n<3;n++){
  L.state(t);D.sync(t);const q=D.state(t);
  A.equal(L.peek(t,'alia'),57);A(!L.peekRecord(t,'alia').encountered);A(!q.visit&&!q.basket&&!q.receipts);
  A.equal(q.stock.jerky,0);A.equal(q.reserveStock.jerky,2);A.equal(q.till,23);
  A(D.guard(t));A(!D.trained(t));A.equal(D.hydration(t).due,960);
  A.equal(Object.values(q.pendingOrders)[0].units.jerky,48);t=db.save(t);
 }
 enter(t);A.doesNotMatch(D.startVisit(t).text,/orchard/);
});
test('The same gift and story earn their bonuses only once per player through real storage',()=>{
 const db=slots(),line='I thought I was invincible until I charged the bandits and then I tripped over my own cape.';
 for(const slot of [1,2,3]){
  let s=enter(db.seed(fresh(slot)));s.inventory.canteen=2;
  s.itemDefinitions={canteen:{id:'canteen',name:'Canteen',owner:s.playerId,container:true,contents:{kind:'water',source:'northern-forest-stream',fresh:true,volumeMl:250}}};
  A.equal(Gifts.give(s,'alia','canteen','same-event').delta,5);A.equal(L.react(s,'alia',line).delta,5);s=db.save(s);
  A.equal(Gifts.give(s,'alia','canteen','same-event').delta,0);A.equal(L.react(s,'alia',line).delta,0);
  A.equal(L.peek(s,'alia'),85);A.equal(s.inventory.canteen,1);A.equal(Gifts.memory(s,'alia').receivedItems.length,1);
 }
});
test('Charity reimbursement and gift receipts survive alternating slots and a different appearance',()=>{
 const db=slots();
 for(const slot of [1,2,3]){
  let s=enter(db.seed(fresh(slot)));R.edit(s,'energy-drink',1);R.checkout(s,R.quote(s).token);D.leave(s);
  s.hub.location=C.id;H.state(s);C.enter(s);H.state(s).wallet.gold=50;H.state(s).actor.needs.fatigue=55;
  A(F.ask(s));s=db.save(s);F.handover(s,'energy-drink',slot===1?'reimburse':'decline');db.save(s);
 }
 for(const i of [2,1,3]){
  const s=db.read(i);s.appearance.face='changed';A(!F.ask(s));unchanged(s,()=>F.handover(s,'energy-drink','reimburse'));
  A.equal(s.gold,i===1?6000:5988);A.equal(L.get(s,'charity'),i===1?3:6);A.equal(H.state(s).wallet.gold,i===1?38:50);
  A(!s.inventory['energy-drink']);
 }
});
test('A paused older conversation resumes its own subject or drops a missing reference without guessing',()=>{
 const db=slots();
 for(const i of [1,2,3]){
  const s=enter(db.seed(fresh(i)));D.startVisit(s);S.speak(s,'I found a coin in locker '+i+'.','npc:alia');
  s.world.visitor={location:D.id,room:'A',atRegister:true};D.sync(s);if(i===3)s.world.localSpeech=[];
  db.save(s);
 }
 for(const i of [3,2,1]){
  const s=db.read(i);A(D.state(s).visit.paused);delete s.world.visitor;D.sync(s);
  const line=D.visitLine(s);if(i===3)A.doesNotMatch(line,/locker/);else A(line.includes('locker '+i));
  A.equal(D.visitLine(db.save(s)),line);
 }
});
