/* Current room headers use the shared artwork/full-image presentation. */
(function(r,f){const n=typeof module==='object'&&module.exports,a=f(n?require('./form-repository'):r.EpiFormRepository,n?require('./form-repository-access'):r.EpiRepositoryAccess,n?require('./world-clock'):r.EpiWorldClock);if(n)module.exports=a;else r.EpiRepositoryArt=a;})(globalThis,function(R,A,T){
'use strict';
const WIDTH=1100,HEIGHT=733,keys=Object.freeze(['outside','A','B','C','D','E','F','G']);
function path(key,phase){return keys.includes(key)?'assets/form-repository/v1/'+(phase==='night'?'night':'day')+'/'+key.toLowerCase()+'.jpg':null;}
function current(s){
 if(s.hub?.location!==R.id)return null;
 const state=s.world?.formRepository,key=state?.inside?state.room:'outside';
 if(!keys.includes(key)||key!=='outside'&&!A.canEnter(s,key))return null;
 const phase=T.phase(s);
 return {art:path(key,phase),label:'Form Repository · '+(key==='outside'?'Storefront':R.rooms[key].name)+' · '+(phase==='night'?'Nighttime':'Daytime'),width:WIDTH,height:HEIGHT};
}
return Object.freeze({WIDTH,HEIGHT,keys,path,current});
});
