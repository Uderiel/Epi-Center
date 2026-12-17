/* Only the player's current location selects artwork. No stock or admission changes. */
(function(root,make){
 const node=typeof module==='object'&&module.exports;
 const art=make(node?require('./pet-boutique'):root.EpiPetBoutique,node?require('./world-clock'):root.EpiWorldClock);
 if(node)module.exports=art;else root.EpiPetBoutiqueArt=art;
})(globalThis,function(shop,clock){
 'use strict';
 const WIDTH=1100,HEIGHT=733,keys=Object.freeze(['outside',...Object.keys(shop.rooms)]);
 function path(key,phase){
  if(!keys.includes(key))return null;
  return 'assets/pet-boutique/v1/'+(phase==='night'?'night':'day')+'/'+key.toLowerCase()+'.jpg';
 }
 function current(save){
  if(save.hub?.location!==shop.id)return null;
  const state=save.world?.petBoutique,key=state?.inside?state.room:'outside';
  if(!keys.includes(key))return null;
  const phase=clock.phase(save),room=key==='outside'?'Storefront':shop.rooms[key].name;
  return {art:path(key,phase),label:shop.id+' · '+room+' · '+(phase==='night'?'Nighttime':'Daytime'),width:WIDTH,height:HEIGHT};
 }
 return Object.freeze({WIDTH,HEIGHT,keys,path,current});
});
