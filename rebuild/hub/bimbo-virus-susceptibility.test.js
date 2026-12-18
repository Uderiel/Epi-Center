'use strict';
const A=require('node:assert/strict'),X=require('./bimbo-virus-exposure');
const fresh=()=>({playerId:'qa',forms:{},attributes:{Endurance:4},world:{},worldClock:{minutes:0},hub:{location:'Daily Needs'}});
function distribution(s,id,options,expected){
 const before=JSON.stringify(s),odds=X.susceptibility(s,id,options);
 let failures=0,draws=0;
 for(let natural=1;natural<=20;natural++){
  const r=X.rollResistance(s,id,options,()=>{draws++;return (natural-.5)/20;});
  if(!r.success)failures++;
  if(natural===20)A(r.success);
  if(natural===1)A.equal(r.success,expected===0);
 }
 A.equal(draws,expected===0?0:20);
 A.equal(failures*5,expected,id);
 A.equal(odds.chancePercent,expected);
 A.equal(JSON.stringify(s),before);
 return odds;
}
for(const [who,firmGel,first] of [
 ['player',false,35],['npc:sal',false,10],['npc:terrence',false,15],['npc:trixie',false,20],
 ['npc:alia',false,65],['npc:alia',true,55],['npc:dart',false,0]
]){
 const s=fresh();
 for(let priorChecks=0;priorChecks<=10;priorChecks++){
  const expected=first===0?0:Math.min(95,first+priorChecks*10);
  distribution(s,who,{priorChecks,firmGel},expected);
 }
 console.log('PASS',who,firmGel?'firm gel':'default',first+'% on first check and all 10 repeats');
}
for(const id of ['sal','trixie','terrence']){
 const s=fresh();s.world[id]={attributes:{Endurance:4}};
 const r=distribution(s,'npc:'+id,{},20);
 A.equal(r.baseDC-r.dc,3);
}
console.log('PASS equal Endurance gives identical protection for all three staff');
function guard(){
 const s=fresh();
 s.world.dailyNeeds={guard:{marker:'royal-guard:qa',bodyState:'guard'}};
 return s;
}
const g=guard();
distribution(g,'player',{},85);distribution(g,'player',{firmGel:true},75);
g.world.dailyNeeds.guard.bodyState='human';distribution(g,'player',{},35);
g.world.dailyNeeds.guard.bodyState='guard';g.activeForm='guest';g.forms.guest={completedTransformation:true,attributes:{Endurance:6}};
distribution(g,'player',{},25);
delete g.activeForm;g.playerId='different';distribution(g,'player',{},35);
const combat=guard();combat.encounter={active:true,engine:{units:[{id:'player',attributes:{Endurance:8}}]}};
distribution(combat,'player',{},65);
console.log('PASS active guard follows current Endurance, restoration, form replacement and owner');
for(const [s,firmGel,risk] of [[fresh(),false,35],[guard(),false,85],[guard(),true,75]]){
 const realAt=1800000000000;
 X.fluid(s,{id:'event',sourceId:'npc:tits',resolved:true,bodilyFluid:true,infectious:true,createdAt:0});
 X.begin(s,{id:'case',resolved:true,fluidId:'event',route:'skin',firmGel},{at:0,realAt});
 let infected=0;
 for(let n=1;n<=20;n++){
  const test=JSON.parse(JSON.stringify(s));
  X.tick(test,60,{realAt,rng:()=>(n-.5)/20});
  const log=test.world.bimboVirus.exposures.qa.checks;
  A.equal(log.length,1);A.equal(log[0].chancePercent,risk);
  if(test.world.bimboVirus.infections?.qa)infected++;
  X.tick(test,61,{realAt,rng:()=>{throw Error('Repeated roll');}});
 }
 A.equal(infected*5,risk);
}
console.log('PASS recorded game checks follow the same distribution after save and reload');
