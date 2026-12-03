/* Permanent Layla keeps player choices; authored restrictions apply to their expression and activities. */
(function(r,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiLaylaPermanent=a;})(globalThis,function(){
'use strict';
const ID='layla-hamza',venues=Object.freeze(['Fire and Ice Nightclub','Silver Shackle Casino','Bimbo 365']);
function active(s){return s.laylaDominance?.formId===ID&&s.laylaDominance?.permanent===true&&!!s.laylaDominance?.resolutionId;}
function context(s){return active(s)?{identity:'Layla Hamza',permanent:true,playerChoosesActions:true,expression:'All chosen actions and speech are interpreted through Layla’s direct authoritative manner, vanity and self-interest. Do not invent an independently controlled NPC, a resolved action or another character’s agreement.',otherForms:false,leisureReading:false,work:{roles:['performer','dancer'],venues:[...venues]},enchantedClothing:true,enchantedJewelry:true,adventures:'As Layla only; individual adventure authorization must be an actual controller outcome. No alternative form or invented job/venue access.'}:null;}
const normalize=x=>String(x||'').toLowerCase().replace(/[^a-z0-9]/g,'');
function workAllowed(s,{venue,role}={}){if(!active(s))return true;const name=normalize(venue);return ['performer','dancer'].includes(String(role||'').toLowerCase())&&venues.some(v=>normalize(v)===name||normalize(v)==='bimbo365'&&name==='bimbos365');}
function guardWork(s,details){if(!workAllowed(s,details))throw Error('As Layla Hamza, work is limited to performing or dancing at Fire and Ice Nightclub, Silver Shackle Casino or Bimbo 365.');}
function guardReading(s){if(active(s))throw Error('Layla has no interest in leisure reading. Choose another activity.');}
function canEquip(s,id){return !active(s)||id===ID;}
function adventureAllowed(s,id){return !active(s)||!!id&&s.activeForm===ID&&s.laylaDominance.adventures?.[id]?.resolved===true&&s.laylaDominance.adventures[id].allowed===true;}
const get=(p,k)=>typeof module==='object'&&module.exports?require(p):globalThis[k];
function ledger(s){if(!active(s))return null;return s.laylaDominance.constraints||={schema:1,anchor:s.laylaDominance.at??s.worldClock?.minutes??0,lastAt:s.laylaDominance.at??s.worldClock?.minutes??0,days:{},penaltyUntil:0,egoEvents:{},nextEgoAt:0};}
function supplies(s){const R=get('./relationships','EpiRelationships');return Object.entries(s.inventory||{}).filter(([id,n])=>{const d=s.itemDefinitions?.[id];return n>0&&d&&(!d.owner||d.owner===R.player(s))&&d.consumable!==true&&(d.kind==='grooming-kit'||d.kind==='tool'&&(d.tags||[]).includes('grooming'));}).map(([id])=>({id,name:s.itemDefinitions[id].name||id}));}
function startCare(s,{eventId,itemId}={}){
 if(!active(s)||s.activeForm!==ID||!s.forms?.[ID]?.completedTransformation||s.encounter?.active||!get('../combat/kibbles-form','EpiKibblesForm').capabilities(s).manipulation||get('./sleeping-contact','EpiSleepingContact').sleeping(s,get('./relationships','EpiRelationships').player(s)))throw Error('Care for your presentation while awake in Layla’s body, with usable hands and outside combat.');
 if(!eventId||!supplies(s).some(x=>x.id===itemId))throw Error('Carry actual usable grooming supplies.');
 const q=ledger(s);if(q.care?.eventId===eventId)return {...q.care};if(q.care?.status==='active')throw Error('Finish or stop your current presentation care first.');
 const at=s.worldClock.minutes;q.care={eventId,itemId,status:'active',startedAt:at,lastAt:at,minutes:0,location:s.hub?.location};return {...q.care};
}
function stopCare(s){const q=ledger(s);if(q?.care?.status==='active')q.care.status='stopped';return {text:'You stop tending your presentation.'};}
function presenceModifier(s){return active(s)&&(s.laylaDominance.constraints?.penaltyUntil??0)>(s.worldClock?.minutes??0)?-2:0;}
function tick(s,from,to,{performingCare=false}={}){
 if(!active(s))return [];const q=ledger(s),out=[];if(!Number.isSafeInteger(from)||!Number.isSafeInteger(to)||to<from)throw Error('Use an actual game-minute interval.');
 for(let at=Math.max(from,q.lastAt)+1;at<=to;at++){
  const c=q.care;
  if(c?.status==='active'){
   if(!performingCare||s.activeForm!==ID||s.encounter?.active||s.hub?.location!==c.location||!supplies(s).some(x=>x.id===c.itemId)||get('./sleeping-contact','EpiSleepingContact').sleeping(s,get('./relationships','EpiRelationships').player(s)))c.status='interrupted';
   else{c.minutes++;c.lastAt=at;if(c.minutes===15){c.status='completed';c.completedAt=at;const day=Math.max(0,Math.floor((at-q.anchor-1)/1440));q.days[day]={completed:true,at};q.penaltyUntil=0;out.push({kind:'layla-presentation-care',at,text:'Presentation care complete. Layla’s composure in her appearance returns; the temporary Presence penalty clears.'});}}
  }
  const elapsed=at-q.anchor;if(elapsed>0&&elapsed%1440===0){const day=elapsed/1440-1;if(!q.days[day]?.completed){q.days[day]={completed:false,at};q.penaltyUntil=at+360;out.push({kind:'layla-missed-care',at,text:'Missed daily presentation care: −2 effective Presence for six game hours. Completing care clears it early.'});}}
 }
 q.lastAt=Math.max(q.lastAt,to);return out;
}
function observeReply(s,npcId,text,{eventId,rng=Math.random}={}){
 if(!active(s)||!eventId)return null;const Scene=get('./scene-presence','EpiScene'),key=String(npcId||'').replace(/^npc:/,''),heard=Scene.listeners(s);
 if(!Scene.canHear(s,key)||!heard.some(x=>x.id!==npcId))return null;
 const spoken=get('./roleplay-input','EpiRoleplayInput').parse(text).expressed.trim().replace(/^[“"]|[”"]$/g,'');
 if(!/^(?:you(?:’re|'re| are) (?:an? )?(?:idiot|fool|pathetic|worthless|useless|stupid)|nobody asked you|your opinion (?:does not|doesn’t|doesn't) matter)\b/i.test(spoken))return null;
 const q=ledger(s),old=q.egoEvents[eventId];if(old)return {...old,duplicate:true};const at=s.worldClock.minutes;if(at<q.nextEgoAt)return null;
 const f=s.forms?.[ID],stats=get('./equipment-regions','EpiEquipmentRegions').attributes(s,f?.attributes||{}),stability=stats.Stability;if(!Number.isFinite(stability))throw Error('Use Layla’s actual Stability.');
 const roll=get('../combat/engine','EpiCombat').d20(rng),total=roll.natural+stability,success=roll.natural===20||roll.natural!==1&&total>=15;
 const r={eventId,at,npcId,natural:roll.natural,total,dc:15,success,retort:null};q.nextEgoAt=at+360;
 if(!success){r.retort='You’re an idiot. Learn some manners.';Scene.speak(s,r.retort,npcId);get('./relationships','EpiRelationships').react(s,npcId,r.retort);}
 q.egoEvents[eventId]=r;return {...r};
}
return Object.freeze({ID,venues,active,context,workAllowed,guardWork,guardReading,canEquip,adventureAllowed,ledger,supplies,startCare,stopCare,presenceModifier,tick,observeReply});
});
