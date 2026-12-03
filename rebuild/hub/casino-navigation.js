/* Canonical graph adapters: district travel must use the actual exit before leaving an interior. */
(function(r,f){const n=typeof module==='object'&&module.exports,a=f(n?require('./casino-data'):r.EpiCasinoData,n?require('./casino-access'):r.EpiCasinoAccess,n?require('./casino-ledger'):r.EpiCasinoLedger,n?require('./casino-services'):r.EpiCasinoServices,n?require('./navigation'):r.EpiNavigation,n?require('./hub-world'):r.EpiHubWorld);if(n)module.exports=a;else r.EpiCasinoNavigation=a;})(globalThis,function(D,A,L,S,N,W){
'use strict';
const rooms=Object.fromEntries(Object.entries(D.zones).map(([id,z])=>[id,{name:z.name,description:z.description,routes:z.exits}]));
const rules=s=>L.operating(s)?.rules||D.proposal;
N.registerBusiness('silver-shackle',{id:D.ID,entry:'F1-south-door',rooms,inside:A.inside,state:s=>({room:A.room(s)}),canEnter:(s,id)=>A.access(s,id,rules(s)).allowed,move:(s,id)=>A.move(s,id,rules(s)),leave:A.leave});
N.registerBusiness('gilded-key-casino-suite',{id:D.HOTEL,entry:'suite',rooms:{suite:{name:'Complimentary private suite',routes:[]}},inside:S.suiteInside,state:()=>({room:'suite'}),canEnter:s=>S.suiteEntitled(s),move:()=>{throw Error('The suite is one physical room.');},leave:s=>S.suite(s,'leave')});
W.registerTravelGuard('casino-interiors',s=>{if(A.inside(s))throw Error('Leave through a casino entrance before district travel.');if(S.suiteInside(s))throw Error('Leave your Gilded Key suite before district travel.');});
return Object.freeze({rooms});
});
