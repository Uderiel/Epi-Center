/* Daily Needs, sections 3 and 5. Guard keepsakes belong to Alia. */
(function(root,factory){
 const node=typeof module==='object'&&module.exports;
 const api=factory(node?require('../combat/engine'):root.EpiCombat);
 if(node)module.exports=api;else root.EpiAliaCapabilities=api;
})(globalThis,function(E){
'use strict';
const ID='alia',legacy=Object.freeze({
 Endurance:6,Fitness:5,Intuition:6,Reflexes:6,Willpower:7,
 Reasoning:6,Stability:6,Presence:5,Insight:5,Influence:3
});
const attributes=Object.freeze({
 Endurance:8,Fitness:8,Intuition:6,Reflexes:7,Willpower:8,
 Reasoning:7,Stability:7,Presence:4,Insight:7,Influence:3
});
E.registerAttributeProfile(ID,'Rare',attributes,legacy,'Rare',{
 attackEquipment:{'alia-royal-guard-spear':{attribute:'Fitness',bonus:3}}
});
const definition=Object.freeze({
 id:ID,name:'Alia',kind:'npc',rarity:'Rare',attributes,
 max:Object.freeze(E.resourceProfile(ID).max),
 equipment:Object.freeze([]),abilities:Object.freeze(['selective-gel'])
});
const profile=Object.freeze({
 'Anatomy':'Female slime. She can firm her entire body into solid gel at will, though she dislikes sustaining it. She can also change just one region while the rest stays firm.',
 'Senses':'Ordinary vision and hearing, heightened surface sensitivity.',
 'Locomotion':'Walks and runs upright, climbs stairs and shifts her weight to brace herself.',
 'Speech':'Clear speech in a low contralto with a faint liquid resonance.',
 'Manipulation':'Five digits on each hand. She firms her fingertips for delicate work and softens her grip around fragile objects.',
 'Clothing and equipment compatibility':'Royal slime guards normally go without clothing. Alia stays fluid and avoids prolonged hardening to wear fabric. She can shape a shopkeeper silhouette from her own aqua-blue gel and use hand tools.',
 'Civilian combat and unavailable actions':'An expert with her six-foot spear, she normally leaves it unsummoned. Fellow guards scratched its haft. Only the Countess or her minions appearing warrants the spear in her right hand and small bracer shield on her left forearm. She de-escalates, directs bystanders to safety and defends against immediate threats. While defending, the area a blow would strike becomes as fluid as water. The blow passes through while the rest of her stays firm. No permanent immunity or current royal authority.'
});
// Care rules only. No automatic inventory grants, scheduled purchases or healing.
const physiology=Object.freeze({
 requiresSleep:false,requiresMeals:false,source:Object.freeze({
  location:'Daily Needs',room:'C',material:'oak',capacityGallons:50,contents:'fresh water',keptFull:true
 }),
 description:'Alia is a royal slime guard made of slime. Fresh water replenishes her. Her slime cannot be drunk, bottled or collected. Alia needs no sleep. Eating is optional. She can absorb food directly without needing to chew or swallow. At an invited meal she chooses to swallow. Her body converts absorbed non-aqueous material into energy. Walking leaves slight damp footprints that evaporate like water. She replaces the moisture she loses by dipping a hand into her fresh water and drawing only what she needs.'
});
function moisture(s){return s.world?.alia?.moistureLoss===true;}
function recordWalk(s){
 state(s).moistureLoss=true;
 return {footprints:'Faint damp footprints evaporate like water.'};
}
function replenish(s){
 const a=s.world?.alia,source=physiology.source;
 if(!a||a.location!==source.location||a.room!==source.room||!moisture(s))return false;
 a.moistureLoss=false;
 return true;
}
const spear='alia-royal-guard-spear',shield='alia-bracer-shield';
const belongings=Object.freeze({
 [spear]:Object.freeze({owner:ID,summonable:true,space:0,name:'Royal guard spear',lengthInches:72,slot:'right hand',markings:'Scratches left on the haft by her fellow guards',skill:'Highly proficient'}),
 [shield]:Object.freeze({owner:ID,summonable:true,space:0,name:'Small shield',slot:'left forearm',fitting:'Bracer'})
});
function countessSide(id,actor){
 return !!actor&&actor.kind!=='player'&&!actor.outcome&&!actor.travel&&
  (id==='countess'||id==='npc:countess'||actor.minionOf==='countess'||actor.minionOf==='npc:countess');
}
function updateGear(a,draw){
 const items=a.guardBelongings;
 const ordinary=(a.equipment||[]).filter(id=>!Object.hasOwn(belongings,id));
 const equipped=[];
 for(const id of [spear,shield]){
  const item=items[id];
  if(!item||item.owner!==ID||!['stored','equipped'].includes(item.state))continue;
  item.state=draw?'equipped':'stored';
  if(draw)equipped.push(id);
 }
 a.equipment=ordinary.concat(equipped);
}
// Presence comes from a registered actor sharing her space or her active encounter.
// Dialogue names, the player's beliefs and political sympathies do not count.
function syncGuard(s,scene){
 const a=state(s),units=s.encounter?.active?s.encounter.engine?.units:null;
 const unit=units?.find(u=>u.kind==='npc'&&(u.id===ID||u.id==='npc:alia'));
 const here=a.location==='Daily Needs'&&!a.travel&&!a.outcome;
 // Avoid initializing unrelated NPCs simply to inspect their allegiance.
 const identified=id=>id==='countess'||id==='npc:countess'||
  ['countess','npc:countess'].includes(s.world?.[id]?.minionOf??scene?.aiProfile(id)?.minionOf);
 const nearby=here&&scene&&Object.keys(scene.defs).some(id=>{
  if(id===ID||!identified(id))return false;
  const who=scene.actor(s,id);
  if(!who||who.kind==='player'||who.travel||who.outcome||who.visible===false)return false;
  const space=scene.space(s,id);
  return space==='Daily Needs:'+a.room||(a.room==='B'&&space==='Daily Needs:A');
 });
 const facing=unit&&!unit.outcome&&units.some(u=>u.kind==='npc'&&!u.outcome&&(identified(u.id)||countessSide(u.id,u)));
 updateGear(a,!a.outcome&&!!(nearby||facing));
 if(unit)unit.equipment=[...(unit.equipment||[]).filter(id=>!Object.hasOwn(belongings,id)),...a.equipment.filter(id=>Object.hasOwn(belongings,id))];
 return a;
}
const combatPolicy=Object.freeze({role:'civilian',initiatesCombat:false,primary:'Physical',secondary:'Mental',priority:'Protect bystanders and neutralize immediate danger.'});
function state(s){
 s.world||={};
 if(!Object.hasOwn(s.world,ID))s.world[ID]=E.combatant(definition);
 const a=E.reconcileResourceProfile(s.world[ID],ID);
 if(!Object.hasOwn(a,'guardBelongings')){
  a.guardBelongings=Object.fromEntries(Object.keys(belongings).map(id=>[id,{owner:ID,state:'stored'}]));
 }
 return a;
}
function combatant(s){
 const scene=typeof module==='object'&&module.exports?require('./scene-presence'):globalThis.EpiScene;
 const a=syncGuard(s,scene);
 return {...E.combatant({...a,abilities:definition.abilities}),combatPolicy};
}
function context(s){
 const a=s.world?.[ID];
 return {rarity:definition.rarity,attributes:{...attributes},max:{...definition.max},resources:a?.resources?{...a.resources}:null,
  archetypeOrder:['Physical','Mental','Arousal'],combatPolicy};
}
function dossier(s){
 const armed=s.world?.alia?.equipment?.filter(x=>Object.hasOwn(belongings,x))||[];
 return (armed.length?'Guard equipment drawn: '+armed.map(id=>belongings[id].name).join(', ')+'. ':'Guard equipment put away. ')+Object.values(profile).join(' ')+' '+physiology.description+(moisture(s)?' She has some moisture to replace.':'')+' Character profile: '+JSON.stringify(context(s))+'. Describe abilities as capabilities. Only confirmed game events establish actions and outcomes.';
}
return Object.freeze({ID,attributes,definition,belongings,syncGuard,profile,combatPolicy,state,combatant,context,dossier,physiology,recordWalk,replenish,moisture});
});
