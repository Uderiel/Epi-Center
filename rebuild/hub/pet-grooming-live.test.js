const A=require('node:assert/strict'),G=require('./pet-grooming'),T=require('./terrence'),B=require('./pet-boutique'),Sal=require('./sal'),Scene=require('./scene-presence'),R=require('./relationships');B.install();T.install();G.install();
function fresh(at=2*1440+600){const s={slot:3,playerId:'groom-live-qa',name:'QA',hub:{location:'Pet Boutique',feed:[]},world:{},worldClock:{minutes:at},forms:{},appearance:{age:28,gender:'Male',skin:'Short canine fur',fingers:'Canine paws and claws'},inventory:{},equipment:{},gold:1000,attributes:{Willpower:5,Fitness:5,Reasoning:5},combatResources:{health:100,stamina:100,resolve:100,arousal:0}};G.state(s);T.state(s);B.enter(s);return s;}
function advance(s,n){const from=s.worldClock.minutes;s.worldClock.minutes+=n;T.tick(s,from,s.worldClock.minutes);}
function move(s,room){const r=B.move(s,room,()=>0);advance(s,r.minutes);}
function counter(s){move(s,'D');move(s,'B');const a=Sal.state(s);a.location=B.id;a.room='B';a.travel=null;}
function booking(s,p='basic'){counter(s);return G.book(s,{packageId:p,requestId:'request-'+p}).job;}
function toStation(s){for(const x of ['D','C','E','F'])move(s,x);while(T.space(s)!==G.ROOM)advance(s,1);}
function pay(s,j){for(const x of ['E','C','D','B'])move(s,x);return G.pay(s,j.id);}
function test(n,f){f();console.log('PASS '+n);}
test('real registered work actor starts at RoomF on shift and is offscene at deferred home off duty',()=>{const s=fresh();A.equal(T.space(s),G.ROOM);A.equal(Scene.actor(s,'terrence').name,'Terrence');A.equal(T.state(s).resources.health,125);A.equal(T.state(s).wallet.gold,0);A.equal(R.policy('terrence').datingArchetype,'physical');const off=fresh(600);A.equal(T.space(off),null);A.equal(T.state(off).location,'Wet Lily Apartments');A.equal(off.world.terrenceHome,undefined);});
test('actual basic booking,room route,timed work,finite use,outputs and paid80/20 split complete exactly once',()=>{const s=fresh(),j=booking(s),money=s.gold;A.equal(j.status,'booked');A.equal(s.gold,money);toStation(s);G.start(s,j.id);advance(s,30);A.equal(G.currentJob(s).status,'completed');A.equal(G.stock(s).shampooUses,29);A.equal(G.stock(s).cleanTowels,19);A(s.appearance.grooming.washed);A(s.appearance.grooming.trimmed);A(s.appearance.grooming['nails-trimmed']);A.equal(s.gold,money);const tBefore=T.state(s).wallet.gold,sBefore=Sal.state(s).wallet.gold,r=pay(s,j);A.equal(s.gold,money-80);A.equal(T.state(s).wallet.gold-tBefore,64);A.equal(Sal.state(s).wallet.gold-sBefore,16);A.equal(r.receipt.paid,true);const before=JSON.stringify(s);A(G.pay(s,j.id).duplicate);A.equal(JSON.stringify(s),before);});
test('actual hour package uses coat and dental stock and records all authored outputs',()=>{const s=fresh(),j=booking(s,'thorough');toStation(s);G.start(s,j.id);advance(s,60);A.equal(G.currentJob(s).status,'completed');A.equal(G.stock(s).coatTreatmentUses,29);A.equal(G.stock(s).dentalTreats,49);A(s.appearance.grooming['coat-treated']);A(s.appearance.grooming['teeth-brushed']);A(s.appearance.grooming['dental-treat']);A.equal(pay(s,j).receipt.invoice.totalGold,160);});
test('actual additional detailed work counts only elapsed completed five-minute overtime blocks',()=>{const s=fresh(),j=booking(s,'thorough');toStation(s);G.start(s,j.id);G.extend(s,j.id,10);advance(s,69);A.equal(G.currentJob(s).status,'active');A.equal(G.currentJob(s).workMinutes,69);advance(s,1);A.equal(G.currentJob(s).status,'completed');A.equal(G.peek(s).receipts[j.id].invoice.totalGold,180);A.equal(G.stock(s).coatTreatmentUses,29);});
test('pause/reload preserves actual partial work and used supplies;paused time is not billed',()=>{let s=fresh(),j=booking(s);toStation(s);G.start(s,j.id);advance(s,12);G.pause(s,j.id);A.equal(G.stock(s).shampooUses,29);A.equal(G.currentJob(s).workMinutes,12);s=JSON.parse(JSON.stringify(s));advance(s,20);A.equal(G.currentJob(s).workMinutes,12);G.start(s,j.id);advance(s,18);A.equal(G.currentJob(s).status,'completed');A.equal(G.peek(s).receipts[j.id].invoice.totalGold,80);A.equal(G.stock(s).shampooUses,29);});
test('leaving or changing body pauses actual work and never invents completion',()=>{const s=fresh(),j=booking(s);toStation(s);G.start(s,j.id);advance(s,3);move(s,'E');A.equal(G.currentJob(s).status,'paused');A.equal(G.peek(s).receipts[j.id],undefined);move(s,'F');s.appearance.skin='Bare human skin';A.throws(()=>G.start(s,j.id),/body/);A.equal(s.gold,1000);});
test('failed payment keeps invoice and stock;other player cannot use or pay the appointment',()=>{const s=fresh(),j=booking(s);toStation(s);G.start(s,j.id);advance(s,30);for(const x of ['E','C','D','B'])move(s,x);s.gold=79;const before=JSON.stringify(s);A.throws(()=>G.pay(s,j.id),/enough gold/);A.equal(JSON.stringify(s),before);s.playerId='other-player';A.throws(()=>G.pay(s,j.id),/belong/);A.equal(G.customerView(s).appointment,null);});
test('weekend staff coverage uses actual Terrence and his real route to register',()=>{const s=fresh(5*1440+540);A(B.availability(s).open);move(s,'D');move(s,'B');A.equal(G.cashier(s),null);G.requestDesk(s);A.notEqual(T.space(s),'Pet Boutique:B');advance(s,5);A.equal(T.space(s),'Pet Boutique:B');A.equal(G.cashier(s),'terrence');const j=G.book(s,{packageId:'basic'}).job;toStation(s);G.start(s,j.id);advance(s,30);for(const x of ['E','C','D','B'])move(s,x);G.requestDesk(s);advance(s,5);A.equal(G.pay(s,j.id).receipt.invoice.totalGold,80);});
test('staff-only rooms remain blocked without appointment;cancelled customers can still exit',()=>{const s=fresh();move(s,'D');A.throws(()=>B.move(s,'C'),/arranged/);move(s,'B');Sal.state(s).room='B';const j=G.book(s,{packageId:'basic'}).job;toStation(s);G.cancel(s,j.id);for(const x of ['E','C','D','A'])move(s,x);A(B.leave(s));A.equal(G.currentJob(s).status,'cancelled');});
test('lunch/close and unavailable stock prevent new appointments without money changes',()=>{for(const at of [2*1440+765,2*1440+1050]){const s=fresh(at);counter(s);A.throws(()=>G.book(s,{packageId:'basic'}),/enough time/);A.equal(s.gold,1000);}const s=fresh();counter(s);G.peek(s).items['boutique-grooming-shampoo'].remaining=0;A.throws(()=>G.book(s,{packageId:'basic'}),/supplies/);A.equal(s.gold,1000);});
test('real native pet play delays the service for actual elapsed intervals and receives overtime billing',()=>{const s=fresh();s.activeForm='kibbles';s.forms.kibbles={completedTransformation:true,mastered:true,bodyType:'canine'};const j=booking(s,'thorough');toStation(s);require('./pet-boutique-retail').state(s);const U=require('./pet-supplies'),E=require('./pet-enrichment'),i=U.issue(s,'chew-toy',{ownerId:R.player(s),receiptId:'qa-owned-toy'});i.location='placed';i.placement={space:G.ROOM,closed:false};G.start(s,j.id);E.start(s,{itemId:i.id,actorId:R.player(s)});advance(s,10);A.equal(G.currentJob(s).delayMinutes,10);A.equal(G.currentJob(s).workMinutes,0);A.equal(G.stock(s).shampooUses,30);advance(s,60);A.equal(G.currentJob(s).status,'completed');A.equal(G.peek(s).receipts[j.id].invoice.totalGold,180);A.equal(G.peek(s).receipts[j.id].delayMinutes,10);});
test('actual native minute ending at lunch counts before the service pauses;elapsed lunch never adds a delay',()=>{const s=fresh(),j=booking(s,'thorough');toStation(s);G.start(s,j.id);const real=G.currentJob(s);real.lastAt=2*1440+779;real.workMinutes=20;advance(s,2*1440+780-s.worldClock.minutes);A.equal(real.workMinutes,21);A.equal(real.status,'active');advance(s,1);A.equal(real.status,'paused');A.equal(real.delayMinutes,0);});
test('real work movement follows registered interior edges without teleporting to the register',()=>{const s=fresh(5*1440+540);move(s,'D');move(s,'B');G.requestDesk(s);const a=T.state(s);A.equal(a.room,'F');advance(s,1);A(a.travel);A.equal(a.travel.room,'E');A.equal(T.space(s),null);advance(s,4);A.equal(T.space(s),'Pet Boutique:B');A.equal(s.world.terrenceHome,undefined);});
test('a completed invoice persists when the current animal body cannot physically pay',()=>{const s=fresh(),j=booking(s);toStation(s);G.start(s,j.id);advance(s,30);for(const x of ['E','C','D','B'])move(s,x);s.activeForm='kibbles';s.forms.kibbles={completedTransformation:true,mastered:true,bodyType:'canine'};const before=JSON.stringify(s);A.throws(()=>G.pay(s,j.id),/handle the money/);A.equal(JSON.stringify(s),before);delete s.activeForm;A.equal(G.pay(s,j.id).receipt.paid,true);});
test('partial cancellation leaves tools used until actual two-minute worker cleanup consumes cleaner once',()=>{const s=fresh(),j=booking(s);toStation(s);G.start(s,j.id);advance(s,5);A.equal(G.peek(s).items['boutique-grooming-brush'].condition,'used');G.cancel(s,j.id);A(!G.requirements(s,'basic').ready);A.equal(G.stock(s).toolCleanerUses,40);advance(s,1);A(T.state(s).groomingCleanup);A.equal(G.peek(s).items['boutique-grooming-brush'].condition,'used');advance(s,2);A.equal(G.peek(s).items['boutique-grooming-brush'].condition,'clean');A.equal(G.stock(s).toolCleanerUses,39);advance(s,1);A.equal(G.stock(s).toolCleanerUses,39);A.equal(s.gold,1000);A.equal(G.stock(s).usedTowels,1);});
test('nails take ten working minutes with a reload, no coat work or linens, and a single payment',()=>{
 let s=fresh();const j=booking(s,'nails'),before=G.stock(s);
 toStation(s);G.start(s,j.id);A.throws(()=>G.extend(s,j.id),/coat work/);
 advance(s,9);A.equal(G.currentJob(s).status,'active');A(!s.appearance.grooming);
 A.equal(G.peek(s).items['boutique-grooming-nail-tools'].condition,'used');
 A.equal(G.peek(s).items['boutique-grooming-brush'].condition,'clean');
 G.pause(s,j.id);s=JSON.parse(JSON.stringify(s));advance(s,8);G.start(s,j.id);advance(s,1);
 A.equal(G.currentJob(s).workMinutes,10);A.equal(G.currentJob(s).status,'completed');
 A.deepEqual(Object.keys(s.appearance.grooming),['nails-trimmed']);
 A.deepEqual(G.stock(s),{...before,toolCleanerUses:39});
 A.equal(G.peek(s).items['boutique-grooming-nail-tools'].condition,'clean');
 A.equal(s.gold,1000);A.equal(pay(s,j).receipt.invoice.totalGold,25);
 A.equal(s.gold,975);A.equal(T.state(s).wallet.gold,20);A.equal(Sal.state(s).wallet.gold,5);
 s=JSON.parse(JSON.stringify(s));A(G.pay(s,j.id).duplicate);A.equal(s.gold,975);
});
test('nails still book and complete without shampoo, coat tools or a wash station',()=>{
 const s=fresh(),h=G.peek(s);
 h.items['boutique-grooming-shampoo'].remaining=0;
 delete h.items['boutique-grooming-brush'];
 require('./pet-boutique-grooming-room').peek(s).fixtures['wash-basin'].condition='broken';
 A(!G.requirements(s,'basic').ready);A(G.requirements(s,'nails').ready);
 const j=booking(s,'nails');toStation(s);G.start(s,j.id);advance(s,10);
 A.equal(G.currentJob(s).status,'completed');A.equal(G.stock(s).shampooUses,0);
});
test('nails require usable nail tools, cleaner, table and cleanup station',()=>{
 for(const key of ['nail-tools','cleaner','grooming-table','tool-cleaning']){
  const s=fresh();counter(s);
  if(key==='nail-tools'||key==='cleaner')delete G.peek(s).items['boutique-grooming-'+key];
  else require('./pet-boutique-grooming-room').peek(s).fixtures[key].condition='broken';
  A.throws(()=>G.book(s,{packageId:'nails'}),/supplies/);A.equal(s.gold,1000);
 }
});
test('a cancelled nail trim leaves only clippers needing cleanup and never charges',()=>{
 const s=fresh(),j=booking(s,'nails');toStation(s);G.start(s,j.id);advance(s,4);G.cancel(s,j.id);
 A.deepEqual(Object.values(G.peek(s).items).filter(x=>x.condition==='used').map(x=>x.key),['nail-tools']);
 A(!s.appearance.grooming);A(!G.peek(s).receipts[j.id]);advance(s,4);
 A(G.requirements(s,'nails').ready);A.equal(G.stock(s).toolCleanerUses,39);A.equal(s.gold,1000);
});
