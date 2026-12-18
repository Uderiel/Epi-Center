/* VR litter is a temporary room effect. The source controller still owns the item. */
(function(root,factory){
 const node=typeof module==='object'&&module.exports;
 const api=factory((path,key)=>node?require(path):root[key]);
 if(node)module.exports=api;else root.EpiDigitalDisposal=api;
})(globalThis,function(get){
'use strict';
const lifetime=5;
const clock=s=>get('./world-clock','EpiWorldClock').ensure(s).minutes;
const who=s=>get('./relationships','EpiRelationships').player(s);
const place=s=>get('./scene-presence','EpiScene').player(s);
function expire(s,at=clock(s)){
 const active=s.world?.digitalFragments;
 if(!active)return;
 const live=active.filter(f=>f.until>at);
 if(live.length===0)delete s.world.digitalFragments;
 else if(live.length!==active.length)s.world.digitalFragments=live;
}
function release(s){
 const at=clock(s),space=place(s);
 expire(s,at);
 s.world??={};
 const active=s.world.digitalFragments??=[];
 // Identical, simultaneous drops share a visual effect, never a pickup.
 if(!active.some(f=>f.space===space&&f.at===at))active.push({space,at,until:at+lifetime});
 return 'Digital fragments scatter, fading into smaller particles over five game minutes.';
}
function nearby(s){
 if(!s.world?.digitalFragments?.length)return 0;
 const here=place(s),at=clock(s);
 let remaining=0;
 for(const f of s.world.digitalFragments)if(f.space===here&&f.at<=at)remaining=Math.max(remaining,f.until-at);
 return remaining;
}
function canDrop(s,id){
 const def=s.itemDefinitions?.[id],count=s.inventory?.[id];
 // Older saves marked Pocket Relief pouches as waste before there was a Dispose action.
 return !!def&&Object.hasOwn(s.itemDefinitions,id)&&Number.isSafeInteger(count)&&count>0&&
  (def.owner??def.ownerId)===who(s)&&!s.world?.servedItems?.records?.[id]&&
  (def.disposable===true||id==='sealed-relief-pouch'&&def.kind==='waste')&&
  !Object.values(s.equipment||{}).includes(id);
}
function carried(s){
 return Object.keys(s.inventory||{}).filter(id=>canDrop(s,id)).map(id=>({id,name:s.itemDefinitions[id].name,quantity:s.inventory[id]}));
}
function dispose(s,id){
 const F=get('../combat/kibbles-form','EpiKibblesForm');
 if(s.encounter?.active||s.hub?.travel||!F.capabilities(s).manipulation||!canDrop(s,id))throw Error('Choose one carried disposable item while free to act.');
 get('./clinical-sedation','EpiClinicalSedation').assertAwake(s);
 const text='You drop the '+s.itemDefinitions[id].name+'. '+release(s);
 if(!--s.inventory[id])delete s.inventory[id];
 return {minutes:0,text};
}
return Object.freeze({lifetime,release,nearby,expire,carried,dispose});
});
