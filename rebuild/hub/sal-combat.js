/* Approved Sal combat profile only; does not create a shop, scene actor, AI dossier or world inventory. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('../combat/engine'):root.EpiCombat);if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiSalCombat=api;})(globalThis,function(E){
'use strict';
const ID='sal',BAT='sal-register-bat',attributes=Object.freeze({Endurance:6,Fitness:7,Intuition:5,Reflexes:7,Willpower:6,Reasoning:6,Stability:5,Presence:4,Insight:5,Influence:4});
E.registerAttributeProfile(ID,'Uncommon',attributes,attributes,'Uncommon',{attackEquipment:{[BAT]:{attribute:'Fitness',bonus:2}}});
const definition=Object.freeze({id:ID,name:'Sal',kind:'npc',rarity:'Uncommon',classification:'civilian',attributes,max:Object.freeze(E.resourceProfile(ID).max),equipment:Object.freeze([])});
const bat=Object.freeze({id:BAT,name:'Sal’s register bat',attackAttribute:'Fitness',attackBonus:2,storage:'Under the Pet Boutique register'});
function applyCombat(save,encounter){if(encounter?.kind!=='civilian'||encounter.opponentId!==ID)throw Error('An actual Sal civilian encounter is required.');const unit=encounter.engine?.units?.find(u=>u.id===ID);if(!unit||unit.kind!=='npc')throw Error('Sal’s actual combatant is missing.');save.world||={};save.world.salCombat={schema:1,id:ID,rarity:'Uncommon',attributes:{...attributes},resources:{...unit.resources},max:{...unit.max},equipment:[...unit.equipment],active:!!encounter.active,outcome:encounter.outcome?JSON.parse(JSON.stringify(encounter.outcome)):null};if(save.world.sal?.security)return (typeof module==='object'&&module.exports?require('./sal-aggression'):globalThis.EpiSalAggression).onCombat(save,encounter);return null;}
return Object.freeze({ID,BAT,attributes,definition,bat,applyCombat});
});
