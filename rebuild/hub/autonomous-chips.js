/* One purchased chip, one owned form, one physical actor. No finite vendor stock. */
(function(root,factory){const api=factory((p,k)=>typeof module==='object'&&module.exports?require(p):root[k]);if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiAutonomousChips=api;})(globalThis,function(get){
'use strict';
const PRODUCT='autonomous-routines-chip',LISTING='autonomous-routines-chip',LIMIT=3,PRICE=10000;
const copy=x=>JSON.parse(JSON.stringify(x)),profiles=new Map();let registered=false;
const definition=Object.freeze({id:PRODUCT,name:'Autonomous-routines chip',description:'Allows a form to function without a host. Equip this chip from Items and select an owned form in your inventory. Three chips total per player, including installed and unused chips. A form with a chip installed cannot be worn or given to another player.'});
const who=s=>get('./relationships','EpiRelationships').player(s);
function information(raw){const text=get('./roleplay-input','EpiRoleplayInput').parse(raw).expressed;if(!/\b(?:autonomous(?:[- ]routines?)?|chips?)\b/i.test(text))return null;return 'Autonomous-routines chips cost 10000 gold each. Three chips total per player, counting installed and unused chips together; installing one never renews that quota. A form with an installed chip cannot be worn or transferred to another player. Only its owning player can remove the chip, while physically co-located with that form; staff cannot remove it for you. The unused chip is purchased separately through Reception and installed through Items.';}
function quota(s){return Object.values(s.world?.repositoryCustody?.records||{}).filter(r=>r.productId===PRODUCT&&r.titleOwnerId===who(s)).length;}
function remaining(s){return Math.max(0,LIMIT-quota(s));}
function chips(s){return Object.entries(s.inventory||{}).filter(([id,n])=>n===1&&s.itemDefinitions?.[id]?.productId===PRODUCT&&s.itemDefinitions[id].boundOwnerId===who(s)).map(([id])=>({id,...s.itemDefinitions[id]}));}
function form(s,id){return id==='erin'?s.erinRestoration:s.forms?.[id];}
function registerProfile(id,adapter){if(profiles.has(id)||typeof adapter?.activate!=='function')throw Error('Register one actual autonomous routine per form.');profiles.set(id,adapter);return ()=>profiles.delete(id);}
function position(s){const N=get('./navigation','EpiNavigation');return N.current(s);}
function actionsAllowed(s){if(s.encounter?.active)throw Error('Finish the encounter before changing form equipment.');if(!get('../combat/kibbles-form','EpiKibblesForm').capabilities(s).manipulation)throw Error('Your current body cannot handle the chip.');if(get('./sleeping-contact','EpiSleepingContact').sleeping(s,who(s)))throw Error('Wake before handling form equipment.');}
function targets(s){return get('./form-storage','EpiFormStorage').list(s).filter(r=>r.location==='inventory'&&!r.equipped&&!r.record.autonomousRoutinesChip&&!get('./form-storage','EpiFormStorage').autonomousChipEquipReason(s,r.id)).map(r=>({...r,available:profiles.has(r.id),attachmentLabel:profiles.get(r.id)?.attachmentLabel||null}));}
function install(s,chipId,formId){
 const draft=copy(s);actionsAllowed(draft);const chip=chips(draft).find(c=>c.id===chipId),row=targets(draft).find(r=>r.id===formId);
 if(!chip)throw Error('Select an unused autonomous-routines chip in your own inventory.');
 if(!row)throw Error('Select your own unworn form in carried inventory.');
 const adapter=profiles.get(formId);if(!adapter)throw Error('This form has no available autonomous routine.');
 const existing=Object.values(draft.forms||{}).concat(draft.erinRestoration||[]).some(f=>f?.autonomousRoutinesChip?.instanceId===chipId);if(existing)throw Error('That chip is already installed.');
 if(row.record.ownerId&&row.record.ownerId!==who(draft))throw Error('Only your own form can receive this chip.');
 const f=form(draft,formId),at=get('./world-clock','EpiWorldClock').ensure(draft).minutes;
 f.ownerId||=who(draft);f.owned=true;const attachment=adapter.attachment?.(draft,f);f.autonomousRoutinesChip={instanceId:chipId,ownerId:who(draft),installedAt:at,...(attachment?{attachment}:{} )};
 adapter.activate(draft,f,{at,location:position(draft),ownerId:who(draft)});
 delete draft.inventory[chipId];Object.assign(s,draft);
 const name=adapter.formName||row.name;return {minutes:0,text:adapter.installationText||'You fit the autonomous-routines chip inside '+name+', near the base of the neck at the back of the skull. '+name+' takes on a complete, living shape and begins acting independently.',formId,chipId};
}
function remove(s,formId){
 const draft=copy(s);
 actionsAllowed(draft);const f=form(draft,formId),link=f?.autonomousRoutinesChip;
 if(!link||link.ownerId!==who(draft))throw Error('Only the player who owns this installed chip can remove it.');
 if(get('./form-storage','EpiFormStorage').equipped(draft,formId))throw Error('The chip cannot be reached from inside a worn form.');
 const carried=formId==='erin'?f.heels?.location==='inventory':f.storage==='inventory';
 if(!carried&&f.autonomy?.location!==position(draft))throw Error('You must be physically together with the form to remove its chip.');
 if(draft.inventory?.[link.instanceId])throw Error('This chip is already in inventory.');
 const adapter=profiles.get(formId);adapter?.checkRemove?.(draft,f);adapter?.deactivate?.(draft,f);draft.inventory||={};draft.inventory[link.instanceId]=1;delete f.autonomousRoutinesChip;delete f.autonomy;
 if(formId==='erin'){f.heels.location='inventory';draft.inventory[get('./erin-restoration','EpiErin').ITEM]=1;}else f.storage='inventory';
 Object.assign(s,draft);return {minutes:0,text:adapter?.removalText||'You remove the same chip from inside '+(f.name||formId)+' and return it to your inventory. The form is available for ordinary use.',chipId:link.instanceId};
}
function kibbles(s){const f=s.forms?.kibbles;return f?.autonomousRoutinesChip?.ownerId===who(s)&&f.autonomy?f:null;}
function companion(s){const f=kibbles(s);return f&&f.autonomy.mode==='following'&&f.autonomy.location===position(s)&&f.resources?.health>0&&f.resources?.resolve>0&&f.resources?.arousal<f.max?.arousal?f:null;}
function command(s,action){if(s.encounter?.active&&s.encounter.engine?.units.find(u=>u.id==='player')?.outcome)throw Error('You cannot issue commands while unable to act;Kibbles continues independently.');const f=kibbles(s);if(!f||f.autonomy.location!==position(s)||f.autonomy.mode==='deflated')throw Error('Kibbles must be present and active to receive a command.');if(!['follow','wait','attack','defend','automatic'].includes(action))throw Error('Use a listed canine command.');
 if(['follow','wait'].includes(action)){if(s.encounter?.active)throw Error('Finish the encounter before changing the following arrangement.');f.autonomy.mode=action==='follow'?'following':'waiting';}else f.autonomy.combatCommand=action;
 if(s.encounter?.active){const ally=s.encounter.engine?.units.find(u=>u.id==='ally:kibbles');if(ally)ally.companionCommand=action;}
 return {minutes:0,text:'You tell '+f.name+' to '+(action==='automatic'?'act independently':action)+'.'};
}
function followStep(s,from,to){const f=kibbles(s);if(!f||f.autonomy.mode!=='following'||f.autonomy.location!==from||s.encounter?.active)return false;f.autonomy.location=to;return true;}
function combatant(s){const f=companion(s);if(!f)return null;const c=copy(f);return {...c,id:'ally:kibbles',kind:'companion',team:'player',formId:'kibbles',chipInstanceId:f.autonomousRoutinesChip.instanceId,companionCommand:f.autonomy.combatCommand||'automatic'};}
function syncCombat(s,enc){const f=kibbles(s),a=enc?.engine?.units.find(u=>u.id==='ally:kibbles');if(!f||!a||a.chipInstanceId!==f.autonomousRoutinesChip.instanceId)return false;
 f.resources=copy(a.resources);
 if(a.resources.health<=0){f.storage='inventory';f.autonomy.mode='deflated';f.autonomy.location=position(s);if(!a.deflationReported){enc.events||=[];enc.events.push({kind:'action',text:f.name+' reaches zero health, deflates, and returns to your inventory.'});a.deflationReported=true;}}
 return true;
}
function installProduct(){if(registered)return;const R=get('./repository-retail','EpiRepositoryRetail');R.registerProduct(PRODUCT,{category:'goods',aliases:['autonomy chip','autonomous routines chip'],validate:(s,i)=>i.id===PRODUCT,baseGold:()=>PRICE,
 offering:s=>remaining(s)?{id:LISTING,item:copy(definition),category:'goods',source:'shop',status:'available',quantity:remaining(s),revision:quota(s),baseGold:PRICE,supplyPolicy:'player-quota'}:null,
 canPurchase:s=>remaining(s)>0,
 custodyTerms:()=> 'Three chips total per player; installed and unused chips count together. Installation does not renew your purchase quota. Forms with a chip installed cannot be transferred to another player. Purchase puts an unused chip in inventory.',
 delivery:(item,{ownerId,receiptId})=>{const id=PRODUCT+'-'+receiptId;return {itemId:id,definition:{id,name:definition.name,kind:'autonomy-chip',productId:PRODUCT,boundOwnerId:ownerId},titleOwnerId:ownerId};}});registered=true;}
registerProfile('kibbles',{activate(s,f,{location,ownerId}){if(f.resources?.health<=0)throw Error('Kibbles needs to recover Health before acting independently.');f.storage='autonomous';f.completedTransformation=false;f.autonomy={mode:'following',location,ownerId,combatCommand:'automatic'};},deactivate(s,f){f.storage='inventory';}});
return Object.freeze({PRODUCT,LISTING,LIMIT,PRICE,definition,information,quota,remaining,chips,form,registerProfile,targets,install,remove,kibbles,companion,command,followStep,combatant,syncCombat,installProduct});
});
