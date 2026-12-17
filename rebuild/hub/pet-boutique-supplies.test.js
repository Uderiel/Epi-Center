const A=require('node:assert/strict'),P=require('./pet-boutique'),Sal=require('./sal'),R=require('./pet-boutique-retail'),
 F=require('./business-freight'),G=require('./pet-grooming'),W=require('./trixie-work'),C=require('./pet-boutique-clinic-room'),
 H=require('./pet-boutique-room-h'),Hab=require('./pet-boutique-habitats'),Sup=require('./pet-boutique-supplies');
const shop='Pet Boutique',reload=s=>JSON.parse(JSON.stringify(s));
function fresh(){
 const s={slot:3,world:{},gold:500,worldClock:{minutes:600},hub:{location:shop,feed:[]},playerId:'supplies-qa',inventory:{},forms:{},appearance:{},equipment:{}};
 P.install();Sal.state(s);R.state(s).till=300;
 Hab.state(s).autoStocking=false;W.state(s);G.state(s);H.state(s);return s;
}
function test(n,fn){fn();console.log('PASS '+n);}
const orders=s=>Object.values(R.state(s).careOrders||{}),lines=s=>F.order(s,shop,orders(s)[0].id).lines;
function deliver(s,at=2040){s.worldClock.minutes=at;R.processDeliveries(s,at);}
function shampoo(s){return G.peek(s).items['boutique-grooming-shampoo'];}
test('No order above a quarter, including indivisible 30-use products',()=>{
 const s=fresh();shampoo(s).remaining=8;Hab.peek(s).stock.bedding=26;H.peek(s).stock.cleaning=11;
 A.equal(R.maybeOrder(s),null);A.equal(orders(s).length,0);
 shampoo(s).remaining=7;Hab.peek(s).stock.bedding=25;H.peek(s).stock.cleaning=10;
 R.maybeOrder(s);A.deepEqual(lines(s).map(l=>l.quantity),[75,23,30]);
});
test('All habitat foods, water and bedding, both professional kits and H consumables arrive only on receipt',()=>{
 let s=fresh();const w=s.world;
 const untouched=JSON.stringify(w.boutiqueLaundry);
 const keys=Object.keys(Hab.peek(s).stock);
 for(const key of keys)Hab.peek(s).stock[key]=0;
 for(const x of [...Object.values(G.peek(s).items),...Object.values(W.peek(s).items)])if(x.kind==='product')x.remaining=0;
 for(const x of Object.values(C.peek(s).stock))x.remaining=0;
 H.peek(s).stock={cleaning:0,scent:0};
 const id=R.maybeOrder(s).id,fee=F.batch(s,shop,id).feeGold;
 A.equal(lines(s).length,keys.length+Object.values(G.definitions).filter(x=>x.kind==='product').length+6);
 A(!lines(s).some(l=>/towel|linen|cloth|brush/.test(l.id)));
 deliver(s,2039);A.equal(shampoo(s).remaining,0);
 s=reload(s);Sal.state(s).room='B';deliver(s);A.equal(F.batch(s,shop,id).status,'awaiting-receiver');
 A.equal(H.peek(s).stock.cleaning,0);A.equal(R.state(s).till,300);
 Sal.state(s).room='A';deliver(s,2041);A.equal(R.state(s).till,300-fee);
 for(const key of keys)A.equal(Hab.peek(s).stock[key],key==='waterConditioner'?1000:100);
 for(const x of [...Object.values(G.peek(s).items),...Object.values(W.peek(s).items)])if(x.kind==='product')A.equal(x.remaining,x.capacity);
 A.equal(C.peek(s).stock.alcoholWipes.remaining,60);A.equal(C.peek(s).stock.sedativeGas.remaining,20);
 A.deepEqual(H.peek(s).stock,{cleaning:40,scent:30});A.equal(JSON.stringify(s.world.boutiqueLaundry),untouched);
 A.equal(s.gold,500);A(orders(s)[0].receipt);A.deepEqual(Sup.summary(s),[]);
 s=reload(s);shampoo(s).remaining--;deliver(s,2042);A.equal(shampoo(s).remaining,29);A.equal(R.state(s).till,300-fee);
});
test('One saved order amends before midnight and freezes at the shipping cutoff',()=>{
 let s=fresh();shampoo(s).remaining=7;R.maybeOrder(s);s=reload(s);
 shampoo(s).remaining=5;H.peek(s).stock.scent=4;s.worldClock.minutes=650;R.maybeOrder(s);R.maybeOrder(s);
 A.equal(orders(s).length,1);A.deepEqual(lines(s).map(x=>x.quantity),[25,26]);
 shampoo(s).remaining--;s.worldClock.minutes=2040;R.maybeOrder(s);A.equal(orders(s).length,1);
 deliver(s);A.equal(shampoo(s).remaining,29);A.equal(H.peek(s).stock.scent,30);
});
test('No buying from home or while on break, no delivery without funded freight',()=>{
 const s=fresh(),a=Sal.state(s);R.state(s).till=0;H.peek(s).stock.scent=0;
 a.location='Wet Lily Apartments';R.maybeOrder(s);a.location=shop;a.onBreak=true;R.maybeOrder(s);A.equal(orders(s).length,0);
 a.onBreak=false;const o=R.maybeOrder(s);deliver(s);A.equal(F.batch(s,shop,o.id).status,'awaiting-funds');
 A.equal(H.peek(s).stock.scent,0);R.state(s).till=80;deliver(s);A.equal(H.peek(s).stock.scent,0);
 deliver(s,3480);A.equal(H.peek(s).stock.scent,30);
});
test('Retail and care share one freight charge and separate stock records',()=>{
 const s=fresh(),x=R.state(s);x.stock=4;shampoo(s).remaining=0;
 const retail=R.maybeOrder(s),care=orders(s)[0],b=F.batch(s,shop,care.id);
 A.equal(F.batch(s,shop,retail.id),b);A.equal(b.orders,2);deliver(s);
 A.equal(x.stock,50);A.equal(shampoo(s).remaining,30);A.equal(x.till,300-b.feeGold);
});
test('Fresh treatment supplies retain old case IDs and used sharps across reload',()=>{
 let s=fresh();const t=W.peek(s),g=C.peek(s);
 for(const item of Object.values(g.needles).slice(0,23)){t.units[item.id]={...item,room:'G',status:'disposed'};delete g.needles[item.id];}
 for(const item of Object.values(g.vials)){t.medicines[item.id]={...item,remaining:0};delete g.vials[item.id];}
 g.sharps.contents=Array.from({length:75},(_,i)=>'prior-'+i);
 t.sharps[g.sharps.id]=g.sharps;delete g.sharps;
 const id=R.maybeOrder(s).id;A.equal(lines(s).length,9);
 deliver(s);s=reload(s);deliver(s);const h=W.peek(s),r=h.deliveries[id];
 A.equal(r.units.length,23);A.equal(r.medicines.length,7);A.equal(r.containers.length,1);
 A(r.units.every(k=>h.units[k].status==='sterile'&&h.units[k].wrapped));
 A(r.medicines.every(k=>h.medicines[k].sealed&&h.medicines[k].stockKey&&h.medicines[k].remaining===1));
 A.equal(h.medicines['clinic-vial-0'].remaining,0);A.equal(h.sharps['clinic-sharps-g'].contents.length,75);
 A.equal(h.sharps[r.containers[0]].contents.length,0);
 R.maybeOrder(s);A.equal(orders(s).length,1);
});
test('Read-only order summary and personal stock cannot trigger a refill',()=>{
 const s=fresh();shampoo(s).holder='player';shampoo(s).remaining=0;
 const before=JSON.stringify(s);A.deepEqual(Sup.summary(s),[]);A.equal(JSON.stringify(s),before);
 R.maybeOrder(s);A.equal(orders(s).length,0);
});
test('A second Trixie visit retrieves the replacement vial without rewriting the earlier case',()=>{
 const T=require('./trixie');T.install();
 const s={slot:3,playerId:'supply-visit',name:'QA',hub:{location:shop,feed:[]},world:{},worldClock:{minutes:3*1440+600},forms:{},appearance:{age:30,gender:'Female',skin:'Human skin'},inventory:{},equipment:{},gold:5000,attributes:{},combatResources:{health:61,stamina:52,resolve:43,arousal:7}};
 T.state(s);W.state(s);P.enter(s);P.state(s).room='B';R.state(s).till=120;
 function advance(n){const at=s.worldClock.minutes;s.worldClock.minutes+=n;T.tick(s,at,at+n);}
 function walk(rooms){for(const room of rooms){P.move(s,room);advance(1);}}
 function visit(){
  W.requestDesk(s);advance(5);W.intake(s,{request:'female-fertility-increase'});advance(2);
  const c=W.current(s);W.assign(s,c.id,'clinic:female-fertility-increase');
  walk(['D','C','E','G']);advance(5);W.start(s,c.id);advance(10);W.clean(s,c.id);
  walk(['E','C','D','B']);W.requestDesk(s);advance(5);W.pay(s,c.id);return c;
 }
 const first=visit();Sal.state(s);const o=R.maybeOrder(s);
 A.equal(first.medicineId,'clinic-vial-0');A.equal(W.peek(s).medicines[first.medicineId].remaining,0);
 advance(1440);R.processDeliveries(s,s.worldClock.minutes);
 A(o.receipt);const id=W.peek(s).deliveries[o.id].medicines[0];
 const next=visit();A.equal(next.medicineId,id);A(next.retrieved.includes(id));A.notEqual(first.medicineId,id);
 A.equal(W.peek(s).medicines[id].remaining,0);A.equal(first.medicineId,'clinic-vial-0');
});
test('A misplaced container blocks receipt without losing the order or altering personal inventory',()=>{
 const s=fresh();shampoo(s).remaining=1;const o=R.maybeOrder(s);
 shampoo(s).holder='player';deliver(s);A(!o.receipt);A.equal(shampoo(s).remaining,1);A.equal(R.state(s).till,300);
 shampoo(s).holder=G.OWNER;deliver(s,2041);A(o.receipt);A.equal(shampoo(s).remaining,30);
});
test('Sal describes pending supplies from saved orders without submitting a second order',()=>{
 const s=fresh();shampoo(s).remaining=7;R.maybeOrder(s);const before=JSON.stringify(s);
 A.match(Sal.context(s,{message:'When will the grooming supplies arrive?'}).careSupplies,/shampoo × 23/);
 A.equal(JSON.stringify(s),before);deliver(s);A.match(Sup.answer(s,'care supplies'),/No care orders/);
});
