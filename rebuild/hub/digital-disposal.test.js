const A=require('node:assert/strict'),D=require('./digital-disposal'),C=require('./world-clock'),I=require('./served-items'),H=require('./erin-household');
const pouch='sealed-relief-pouch',reload=s=>JSON.parse(JSON.stringify(s));
function fresh(){return {slot:1,playerId:'p1',name:'Test',world:{},worldClock:{minutes:1438},hub:{location:'Daily Needs'},equipment:{},forms:{},inventory:{[pouch]:2},itemDefinitions:{[pouch]:{owner:'p1',kind:'waste',name:'Sealed disposal pouch'}}};}
function test(label,run){run();console.log('PASS '+label);}
test('Carrying a sealed pouch never starts decay. Separate drops count down independently across midnight',()=>{
 let s=fresh();C.advance(s,1440);A(!s.world.digitalFragments);A.equal(D.carried(s)[0].quantity,2);
 I.dispose(s,pouch);A.equal(s.inventory[pouch],1);C.advance(s,2);I.dispose(s,pouch);
 A(!s.inventory[pouch]);A.equal(s.world.digitalFragments.length,2);
 s=reload(s);C.advance(s,3);A.equal(s.world.digitalFragments.length,1);A.equal(D.nearby(s),2);
 C.advance(s,2);A(!s.world.digitalFragments);A.throws(()=>I.dispose(s,pouch));
});
test('A disposable flag works on a new item, never grants permission over another owner, equipped or reusable item',()=>{
 const s=fresh();s.inventory.sample=1;s.itemDefinitions.sample={name:'Test wrap',ownerId:'p1',disposable:true};
 s.equipment.hands='sample';A.throws(()=>D.dispose(s,'sample'));delete s.equipment.hands;
 s.playerId='other';A.throws(()=>D.dispose(s,'sample'));s.playerId='p1';
 s.itemDefinitions.sample.disposable=false;A.throws(()=>D.dispose(s,'sample'));s.itemDefinitions.sample.disposable=true;
 s.encounter={active:true};A.throws(()=>D.dispose(s,'sample'));delete s.encounter;
 A(!s.world.digitalFragments);D.dispose(s,'sample');A.equal(D.nearby(s),5);A(!s.inventory.sample);
});
test('Fragments stay in the original room. Simultaneous drops do not create loot or persist after a long jump',()=>{
 const s=fresh();s.hub.location='applewood';s.world.applewood={inside:true,room:'bath'};I.dispose(s,pouch);I.dispose(s,pouch);
 A.equal(s.world.digitalFragments.length,1);s.world.applewood.room='hall';A.equal(D.nearby(s),0);
 s.world.applewood.room='bath';A.equal(D.nearby(s),5);C.advance(s,4000);A(!s.world.digitalFragments);A.equal(D.nearby(s),0);
});
test('Empty cup records retain ownership history and cannot be dropped twice or by a different player',()=>{
 let s=fresh();const v=I.issue(s,{name:'Tea',kind:'tea',source:'burkes',holder:'p1',disposable:true});
 A.throws(()=>I.dispose(s,v.id));I.consume(s,v.id);const cup=I.list(s)[0];
 s.playerId='other';A.throws(()=>I.dispose(s,cup.id));s.playerId='p1';I.dispose(s,cup.id);
 C.advance(s,4);s=reload(s);A.equal(D.nearby(s),1);C.advance(s,1);
 A.equal(I.state(s).records[cup.id].status,'disposed');A.throws(()=>I.dispose(s,cup.id));A(!s.world.digitalFragments);
});
test('Only replacing an existing hygiene item releases fragments',()=>{
 const s=fresh();s.hub.location='applewood';s.world.applewood={inside:true,room:'bath'};
 H.use(s,'bath-pads');A(!s.world.digitalFragments);H.use(s,'bath-tampons');A.equal(D.nearby(s),5);C.advance(s,5);A(!s.world.digitalFragments);
});
