/* Owner-approved section3 profile and saved resources; no presence, route or schedule authored. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('../combat/engine'):root.EpiCombat);if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiTrixieCapabilities=api;})(globalThis,function(E){
'use strict';
const ID='trixie',attributes=Object.freeze({Endurance:4,Fitness:4,Intuition:5,Reflexes:4,Willpower:6,Reasoning:6,Stability:5,Presence:3,Insight:5,Influence:3});
E.registerAttributeProfile(ID,'Common',attributes);
const max=Object.freeze(E.resourceProfile(ID).max),definition=Object.freeze({id:ID,name:'Trixie',kind:'npc',rarity:'Common',attributes,max,equipment:Object.freeze([]),abilities:Object.freeze([])});
const profile=Object.freeze({
  "Anatomy": "Anthropomorphic Australian Shepherd with two digitigrade legs, two dexterous paw-like hands, five digits per hand and a feathered tail. Use her approved dimensions and coat rather than a human body template.",
  "Senses": "Canine smell and hearing, ordinary sight and touch. She can notice an unfamiliar scent or sound without automatically identifying its source. No numerical sensory bonus or supernatural perception is proposed.",
  "Locomotion": "Upright walking, jogging, stairs and ordinary recreational swimming. No flight, teleportation or specialist climbing ability.",
  "Speech": "Her approved warm, clear alto and measured delivery. Ordinary spoken conversation; no assumed ability to understand every animal.",
  "Manipulation": "Dexterous hands support writing, handling small objects, camera controls, and using suitable treatment tools. Her short claws do not replace hands or prevent fine manipulation. Actual procedures still require their own equipment and rules.",
  "Clothing and equipment compatibility": "Clothing accommodates her approved chest, hips, tail and digitigrade legs. Bare paws match the approved portrait. The teal utility tunic, charcoal trousers and clipped pouch remain her visual reference; ownership quantities and outfit sets belong to the later wardrobe section.",
  "Civilian combat and unavailable actions": "She avoids starting fights, seeks help and prioritizes getting herself and anyone in her care out of danger. If cornered, she uses ordinary defensive actions and looks for an opening to withdraw. No weapon, combat technique or treatment item is granted. Her job title does not create healing powers, diagnostic certainty or an executable medical procedure."
});
const combatPolicy=Object.freeze({role:'civilian',initiatesCombat:false,preferWithdrawal:true,defenceOnly:true,priority:'Seek help and withdraw with anyone in her care; ordinary defence if cornered.',grantedEquipment:false,grantedAbilities:false});
function state(s){s.world||={};if(!Object.hasOwn(s.world,ID))s.world[ID]=E.combatant(definition);return E.reconcileResourceProfile(s.world[ID],ID);}
function combatant(s){const a=state(s);return {...E.combatant({...definition,...a}),combatPolicy};}
function context(s){const a=s.world?.[ID];return {rarity:definition.rarity,attributes:{...(a?.attributes||attributes)},max:{...(a?.max||max)},resources:a?.resources?{...a.resources}:null,archetypeOrder:['Mental','Physical','Arousal'],combatPolicy};}
function dossier(s){return ' Approved physical capabilities: '+Object.entries(profile).map(([k,v])=>k+': '+v).join('\n')+' Actual numeric profile: '+JSON.stringify(context(s))+'. Profile values do not place Trixie in a scene, grant tools or execute an action.';}
return Object.freeze({ID,attributes,definition,profile,combatPolicy,state,combatant,context,dossier});
});
