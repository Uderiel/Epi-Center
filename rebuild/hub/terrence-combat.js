/* Approved numeric profile only; no scene presence, combat policy, equipment or services. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('../combat/engine'):root.EpiCombat);if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiTerrenceCombat=api;})(globalThis,function(E){
'use strict';
const ID='terrence',attributes=Object.freeze({Endurance:5,Fitness:6,Intuition:5,Reflexes:5,Willpower:5,Reasoning:5,Stability:3,Presence:3,Insight:4,Influence:4});
E.registerAttributeProfile(ID,'Common',attributes);
const definition=Object.freeze({id:ID,name:'Terrence',kind:'npc',rarity:'Common',attributes,max:Object.freeze(E.resourceProfile(ID).max),equipment:Object.freeze([])});
return Object.freeze({ID,attributes,definition});
});
