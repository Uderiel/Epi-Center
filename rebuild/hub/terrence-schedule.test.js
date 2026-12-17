const A=require('node:assert/strict'),S=require('./terrence-schedule'),Clock=require('./world-clock');
const at=(day,h,m=0)=>day*1440+h*60+m;
function test(n,f){f();console.log('PASS '+n);}
test('Monday and Tuesday are off across complete days,including later weeks',()=>{for(const d of [0,1,7,8])for(let m=0;m<1440;m++)A.equal(S.window(d*1440+m).working,false);});
test('Wednesday through Friday start at10andstop at18with exact boundaries',()=>{for(const d of [2,3,4]){A.equal(S.window(at(d,9,59)).working,false);A.equal(S.window(at(d,10)).working,true);A.equal(S.window(at(d,17,59)).working,true);A.equal(S.window(at(d,18)).working,false);}});
test('Saturday and Sunday cover09to17ratherthan weekday hours',()=>{for(const d of [5,6]){A.equal(S.window(at(d,8,59)).working,false);A.equal(S.window(at(d,9)).working,true);A.equal(S.window(at(d,16,59)).working,true);A.equal(S.window(at(d,17)).working,false);}});
test('every workday has an exact13to13:30lunch without changing the whole shift',()=>{for(const d of [2,3,4,5,6]){A(S.window(at(d,12,59)).working);A(S.window(at(d,13)).onLunch);A(!S.window(at(d,13,29)).working);A(S.window(at(d,13,30)).working);A(S.window(at(d,13,15)).onShift);}});
test('work-interval guard rejects lunch overlap,closing overrun and invalid durations',()=>{A(S.covers(at(2,12,50),10));A(!S.covers(at(2,12,50),11));A(!S.covers(at(5,13,10),5));A(S.covers(at(5,16,50),10));A(!S.covers(at(5,16,50),11));A(!S.covers(at(0,12),1));for(const n of [0,-1,1.5,NaN])A(!S.covers(at(2,10),n));});
test('normal clock advances and week rollover immediately change schedule context',()=>{const s={worldClock:{minutes:at(6,16,59),elapsed:0}};A(S.context(s).current.working);Clock.advance(s,1);A(!S.context(s).current.working);Clock.advance(s,960);A.equal(S.context(s).current.day,'Mon');A(S.context(s).current.dayOff);});
test('reload preserves clock-derived status without fabricating actor,work,salary or wardrobe',()=>{let s={slot:3,worldClock:{minutes:at(5,13,15),elapsed:0},world:{},gold:123,inventory:{keepsake:1}};const before=JSON.stringify(s);A(S.context(s).current.onLunch);A.equal(JSON.stringify(s),before);s=JSON.parse(before);A(S.context(s).current.onLunch);A.equal(s.gold,123);A.deepEqual(s.world,{});});
test('invalid clock values fail instead of inventing a workday',()=>{for(const n of [-1,1.2,NaN,Infinity])A.throws(()=>S.window(n));});
test('approved wake and bedtime boundaries retain weekday,weekend and early-night differences',()=>{
 for(const [d,wake,bed]of [[0,480,1380],[1,480,1380],[2,420,1380],[3,420,1380],[4,420,1320],[5,360,1320],[6,360,1380]]){
  A.equal(S.routine(at(d,0)+wake-1).phase,'sleep');A.equal(S.routine(at(d,0)+wake).phase,'morning-care-and-breakfast');
  A.notEqual(S.routine(at(d,0)+bed-1).phase,'sleep');A.equal(S.routine(at(d,0)+bed).phase,'sleep');
 }
});
test('commute and lunch intentions respect approved shifts without moving or feeding an actor',()=>{
 A.equal(S.routine(at(2,8,39)).phase,'pack-lunch-and-prepare');A.equal(S.routine(at(2,8,40)).phase,'commute-and-work-preparation');
 A.equal(S.routine(at(2,10)).phase,'work');A.equal(S.routine(at(2,13)).phase,'packed-lunch');A.equal(S.routine(at(2,13,30)).phase,'work');
 A.equal(S.routine(at(2,18)).phase,'commute-home');A.equal(S.routine(at(2,19,5)).phase,'home-dinner-and-evening');
 A.equal(S.routine(at(5,7,40)).phase,'commute-and-work-preparation');A.equal(S.routine(at(5,18,5)).phase,'home-dinner-and-evening');
 A(S.routine(at(5,18,5)).commute.apartmentTransitAdditional);
});
test('days-off plan preserves alternatives without inventing a woodland route,forced circuit or attendance',()=>{
 const monday=S.routine(at(0,12)),tuesday=S.routine(at(1,12));
 A(monday.offDuty.alternatives.some(x=>x.destination==='Neko Cafe'));A(monday.offDuty.alternatives.some(x=>x.destination==='Central Hub SW'));
 A.equal(tuesday.offDuty.alternatives[0].destination,null);A.equal(tuesday.offDuty.alternatives[1].destination,'The Cloistered Madame');
 A.equal(tuesday.execution.implemented,false);A.equal(monday.commute.departMinute,null);A.equal(S.routine(at(8,12)).offDuty.sequence,tuesday.offDuty.sequence);
});
test('routine context remains read-only through reload and does not create food,facilities,clothes or history',()=>{
 const s={worldClock:{minutes:at(0,12)},world:{},gold:77,inventory:{keepsake:1}},before=JSON.stringify(s),p=S.context(s);
 A(p.dailyRoutine.meals.packedLunch.some(x=>x.includes('sandwich')));A.equal(p.dailyRoutine.kind,'approved-intent-only');
 A.equal(JSON.stringify(s),before);A.deepEqual(S.context(JSON.parse(before)),p);A.deepEqual(s.world,{});
 p.dailyRoutine.meals.breakfast.push('not approved');A(!S.context(s).dailyRoutine.meals.breakfast.includes('not approved'));
});
test('actual shared AI packet receives approved daily intentions without turning them into completed events',()=>{
 const AI=require('./ai-context'),actor={id:'npc:terrence',kind:'npc',name:'Terrence',dossier:'An excitable groomer.',communication:'Slight lisp;quick gravelly baritone.'};
  const s={slot:3,hub:{location:'Pet Boutique'},worldClock:{minutes:at(1,12)},world:{},forms:{},inventory:{},gold:77},before=JSON.stringify(s);
  const packet=AI.build(s,actor,{message:'What do you enjoy doing on a day off?'}),scene=JSON.parse(packet.scene.split('\n')[0]);
  A.equal(scene.characterState.workSchedule.dailyRoutine.kind,'approved-intent-only');A.equal(scene.characterState.workSchedule.dailyRoutine.execution.implemented,false);A.equal(JSON.stringify(s),before);
});
test('approved casual outings and home interests do not create a sports event,media or art supplies',()=>{
 const s={worldClock:{minutes:at(3,20)},world:{},inventory:{keepsake:1},gold:77},before=JSON.stringify(s),p=S.context(s).dailyRoutine;
 A(p.homeActivities.includes('Action movies'));A(p.homeActivities.includes('Comedies'));A(p.homeActivities.includes('Painting'));
 A(p.relaxedOutings.some(x=>x.destination==='Dock Gazebo'));A(p.relaxedOutings.some(x=>x.destination==='Sports Field'&&x.purpose.includes('real dated event')));
 A.equal(require('./npc-routine').game(s,'Sports Field',s.worldClock.minutes),null);A.equal(JSON.stringify(s),before);
 A.equal(S.routine(at(4,22)).phase,'sleep');A.equal(S.routine(at(5,10)).phase,'work');
});
test('approved drink and snack questions reach actual AI context without creating stock or consuming resources',()=>{
 const AI=require('./ai-context'),s={slot:3,hub:{location:'Pet Boutique'},worldClock:{minutes:at(2,12)},world:{},forms:{},inventory:{keepsake:1},gold:77},actor={id:'npc:terrence',name:'Terrence',kind:'npc',dossier:'An excitable groomer.',communication:'Quick baritone.'};require('./cherished-touch').state(s);const before=JSON.stringify(s);
 for(const message of ['What do you drink?','Which snacks do you prefer?','Do you like chai tea?']){
  const p=AI.build(s,actor,{message}),m=JSON.parse(p.scene.split('\n')[0]).characterState.workSchedule.dailyRoutine.meals;
  A(m.drinks.includes('Chai tea at Neko Cafe'));A(m.snacks.includes('Savoury crisps'));A(m.enjoysTryingNewSnacks);A.equal(JSON.stringify(s),before);
 }
});
