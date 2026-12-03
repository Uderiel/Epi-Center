/* Authored Anya analysis required before a cursed merchandise offering/quote. No analysis is invented here. */
(function(r,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiRepositoryCursedDisclosure=a;})(globalThis,function(){
'use strict';
const FIELDS=Object.freeze(['activation','effects','lastingChanges','restrictions','bindingEffects']);
function card({itemId,itemRevision,analysis}={}){
 if(typeof itemId!=='string'||!itemId||!Number.isSafeInteger(itemRevision)||itemRevision<1)throw Error('Use an actual cursed-item identity and revision.');
 if(!analysis||analysis.status!=='complete'||analysis.analystId!=='npc:anya-singh'||analysis.itemId!==itemId||analysis.itemRevision!==itemRevision||typeof analysis.id!=='string'||!analysis.id)throw Error('Anya’s completed analysis must match this actual item and revision before it is offered for sale.');
 for(const field of FIELDS)if(!Array.isArray(analysis[field])||analysis[field].some(x=>typeof x!=='string'||!x.trim())||['activation','effects'].includes(field)&&!analysis[field].length)throw Error('Complete the actual curse activation, effects and explicit lasting/restriction/binding disclosure fields.');
 return {analysisId:analysis.id,analystId:analysis.analystId,itemId,itemRevision,...Object.fromEntries(FIELDS.map(field=>[field,analysis[field].map(x=>x.trim())]))};
}
function describe(input){const c=card(input),labels={activation:'Activation',effects:'Effects',lastingChanges:'Lasting changes',restrictions:'Restrictions',bindingEffects:'Binding effects'};return FIELDS.map(field=>labels[field]+': '+(c[field].length?c[field].join('; '):'None recorded.')).join('\n');}
function same(a,b){return !!a&&!!b&&JSON.stringify(a)===JSON.stringify(b);}
return Object.freeze({FIELDS,card,describe,same});
});
