const A=require('node:assert/strict'),D=require('./daily-needs'),R=require('./daily-needs-retail'),B=require('./burkes-retail'),T=require('./tits'),Q=require('./tits-routine'),E=require('./tits-evening'),C=require('./cherished-touch'),N=require('./charity'),H=require('./charity-household'),L=require('./relationships'),F=require('./daily-fatigue');
D.install();
const test=(label,f)=>{f();console.log('PASS '+label);};
const reload=s=>JSON.parse(JSON.stringify(s));
const fresh=()=>({playerId:'qa',name:'QA',slot:3,world:{},hub:{location:D.id},worldClock:{minutes:720,elapsed:0},forms:{},inventory:{},equipment:{},attributes:{},gold:100});
function deliver(){
 const s=fresh();D.enter(s);for(const id of ['energy-drink','energy-bar','jerky','energy-drink'])R.edit(s,id,1);
 R.checkout(s,R.quote(s).token);D.leave(s);s.hub.location=C.id;H.state(s);C.enter(s);
 H.state(s).wallet.gold=50;H.state(s).actor.needs.fatigue=55;
 return s;
}
function ask(s){A.match(N.talk(s,'Are you tired?',{publicIdentity:'visitor'}).text,/Second Wind/);}
function blocked(s,fn){const before=JSON.stringify(s);A.throws(fn);A.equal(JSON.stringify(s),before);}
for(const [mode,id,amount,bonus] of [['reimburse','energy-drink',12,3],['decline','energy-bar',0,6]]){
 test('Charity '+mode+' uses one paid serving with exact wallet and bonus through reload',()=>{
  let s=deliver();blocked(s,()=>F.handover(s,id,mode));ask(s);const player=s.gold;
  A.equal(F.choices(s).length,2);blocked(s,()=>F.handover(s,'jerky',mode));
  const count=s.inventory[id];s=reload(s);const result=F.handover(s,id,mode);
  A.equal(result.delta,bonus);A.equal(L.get(s,'charity'),bonus);A.equal(s.gold,player+amount);A.equal(H.state(s).wallet.gold,50-amount);
  A.equal(s.inventory[id]||0,count-1);A.equal(H.state(s).actor.needs.fatigue,id==='energy-bar'?35:20);
  s=reload(s);blocked(s,()=>F.handover(s,'energy-drink','decline'));
  A(!N.talk(s,'Need rest?',{publicIdentity:'another form'}).text.includes('Second Wind'));
  A.equal(L.get(s,'charity'),bonus);A.equal(F.choices(s).length,0);
 });
}
test('No forced gift when Charity cannot pay, no handover remotely or on another player’s receipt',()=>{
 const s=deliver();ask(s);H.state(s).wallet.gold=0;blocked(s,()=>F.handover(s,'energy-drink','reimburse'));
 s.playerId='other';ask(s);A.equal(F.choices(s).length,0);s.playerId='qa';
 s.hub.location=D.id;blocked(s,()=>F.handover(s,'energy-drink','decline'));
 s.hub.location=C.id;H.state(s).actor.sleeping=true;blocked(s,()=>F.handover(s,'energy-drink','decline'));
});
test('A rested Charity keeps a gift and uses it once when fatigued',()=>{
 let s=deliver();ask(s);H.state(s).actor.needs.fatigue=0;F.handover(s,'energy-bar','decline');
 s=reload(s);const h=H.state(s);A.equal(h.fatigueSupplies.length,1);h.actor.needs.fatigue=38;
 H.tick(s,720,722);A.equal(h.fatigueSupplies.length,0);A.equal(h.lastFatigueServing.recovery,20);A.equal(L.get(s,'charity'),6);
});
function stop(){
 const s=fresh();s.worldClock.minutes=1199;s.hub.location='Burke’s Sweets';
 T.actor(s).needs={bladder:0,hunger:0,fatigue:100};E.choose(s,0,{rng:()=>.3});
 s.worldClock.minutes=1822;B.tick(s,1199,1822);A.equal(Q.state(s).workReturn.stage,'daily-needs');return s;
}
function run(s,to){const from=s.worldClock.minutes;s.worldClock.minutes=to;B.tick(s,from,to);return Q.state(s).workReturn.dailyNeeds;}
test('Real commute, save between payment and use, one receipt and no player spending',()=>{
 let s=stop();let v=run(s,1823);A.equal(v.purchaseStatus,'paid');A.equal(T.actor(s).inventory[v.sku],1);
 s=reload(s);v=run(s,1834);A.equal(v.recoveryApplied,35);A.equal(v.goldSpent,12);A.equal(s.gold,100);
 A(!T.actor(s).inventory[v.sku]);A.equal(T.actor(s).wallet.gold,488);A.equal(D.state(s).till,12);A.equal(Object.keys(D.state(s).receipts).length,1);
});
test('Tits falls back to an affordable in-stock bar, skips purchase if unavailable',()=>{
 const initial=stop();
 for(const reason of ['funds','closed','sold out','bar']){
  const s=reload(initial),a=T.actor(s),q=D.state(s);
  if(reason==='funds')a.wallet.gold=8;
  if(reason==='closed')q.privateUntil=1900;
  if(reason==='sold out')for(const id of Object.keys(q.stock))if(id.startsWith('energy-'))q.stock[id]=0;
  if(reason==='bar')a.wallet.gold=9;
  const v=run(s,1834);A.equal(v.goldSpent,reason==='bar'?9:0);A.equal(v.recoveryApplied,reason==='bar'?20:0);
  A.equal(s.gold,100);
 }
});
