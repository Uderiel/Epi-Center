/* Only resolved bodily-fluid contact events enter this controller. Prose and inventory products never create exposure. */
(function(r,f){const n=typeof module==='object'&&module.exports,a=f(n?require('./relationships'):r.EpiRelationships,n?require('./world-clock'):r.EpiWorldClock,n?require('./bimbo-virus-timeline'):r.EpiBimboVirusTimeline,n?require('../combat/engine'):r.EpiCombat);if(n)module.exports=a;else r.EpiBimboVirusExposure=a;})(globalThis,function(R,T,V,E){
const LIFE=120,WINDOW=120,thresholds=Object.freeze({skin:60,'broken-skin':30,mucous:20,ingestion:10});
function world(s){s.world||={};return s.world.bimboVirus||={};}
function state(s){const q=world(s);q.exposures||={};return q.exposures[R.player(s)]||={contacts:{},events:{},checks:[],ingested:[],attempts:0,qualified:false,lastExposureAt:null};}
function infection(s){return s.world?.bimboVirus?.infections?.[R.player(s)]||null;}
function fluid(s,event){if(!event?.resolved||!event.id||!event.sourceId||!Number.isFinite(event.createdAt)||event.bodilyFluid!==true)throw Error('Record an actual resolved bodily-fluid source event.');const q=world(s);q.fluids||={};if(Object.hasOwn(q.fluids,event.id))return q.fluids[event.id];const row={id:event.id,sourceId:event.sourceId,createdAt:event.createdAt,processed:!!event.processed,infectious:event.infectious===true,bodilyFluid:true,fluidType:typeof event.fluidType==='string'?event.fluidType:null,...(event.fluidType==='saliva'&&event.infectious===true?{colour:'Pink'}:{})};q.fluids[event.id]=row;return row;}
function place(s){const S=typeof module==='object'&&module.exports?require('./scene-presence'):globalThis.EpiScene;return s.world?.burkesSweets?.inside?"Burke's Sweets:"+s.world.burkesSweets.room:S.player(s);}
function viable(row,at){return !!row?.bodilyFluid&&row.infectious&&!row.processed&&at>=row.createdAt&&at<row.createdAt+LIFE;}
function resetIfQuiet(q,at){if(q.lastExposureAt!==null&&at-q.lastExposureAt>=WINDOW){q.attempts=0;q.qualified=false;q.pointQualifications={};}}
function pointKey(c,row){return JSON.stringify([row?.sourceId||c.sourceId||'unknown',c.route,c.site||'unspecified',c.kissing?'kissing':'contact']);}
function qualifications(s,q){if(q.pointQualifications)return q.pointQualifications;const map=q.pointQualifications={};if(q.qualified)for(const check of q.checks){if(!check.success)continue;const c=q.contacts[check.contactId];if(c)map[c.pointKey||pointKey(c,world(s).fluids?.[c.fluidId])]=true;}return map;}
function base(s){const f=s.forms?.[s.activeForm];if(f?.completedTransformation)return f.attributes||s.attributes||{};
 // The restoration adapter initializes unrelated quest and relationship records.
 // Only a completed restoration can replace these attributes.
 if(Number(s.erinRestoration?.stage)<23||!s.erinRestoration)return s.attributes||{};
 const Erin=typeof module==='object'&&module.exports?require('./erin-restoration'):globalThis.EpiErin;return Erin?.attributes(JSON.parse(JSON.stringify(s)),s.attributes||{})||s.attributes||{};}
function endurance(s){const u=s.encounter?.active?s.encounter.engine?.units?.find(x=>x.id==='player'):null;if(u)return Number(u.attributes?.Endurance)||0;const G=typeof module==='object'&&module.exports?require('./equipment-regions'):globalThis.EpiEquipmentRegions;return Number(G?.attributes(s,E.baseAttributes(base(s))).Endurance??base(s).Endurance)||0;}
// Hidden game checks. A d20 step changes the chance of failure by five percentage
// points before natural 1 and 20 limit the result. Regular animals bypass the roll.
const get=(file,key)=>typeof module==='object'&&module.exports?require(file):globalThis[key];
const modifiers=Object.freeze({standard:0,fur:-3,slime:10,firmGel:8});
const cast=Object.freeze({
 alia:()=>get('./alia-capabilities','EpiAliaCapabilities'),
 sal:()=>get('./sal-combat','EpiSalCombat'),
 terrence:()=>get('./terrence-combat','EpiTerrenceCombat'),
 trixie:()=>get('./trixie-capabilities','EpiTrixieCapabilities')
});
function animalImmune(s,who='player'){
 return get('./bimbo-virus-identity','EpiBimboVirusIdentity').animalImmune(s,who);
}
function susceptibility(s,who='player',{priorChecks=0,firmGel=false}={}){
 if(!Number.isSafeInteger(priorChecks)||priorChecks<0)throw Error('Use the number of prior resistance checks.');
 if(animalImmune(s,who))return {profile:'immune',chancePercent:0};
 const id=who.replace(/^npc:/,''),player=who==='player';
 const authored=!player&&Object.hasOwn(cast,id)?cast[id]().attributes:null;
 const unit=s.encounter?.active&&s.encounter.engine?.units?.find(u=>u.id===who||u.id===id);
 const score=player?endurance(s):unit?.attributes?.Endurance??s.world?.[id]?.attributes?.Endurance??authored?.Endurance;
 if(!Number.isFinite(score))throw Error('Resistance needs the target’s current Endurance.');
 const guard=player?s.world?.dailyNeeds?.guard&&get('./daily-needs','EpiDailyNeeds').inGuardBody(
  s.playerId||s.player?.id?s:JSON.parse(JSON.stringify(s))):id==='alia';
 const profile=guard?(firmGel?'firmGel':'slime'):authored?'fur':'standard';
 const baseDC=12+2*priorChecks,dc=baseDC+modifiers[profile];
 const failures=Math.max(1,Math.min(19,Math.ceil(dc-score)-1));
 return {profile,endurance:score,baseDC,dc,chancePercent:failures*5};
}
// Only the existing event controller owns progression and the attempt counter.
// Computing odds and inspecting profiles never draws a die or creates an infection.
function rollResistance(s,who,options,rng=Math.random){
 const odds=susceptibility(s,who,options);
 if(odds.profile==='immune')return {...odds,success:true};
 const {natural}=E.d20(rng),total=natural+odds.endurance;
 return {...odds,natural,total,success:natural===20||(natural!==1&&total>=odds.dc)};
}
function check(s,q,at,realAt,rng,contact){if(animalImmune(s))return null;if(infection(s)){if(infection(s).cured)q.blocked='awaiting-reinfection-rule';return null;}resetIfQuiet(q,at);const roll=rollResistance(s,'player',{priorChecks:q.attempts,firmGel:contact?.firmGel===true},rng);
 q.attempts++;
 q.qualified=true;if(contact)qualifications(s,q)[contact.pointKey||pointKey(contact,world(s).fluids?.[contact.fluidId])]=true;q.checks.push({at,...roll,...(contact?{contactId:contact.id,fluidId:contact.fluidId,route:contact.route,pointKey:contact.pointKey||pointKey(contact,world(s).fluids?.[contact.fluidId])}:{})});if(roll.success)return null;const qWorld=world(s);qWorld.infections||={};const r=V.create(realAt),scores=E.specialization(s.attributes||{}).scores,peak=Math.max(...Object.values(scores)),ties=Object.keys(scores).filter(k=>scores[k]===peak);r.archetype=ties.length===1?ties[0]:ties[Math.min(ties.length-1,Math.floor(Math.max(0,Math.min(.999999999,rng()))*ties.length))];r.sourceExposureAt=at;r.acuteReaction={description:'A sudden surge of arousal and diminished mental clarity follows transmission.',numericEffects:'not authored'};qWorld.infections[R.player(s)]=r;return {kind:'infection-start',text:r.acuteReaction.description+' The real-world incubation period has begun.'};}
function intervalMinutes(intervals,at){const rows=intervals.map(([a,b])=>[Math.max(a,at-WINDOW),Math.min(b,at)]).filter(([a,b])=>b>a).sort((a,b)=>a[0]-b[0]);let total=0,end=-Infinity;for(const [a,b]of rows){total+=Math.max(0,b-Math.max(a,end));end=Math.max(end,b);}return total;}
function ingestionMinutes(q,at,key=null){return intervalMinutes(key?q.ingestedByPoint?.[key]||[]:q.ingested,at);}
function ingestionWindows(s,q){if(q.ingestedByPoint)return q.ingestedByPoint;const map=q.ingestedByPoint={};for(const c of Object.values(q.contacts)){if(c.route!=='ingestion')continue;const key=c.pointKey||pointKey(c,world(s).fluids?.[c.fluidId]);for(const [a,b]of q.ingested){const start=Math.max(a,c.startedAt),end=Math.min(b,c.lastAt);if(end>start)(map[key]||=[]).push([start,end]);}}return map;}
function kissingMinutes(q,sourceId,at){return intervalMinutes(q.kissing?.[sourceId]||[],at);}
function tick(s,at=T.ensure(s).minutes,{realAt=Date.now(),rng=Math.random}={}){const q=s.world?.bimboVirus?.exposures?.[R.player(s)];if(!q)return [];const ingested=ingestionWindows(s,q),events=[];for(const c of Object.values(q.contacts)){if(c.endedAt!==undefined||at<c.lastAt)continue;const row=world(s).fluids?.[c.fluidId];if(!row||c.place!==place(s)){c.endedAt=c.lastAt;continue;}const Sweat=typeof module==='object'&&module.exports?require('./perspiration'):globalThis.EpiPerspiration,surface=c.liveSurfaceSource?Sweat?.surface(s,row.sourceId,c.sourceRegion):null,freshUntil=surface?.recorded&&surface.moisture>0&&surface.lastProducedAt!==null?surface.lastProducedAt+LIFE:row.createdAt+LIFE;const until=c.liveKissingSource||c.liveOralSource?at:Math.min(at,freshUntil);if(until>c.lastAt){resetIfQuiet(q,c.lastAt);if(c.route==='ingestion'){c.pointKey||=pointKey(c,row);q.ingested.push([c.lastAt,until]);(ingested[c.pointKey]||=[]).push([c.lastAt,until]);}if(c.kissing){q.kissing||={};(q.kissing[row.sourceId]||=[]).push([c.lastAt,until]);}q.lastExposureAt=until;if(!c.checked){const hit=c.kissing?kissingMinutes(q,row.sourceId,until)>=20:c.route==='ingestion'?ingestionMinutes(q,until,c.pointKey)>=10:until-c.startedAt>=thresholds[c.route];if(hit){c.checked=true;const result=check(s,q,until,realAt,rng,c);if(result)events.push(result);}}c.lastAt=until;}if(!c.liveKissingSource&&!c.liveOralSource&&at>=freshUntil)c.endedAt=row.createdAt+LIFE;}q.ingested=q.ingested.filter(([,b])=>b>at-WINDOW);for(const [key,rows]of Object.entries(ingested))ingested[key]=rows.filter(([,b])=>b>at-WINDOW);for(const [id,rows]of Object.entries(q.kissing||{}))q.kissing[id]=rows.filter(([,b])=>b>at-WINDOW);resetIfQuiet(q,at);return events;}
function begin(s,event,{at=T.ensure(s).minutes,realAt=Date.now(),rng=Math.random}={}){if(!event?.resolved||!event.id||!Object.hasOwn(thresholds,event.route))throw Error('Use a resolved contact event with an authored exposure route.');const q=state(s);if(Object.hasOwn(q.events,event.id))return [];if(event.briefHug||animalImmune(s)){q.events[event.id]=true;return [];}const row=world(s).fluids?.[event.fluidId];if(!row)throw Error('Contact needs a recorded real fluid source.');q.events[event.id]=true;if(!viable(row,at))return [];resetIfQuiet(q,at);const c=q.contacts[event.id]={id:event.id,fluidId:row.id,route:event.route,startedAt:at,lastAt:at,checked:false,...(event.firmGel===true?{firmGel:true}:{}),place:place(s),site:typeof event.site==='string'?event.site:'unspecified',kissing:event.exposureKind==='kissing'&&event.route==='mucous',liveKissingSource:event.liveSource===true&&event.exposureKind==='kissing'&&event.route==='mucous',liveOralSource:event.liveSource===true&&event.sourceKind==='direct-oral'&&event.route==='ingestion',liveSurfaceSource:event.liveSource===true&&event.sourceKind==='live-surface',sourceRegion:typeof event.sourceRegion==='string'?event.sourceRegion:null};c.pointKey=pointKey(c,row);const events=[];if(qualifications(s,q)[c.pointKey]){c.checked=true;const result=check(s,q,at,realAt,rng,c);if(result)events.push(result);}q.lastExposureAt=at;return events;}
function end(s,id,options={}){const at=options.at??T.ensure(s).minutes,events=tick(s,at,options),c=state(s).contacts[id];if(c&&c.endedAt===undefined)c.endedAt=at;return events;}
function stopForMovement(s,at=T.ensure(s).minutes){const q=s.world?.bimboVirus?.exposures?.[R.player(s)];for(const c of Object.values(q?.contacts||{}))if(c.endedAt===undefined)c.endedAt=at;}
return Object.freeze({LIFE,WINDOW,thresholds,susceptibility,rollResistance,fluid,viable,begin,end,tick,stopForMovement,ingestionMinutes,kissingMinutes});});
