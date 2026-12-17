/* Executes the existing Erin routine against her own position and belongings.
   The execution view is transient; it never creates another form or player. */
(function(root,factory){const a=factory((p,k)=>typeof module==='object'&&module.exports?require(p):root[k]);if(typeof module==='object'&&module.exports)module.exports=a;else root.EpiErinAutonomous=a;})(globalThis,function(get){
'use strict';const copy=x=>JSON.parse(JSON.stringify(x)),SPATIAL=['inside','room','floor','door','view','fixture','navigation','nav','visited','examined'];let installed=false;
const E=()=>get('./erin-restoration','EpiErin'),L=()=>get('./erin-life','EpiErinLife'),H=()=>get('./erin-household','EpiErinHousehold'),N=()=>get('./navigation','EpiNavigation'),T=()=>get('./world-clock','EpiWorldClock');
function active(s){const e=s.erinRestoration;if(!e?.autonomousRoutinesChip||e.autonomy?.mode!=='independent')return null;return e.autonomousRoutinesChip.ownerId===get('./relationships','EpiRelationships').player(s)&&e.autonomy?.mode==='independent'?e:null;}
function spatial(world){return Object.fromEntries(Object.entries(world||{}).filter(([,v])=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.hasOwn(v,'inside')).map(([id,v])=>[id,Object.fromEntries(SPATIAL.filter(k=>Object.hasOwn(v,k)).map(k=>[k,copy(v[k])]))]));}
function execution(s){const e=active(s);if(!e)return null;const a=e.autonomy,world={...s.world};for(const [id,position]of Object.entries(a.spatial))if(!world[id])world[id]=copy(position);
 for(const [id,v]of Object.entries(world)){if(v&&typeof v==='object'&&Object.hasOwn(v,'inside'))world[id]={...v,...copy(a.spatial[id]||{inside:false})};}
 world.applewood={...world.applewood,household:copy(s.world.applewood.household)};
 const household=world.applewood.household,blocked={};
 for(const [id,x]of Object.entries(household.items)){
  if(x.location==='actor:erin'){x.location=x.actorLocation;delete x.actorLocation;}
  else if((s.inventory?.[id]||Object.values(s.equipment||{}).includes(id))&&['inventory','equipped'].includes(x.location)){blocked[id]=copy(x);x.location='player-held';}
 }
 // NPC itineraries already use the actual full district graph; this private map
 // does not reveal any destination to the player's map.
 world.visited=Object.fromEntries([...new Set(get('./hub-world','EpiHubWorld').edges.flat())].map(id=>[id,true]));
 world.hubExpansion={...world.hubExpansion,visited:{...world.hubExpansion?.visited}};
 if(world.priyaFlats)world.priyaFlats={...world.priyaFlats,active:false};
 const record={...e,stage:23,released:false,heels:{...e.heels,location:'inventory'},internal:copy(e.internal||{})};
 const view={...s,autonomousActorId:'erin',hub:{...copy(a.hub),feed:[]},world,forms:{},activeForm:null,formBinding:null,encounter:null,erinRestoration:record,inventory:copy(a.inventory),equipment:copy(a.equipment),combatResources:copy(a.resources),attributes:{...E().ERIN_ATTRIBUTES},devVitals:copy(a.vitals),worldClock:{...s.worldClock},gold:Math.floor((e.autonomousIncome?.walletQuarters||0)/4)};
 return {view,blocked,walletGold:Math.floor((e.autonomousIncome?.walletQuarters||0)/4)};
}
function persist(s,{view,blocked,walletGold}){const e=active(s),a=e.autonomy,h=view.world.applewood.household;
 for(const [id,x]of Object.entries(h.items)){
  if(blocked[id]){h.items[id]=blocked[id];continue;}
  if(['inventory','equipped'].includes(x.location)&&(view.inventory[id]||Object.values(view.equipment).includes(id))){x.actorLocation=x.location;x.location='actor:erin';}
 }
 const walletDelta=view.gold-walletGold;if(walletDelta){const ledger=e.autonomousIncome||={schema:1,creditQuarters:0,walletQuarters:0,receipts:[]};ledger.walletQuarters+=walletDelta*4;}s.world.applewood.household=h;
 const protectedKeys=new Set(['autonomy','autonomousRoutinesChip','stage','released','heels','internal']);
 for(const [key,value]of Object.entries(view.erinRestoration))if(!protectedKeys.has(key))e[key]=value;
 a.hub={location:view.hub.location};a.spatial=spatial(view.world);a.inventory=copy(view.inventory);a.equipment=copy(view.equipment);a.resources=copy(view.combatResources);a.vitals=copy(view.devVitals);e.autonomousResources=copy(a.resources);a.location=N().current(view);
}
function activate(s,e,{at,ownerId}){
 if(E().present(s))throw Error('Return to your original body before activating Erin independently;there is only one Erin.');
 H().state(s);const max=get('../combat/engine','EpiCombat').resourceMaxima('Common',E().ERIN_ATTRIBUTES),resources=copy(e.autonomousResources||e.lastWornResources||s.combatResources||{health:max.health,stamina:max.stamina,resolve:max.resolve,arousal:0});
 if(resources.health<=0)throw Error('Erin needs to recover Health before acting independently.');e.autonomy={mode:'independent',ownerId,lastSeen:at,location:N().current(s),hub:{location:s.hub.location},spatial:spatial(s.world),inventory:{},equipment:{},resources,vitals:{needs:copy(e.life?.needs||{})},seed:at>>>0,move:null,workTravelDay:null};
 e.autonomousResources=copy(resources);e.heels.location='autonomous';delete s.inventory?.[E().ITEM];get('./applewood-building','EpiApplewood').learn(s,'3C');
}
function apartmentAccess(s){return !!active(s);}
function canVisit(s){const e=active(s);return !!e&&e.autonomousRoutinesChip.ownerId===get('./relationships','EpiRelationships').player(s)&&e.autonomy.location.startsWith('apartment:')&&!e.autonomy.move&&!e.life?.sleeping;}
function actor(s){const e=active(s);if(!e)return null;const a=e.autonomy;return {id:'erin',name:'Erin Lillard',location:a.hub.location,room:a.location.split(':').slice(1).join(':'),activity:a.move?'Walking her existing route':e.life?.pending?.action||'Following her usual routine',sleeping:!!e.life?.sleeping,attributes:E().ERIN_ATTRIBUTES,resources:a.resources,max:get('../combat/engine','EpiCombat').resourceMaxima('Common',E().ERIN_ATTRIBUTES)};}
function space(s){const e=active(s);if(!e||e.autonomy.move?.edge.kind==='world')return null;const ctx=execution(s);return get('./scene-presence','EpiScene').player(ctx.view);}
function route(view,scope,target){try{return N().plan(view,scope,target);}catch{return null;}}
function goal(s,view,at){const e=active(s),a=e.autonomy,day=Math.floor(at/1440),minute=at%1440,working=day%7<5||!!s.world?.marketing?.weekends?.[day];
 if(working&&minute<1020){const toOffice=route(view,'world','Technology Center'),lead=(toOffice?.cost||0)+12;if(minute>=Math.max(420,540-lead))a.workTravelDay=day;if(a.workTravelDay===day)return {world:'Technology Center',scope:'office',room:'F'};}
 return {world:E().ENTRANCE,scope:'apartment',room:null};
}
function nextMovement(s,view,destination){const current=N().current(view),world=destination.world;
 if(view.hub.location!==world)return route(view,'world',world)?.steps[0]||null;
 if(destination.scope==='office'){
  const Office=get('./technology-center','EpiTechnologyCenter');if(!Office.inside(view))return {kind:'erin-enter-office',cost:1};
  return route(view,'office',destination.room)?.steps[0]||null;
 }
 if(E().inside(view))return null;
 const B=get('./applewood-building','EpiApplewood'),b=B.state(view);
 if(!b.inside)return {kind:'erin-enter-building',cost:1};
 if(b.floor!==3)return {kind:'erin-floor',cost:1};
 if(b.door!=='3C')return {kind:'erin-door',cost:1};
 return {kind:'erin-enter-home',cost:1};
}
function move(view,edge){const B=get('./applewood-building','EpiApplewood');if(edge.kind==='erin-enter-office')return get('./technology-center','EpiTechnologyCenter').enter(view);
 if(edge.kind==='erin-enter-building')return B.enter(view);if(edge.kind==='erin-floor')return B.floor(view,3);if(edge.kind==='erin-door')return B.door(view,'3C');if(edge.kind==='erin-enter-home')return E().enter(view);return N().executeStep(view,edge);
}
function tick(s,from,to){const e=active(s);if(!e||to<=from)return [];const a=e.autonomy,messages=[];if(to<=a.lastSeen)return messages;
 for(let at=Math.max(from,a.lastSeen);at<to;at++){
  const ctx=execution(s),v=ctx.view;v.worldClock.minutes=at+1;const destination=goal(s,v,at);let traveling=false;
  if(a.move){traveling=true;if(at+1>=a.move.due){try{move(v,a.move.edge);a.move=null;}catch(error){a.lastBlock=error.message;a.move=null;}}}
  else{
   const edge=nextMovement(s,v,destination);
   if(edge){traveling=true;L().interrupt(v,'Erin starts her own commute');a.move={edge:copy(edge),due:at+Math.max(1,edge.cost)};if(a.move.due<=at+1){try{move(v,edge);a.move=null;}catch(error){a.lastBlock=error.message;a.move=null;}}}
   else{const rng=()=>{a.seed=(1664525*a.seed+1013904223)>>>0;return a.seed/4294967296;};L().tick(v,at,at+1,{autonomous:true,wasFull:true,needsRates:{hunger:1/60,bladder:1/30},dialogue:a.conversationUntil>at},rng);}
  }
  if(traveling){const life=L().runtime(v,[],{autonomous:true,startAt:at}).actor;get('./npc-needs','EpiNPCNeeds').advance(life.needs,1,{actorId:'form:erin'});life.lastSeen=at+1;H().expire(v);}persist(s,ctx);a.lastSeen=at+1;messages.push(...get('./erin-work','EpiErinWork').settle(s,at+1));
 }
 return messages;
}
function respond(s,action,raw=''){
 const e=active(s),Scene=get('./scene-presence','EpiScene');if(!e||!Scene.canHear(s,'erin')||e.life?.sleeping)throw Error('Erin is not available for a conversation here.');
 const text=String(raw||''),q=text.toLowerCase();let reply;
 if(/(?:recogniz|remember|know who i am)/.test(q))reply='“Of course I recognize you, '+s.name+'. That hasn’t changed.”';
 else if(/(?:where.*live|your (?:home|address|apartment))/.test(q))reply='“Applewood Apartments, Unit 3C. You still have access.”';
 else if(/(?:job|work|office|schedule|hours)/.test(q))reply='“I’m Richard Carter’s executive secretary at the Technology Center. My usual weekday hours are nine to five.”';
 else if(/(?:pay|earn|income|money|gold)/.test(q)){const receipt=e.autonomousIncome?.receipts.at(-1);reply=receipt?'“My last paid workday earned '+receipt.earned+' gold. Your share transferred '+receipt.playerGold+' gold'+(receipt.owedQuarters?', with '+receipt.owedQuarters+'/4 gold carried forward':'')+'.”':'“I haven’t received an independent payday yet. We’ll use what I actually earn.”';}
 else{const ctx=execution(s);reply=E().dialogue(ctx.view,'',{considered:true});const entry=ctx.view.erinRestoration.dialogue.at(-1);if(entry){entry.request=text;entry.mode='external';}persist(s,ctx);}
 if(!e.dialogue.at(-1)||e.dialogue.at(-1).request!==text)e.dialogue.push({request:text,response:reply,at:T().ensure(s).minutes,mode:'external'});e.dialogue=e.dialogue.slice(-20);e.autonomy.conversationUntil=T().ensure(s).minutes+2;
 return {minutes:2,text:reply};
}
function install(){if(installed)return;N().registerBusiness('repository',get('./form-repository','EpiFormRepository'));E().setBuildingAdapter(get('./applewood-building','EpiApplewood'));get('./autonomous-chips','EpiAutonomousChips').registerProfile('erin',{formName:'Erin',attachmentLabel:'Erin’s cursed heels',attachment(s,e){if(e.heels?.location!=='inventory'||s.inventory?.[E().ITEM]!==1)throw Error('Carry Erin’s actual unworn cursed heels to attach the chip.');return {kind:'cursed-item',itemId:E().ITEM,label:'Erin’s cursed heels'};},installationText:'You attach the autonomous-routines chip to Erin’s cursed heels. Her heel-linked form takes on a complete living body and begins acting independently.',removalText:'You remove the same chip from Erin’s cursed heels and return it to your inventory. Her heel-linked form is available for ordinary use.',activate,deactivate(s,e){const ctx=execution(s);if(ctx){L().interrupt(ctx.view,'Player removed the autonomous-routines chip');persist(s,ctx);}e.autonomousResources=copy(e.autonomy.resources);const h=s.world?.applewood?.household;for(const [id,x]of Object.entries(h?.items||{}))if(x.location==='actor:erin'){x.location='inventory';delete x.actorLocation;s.inventory[id]=1;if(e.autonomy.equipment&&Object.values(e.autonomy.equipment).includes(id))x.condition='worn';}},checkRemove(s,e){if(e.autonomy.move?.edge.kind==='world')throw Error('Erin is traveling;meet her before removing the chip.');}});
 const Scene=get('./scene-presence','EpiScene'),Rel=get('./relationships','EpiRelationships');Scene.registerActor('erin',{name:'Erin Lillard',unit:'3C',actor,space,interaction:{act:respond},relationshipPolicy:Rel.policy('form:erin'),ai:{dossier:JSON.stringify(E().data.profile)+' '+get('./erin-relationships','EpiErinRelationships').autonomousPersona,communication:'Use Erin’s existing considerate,tidy,professional voice. She is a separate,host-free person while her chip is installed. Preserve her saved relationship with the player. The player is not wearing her;do not invent their speech,private thoughts or physical actions.'}});installed=true;
}
return Object.freeze({active,execution,activate,apartmentAccess,canVisit,actor,space,respond,tick,install});
});
