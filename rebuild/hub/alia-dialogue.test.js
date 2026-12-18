// Offline dialogue through directed speech and the same NPC handler as the composer.
const D=require('./daily-needs'),S=require('./scene-presence'),A=require('node:assert/strict');
const R=require('./daily-needs-retail'),C=require('./alia-character');
D.install();
function fresh(){
 const s={slot:3,playerId:'test',name:'Player',worldClock:{minutes:1260},world:{},hub:{location:D.id},
 forms:{},appearance:{skin:'human'},gold:200,inventory:{keepsake:1},settings:{aiEnabled:false,aiNarration:false}};
 D.enter(s);D.ring(s);return s;
}
function ask(s,t,re){
 const e=S.speak(s,t,'npc:alia');
 const line=S.interaction('alia').act(s,'talk',e.text).text;
 A.match(line,re,t+' => '+line);
 return line;
}
const s=fresh(),q=s.world.dailyNeeds;
R.edit(s,'energy-bar',1);
const financial=()=>JSON.stringify([q.stock,q.basket,s.gold,s.inventory]);
const prior=financial();
ask(s,'What’s the least expensive beverage to keep me awake?',/Second Wind.*12 gold.*35/);
const saved=JSON.parse(JSON.stringify(s));
ask(saved,'Could I get something less expensive?',/Trail Spark.*9 gold/);
ask(saved,'Any other flavors?',/Honey Oat.*Peanut Crunch/);
ask(saved,'What about honey oat?',/Honey Oat.*9 gold/);
ask(saved,'Does it work in battle?',/Main action/);
ask(s,'I have only ten gold and feel drowsy.',/Trail Spark/);
ask(s,'I have only 6 gold and an empty stomach.',/Trail Pack.*6 gold/);
ask(s,'Something filling for under 6 gold?',/lowest price.*6 gold/);
ask(s,'I feel tired and hungry.',/fatigue by 20 and hunger by 10/);
ask(s,'Which snack fills me up most?',/jerky.*40/);
ask(s,'Do you carry bladder chews?',/single.*8 gold.*5-pack.*35 gold.*10-pack.*60 gold/);
ask(s,'What about the ten pack?',/10-pack.*60 gold.*30 per chew/);
ask(s,'How much is the anti-arousal pill?',/Settle.*20 gold.*reduces arousal/);
ask(s,'Will taking Settle slow the virus?',/won’t slow the virus/);
ask(s,'And the Spark tablet?',/Spark.*20 gold.*\+20/);
ask(s,'Can I get a household robot?',/Homehand.*1500 gold.*laundry/);
ask(s,'What is on offer?',/trail food/);
ask(s,'I want to buy a protein bar.',/Trail Pack/);
A.equal(financial(),prior);
A.equal(C.detail('I need an energy drink'),null);
A.equal(C.detail('I am making a bronze seahorse'),'I am making a bronze seahorse');
console.log('PASS needs, prices, package choice, saved context, no automatic sale or shopping callback');
q.stock['energy-drink-black-cherry']=0;
ask(s,'Do you have Black Cherry?',/sold out.*Citrus Rush.*Tropical Lime/);
ask(s,'What other flavors have you got?',/Citrus Rush and Tropical Lime/);
q.stock['energy-drink']=4;
ask(s,'How many are left?',/Citrus Rush.*4 left/);
q.stock['energy-drink']=0;
ask(s,'How many are left now?',/sold out.*Tropical Lime/);
q.stock['energy-drink-tropical-lime']=0;
ask(s,'What have you got for fatigue?',/Trail Spark/);
ask(s,'Can I buy a drink?',/sold out/);
console.log('PASS stock and available flavors are rechecked on each turn');
for(const reset of [
 s=>{D.leave(s);D.enter(s);D.ring(s);},
 s=>{s.worldClock.minutes+=16;},
 s=>{s.playerId='different';},
 s=>{s.appearance.face='different';},
 s=>{ask(s,'What if the stars fall?',/guess/);}
]){
 const x=fresh();ask(x,'Cheapest energy drink?',/Second Wind/);reset(x);
 A.doesNotMatch(ask(x,'Anything cheaper?',/./),/gold\.|Trail Spark|Second Wind/);
}
console.log('PASS shopping context clears on exit, timeout, different player or presentation, and topic change');
ask(s,'Do you chew?',/pretend to chew/);
ask(s,'Do you ever get hungry?',/company/);
ask(s,'How are you these days?',/day been/);
ask(s,'Not great.',/company/);
ask(s,'Just some company please.',/quiet/);
ask(s,'I had a terrible day.',/company/);
ask(s,'I am repairing a robot.',/original/);
ask(s,'Are you ever tired?',/sleep/);
ask(s,'What kind of stories do you like?',/close call/);
ask(s,'I am mending the town clock.',/original/);
ask(s,'What time do you close up?',/bell|chime/);
ask(s,'Do you have CCTV covering the till?',/whole sales floor/);
ask(s,'Can they hear me?',/no audio/);
ask(s,'Could you show me the recordings?',/private/);
ask(s,'What did Tits buy?',/between us/);
ask(s,'Do the cameras cover your basement?',/staff business private/);
ask(s,'How does a nebula change color?',/another way/);
console.log('PASS conversational pivots, company, privacy and uncertainty');
