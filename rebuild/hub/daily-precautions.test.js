const A=require('node:assert/strict'),D=require('./daily-needs'),R=require('./daily-needs-retail'),B=require('./burkes-retail'),T=require('./tits'),Q=require('./tits-routine'),E=require('./tits-evening'),L=require('./relationships');
D.install();
const test=(label,f)=>{f();console.log('PASS '+label);};
const reload=s=>JSON.parse(JSON.stringify(s));
const fresh=()=>({playerId:'qa',name:'QA',slot:3,world:{},hub:{location:D.id},worldClock:{minutes:720,elapsed:0},forms:{},inventory:{},equipment:{},attributes:{},gold:100});
function stop(){
 const s=fresh();s.worldClock.minutes=1199;s.hub.location='Burke’s Sweets';
 T.actor(s).needs={bladder:0,hunger:0,fatigue:100};E.choose(s,0,{rng:()=>.3});
 s.worldClock.minutes=1822;B.tick(s,1199,1822);A.equal(Q.state(s).workReturn.stage,'daily-needs');return s;
}
function run(s,to){const from=s.worldClock.minutes;s.worldClock.minutes=to;B.tick(s,from,to);return Q.state(s).workReturn.dailyNeeds;}
const S=require('./scene-presence');
function carrier(at=720){
 const s=fresh();s.worldClock.minutes=at;
 s.world.bimboVirus={infections:{qa:{courseCompleted:true,archetype:'physical'}}};return s;
}
const talk=(s,t)=>S.interaction('alia').act(s,'talk',t).text;
test('Friendly from a distance, private tray, clean held surfaces once, no duplicate payment',()=>{
 let s=carrier();A.match(D.enter(s).text,/Welcome.*two wet wipes/);
 A.match(D.registerLine(s),/smiles.*tray/);A.match(D.dialogueContext(s).service,/avoid touch/);
 A.match(talk(s,'Why are you keeping your distance?'),/glad.*porous/);
 A.match(talk(s,'Would you join me for dinner?'),/company/);
 L.set(s,'npc:alia',80);A(D.canVisit(s));A(!D.eligible(s));
 R.edit(s,'energy-drink',1);s=reload(s);const bill=R.quote(s);
 const paid=R.checkout(s,bill.token),q=D.state(s);
 A.match(paid.text,/lovely day.*three wet wipes/);
 A.doesNotMatch(paid.text+JSON.stringify([q.security,q.receipts]),/hands you|bimbo|carrier|infect/i);
 A.equal(s.gold,88);A.equal(s.inventory['energy-drink'],1);A.equal(L.get(s,'alia'),80);
 const c=q.counterCare;
 A.equal(c.last.layers,3);A(c.lastCleaned['shelf edge']);A(c.lastCleaned.coins);
 A(c.lastCleaned['basket handle']);A.throws(()=>R.checkout(s,bill.token));
 const n=c.cleanings;D.sync(s);D.sync(s);A.equal(c.cleanings,n);
 A.match(D.leave(s).text,/waves goodbye/);A.equal(c.last.layers,2);
 A.equal(s.world.bimboVirus.exposures,undefined);
});
test('Unpaid departure, returned packaging, chime and remaining surfaces after a night reload',()=>{
 let s=carrier(1260);D.enter(s);R.edit(s,'jerky',1);
 A(D.state(s).counterCare.pending);s=reload(s);A.match(D.ring(s).text,/smile|waves/);
 R.edit(s,'jerky',-1);A(D.state(s).counterCare.lastCleaned['basket handle']);
 R.edit(s,'jerky',1);A.match(D.leave(s).text,/basket/);
 const care=D.state(s).counterCare;
 A(care.lastCleaned['chime button']);A(care.lastCleaned['returned packaging']);
 A(!care.pending);A.equal(s.gold,100);A(!s.inventory.jerky);
});
test('No chime, no teleport. Pending surfaces are wiped on the next staff pass',()=>{
 let s=carrier(1260);D.enter(s);R.edit(s,'energy-drink',1);D.leave(s);s=reload(s);
 const c=D.state(s).counterCare;A(c.pending);D.sync(s);A(!c.pending);A(c.lastCleaned['basket handle']);
});
test('Active carrier policy follows identity, separate from appearance, incubation and cure',()=>{
 for(const status of [{courseCompleted:false},{courseCompleted:true,cured:true},null]){
  const s=carrier();s.world.bimboVirus.infections.qa=status;s.appearance={face:'similar'};
  D.enter(s);R.edit(s,'jerky',1);A.match(R.checkout(s,R.quote(s).token).text,/hands you/);
  D.leave(s);A(!D.state(s).counterCare);
 }
});
test('Tits, with her own wallet, also receives discreet service and departure cleaning',()=>{
 let s=stop();const v=run(s,1823);A.equal(v.goldSpent,12);
 A(D.state(s).counterCare.lastCleaned.coins);s=reload(s);
 const after=run(s,1834);
 A.equal(after.recoveryApplied,35);A.equal(s.gold,100);A.equal(D.state(s).till,12);
 A.equal(D.state(s).counterCare.lastCleaned['entrance handle'].at,after.departedAt);
});

test('Emptying a full basket records returned goods. A new customer does not replay the cleanup',()=>{
 const s=carrier();D.enter(s);R.edit(s,'energy-drink',1);R.clear(s);
 const c=D.state(s).counterCare;A(c.lastCleaned['returned packaging']);A(c.lastCleaned['basket handle']);
 D.leave(s);const n=c.cleanings;s.playerId='another';D.enter(s);D.sync(s);A.equal(c.cleanings,n);
});
