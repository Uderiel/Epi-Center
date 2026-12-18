/* Scene images follow the player's position. Staff rooms are reserved for authored scenes. */
(function(root,make){
 const node=typeof module==='object'&&module.exports;
 const art=make(node?require('./daily-needs'):root.EpiDailyNeeds,node?require('./world-clock'):root.EpiWorldClock);
 if(node)module.exports=art;else root.EpiDailyNeedsArt=art;
})(globalThis,function(shop,clock){
 'use strict';
 const keys=Object.freeze(['outside',...Object.keys(shop.layout)]);
 function frame(key,phase){
  if(!keys.includes(key)||!['day','night'].includes(phase))return null;
  const name=key==='outside'?'Storefront':shop.layout[key].name;
  return {art:'assets/daily-needs/v1/'+phase+'/'+key.toLowerCase()+'.jpg',
   label:shop.id+' · '+name+' · '+(phase==='night'?'Nighttime':'Daytime'),width:1100,height:733};
 }
 function current(s,register=false){
  if(s.hub?.location!==shop.id||shop.locked(s))return null;
  const room=shop.inside(s)?s.world.dailyNeeds.room:'outside';
  if(register&&room!=='A')return null;
  if(room!=='outside'&&room!=='A'&&!(room==='C'&&shop.roomC(s)))return null;
  return frame(register?'B':room,clock.phase(s));
 }
 return Object.freeze({keys,frame,current});
});
