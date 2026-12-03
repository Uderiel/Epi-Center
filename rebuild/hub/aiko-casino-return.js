/* Actual physical route for the approved recall. No stock,staff,admission,debt or uniforms are fabricated. */
(function(r,f){const a=f((p,k)=>typeof module==='object'&&module.exports?require(p):r[k]);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiAikoCasinoReturn=a;})(globalThis,function(get){
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x)),CASINO='Silver Shackle Casino';let intake=null;
const N=()=>get('./navigation','EpiNavigation'),W=()=>get('./hub-world','EpiHubWorld');
N().registerBusiness('repository',get('./form-repository','EpiFormRepository'));
function registerIntakeSource(adapter){if(intake||typeof adapter?.ready!=='function'||typeof adapter?.prepareClothing!=='function')throw Error('Register one real intake readiness and clothing-preservation source.');intake=adapter;return ()=>{if(intake===adapter)intake=null;};}
function position(s){return N().current(s);}
function atCasino(s){return W().normalize(s.hub?.location)===CASINO;}
function plan(s){const d=copy(s),nav=N(),world=W(),from=position(d);if(atCasino(d))return {steps:[{id:'aiko-onsite-approach',kind:'casino-approach',from,to:from,minutes:1,cost:1}]};const graph=nav.graph(d,'world'),pace=get('./travel-modes','EpiTravelModes').current(d);/* The device knows its own return path; planning never marks unvisited streets as explored. */for(const [a,b]of world.edges)for(const [x,y]of [[a,b],[b,a]]){const key=nav.key('world',x),to=nav.key('world',y);if(!graph.has(key))graph.set(key,[]);if(!graph.get(key).some(e=>e.to===to&&e.kind==='world'))graph.get(key).push({from:key,to,kind:'world',cost:pace.minutes,id:y});}const route=nav.shortest(graph,from,nav.key('world',CASINO));if(!route?.steps.length)throw Error('No physical path to the Silver Shackle is currently available.');return {steps:route.steps.map((e,i)=>({...copy(e),nativeId:e.id,id:'aiko-return-edge-'+i,minutes:e.cost}))};}
function ready(s){return !!intake&&intake.ready(s)===true;}
function move(s,e){if(e.kind==='casino-approach'){if(!atCasino(s)||position(s)!==e.from||e.to!==e.from||e.minutes!==1)throw Error('The on-site casino approach is no longer valid.');return {ok:true,minutes:1,text:'You complete the on-site approach,fully transformed and ready to report to casino intake.'};}const r=N().executeStep(s,{...e,id:e.nativeId});if(r.travelEvent){r.travelEvent.startedAt-=e.minutes-1;r.travelEvent.endedAt=s.worldClock.minutes+1;}return r;}
function needsReplan(s,q){const e=q.steps[q.index];return position(s)!==q.expected||e?.kind==='world'&&get('./travel-modes','EpiTravelModes').current(s).minutes!==e.minutes;}
function prepareClothing(s,facts){if(!ready(s))throw Error('The actual casino intake/clothing source is unavailable.');return intake.prepareClothing(s,facts);}
const source=Object.freeze({ready,plan,position,atCasino,move,prepareClothing,needsReplan});
function install(){return get('./aiko-first-wear','EpiAikoFirstWear').registerReturnSource(source);}
return Object.freeze({CASINO,registerIntakeSource,plan,position,atCasino,ready,move,prepareClothing,install});
});
