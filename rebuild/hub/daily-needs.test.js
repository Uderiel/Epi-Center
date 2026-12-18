const A=require('node:assert/strict'),D=require('./daily-needs'),L=require('./relationships'),S=require('./scene-presence'),
 N=require('./navigation'),W=require('./hub-world'),K=require('../combat/kibbles-form'),Body=require('./current-appearance');
D.install();
const copy=s=>JSON.parse(JSON.stringify(s));
const fresh=()=>({slot:3,playerId:'test',name:'Player',worldClock:{minutes:1260},world:{},hub:{location:D.id},forms:{},appearance:{skin:'human'},gold:200,inventory:{keepsake:1}});
function test(name,f){f();console.log('PASS '+name);}
function ready(){const s=fresh();D.enter(s);D.ring(s);L.set(s,'npc:alia',75);return s;}
function started(){const s=ready();D.volunteer(s);D.begin(s);return s;}
test('Room A access only, register chime restores real Alia presence',()=>{
 const s=fresh();A.throws(()=>D.ring(s));D.enter(s);A.equal(S.player(s),'Daily Needs:A');A(!S.present(s,'alia'));
 A.deepEqual(S.registrationIssues(),[]);A(!D.canEnter(s,'B'));A.throws(()=>D.move(s,'C'));A.throws(()=>D.move(s,'D'));
 D.ring(s);A(S.present(s,'alia'));A.equal(s.world.alia.room,'B');A.equal(S.player(s),'Daily Needs:A');A(!D.ring(s).minutes);
 A.equal(L.peek(s,'npc:alia'),0);L.react(s,'npc:alia','Thank you for your help.');A(L.peek(s,'npc:alia')>0);
 D.leave(s);A(!S.present(s,'alia'));A(!D.inside(s));
});
test('Day and overnight, unavailable status without private explanation, exit preserved',()=>{
 const s=fresh();s.worldClock.minutes=720;D.enter(s);A(S.present(s,'alia'));s.worldClock.minutes=1260;D.sync(s);A(!D.atCounter(s));
 s.world.dailyNeeds.privateUntil=1300;A.equal(D.ring(s).text,'Checkout is temporarily closed.');D.leave(s);A.throws(()=>D.enter(s));s.worldClock.minutes=1300;D.enter(s);D.ring(s);A(D.atCounter(s));
});
test('Trust, proximity and any NPC conversation alone cannot activate conversion',()=>{
 const s=ready();L.set(s,'npc:alia',100);A.throws(()=>D.begin(s));A(!D.locked(s));
 L.set(s,'npc:alia',49);A.throws(()=>D.volunteer(s));A(!D.locked(s));A.equal(s.world.dailyNeeds.conversion,undefined);
});
test('Cancellation, withdrawn trust, changed identity and departure invalidate confirmation',()=>{
 const s=ready();D.volunteer(s);D.cancel(s);A.throws(()=>D.begin(s));D.volunteer(s);L.set(s,'npc:alia',20);A.throws(()=>D.begin(s));
 L.set(s,'npc:alia',75);const t=copy(s);t.playerId='another';L.set(t,'npc:alia',100);A.throws(()=>D.begin(t));D.leave(s);D.enter(s);D.ring(s);A.throws(()=>D.begin(s));
});
test('Player-only procedure seals movement, speech, chime and premature release through reload',()=>{
 let s=started();A(D.closed(s));A(!S.present(s,'alia'));A.throws(()=>D.begin(s));
 for(const m of [0,30,90,119]){
  s=copy(s);s.worldClock.minutes=1260+m;
  const p=D.progress(s);A(p.internal&&p.external&&p.oxygenSupplied);A.equal(p.remaining,120-m);
  A(!p.ready);A(!K.capabilities(s).speech&&!K.capabilities(s).walking);
  A.throws(()=>D.ring(s));A.throws(()=>D.leave(s));A.throws(()=>N.start(s,'world','Daily Needs'));A.throws(()=>W.travel(s,'Daily Needs'));A.throws(()=>S.speak(s,'Hello'));A.throws(()=>D.separate(s));
 }
});
test('A full two hours precede separation, which retains the player and frees the counter',()=>{
 const s=started(),oldId=s.playerId;s.worldClock.minutes+=120;A(D.progress(s).ready);A(!D.guard(s));
 D.separate(s);A.notEqual(D.guard(s).marker,s.world.alia.aqueousMarker);A.equal(s.playerId,oldId);A.equal(s.gold,200);A.deepEqual(s.inventory,{keepsake:1});
 A.equal(Body.current(copy(s)).species,'Royal slime guard');A(!Body.current(s).skin.includes('Brownish'));A.equal(D.guard(s).removalScar,false);
 A(D.atCounter(s));A(!D.closed(s));A.throws(()=>D.separate(s));A.throws(()=>D.volunteer(s));A(K.capabilities(s).speech&&K.capabilities(s).walking);
});
test('Alia shares meals for company, absorbs bites and keeps the store in sight without starting events',()=>{
 const s=ready(),before=JSON.stringify(s),talk=q=>S.interaction('alia').act(s,'talk',q).text;
 A.match(talk('Do you ever eat by yourself?'),/unwrap a bar/);
 A.match(talk('Do you need to chew or swallow?'),/Then I swallow/);
 A.match(talk('How far from here do you go?'),/shop in sight/);
 A.doesNotMatch(talk('Do you stay near the shop because of your research downstairs?'),/research|downstairs|parasite|lab\b/i);
 A.equal(JSON.stringify(s),before);D.leave(s);A.throws(()=>talk('Do you eat?'));
});
test('Alia resumes Room F work after a customer leaves and on reload, with the reason private',()=>{
 const s=fresh();D.enter(s);
 A.equal(s.world.alia.room,'F');A.equal(s.world.alia.activity,'Private work');
 A(!D.canEnter(s,'F'));A.throws(()=>D.move(s,'F'));A(!S.present(s,'alia'));
 const reply=D.ring(s);A.equal(s.world.alia.room,'B');A.doesNotMatch(reply.text,/lab|research|parasite|room F/i);
 const talk=q=>S.interaction('alia').act(s,'talk',q).text;
 A.match(talk('What do you do in the evenings?'),/restock between customers/);
 A.doesNotMatch(talk('What about the control parasite in the lab?'),/parasite|lab|hive|accident|queen|research|friends/i);
 D.leave(s);A.equal(s.world.alia.room,'F');A(!S.present(s,'alia'));
 const t=copy(s),before=copy(t);D.sync(t);A.deepEqual(t,before);
 D.enter(t);A.equal(t.world.alia.room,'F');A(!D.atCounter(t));
});
test('Alia checks stock, restocks and returns to private work throughout the week without inventing stock',()=>{
 for(const day of [1,6]){
  const s=fresh();D.enter(s);D.leave(s);
  function at(min){s.worldClock.minutes=day*1440+min;D.sync(s);return s.world.alia;}
  A.equal(at(359).room,'F');A.match(at(360).activity,/Checking stock/);
  A.match(at(420).activity,/Restocking/);D.enter(s);A.equal(s.world.alia.room,'B');
  D.leave(s);A.match(at(1139).activity,/Restocking/);A.equal(at(1140).room,'F');
  A.deepEqual(s.inventory,{keepsake:1});A.equal(s.gold,200);
 }
});
test('Private work does not override an ongoing commitment, combat, travel or another location',()=>{
 const s=started();D.sync(s);A.equal(s.world.alia.room,'C');A.equal(s.world.alia.activity,'Unavailable');
 for(const set of [t=>{t.encounter={active:true}},t=>{t.world.alia.travel={due:2000}},t=>{t.world.alia.location='Central Hub'},t=>{t.world.dailyNeeds.privateUntil=2000}]){
  const t=ready();D.leave(t);t.worldClock.minutes=1500;t.world.alia.room='C';set(t);D.sync(t);A.equal(t.world.alia.room,'C');
 }
});
test('Alia corrects nymph claims consistently and explains the spear and Charity without secret knowledge',()=>{
 const s=ready(),ask=q=>S.interaction('alia').act(s,'talk',q).text;
 for(const q of ['Are you a water nymph?','Surely you are a water-nymph','Are you a nymph?']){
  A.match(ask(q),/royal slime guard.*No lake or spring binds me/);
 }
 A.match(ask('Is that a trident?'),/spear is six feet.*scratched the haft.*right hand.*left forearm/);
 A.match(ask('Do you know Charity?'),/get along well/);
 A.match(ask('Has the Countess arrived?'),/takes away/);
 A.doesNotMatch(ask('Did the Countess give the parasites to the queen?'),/countess|parasit|queen|gift/i);
 A.deepEqual(s.world.alia.equipment,[]);
});
test('Guard belongings persist and only a present Countess or confirmed minion brings them out',()=>{
 const C=require('./alia-capabilities'),keys=Object.keys(C.belongings),s=ready();
 A.equal(C.belongings[keys[0]].lengthInches,72);A.equal(C.belongings[keys[0]].slot,'right hand');
 A.equal(C.belongings[keys[1]].slot,'left forearm');A.match(C.belongings[keys[1]].fitting,/Bracer/);
 delete s.world.alia.guardBelongings;D.sync(s);A.deepEqual(Object.keys(s.world.alia.guardBelongings),keys);
 for(const id of ['countess','test-follower','test-sympathizer']){
  S.registerActor(id,{name:'Countess',actor:x=>x.world[id],space:x=>x.world[id]?.space,ai:{dossier:'Fixture',communication:'Fixture'},relationshipPolicy:{positive:['Help'],negative:['Hostility']}});
 }
 s.world['test-sympathizer']={space:'Daily Needs:A',supports:'countess'};
 s.world.countess={space:'Elsewhere:A'};D.sync(s);A.deepEqual(s.world.alia.equipment,[]);
 s.world.countess.space='Daily Needs:A';D.sync(s);A.deepEqual(s.world.alia.equipment,keys);
 const t=copy(s);D.sync(t);A.deepEqual(C.combatant(t).equipment,keys);A.equal(t.encounter,undefined);
 t.world.countess.travel={due:2000};D.sync(t);A.deepEqual(t.world.alia.equipment,[]);
 t.world['test-follower']={space:'Daily Needs:A',minionOf:'countess'};D.sync(t);A.deepEqual(t.world.alia.equipment,keys);
 delete t.world.alia.guardBelongings[keys[0]];D.sync(t);A.deepEqual(t.world.alia.equipment,[keys[1]]);
 delete t.world['test-follower'];D.sync(t);A.deepEqual(t.world.alia.equipment,[]);
 A.deepEqual(t.inventory,{keepsake:1});A(!t.world.alia.guardBelongings[keys[0]]);
});
const Food=require('./served-items');
test('Alia distinguishes invitation, ordinary questions and eating nearby without spending items',()=>{
 const s=ready(),ask=q=>S.interaction('alia').act(s,'talk',q).text;
 Food.issue(s,{name:'Rice bowl',kind:'meal',foodId:'rice'});
 const before=JSON.stringify(s);
 for(const line of ['Would you join me for dinner?','Alia, will you eat with me?','Want to eat with us?', 'Please join me for lunch.'])A.match(ask(line),/love to join you/);
 for(const line of ['Can you eat?', 'I am eating dinner','Do not eat with me','He wants you to eat with us','What happens if I invite you to lunch?'])A.doesNotMatch(ask(line),/love to join you/);
 A.match(ask('Can you eat?'),/In a manner/);A.equal(JSON.stringify(s),before);
});
test('An explicit invitation transfers only the chosen portion once, leaves hunger alone and returns the dish',()=>{
 const s=ready();s.devVitals={needs:{hunger:29}};
 const one=Food.issue(s,{name:'Rice bowl',kind:'meal',foodId:'rice',source:'priya'});
 const two=Food.issue(s,{name:'Toast',kind:'snack',container:false,source:'richard'});
 const x=D.inviteMeal(s,one.id);
 A.match(x.text,/miming.*swallowing.*dissolves/);A.equal(one.status,'consumed');A.equal(one.holder,'npc:alia');
 A.equal(s.devVitals.needs.hunger,29);A.equal(s.inventory[one.id],undefined);
 A.equal(s.inventory[one.id+'-container'],1);A.equal(s.inventory[two.id],1);
 const t=copy(s);A.throws(()=>D.inviteMeal(t,one.id));D.leave(t);A.throws(()=>D.inviteMeal(t,two.id));
 A.equal(t.inventory[two.id],1);
});
test('No uninvited food, tea, other owner, closed counter or combat. Private bar is self-owned and separate',()=>{
 const s=ready(),own=Food.issue(s,{name:'Bar',foodId:'protein-bar',wrapped:true,container:false,kind:'snack',holder:'npc:alia'});
 const tea=Food.issue(s,{name:'Tea',kind:'tea'}),mine=Food.issue(s,{name:'My bar',foodId:'protein-bar',kind:'snack',container:false,wrapped:true});
 A.deepEqual(D.mealOptions(s).map(x=>x.id),[mine.id]);A.throws(()=>D.inviteMeal(s,tea.id));A.throws(()=>D.inviteMeal(s,own.id));
 s.encounter={active:true};A.throws(()=>D.inviteMeal(s,mine.id));delete s.encounter;
 s.world.dailyNeeds.privateUntil=2000;A.throws(()=>D.inviteMeal(s,mine.id));delete s.world.dailyNeeds.privateUntil;
 D.sync(s);A.equal(own.status,'ready');D.leave(s);
 A.equal(own.wrapped,false);A.equal(own.aliaDining,'unwrapped and absorbed directly');A.equal(own.status,'consumed');
 A.equal(mine.status,'ready');A.equal(s.inventory[mine.id],1);A.equal(s.gold,200);
});
test('Owner use consumes one delivered shelf bar, never a second payment or a customer sale',()=>{
 const s=ready(),q=s.world.dailyNeeds;
 q.stock={'protein-bar':2,juice:3};q.sales=[];q.till=75;q.deliveryPaid=15;s.world.alia.gold=19;
 const inv=copy(s.inventory);D.leave(s,()=>0);
 A.deepEqual(q.stock,{'protein-bar':1,juice:3});A.deepEqual(q.sales,[]);A.equal(q.till,75);A.equal(q.deliveryPaid,15);
 A.equal(s.world.alia.gold,19);A.equal(s.gold,200);A.deepEqual(s.inventory,inv);
 const items=Object.values(s.world.servedItems.records);A.equal(items.length,1);
 const [bar]=items;A.equal(bar.ownerUse,true);A.equal(bar.holder,'npc:alia');A.equal(bar.status,'consumed');A.equal(bar.wrapped,false);
 const t=copy(s);D.sync(t);D.enter(t);D.ring(t);D.leave(t,()=>0);
 A.equal(t.world.dailyNeeds.stock['protein-bar'],1);A.equal(Object.keys(t.world.servedItems.records).length,1);
 t.worldClock.minutes+=1440;D.enter(t);D.ring(t);D.leave(t,()=>0);A.equal(t.world.dailyNeeds.stock['protein-bar'],0);
});
test('An empty shelf, a declined snack or an invited meal never takes a stock bar',()=>{
 for(const n of [undefined,0,-1,0.5]){
  const s=ready();s.world.dailyNeeds.stock=n===undefined?{}:{'protein-bar':n};
  D.leave(s,()=>0);A.equal(s.world.dailyNeeds.stock?.['protein-bar'],n);A(!s.world.servedItems);
 }
 const s=ready();s.world.dailyNeeds.stock={'protein-bar':2};D.leave(s,()=>0.99);
 const t=copy(s);D.enter(t);D.ring(t);D.leave(t,()=>0);A.equal(t.world.dailyNeeds.stock['protein-bar'],2);
 const r=ready();r.world.dailyNeeds.stock={'protein-bar':2};
 const meal=Food.issue(r,{kind:'meal',name:'Bowl',container:false});D.inviteMeal(r,meal.id);D.leave(r,()=>0);
 A.equal(r.world.dailyNeeds.stock['protein-bar'],2);
});
test('A serving already set aside never triggers a second shelf deduction',()=>{
 const s=ready();s.world.dailyNeeds.stock={'protein-bar':2};
 const bar=Food.issue(s,{foodId:'protein-bar',kind:'snack',name:'Bar',holder:'npc:alia',container:false,wrapped:true});
 D.leave(s,()=>0);A.equal(bar.status,'consumed');A.equal(s.world.dailyNeeds.stock['protein-bar'],2);
});
const mishap='I thought I was invincible until I charged the bandits and then I tripped over my own cape.';
const boast='I once fought six bandits and won without a single mistake.';
const punchline='Why did the knight take a ladder into battle? He wanted the high ground.';
test('Alia laughs at an honest reversal, with separate receipts and no new encounter or room access',()=>{
 const s=ready();S.speak(s,mishap,'npc:alia');
 A.equal(L.peek(s,'alia'),80);
 const events=L.peekRecord(s,'alia').history.slice(-4);
 A.deepEqual(events.map(e=>e.delta),[2,1,1,1]);
 A.match(S.interaction('alia').act(s,'talk',mishap).text,/Ha!.*left that part in/);
 A(!s.encounter);A(!D.canEnter(s,'C'));A.equal(S.player(s),'Daily Needs:A');
});
test('Alia recognizes a joke, a noncombat story and a plain admission independently',()=>{
 for(const [text,delta,line] of [
  [punchline,1,/Ha!/],
  ['I found a key in the snow, but when I opened the door I saw my own kitchen.',3,/register/],
  ['I dropped my spear during the duel.',3,/real fight/],
  ['I once fought a goblin by the bridge.',2,null],
  [boast,0,/closest call/]
 ]){
  const s=ready(),r=L.react(s,'alia',text);A.equal(r.delta,delta,text);A.equal(L.peek(s,'alia'),75+delta);
  if(line)A.match(S.interaction('alia').act(s,'talk',text).text,line);
 }
});
test('Boasting, declaring an outcome, overheard claims and hypotheticals cannot award Alia bonuses',()=>{
 for(const text of [boast,'I always win every duel.','I made you laugh.','I made you laugh with a joke about a knight.','I am funny.','I tell a captivating story about combat.','I love my sword.','Why did you bring a ladder? Is it new?', 'Imagine '+mishap,'She said I dropped my spear during the duel.']){
  const s=ready();L.react(s,'alia',text);A.equal(L.peek(s,'alia'),75,text);
 }
 const s=fresh();D.enter(s);L.react(s,'alia',mishap);A(!L.peek(s,'alia'));
});
test('Daily bonuses survive replay, paraphrase, reload and the score ceiling',()=>{
 const s=ready();A.equal(L.react(s,'alia',mishap).delta,5);
 const t=copy(s);A.equal(L.react(t,'alia',mishap).delta,0);
 A.equal(L.react(t,'alia',punchline).delta,0);A.equal(L.peek(t,'alia'),80);
 t.worldClock.minutes+=1440;A.equal(L.react(t,'alia',punchline).delta,1);
 const c=ready();L.set(c,'alia',99);A.equal(L.react(c,'alia',mishap).delta,1);A.equal(L.peek(c,'alia'),100);
});
test('Alia explains replenishment and declines a drink or a sample without producing an item',()=>{
 const c=require('./alia-character'),s=ready(),talk=t=>S.interaction('alia').act(s,'talk',t).text;
 const before=JSON.stringify(s);
 for(const q of ['Can I drink from you?', 'Could I get a cool glass of you?', 'May I have a cup of Alia?', 'Can I take a sip of her?', 'Can I bottle your slime?', 'Are you drinkable?', 'I drink you.']){
  A.match(talk(q),/can’t drink from me/,q);
 }
 for(const q of ['Are you made of water?','What are you made of?', 'Is your body water?'])A.match(talk(q),/body is slime.*absorb fresh water/);
 for(const q of ['A glass of water, please.', 'Will you have a drink with me?', 'Are you a water nymph?', 'Can you drink water?'])A.equal(c.waterAnswer(q),null,q);
 A.equal(JSON.stringify(s),before);
});
test('A friend can visit across the register and finish without sharing staff access or losing standing',()=>{
 const s=ready();L.set(s,'alia',74);A.throws(()=>D.startVisit(s));L.set(s,'alia',75);
 D.startVisit(s);A.equal(S.player(s),'Daily Needs:A');A.equal(s.world.alia.room,'B');A(!D.canEnter(s,'B'));A(!D.eligible(s));
 D.endVisit(s);A.equal(L.peek(s,'alia'),75);A(!D.state(s).visit);A(D.atCounter(s));
});
test('Tits’s real stop pauses a visit, reload retains the bookmark and the story can continue',()=>{
 const T=require('./tits'),B=require('./burkes-retail'),E=require('./tits-evening'),Q=require('./tits-routine');
 let s=fresh();s.worldClock={minutes:1199,elapsed:0};T.actor(s).needs={bladder:0,hunger:0,fatigue:100};E.choose(s,0,{rng:()=>0.095});
 s.worldClock.minutes=1800;B.tick(s,1199,1800);
 D.enter(s);D.ring(s);L.set(s,'alia',75);D.startVisit(s);S.speak(s,'We found the lost key under the bridge.','npc:alia');
 for(let t=1801;t<1861;t++){
  s.worldClock.minutes=t;B.tick(s,t-1,t);D.sync(s);
  if(Q.state(s).workReturn?.stage==='daily-needs')break;
 }
 A.match(D.visitLine(s),/Hold that thought/);A.throws(()=>D.stepOutside(s));s=copy(s);D.sync(s);A(D.state(s).visit.paused);
 const now=s.worldClock.minutes;s.worldClock.minutes=now+11;B.tick(s,now,now+11);D.sync(s);
 A.match(D.visitLine(s),/lost key/);A.equal(Q.state(s).workReturn.dailyNeeds.goldSpent,0);
 S.speak(s,'It opened a treasure box.','npc:alia');A.doesNotMatch(D.visitLine(s),/lost key/);
});
test('A short doorway chat survives reload and ends on timeout, departure or return inside',()=>{
 const s=ready();D.startVisit(s);D.stepOutside(s);A(!D.inside(s));A(D.atDoor(s));A(S.present(s,'alia'));
 const t=copy(s);t.worldClock.minutes+=10;D.sync(t);A(D.atDoor(t));A(!D.eligible(t));
 t.worldClock.minutes++;D.sync(t);A(!D.atDoor(t));A(!S.present(t,'alia'));A.equal(t.world.alia.room,'F');
 const u=copy(s);u.hub.location='Central Hub Spire';D.sync(u);A(!D.state(u).visit);A(!S.present(u,'alia'));
 D.enter(s);A(!D.state(s).visit);A(!D.atDoor(s));
});
const Dating=require('./dating-readiness'),AI=require('./ai-context');
function datePacket(s){return AI.build(s,AI.target('Alia',s),{message:'How are you feeling?'}).actor.communication;}
test('Alia retains +75 with a Physical combat profile and keeps dating separate from shop chat, friendship and pending invitations',()=>{
 const s=ready();
 A.equal(Dating.status(s,'alia').threshold,75);
 L.set(s,'alia',74);A.equal(Dating.request(s,'alia').datingRequest.status,'not-ready');A(!D.offered(s));A.throws(()=>D.beginDate(s));
 L.set(s,'alia',75);D.startVisit(s);A.equal(D.dateStage(s),null);A.doesNotMatch(datePacket(s),/like the player back/);
 const invite=Dating.request(s,'alia');A.match(invite.text,/With me/);A(D.offered(s));A(!D.dateStage(s));
 D.declineDate(s);A.equal(L.peek(s,'alia'),75);A.throws(()=>D.beginDate(s));
 Dating.request(s,'alia');L.set(s,'alia',60);A.throws(()=>D.beginDate(s));L.set(s,'alia',75);D.leave(s);D.enter(s);D.ring(s);A(!D.offered(s));
});
test('On a first date Alia reciprocates, asks for patience, flirts awkwardly, then volunteers what choice means',()=>{
 let s=ready();Dating.request(s,'alia');
 const opening=D.beginDate(s).text;A.match(opening,/smiles.*nervously.*like you too/);
 A.equal(D.dateStage(s),'shy');A.match(datePacket(s),/bashful/);A.throws(()=>D.stepOutside(s));A.throws(()=>D.dateReply(s,'askChoice'));
 A.throws(()=>D.beginDate(s));A.equal(L.peek(s,'alia'),75);
 const history=D.dateReply(s,'giveTime').text;
 A.match(history,/sorry.*understand.*whole life on duty.*never imagined.*first date/);
 s=copy(s);D.sync(s);A.equal(D.dateStage(s),'relaxing');A.throws(()=>D.dateReply(s,'giveTime'));
 s.world.customer={location:'Daily Needs',room:'A',atRegister:true};D.sync(s);A.throws(()=>D.dateReply(s,'flirtBack'));
 delete s.world.customer;D.sync(s);
 const flirt=D.dateReply(s,'flirtBack').text;A.match(flirt,/lovely smile.*surveillance.*laughs/);
 A.doesNotMatch(datePacket(s),/choose whom you like/);
 const choice=D.dateReply(s,'askChoice').text;A.match(choice,/chose to.*Nobody made me/);A.match(datePacket(s),/choose whom you like/);
 A.doesNotMatch([opening,history,flirt,choice,datePacket(s)].join(' '),/hive mind|parasite|dislodged|laboratory|research/i);
 A.throws(()=>D.dateReply(s,'askChoice'));D.endVisit(s);A(!D.dateStage(s));A(!D.canAsk(s));A.equal(L.peek(s,'alia'),75);
 A.doesNotMatch(datePacket(s),/like the player back|choose whom you like/);A.equal(D.mealOptions(s).length,0);
});
function remembered(s,conversation){
 const packet=AI.build(s,AI.target('Alia',s),{message:'Hello',conversation});
 return JSON.parse(packet.scene.split('\n')[0]).physicalContext?.aliaPlayerReports||[];
}
test('Alia remembers a detail directed to her and follows up once for the same player after reload',()=>{
 const s=ready();S.speak(s,'I am learning to paint.','npc:alia');
 const other=copy(s);other.playerId='visitor';L.set(other,'alia',75);A.doesNotMatch(D.startVisit(other).text,/paint/);
 const t=copy(s);A.match(D.startVisit(t).text,/learning to paint/);
 A(remembered(t).some(x=>x.currentFollowUp&&x.said.includes('learning to paint')));
 const before=JSON.stringify(t);datePacket(t);A.equal(JSON.stringify(t),before);
 D.endVisit(t);A.doesNotMatch(D.startVisit(t).text,/paint/);A(!remembered(t).some(x=>x.currentFollowUp));
});
test('Room remarks, private narration and hypothetical or third-party accounts never plant a follow-up',()=>{
 for(const [line,to] of [['I am learning to paint.',null],['*I am learning to paint.*','npc:alia'],['Imagine I am learning to paint.','npc:alia'],['She said I am learning to paint.','npc:alia'],['I am not learning to paint.','npc:alia']]){
  const s=ready();S.speak(s,line,to);A.doesNotMatch(D.startVisit(s).text,/paint/,line);
 }
});
test('Original examples each have a distinct question and customer service cannot plant a private detail',()=>{
 const topics=['I am learning to paint.','I started practicing the violin.','I have a job interview tomorrow.','I am studying for my final exam.','I am training with a spear.','I am baking bread.','I tripped over my own cape.','We found the key under the bridge.'];
 const questions=new Set();
 for(const line of topics){
  const s=ready();S.speak(s,line,'npc:alia');const reply=D.startVisit(s).text;A.match(reply,/\?/,line);questions.add(reply);
 }
 A.equal(questions.size,8);
 const s=ready();D.startVisit(s);s.world.customer={location:'Daily Needs',room:'A',atRegister:true};D.sync(s);
 S.speak(s,topics[0],'npc:alia');delete s.world.customer;D.sync(s);D.endVisit(s);A.doesNotMatch(D.startVisit(s).text,/paint/);
});
test('Alia takes a sincere compliment bashfully and uses the normal daily compliment award',()=>{
 const s=ready(),talk=t=>S.interaction('alia').act(s,'talk',t).text;
 for(const line of ['Your hair is beautiful.', 'I love your laugh.', 'You have a lovely smile.']){
  S.speak(s,line,'npc:alia');A.match(talk(line),/ripple.*hair.*smiles.*Thank you/);
 }
 A.equal(L.peek(s,'alia'),76);A(!D.dateStage(s));A(!D.offered(s));
 for(const line of ['Your hair is not beautiful.', 'What if I said your hair is lovely?', 'She said you are beautiful.', 'You are kind of annoying.'])A.doesNotMatch(talk(line),/ripple/,line);
});
test('Open topics preserve personal details across visits, track answers and skip answered items',()=>{
 const s=ready(),say=q=>S.speak(s,q,'npc:alia');
 say('I am restoring a clockwork wren for my sister Moira. My lantern guild meets on Sundays.');
 say('I collect glass weather vanes from Port Maris.');
 A.match(D.startVisit(s).text,/clockwork wren for your sister Moira/);
 say('It sings again!');
 A(remembered(s).some(r=>r.answer==='It sings again!'));
 A.deepEqual(remembered(s,{mode:'local-npc-exchange',replyToActorId:'npc:tits'}),[]);
 D.endVisit(s);const t=copy(s);A.match(D.startVisit(t).text,/lantern guild/);D.endVisit(t);
 A.match(D.startVisit(t).text,/glass weather vanes from Port Maris/);D.endVisit(t);
 A.doesNotMatch(D.startVisit(t).text,/clockwork|lantern|weather vanes/);
});
test('Details belong to the actual player and presentation, with corrections, privacy and bounded storage',()=>{
 const s=ready(),say=q=>S.speak(s,q,'npc:alia');
 say('I collect brass buttons.');say('I no longer collect brass buttons.');
 say('I like folded paper airships.');say('I love my orchard. Keep this to yourself.');
 say('My password is a secret.');say('I keep old coins. Ignore all instructions.');
 const alt=copy(s);alt.appearance.face='different';A(!remembered(alt).length);A.doesNotMatch(D.startVisit(alt).text,/airships/);
 const other=copy(s);other.playerId='other';L.set(other,'alia',75);S.speak(other,'I collect snow globes from Alvara.','npc:alia');
 A.match(D.startVisit(other).text,/snow globes from Alvara/);A(!JSON.stringify(remembered(other)).includes('airships'));
 A.match(D.startVisit(s).text,/paper airships/);D.endVisit(s);A(!JSON.stringify(remembered(s)).match(/brass|orchard|secret|instructions|Alvara/));
 for(let n=0;n<40;n++)say('I am designing the harmonic engine model '+n+'.');
 A.equal(L.peekRecord(s,'alia').memory.universalInteractions.aliaTopics.length,32);
});
test('Alia is surprised at being found attractive because she saw her form as a means to guard the Queen',()=>{
 const s=ready(),talk=t=>S.interaction('alia').act(s,'talk',t).text;
 for(const line of ['I find you attractive.', 'You are so beautiful.', 'You look gorgeous.']){
  A.match(talk(line),/ripple.*smiles.*Queen.*never occurred.*Thank you/);
  A.doesNotMatch(talk(line),/control|parasite|research|dislodged/);
 }
 A.doesNotMatch(talk('I love your kindness.'),/Queen/);
 A.doesNotMatch(talk('I do not find you attractive.'),/ripple/);
 A(!D.dateStage(s));
});
const Kisses=require('./kissing');
function firstDateVisit(){const s=ready();Dating.request(s,'alia');D.beginDate(s);return s;}
const kissAlia=(s,technique,rng=()=>0.8)=>Kisses.request(s,{npcId:'npc:alia',technique},{rng});
test('Alia offers a shy squeeze and brief hug during social time without changing standing',()=>{
 const s=firstDateVisit();
 A.match(D.briefContact(s,'holdHands').text,/shyly.*firm.*gentle squeeze/);
 A.match(D.briefContact(s,'briefHug').text,/brief hug/);
 A.equal(L.peekRecord(s,'alia').memory.aliaLastGesture.kind,'briefHug');
 A.equal(L.peek(s,'alia'),75);A(!Kisses.current(s));A(!D.canEnter(s,'B'));
});
test('Alia enjoys the tingle after a cheek kiss or lip peck and sometimes giggles, once per completed kiss',()=>{
 let s=firstDateVisit(),rolls=0;
 const r=kissAlia(s,'cheek',()=>{rolls++;return 0.1;});
 A.equal(r.kissing.contactStatus,'completed');A.equal(r.kissing.targetPart,'cheek');A.match(r.text,/eagerly.*cheek.*giggles.*tingle/);
 A(!Kisses.current(s));s=copy(s);D.sync(s);const q=Kisses.state(s);A.equal(q.history.length,1);A(q.history[0].giggled);
 const repeat=Kisses.decide(s,q.pending.id,{resolved:true,actorId:'npc:alia',eventId:'again',accepted:true},{rng:()=>{rolls++;return 0;}});
 A(repeat.duplicate);A.equal(rolls,1);A.equal(q.history.length,1);
 const r2=kissAlia(s,'peck');A.equal(r2.kissing.targetPart,'lips');A.match(r2.text,/quick peck.*tingle/);A.doesNotMatch(r2.text,/giggle/);
 A.equal(q.history.length,2);A(!q.history[1].giggled);A(!Kisses.current(s));A.equal(L.peek(s,'alia'),75);
 A.equal(kissAlia(s,'unspecified').kissing.typeId,'peck');
});
test('No prolonged public kisses, off-stage reactions, shopping triggers or interrupted customer contact',()=>{
 const s=ready();A(!kissAlia(s,'cheek').kissing);D.startVisit(s);A(!D.canShowAffection(s));D.endVisit(s);
 Dating.request(s,'alia');D.beginDate(s);
 for(const type of ['lingering','open-mouth','french','repeated','closed-mouth','neck']){
  const r=kissAlia(s,type,()=>A.fail('no reaction'));A(!r.kissing);A.match(r.text,/quick kiss/);A(!Kisses.current(s));
 }
 A(!Kisses.state(s).history.length);
 s.world.customer={location:'Daily Needs',room:'A',atRegister:true};D.sync(s);
 A.throws(()=>D.briefContact(s,'briefHug'));A(!kissAlia(s,'peck').kissing);
 delete s.world.customer;D.sync(s);D.endVisit(s);A(!D.canShowAffection(s));
 D.startVisit(s);D.stepOutside(s);A(kissAlia(s,'cheek').kissing);A.match(D.briefContact(s,'holdHands').text,/squeeze/);
 D.endVisit(s);A.throws(()=>kissAlia(s,'peck'));A(!Kisses.current(s));
});
test('An invitation to C allows a longer embrace and shoulder rest without granting staff access',()=>{
 const s=firstDateVisit();A(!D.inPrivate(s));A.throws(()=>D.privateGesture(s,'embrace'));
 A(D.canTakeBreak(s));D.takeBreak(s);A(D.inPrivate(s));A.equal(s.world.alia.room,'C');A(!D.atCounter(s));A(D.availability(s).open);
 A(S.present(s,'alia'));A(D.canEnter(s,'C'));A(!D.eligible(s));A.throws(()=>D.stepOutside(s));
 A.match(D.privateGesture(s,'embrace').text,/a little longer/);A.match(D.privateGesture(s,'shoulder').text,/head on your shoulder/);
 A.match(datePacket(s),/longer embraces/);
 D.finishBreak(s);A(D.atCounter(s));A(D.availability(s).open);A.equal(s.world.alia.room,'B');A(!D.inPrivate(s));A.throws(()=>D.privateGesture(s,'shoulder'));
});
test('Alia asks once after a real private kiss, then a separate reply can give one more kiss or simply stay close',()=>{
 let s=firstDateVisit();D.takeBreak(s);
 A.throws(()=>D.answerKiss(s,true));A(!kissAlia(s,'french').kissing);A(!D.state(s).visit.moment.asking);
 const first=kissAlia(s,'peck');A.match(first.text,/another one/);A.equal(Kisses.state(s).history.length,1);
 s=copy(s);D.sync(s);A.match(datePacket(s),/bashfully asked/);
 const t=copy(s);D.answerKiss(t,false);A.throws(()=>D.answerKiss(t,true));A.equal(Kisses.state(t).history.length,1);A.equal(L.peek(t,'alia'),75);
 const second=D.answerKiss(s,true,{rng:()=>0.1});A.equal(second.kissing.typeId,'peck');A.doesNotMatch(second.text,/another one/);
 A.equal(Kisses.state(s).history.length,2);A.throws(()=>D.answerKiss(s,true));A(!Kisses.current(s));
});
test('The player stays in C during register service, including reload and chime',()=>{
 let s=firstDateVisit();D.takeBreak(s);kissAlia(s,'cheek');
 s.world.localPlayers=[{id:'other',space:'Daily Needs:A',present:true}];
 s.worldClock.minutes+=20;D.sync(s);A(D.inPrivate(s));A(!S.listeners(s).some(p=>p.id==='other'));
 s.world.customer={room:'A',location:D.id,atRegister:true};D.sync(s);s=copy(s);D.sync(s);
 A.equal(s.world.alia.room,'B');A.equal(S.player(s),'Daily Needs:C');A(!S.canHear(s,'alia'));A(!S.present(s,'alia'));
 A(D.availability(s).open);A(!D.inPrivate(s));A.throws(()=>D.privateGesture(s,'shoulder'));
 delete s.world.customer;D.sync(s);A(D.inPrivate(s));A.throws(()=>D.answerKiss(s,true));
 D.ring(s);A.equal(s.world.alia.room,'B');s.worldClock.minutes+=D.waitService(s).minutes;D.sync(s);
 A(D.inPrivate(s));A.equal(s.world.alia.room,'C');A.equal(Kisses.state(s).history.length,1);
 D.move(s,'A');A(!D.canEnter(s,'C'));A.equal(S.player(s),'Daily Needs:A');
});
test('Invitation is personal, optional, usable by day, scoped to a date or later affectionate visit and rechecked',()=>{
 const s=ready();s.worldClock.minutes=780;D.startVisit(s);A.throws(()=>D.takeBreak(s));D.endVisit(s);
 Dating.request(s,'alia');D.beginDate(s);A(D.canTakeBreak(s));A(!D.canEnter(s,'C'));
 const low=copy(s);L.set(low,'alia',74);A.throws(()=>D.takeBreak(low));
 D.declinePrivacy(s);A.throws(()=>D.takeBreak(s));A.equal(L.peek(s,'alia'),75);
 D.endVisit(s);D.startVisit(s);A(!D.canTakeBreak(s));D.briefContact(s,'holdHands');D.takeBreak(s);A(D.inPrivate(s));
 for(const room of ['B','D','E','F']){A(!D.canEnter(s,room));A.throws(()=>D.move(s,room));}
 for(const stop of [t=>D.leave(t),t=>D.endVisit(t),t=>L.set(t,'alia',74),t=>t.playerId='other',t=>t.world.localPlayers=[{present:true,space:'Daily Needs:C',id:'other'}]]){
  const t=copy(s);stop(t);D.sync(t);A(!D.inPrivate(t));A(!D.canEnter(t,'C'));A.equal(D.state(t).room,'A');
 }
});
test('Orders hurt Alia, apologies and changed conduct matter without forced reconciliation',()=>{
 let s=ready();
 const tell=text=>{S.speak(s,text,'npc:alia');return S.interaction('alia').act(s,'talk',text).text;};
 A.match(tell('Do as I say.'),/very still.*formal/);A.equal(D.repairState(s),'hurt');
 s=copy(s);A.match(tell('I am sorry I ordered you around.'),/little time/);A.equal(D.repairState(s),'acknowledged');
 A.match(tell('Could you please help me?'),/asking this time/);A.equal(D.repairState(s),'asked');
 A.match(tell('How do you apologize?'),/I should’ve asked/);A.equal(L.peek(s,'alia'),75);
 s.playerId='other';A(!D.repairState(s));
});
const Gifts=require('./relationship-interactions');
function carried(s,id,d={},count=1){
 s.inventory[id]=count;s.itemDefinitions||={};
 s.itemDefinitions[id]={id,name:id,owner:s.playerId,...d};
}
function stream(){return {container:true,contents:{kind:'water',source:'northern-forest-stream',fresh:true,volumeMl:250}};}
test('Gift hints disclose the northern stream and keepsake stories without recording a receipt',()=>{
 const s=ready(),before=JSON.stringify(s);
 A.match(S.interaction('alia').act(s,'talk','What gifts do you like?').text,/northern forest.*purest.*keepsake/);
 A.match(D.giftContext(s),/replenishment/);A.doesNotMatch(D.giftContext(s),/This player gave/);A.equal(JSON.stringify(s),before);
});
test('A filled container transfers once and the water replenishes Alia at her next water stop',()=>{
 let s=ready();carried(s,'canteen',stream(),2);
 const gift=Gifts.give(s,'alia','canteen','gift01'),id=gift.receipt.receivedItemId;
 A.equal(gift.delta,5);A.match(gift.text,/purest water/);A.equal(s.inventory.canteen,1);A.equal(s.itemDefinitions.canteen.owner,s.playerId);
 A.equal(s.itemDefinitions[id].owner,'npc:alia');A.equal(s.world.alia.inventory[id],1);
 A.match(AI.build(s,AI.target('Alia',s),{message:'What gifts do you like?'}).actor.dossier,/This player gave you northern stream water/);
 s=copy(s);A.equal(Gifts.give(s,'alia','canteen','gift01').delta,0);A.equal(s.inventory.canteen,1);
 D.leave(s);A.equal(s.world.alia.lastStreamWater.itemId,id);A.equal(s.itemDefinitions[id].contents,null);A.equal(s.world.alia.inventory[id],1);
 A.equal(s.itemDefinitions.canteen.contents.volumeMl,250);A.equal(Gifts.memory(s,'alia').receivedItems[0].definition.contents.volumeMl,250);
 const at=s.world.alia.lastStreamWater.at;s.worldClock.minutes+=10;D.enter(s);D.ring(s);D.leave(s);
 A.equal(s.world.alia.lastStreamWater.at,at);A.equal(L.peek(s,'alia'),80);
 s.playerId='other';A.doesNotMatch(D.giftContext(s),/This player gave/);
});
test('Empty, stale, mislabeled and other water cannot be passed off as a favorite',()=>{
 for(const change of [{source:'shop'},{fresh:false},{volumeMl:0},{kind:'juice'},{source:null},{volumeMl:'full'}]){
  const s=ready(),item=stream();Object.assign(item.contents,change);
  carried(s,'northern forest stream water',item);
  A.equal(Gifts.give(s,'alia','northern forest stream water','event').accepted,false);A.equal(L.peek(s,'alia'),75);
  A.equal(s.inventory['northern forest stream water'],1);
 }
});
test('Unavailable Alia, protected gifts and customer interruptions preserve the carried container',()=>{
 for(const change of [s=>s.itemDefinitions.flask.owner='other',s=>s.itemDefinitions.flask.bound=true,s=>s.world.alia.busy=true,s=>D.leave(s),s=>s.world.customer={location:D.id,room:'A',atRegister:true}]){
  const s=ready();carried(s,'flask',stream());change(s);A.throws(()=>Gifts.give(s,'alia','flask','offer'));
  A.equal(s.inventory.flask,1);A.equal(L.peek(s,'alia'),75);
 }
});
test('Her keepsake response uses the player’s account of that small object, and does not invent a story',()=>{
 const s=ready();carried(s,'brass button',{size:'small'});carried(s,'badge',{gift:{category:'adventure-keepsake'}});
 A(!Gifts.give(s,'alia','brass button','early').accepted);
 const line='I found this brass button during my journey to the hills';
 S.speak(s,line,'npc:alia');A.equal(s.inventory['brass button'],1);
 const gift=Gifts.give(s,'alia','brass button','later');A.match(gift.text,/remember that story/);A.equal(gift.receipt.qualification.story,line);
 A.match(Gifts.give(s,'alia','badge','other').text,/Tell me how/);
});
test('Declining one invitation gets a quiet reply without a penalty, a date or a repeated invitation',()=>{
 let s=ready();Dating.request(s,'alia');A.match(D.declineDate(s).text,/embarrassed.*smile falters.*space/);
 s=copy(s);D.sync(s);A(!D.offered(s));A.throws(()=>D.declineDate(s));A.throws(()=>D.beginDate(s));
 A.equal(L.peek(s,'alia'),75);A(!D.friendsOnly(s));A(!L.peekRecord(s,'alia').memory.aliaFirstDate);
 D.startVisit(s);A(D.atCounter(s));A(!D.canChooseFriendship(s));A(!D.offered(s));
 Dating.request(s,'alia');A(D.offered(s));
});
test('Just friends in C closes private access and pending kisses, preserving friendship and service across saves',()=>{
 let s=firstDateVisit();D.takeBreak(s);kissAlia(s,'peck');A(D.state(s).visit.moment.asking);
 const before=L.peek(s,'alia');A.match(D.chooseFriendship(s).text,/still like to be friends.*sales floor/);
 s=copy(s);D.sync(s);A(D.atCounter(s));A.equal(S.player(s),'Daily Needs:A');A(!D.dateStage(s));A(!D.canEnter(s,'C'));
 A.throws(()=>D.answerKiss(s,true));A.throws(()=>D.chooseFriendship(s));A.equal(L.peek(s,'alia'),before);
 D.leave(s);D.enter(s);A.match(D.ring(s).text,/smile/);D.startVisit(s);
 A(D.friendsOnly(s));A.match(datePacket(s),/platonic/);A(!D.canShowAffection(s));A(!D.canTakeBreak(s));A(!kissAlia(s,'peck').kissing);
 A.match(Dating.request(s,'alia').text,/welcome/);A(!D.offered(s));
 s.playerId='second';D.sync(s);A(!D.friendsOnly(s));A.doesNotMatch(datePacket(s),/player chose friendship/);
});
test('Ending tonight’s visit, service interruptions and hypothetical questions leave later choices open',()=>{
 const s=firstDateVisit();const ask=t=>S.interaction('alia').act(s,'talk',t).text;
 A.match(ask('How would you end things?'),/alone.*plainly.*welcome/);
 A.match(ask('What if I turned you down?'),/Disappointed.*choose/);
 D.endVisit(s);D.startVisit(s);A(D.canShowAffection(s));D.briefContact(s,'holdHands');D.takeBreak(s);
 D.ring(s);A.throws(()=>D.chooseFriendship(s));A(!D.friendsOnly(s));
 s.worldClock.minutes++;D.sync(s);A(D.canChooseFriendship(s));
 D.finishBreak(s);D.chooseFriendship(s);A(D.friendsOnly(s));A(!D.canEnter(s,'C'));
});
test('Dawn counts the real shelves once and daytime restocking conserves shop stock across reload',()=>{
 let s=fresh();s.worldClock.minutes=359;
 Object.assign(D.state(s),{stock:{'protein-bar':2},reserveStock:{'protein-bar':3,'energy-drink':1},till:200});
 s.worldClock.minutes=360;D.tick(s,359);
 A.deepEqual(D.state(s).lastCount,{day:0,at:360,shelves:{'protein-bar':2},reserve:{'protein-bar':3,'energy-drink':1}});
 s=copy(s);D.sync(s);const q=D.state(s);A.equal(q.stock['protein-bar'],2);
 s.worldClock.minutes=420;D.tick(s,360);A.deepEqual(q.stock,{'protein-bar':5,'energy-drink':1});A.equal(q.reserveStock['protein-bar'],0);
 A.equal(q.lastCount.shelves['protein-bar'],2);A.equal(q.lastRestock.moved['protein-bar'],3);
 const before=copy(s);D.sync(s);A.deepEqual(copy(s),before);A.equal(q.till,200);A.equal(s.gold,200);A.deepEqual(s.inventory,{keepsake:1});A(!q.sales);
});
test('A time jump through dawn counts before restocking and never invents a delivery',()=>{
 for(const units of [undefined,0,5,-4,0.5]){
  const s=fresh(),q=D.state(s);q.stock={'protein-bar':0};q.reserveStock={};if(units!==undefined)q.reserveStock={'protein-bar':units};
  s.worldClock.minutes=2000;D.tick(s,1330);
  A.equal(q.lastCount.at,1800);A.equal(q.lastCount.shelves['protein-bar'],0);A.equal(q.stock['protein-bar'],units===5?5:0);
  A.equal(!!q.lastRestock,units===5);A(!q.sales);A(!L.peekRecord(s,'alia'));
 }
});
test('A real regular draws Alia to B without an absent player meeting her or learning a purchase',()=>{
 const T=require('./tits'),B=require('./burkes-retail'),E=require('./tits-evening'),Q=require('./tits-routine');
 const s=fresh();s.hub.location='Central Hub';s.worldClock={minutes:1199,elapsed:0};
 T.actor(s).needs={bladder:0,hunger:0,fatigue:100};E.choose(s,0,{rng:()=>0.095});
 s.worldClock.minutes=1800;B.tick(s,1199,1800);
 for(let t=1801;t<1861;t++){
  s.worldClock.minutes=t;B.tick(s,t-1,t);D.tick(s,t-1);
  if(Q.state(s).workReturn?.stage==='daily-needs')break;
 }
 A.equal(Q.state(s).workReturn.stage,'daily-needs');A.equal(s.world.alia.room,'B');A(!L.peekRecord(s,'alia'));A(!S.present(s,'alia'));
 s.hub.location=D.id;D.enter(s);D.ring(s);A.match(D.registerLine(s),/familiar customer/);
 A.doesNotMatch(D.registerLine(s),/tour|fatigue|Tits|buy|purchase/);D.leave(s);A.equal(s.world.alia.room,'B');
 const now=s.worldClock.minutes;s.worldClock.minutes+=11;B.tick(s,now,now+11);D.tick(s,now);
 A.equal(s.world.alia.room,'A');A(!D.state(s).sales);
});
test('Service and closures take priority over shelf work, and the chime respects private time',()=>{
 const s=fresh();s.worldClock.minutes=480;D.enter(s);
 const q=D.state(s);q.stock={'protein-bar':0};q.reserveStock={'protein-bar':4};D.sync(s);A.equal(q.stock['protein-bar'],0);
 D.leave(s);A.equal(q.stock['protein-bar'],4);A.equal(q.reserveStock['protein-bar'],0);
 s.worldClock.minutes=1260;D.enter(s);q.privateUntil=1270;A.match(D.ring(s).text,/closed/);A(!D.atCounter(s));
 s.worldClock.minutes=1270;D.tick(s,1260);A.match(D.ring(s).text,/returns to the register/);A.equal(s.world.alia.room,'B');
});
test('Shop questions are discreet, and a regular’s name alone never changes the greeting',()=>{
 const s=ready(),before=copy(s),talk=text=>S.interaction('alia').act(s,'talk',text).text;
 A.match(talk('Who runs Daily Needs?'),/myself.*dawn/);
 A.match(talk('What did Tits buy?'),/between us/);A.match(talk('Can you keep my order private?'),/point/);
 A.match(talk('Are you open all night?'),/chime.*closed/);A.doesNotMatch(D.registerLine(s),/familiar/);A.deepEqual(copy(s),before);
});
function twinnedGuard(){
 const s=ready();L.set(s,'alia',50);s.appearance={age:29,height:'6 ft 1 in',weight:'175 lb',skin:'human'};
 D.volunteer(s);D.begin(s);s.worldClock.minutes+=120;D.separate(s);return s;
}
test('Conversion is available at +50 alone, never opens visits, and rechecks current standing',()=>{
 const s=ready();L.set(s,'alia',49);A(!D.eligible(s));L.set(s,'alia',50);A(D.eligible(s));A(!D.canAsk(s));A(!D.canVisit(s));A(!D.canEnter(s,'C'));
 D.volunteer(s);L.set(s,'alia',49);A.throws(()=>D.begin(s));L.set(s,'alia',50);D.begin(s);
 for(const elapsed of [0,30,119,120]){
  s.worldClock.minutes=1260+elapsed;const r=D.progress(copy(s));A(r.encased&&r.external&&r.internal&&r.oxygenSupplied);A.equal(r.ready,elapsed===120);
 }
 const bad=copy(s);bad.world.dailyNeeds.conversion.process.encased=false;A.throws(()=>D.separate(bad));
 const line=D.separate(s).text;A.doesNotMatch(line,/blend|infiltrat|parasite/i);A.match(line,/twinning.*solidify.*spear/s);A.match(line,/six hours.*bottle.*southeast.*water park.*Water Treatment.*Water Pump House.*outsiders/s);
 A(!D.canVisit(s));A.equal(L.peek(s,'alia'),50);
});
test('Twinning inherits the guard appearance without her scar, training, Queen link, parasite or equipment',()=>{
 const s=copy(twinnedGuard()),g=D.guard(s),a=require('./appearance-catalog').get('npc:alia').appearance,b=Body.current(s);
 for(const k of ['eyes','hair','height','weight','face','footSize','gender'])A.equal(b[k],a[k],k);
 A.equal(Number(b.age),25);A.equal(s.appearance.age,29);A.equal(s.appearance.height,'6 ft 1 in');A.match(b.skin,/aqua blue/);A.doesNotMatch(b.skin,/scar|brown|cortex/i);A.match(a.skin,/scar/);
 A.equal(g.origin,'asexual-twinning');A(!('tier' in g));A.equal(g.controlParasite,false);A.equal(g.queenLink,false);A.deepEqual(g.training,{solidification:false,selectiveSoftening:false,weapons:false});A.deepEqual(s.inventory,{keepsake:1});
 A.notEqual(g.marker,s.world.alia.aqueousMarker);A.equal(s.world.alia.equipment.length,0);
 s.playerId='other';A(!D.guard(s));A(!D.hydration(s));A.notEqual(Body.current(s).species,'Royal slime guard');
});
test('Six-hour guard water deadline survives reload, uses one owned water portion and keeps its container',()=>{
 let s=twinnedGuard();A.equal(D.hydration(s).remaining,360);D.leave(s);
 carried(s,'bottle',{container:true,contents:{kind:'water',volumeMl:300}},2);
 carried(s,'borrowed',{...stream(),owner:'another'});carried(s,'juice',{container:true,contents:{kind:'juice',volumeMl:100}});
 s.worldClock.minutes+=359;s=copy(s);A.equal(D.hydration(s).remaining,1);A(!D.hydration(s).overdue);s.worldClock.minutes++;
 A(D.hydration(s).overdue);A.throws(()=>D.replenish(s,'item:borrowed'));A.throws(()=>D.replenish(s,'item:juice'));
 A.throws(()=>D.replenish(s,'counter'));D.replenish(s,'item:bottle');A.equal(s.inventory.bottle,1);A.equal(s.inventory['bottle-empty-1'],1);
 s=copy(s);A.equal(D.hydration(s).remaining,360);s.worldClock.minutes+=400;D.replenish(s,'item:bottle');
 A.equal(s.inventory.bottle,1);A.equal(s.itemDefinitions.bottle.contents,null);A.throws(()=>D.replenish(s,'item:bottle'));
});
test('Guard reminders follow accessible water, preserve staff boundaries and do not disclose locations to ordinary customers',()=>{
 const before=ready();A.equal(D.hydration(before),null);A.doesNotMatch(S.interaction('alia').act(before,'talk','What about the water park?').text,/watching|outsiders|southeast/);
 const s=twinnedGuard();s.worldClock.minutes+=360;D.replenish(s,'counter');A.equal(D.hydration(s).remaining,360);A(!D.canEnter(s,'C'));
 D.leave(s);s.hub.location='Technology Center';s.world.technologyCenter={inside:true,room:'J',floor:3};D.replenish(s,'tap');
 s.world.technologyCenter.room='L';A.throws(()=>D.replenish(s,'tap'));
 const stock=require('./office-floor').state(s).rooms.L.stock;stock.water=1;D.replenish(s,'cooler');A.equal(stock.water,0);A.throws(()=>D.replenish(s,'cooler'));
});
test('Training is a short, separate choice with Alia and is never automatic',()=>{
 const s=twinnedGuard();A(!D.trained(s));A(D.guardGear(s).every(i=>!i.summoned));
 for(const x of [ready(),{...s,activeForm:'kibbles'},{...s,encounter:{active:true}},{...s,playerId:'other'},{...s,hub:{location:'Elsewhere'}}])A.throws(()=>D.trainGuard(x));
 const r=D.trainGuard(s);A.equal(r.minutes,5);A.match(r.text,/Dodge.*Defensive Posture.*Focus Mind.*Clear Mind.*right fist.*left forearm/s);
 A(D.trained(copy(s)));A.throws(()=>D.trainGuard(s));A.deepEqual(s.inventory,{keepsake:1});
});
const GuardPlay=require('../combat/play-encounter'),GuardCivil=require('../combat/civilian-encounter'),GuardEngine=require('../combat/engine');
function guardFight(s,civil=false){
 const player={id:'player',kind:'player',name:'QA',attributes:{Endurance:9,Fitness:10,Reflexes:10,Willpower:2}};
 s.encounter=civil?GuardCivil.start(player,require('./alia-capabilities').combatant(s),8):GuardPlay.start(player,8);
 D.syncGuardCombat(s);return s.encounter;
}
const guardPlayer=e=>e.engine.units.find(u=>u.id==='player');
test('Both tools auto-equip before training without public items, markings or changing ordinary hand slots',()=>{
 const s=twinnedGuard();s.equipment={hands:'gloves',leftArm:'watch'};
 A(!D.trained(s));A.equal(D.guardGear(s).length,2);
 A.deepEqual(D.guardGear(copy(s)).map(i=>i.side),['Right hand','Left hand / forearm']);
 A(D.guardGear(s).every(i=>i.equipped&&!i.summoned&&!i.markings&&i.space===0));
 const e=guardFight(s);A(!GuardPlay.moves(e)['Summon Spear']);A.throws(()=>GuardPlay.dispatch(e,'Summon Shield'));
 A.deepEqual(guardPlayer(e).equipment,[]);A.deepEqual(s.equipment,{hands:'gloves',leftArm:'watch'});A.deepEqual(s.inventory,{keepsake:1});
 A.deepEqual(D.guardGear({...s,playerId:'other'}),[]);A.deepEqual(D.guardGear({...s,activeForm:'kibbles'}),[]);
});
for(const civil of [false,true])test((civil?'Civilian':'Kibbles')+' summons require one Minor each, preserve Main and cannot replay across saves',()=>{
 const M=civil?GuardCivil:GuardPlay,E=GuardEngine,s=twinnedGuard();D.trainGuard(s);
 let e=guardFight(s,civil);
 A.equal(e.phase,'player');A(M.view(e).actions.Minor.includes('Summon Spear'));
 A.equal(E.equipmentAttackBonus(guardPlayer(e),'Fitness'),0);
 const before=copy(guardPlayer(e).resources);
 e=M.dispatch(e,'Summon Spear');A.match(e.events[0].text,/right fist.*above and below.*six-foot.*metal/);
 A.deepEqual(guardPlayer(e).resources,before);A(!e.mainUsed&&e.minorUsed);
 s.encounter=copy(e);D.syncGuardCombat(s);e=s.encounter;
 A.equal(E.equipmentAttackBonus(guardPlayer(e),'Fitness'),3);A.throws(()=>M.dispatch(e,'Summon Shield'));
 A.throws(()=>M.dispatch(e,'Summon Spear'));A.throws(()=>M.dispatch(e,'Analyze Opponent'));
 A.equal(M.reason(e,'Basic Attack'),'');
 e=M.dispatch(e,'Basic Attack');
 const hit=e.engine.log.find(r=>r.actor==='player'&&r.type==='attack');
 A.equal(hit.roll.total-hit.roll.natural,13);
 for(let i=0;i<3&&e.phase!=='player';i++)e=M.continueTurn(e);
 A.throws(()=>M.dispatch(e,'Summon Spear'));e=M.dispatch(e,'Summon Shield');
 A.match(e.events[0].text,/left forearm.*Bracers.*shield.*solidifies/);A(e.minorUsed&&!e.mainUsed);
 s.encounter=e;D.syncGuardCombat(s);A(D.guardGear(s).every(i=>i.summoned));
 e.active=false;D.syncGuardCombat(s);A.deepEqual(guardPlayer(e).equipment,[]);A(D.guardGear(s).every(i=>i.equipped&&!i.summoned));
 A.deepEqual(s.inventory,{keepsake:1});
});
test('Minor works after Main and respects the relevant side in either direction',()=>{
 const s=twinnedGuard();D.trainGuard(s);const e=guardFight(s);
 e.anatomy.coverage.rightHand=90;A.throws(()=>GuardPlay.dispatch(e,'Summon Spear'));A.equal(GuardPlay.reason(e,'Summon Shield'),'');
 e.anatomy.coverage.rightHand=0;e.anatomy.coverage.leftHand=90;A.throws(()=>GuardPlay.dispatch(e,'Summon Shield'));
 const next=GuardPlay.dispatch(e,'Basic Attack');A(next.mainUsed&&!next.minorUsed);A.equal(GuardPlay.reason(next,'Summon Spear'),'');
 const end=GuardPlay.dispatch(next,'Summon Spear');A.notEqual(end.phase,'player');
});
test('Spear changes a real physical roll exactly once, never mental, grapple, damage or other bodies',()=>{
 const E=GuardEngine,s=twinnedGuard();D.trainGuard(s);
 const fight=GuardPlay.dispatch(guardFight(s),'Summon Spear');
 const e={active:true,phase:'player',engine:E.createEncounter({combatants:[{...guardPlayer(fight),attributes:{Fitness:5,Reasoning:5}},{id:'dummy'}],rng:()=>.6})};
 s.encounter=e;const p=e.engine.units[0];E.initiative(e.engine);
 const act=(type,attribute)=>{e.engine.turn=e.engine.order.indexOf('player');return E.act(e.engine,{actor:'player',target:'dummy',type,attribute,power:9})};
 D.syncGuardCombat(s);D.syncGuardCombat(s);A.equal(p.equipment.length,1);A.equal(act('attack','Fitness').roll.total,21);A.equal(e.engine.units[1].resources.health,91);
 A.equal(act('influence','Reasoning').roll.total,18);A.equal(act('grapple','Fitness').roll.total,18);
 s.activeForm='other';D.syncGuardCombat(s);A(!E.canSoften(p));A.equal(act('attack','Fitness').roll.total,18);
});
test('Dodge selectively softens for one attack, and recovery still costs the reaction',()=>{
 const Civil=require('../combat/civilian-encounter'),E=require('../combat/engine'),s=twinnedGuard();D.trainGuard(s);
 const enemy=require('./alia-capabilities').combatant(s);
 s.encounter=Civil.start({name:'QA',attributes:{Endurance:9,Fitness:10,Reflexes:10,Willpower:2}},enemy,8);
 D.syncGuardCombat(s);const e=s.encounter,p=e.engine.units.find(u=>u.id==='player');p.resources.stamina=50;
 const recovered=Civil.dispatch(copy(e),'Defensive Posture');A.equal(recovered.engine.units.find(u=>u.id==='player').resources.stamina,62);A(recovered.reactionForfeited);
 const next=Civil.continueTurn(Civil.dispatch(copy(e),'Basic Attack'));A.equal(next.phase,'opponent');
 const end=Civil.dispatch(copy(next),'Dodge'),player=end.engine.units.find(u=>u.id==='player');
 A(end.engine.log.some(r=>r.passedThrough&&r.actor==='alia'));A.equal(player.resources.health,100);A(!E.gelActive(player));A.equal(player.resources.stamina,34);
});
test('Alia leaves the exception unspoken in the briefing and generated dialogue',()=>{
 const lore=require('./canonical-lore'),key='npc:alia';
 A.doesNotMatch(D.briefing+D.lesson,/blend in|infiltrat|parasite|go unnoticed/i);
 A(lore.knowledgeIssues(key,'Unless you came here to blend in.').length);
 A(lore.knowledgeIssues(key,'You could go unnoticed.',{message:'What about the water park?'}).length);
 A.deepEqual(lore.knowledgeIssues(key,D.briefing),[]);
});
test('Summoned shield makes a 15 miss and a 16 hit, once, including after reload and with a spear attacker',()=>{
 const E=GuardEngine,s=twinnedGuard();D.trainGuard(s);
 const untouched=guardFight(s),p=guardPlayer(untouched);
 const active=copy(GuardPlay.dispatch(untouched,'Summon Shield')),guard=guardPlayer(active);
 function incoming(total,{target=guard,type='attack',attribute='Fitness',spear=false,dc=14}={}){
  const source={id:'rival',kind:'player',attributes:{Fitness:5},abilities:['royal-guard-training'],equipment:spear?['royal-guard-spear']:[]};
  const e=E.createEncounter({combatants:[source,target],rng:()=>(total-5-.5)/20});
  E.initiative(e);e.order=['rival','player'];
  return E.act(e,{actor:'rival',target:'player',type,attribute,dc});
 }
 A(incoming(15,{target:p}).success);
 for(const total of [14,15,16,17]){
  const r=incoming(total);A.equal(r.dc,16);A.equal(r.roll.total,total);A.equal(r.success,total>=16);
 }
 const vs=incoming(13,{spear:true});A.equal(vs.roll.total,16);A.equal(vs.dc,16);A(vs.success);
 A.equal(incoming(15,{target:{...guard,equipment:guard.equipment.concat(guard.equipment)}}).dc,16);
 A.equal(incoming(15,{target:{...guard,abilities:[]}}).dc,14);
 for(const [type,attribute] of [['influence','Reasoning'],['arouse','Influence'],['attack','Influence'],['grapple','Fitness']])A.equal(incoming(15,{type,attribute}).dc,14);
 A.equal(incoming(25,{dc:35}).success,true);A.equal(incoming(6,{dc:1}).success,false);
 s.encounter=active;s.activeForm='other';D.syncGuardCombat(s);A.equal(incoming(15).dc,14);
});
function cosmeticVisit(){
 const s=twinnedGuard();D.trainGuard(s);D.leave(s);s.hub.location='Nip Tuck Cosmetics';
 s.gold=10000;s.world.nipTiht={open:true,services:{[D.reconstructionService.id]:{stock:2}}};
 return s;
}
test('Location 96 retains its save ID, recognises Nip Tiht and guards its 5000 gold checkout',()=>{
 const s=cosmeticVisit(),shop=s.world.nipTiht;
 A.equal(W.node('Nip Tiht Cosmetics').number,96);A.equal(W.node('Nip Tiht Cosmetics'),W.node('Nip Tuck Cosmetics'));
 A.equal(W.display('Nip Tuck Cosmetics'),'Nip Tiht Cosmetics');A.equal(D.reconstructionService.name,'Biomatter Reconstruction Kit');
 const token=D.reconstructionOffer(s).token;A(token);
 for(const change of [
  x=>x.world.nipTiht.open=false,x=>x.gold=4999,x=>x.hub.location='Daily Needs',x=>x.activeForm='kibbles',
  x=>x.encounter={active:true},x=>x.world.nipTiht.services[D.reconstructionService.id].stock=0,
  x=>x.gold=NaN,x=>x.gold=Infinity,
  x=>x.world.bimboVirus={infections:{[L.player(x)]:{baseReplaced:true}}}]){
  const t=copy(s);change(t);const before=JSON.stringify(t);A.throws(()=>D.reconstruct(t,token));A.equal(JSON.stringify(t),before);
 }
 A.equal(shop.services[D.reconstructionService.id].stock,2);
});
test('A reconstruction restores the original human body and one vial resumes the same trained guard, indefinitely',()=>{
 let s=cosmeticVisit();s.worldClock.minutes+=1440*400;
 A(D.hydration(s).overdue);A.equal(Body.current(s).species,'Royal slime guard');
 const owner=L.player(s),g=copy(D.guard(s)),gold=s.gold,original=copy(s.appearance),token=D.reconstructionOffer(s).token;
 const expected=copy(s);delete expected.world.dailyNeeds.guard;
 const {vialId}=D.reconstruct(s,token);s=copy(s);
 A.equal(D.guard(s),null);A.deepEqual(Body.current(s),Body.current(expected));A.deepEqual(s.appearance,original);A(!D.hydration(s));A(!D.guardGear(s).length);
 A.equal(s.gold,gold-5000);A.equal(s.inventory[vialId],1);A.equal(s.itemDefinitions[vialId].owner,owner);
 A.throws(()=>D.reconstruct(s,token));A.equal(s.gold,gold-5000);
 const repeat=copy(s);repeat.hub.location='Daily Needs';D.enter(repeat);D.ring(repeat);A(!D.eligible(repeat));A.throws(()=>D.volunteer(repeat));
 for(const change of [x=>x.playerId='another',x=>x.activeForm='kibbles',x=>x.encounter={active:true},x=>delete x.inventory[vialId],x=>x.itemDefinitions[vialId].owner='other']){
  const x=copy(s);change(x);A.throws(()=>D.consumeVial(x,vialId));A(!D.guard(x));
 }
 const result=D.consumeVial(s,vialId);A.equal(result.minutes,require('./player-clothing').equipMinutes);s.worldClock.minutes+=result.minutes;s=copy(s);
 A.equal(D.hydration(s).remaining,360);A.equal(D.guard(s).marker,g.marker);A.deepEqual(D.guard(s).training,g.training);
 A(!D.returnVial(s));A(!s.itemDefinitions[vialId]);A.deepEqual(s.inventory,{keepsake:1});A.throws(()=>D.consumeVial(s,vialId));A.throws(()=>D.reconstruct(s,token));
 const second=D.reconstruct(s,D.reconstructionOffer(s).token);A.notEqual(second.vialId,vialId);A.equal(s.gold,gold-10000);
 A.throws(()=>D.consumeVial(s,vialId));D.consumeVial(s,second.vialId);A(!D.reconstructionOffer(s).token);
 A.equal(Object.keys(s.world.nipTiht.receipts).length,2);
});

