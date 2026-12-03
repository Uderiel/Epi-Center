/* Approved Common attributes. Registration creates no stock, actor, debt or transformation. */
(function(r,f){const n=typeof module==='object'&&module.exports,a=f(n?require('../combat/engine'):r.EpiCombat,n?require('./relationships'):r.EpiRelationships);if(n)module.exports=a;else r.EpiAikoCapabilities=a;})(globalThis,function(E,R){
'use strict';
const ID='aiko-takahashi',attributes=Object.freeze({Endurance:7,Fitness:6,Intuition:4,Reflexes:6,Willpower:5,Reasoning:5,Stability:4,Presence:3,Insight:3,Influence:2});
E.registerAttributeProfile(ID,'Common',attributes,attributes,'Common',{scaleArousal:true});
const max=Object.freeze({...E.resourceMaxima('Common',attributes),arousal:E.arousalCapacity('Common',attributes)});
const definition=Object.freeze({id:ID,name:'Aiko Takahashi',rarity:'Common',attributes,max,basePrice:3500});
function apply(s){const f=s.activeForm===ID?s.forms?.[ID]:null;if(!f||f.owned!==true||f.ownerId!==R.player(s)||!f.completedTransformation)return null;return E.reconcileResourceProfile(f,ID);}
return Object.freeze({ID,attributes,max,definition,apply});
});
