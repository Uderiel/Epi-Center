const A=require('node:assert/strict'),D=require('./daily-needs'),R=require('./daily-needs-retail');
D.install();
const copy=x=>JSON.parse(JSON.stringify(x));
function test(label,f){f();console.log('PASS '+label);}
function fresh(at=720){
 const s={playerId:'qa',slot:2,world:{},hub:{location:D.id},worldClock:{minutes:at},gold:5000,inventory:{keepsake:1},forms:{},combatResources:{arousal:35},devVitals:{needs:{bladder:73,hunger:50,fatigue:45}}};
 D.enter(s);return s;
}
function pay(s){return R.checkout(s,R.quote(s).token);}
test('Each price is positive, every sale delivers the listed product and a separate till receipt',()=>{
 for(const p of Object.values(D.catalogue)){
  const s=fresh();R.edit(s,p.id,1);const result=pay(s),q=D.state(s);
  A.equal(s.inventory[p.id],1);A.equal(s.itemDefinitions[p.id].owner,'qa');
  A.equal(q.till,R.price(p));A.equal(s.gold,5000-q.till);A(q.till>0);
  A.equal(q.stock[p.id]+(q.reserveStock[p.id]||0),p.display+p.reserve-1);
  A.equal(q.retailEconomy.sales[result.receipt.id].totalGold,q.till);
 }
});
test('No stock reserved while browsing. Mixed basket and paid receipt survive reload without double charge',()=>{
 let s=fresh();s.gold=54.25;R.edit(s,'energy-drink',1);R.edit(s,'energy-bar',1);R.edit(s,'energy-bar',1);
 R.edit(s,'tablet-settle',1);R.edit(s,'personal-sleeve',1);R.edit(s,'personal-sleeve',-1);
 const bill=R.quote(s);A.equal(bill.total,50);A.equal(bill.count,4);A.equal(D.state(s).stock['energy-bar'],50);
 s=copy(s);const result=R.checkout(s,bill.token);s=copy(s);const q=D.state(s);
 A.equal(s.gold,4.25);A.equal(q.stock['energy-bar'],48);A.equal(s.inventory['energy-bar'],2);A(!q.basket);
 A.equal(q.receipts[result.receipt.id].items.length,3);A.equal(q.receipts[result.receipt.id].owner,'qa');
 A.doesNotMatch(result.text,/Settle|tablet/);const paid=copy(s);
 A.throws(()=>R.checkout(s,bill.token));A.deepEqual(copy(s),paid);
});
test('An interrupted or stale sale never charges gold or partly hands over goods',()=>{
 for(const change of [s=>s.gold=0,s=>s.world.dailyNeeds.stock.jerky=0,s=>s.world.alia.room='C',
  s=>s.world.alia.location='elsewhere',s=>s.world.dailyNeeds.room='C',s=>s.hub.location='elsewhere',
  s=>s.world.dailyNeeds.privateUntil=800,s=>s.playerId='other',s=>s.encounter={active:true},
  s=>s.world.customer={location:D.id,room:'A',atRegister:true},s=>R.edit(s,'jerky',1),
  s=>s.inventory.jerky=Number.MAX_SAFE_INTEGER,s=>s.itemDefinitions={jerky:{owner:'someone else'}}]){
   const s=fresh();R.edit(s,'energy-bar',1);R.edit(s,'jerky',1);const {token}=R.quote(s);change(s);
   const before=copy(s);A.throws(()=>R.checkout(s,token));A.deepEqual(copy(s),before);
 }
});
test('Night shopping needs a chime for payment and tablets. Leaving or clearing cancels a basket',()=>{
 const s=fresh(1260);R.edit(s,'jerky',1);A.throws(()=>pay(s));A.throws(()=>R.edit(s,'tablet-settle',1));
 D.ring(s);R.edit(s,'tablet-settle',1);pay(s);A.equal(s.gold,4970);
 R.edit(s,'jerky',1);R.clear(s);A(!R.quote(s).count);R.edit(s,'jerky',1);D.leave(s,()=>1);
 D.enter(s);A.equal(R.quote(s).count,0);A.equal(D.state(s).stock.jerky,49);
});
test('Bot standby and low-stock orders use actual paid quantities. Alia receives one daily retail settlement',()=>{
 const s=fresh();R.edit(s,'homehand-male',1);for(let i=0;i<25;i++)R.edit(s,'energy-drink',1);pay(s);
 const q=D.state(s);A.equal(q.till,1800);A.equal(q.stock['homehand-male'],1);A.equal(q.reserveStock['homehand-male'],0);
 A.equal(q.reserveStock['homehand-female'],1);A(s.itemDefinitions['homehand-male'].includesChargingStand);
 A.deepEqual(q.pendingOrders[2100].units,{'homehand-male':1,'energy-drink':25});
 s.worldClock.minutes=1440;D.tick(s,720);A.equal(q.till,0);A.equal(s.world.alia.wallet.gold,1800);
 const t=copy(s);D.tick(t,720);A.equal(t.world.alia.wallet.gold,1800);A.equal(t.gold,3200);
});
test('Purchased servings are usable beyond the shop and the field route is closed during combat',()=>{
 let s=fresh();for(const id of ['energy-bar','bladder-chew-lemon-berry-10','tablet-settle','tablet-spark','pocket-relief'])R.edit(s,id,1);
 pay(s);D.leave(s);s.hub.location='Central Hub NE';R.use(s,'energy-bar');A.equal(s.devVitals.needs.fatigue,25);A.equal(s.devVitals.needs.hunger,40);
 const id='bladder-chew-lemon-berry-10';R.use(s,id);s=copy(s);A.equal(R.carried(s).find(p=>p.id===id).remaining,9);
 R.use(s,'pocket-relief');A.equal(s.inventory['sealed-relief-pouch'],1);A.equal(s.devVitals.needs.bladder,0);A.throws(()=>R.use(s,id));
 s.encounter={active:true};A.throws(()=>R.use(s,'tablet-settle'));A.equal(s.inventory['tablet-settle'],1);
 delete s.encounter;R.use(s,'tablet-settle');A.equal(s.combatResources.arousal,15);R.use(s,'tablet-spark');A.equal(s.combatResources.arousal,35);
});
