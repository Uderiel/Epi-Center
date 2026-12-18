const A=require('node:assert/strict'),C=require('./alia-capabilities'),E=require('../combat/engine'),Civil=require('../combat/civilian-encounter'),AI=require('./ai-context'),Lore=require('./canonical-lore');
const copy=x=>JSON.parse(JSON.stringify(x));
function test(name,run){run();console.log('PASS '+name);}
const opponent={id:'rival',name:'Rival',kind:'player',attributes:{Endurance:9,Fitness:10,Reflexes:10,Willpower:2}};
const encounter=(a=C.combatant({}))=>{
 const e=E.createEncounter({combatants:[a,opponent],rng:()=>0.9999});
 E.initiative(e);e.order=[a.id,opponent.id];return e;
};
function move(s,type){const u=E.current(s);return E.act(s,{actor:u.id,type,target:type==='defend'?u.id:s.units.find(x=>x!==u).id});}
test('Rare 65 points, Physical then Mental then Arousal',()=>{
 const p=E.specialization(C.attributes),a=C.state({});
 A.equal(E.ATTRIBUTES.reduce((sum,k)=>sum+a.attributes[k],0),E.RARITY.Rare.budget);
 A.deepEqual(p.scores,{physical:26,mental:25.5,arousal:17});
 A.deepEqual(a.max,{health:340,stamina:340,resolve:340,arousal:100});
 A.equal(require('./scene-presence').defs.alia,undefined);
});
test('Depletion and zeroes persist, separate saves keep independent resources',()=>{
 const s={},a=C.state(s);a.resources.health=0;a.resources.resolve=13;
 A.deepEqual(C.combatant(copy(s)).resources,a.resources);
 A.equal(C.state({}).resources.health,340);A.deepEqual(C.state({}).equipment,[]);
});
test('Defend lets a physical attack pass even on a natural 20, then expires',()=>{
 const s=encounter();move(s,'defend');const r=move(s,'attack');
 A.equal(r.roll.natural,20);A(r.passedThrough&&!r.success);A.equal(s.units[0].resources.health,340);
 A(!E.gelActive(s.units[0]));move(s,'attack');A(move(s,'attack').success);A.equal(s.units[0].resources.health,330);
});
test('Defending last survives the round boundary and save reload',()=>{
 const s=encounter();s.order.reverse();move(s,'attack');move(s,'defend');
 const loaded=copy(s);loaded.rng=()=>.9999;A(move(loaded,'attack').passedThrough);A.equal(loaded.units[0].resources.health,330);
});
test('A mental attack still resolves and another defender does not gain gel defense',()=>{
 const s=encounter();move(s,'defend');A(move(s,'influence').success);A.equal(s.units[0].resources.resolve,330);
 const normal=encounter({...C.combatant({}),abilities:[],id:'other'});move(normal,'defend');A(move(normal,'attack').success);
});
test('Civilian Dodge spends its normal cost once, no wound or counter',()=>{
 const s=Civil.start(opponent,C.combatant({}),8);const x=Civil.dispatch(copy(s),'Strong Attack');
 A.equal(x.engine.units[1].resources.stamina,332);A.equal(x.engine.units[1].resources.health,340);
 A.equal(x.engine.units[0].resources.health,100);A(x.events.some(e=>e.text?.includes('passes through Alia')));
 A(!E.gelActive(x.engine.units[1]));A(!x.events.some(e=>e.text?.includes('NaN')));
});
test('An unavailable reaction is not an automatic dodge',()=>{
 const s=Civil.start(opponent,C.combatant({}),8);s.enemyReactionUsed=true;
 const x=Civil.dispatch(s,'Basic Attack');A(!x.engine.log.at(-1).passedThrough);A.equal(x.engine.units[1].resources.stamina,340);
});
test('Dialogue reports public limits, no hidden cause, state mutation or placement',()=>{
 const s={slot:3,hub:{location:'Daily Needs'},world:{},worldClock:{minutes:300},forms:{},appearance:{},attributes:{}};
 require('./cherished-touch').state(s);
 const before=copy(s),a={id:'npc:alia',kind:'npc',name:'Alia',communication:'',dossier:''};
 const p=AI.build(s,a,{message:'How do you defend yourself?'});
 A.match(p.actor.dossier,/as fluid as water/);A.doesNotMatch(p.actor.dossier,/parasit|supplicant|absorb\w*\s+(?:(?:a|the)\s+)?(?:person|player|you|someone|people)|guard conversion|hive.mind|bucket/i);A.deepEqual(s,before);
 A.deepEqual(Lore.knowledgeIssues('npc:alia','That brown mark? I prefer to keep it private.'),[]);
 A(Lore.knowledgeIssues('npc:alia','I can absorb you.').length);
 A(Lore.knowledgeIssues('npc:other','Alia was a supplicant.').length);
});
test('Optional food, no sleep and separate energy and moisture facts',()=>{
 const s={};A.equal(C.physiology.requiresSleep,false);A.equal(C.physiology.requiresMeals,false);
 A.match(C.dossier(s),/non-aqueous material into energy/);A.match(C.dossier(s),/dipping a hand/);
 A.doesNotMatch(C.dossier(s),/royal.guard conversion|aqueous identifier|parasite|120 minutes|guard marker/i);
 A.deepEqual(s,{});
});
test('Footprints and water loss persist until Room C replenishment without healing or item grants',()=>{
 const s={inventory:{coins:2}};A.equal(C.replenish(s),false);A(!s.world);
 const a=C.state(s);a.location='Daily Needs';a.room='B';a.resources.stamina=14;
 A.match(C.recordWalk(s).footprints,/evaporate/);A(C.moisture(s));A(!C.replenish(s));
 const other=copy(s);other.world.alia.room='C';other.world.alia.location='Pet Boutique';A(!C.replenish(other));
 const loaded=copy(s);loaded.world.alia.room='C';A(C.replenish(loaded));A(!C.moisture(loaded));A(!C.replenish(loaded));
 A(C.moisture(s));A.deepEqual(loaded.inventory,{coins:2});A.equal(loaded.world.alia.resources.stamina,14);
 A.equal(C.physiology.source.keptFull,true);A.equal(C.physiology.source.capacityGallons,50);
});
test('Alia forms the outfit from gel with no equipment or inventory grants',()=>{
 const s={inventory:{},world:{}},before=JSON.stringify(s);
 A.match(C.dossier(s),/Royal slime guards normally go without clothing/);
 A.match(C.dossier(s),/avoids prolonged hardening/);
 A.match(C.dossier(s),/can shape a shopkeeper silhouette from her own aqua-blue gel/);
 A.deepEqual(C.definition.equipment,[]);
 A.equal(JSON.stringify(s),before);
});
test('Active encounter requires Alia and real opposition, then restores storage on resolution',()=>{
 const s={};C.state(s).location='Daily Needs';
 s.encounter={active:true,engine:E.createEncounter({combatants:[C.combatant(s),{...opponent,id:'countess',kind:'npc'}]})};
 C.syncGuard(s);A.deepEqual(s.encounter.engine.units[0].equipment,Object.keys(C.belongings));
 const t=copy(s);t.encounter.engine.units[1].outcome='departed';C.syncGuard(t);
 A.deepEqual(t.world.alia.equipment,[]);A.deepEqual(t.encounter.engine.units[0].equipment,[]);
 A.equal(t.encounter.engine.units[0].resources.health,340);
});
test('Old saves migrate to Rare once without restoring spent resources or losing her marked spear',()=>{
 const s={},a=C.state(s);
 a.rarity='Uncommon';a.baseAttributes=a.attributes={Endurance:6,Fitness:5,Intuition:6,Reflexes:6,Willpower:7,Reasoning:6,Stability:6,Presence:5,Insight:5,Influence:3};
 a.resources.health=13;a.resources.stamina=0;
 for(const save of [s,copy(s)]){
  const x=C.state(save);A.equal(x.rarity,'Rare');A.deepEqual(x.attributes,C.attributes);
  A.equal(x.resources.health,13);A.equal(x.resources.stamina,0);A.deepEqual(C.state(save).baseAttributes,C.attributes);
 }
 A.match(C.belongings['alia-royal-guard-spear'].markings,/Scratches/);
 A.equal(E.equipmentAttackBonus({...a,equipment:Object.keys(C.belongings)},'Fitness'),3);
});
test('Alia has the same physical shield bonus only when her personal bracer is drawn',()=>{
 const a=C.combatant({});A.equal(E.physicalHitDC(a,14),14);
 const e=E.createEncounter({combatants:[a,{id:'countess',kind:'npc'}]});
 const s={encounter:{active:true,engine:e}};C.syncGuard(s);A.equal(E.physicalHitDC(e.units[0],14),16);
 e.units[1].outcome='departed';C.syncGuard(s);A.equal(E.physicalHitDC(e.units[0],14),14);
});
