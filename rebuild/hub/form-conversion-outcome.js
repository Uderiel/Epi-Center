/* Approved conversion outcome planning. Read-only; the paid service must commit its result atomically. */
(function(r,f){const api=f(typeof module==='object'&&module.exports?require:null,r);if(typeof module==='object'&&module.exports)module.exports=api;else r.EpiFormConversionOutcome=api;})(globalThis,function(req,r){
'use strict';const get=(p,k)=>req?req(p):r[k],MODES=Object.freeze(['biological','cybernetic']),KG_PER_LB=.45359237;
function measurement(value){if(!value||!Number.isFinite(value.value)||value.value<=0||!['lb','kg'].includes(value.unit))throw Error('Use a recorded positive form weight in lb or kg.');return {value:value.value,unit:value.unit};}
function parseWeight(raw){if(typeof raw!=='string')throw Error('The actual form weight needs a recorded value and unit.');const m=raw.trim().match(/^(\d+(?:\.\d+)?)\s*(lb|lbs|pounds?|kg|kilograms?)\.?$/i);if(!m)throw Error('The actual form weight needs an unambiguous recorded value and unit.');return measurement({value:Number(m[1]),unit:/^(kg|kilogram)/i.test(m[2])?'kg':'lb'});}
function inUnit(m,unit){m=measurement(m);return m.unit===unit?m.value:unit==='lb'?m.value/KG_PER_LB:m.value*KG_PER_LB;}
function weightPlan({from,to,current,biologicalWeight=null}={}){
 if(!MODES.includes(from)||!MODES.includes(to)||from===to)throw Error('Choose the opposite biological/cybernetic construction; converting to the current type does not add weight.');
 const multiplier=get('./repository-pricing','EpiRepositoryPricing').CONVERSION_RESULT.cyberneticWeightMultiplier,ratio=multiplier*100;
 const c=measurement(current),base=from==='biological'?c:biologicalWeight?measurement(biologicalWeight):{value:c.value*100/ratio,unit:c.unit};
 const baseInCurrentUnit=inUnit(base,c.unit),predictedCyber=baseInCurrentUnit*ratio/100;
 if(from==='cybernetic'&&biologicalWeight&&Math.abs(predictedCyber-c.value)>Math.max(1,c.value)*1e-10)throw Error('The current weight and saved biological baseline disagree; review the actual form before conversion.');
 const value=to==='cybernetic'?predictedCyber:baseInCurrentUnit;if(!Number.isFinite(value)||value<=0)throw Error('The resulting weight is outside the supported measurement range.');
 return {from,to,current:c,biologicalWeight:base,result:{value,unit:c.unit},multiplier,baselineRetained:true};
}
function owned(s,id){const f=id==='erin'?s.erinRestoration:s.forms&&Object.hasOwn(s.forms,id)?s.forms[id]:null;if(!f||f.owned===false||f.ownerId&&f.ownerId!==get('./relationships','EpiRelationships').player(s))throw Error('Choose a form owned by this player.');return f;}
function requireMastery(s,id){const f=owned(s,id);if(f.mastered!==true)throw Error('Full mastery is required before this form can be converted.');return f;}
function preview(s,id,to,options={}){
 const f=requireMastery(s,id),procedure=get('./biomechanical-conversion','EpiBiomechanicalConversion').plan(f,to,options),saved=f.conversionState;if(saved&&saved.schema!==1)throw Error('The saved conversion record needs review.');
 const from=saved?.mode||f.constructionType||(id==='kibbles'?'biological':null);if(!MODES.includes(from))throw Error('The actual form construction needs assessment before quoting a conversion outcome.');
 const raw=f.appearance?.weight??f.body?.weight??f.livingProfile?.body?.weight,current=parseWeight(raw),weight=weightPlan({from,to,current,biologicalWeight:saved?.biologicalWeight});
 const progression=get('./form-tiers','EpiFormTiers').conversionResetEstimate(s,id);if(!progression.refundReady)throw Error(progression.reason);
 return {formId:id,ownerId:get('./relationships','EpiRelationships').player(s),rarity:f.rarity,from,to,weight,progression,procedure,preserve:['identity','ownership','rarity','species','body shape','non-weight measurements','base attributes','resource capacities','basic mastery'],nativeMechaCommunication:to==='cybernetic',estimateOnly:true,bookable:false,completionRequired:true};
}
function projectAppearance(f,appearance){const out=JSON.parse(JSON.stringify(appearance)),c=f?.conversionState;if(c?.schema!==1||!MODES.includes(c.mode))return out;const w=measurement(c.currentWeight);out.weight=Number(w.value.toPrecision(15))+' '+w.unit;out.constructionType=c.mode;out.nativeMechaCommunication=c.mode==='cybernetic';const marker='Cybernetic internal construction; external appearance retained. ';if(typeof out.skin==='string'){out.skin=out.skin.replace(marker,'');if(c.mode==='cybernetic')out.skin=marker+out.skin;}return get('./biomechanical-conversion','EpiBiomechanicalConversion').appearance(f,out);}
function body(s,appearance){const id=s.activeForm||s.form?.id,f=get('./biomechanical-conversion','EpiBiomechanicalConversion').ensure(s,id);return f?.completedTransformation?projectAppearance(f,appearance):appearance;}
return Object.freeze({MODES,parseWeight,weightPlan,requireMastery,preview,projectAppearance,body});
});
