const A=require('node:assert/strict'),R=require('./combat-restoratives'),D=require('./daily-needs');
const P=require('../combat/play-encounter'),C=require('../combat/civilian-encounter'),S=require('./sal-encounter');
const copy=s=>JSON.parse(JSON.stringify(s));
function test(name,fn){fn();console.log('PASS '+name);}
function setup(adapter){
 const s={world:{},slot:1,playerId:'qa',inventory:{'tablet-settle':2,'energy-bar':2},devVitals:{needs:{fatigue:55,hunger:25,bladder:85}}};
 const player={id:'player',kind:'player',name:'QA',attributes:{Endurance:9,Fitness:10,Reflexes:10,Willpower:2}};
 s.encounter=adapter===P?P.start(player,8):adapter.start(player,{id:adapter===S?'sal':'priya',name:'Opponent',team:'enemy',kind:'npc',attributes:{Fitness:3,Reflexes:1}},8);
 A.equal(s.encounter.phase,'player');unit(s).resources.arousal=50;return s;
}
const unit=s=>s.encounter.engine.units.find(u=>u.id==='player');
const label=id=>R.prefix+D.catalogue[id].name,pill=label('tablet-settle');
for(const [name,adapter] of [['Kibbles',P],['civilian',C],['Sal',S]]){
 test(name+' Settle consumes one Main, then denies an attack and repeat use across a reload',()=>{
  let s=setup(adapter);const v=R.view(s,adapter);
  A(v.actions.Inventory.includes(pill));A(!v.actions.Minor.includes(pill));A.equal(v.costs[pill],'1 Main');
  R.use(s,adapter,pill);s=copy(s);
  A.equal(unit(s).resources.arousal,30);A.equal(s.inventory['tablet-settle'],1);A(s.encounter.mainUsed&&!s.encounter.minorUsed);
  A.throws(()=>adapter.dispatch(s.encounter,'Basic Attack'));A.throws(()=>R.use(s,adapter,pill));
  A.equal(s.inventory['tablet-settle'],1);A.equal(unit(s).resources.arousal,30);
  const next=adapter.dispatch(s.encounter,'Analyze Opponent');A.equal(next.phase,'opponent');
 });
 test(name+' attack first blocks a restorative, Minor first leaves it available',()=>{
  let s=setup(adapter);s.encounter=adapter.dispatch(s.encounter,'Basic Attack');
  const before=copy(s);A.throws(()=>R.use(s,adapter,pill));A.deepEqual(copy(s),before);
  s=setup(adapter);s.encounter=adapter.dispatch(s.encounter,'Analyze Opponent');
  R.use(s,adapter,label('energy-bar'));A.equal(s.encounter.phase,'opponent');A.equal(s.inventory['energy-bar'],1);
  A.deepEqual(s.devVitals.needs,{fatigue:35,hunger:15,bladder:85});
 });
}
test('No use through a stale choice, an unavailable body, a full block, a reaction or a zero-effect target',()=>{
 for(const change of [s=>delete s.inventory['tablet-settle'],s=>s.encounter.playerForm='kibbles',s=>s.encounter.phase='opponent',s=>unit(s).resources.arousal=0,s=>unit(s).resourceFloors={arousal:50},s=>s.encounter.anatomy.coverage.head=90,s=>s.encounter.anatomy.coverage={rightHand:90,leftHand:90}]){
  const s=setup(P);change(s);const before=copy(s);A.throws(()=>R.use(s,P,pill));A.deepEqual(copy(s),before);
 }
 const s=setup(P);unit(s).resourceFloors={arousal:45};R.use(s,P,pill);A.equal(unit(s).resources.arousal,45);
});
test('Quick field products spend a Main and deduct one serving. The restroom kit and devices are excluded',()=>{
 for(const p of Object.values(D.catalogue)){
  const s=setup(P);s.inventory={[p.id]:1};const l=label(p.id);
  if(p.id==='tablet-settle'||(p.category==='Restoratives'&&p.id!=='pocket-relief')){
   R.use(s,P,l);A(s.encounter.mainUsed);A.equal(s.inventory[p.id]||0,p.servings===1?0:1);
   if(p.servings>1)A.equal(s.dailyPackRemaining[p.id],p.servings-1);
  }else A.throws(()=>R.use(s,P,l));
 }
});
test('A partial pack carries across fights and decrements inventory only after the final chew',()=>{
 const id='bladder-chew-cool-mint-5';let s=setup(P);s.inventory={[id]:2};
 for(let i=1;i<=5;i++){
  s.encounter=setup(P).encounter;s.devVitals.needs.bladder=80;
  R.use(s,P,label(id));s=copy(s);A.equal(s.devVitals.needs.bladder,50);
  A.equal(s.inventory[id],i===5?1:2);A.equal(s.dailyPackRemaining[id],i===5?undefined:5-i);
 }
});
const Timeline=require('./bimbo-virus-timeline'),Retail=require('./daily-needs-retail'),Egg=require('./easter-egg');
const infectedAt=1800000000000,onset=infectedAt+Timeline.INCUBATION;
function protect(s,phase){
 const row=Timeline.create(infectedAt);
 s.world.bimboVirus={infections:{qa:row}};
 if(phase==='progressing')Timeline.advance(row,onset,500,{pool:{arousal:50}});
 else if(phase!=='incubating')Object.assign(row,{archetype:phase,courseCompleted:true,baseReplaced:true});
 return s;
}
function field(){
 return {playerId:'qa',name:'Original',slot:2,world:{},hub:{location:D.id},worldClock:{minutes:500},
  inventory:{'tablet-settle':2,'tablet-spark':1,easterEgg:1},forms:{},attributes:{Fitness:4,Willpower:4},
  combatResources:{health:22,stamina:31,resolve:44,arousal:70}};
}
for(const phase of ['incubating','progressing','physical','mental','arousal']){
 test(phase+' protects field and combat pools, serving and actions after reload',()=>{
  const f=copy(protect(field(),phase)),before=copy(f);
  A.throws(()=>Retail.use(f,'tablet-settle'),/cannot lower/);A.deepEqual(f,before);
  A.match(Egg.consume(f),/unchanged/);A.equal(f.combatResources.arousal,70);A(f.combatResources.health>22);
  for(const adapter of [P,C,S]){
   const s=setup(adapter);
   A.equal(R.view(s,adapter).disabled[pill],'');
   const x=copy(protect(s,phase)),saved=copy(x);
   A.match(R.view(x,adapter).disabled[pill],/cannot lower/);
   A.throws(()=>R.use(x,adapter,pill),/cannot lower/);A.deepEqual(x,saved);
   if(adapter===P){
    x.inventory.easterEgg=1;unit(x).resources.health=5;
    Egg.consume(x);A.equal(unit(x).resources.arousal,50);A(unit(x).resources.health>5);A(x.encounter.mainUsed);
   }else{
    R.use(x,adapter,label('energy-bar'));A.equal(x.devVitals.needs.fatigue,35);
   }
  }
 });
}
test('Infection follows the player across forms. Mere exposure or another player does not block relief',()=>{
 const s=protect(field(),'incubating');
 s.forms.alt={completedTransformation:true,bodyType:'human',resources:{arousal:84}};s.activeForm='alt';
 A.throws(()=>Retail.use(s,'tablet-settle'),/cannot lower/);
 A.equal(s.forms.alt.resources.arousal,84);
 const x=field();x.world.bimboVirus={infections:{other:Timeline.create(infectedAt)},exposures:{qa:{}}};
 Retail.use(x,'tablet-settle');A.equal(x.combatResources.arousal,50);
 const z=protect(field(),'incubating');Retail.use(z,'tablet-spark');A.equal(z.combatResources.arousal,90);
 const cured=protect(field(),'physical');cured.world.bimboVirus.infections.qa.cured=true;
 A.throws(()=>Retail.use(cured,'tablet-settle'),/cannot lower/);
});
test('A blocked tablet and an egg before the threshold leave the next transformation milestone unchanged',()=>{
 const s=protect(field(),'incubating'),control=copy(s);
 function step(x,minutes){
  Timeline.advance(x.world.bimboVirus.infections.qa,onset,minutes,{pool:x.combatResources});
 }
 for(const x of [s,control]){step(x,500);step(x,538);A.equal(x.combatResources.arousal,95);}
 A.throws(()=>Retail.use(s,'tablet-settle'),/cannot lower/);
 Egg.consume(s);
 for(const x of [s,control])step(x,545);
 A.equal(s.world.bimboVirus.infections.qa.processedStages,1);
 A.deepEqual(s.world.bimboVirus,control.world.bimboVirus);
 A.equal(s.combatResources.arousal,control.combatResources.arousal);
});
