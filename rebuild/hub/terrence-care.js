/* Approved finite personal care. No apartment,facilities,care action or player access is created. */
(function(root,factory){const api=factory((p,k)=>typeof module==='object'&&module.exports?require(p):root[k]);if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiTerrenceCare=api;})(globalThis,function(get){
'use strict';
const OWNER='terrence',SCENT='Sandalwood and sage',definitions={},copy=x=>JSON.parse(JSON.stringify(x));
const mouthHabit=Object.freeze({carry:'Always keeps one of his own mouth cloths with him as part of his usual kit',wiping:'Fastidious mouth-wiper;normally keeps his mouth free of hanging drool strands',beforeKiss:'Wipes his mouth clean before he is willing to engage in kissing',explanation:'When asked about his drooling or mouth-wiping,briefly says “It’s just the way my jowls are” with a mildly whiny note of annoyance;not repeated or excessive complaining and not a replacement for his usual voice'});
function add(id,name,kind,capacity){const key='terrence-care-'+id;definitions[key]=Object.freeze({id:key,name,owner:OWNER,kind,...(capacity?{capacity}:{})});}
add('body-wash','Mild sandalwood-and-sage body wash','product',20);
add('shampoo','Sandalwood-and-sage short-coat shampoo','product',20);
add('toothpaste','Toothpaste','product',30);
add('toothbrush','Adult toothbrush','tool');add('coat-brush','Soft coat brush','tool');
for(let n=1;n<=3;n++)add('towel-'+n,'Personal towel '+n,'linen');
for(let n=1;n<=4;n++)add('facecloth-'+n,'Washable facecloth '+n,'linen');
for(let n=1;n<=3;n++)add('mouth-cloth-'+n,'Small mouth cloth '+n,'linen');
Object.freeze(definitions);
function peek(s){return s.world?.terrenceCare||null;}
function state(s){
 s.world||={};
 if(!Object.hasOwn(s.world,'terrenceCare'))s.world.terrenceCare={schema:1,items:Object.fromEntries(Object.entries(definitions).map(([id,d])=>[id,{...copy(d),holder:id==='terrence-care-mouth-cloth-1'?OWNER:null,location:id==='terrence-care-mouth-cloth-1'?'inventory':'personal-storage',condition:'clean',...(d.capacity?{remaining:d.capacity}:{})}]))};
 return s.world.terrenceCare;
}
function carriedMouthCloth(s,id){return Object.values(peek(s)?.items||{}).find(x=>(!id||x.id===id)&&x.id.startsWith('terrence-care-mouth-cloth-')&&Object.hasOwn(definitions,x.id)&&x.owner===OWNER&&x.holder===OWNER&&x.location==='inventory'&&['clean','used'].includes(x.condition))||null;}
function wipeMouth(s,{resolved,eventId,requestId=null,clothId,actorId='npc:terrence'}={}){
 if(resolved!==true||actorId!=='npc:terrence'||typeof eventId!=='string'||!eventId||['__proto__','constructor','prototype'].includes(eventId)||requestId!==null&&(typeof requestId!=='string'||!requestId))throw Error('Use an actual controller-resolved Terrence mouth-wiping action.');
 const h=peek(s),old=h?.mouthWipes?.[eventId];if(old){if(old.requestId!==requestId||clothId&&old.clothId!==clothId)throw Error('That mouth-wipe receipt belongs to another action.');return {...old,duplicate:true};}
 const Scene=get('./scene-presence','EpiScene'),a=Scene.defs.terrence&&Scene.actor(s,OWNER),playerId=String(s.playerId||s.player?.id||s.world?.relationships?.localPlayerId||''),p=s.world?.kissing?.[playerId]?.pending,at=s.worldClock?.minutes,npcSpace=a&&Scene.space(s,OWNER);
 if(!a||!npcSpace||!Number.isSafeInteger(at)||a.sleeping||a.travel||a.commute||a.busy||a.capabilities?.manipulation===false||(a.resources?.health??1)<=0||s.encounter?.active)throw Error('Terrence must actually be present,free and able to wipe.');
 if(requestId!==null&&(!p||p.npcId!=='npc:terrence'||p.id!==requestId||!['awaiting-npc-decision','awaiting-confirmation'].includes(p.status)||at<p.at||!Scene.sameRoom(npcSpace,Scene.player(s))))throw Error('Terrence must actually be present,free and able to wipe for the current request.');
 const cloth=carriedMouthCloth(s,clothId);if(!cloth)throw Error('Terrence needs his actual usable carried mouth cloth.');
 cloth.condition='used';const receipt={eventId,requestId,clothId:cloth.id,actorId,at,requestBody:requestId!==null?p.body:null,npcSpace,playerSpace:requestId!==null?Scene.player(s):null};h.mouthWipes||={};h.mouthWipes[eventId]=receipt;h.lastMouthWipe=receipt;return {...receipt};
}
function hPendingReady(s,p){return p?.npcId==='npc:terrence'&&kissPreparation(s,p).ready?p.id:null;}
function kissPreparation(s,p){const h=peek(s),w=h?.lastMouthWipe,Scene=get('./scene-presence','EpiScene');return w&&w.requestId===p.id&&w.requestBody===p.body&&h.mouthWipes?.[w.eventId]&&w.npcSpace===Scene.space(s,OWNER)&&w.playerSpace===Scene.player(s)?{ready:true}:{ready:false,reason:'Terrence needs to wipe his mouth with his carried cloth before considering a kiss. No contact occurs.'};}
function context(s,{compact=false,message=''}={}){const items=Object.values(peek(s)?.items||{});if(compact){const owned=items.filter(x=>x.owner===OWNER),linens={};for(const type of ['towel','facecloth','mouth-cloth']){const group=owned.filter(x=>x.kind==='linen'&&x.id.startsWith('terrence-care-'+type+'-'));linens[type]={owned:group.length,clean:group.filter(x=>x.condition==='clean').length,carried:group.filter(x=>x.holder===OWNER&&x.location==='inventory').length};}const who=String(s.playerId||s.player?.id||s.world?.relationships?.localPlayerId||''),pending=s.world?.kissing?.[who]?.pending,mouth=/kiss|wip|mouth|jowl|drool/i.test(message)?{usableCarriedClothId:carriedMouthCloth(s)?.id||null,preparedRequestId:hPendingReady(s,pending),lastActualWipe:peek(s)?.lastMouthWipe?{requestId:peek(s).lastMouthWipe.requestId,at:peek(s).lastMouthWipe.at}:null}:null;return {usualGroomingScent:SCENT,...(mouth?{mouthCare:mouth}:{}),products:owned.filter(x=>x.kind==='product').map(x=>({id:x.id,name:x.name,remaining:x.remaining})),tools:owned.filter(x=>x.kind==='tool').map(x=>x.name),linens,rules:'Actual finite saved stock only;usual scent is not a completed wash. No refill,cleaning,player permission or physical care action follows from this context.'};}return {usualGroomingScent:SCENT,
 products:items.filter(x=>x.kind==='product'&&x.owner===OWNER).map(x=>({id:x.id,name:x.name,remaining:x.remaining,holder:x.holder,location:x.location})),
 tools:items.filter(x=>x.kind==='tool'&&x.owner===OWNER).map(x=>({id:x.id,name:x.name,holder:x.holder,location:x.location})),
 linens:items.filter(x=>x.kind==='linen'&&x.owner===OWNER).map(x=>({id:x.id,name:x.name,condition:x.condition,holder:x.holder,location:x.location})),
 rules:'Actual saved ownership,remaining product and linen condition only. Usual scent is not evidence of a completed wash or application. Missing/depleted/dirty items are not replaced or cleaned by reads or reloads. Storage names do not create a room or container. Actual care/laundry actions require the unfinished physical actor,facilities and shared routine integration;no player permission or completed care is supplied.'};}
let installed=false;
function install(){if(installed)return;get('./player-clothing','EpiPlayerClothing').registerCustodySource('terrence-care',{items:s=>Object.fromEntries(Object.entries(peek(s)?.items||{}).filter(([,x])=>x.kind==='linen')),authorized:()=>false,privatePlace:()=>false});get('./kissing','EpiKissing').registerPreparation('npc:terrence',kissPreparation);installed=true;}
return Object.freeze({OWNER,SCENT,mouthHabit,definitions,peek,state,context,carriedMouthCloth,wipeMouth,kissPreparation,install});
});
