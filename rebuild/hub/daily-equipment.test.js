const A=require('node:assert/strict'),D=require('./daily-needs'),R=require('./daily-needs-retail'),B=require('./daily-equipment'),H=require('./erin-household'),G=require('./household-groceries');
D.install();
function test(label,f){f();console.log('PASS '+label);}
function blocked(s,act,reason){const before=JSON.stringify(s);A.throws(act,reason);A.equal(JSON.stringify(s),before);}
function bought(...ids){
 const s={playerId:'qa',slot:2,world:{},hub:{location:D.id},worldClock:{minutes:720},gold:5000,inventory:{},forms:{},combatResources:{arousal:0}};
 D.enter(s);for(const sku of ids)R.edit(s,sku,1);R.checkout(s,R.quote(s).token);D.leave(s);return s;
}
const male='homehand-male',female='homehand-female',long='lubricant-long-lasting',water='lubricant-sensitive';
const reload=s=>JSON.parse(JSON.stringify(s));
function apt(s){
 s.hub.location='applewood';s.world.applewood={inside:true,room:'kitchen'};
 s.activeForm='body';s.forms.body={name:'QA',owned:true,ownerId:s.playerId,completedTransformation:true,mastered:true,bodyType:'humanoid',storage:'equipped',resources:{arousal:0}};
 return s;
}
function run(s,n){s.worldClock.minutes+=n;B.tick(s);}
test('A paid package requires home access and gives one saved controller with a stand',()=>{
 const s=bought(male);
 blocked(s,()=>B.install(s,male),/Unit 3C/);apt(s);B.install(s,male);
 A.equal(s.inventory[male],undefined);A.equal(B.list(reload(s))[0].stand.key,'applewood:3C:kitchen');
 blocked(s,()=>B.install(s,male),/own purchased/);s.playerId='other';A.equal(B.list(s).length,0);
});
test('Two models can work in parallel, one job each, and cannot duplicate work',()=>{
 let s=apt(bought(male,female));const a=B.install(s,male).id,b=B.install(s,female).id;
 H.state(s).kitchen.dirty=5;
 B.command(s,b,'dishes');blocked(s,()=>B.command(s,a,'dishes'),/already doing/);
 B.command(s,a,'sweep');blocked(s,()=>B.command(s,a,'sweep'),/current job/);
 s=reload(s);s.hub.location='Daily Needs';s.world.applewood.inside=false;
 run(s,2);A.equal(H.state(s).kitchen.dirty,5);run(s,1);A.equal(H.state(s).kitchen.dirty,0);
 run(s,20);A.equal(H.state(s).lastSweptAt,730);A(B.list(s).every(x=>!x.job));
});
test('Washer keeps actual garments until the owner collects the clean load',()=>{
 let s=apt(bought(female));const id=B.install(s,female).id;
 s.playerClothing={items:{top:{owner:'qa',location:'hamper',condition:'soiled'},coat:{owner:'other',location:'hamper',condition:'worn'}}};
 B.command(s,id,'laundry');s=reload(s);s.world.applewood.room='hall';run(s,42);
 A.throws(()=>H.laundry(s,'wash'));run(s,1);H.laundry(s,'collect');
 A.equal(s.inventory.top,1);A.equal(s.playerClothing.items.top.condition,'clean');A.equal(s.playerClothing.items.coat.location,'hamper');
});
test('One real paid grocery bag replenishes kitchen stock once even after reload',()=>{
 let s=apt(bought(male));const id=B.install(s,male).id;
 const k=H.state(s).kitchen,key=Object.keys(k.stock)[0],n=k.stock[key];k.stock[key]--;
 G.order(s,'erin','standard',{consumer:'qa'});run(s,10);G.arrive(s,'erin');
 B.command(s,id,'groceries');s=reload(s);run(s,4);run(s,4);
 A.equal(H.state(s).kitchen.stock[key],n);A.equal(H.state(s).groceries.bags.length,0);
 blocked(s,()=>B.command(s,id,'groceries'),/No delivered/);
});
test('Four devices respect the active form, valid settings, inventory and combat',()=>{
 for(const id of Object.keys(B.devices)){
  const s=apt(bought(id,water));s.encounter={active:true};blocked(s,()=>B.accessory(s,id,0,'use'),/free to act/);delete s.encounter;
  blocked(s,()=>B.accessory(s,id,0,'use',99),/setting/);
  B.accessory(s,id,0,'use',0,water);A.equal(s.forms.body.resources.arousal,7);A.equal(s.combatResources.arousal,0);A.equal(s.inventory[id],1);
  A.equal(R.carried(s).find(p=>p.id===water).remaining,5);
 }
});
test('Incompatible and capped uses roll back, rechargeable unit and six-use bottle track separately',()=>{
 const wand='wand-massager',ring='vibrating-ring';let s=bought(wand,wand,ring,long);
 blocked(s,()=>B.accessory(s,ring,0,'use',0,long),/incompatible/);
 s.combatResources.arousal=100;blocked(s,()=>B.accessory(s,wand,0,'use',0,long),/untouched/);s.combatResources.arousal=0;
 for(let i=0;i<6;i++)B.accessory(s,wand,1,'use',0,long);
 s=reload(s);A(!s.inventory[long]);blocked(s,()=>B.accessory(s,wand,1,'use'),/Recharge/);
 B.accessory(s,wand,0,'use');B.accessory(s,wand,1,'charge');A.equal(B.settings(s,wand)[1].uses,0);A.equal(B.settings(s,wand)[0].uses,1);
});
test('Liner can be washed and reused without losing the device',()=>{
 const id='personal-sleeve',s=bought(id);B.accessory(s,id,0,'use');blocked(s,()=>B.accessory(s,id,0,'use'),/Wash/);
 B.accessory(s,id,0,'wash');B.accessory(s,id,0,'use');A.equal(s.inventory[id],1);
});
test('Stand stays in the selected room and only packs an idle unit once',()=>{
 const s=apt(bought(female)),id=B.install(s,female).id;
 s.world.applewood.room='living';blocked(s,()=>B.pack(s,id),/room/);
 s.world.applewood.room='kitchen';B.command(s,id,'sweep');blocked(s,()=>B.pack(s,id),/dock/);
 run(s,10);B.pack(s,id);blocked(s,()=>B.pack(s,id),/room/);
 A.equal(B.list(s).length,0);A.equal(s.inventory[female],1);A.equal(s.gold,3500);
});
test('Only dishes present when the job started are washed, without double cleaning',()=>{
 const s=apt(bought(male)),id=B.install(s,male).id;
 H.state(s).kitchen.dirty=4;B.command(s,id,'dishes');
 A.throws(()=>H.kitchen(s,'wash'),/sink/);H.state(s).kitchen.dirty++;run(s,2);A.equal(H.state(s).kitchen.dirty,1);
});