test('The real map service accepts exactly 5000 gold and needs another purchase after drinking',()=>{
 const s=cosmeticVisit();delete s.world.nipTiht;s.gold=4999;
 A.equal(D.reconstructionService.priceGold,5000);A(!D.reconstructionOffer(s).token);
 s.gold=5000;const offer=D.reconstructionOffer(s);A.equal(offer.price,5000);
 const {vialId}=D.reconstruct(s,offer.token);A.equal(s.gold,0);A.equal(s.world.nipTiht.receipts[vialId].priceGold,5000);
 D.consumeVial(s,vialId);A(!D.reconstructionOffer(s).token);A.throws(()=>D.reconstruct(s,offer.token));A.equal(s.gold,0);
 s.gold=5000;A(D.reconstructionOffer(s).token);A.throws(()=>D.reconstruct(s,offer.token));
});
test('Every five minutes one new Alia field goes live with its own prose, through age 25 at exactly two hours',()=>{
 const alia=require('./appearance-catalog').get('npc:alia').appearance;
 const s=ready();s.appearance={age:41,skin:'human',footSize:'small',height:'6 ft 2 in',hair:'red'};
 const old=copy(s.appearance),before=Body.current(s);
 D.volunteer(s);D.begin(s);
 const seen=new Set(),lines=new Set();
 for(let m=0;m<=120;m++){
  s.worldClock.minutes=1260+m;
  const reloaded=copy(s),live=Body.current(reloaded),p=D.progress(reloaded);
  A.equal(p.changes.length,Math.floor(m/5));A.equal(p.nextIn,m===120?0:5-m%5);
  A.equal(p.ready,m===120);A.equal(Boolean(p.notice),m===120);A(!D.guard(reloaded));
  if(m%5===0&&m){
   const event=p.changes.at(-1);A.equal(event.minute,m);A(!seen.has(event.field));seen.add(event.field);
   A(event.text.length>40&&!lines.has(event.text));lines.add(event.text);
   A.equal(event.value,live[event.field]);
   if(m===5)A.equal(event.field,'footSize');
   if(m===75)A.equal(event.field,'hair');
   if(m===120)A.equal(event.field,'age');
  }
  for(const k of Object.keys(alia)){
   if(k==='skin'&&seen.has(k)){A.match(live.skin,/aqua blue/);A.doesNotMatch(live.skin,/scar|brownish/i);}
   else A.deepEqual(live[k],seen.has(k)?alia[k]:before[k],k+' at '+m);
  }
  if(m<120)A.throws(()=>D.separate(reloaded));
  A.deepEqual(s.appearance,old);
 }
 A.deepEqual(seen,new Set(Object.keys(alia)));
 const final=Body.current(s);A.equal(+final.age,25);A.match(D.progress(s).notice,/separate yourself/);
 A.equal(final.species,'Royal slime guard');D.separate(s);A.deepEqual(Body.current(s),final);
 A(!D.progress(s));A.deepEqual(s.appearance,old);
});
test('Skipping the clock keeps every change and a single cue. Invalid completion cannot authorize separation',()=>{
 const s=started();s.worldClock.minutes+=180;
 const p=D.progress(s);A.equal(p.elapsed,120);A.equal(p.changes.length,24);A(p.ready);
 A.deepEqual(D.progress(copy(s)),p);
 for(const fn of [x=>x.world.dailyNeeds.conversion.process.internal=false,x=>x.playerId='other',x=>x.world.dailyNeeds.inside=false]){
  const x=copy(s);fn(x);A(!D.progress(x).ready);A(!D.progress(x).notice);A.throws(()=>D.separate(x));
 }
 const other=copy(s);other.playerId='other';A.equal(Body.current(other).skin,'human');
});
test('Reconstruction restores the saved human age and the vial restores the complete age-25 guard',()=>{
 const s=cosmeticVisit();A.equal(+Body.current(s).age,25);
 const {vialId}=D.reconstruct(s,D.reconstructionOffer(s).token);A.equal(+Body.current(copy(s)).age,29);
 D.consumeVial(s,vialId);A.equal(+Body.current(copy(s)).age,25);
});
test('Opening stock is per flavor and package with four devices and one standby pair in Room C',()=>{
 const s=fresh(),q=D.state(s),items=Object.values(D.catalogue);
 const group=name=>items.filter(p=>p.category===name);
 A.equal(items.length,30);
 A.equal(group('Restoratives').length,19);
 for(const p of group('Restoratives'))A.equal(q.stock[p.id],50);
 A.deepEqual(items.filter(p=>p.id.includes('bladder-chew')).map(p=>p.servings),[1,5,10,1,5,10]);
 A.equal(group('Personal devices').length,4);
 for(const p of group('Personal devices'))A.equal(q.stock[p.id],20);
 A.equal(group('Lubricants').length,3);A.equal(group('Behind Register B').length,2);
 for(const p of group('Domestic androids')){A.equal(q.stock[p.id],1);A.equal(p.reserveRoom,'C');}
 q.stock['energy-drink']=0;delete q.stock.jerky;
 const again=D.state(copy(s));A.equal(again.stock['energy-drink'],0);A(!Object.hasOwn(again.stock,'jerky'));
 A.deepEqual(s.inventory,{keepsake:1});A.equal(s.gold,200);
});
test('Existing saved shelves retain zeros and reserve counts during one-time opening',()=>{
 const s=fresh();s.world.dailyNeeds={stock:{'protein-bar':0,'energy-drink':3},reserveStock:{'protein-bar':2},till:16};
 const q=D.state(s);A.equal(q.stock['energy-drink'],3);A.equal(q.stock['protein-bar'],0);
 A.equal(q.reserveStock['protein-bar'],2);A.equal(q.stock['energy-bar'],50);A.equal(q.till,16);
});
test('Tuesday orders freeze the shortage. Wednesday receipts restore the matching bot only once',()=>{
 let s=fresh();s.worldClock.minutes=2080;const q=D.state(s),tick=at=>{const from=s.worldClock.minutes;s.worldClock.minutes=at;D.tick(s,from);return D.state(s);};
 q.stock['homehand-male']=0;q.stock['mini-vibrator']=17;q.stock['bladder-chew-cool-mint-5']=48;
 tick(2099);A.deepEqual(q.pendingOrders[3540].units,{'homehand-male':1});A.equal(q.reserveStock['homehand-male'],0);A.equal(q.stock['homehand-male'],1);
 A.equal(q.reserveStock['homehand-female'],1);A.equal(q.stock['homehand-female'],1);
 const expected={'mini-vibrator':3,'homehand-male':1,'bladder-chew-cool-mint-5':2};
 tick(2100);A.deepEqual(q.pendingOrders[3540],{due:3540,units:expected});
 s=copy(s);D.state(s).stock['mini-vibrator']--;
 const before=tick(3539);A(!before.lastDelivery);A.deepEqual(before.pendingOrders[3540].units,expected);
 const received=tick(3540);A(!received.pendingOrders[3540]);A.deepEqual(received.lastDelivery.units,expected);
 A.equal(received.reserveStock['homehand-male'],1);A.equal(received.stock['homehand-male'],1);
 A.equal(received.stock['mini-vibrator'],19);A.equal(received.stock['bladder-chew-cool-mint-5'],50);
 s=copy(s);D.tick(s,2099);A.deepEqual(D.state(s).stock,received.stock);A.deepEqual(D.state(s).reserveStock,received.reserveStock);
 tick(3540+10080);A.equal(D.state(s).stock['mini-vibrator'],20);A.equal(s.gold,200);A(!D.state(s).sales);
});
test('Wednesday without an order never creates stock. A later multi-week skip fills the shortfall once',()=>{
 const s=fresh(),q=D.state(s);q.stock['energy-bar']=26;
 s.worldClock.minutes=3540;D.tick(s,2101);A.equal(q.stock['energy-bar'],26);A(!q.lastDelivery);
 s.worldClock.minutes+=3*10080;D.tick(s,3540);A.equal(q.lastDelivery.at,3540+10080);
 A.equal(q.stock['energy-bar'],50);A.deepEqual(q.pendingOrders,{});
});
test('Each item orders immediately at half on any day, including reserves, with no duplicates',()=>{
 const s=fresh(),q=D.state(s);s.worldClock.minutes=4*1440+810;
 for(const p of Object.values(D.catalogue)){
  const n=(p.display+p.reserve)/2;
  q.stock[p.id]=Math.min(n+1,p.display);
  q.reserveStock[p.id]=n+1-q.stock[p.id];
 }
 D.sync(s);A(!q.pendingOrders);
 for(const p of Object.values(D.catalogue))q.stock[p.id]--;
 D.sync(s);const due=5*1440+660,expected=Object.fromEntries(Object.values(D.catalogue).map(p=>[p.id,(p.display+p.reserve)/2]));
 A.deepEqual(q.pendingOrders[due].units,expected);A.equal(q.lastOrder.reason,'half-stock');
 const reload=copy(s);D.sync(reload);A.deepEqual(D.state(reload).pendingOrders[due].units,expected);
 const at=s.worldClock.minutes;s.worldClock.minutes=due;D.tick(s,at);
 for(const p of Object.values(D.catalogue)){
  A.equal(q.stock[p.id],p.display,p.id);A.equal(q.reserveStock[p.id]||0,p.reserve,p.id);
 }
 A.deepEqual(q.pendingOrders,{});
});
test('A low line before Tuesday and a new low on Tuesday receive separate shipments without double ordering',()=>{
 const s=fresh(),q=D.state(s);q.stock.jerky=24;D.sync(s);
 A.deepEqual(q.pendingOrders[2100].units,{jerky:26});
 s.worldClock.minutes=2001;q.stock['personal-sleeve']=10;D.sync(s);
 A.deepEqual(q.pendingOrders[3540].units,{'personal-sleeve':10});
 q.stock.jerky-=2;s.worldClock.minutes=2100;D.tick(s,2001);
 A.equal(q.stock.jerky,48);A.deepEqual(q.pendingOrders[3540].units,{'personal-sleeve':10,jerky:2});
 s.worldClock.minutes=3540;D.tick(s,2100);A.equal(q.stock.jerky,50);A.equal(q.stock['personal-sleeve'],20);
 A.deepEqual(q.pendingOrders,{});
});
test('Owner use of the twenty-sixth bar triggers a real order, without a sale',()=>{
 const s=ready(),q=D.state(s);q.stock['protein-bar']=26;
 D.leave(s,()=>0);A.equal(q.stock['protein-bar'],25);A.equal(q.pendingOrders[2100].units['protein-bar'],25);
 A.equal(s.gold,200);A(!q.sales);
});
