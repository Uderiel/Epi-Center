/* Daily Needs: public counter and Alia's on-site coverage. */
(function(r,f){
 const node=typeof module==='object'&&module.exports;
 const api=f((p,k)=>node?require(p):r[k]);
 if(node)module.exports=api;else r.EpiDailyNeeds=api;
})(globalThis,function(get){
'use strict';
const id='Daily Needs',entry='A';
// Only the customer-facing rooms go to shared navigation. C → A is the escorted exit.
const rooms={
 A:{name:'Sales floor',description:'The glass front opens onto a wide sweep of polished terrazzo around Register B. Two lit android bays stand to the left. Low shelves of drinks and provisions follow the curve to the right. Overlapping cameras cover every aisle and the exit. The wraparound counter meets the wall by the windows, leaving a clear path to the staff door. From here Alia can see every aisle.',routes:[]},
 C:{name:'Private room',description:'A large oak barrel stands full to the brim with fresh, clean water. Beside it, a staff door guards the stairs down. The chime at Register B carries through the closed door to the shop.',routes:['A']}
};
const aisles=[
 ['Restoratives','Field supplies','Low shelves curve along the right wall, from energy drinks and snacks to travel supplies.'],
 ['Personal devices','Personal care','The open side aisle sits around the bend from the entrance, in view of Register B.'],
 ['Lubricants','Lubricants','Specialty lubricants share the open personal care aisle.'],
 ['Domestic androids','Homehand Mk II','Two lit display bays face the counter. The older Homehand models have ivory panels, exposed hinges and amber optical sensors. Each package includes a home charging stand.'],
 ['Behind Register B','Ask Alia','Alia keeps Spark and Settle behind the wraparound counter. “Just point to what you need.”']
].map(([category,label,description])=>Object.freeze({category,label,description,room:category==='Behind Register B'?'B':'A'}));
Object.freeze(aisles);
// Staff geography is separate from the public room list. Fixtures are part of the building.
const cells=Array.from({length:6},(_,i)=>'E'+(i+1));
function area(name,level,links,fixtures,extra={}){
 return Object.freeze({name,level,links:Object.freeze(links),fixtures:Object.freeze(fixtures),...extra});
}
// Game-world visual events only. Never copy dialogue, the feed, transaction
// details or scenes in other rooms into the monitor or the recording history.
const coverage=Object.freeze(['Entrance','Android bays','All aisles','Coolers','Customer side of Register B']);
function onLowerFloor(s){return layout[s.world?.alia?.room]?.level===-1;}
function atMonitor(s){
 const a=s.world?.alia;
 return a?.location===id&&a.room==='F'&&!a.travel;
}
function floorCamera(s){
 const q=s.world?.dailyNeeds;
 return {room:'A',audio:false,coverage,at:clock(s),
  shopper:inside(s)&&q?.room===entry,atRegister:customerPresent(s),
  otherPlayers:(s.world?.localPlayers||[]).filter(p=>p.present&&p.space===id+':A').length};
}
function officeMonitor(s,sequence){
 if(!atMonitor(s))return null;
 if(sequence===undefined)return {mode:'live',display:'small inset',frame:floorCamera(s)};
 const clip=s.world.dailyNeeds?.security?.clips.find(c=>c.sequence===sequence);
 return clip?{mode:'playback',display:'small inset',frame:{...clip,coverage}}:null;
}
// Contact precautions are local to the shop. They never create an exposure,
// disclose a diagnosis, or change a sale, a camera clip or relationship score.
const cautious=s=>get('./bimbo-virus-identity','EpiBimboVirusIdentity').carrier(s);
// Tits is an established carrier unless her saved record marks her cured.
function regularCare(s){
 const t=s.world?.burkesSweets?.staff;
 return regularPresent(s)&&!(t?.bimboVirus||t?.infection)?.cured;
}
function otherCarrier(s){
 return Object.values(s.world||{}).some(a=>a?.location===id&&a.room===entry&&a!==s.world.alia&&a.atRegister===true&&
  !a.travel&&!a.outcome&&(a.bimboVirus||a.infection)?.carrier&&!(a.bimboVirus||a.infection).cured);
}
const trayLine='Alia smiles from the far side of the counter. “Take your time. Just set the basket here and leave the coins in the tray, please.”';
const wipeLine='She folds three wet wipes together to clean the coins, basket, tray and counter.';
const counterSurfaces={
 guest:['entrance handle','checkout counter'],entry:['entrance handle'],chime:['chime button'],selection:['shelf edge'],return:['shelf edge','returned packaging'],
 gift:['gift exterior','checkout counter'],basket:['basket handle'],checkout:['basket handle','checkout counter','payment tray','coins'],
 'regular checkout':['shelf edge','checkout counter','payment tray','coins'],
 departure:['entrance handle'],'basket left behind':['entrance handle','basket handle','returned packaging']
};
function finishWiping(s,at=clock(s)){
 const q=s.world?.dailyNeeds,c=q?.counterCare,a=s.world?.alia;
 if(!c?.pending?.length||!available(s)||s.encounter?.active||a?.location!==id||!['A','B'].includes(a.room))return false;
 const surfaces=c.pending;
 const layers=surfaces.includes('coins')?3:2;
 c.last={at,layers,surfaces};
 c.lastCleaned??={};
 for(const surface of surfaces)c.lastCleaned[surface]={at,layers};
 c.cleanings++;
 delete c.pending;
 return true;
}
function touch(s,event,at=clock(s)){
 const q=state(s),c=q.counterCare??={cleanings:0};
 c.pending=[...new Set([...(c.pending||[]),...counterSurfaces[event]])];
 return finishWiping(s,at);
}
function customerAction(s,event){
 if(event==='regular checkout'){
  if(regularCare(s))touch(s,event);
  return;
 }
 if(!cautious(s))return;
 const q=state(s);
 if(event==='selection'||event==='return')q.basketHandled=true;
 if(event==='checkout'||event==='basket left behind')delete q.basketHandled;
 touch(s,event);
}
function putDownBasket(s,returned=false){
 const q=s.world?.dailyNeeds;
 if(!q?.basketHandled)return;
 delete q.basketHandled;
 if(returned)touch(s,'return');
 touch(s,'basket');
}
function regularDoor(s,time,leaving=false){
 if(!regularCare(s))return;
 touch(s,leaving?'departure':'entry',time);
}
function recordFloor(s,event,quantity=0){
 if(!['entry','selection','return','checkout','departure','basket left behind','chime','regular checkout'].includes(event))return;
 const q=s.world?.dailyNeeds;
 if(!q||event!=='regular checkout'&&(!inside(s)||q.room!==entry))return;
 customerAction(s,event);
 const log=q.security??={sequence:0,clips:[]};
 const {coverage:angles,...frame}=floorCamera(s);
 const clip={...frame,sequence:++log.sequence,event,quantity};
 log.clips.push(clip);
 if(log.clips.length>64)log.clips.shift();
 if(event==='basket left behind')log.toReview=clip.sequence;
}
function checkMonitor(s){
 const log=s.world.dailyNeeds?.security;
 if(!log?.toReview||!atMonitor(s))return;
 const review=officeMonitor(s,log.toReview);
 if(review)log.lastReview={sequence:review.frame.sequence,at:clock(s)};
 delete log.toReview;
}
const layout=Object.freeze({
 A:area(rooms.A.name,0,['B'],['North entrance','Glass frontage','Low shelving','Open personal care aisle','Two android display bays','Service chime','All-angle recording cameras'],{cameraCoverage:coverage}),
 B:area('Register B',0,['A','C'],['Wraparound checkout counter','Register','Staff tablet cabinet','Payment tray','Wet wipes'],{overlooks:'A',wall:'C',doorwayClear:true}),
 C:area(rooms.C.name,0,['B','D'],['Oak water barrel','Standby android bays','Staff stairwell'],{stairsTo:'D'}),
 D:area('Cell corridor',-1,['C',...cells,'F'],['Stairs to C','Clear central passage','Eight extra-large oak water barrels at the foot of the stairs'],{
  description:'Four full oak barrels stand on either side of the stair landing, well before the first cell doors. Damp darkens the poured concrete of a low bunker. Halfway down the passage, a slow drip sends rings across one of the shallow puddles.',
  stairsTo:'C',barrels:Object.freeze(Array.from({length:8},(_,i)=>'D-barrel-'+(i+1))) }),
 ...Object.fromEntries(cells.map((key,i)=>[key,area('Testing cell '+key,-1,['D'],
  ['Welded cot','Toilet','Delivery slot','Battery light bars','Smooth hardened concrete','External temperature control','Narrow independent air vents'],
  {description:'Dry air moves through hairline vents above the sealed front wall. A battery light picks out the smooth, nonporous rock of the back wall. The door seals tight against air and water.',
   side:i<3?'west':'east',position:i%3+1,door:'Watertight',locked:true,airtight:true,slimeProof:true,
   corridorFixtures:Object.freeze(['Control clamps','Shock collars','Shock batons'])})])),
 F:area('Alia’s private office and study',-1,['D'],['Desk','Computer','Room A live inset and recording playback','Private research notes','Workbench','Six large containment cylinders'],{
  description:'A neat stack of notes sits alongside an open notebook. The computer casts a tired grey light across the desk. Beyond it, the tall cylinders throw long shadows over the workbench.',
  tanks:Object.freeze(Array.from({length:6},(_,i)=>Object.freeze({id:'F-tank-'+(i+1),type:'large containment cylinder',capacity:1})))})
});
// Initialize the restricted floor once per save. Later story changes, including
// an empty cylinder or a vacated cell, must survive a visit or reload.
function createSublevel(){
 const barrels=layout.D.barrels.map(id=>({id,material:'oak',size:'extra large',contents:'fresh clean water',full:true}));
 const stations={};
 for(const key of cells){
  stations[key]={
   door:{locked:true,airtight:true,watertight:true,slimeProof:true},
   deliverySlot:{sealed:true,contents:null},temperature:'stable',lighting:'battery',occupant:null
  };
 }
 // The plan numbers each bank south to north. E6 is the far east door.
 stations.E6.occupant={
  id:'npc:alia-guard-friend',role:'Royal Slime Guard',gender:'female',room:'E6',
  relationship:'One of Alia’s closest friends',queenLink:true,
  controlParasite:{id:'E6-embedded',kind:'hive-mind control parasite',embedded:true},
  motiveOnEscape:'Return immediately to the Slime Queendom and report that Alia is free of her control parasite.'
 };
 const cylinders=layout.F.tanks.map((tank,i)=>{
  const unit={id:tank.id,sealed:true,occupant:null};
  if(i===5){
   unit.reservedFor=stations.E6.occupant.controlParasite.id;
  }else{
   unit.occupant={id:tank.id+'-parasite',kind:'hive-mind control parasite'};
   if(i===0)Object.assign(unit.occupant,{
    formerHost:'npc:alia',dislodgedBy:'accident in combat',opponent:stations.E6.occupant.id
   });
  }
  return unit;
 });
 return {version:1,barrels,cells:stations,office:{
  owner:'npc:alia',cylinders,notebook:{
   purpose:'Free her friend safely and help the other guards regain their independence.',
   subjects:['Understanding control','Communication','Safe removal'],current:null
  }
 }};
}
// Add detail to existing occupants only. Never refill a cylinder or repopulate E6.
function upgradeSublevel(floor){
 if(floor.version>=3)return;
 for(const station of Object.values(floor.cells)){
  station.ventilation??={independent:true,flowing:true,slimeProof:true};
 }
 const friend=floor.cells.E6.occupant;
 if(friend?.id==='npc:alia-guard-friend'){
  friend.kinship='Sisters of the same Royal Slime Guard genus';
  friend.appearance='Almost Alia’s double, with the same translucent aqua slime, dark teal waves and amber eyes. She lacks Alia’s scar.';
 }
 for(const tank of floor.office.cylinders){
  const specimen=tank.occupant;
  if(!specimen)continue;
  specimen.appearance??={
   core:'A dusky, cigar-shaped cylinder with a faint pearl sheen',
   tendrils:8,shape:'Long, wormlike filaments curl slowly around the core.',
   damage:specimen.formerHost==='npc:alia'?'Two tendrils have frayed, uneven tips.':null
  };
  specimen.appearance.length='About the length of a middle finger';
 }
 floor.office.notebook.anatomy='Each parasite is about the length of a middle finger. Its tendrils wrap around the equivalent of the cerebral cortex, reach slightly into neural tissue and curl around the upper cervical region. Pulling them free can injure her even without visible bones or a brain.';
 floor.version=3;
}
const workNight=s=>Math.floor((clock(s)-19*60)/1440);
// A private observation from the corridor, never a transition into E6.
function checkFriend(s){
 const floor=state(s).sublevel,cell=floor.cells.E6,friend=cell.occupant,night=workNight(s);
 if(cell.lastVisit?.night===night||friend?.id!=='npc:alia-guard-friend')return;
 const linked=!!friend.controlParasite?.embedded;
 cell.lastVisit={night,at:clock(s),from:'D',guard:friend.id,linked,
  secure:cell.indicator.secure,airflow:cell.indicator.airflow,
  observation:linked?'Alia pauses outside E6. Her sister watches her approach. There is little chance of surprising her here. Alia leaves the door sealed and takes the observation back to her desk.':'Alia checks on her sister through the sealed door.'};
}
// Alia checks the six indicators in D on the way through. These records stay
// off the public scene, the cash register and the player's inventory.
function checkCorridor(s){
 const floor=state(s).sublevel;
 for(const key of cells){
  const station=floor.cells[key],door=station.door;
  station.indicator={
   checkedAt:clock(s),occupied:!!station.occupant,
   airflow:station.ventilation.flowing,
   secure:!!(station.ventilation.slimeProof&&door.locked&&door.airtight&&door.watertight&&door.slimeProof&&station.deliverySlot.sealed),
   temperature:station.temperature,deliveryWaiting:station.deliverySlot.contents!=null
  };
 }
}
// One notebook entry per private work night. The chime pauses the work.
// No communication, cure, escape or other story outcome follows from study.
function resumeStudy(s){
 checkMonitor(s);
 const {office,cells}=state(s).sublevel,book=office.notebook,night=workNight(s);
 const visit=cells.E6.lastVisit;
 if(visit?.night===night&&book.lastRound?.night!==night){
  book.lastRound={night,checkedAt:visit.at,guard:visit.guard,
   note:visit.linked?'She sees me coming every time. I cannot count on the accident happening twice. How can I free her without hurting her?':'Checked on my sister.'};
 }
 if(book.current?.night===night&&office.computer?.night===night)return;
 const available=office.cylinders.filter(t=>t.occupant&&t.sealed);
 if(!available.length)return;
 const last=available.findIndex(t=>t.id===book.current?.cylinder);
 const continuing=book.current?.night===night&&last>=0&&available[last].occupant.id===book.current.subject;
 const sample=continuing?available[last]:available[(last+1)%available.length];
 if(!continuing){
  book.current={night,cylinder:sample.id,subject:sample.occupant.id,started:clock(s)};
  sample.lastStudiedAt=clock(s);
 }
 office.computer={night,subject:sample.occupant.id,source:'Stored extract',status:'Running',
  task:'Compare the recorded control signal with the extract test for clues to safe separation.'};
 book.current.scene='Alia sets her pencil down beside a line she has crossed out three times. She presses her palms to her eyes, then draws the notebook closer and looks back at the test on the monitor.';
}
function staffPath(from,to){
 if(!Object.hasOwn(layout,from)||!Object.hasOwn(layout,to))return null;
 const queue=[[from]],seen=new Set([from]);
 for(const path of queue){
  const here=path.at(-1);
  if(here===to)return path;
  for(const next of layout[here].links){
   if(seen.has(next)||layout[next].locked)continue;
   seen.add(next);queue.push([...path,next]);
  }
 }
 return null;
}
// Keep existing action durations. Intermediate staff rooms never become player locations.
function walkStaff(s,a,to){
 const path=staffPath(Object.hasOwn(layout,a.room)?a.room:entry,to);
 if(!path)throw Error('Staff route unavailable.');
 for(const room of path.slice(1)){
  a.room=room;
  if(room==='D')checkCorridor(s);
  C().recordWalk(s);
 }
 a.room=to;
}
const clock=s=>s.worldClock?.minutes??0;
const L=()=>get('./relationships','EpiRelationships');
const C=()=>get('./alia-capabilities','EpiAliaCapabilities');
const K=()=>get('../combat/kibbles-form','EpiKibblesForm');
const inside=s=>s.hub?.location===id&&s.world?.dailyNeeds?.inside===true;
const state=s=>{s.world||={};const q=s.world.dailyNeeds??={inside:false,room:entry};openStock(q);q.sublevel??=createSublevel();upgradeSublevel(q.sublevel);return q;};
const current=s=>s.world?.dailyNeeds?.conversion;
const locked=s=>current(s)?.voluntary===true;
const visit=s=>s.world?.dailyNeeds?.visit;
function regularPresent(s){
 // Presence follows the scheduled stop, regardless of whether a sale occurs.
 const b=s.world?.burkesSweets,t=b?.staff;
 return !!(t?.location===id&&t.enteredVenue&&b.bathroomRoutine?.workReturn?.stage==='daily-needs');
}
function customerPresent(s){
 if(regularPresent(s))return true;
 return Object.values(s.world||{}).some(a=>a?.location===id&&a.room===entry&&a.atRegister===true&&a!==s.world.alia&&!a.travel&&!a.outcome);
}
function friend(s){return (L().peek(s,'npc:alia')??0)>=75;}
function canVisit(s){
 return together(s)&&friend(s)&&!s.encounter?.active&&!state(s).request&&!customerPresent(s)&&K().capabilities(s).speech;
}
// A request opens a conversation. Only taking up Alia's invitation starts a first date.
const dating=()=>get('./dating-readiness','EpiDatingReadiness');
const firstDate=s=>L().peekRecord(s,'alia')?.memory?.aliaFirstDate;
const friendsOnly=s=>!!firstDate(s)?.friendsOnly;
function canAsk(s){
 return canVisit(s)&&!visit(s)?.paused&&!firstDate(s)&&dating().status(s,'alia',{readOnly:true}).eligible;
}
function invitationReply(s,row){
 const q=state(s);
 delete q.dateOffer;
 if(friendsOnly(s))return 'I’m happy to stay friends. You’re always welcome here.';
 if(visit(s)?.date)return 'We’re on one! Oh, I was hoping you’d noticed.';
 if(firstDate(s))return 'I remember our first date. Let’s just talk for a bit.';
 if(row.status!=='open-to-discussion')return 'I’d like to get to know you a little better first.';
 if(!canAsk(s))return 'Could we talk about that when it’s quiet at the counter?';
 q.dateOffer={player:L().player(s),id:row.id};
 return 'A date? With me? Oh. Yes, I’d like that. Could we stay here and trade stories? I like the shop best when it’s quiet.';
}
function offered(s){
 const offer=s.world?.dailyNeeds?.dateOffer;
 if(!offer||offer.player!==L().player(s))return false;
 const request=s.world?.datingReadiness?.requests?.[offer.player]?.['npc:alia'];
 return request?.id===offer.id&&request.status==='open-to-discussion'&&canAsk(s);
}
function declineDate(s){
 if(!offered(s))throw Error('There’s no invitation to set aside.');
 const offer=state(s).dateOffer;
 L().record(s,'alia').memory.aliaDeclinedOffer={requestId:offer.id,at:clock(s)};
 delete state(s).dateOffer;
 return {text:'Alia looks down, a little embarrassed. For a moment her smile falters. “Of course. We can just talk.” She gives you a little space.'};
}
// A normal goodbye closes one visit. Only an explicit decision changes later visits.
function canChooseFriendship(s){
 const v=visit(s);
 return !!firstDate(s)&&!friendsOnly(s)&&!!v&&v.player===L().player(s)&&!v.paused&&
  together(s)&&!customerPresent(s)&&!s.encounter?.active&&K().capabilities(s).speech;
}
function chooseFriendship(s){
 if(!canChooseFriendship(s))throw Error('Wait until you can speak with Alia together.');
 const back=roomC(s);
 L().record(s,'alia').memory.aliaFirstDate.friendsOnly={at:clock(s)};
 endVisit(s);
 return {text:'Alia goes quiet and glances down, her hair rippling faintly. “I was hoping for more,” she admits. “Thank you for telling me. I’d still like to be friends.” '+
  (back?'She walks you back to the sales floor. ':'')+'She gives you some space and goes back to work.'};
}
function beginDate(s){
 if(!offered(s))throw Error('Ask Alia about a first date while you’re together at the counter.');
 const q=state(s),offer=q.dateOffer;
 if(!visit(s))openVisit(s);
 const v=visit(s);
 v.date='shy';v.invitedToC=true;
 L().record(s,'alia').memory.aliaFirstDate={requestId:offer.id,started:clock(s),stage:v.date};
 delete q.dateOffer;
 return {text:'Alia smiles so eagerly that a ripple runs through her hair. She glances down at her hands. “I had a whole greeting ready. It was ‘Welcome to Daily Needs.’” She laughs, a little nervously. “I really didn’t think you’d be interested in me. I like you too. Quite a lot, actually.”'};
}
function dateStage(s){
 const v=visit(s);
 return v?.date&&v.player===L().player(s)&&!v.paused&&canVisit(s)?v.date:null;
}
const dateLines={
 shy:{action:'giveTime',next:'relaxing',text:'Alia takes a moment, then meets your eyes. “I’m sorry I’m so nervous. I can talk to anyone across this counter, but I’ve never done this before. I hope you’ll understand. I thought I’d spend my whole life on duty in the royal guard. I never imagined I’d be free to go on a first date. I’m very glad it’s with you.”'},
 relaxing:{action:'flirtBack',next:'open',text:'“You have a lovely smile. I’ve been trying to get another look at it since you came in.” Alia goes still. “That sounded less like surveillance in my head.” She laughs, and this time she holds your gaze.'},
 open:{action:'askChoice',next:'choice',text:'Alia’s smile softens. “Do you know what feels different? I like you because I chose to. Nobody made me feel this way.” She lets that sit for a moment. “And I get to sit here and tell you so.”'}
};
function dateReply(s,action){
 const line=dateLines[dateStage(s)];
 if(!line||line.action!==action)throw Error('That moment isn’t available.');
 visit(s).date=line.next;
 L().record(s,'alia').memory.aliaFirstDate.stage=line.next;
 return {text:line.text,minutes:get('./world-clock','EpiWorldClock').COSTS.dialogue};
}
// Public affection is available during a date or a later visit with that player.
function canShowAffection(s){
 const v=visit(s);
 if(!v||v.player!==L().player(s)||v.paused||!firstDate(s)||friendsOnly(s)||!friend(s)||customerPresent(s)||
    (!together(s)&&!atDoor(s))||s.encounter?.active||closed(s)||s.world?.priyaFlats?.active)return false;
 const caps=K().capabilities(s),Sleep=get('./sleeping-contact','EpiSleepingContact');
 return caps.posture==='humanoid'&&!Sleep.sleeping(s,v.player)&&!Sleep.sleeping(s,'npc:alia')&&
  dating().status(s,'alia',{readOnly:true}).eligible;
}
// A visit grants access to C only for the invited player. B remains a staff station.
function clearRoom(s){
 return !s.world.localPlayers?.some(p=>p.present&&p.space===id+':C'&&p.id!==L().player(s))&&
  !Object.values(s.world).some(a=>a!==s.world.alia&&a!==s.world.dailyNeeds&&a?.location===id&&a.room==='C'&&!a.travel);
}
function roomC(s){
 const v=visit(s);
 return inside(s)&&s.world.dailyNeeds.room==='C'&&v?.moment?.room==='C'&&
  v.player===L().player(s)&&friend(s)&&!!firstDate(s)&&!friendsOnly(s)&&available(s)&&!s.encounter?.active&&clearRoom(s);
}
function serving(s){return customerPresent(s)||visit(s)?.moment?.serviceUntil>clock(s);}
function canTakeBreak(s){
 return !!visit(s)?.invitedToC&&atCounter(s)&&canShowAffection(s)&&clearRoom(s);
}
function inPrivate(s){return roomC(s)&&canShowAffection(s);}
function takeBreak(s,rng){
 if(!canTakeBreak(s))throw Error('Alia needs to invite you back first.');
 permission(s,rng);
 const q=state(s);
 resetThread(s,q.visit);
 q.room='C';q.called=true;q.visit.moment={room:'C'};
 delete q.visit.invitedToC;
 sync(s);
 return {text:'Alia leads you past the register into Room C and closes the door. “There. Nobody watching us. I can still hear the chime from here.”'};
}
function declinePrivacy(s){
 if(!canTakeBreak(s))throw Error('There is no invitation to answer.');
 delete visit(s).invitedToC;
 visit(s).stayPublic=true;
 return {text:'Alia smiles. “Here is fine too.”'};
}
function waitService(s){
 if(!roomC(s)||!serving(s))throw Error('Alia is no longer away serving a customer.');
 return {minutes:1,text:'You wait a minute in Room C.'};
}
function finishBreak(s,rng){
 if(!roomC(s))throw Error('You are not visiting Room C.');
 permission(s,rng);
 state(s).room=entry;
 resetThread(s,visit(s));
 delete visit(s).moment;
 visit(s).stayPublic=true;
 sync(s);
 return {text:'You return to the sales floor. Alia is at the register.'};
}
function offerPrivacy(s){
 const v=visit(s);
 if(v&&!v.stayPublic&&atCounter(s))v.invitedToC=true;
}
function privateGesture(s,kind){
 if(!inPrivate(s)||!['embrace','shoulder'].includes(kind))throw Error('That needs a private moment together.');
 get('./bimbo-virus-policy','EpiBimboVirusPolicy').guardContact(s,'npc:alia',{consented:true,authoredNpcAllowance:true});
 L().record(s,'alia').memory.aliaLastGesture={kind,at:clock(s),space:id+':C'};
 return {minutes:1,text:kind==='embrace'?'Alia wraps her arms around you. This time she stays close a little longer before easing back with a smile.':'Alia leans in and rests her head on your shoulder. A slow ripple settles through her hair. “I like this.”'};
}
function answerKiss(s,yes,options){
 const m=visit(s)?.moment;
 if(!inPrivate(s)||!m.asking)throw Error('There is no current invitation for another kiss.');
 if(!yes){m.asking=false;return {text:'Alia smiles. “That was lovely. Let’s just stay here a moment.”'};}
 return get('./kissing','EpiKissing').request(s,{npcId:'npc:alia',technique:m.technique},options);
}
function kissPolicy(s,request){
 if(!canShowAffection(s))return {available:false,reason:'“Let’s save that for a little time together.”'};
 const technique=request?.technique;
 if(!['cheek','peck','unspecified'].includes(technique))
  return {available:false,reason:'“Just a quick kiss out here. A peck, or one on the cheek.”'};
 return {available:true,briefTechnique:technique==='cheek'?'cheek':'peck',afterBrief(s,entry,{rng=Math.random}){
  const cheek=entry.technique==='cheek';
  const gesture=cheek?'Alia leans in eagerly and kisses your cheek.':'Alia smiles and gives you a quick peck on the lips.';
  entry.giggled=rng()<0.3;
  entry.initiator='npc:alia';
  entry.tingle=true;
  let question='';
  if(inPrivate(s)){
   const m=visit(s).moment;
   if(!m.firstKiss){
    m.firstKiss=entry.id;m.technique=entry.technique;m.asking=true;
    question=' Still smiling, Alia lowers her eyes. “Could I… have another one?”';
   }else m.asking=false;
  }
  else offerPrivacy(s);
  return gesture+(entry.giggled?' She giggles, touching a fingertip to her lips. “There it is again. That little tingle!”':' She lingers over the tingle in her own lips, smiling to herself.')+question;
 }};
}
function briefContact(s,kind){
 if(!['holdHands','briefHug'].includes(kind)||!canShowAffection(s))throw Error('Alia is unavailable for that just now.');
 if(kind==='holdHands'&&!K().capabilities(s).manipulation)throw Error('This form cannot hold her hand.');
 get('./bimbo-virus-policy','EpiBimboVirusPolicy').guardContact(s,'npc:alia',{consented:true,authoredNpcAllowance:true});
 const record=L().record(s,'alia').memory;
 offerPrivacy(s);
 record.aliaLastGesture={kind,at:clock(s),space:get('./scene-presence','EpiScene').player(s)};
 return {text:kind==='holdHands'?'Alia shyly slips her hand into yours. Her fingers firm just enough to give yours a gentle squeeze before she lets go.':'Alia gives you a warm, brief hug, then eases back with a smile.'};
}
function openVisit(s){
 if(!canVisit(s)||visit(s))throw Error('Alia needs a quiet moment at the counter for a visit.');
 state(s).visit={player:L().player(s),after:s.hub.speechSequence||0};
 sync(s);
}
function startVisit(s){
 openVisit(s);
 const memory=L().record(s,'alia').memory.universalInteractions;
 const character=get('./alia-character','EpiAliaCharacter');
 const presentation=playerPresentation(s);
 const next=!otherListeners(s)&&character.detailsFor(memory,presentation).find(row=>row.askedAt==null&&!row.closed);
 if(next){
  visit(s).followUp=next.key;
  next.askedAt=clock(s);
  return {text:'Alia smiles. “'+character.detailLine(next.said,true)+'”'};
 }
 // An old topic label alone does not establish what the player shared.
 if(memory)delete memory.aliaFollowUp;
 return {text:'Alia smiles. “Stay a while. I’ve got time for a story.”'};
}
function atDoor(s){
 const v=visit(s);
 return !!v&&v.until>clock(s)&&!inside(s)&&s.hub?.location===id&&available(s)&&
  s.world.alia?.room==='outside'&&v.player===L().player(s)&&friend(s)&&!customerPresent(s)&&!s.encounter?.active;
}
function stepOutside(s,rng){
 const v=visit(s);
 if(!v||v.moment||v.date||!canVisit(s)||v.player!==L().player(s)||v.paused)throw Error('Alia is unavailable for a doorstep chat.');
 permission(s,rng);
 const q=state(s),a=s.world.alia;
 if(cautious(s)){putDownBasket(s);touch(s,'departure');}
 q.inside=false;q.called=false;v.until=clock(s)+11;
 a.room='outside';a.activity='Chatting by the Daily Needs entrance';C().recordWalk(s);
 return {minutes:1,text:cautious(s)?'Alia joins you outside, smiling from the other end of the storefront.':'Alia steps outside with you. “Just here, where I can see the door.”'};
}
function endVisit(s){
 if(!visit(s))throw Error('There is no visit to finish.');
 const date=visit(s).date;
 state(s).room=entry;
 delete state(s).visit;delete state(s).dateOffer;
 sync(s);
 if(date)return {text:'Alia smiles. “I’m glad you asked me.” She turns back to the counter.'};
 return {text:'Alia smiles. “Thanks for the company.” She gets back to work.'};
}
function resetThread(s,v){
 v.after=s.hub.speechSequence||0;
 delete v.bookmark;delete v.resumed;delete v.followUp;
 v.paused=false;
}
function pauseThread(s,v,busy,room){
 if(busy&&!v.paused){
  // Keep only the event reference. A missing or expired event cannot be reconstructed.
  const last=(s.world.localSpeech||[]).slice().reverse().find(e=>e.id>v.after&&e.space===id+':'+room&&e.playerId===v.player);
  v.bookmark=last?.id;v.paused=true;delete v.resumed;
  if(v.moment)v.moment.asking=false;
 }else if(!busy&&v.paused){
  v.paused=false;v.after=v.resumed=s.hub.speechSequence||0;
 }
}
function otherListeners(s){
 const player=L().player(s);
 return get('./scene-presence','EpiScene').listeners(s).some(e=>e.id!=='npc:alia'&&e.id!==player);
}
function callback(s,v,room){
 if(!v.bookmark||v.paused||otherListeners(s)||v.player!==L().player(s)||v.resumed!==(s.hub.speechSequence||0))return '';
 const e=(s.world.localSpeech||[]).find(row=>row.id===v.bookmark);
 if(!e||e.space!==id+':'+room||e.playerId!==v.player||e.presentationKey!==playerPresentation(s)||e.directedTo!=='npc:alia')return '';
 const heard=get('./scene-presence','EpiScene').heard(s,e,'npc:alia');
 return heard?.understands?characterRules().callback(heard.text):'';
}
function updateVisit(s,a){
 const v=visit(s);
 if(roomC(s))return pauseThread(s,v,serving(s),'C');
 if(s.world.dailyNeeds?.room==='C')state(s).room=entry;
 if(!v||atDoor(s))return;
 if(v.moment){resetThread(s,v);delete v.moment;}
 if(v.until||!together(s)||!friend(s)||v.player!==L().player(s)||s.encounter?.active){
  delete state(s).visit;return;
 }
 pauseThread(s,v,customerPresent(s),'A');
}
// Expose only the visible circumstances. The bookmark is rendered locally, never sent as a prompt.
function dialogueContext(s){
 const q=s.world?.dailyNeeds,v=q?.visit;
 if(onLowerFloor(s)||!q||s.hub?.location!==id||(!q.inside&&!v?.until))return null;
 const active=v&&v.player===L().player(s);
 if(q.room==='C'&&(!active||!roomC(s)))return null;
 const place=q.room==='C'?'private':q.inside?'counter':'doorstep';
 const paused=!!v?.paused||serving(s);
 const status=paused?'serving':!active?'checkout':v.resumed===(s.hub.speechSequence||0)?'resumed':'visiting';
 const scene={place,status,shared:otherListeners(s)};
 if(cautious(s)||regularCare(s)||otherCarrier(s))scene.service='Warm greeting from a distance. Use the payment tray, avoid touch and clean shared surfaces discreetly. Never speculate about the reason.';
 return scene;
}
function visitLine(s){
 const v=visit(s);
 if(!v||v.player!==L().player(s))return '';
 const back=roomC(s);
 if(atDoor(s))return 'Alia is beside the shop entrance.';
 if(back&&serving(s))return '“Give me a moment.” Alia has stepped out to Register B to serve a customer in Room A. You have Room C to yourself.';
 if(!together(s))return '';
 if(v.paused||customerPresent(s))return 'Alia gives you a quick, apologetic smile. “Hold that thought. Let me take care of this customer.”';
 if(v.resumed===(s.hub.speechSequence||0)){
  const words=callback(s,v,back?'C':'A');
  const lead=back?'Alia closes the door softly behind her. She settles beside you in Room C.':'Alia turns back to you, a ripple running through her dark teal hair.';
  return lead+(words?' “You were saying, ‘'+words+'’ Go on, I’m listening.”':' “Now, where were we?”');
 }
 if(back)return 'Alia is beside you in Room C, out of sight of the sales floor.';
 if(v.date)return 'Your first date with Alia · Daily Needs';
 return 'Alia is keeping you company at the counter.';
}
// The shop owns both bins. Only counted, available reserve units can refill a shelf.
const validCount=n=>Number.isSafeInteger(n)&&n>=0;
function counts(bin){
 return Object.fromEntries(Object.entries(bin||{}).filter(([key,n])=>/^[a-z][a-z0-9-]*$/.test(key)&&validCount(n)));
}
// Units are sale packages. The original bar and drink keys name the first
// flavor so older saved stock is counted once, including an explicit zero.
const products=[];
function addStockLine(id,name,category,display,reserve=0,servings=1){
 products.push(Object.freeze({id,name,category,display,reserve,servings,
  reserveRoom:category==='Domestic androids'?'C':null}));
}
for(const [base,name,flavors] of [
 ['energy-drink','Second Wind',['Citrus Rush','Black Cherry','Tropical Lime']],
 ['energy-bar','Trail Spark',['Cocoa Espresso','Honey Oat','Peanut Crunch']],
 ['jerky','Ridgeway jerky',['Original Smoke','Peppered','Teriyaki']],
 ['protein-bar','Trail Pack',['Chocolate Almond','Vanilla Cashew','Cranberry Oat']]
]){
 flavors.forEach((flavor,i)=>addStockLine(i?base+'-'+flavor.toLowerCase().replaceAll(' ','-'):base,name+' · '+flavor,'Restoratives',50));
}
for(const flavor of ['Cool Mint','Lemon Berry']){
 for(const size of [1,5,10])addStockLine('bladder-chew-'+flavor.toLowerCase().replace(' ','-')+'-'+size,
  'Easy Trek · '+flavor+' · '+(size===1?'single':size+'-pack'),'Restoratives',50,0,size);
}
addStockLine('pocket-relief','Pocket Relief kit','Restoratives',50);
for(const [id,name] of Object.entries({'mini-vibrator':'Mini vibrator','wand-massager':'Wand massager','personal-sleeve':'Personal sleeve','vibrating-ring':'Vibrating ring'})){
 addStockLine(id,name,'Personal devices',20);
}
// Proposed counts retained for the other two categories. Tablets stay behind B.
for(const label of ['Everyday','Sensitive','Long-lasting'])addStockLine('lubricant-'+label.toLowerCase(),label+' lubricant','Lubricants',4,8,6);
for(const name of ['Spark','Settle'])addStockLine('tablet-'+name.toLowerCase(),name+' tablet','Behind Register B',6,12);
for(const model of ['Male','Female'])addStockLine('homehand-'+model.toLowerCase(),'Homehand Mk II · '+model,'Domestic androids',1,1);
const catalogue=Object.freeze(Object.fromEntries(products.map(p=>[p.id,p])));
function openStock(q){
 if(q.openingStockVersion)return;
 q.stock??={};q.reserveStock??={};
 for(const p of products){
  // Respect an existing bin or legacy quantity. Never refill it on load.
  if(Object.hasOwn(q.stock,p.id)||Object.hasOwn(q.reserveStock,p.id))continue;
  q.stock[p.id]=p.display;
  if(p.reserve)q.reserveStock[p.id]=p.reserve;
 }
 q.openingStockVersion=1;
}
// Check on hand plus outstanding units. Separate next-day batches can overlap
// when a new line runs low before the previous morning's delivery arrives.
function orderStock(q,at,weekly=false){
 if(weekly&&q.lastWeeklyAt>=at)return;
 const due=(Math.floor(at/1440)+1)*1440+660;
 const pending=Object.values(q.pendingOrders||{});
 const units={};
 for(const p of products){
  const shelf=q.stock[p.id]??0,back=q.reserveStock[p.id]??0;
  if(!validCount(shelf)||!validCount(back))continue;
  const target=p.display+p.reserve;
  const inbound=pending.reduce((n,o)=>n+(o.units[p.id]||0),0);
  const covered=shelf+back+inbound;
  if(covered>=target||(!weekly&&2*covered>target))continue;
  units[p.id]=target-covered;
 }
 if(weekly)q.lastWeeklyAt=at;
 if(!Object.keys(units).length)return;
 const batch=(q.pendingOrders??={})[due]??={due,units:{}};
 for(const [key,n] of Object.entries(units))batch.units[key]=(batch.units[key]||0)+n;
 q.lastOrder={at,due,reason:weekly?'weekly':'half-stock',units};
}
function receiveStock(q,at){
 const batch=q.pendingOrders?.[at];
 if(!batch||batch.due!==at||q.lastDelivery?.at>=at)return;
 const units=counts(batch.units);
 for(const [key,n] of Object.entries(units)){
  const prior=q.reserveStock[key]??0;
  if(!Object.hasOwn(catalogue,key)||!validCount(prior)||!validCount(prior+n))return;
 }
 for(const [key,n] of Object.entries(units))q.reserveStock[key]=(q.reserveStock[key]??0)+n;
 q.lastDelivery={at,units};
 delete q.pendingOrders[at];
}
function countStock(q,at){
 const day=Math.floor(at/1440);
 if(q.lastCount?.day===day)return;
 q.lastCount={day,at,shelves:counts(q.stock),reserve:counts(q.reserveStock)};
}
function restock(q,at){
 const moved={};
 for(const [key,units] of Object.entries(counts(q.reserveStock))){
  const current=q.stock?.[key]??0;
  if(!units||!validCount(current)||!validCount(current+units))continue;
  const limit=catalogue[key]?.display??Infinity;
  const transfer=Math.min(units,limit-current);
  if(transfer<=0)continue;
  q.stock||={};
  q.stock[key]=current+transfer;
  q.reserveStock[key]=units-transfer;
  moved[key]=transfer;
 }
 if(Object.keys(moved).length)q.lastRestock={at,moved};
}
// A time skip can cross both work windows without rendering at either boundary.
function tick(s,from){
 const now=clock(s);
 if(!Number.isSafeInteger(from)||now<=from)return;
 const a=s.world?.alia;
 if(!a&&!s.world?.dailyNeeds&&!customerPresent(s))return;
 if(!a){
  const worker=C().state(s);
  worker.location=id;worker.aqueousMarker='guard:alia';
 }
 const q=state(s);
 get('./daily-needs-retail','EpiDailyRetail').settle(s);
 const free=available(s)&&!s.encounter?.active&&!inside(s)&&!atDoor(s)&&!customerPresent(s);
 orderStock(q,from);
 // Day zero is Monday. Process crossed events in order, including long trips.
 for(let day=Math.floor(from/1440);day<=Math.floor(now/1440);day++){
  const dawn=day*1440+360,open=dawn+60,dispatch=day*1440+660;
  if(free&&from<dawn&&now>=dawn&&!(q.privateUntil>dawn))countStock(q,dawn);
  if(free&&from<open&&now>=open&&!(q.privateUntil>open))restock(q,open);
  if(from<dispatch&&now>=dispatch){
   receiveStock(q,dispatch);
   if(day%7===1)orderStock(q,dispatch,true);
   if(free&&!(q.privateUntil>dispatch))restock(q,dispatch);
  }
 }
 const v=visit(s),wasPaused=!!v?.paused;
 sync(s);
 // The durable feed carries no private speech. Only a real change during this visit emits a cue.
 if(!v||visit(s)!==v||v.player!==L().player(s)||wasPaused===!!v.paused)return;
 if(v.moment?.room==='C')return v.paused?
  'The chime sounds. Alia steps out and draws the door shut behind her.':
  'The door clicks softly. Alia slips back in with a smile.';
 return v.paused?'Alia gives you an apologetic nod and turns to the next customer.':
  'Alia turns back to you. “Thanks for waiting.”';
}
function afterSale(s){
 const q=state(s);
 orderStock(q,clock(s));
 restock(q,clock(s));
}
function registerLine(s){
 if(!atCounter(s))return '';
 if(regularPresent(s))return 'Alia smiles at the familiar customer. “Good to see you. Just point if you like.”'+(regularCare(s)?' She stays well back and slides the payment tray within reach.':'');
 if(otherCarrier(s))return 'Alia greets the customer with a smile from the far side of the counter and sets out the payment tray.';
 if(customerPresent(s))return 'Alia lowers her voice for the customer at the register.';
 return cautious(s)?trayLine:'Alia is at the register.';
}
// Staff-only rooms never appear in public scene presence.
function betweenCustomers(s,a){
 const hour=Math.floor(clock(s)%1440/60);
 const stock=hour===6,lab=quiet(s)&&!stock;
 const room=lab?'F':'A';
 if(a.room!==room){
  // Replenish at the staff barrel before returning to work.
  walkStaff(s,a,'C');replenishAtBarrel(s,a);
  if(!lab)walkStaff(s,a,room);
 }
 if(lab){
  const e6=state(s).sublevel.cells.E6;
  // A time jump may leave Alia in F across two different work nights.
  if(e6.occupant?.id==='npc:alia-guard-friend'&&e6.lastVisit?.night!==workNight(s)){
   walkStaff(s,a,'D');
   checkFriend(s);
  }
  if(a.room!=='F')walkStaff(s,a,'F');
 }
 if(stock)countStock(state(s),clock(s));
 else if(!lab)restock(state(s),clock(s));
 else resumeStudy(s);
 a.activity=lab?'Private work':stock?'Checking stock and straightening shelves':'Restocking between customers';
}
function sync(s){
 if(s.world?.dailyNeeds)orderStock(state(s),clock(s));
 if(s.encounter?.active)syncGuardCombat(s);
 const a=s.world?.alia;
 if(!a)return;
 const q=s.world.dailyNeeds;
 if(q){
  if(otherCarrier(s)){
   if(!q.guestAtCounter){q.guestAtCounter=true;touch(s,'guest');}
  }else if(q.guestAtCounter){
   delete q.guestAtCounter;
   touch(s,'departure');
  }
 }
 updateVisit(s,a);
 if(s.world.dailyNeeds?.dateOffer&&(!atCounter(s)||!friend(s)||s.encounter?.active))delete s.world.dailyNeeds.dateOffer;
 if(atDoor(s)){C().syncGuard(s,get('./scene-presence','EpiScene'));return;}
 if(a.location!==id){if(a.guardBelongings)C().syncGuard(s,null);return;}
 if(!available(s)||s.encounter?.active){
  C().syncGuard(s,available(s)?get('./scene-presence','EpiScene'):null);
  return;
 }
 if(roomC(s)&&!serving(s)){
  if(a.room!=='C')walkStaff(s,a,'C');
  a.activity='Spending time together in Room C';
 }else if(atCounter(s)||roomC(s)||customerPresent(s)){
  if(a.room!=='B')staffRegister(s);
  finishWiping(s);
  a.activity=visit(s)&&!visit(s).paused?'Visiting with a friend at the register':'Serving at the register';
 }else {
  if(s.world.dailyNeeds?.counterCare?.pending){staffRegister(s);finishWiping(s);}
  betweenCustomers(s,a);
 }
 C().syncGuard(s,get('./scene-presence','EpiScene'));
}
// Five game minutes per field. Use the saved start time for live ticks, jumps
// and older in-progress saves alike. Never overwrite the human reconstruction.
const minutes=120;
const stages=[
 ['footSize','Feet','A cool blue line runs from your heels to the tips of your toes. The soles spread against the floor, then lift into the same gentle arches as Alia’s.'],
 ['legs','Legs','The blue climbs your shins, pools briefly at your knees and sweeps up your thighs. Long, strong legs take shape beneath you.'],
 ['hips','Hips','Your hips widen into a rounded curve. You feel your weight shift until it rests evenly over both feet.'],
 ['buttocks','Seat','The change travels around the backs of your hips. The gel there fills out and firms, holding its new contour.'],
 ['waist','Waist','The current circles your middle and draws inward, leaving a smooth, lightly toned waist.'],
 ['chest','Chest','A slow swell passes up your rib cage. Your chest settles into the same full, rounded proportions as Alia’s.'],
 ['back','Back and shoulders','The last tension leaves your spine. Your back straightens and your shoulders settle into the easy slope of a guard standing at ease.'],
 ['arms','Arms','Two streams curl over your shoulders and run down your arms. Light passes through the long, gently defined contours they leave behind.'],
 ['hands','Hands','The streams meet in your palms. Each hand takes shape in clear aqua gel, the edges nearly transparent.'],
 ['fingers','Fingers','Fine threads of teal outline your fingers. Each one lengthens and ends in a small, firm tip.'],
 ['voice','Neck and voice','A low vibration rises through your throat. You can feel the liquid resonance of Alia’s contralto, though you still cannot speak.'],
 ['face','Face','A soft pressure traces your jaw, tapers your chin and rises to the high cheekbones of a familiar heart-shaped face.'],
 ['ears','Ears','The sounds of the shop grow clearer as the rims of your ears draw up into delicate points.'],
 ['eyes','Eyes','For a heartbeat the room glows gold. The light clears, leaving a ring of luminous amber in each iris.'],
 ['hair','Hair','At your crown the current turns dark teal. Thick waves of translucent slime unfurl down to the small of your back.'],
 ['skin','Skin','The last boundaries between the currents fade. A single, unbroken surface of clear aqua slime catches the light from the doorway.'],
 ['tail','Lower spine','A ripple runs to the base of your spine and stops there. The smooth line of your back ends just where Alia’s does.'],
 ['genitalAnatomy','Anatomy','A deeper shift settles low in your body as your anatomy takes the female form shared by the Royal Slime Guards.'],
 ['gender','Guard form','You recognize the female figure in the shifting reflection as your own. For a moment you and Alia look like twins.'],
 ['scent','Scent','A faint mineral scent reaches you, like rain on stone. This time it rises from your own skin.'],
 ['height','Height','Your view of the doorway settles level with Alia’s. You now stand five feet seven inches tall.'],
 ['weight','Weight','A last current redistributes your weight from head to heel. You feel all 146 pounds settle over your feet.'],
 ['build','Build','Your limbs and torso come into balance. Holding that tall, athletic guard’s stance feels effortless.'],
 ['age','Age','The last traces of change reach every part of you. Your body settles at twenty-five, the same age as Alia. You are a Royal Slime Guard.']
];
function guardAppearance(){
 const profile=get('./appearance-catalog','EpiAppearanceCatalog').get('npc:alia');
 profile.answers.skin.markings=[{kind:'None'}];
 const skin=get('./appearance-template','EpiAppearanceTemplate').describe(profile,'skin');
 return {...profile.appearance,skin,species:'Royal slime guard'};
}
function elapsed(s){
 return Math.max(0,Math.min(minutes,clock(s)-current(s).started));
}
function completeProcess(p){
 return p?.encased!==false&&p?.internal&&p.external&&p.oxygenSupplied&&
  ['mouth','nose','ears','existing-injury-sites'].every(site=>p.entry?.includes(site));
}
function progress(s){
 const c=current(s);
 if(!locked(s))return null;
 const time=elapsed(s),target=guardAppearance(),remaining=minutes-time;
 const changes=stages.slice(0,Math.floor(time/5)).map(([field,label,text],i)=>({
  field,label,text,minute:5*(i+1),value:target[field]
 }));
 const next=stages[changes.length];
 const process=c.process||{};
 let ready=false;
 if(!remaining&&inside(s)&&c.player===L().player(s)&&!guardRecord(s)&&completeProcess(process)){
  const live=get('./current-appearance','EpiCurrentAppearance').current(s);
  ready=changes.length===Object.keys(target).length-1&&changes.every(({field,value})=>value!=null&&live[field]===value)&&live.species===target.species;
 }
 return {remaining,elapsed:time,ready,changes,nextIn:next?5*(changes.length+1)-time:0,
  notice:ready?'You feel the boundary between your own form and Alia’s. You can separate yourself from her now.':'',
  encased:process.encased??process.external,oxygenSupplied:process.oxygenSupplied,internal:process.internal,external:process.external,
  speech:false,walking:false};
}
function closed(s){return locked(s)||s.world?.dailyNeeds?.privateUntil>clock(s);}
function quiet(s){const hour=Math.floor(clock(s)%1440/60);return hour<7||hour>=19;}
function available(s){
 const a=s.world?.alia;
 return !closed(s)&&(!a?.location||a.location===id)&&!a?.travel&&!a?.outcome;
}
function atCounter(s){return inside(s)&&s.world.dailyNeeds.room===entry&&available(s)&&(!quiet(s)||s.world.dailyNeeds.called===true);}
function together(s){return !onLowerFloor(s)&&(atCounter(s)||(roomC(s)&&!serving(s)&&s.world.alia?.room==='C'));}
function availability(s){
 return get('./business-availability','EpiBusinessAvailability').evaluate({name:id,scheduledOpen:true,closed:closed(s),staff:[{present:available(s),working:available(s)}]});
}
function staffRegister(s){
 const a=C().state(s);
 walkStaff(s,a,'B');
 a.location=id;a.activity='Serving at the register';
 finishWiping(s);
 C().syncGuard(s,get('./scene-presence','EpiScene'));
}
function serveRegular(s){
 if(!regularPresent(s)||!available(s)||s.encounter?.active)return false;
 staffRegister(s);
 return true;
}
function attend(s){
 staffRegister(s);
 L().meet(s,'alia','Alia');
}
function permission(s,rng){
 get('./clinical-sedation','EpiClinicalSedation').assertAwake(s);
 if(s.encounter?.active||locked(s)||!K().capabilities(s).walking)throw Error('Movement unavailable.');
 const r=get('./form-minds','EpiFormMinds').allowActivity(s,'move',rng);
 if(!r.allowed)throw Error(r.messages.join(' ')||'Movement unavailable.');
}
function enter(s,rng){
 if(s.hub?.location!==id||inside(s))throw Error('Use the Daily Needs entrance.');
 get('./business-availability','EpiBusinessAvailability').requireEntry(availability(s));
 permission(s,rng);const q=state(s);q.enteredAfter=s.hub.speechSequence||0;delete q.visit;delete q.dateOffer;q.inside=true;q.room=entry;q.called=false;delete q.sharedMeal;delete q.request;
 const a=C().state(s);a.location=id;a.aqueousMarker='guard:alia';
 const familiar=!!L().peekRecord(s,'alia')?.encountered;
 if(!quiet(s))attend(s);
 else if(customerPresent(s))staffRegister(s);
 else betweenCustomers(s,a);
 recordFloor(s,'entry');
 const greeting=customerPresent(s)?'Alia catches your eye and nods while she finishes with a customer.':
  quiet(s)?'The counter is quiet. A small chime sits within reach.':
  familiar?'Alia looks up, her amber eyes brightening. “Oh, good. You’re back!”':
  'A ripple runs through the shopkeeper’s dark teal hair as she smiles. “Welcome to Daily Needs. I’m Alia.”';
 const care=atCounter(s)&&!customerPresent(s)&&cautious(s)?' She stays well back, her hands firming into gel. Once you’re clear of the door she folds two wet wipes together and cleans the handle.':'';
 return {minutes:1,text:'You enter Daily Needs. The wraparound counter at Register B is visible from every aisle. '+greeting+care};
}
function leave(s,rng){
 if(!inside(s)||locked(s))throw Error('You cannot leave right now.');
 permission(s,rng);const q=state(s);
 const count=Object.values(q.basket?.items||{}).reduce((a,n)=>a+n,0);
 recordFloor(s,count?'basket left behind':'departure',count);
 if(q.basket)get('./daily-needs-retail','EpiDailyRetail').clear(s);delete q.visit;delete q.dateOffer;q.inside=false;q.room=entry;q.called=false;delete q.request;
 if(available(s)){
  const a=C().state(s),returning=a.room==='B';
  if(customerPresent(s))staffRegister(s);else betweenCustomers(s,a);
  C().syncGuard(s,get('./scene-presence','EpiScene'));
  if(returning&&!q.sharedMeal)privateBar(s,a,rng);
  delete q.sharedMeal;
 }
 return {minutes:1,text:'You step outside Daily Needs.'+(cautious(s)&&!q.counterCare?.pending&&q.counterCare?.last?.at===clock(s)?
  ' Alia waves goodbye, then doubles up her wet wipes and cleans '+(count?'the basket, the returned goods and ':'')+'the door handle.':'')};
}
function ring(s){
 if(!inside(s)||locked(s))throw Error('Use the chime on the sales floor.');
 if(!available(s))return {text:'Checkout is temporarily closed.'};
 if(roomC(s)){
  visit(s).moment.serviceUntil=clock(s)+1;
  sync(s);
  return {text:'The counter chime sounds. Alia slips out to the register.'};
 }
 if(atCounter(s)){attend(s);return {text:cautious(s)?trayLine:'Alia is already at the register.'};}
 if(!K().capabilities(s).manipulation)throw Error('You cannot reach the chime in this form.');
 const familiar=!!L().peekRecord(s,'alia')?.encountered;
 recordFloor(s,'chime');state(s).called=true;attend(s);
 if(cautious(s))return {minutes:1,text:'The chime rings. Alia waves from behind the counter. “'+(familiar?'Good to see you again!':'Hi, I’m Alia!')+' Just leave the coins in the tray, please.” She folds two wet wipes together and wipes the button once you step away.'};
 return {minutes:1,text:'The chime rings. Alia returns to the register with a smile. '+(familiar?'“There you are. What can I get you?”':'“Hello! I’m Alia. What can I do for you?”')};
}
// Independent of friendship visits, dating and access to C.
const conversionThreshold=50;
function eligible(s){
 return !cautious(s)&&atCounter(s)&&!customerPresent(s)&&!visit(s)&&!guardRecord(s)&&!s.encounter?.active&&!s.activeForm&&!s.form?.id&&
  !s.world?.priyaFlats?.active&&!s.world?.priyaCat?.active&&!s.erinRestoration?.stage&&
  (L().peek(s,'npc:alia')??0)>=conversionThreshold;
}
function volunteer(s){
 if(!eligible(s))throw Error('That private request is unavailable.');
 delete state(s).dateOffer;
 state(s).request={player:L().player(s)};
 return {text:'Alia listens to your request and gives you time to decide.'};
}
function cancel(s){if(!locked(s))delete state(s).request;return {text:'You set the request aside.'};}
function begin(s){
 if(!eligible(s)||!state(s).request||state(s).request.player!==L().player(s))throw Error('A current request from this player is required.');
 const q=state(s);
 // [explicit] Private conversion. Only the separate player confirmation reaches this point.
 q.conversion={voluntary:true,player:q.request.player,started:clock(s),
  process:{encased:true,external:true,internal:true,entry:['mouth','nose','ears','existing-injury-sites'],oxygenSupplied:true}};
 delete q.request;q.called=false;
 const a=C().state(s);a.activity='Unavailable';walkStaff(s,a,'C');
 return {text:'Checkout is temporarily closed.'};
}
function separate(s){
 const c=current(s);
 if(!inside(s)||!progress(s)?.ready||c.player!==L().player(s)||guardRecord(s))throw Error('Separation unavailable.');
 // [explicit] Finish both phases together. The player keeps a distinct identity.
 const q=state(s);
 q.guard={...guardDefaults(),marker:'royal-guard:'+c.player,completed:c.started+minutes,lastWaterAt:clock(s)};
 delete q.conversion;
 q.called=true;attend(s);
 return {text:'You slip free of Alia. You’re a Royal Slime Guard, with a distinct identity of your own.\n\n'+briefing};
}
// Guard identity is independent of guard training. Earlier saves have a marker and completion time.
const waterInterval=360;
function guardRecord(s){
 const g=s.world?.dailyNeeds?.guard;
 if(!g||g.marker!=='royal-guard:'+L().player(s))return null;
 return g.origin?g:{...guardDefaults(),...g};
}
// Reference 96 keeps its stable save key. Sell this as one on-site service.
// Honour any configured closure or stock limit without seeding shop inventory.
const reconstructionService=Object.freeze({
 id:'biomatter-reconstruction-kit',name:'Biomatter Reconstruction Kit',venue:'Nip Tiht Cosmetics',reference:96,priceGold:5000,
 description:'Rebuild your original human body, including its organs. Each treatment leaves one vial of your own royal slime.'
});
function guard(s){
 const g=guardRecord(s);
 return g?.bodyState==='human'?null:g;
}
function untransformed(s){
 return !s.activeForm&&!s.form?.id&&!s.world?.priyaFlats?.active&&!s.world?.priyaCat?.active&&!s.erinRestoration?.stage;
}
function atCosmetics(s){
 return get('./hub-world','EpiHubWorld').node(s.hub?.location)?.number===reconstructionService.reference;
}
function bodyChangeReady(s){
 if(locked(s)||!untransformed(s)||s.encounter?.active||s.hub?.travel||s.travel?.active||
    get('./sleeping-contact','EpiSleepingContact').sleeping(s,L().player(s)))return false;
 const caps=K().capabilities(s);
 return caps.manipulation&&caps.posture==='humanoid'&&
  (s.encounter?.outcome?.mastery||!Object.values(s.encounter?.anatomy?.coverage||{}).some(n=>n>0));
}
function reconstructionOffer(s){
 if(!atCosmetics(s)||!inGuardBody(s))return null;
 const shop=s.world?.nipTiht,offer=shop?.services?.[reconstructionService.id];
 const price=reconstructionService.priceGold;
 if(shop?.open===false||(offer&&(!Number.isSafeInteger(offer.stock)||offer.stock<1)))return {reason:'Service unavailable.'};
 if(!bodyChangeReady(s)||!get('./bimbo-virus-base-lock','EpiBimboVirusBaseLock').canRestore(s))return {reason:'Reconstruction is unavailable in your current condition.'};
 if(!Number.isFinite(s.gold)||s.gold<price)return {reason:'Requires '+price.toLocaleString('en-US')+' gold.'};
 return {price,token:JSON.stringify([s.slot,guard(s).marker,guard(s).reconstructions||0,price])};
}
function reconstruct(s,token){
 const offer=reconstructionOffer(s);
 if(!offer?.token||offer.token!==token)throw Error('A current paid reconstruction offer at Nip Tiht Cosmetics is required.');
 const g=guard(s),owner=L().player(s),shop=s.world.nipTiht||{},n=(g.reconstructions||0)+1;
 const id='royal-slime-vial:'+owner+':'+n;
 if(Object.hasOwn(s.inventory||{},id)||Object.hasOwn(s.itemDefinitions||{},id)||Object.hasOwn(shop.receipts||{},id))throw Error('This reconstruction has already been recorded.');
 const receipt={owner,service:reconstructionService.id,location:96,at:clock(s),priceGold:offer.price,vialId:id};
 const vial={id,name:'Royal slime vial',owner,bound:true,consumable:true,marker:g.marker,source:receipt.service};
 // The base appearance stays on the player. This transition switches the
 // underlying anatomy as well as the visible body and its capabilities.
 s.gold-=offer.price;
 s.world.nipTiht=shop;
 if(shop.services?.[receipt.service])shop.services[receipt.service].stock--;
 (shop.receipts||={})[id]=receipt;
 (s.inventory||={})[id]=1;
 (s.itemDefinitions||={})[id]=vial;
 state(s).guard={...g,bodyState:'human',reconstructions:n,vialId:id};
 return {text:'You pay 5,000 gold. The kit rebuilds your human body. You feel your heartbeat and draw a breath. You keep a vial of your own royal slime.',vialId:id};
}
function returnVial(s){
 const g=guardRecord(s);
 if(g?.bodyState!=='human'||!g.vialId)return null;
 const id=g.vialId,item=s.itemDefinitions?.[id],owner=L().player(s),r=s.world?.nipTiht?.receipts?.[id];
 if(s.inventory?.[id]!==1||item?.id!==id||item.owner!==owner||item.marker!==g.marker||
    item.source!==reconstructionService.id||r?.service!==item.source||r.owner!==owner||r.vialId!==id||r.consumedAt!=null)return null;
 return {id,name:item.name,minutes:get('./player-clothing','EpiPlayerClothing').equipMinutes};
}
function consumeVial(s,id){
 const item=returnVial(s);
 if(!item||item.id!==id||!bodyChangeReady(s))throw Error('You need your own sealed vial and a free action in your human body.');
 const g={...guardRecord(s),bodyState:'guard',lastWaterAt:clock(s)+item.minutes};
 delete g.vialId;
 s.world.nipTiht.receipts[id].consumedAt=clock(s);
 delete s.inventory[id];delete s.itemDefinitions[id];
 state(s).guard=g;
 return {minutes:item.minutes,text:'You drink your vial. Your own Royal Slime Guard form returns, with its training intact. Returning to human form requires another Biomatter Reconstruction Kit.'};
}
function guardDefaults(){
 return {bodyState:'guard',origin:'asexual-twinning',form:'Royal slime guard',female:true,removalScar:false,
  training:{solidification:false,selectiveSoftening:false,weapons:false},
  controlParasite:false,queenLink:false};
}
function inGuardBody(s){
 return !!guard(s)&&!s.activeForm&&!s.form?.id&&!s.world?.priyaFlats?.active&&!s.world?.priyaCat?.active;
}
function body(s,base){
 if(!locked(s))return inGuardBody(s)?guardAppearance():base;
 if(current(s).player!==L().player(s))return base;
 const time=elapsed(s),target=guardAppearance();
 if(time===minutes)return target;
 const live={...base};
 for(const [field] of stages.slice(0,Math.floor(time/5)))live[field]=target[field];
 return live;
}
// The lesson belongs to this guard identity. Equipment is projected onto combat
// units only. No object is granted to the bag, trade, shop or storage systems.
const lesson='“Firm your hand. Now let just one spot go soft. On a Dodge, let a physical blow pass through that spot. Keep the rest firm. That won’t stop a mental attack.”\n\n'+
 '“To recover, use the move for your fighting style. Defensive Posture restores 12 Stamina, Focus Mind restores 12 Resolve, and Clear Mind restores 6 of each. They cost you your reaction that turn.”\n\n'+
 '“Your spear and shield are already equipped, hidden until you call them. Both hands stay free. In combat, use one Minor action for each summon. Clench your right fist. Let the flow run both ways until all six feet harden into metal. That gives you +3 on physical attack rolls. For the shield, raise your left forearm and focus. Bracers first, then let the shield ripple out and set. While it’s up, a physical attack that needed a 14 to hit you now needs a 16.”';
function trained(s){
 const t=guard(s)?.training;
 return inGuardBody(s)&&t?.solidification===true&&t.selectiveSoftening===true&&t.weapons===true;
}
function canTrain(s){
 return inGuardBody(s)&&!trained(s)&&!locked(s)&&!s.encounter?.active&&atCounter(s)&&
  !customerPresent(s)&&!visit(s)&&!s.erinRestoration?.stage;
}
function trainGuard(s){
 if(!canTrain(s))throw Error('Meet Alia at a free counter in your Royal Slime Guard form for the lesson.');
 state(s).guard={...guard(s),training:{solidification:true,selectiveSoftening:true,weapons:true},trainedAt:clock(s)};
 return {text:lesson,minutes:5};
}
// Both bindings are intrinsic, private and nonblocking. Only a combat
// manifestation goes in the encounter's equipment, never in the saved bag.
function guardGear(s){
 if(!inGuardBody(s))return [];
 const e=s.encounter;
 const visible=e?.active&&trained(s)?e.engine?.units?.find(u=>u.id==='player')?.equipment:[];
 return Object.entries(get('../combat/play-encounter','EpiPlayEncounter').guardTools).map(([key,item])=>({
  ...item,key,space:0,equipped:true,summoned:!!visible?.includes(item.id)
 }));
}
function syncGuardCombat(s,e=s.encounter){
 const p=e?.engine?.units?.find(u=>u.id==='player');
 if(!p)return;
 const enabled=!!e.active&&trained(s)&&!e.playerForm;
 if(!enabled&&!p.abilities?.includes('royal-guard-training'))return;
 const other=(p.abilities||[]).filter(x=>x!=='royal-guard-training'&&x!=='selective-gel');
 p.abilities=enabled?[...other,'royal-guard-training','selective-gel']:other;
 if(!enabled)p.equipment=(p.equipment||[]).filter(x=>x!=='royal-guard-spear'&&x!=='royal-guard-shield');
}
const briefing='Alia holds out her hand beside yours. “We’re Royal Slime Guards, both of us. We reproduce by twinning. That’s why we look so much alike. I can show you how to solidify and use your spear and shield in a short lesson.”\n\n'+
 '“You’ll stay a guard indefinitely. Nip Tiht Cosmetics can rebuild your human body with a Biomatter Reconstruction Kit for 5,000 gold. Keep the vial they give you. Drink it to become yourself as a guard again. Each return to human form takes a new kit.”\n\n' +
 '“Replenish at least once every six hours. A water bottle is fine. Any water you can reach will do.”\n\n'+
 'Her voice turns sharp. “Stay out of the southeast. I mean it. Stay away from the water park and the water facilities. You won’t see our guards at the park, but they’re watching. Their presence is strongest at Water Treatment and the Water Pump House. They rarely show themselves to outsiders.”';
function hydration(s){
 if(!inGuardBody(s))return null;
 const g=guard(s),due=(g.lastWaterAt??g.completed)+waterInterval;
 return {due,remaining:Math.max(0,due-clock(s)),overdue:clock(s)>=due};
}
// Water sources expose their own availability. A place name alone never implies accessible water.
const waterSources=new Map();
function registerWaterSource(key,source){
 if(!key||typeof source?.available!=='function'||typeof source?.take!=='function'||!source.label)throw Error('Incomplete water source.');
 waterSources.set(key,source);
}
registerWaterSource('counter',{label:'Water from Alia',available:s=>atCounter(s)&&!customerPresent(s)&&!visit(s)?.paused,take:()=>{}});
registerWaterSource('barrel',{label:'Fresh water from the barrel',available:s=>roomC(s)&&inPrivate(s),take:()=>{}});
const waterFixtures=new Set(['Technology Center:3:J','Technology Center:3:K','Technology Center:3:D','Technology Center:3:D_E','Cherished Touch:B','Cherished Touch:D']);
registerWaterSource('tap',{label:'Running water',available:s=>{const space=get('./scene-presence','EpiScene').player(s);return waterFixtures.has(space)&&space.startsWith(s.hub.location+':');},take:()=>{}});
registerWaterSource('cooler',{label:'Water cooler',available:s=>s.hub?.location==='Technology Center'&&get('./scene-presence','EpiScene').player(s)==='Technology Center:3:L'&&
 get('./office-floor','EpiOfficeFloor').state(s).rooms.L.stock.water>0,
 take:s=>{get('./office-floor','EpiOfficeFloor').state(s).rooms.L.stock.water--;}});
function waterOptions(s){
 if(!inGuardBody(s)||locked(s)||s.encounter?.active||!K().capabilities(s).manipulation||
    get('./sleeping-contact','EpiSleepingContact').sleeping(s,L().player(s)))return [];
 const options=[];
 for(const [id,source] of waterSources)if(source.available(s))options.push({id,label:source.label});
 for(const [id,count] of Object.entries(s.inventory||{})){
  const d=s.itemDefinitions?.[id],c=d?.contents;
  if(!validCount(count)||!count||!d?.container||d.owner&&d.owner!==L().player(s)||d.questItem||d.bound||
     c?.kind!=='water'||!Number.isFinite(c.volumeMl)||c.volumeMl<=0)continue;
  options.push({id:'item:'+id,label:d.name||id});
 }
 return options;
}
function replenish(s,id){
 const options=waterOptions(s);
 if(!id&&options.length===1)id=options[0].id;
 if(!options.some(o=>o.id===id))throw Error(options.length?'Choose a water source you can reach.':'You need access to water.');
 if(id.startsWith('item:')){
  const key=id.slice(5),item=s.itemDefinitions[key];
  if(s.inventory[key]===1)item.contents=null;
  else{
   let i=1,empty;
   do{empty=key+'-empty-'+i++;}while(Object.hasOwn(s.itemDefinitions,empty)||Object.hasOwn(s.inventory,empty));
   s.inventory[key]--;s.inventory[empty]=1;
   s.itemDefinitions[empty]={...item,id:empty,contents:null,owner:L().player(s)};
  }
 }else waterSources.get(id).take(s);
 state(s).guard={...guard(s),lastWaterAt:clock(s)};
 return {text:'You absorb the water through your hand. You have six hours until you need to replenish again.'};
}
function inspectStairs(s){
 if(!roomC(s))throw Error('That door is out of sight.');
 return {text:'Beside the oak barrel, a short flight of stairs descends beyond the narrow door window. The staff door is locked.'};
}
function move(s,target,rng){
 if(target===entry&&roomC(s))return finishBreak(s,rng);
 throw Error('That room is restricted.');
}
const servings=()=>get('./served-items','EpiServedItems');
const acceptance='Alia laughs. “In a manner of speaking, yes! I’d love to join you.”';
function mealOptions(s){
 if(cautious(s)||!atCounter(s)||visit(s)?.paused||s.encounter?.active||!s.world?.servedItems?.records)return [];
 const caps=K().capabilities(s);
 if(!caps.speech||!caps.manipulation||caps.posture!=='humanoid')return [];
 return Object.values(s.world.servedItems.records).filter(v=>
  v.status==='ready'&&['meal','snack'].includes(v.kind)&&!['gum','cotton'].includes(v.foodId)&&
  (!v.holder||v.holder===L().player(s))&&s.inventory?.[v.id]===1);
}
// Only a player-selected serving can change hands. Dialogue alone never issues food.
function inviteMeal(s,id){
 const item=mealOptions(s).find(v=>v.id===id);
 if(!item)throw Error('You need Alia at the counter and a ready portion of your own.');
 get('./clinical-sedation','EpiClinicalSedation').assertAwake(s);
 const I=servings();
 I.transfer(s,id,{to:'npc:alia'});
 const result=I.consumeForActor(s,id,'npc:alia',{});
 item.aliaDining='invited';state(s).sharedMeal=id;
 const dish=s.world.servedItems.records[id+'-container'];
 if(dish?.holder==='npc:alia'&&dish.forServing===id){
  dish.holder=L().player(s);s.inventory[dish.id]=1;
 }
 return {minutes:result.minutes,text:acceptance+' She takes small bites, miming a few chews before swallowing. Each bite dissolves inside her.'+(dish?' She hands back the empty container.':'')};
}
// Owner use of paid stock bypasses checkout. The optional decision is saved once a day.
function privateBar(s,a,rng=Math.random){
 if(inside(s)||a.room!=='F'||a.activity!=='Private work'||s.encounter?.active||!available(s)||a.equipment?.some(id=>Object.hasOwn(C().belongings,id)))return;
 const q=state(s),day=Math.floor(clock(s)/1440);
 if(q.barDecisionDay===day)return;
 // A wrapped serving already in her custody has already left the shelf.
 let bar=Object.values(s.world?.servedItems?.records||{}).find(v=>
  v.holder==='npc:alia'&&v.status==='ready'&&v.kind==='snack'&&v.container===false&&
  ['protein-bar','food-bar'].includes(v.foodId)&&v.wrapped===true);
 if(!bar){
  const stock=q.stock,key=products.find(p=>p.id.startsWith('protein-bar')&&validCount(stock?.[p.id])&&stock[p.id]>0)?.id;
  const quantity=stock?.[key];
  if(!Number.isSafeInteger(quantity)||quantity<1)return;
  q.barDecisionDay=day;
  if(rng()>=0.1)return;
  bar=servings().issue(s,{source:'daily-needs',foodId:'protein-bar',kind:'snack',name:'Protein bar',
   holder:'npc:alia',container:false,wrapped:true,ownerUse:true});
  stock[key]=quantity-1;bar.stockId=key;orderStock(q,clock(s));
 }
 q.barDecisionDay=day;
 servings().consumeForActor(s,bar.id,'npc:alia',{});
 bar.wrapped=false;bar.aliaDining='unwrapped and absorbed directly';
}
const invitation=/^(?:alia[, ]+)?(?:(?:(?:would you like to|do you want to|want to|will you|could you|would you|can you|please|come) +)?(?:join (?:me|us) for (?:a meal|breakfast|lunch|dinner|supper|a snack)|(?:eat|dine|have (?:a meal|breakfast|lunch|dinner|supper)|share (?:a meal|lunch|dinner)) with (?:me|us))|(?:let['’]s|shall we) eat together|i(?:['’]d like to)? invite you (?:to (?:eat|breakfast|lunch|dinner)|for (?:a meal|lunch|dinner)))(?:[, ]+(?:please|alia))?[?!.]*$/i;
// AI-off dialogue uses the same counter presence as the chime.
function repairState(s){return L().peekRecord(s,'alia')?.memory?.universalInteractions?.aliaRepair;}
function respond(s,action,raw=''){
 if((!together(s)&&!atDoor(s))||!K().capabilities(s).speech)throw Error('You cannot speak with Alia here right now.');
 const text=String(raw).toLowerCase();
 const answer=get('./alia-character','EpiAliaCharacter').waterAnswer(text);
 if(answer)return {text:answer};
 if(visit(s)?.paused)return {text:visitLine(s)};
 if(/\b(?:private affection|what (?:affection|do you like) in private|how do you feel about (?:long hugs|cuddling))\b/.test(text))
  return {text:'When it’s just us, I like a longer hug. And resting my head on your shoulder.'};
 const stage=dateStage(s);
 if(stage&&/\b(?:like me|feel about me|interested in me|nervous|first date)\b/.test(text))
  return {text:stage==='shy'?'I like you too. That’s why I’m having such a hard time finding my words.':'I like you. It feels good to say that out loud.'};
 if(/\b(?:water[ -]?nymphs?|naiads?|nymphs?)\b/.test(text))
  return {text:'No. I’m a royal slime guard. I left the Queen’s service. I didn’t become a water nymph. I can take in fresh water anywhere. No lake or spring binds me.'};
 if(/\b(?:e[1-6]|testing cells?|containment cylinders?|downstairs|basement|research|lab|laboratory|parasites?|hive[ -]?mind|staff.only|restricted)\b/.test(text))
  return {text:'I keep staff business private. What can I help you with up here?'};
 if(/\b(?:public affection|kissing in public|public kisses|do you like (?:kissing|kisses)|how do kisses feel)\b/.test(text))
  return {text:'I like a quick kiss, even out here. My lips tingle afterward. Sometimes it makes me giggle.'};
 const character=get('./alia-character','EpiAliaCharacter');
 if(inGuardBody(s)&&/\b(?:replenish|how often.*water|why.*southeast|water park|water treatment|water pump house|twinning)\b/.test(text))
  return {text:briefing};
 const work=character.workAnswer(text);
 if(work)return {text:work};
 const ending=character.endingAnswer(text);
 if(ending)return {text:ending};
 const hint=character.giftHint(text);
 if(hint)return {text:hint};
 const repair=character.conflict(text,repairState(s));
 if(repair)return {text:repair.text};
 const praise=character.compliment(text);
 if(praise)return {text:praise};
 const reaction=character.storyReaction(text);
 if(reaction)return {text:reaction.text};
 if(/\b(?:spear|trident|keepsake|haft|shield|bracer)\b/.test(text))
  return {text:'My spear is six feet long. That’s five inches taller than me. Some of my fellow guards scratched the haft when we served together. I keep it just as they left it. Spear in my right hand, shield braced on my left forearm.'};
 if(/\bcharity\b/.test(text))
  return {text:'Charity and I get along well. We both think people deserve to make their own choices.'};
 if(/\bcountess\b/.test(text))
  return {text:'I have no patience for anyone who takes away another person’s choices. That includes the Countess.'};
 if(cautious(s)&&(invitation.test(text.trim())||/\b(?:hug me|hold my hand|shake hands|shake my hand|give me a hug)\b/.test(text)))return {text:'“I’d love the company. Let’s chat from here, if that’s all right.” Alia gives you a warm smile across the counter.'};
 if(invitation.test(text.trim()))return {text:atDoor(s)?'Let’s go back inside first.':acceptance};
 const local=get('./alia-dialogue','EpiAliaDialogue');
 const response=local.reply(s,raw,catalogue);
 if(response)return {text:response};
 if(/\b(?:routine|evenings?|overnight|nights?|after hours|spare time|free time)\b/.test(text))
  return {text:'I check the shelves early and restock between customers. I keep my evenings to myself. Just ring the bell if you need me.'};
 if(/\b(?:outfit|clothes|clothing|blouse|apron|skirt|wearing|dressed)\b/.test(text))
  return {text:'Clothes? We hardly ever wore them in the guard. I can shape an apron if I fancy it. Holding myself solid all day for a bit of fabric, though? No thanks!'};
 if(/\b(?:chew\w*|swallow\w*|digest\w*|absorb\w*)\b/.test(text)&&/\b(?:food|meal|eat\w*|bite\w*|chew\w*|swallow\w*)\b/.test(text))
  return {text:'I can pretend to chew to keep pace with you. Then I swallow, and the food dissolves inside me.'};
 if(/\b(?:food bars?|protein bars?|eat (?:alone|by yourself))\b/.test(text))
  return {text:'Once in a while I unwrap a bar and absorb it whole. Just because I feel like it.'};
 if(/\b(?:can|could) you (?:even |actually |really )?eat\b/.test(text))
  return {text:'Alia laughs. “In a manner of speaking, yes! I don’t need food, though.”'};
 if(/\b(?:eat|eats|eating|dine|dinner|food|lunch|breakfast|meals?|hungry|hunger)\b/.test(text))
  return {text:'I don’t go looking for meals. I do enjoy the company when I’m invited.'};
 if(/\b(?:leave|leaving|outings?|outside|go out|stay close|far from|days? off|spare time|free time|away from)\b/.test(text))
  return {text:'I’m happiest right here. If I do step out, I like to keep the shop in sight.'};
 const detail=character.detail(raw);
 if(detail)return {text:character.detailLine(detail)};
 return {text:local.fallback(s,raw)};
}
const characterRules=()=>get('./alia-character','EpiAliaCharacter');
const giftMemory=s=>L().peekRecord(s,'alia')?.memory?.universalInteractions;
function northernWater(item){
 const c=item?.contents;
 return item?.container===true&&c?.kind==='water'&&c.source==='northern-forest-stream'&&
  c.fresh===true&&Number.isFinite(c.volumeMl)&&c.volumeMl>0;
}
function qualifyGift(item,s){
 if(item.container||item.contents)return northernWater(item)?{kind:'northern-stream-water'}:null;
 const authored=item.gift?.category==='adventure-keepsake';
 if(!authored&&item.size!=='small')return null;
 const story=characterRules().keepsakeStory(item,giftMemory(s),playerPresentation(s));
 if(!authored&&!story)return null;
 return {kind:'adventure-keepsake',...(story?{story}:{})};
}
function giftReady(s){
 const a=s.world?.alia;
 return (!cautious(s)||atCounter(s))&&!!a&&!a.busy&&!a.sleeping&&!a.travel&&!a.outcome&&!closed(s)&&!customerPresent(s)&&
  (together(s)||atDoor(s))&&a.resources?.health!==0&&a.resources?.resolve!==0;
}
function playerPresentation(s){return JSON.stringify([s.activeForm||null,s.erinRestoration?.stage||0,s.appearance?.face||null]);}
function giftContext(s){
 const rows=giftMemory(s)?.receivedItems||[];
 const last=rows.at(-1)?.qualification;
 const note=last?.kind==='northern-stream-water'?'This player gave you northern stream water.':
  last?.kind==='adventure-keepsake'?'This player gave you an adventure keepsake.'+(last.story?' You heard the story behind it.':''):'';
 return 'One favorite gift is fresh stream water from the northern forest in a container, the purest water for replenishment. You also cherish small adventure keepsakes and ask for their stories, especially funny mistakes. '+note;
}
// At her normal water stop use one received portion first. Receipts keep the original contents.
function replenishAtBarrel(s,a){
 if(!C().moisture(s))return;
 for(const [id,count] of Object.entries(a.inventory||{})){
  const item=s.itemDefinitions?.[id];
  if(count!==1||item?.owner!=='npc:alia'||!northernWater(item))continue;
  item.contents=null;
  a.moistureLoss=false;
  a.lastStreamWater={itemId:id,at:clock(s)};
  return;
 }
 C().replenish(s);
}
function install(){
 const scene=get('./scene-presence','EpiScene');
 get('./hub-world','EpiHubWorld').registerTravelGuard('daily-needs',s=>{
  if(inside(s)||locked(s))throw Error('Leave Daily Needs through the sales floor first.');
 });
 get('./navigation','EpiNavigation').registerBusiness('daily-needs',api);
 scene.registerLocation('daily-needs',{inside,rooms,space:s=>id+(roomC(s)?':C':':A'),room:s=>roomC(s)?'C':entry,title:id});
 L().registerName('npc:alia','Alia');
 get('./relationship-interactions','EpiRelationshipInteractions').registerGiftPolicy('npc:alia',{
  qualify:qualifyGift,ready:giftReady,response:(q,s)=>{
   if(!cautious(s))return characterRules().giftResponse(q);
   touch(s,'gift');
   return '“For me? Thank you! Just set it there, please.” Alia beams, waits for you to step back and uses folded wet wipes to clean the outside of your gift and the counter.';
  }
 });
 get('./kissing','EpiKissing').registerPolicy('npc:alia',kissPolicy);
 get('./relationship-interactions','EpiRelationshipInteractions').registerAvailability('npc:alia',s=>!visit(s)?.paused);
 scene.registerActor('alia',{name:'Alia',interaction:{act:respond},actor:s=>s.world?.alia,space:s=>onLowerFloor(s)?null:roomC(s)?id+(serving(s)?':A':':C'):atCounter(s)?id+':A':atDoor(s)?id+':outside':null,
  ai:{dossier:'Alia serves the customer across the counter at Daily Needs.',communication:'Friendly, animated and discreet.'},
  relationshipPolicy:{weights:{'alia-laughter':1,'alia-story':1,'alia-honesty':1},positive:['Respectful conversation and appreciation','Making her laugh, drawing her into a story or owning a mistake'],negative:['Insults and aggression']}});
}
const api=Object.freeze({id,entry,rooms,layout,staffPath,officeMonitor,recordFloor,cautious,putDownBasket,regularDoor,trayLine,wipeLine,aisles,inspectStairs,inside,state,catalogue,dialogueContext,counterBusy:customerPresent,serveRegular,afterSale,sync,tick,registerLine,canChooseFriendship,chooseFriendship,friendsOnly,giftContext,repairState,canVisit,canTakeBreak,roomC,declinePrivacy,waitService,inPrivate,takeBreak,finishBreak,privateGesture,answerKiss,canShowAffection,briefContact,canAsk,offered,invitationReply,beginDate,declineDate,dateStage,dateReply,startVisit,atDoor,stepOutside,endVisit,visitLine,mealOptions,inviteMeal,canEnter:(s,r)=>r===entry||(r==='C'&&roomC(s)),move,install,closed,availability,enter,leave,ring,atCounter,eligible,volunteer,cancel,begin,progress,locked,separate,guard,inGuardBody,body,reconstructionService,reconstructionOffer,reconstruct,returnVial,consumeVial,conversionThreshold,hydration,waterOptions,replenish,registerWaterSource,briefing,lesson,trained,trainGuard,canTrain,guardGear,syncGuardCombat});
return api;
});
