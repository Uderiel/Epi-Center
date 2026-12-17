/* Approved full routine. Private native actions do not create player home access. */
(function(r,f){const a=f((p,k)=>typeof module==='object'&&module.exports?require(p):r[k]);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiSalRoutine=a;})(globalThis,function(get){
'use strict';const HOME='Wet Lily Apartments',SHOP='Pet Boutique',copy=x=>JSON.parse(JSON.stringify(x)),N=()=>get('./npc-routine','EpiNPCRoutine'),DAY=1440;let installed=false;
const recipes={burrito:{burrito:1},readyMeal:{readyMeal:1},pizza:{pizza:1},sandwich:{bun:1,cheese:1,salami:1},snack:{snack:1}};
function actor(s){return s.world?.sal||get('./sal','EpiSal').state(s);}
function state(s){const a=actor(s);a.needs||={hunger:0,bladder:0,fatigue:0};if(!a.routine)a.routine={schema:1,initializedAt:s.worldClock?.minutes||0,jobs:{actors:{}},marks:{},history:[],blocked:[],outfit:null,packed:[],usedDishes:0,rubbish:0,facilities:{shower:true,sink:true,bathroom:true,microwave:true,bed:true,laundry:false,grill:false},sleepStarted:null,wakeAt:null};return a.routine;}
function day(at){return Math.floor(at/DAY);}
function marked(r,id,at){return r.marks[id]===day(at);}
function block(s,id,reason,at){const r=state(s);if(!r.blocked.some(x=>x.id===id&&x.day===day(at)&&x.reason===reason)){r.blocked.push({id,reason,at,day:day(at)});r.blocked=r.blocked.slice(-40);}}
function job(id,duration,extra={}){return {id,duration,...extra};}
function home(s){const a=actor(s);return a.location===HOME&&!a.travel;}
function held(g){return g.owner==='sal'&&(!g.holder||g.holder==='sal')&&!['machine','player-inventory'].includes(g.location);}
function outfit(s,role,at){const W=get('./sal-wardrobe','EpiSalWardrobe'),items=W.state(s).garments,sets=Object.values(W.presets).filter(x=>x.role===role);const offset=day(at)%sets.length;for(let i=0;i<sets.length;i++){const p=sets[(offset+i)%sets.length],ids=p.items.filter(id=>!W.basics.includes(id));if(role!=='sleep'){const under=W.basics.find(id=>held(items[id])&&items[id].condition==='clean');if(!under)continue;ids.push(under);}if(ids.every(id=>held(items[id])&&(items[id].condition==='clean'||['neck','feet','face'].includes(items[id].slot))))return {preset:p.id,ids};}return null;}
function careAvailable(s,keys,tools=[]){const items=get('./sal-care','EpiSalCare').state(s).items;return keys.every(k=>{const x=items['sal-care-'+k];return x?.owner==='sal'&&held(x)&&x.remaining>0;})&&tools.every(k=>{const x=items['sal-care-'+k];return x?.owner==='sal'&&held(x);});}
function serving(s,id){const x=s.world?.servedItems?.records?.[id];return x?.holder==='npc:sal'&&x.status==='ready'?x:null;}
function foodChoice(s){const stock=get('./sal-food','EpiSalFood').state(s).stock;return Object.keys(recipes).find(id=>Object.entries(recipes[id]).every(([key,n])=>(stock[key]||0)>=n));}
function valid(s,j,at){const a=actor(s),r=state(s);if(a.travel||a.sleeping||s.encounter?.active||a.resources.health<=0)return 'Sal cannot perform this action now.';const privateJob=['shower','teeth','groom','outfit','bathroom','prepare','pack','wash','clean','laundry','collect-laundry','order'].includes(j.kind||j.id);if(privateJob&&!home(s))return 'This is a private at-home action.';const c=get('./sal-care','EpiSalCare').state(s);
 if(j.kind==='shower'&&(!r.facilities.shower||!careAvailable(s,['body-wash','fur-shampoo','conditioner'])||!Object.values(c.items).some(x=>x.kind==='linen'&&x.id.includes('towel-')&&held(x)&&x.condition==='clean')))return 'A real clean towel,shower and finite wash products are required.';
 if(j.kind==='teeth'&&(!r.facilities.sink||!careAvailable(s,['toothpaste'],['toothbrush'])))return 'Toothpaste,toothbrush and sink are required.';
 if(j.kind==='groom'&&(!careAvailable(s,['pomade','deodorant'],['comb','fur-brush'])||!careAvailable(s,[j.fragrance.replace('sal-care-','')])))return 'Actual owned grooming tools and finite products are required.';
 if(j.kind==='outfit'&&(!j.outfit||!j.outfit.ids.every(id=>{const x=get('./sal-wardrobe','EpiSalWardrobe').state(s).garments[id];return x&&held(x)&&(x.condition==='clean'||['neck','feet','face'].includes(x.slot));})))return 'A clean owned outfit must be available.';
 if(j.kind==='bathroom'&&!r.facilities.bathroom)return 'A real bathroom is required.';
 if(j.kind==='wash'&&(!r.facilities.sink||!careAvailable(s,['body-wash'])))return 'Sink and an actual wash product are required.';
 if(j.kind==='prepare'&&(!r.facilities.microwave&&['burrito','readyMeal','pizza'].includes(j.recipe)||!recipes[j.recipe]||!Object.entries(recipes[j.recipe]).every(([k,n])=>(get('./sal-food','EpiSalFood').state(s).stock[k]||0)>=n)))return 'Actual ingredients and preparation facility are required.';
 if(j.kind==='eat'&&!serving(s,j.serving))return 'The actual carried serving is unavailable.';
 if(j.kind==='pack'&&(!foodChoice(s)||(get('./sal-food','EpiSalFood').state(s).stock.soda||0)<1))return 'Actual packable food and drink are required.';
 if(j.kind==='laundry'&&(!r.facilities.sink||!careAvailable(s,['body-wash'])||r.laundry||!dirty(s).length))return 'An available sink,wash product and actual dirty unworn items are required.';
 if(j.kind==='collect-laundry'&&(!r.laundry||at<r.laundry.dryAt))return 'The actual washed items have not finished air-drying.';
 if(j.kind==='visit'&&(a.location!==j.venue||!N().venue(s,j.venue,'sal',at)))return 'Actual venue service is unavailable.';
 if(j.kind==='watch-game'&&!N().game(s,'Sports Field',at))return 'No actual live game is running.';
 return '';
}
function dirty(s){return [...Object.values(get('./sal-wardrobe','EpiSalWardrobe').state(s).garments).filter(g=>g.owner==='sal'&&!g.holder&&g.location==='dirty-storage'&&!['neck','feet','face'].includes(g.slot)),...Object.values(get('./sal-care','EpiSalCare').state(s).items).filter(g=>g.kind==='linen'&&held(g)&&g.condition==='used')];}
function select(s,at){const a=actor(s),r=state(s),m=at%DAY,week=day(at)%7,work=week<5,atHome=home(s);if(a.travel||a.sleeping||s.encounter?.active||r.commitment)return null;
 function choose(j){const reason=valid(s,j,at);if(reason){block(s,j.id,reason,at);return null;}return j;}
 function once(id,kind,duration,extra={}){return marked(r,id,at)?null:choose(job(id,duration,{kind,...extra}));}
 if(atHome&&r.laundry&&at>=r.laundry.dryAt&&(marked(r,'morning-shower',at)||m>=660))return choose(job('collect-laundry',3,{kind:'collect-laundry'}));
 if(atHome&&a.needs.bladder>=65){const j=once('urgent-bathroom','bathroom',3);if(j)return j;}
 const wake=work?420:510;
 if(atHome&&m>=wake&&m<(work?525:660)){
  for(const j of [job('morning-shower',8,{kind:'shower'}),job('morning-teeth',3,{kind:'teeth'}),job('morning-groom',5,{kind:'groom',fragrance:work?get('./sal-care','EpiSalCare').work:get('./sal-care','EpiSalCare').social[day(at)%3]}),job('morning-outfit',8,{kind:'outfit',outfit:outfit(s,work?'work':'casual',at)}),job('morning-bathroom',3,{kind:'bathroom'})])if(!marked(r,j.id,at)){const next=choose(j);if(next)return next;}
  if(!marked(r,'breakfast',at)){const v=r.breakfastServing;if(serving(s,v))return choose(job('breakfast',10,{kind:'eat',serving:v}));const recipe=foodChoice(s);if(recipe&&!marked(r,'prepare-breakfast',at))return choose(job('prepare-breakfast',5,{kind:'prepare',recipe,meal:'breakfast'}));block(s,'breakfast','No actual breakfast portion available.',at);}
  if(work&&!marked(r,'pack-lunch',at)){const j=once('pack-lunch','pack',8);if(j)return j;}
  if(r.usedDishes||r.rubbish){const j=once('morning-clean','clean',5);if(j)return j;}
 }
 if(a.location===SHOP&&a.onBreak){const ready=r.packed.find(id=>serving(s,id));if(ready&&!marked(r,'lunch',at))return choose(job('lunch',10,{kind:'eat',serving:ready}));const drink=r.packed.find(id=>serving(s,id));if(drink&&marked(r,'lunch',at)&&!marked(r,'lunch-drink',at))return choose(job('lunch-drink',5,{kind:'eat',serving:drink}));return null;}
 if(atHome&&m>=1140&&m<1335){const j=once('home-outfit','outfit',8,{outfit:outfit(s,'home',at)});if(j)return j;
  if(!marked(r,'dinner',at)){if(serving(s,r.dinnerServing))return choose(job('dinner',10,{kind:'eat',serving:r.dinnerServing}));const recipe=foodChoice(s);if(recipe&&!marked(r,'prepare-dinner',at))return choose(job('prepare-dinner',5,{kind:'prepare',recipe,meal:'dinner'}));block(s,'dinner','No actual dinner portion available.',at);}
  const G=get('./household-groceries','EpiHouseholdGroceries');if(!marked(r,'grocery-order',at)&&!G.pending(s,'sal')&&G.missing(s,'sal').length){const quote=G.missing(s,'sal').reduce((n,l)=>n+l.quantity*l.unitPrice,0);if(a.wallet.gold>=quote)return choose(job('grocery-order',2,{kind:'order'}));block(s,'grocery-order','Personal funds do not cover actual groceries.',at);}
  if((week===1||dirty(s).length>=6)&&!marked(r,'laundry',at)&&!r.laundry){const j=choose(job('laundry',10,{kind:'laundry'}));if(j)return j;}
  if(week===6&&(r.usedDishes||r.rubbish)){const j=once('weekend-clean','clean',10);if(j)return j;}
 }
 if(atHome&&m>=1335&&m<(r.lateNightDay===day(at)?1410:1380)){for(const j of [job('evening-teeth',3,{kind:'teeth'}),job('evening-wash',3,{kind:'wash'}),job('evening-bathroom',3,{kind:'bathroom'}),job('sleep-outfit',8,{kind:'outfit',outfit:outfit(s,'sleep',at)})])if(!marked(r,j.id,at)){const next=choose(j);if(next)return next;}}
 if(a.location==='Sports Field'&&r.outing?.destination==='Sports Field'&&!marked(r,'live-sports',at)){const e=N().game(s,'Sports Field',at);if(e)return choose(job('live-sports',Math.min(30,e.end-at),{kind:'watch-game',event:e.id}));}
 if(r.outing&&a.location===r.outing.destination&&!marked(r,'outing',at)&&N().venue(s,a.location,'sal',at))return choose(job('outing',30,{kind:'visit',venue:a.location}));
 return null;
}
function apply(s,j,at){const real=actor(s),draft=copy(s),a=actor(draft),r=state(draft),W=get('./sal-wardrobe','EpiSalWardrobe'),C=get('./sal-care','EpiSalCare'),F=get('./sal-food','EpiSalFood'),Items=get('./served-items','EpiServedItems');draft.worldClock.minutes=at;const err=valid(draft,j,at);if(err)throw Error(err);const care=C.state(draft).items;
 function debit(key){care['sal-care-'+key].remaining--;}
 if(j.kind==='shower'){for(const k of ['body-wash','fur-shampoo','conditioner'])debit(k);Object.values(care).find(x=>x.kind==='linen'&&x.id.includes('towel-')&&held(x)&&x.condition==='clean').condition='used';r.showerAt=at;}
 if(j.kind==='teeth')debit('toothpaste');
 if(j.kind==='wash')debit('body-wash');
 if(j.kind==='groom'){debit('pomade');debit('deodorant');const x=care[j.fragrance],old={holder:x.holder,location:x.location},had=a.inventory[j.fragrance]||0;x.holder='sal';x.location='inventory';a.inventory[j.fragrance]=1;C.useCologne(draft,j.fragrance,{consumer:'sal',receiptId:'routine:'+day(at)+':'+j.id});x.holder=old.holder;x.location=old.location;if(had)a.inventory[j.fragrance]=had;else delete a.inventory[j.fragrance];}
 if(j.kind==='bathroom')a.needs.bladder=0;
 if(j.kind==='outfit'){const h=W.state(draft);for(const g of Object.values(h.garments))if(g.holder==='sal'&&g.location==='equipped'&&!j.outfit.ids.includes(g.id)){g.holder=null;g.location=['neck','feet','face'].includes(g.slot)?'personal-storage':'dirty-storage';g.condition=['neck','feet','face'].includes(g.slot)?g.condition:'worn';}for(const id of j.outfit.ids){const g=h.garments[id];g.holder='sal';g.location='equipped';g.condition='worn';}r.outfit=j.outfit.preset;h.history.push({at,preset:r.outfit,items:[...j.outfit.ids]});h.history=h.history.slice(-60);}
 function portion(recipe,kind='meal'){const stock=F.state(draft).stock;for(const [k,n]of Object.entries(recipes[recipe]))stock[k]-=n;const x=Items.issue(draft,{name:recipe==='sandwich'?'Cheese and salami bun':F.names[recipe]||recipe,foodId:recipe,kind,source:'sal',holder:'npc:sal',container:recipe==='readyMeal'||recipe==='pizza',disposable:false});return x.id;}
 if(j.kind==='prepare')r[j.meal+'Serving']=portion(j.recipe,j.recipe==='snack'?'snack':'meal');
 if(j.kind==='pack'){const recipe=foodChoice(draft);r.packed=r.packed.filter(id=>serving(draft,id));r.packed.push(portion(recipe));F.state(draft).stock.soda--;r.packed.push(Items.issue(draft,{name:F.names.soda,foodId:'soda',kind:'drink',source:'sal',holder:'npc:sal',container:false}).id);}
 if(j.kind==='eat'){const x=serving(draft,j.serving);Items.consumeForActor(draft,j.serving,'npc:sal',a.needs);if(x.container!==false&&home(draft))r.usedDishes++;else r.rubbish++;r.packed=r.packed.filter(id=>id!==j.serving);}
 if(j.kind==='clean'){r.usedDishes=0;r.rubbish=0;}
 if(j.kind==='order')get('./household-groceries','EpiHouseholdGroceries').order(draft,'sal','standard',{orderId:'sal-routine-'+day(at),at});
 if(j.kind==='laundry'){const items=dirty(draft);debit('body-wash');r.laundry={items:items.map(x=>x.id),started:at,dryAt:at+240,method:'Hand-washed in his own sink,then four-hour air dry'};for(const x of items){x.location='drying';x.condition='wet';}}
 if(j.kind==='collect-laundry'){for(const id of r.laundry.items){const x=W.state(draft).garments[id]||care[id];if(!x||x.owner!=='sal'||x.holder||x.location!=='drying')throw Error('The actual washed item has changed custody.');x.location='personal-storage';x.condition='clean';}r.laundry=null;}
 if(j.kind==='visit')N().performVenue(draft,j.venue,'sal',at);
 if(j.kind==='watch-game')r.lastGame={event:j.event,location:'Sports Field',at};
 r.marks[j.id]=day(at);r.completedAt=at;
 const patches=[];for(const key of ['needs','wardrobe','personalCare','food','inventory','wallet'])if(JSON.stringify(a[key])!==JSON.stringify(real[key]))patches.push({target:real,key,value:a[key],label:'Sal '+key});
 for(const key of Object.keys(r))if(key!=='jobs'&&JSON.stringify(r[key])!==JSON.stringify(real.routine[key]))patches.push({target:real.routine,key,value:r[key],label:'Sal routine '+key});
 for(const [key,value]of Object.entries(draft.world))if(key!=='sal'&&JSON.stringify(value)!==JSON.stringify(s.world[key]))patches.push({target:s.world,key,value,label:'Shared routine effect '+key});
 return patches;
}
function routeMinutes(from,to){try{return get('./npc-travel','EpiNPCTravel').route(from,to).length*8+1;}catch{return Infinity;}}
function outing(s,at){const a=actor(s),r=state(s),m=at%DAY,w=day(at)%7;const existing=r.outing;if(existing){if(existing.day!==day(at)||at>=existing.returnAt||existing.destination==='Sports Field'&&(!s.world?.sportsEvents?.[existing.event]||s.world.sportsEvents[existing.event].cancelled===true||at>=s.world.sportsEvents[existing.event].end)){r.outing=null;return null;}return existing;}
 if(marked(r,'outing-attempt',at)||w<5&&(m<1090||m>1110)||w>=5&&(m<660||m>1080))return null;
 r.marks['outing-attempt']=day(at);const sports=Object.values(s.world?.sportsEvents||{}).find(e=>e.location==='Sports Field'&&e.cancelled!==true&&e.start<=at+routeMinutes(a.location,'Sports Field')&&e.end>at+routeMinutes(a.location,'Sports Field')+5);
 const target=sports?'Sports Field':w===2?'Neko Cafe':w===3?'Dock Gazebo':w===4?'Bimbo 365':w===5?'Silver Shackle Casino':null;if(!target)return null;
 if(target!=='Sports Field'&&target!=='Dock Gazebo'&&!N().venue(s,target,'sal',at)){block(s,'outing:'+target,'Mapped venue has no available native service;no visit or purchase is fabricated.',at);return null;}
 const arrive=at+routeMinutes(a.location,target),end=arrive+30,back=end+routeMinutes(target,HOME);if(!Number.isFinite(back)||back%DAY>(target==='Dock Gazebo'&&w===3?1390:1335)||day(back)!==day(at)||a.needs.fatigue>=70){block(s,'outing:'+target,'Actual route or fatigue does not fit commitments and bedtime.',at);return null;}
 if(back%DAY>1335)r.lateNightDay=day(at);
 return r.outing={day:day(at),destination:target,event:sports?.id||null,arriveAt:arrive,returnAt:sports?Math.min(end,sports.end):end,homeAt:back};
}
function goal(s,base,at){const a=actor(s),r=state(s),m=at%DAY;const o=outing(s,at);if(o)return {location:o.destination,room:null};return base;}
function before(s,from,at,goal){install();const a=actor(s),r=state(s),m=at%DAY,week=day(at)%7,wake=week<5?420:510;
 r.commitment=!!goal.commitment;r.suspended=!!a.security?.incident;const away=a.location!==HOME||a.travel;
 const adjustedWake=a.sleeping&&r.wakeAt?Math.max(wake,Math.min(week<5?450:600,r.wakeAt%DAY)):wake;
 const shouldSleep=!away&&!r.commitment&&(m>=(r.lateNightDay===day(at)?1410:1380)||m<adjustedWake)&&r.facilities.bed&&!s.encounter?.active;
 if(shouldSleep&&!a.sleeping){a.sleeping=true;r.sleepStarted=at;const tomorrow=day(at)+(m>=1380?1:0),base=tomorrow*DAY+(tomorrow%7<5?420:510),latest=tomorrow*DAY+(tomorrow%7<5?450:600);r.wakeAt=Math.min(latest,Math.max(base,m>=1380?at+480:base));}
 if(a.sleeping&&(!shouldSleep||at>=r.wakeAt)){a.sleeping=false;r.wokeAt=at;}
 get('./npc-needs','EpiNPCNeeds').advance(a.needs,at-from,{sleeping:!!a.sleeping,actorId:'npc:sal'});
 a.onBreak=week<5&&m>=780&&m<810&&a.location===SHOP&&!a.travel;
 if(a.sleeping)a.activity='Sleeping in his own bed';
 const jobState=N().tick(s,'sal',from,at),pending=jobState.pending;
 if(pending)a.activity='Sal: '+pending.guard.job.id.replaceAll('-',' ');
 else if(a.onBreak)a.activity='Lunch break;front-counter service paused';
 else if(home(s)&&!a.sleeping)a.activity=m>=1335?'Winding down before bed':week===0&&m>=1140?'Relaxing;looking for combat-sports coverage':week===1&&m>=1140?'Planning gaudy outfits and bargains':'Off duty at home';
 else if(a.location==='Sports Field'&&!a.travel&&N().game(s,'Sports Field',at))a.activity='Watching an actual live game';
 return pending;
}
function working(s,at=s.worldClock?.minutes||0){const a=actor(s);return get('./sal','EpiSal').onShift(at)&&!(at%1440>=780&&at%1440<810)&&!a.sleeping&&!a.onBreak&&!a.travel&&!a.security?.incident&&!a.routine?.jobs?.actors?.['npc:sal']?.pending&&a.location===SHOP&&!!a.room&&(a.resources?.health??1)>0;}
function context(s){const a=actor(s);return {...N().snapshot(a),conditionalDependencies:{staffMeals:'Actual willing staff and native restaurant service required.',barbecue:'Actual grill,ingredients and a receptive Tits at home required.',clubWalkHome:'Actual late club co-presence;Tits chooses whether to join.',storeBathroom:'Unbuilt;no bathroom visit claimed.',homeAccess:'Private native routine;no player entry.'}};}
function install(){if(installed)return;N().register('sal',{actor:s=>{const a=actor(s);state(s);return a;},select,valid,apply});get('./served-items','EpiServedItems').registerSource('sal',{home:s=>({inside:home(s),household:{servings:{}}}),canReturn:()=>false});installed=true;}
return Object.freeze({state,install,goal,before,working,context,select,valid,apply,outfit,routeMinutes});});
