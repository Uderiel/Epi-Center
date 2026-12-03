/* Approved Uncommon attributes; this registers no stock or independent actor. */
(function(r,f){const n=typeof module==='object'&&module.exports,a=f(n?require('../combat/engine'):r.EpiCombat,n?require('./relationships'):r.EpiRelationships);if(n)module.exports=a;else r.EpiLaylaCapabilities=a;})(globalThis,function(E,R){
'use strict';
const ID='layla-hamza',attributes=Object.freeze({Endurance:4,Fitness:4,Intuition:6,Reflexes:5,Willpower:4,Reasoning:6,Stability:3,Presence:8,Insight:7,Influence:8});
E.registerAttributeProfile(ID,'Uncommon',attributes,attributes,'Uncommon',{scaleArousal:true});
const max=Object.freeze({...E.resourceMaxima('Uncommon',attributes),arousal:E.arousalCapacity('Uncommon',attributes)});
const definition=Object.freeze({id:ID,name:'Layla Hamza',rarity:'Uncommon',attributes,max,basePrice:7000});
function apply(s){const f=s.activeForm===ID?s.forms?.[ID]:null;if(!f||f.owned===false||f.ownerId&&f.ownerId!==R.player(s)||!f.completedTransformation)return null;return E.reconcileResourceProfile(f,ID);}
return Object.freeze({ID,attributes,max,definition,apply});
});
