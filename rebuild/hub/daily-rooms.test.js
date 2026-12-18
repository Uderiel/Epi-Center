const A=require('node:assert/strict'),D=require('./daily-needs'),L=require('./relationships'),S=require('./scene-presence'),
 N=require('./navigation'),W=require('./hub-world'),K=require('../combat/kibbles-form'),Body=require('./current-appearance');
D.install();
const copy=s=>JSON.parse(JSON.stringify(s));
const fresh=()=>({slot:3,playerId:'test',name:'Player',worldClock:{minutes:1260},world:{},hub:{location:D.id},forms:{},appearance:{skin:'human'},gold:200,inventory:{keepsake:1}});
function test(name,f){f();console.log('PASS '+name);}
function ready(){const s=fresh();D.enter(s);D.ring(s);L.set(s,'npc:alia',75);return s;}
const C=require('./alia-capabilities'),Dating=require('./dating-readiness'),Retail=require('./daily-needs-retail');
test('Staff floor connects A through C to D and F without a shortcut from the counter',()=>{
 A.deepEqual(D.staffPath('A','F'),['A','B','C','D','F']);
 A.deepEqual(D.staffPath('F','B'),['F','D','C','B']);
 for(const [id,r] of Object.entries(D.layout))for(const to of r.links)A(D.layout[to].links.includes(id));
 A.equal(D.layout.C.stairsTo,'D');A.equal(D.layout.D.stairsTo,'C');A(!D.layout.B.stairsTo);
 A.equal(C.physiology.source.material,'oak');A(C.physiology.source.keptFull);
});
test('Three cells on each wall and six lab tanks have unique identities without granting access',()=>{
 const cells=Object.entries(D.layout).filter(([id])=>/^E\d+$/.test(id));
 A.equal(cells.length,6);A.equal(new Set(cells.map(([,r])=>r.side+r.position)).size,6);
 A.equal(cells.filter(([,r])=>r.side==='west').length,3);A.equal(cells.filter(([,r])=>r.side==='east').length,3);
 for(const [id,r] of cells){
  A.deepEqual(r.links,['D']);A.equal(r.door,'Watertight');A(r.locked);A.equal(D.staffPath('C',id),null);
  A(r.fixtures.includes('Delivery slot'));A(r.airtight&&r.slimeProof);
 }
 A.equal(new Set(D.layout.F.tanks.map(t=>t.id)).size,6);
 A(D.layout.F.tanks.every(t=>t.capacity===1&&t.type==='large containment cylinder'));
});
test('All merchandise has a place. Only the two tablet lines belong behind Register B',()=>{
 const staff=[];
 for(const p of Object.values(D.catalogue)){
  const aisle=D.aisles.find(a=>a.category===p.category);A(aisle);
  if(aisle.room==='B')staff.push(p.id);else A.equal(aisle.room,'A');
 }
 A.deepEqual(staff.sort(),['tablet-settle','tablet-spark']);A.equal(D.layout.B.overlooks,'A');
});
test('The staff route works in both directions while public presence is limited to the shop',()=>{
 const s=fresh();D.enter(s);const a=s.world.alia;A.equal(a.room,'F');
 const steps=[];let room=a.room;
 Object.defineProperty(a,'room',{configurable:true,enumerable:true,get(){return room},set(next){if(next!==room)steps.push(next);room=next}});
 D.ring(s);A.deepEqual(steps,['D','C','B']);A(S.present(s,'alia'));steps.length=0;
 D.leave(s);A.deepEqual(steps,['C','D','F']);A(!S.present(s,'alia'));A.deepEqual(s.inventory,{keepsake:1});
});
test('Room C gives an invited player a stair door to inspect, never a lower-floor route',()=>{
 let s=ready();A.throws(()=>D.inspectStairs(s));Dating.request(s,'alia');D.beginDate(s);D.takeBreak(s);
 s=copy(s);D.sync(s);A.match(D.inspectStairs(s).text,/locked/);A.equal(S.player(s),'Daily Needs:C');
 A.throws(()=>Retail.edit(s,'tablet-spark',1));
 for(const id of Object.keys(D.layout).filter(k=>!['A','C'].includes(k))){
  A(!D.canEnter(s,id));A.throws(()=>D.move(s,id));A.equal(S.player(s),'Daily Needs:C');
 }
 D.move(s,'A');A.throws(()=>D.inspectStairs(s));A(!D.canEnter(s,'C'));A.equal(S.player(s),'Daily Needs:A');
});
test('Older stores initialize the eight full barrels and the single northeast occupant once',()=>{
 const s=fresh();s.world.dailyNeeds={stock:{jerky:0},till:30};
 D.enter(s);const q=D.state(s),floor=q.sublevel;
 A.equal(q.till,30);A.equal(q.stock.jerky,0);
 A.equal(new Set(floor.barrels.map(b=>b.id)).size,8);
 A(floor.barrels.every(b=>b.full&&b.size==='extra large'&&b.material==='oak'&&b.contents==='fresh clean water'));
 A.deepEqual(Object.keys(floor.cells).filter(k=>floor.cells[k].occupant),['E6']);
 A.equal(D.layout.E6.side,'east');A.equal(D.layout.E6.position,3);
 const guard=floor.cells.E6.occupant;
 A.equal(guard.role,'Royal Slime Guard');A(!guard.name);A(guard.controlParasite.embedded&&guard.queenLink);
 A.match(guard.motiveOnEscape,/Slime Queendom.*report.*Alia/);
 for(const station of Object.values(floor.cells))A(station.indicator.secure&&station.door.slimeProof);
 floor.cells.E6.occupant=null;floor.office.cylinders[1].occupant=null;
 const saved=copy(s);D.sync(saved);A(!D.state(saved).sublevel.cells.E6.occupant);
 A(!D.state(saved).sublevel.office.cylinders[1].occupant);
});
test('The accident specimen, four other specimens and the embedded parasite have six distinct identities',()=>{
 const s=fresh();D.enter(s);const f=D.state(s).sublevel,guard=f.cells.E6.occupant;
 const used=f.office.cylinders.filter(c=>c.occupant),vacant=f.office.cylinders.filter(c=>!c.occupant);
 A.equal(used.length,5);A.equal(vacant.length,1);A.equal(vacant[0].reservedFor,guard.controlParasite.id);
 const ids=used.map(c=>c.occupant.id);A.equal(new Set([...ids,guard.controlParasite.id]).size,6);
 A.equal(used.filter(c=>c.occupant.formerHost==='npc:alia').length,1);
 A.equal(used[0].occupant.opponent,guard.id);A.match(used[0].occupant.dislodgedBy,/accident in combat/);
 A(!S.present(s,guard.id));A(!D.canEnter(s,'E6'));A.throws(()=>D.move(s,'E6'));
});
test('Private reviews resume after service, skip the reserved cylinder and never advance the plot',()=>{
 let s=fresh();D.enter(s);const seen=new Set();
 for(let i=0;i<7;i++){
  s.worldClock.minutes=1260+i*1440;D.sync(s);
  const f=D.state(s).sublevel,entry=copy(f.office.notebook.current);
  A(f.office.cylinders.some(c=>c.id===entry.cylinder&&c.occupant?.id===entry.subject));seen.add(entry.cylinder);
  D.ring(s);s=copy(s);D.sync(s);
  const actor={id:'npc:alia',name:'Alia',kind:'npc',dossier:'Alia.',communication:''};
  const packet=require('./ai-context').build(s,actor,{message:'How are you?'});
  A.doesNotMatch(JSON.stringify(packet),/F-tank-|E6-embedded|alia-guard-friend|accident in combat/);
  A.match(S.interaction('alia').act(s,'talk','Who is in E6?').text,/private/);
  D.leave(s);A.deepEqual(D.state(s).sublevel.office.notebook.current,entry);D.enter(s);
 }
 A.equal(seen.size,5);A(D.state(s).sublevel.cells.E6.occupant.queenLink);
 A(!D.state(s).sublevel.office.cylinders[5].occupant);
});
test('Each seal and delivery indicator is independent and never grants a player route',()=>{
 const s=fresh();D.enter(s);const f=D.state(s).sublevel;
 f.cells.E2.door.airtight=false;f.cells.E3.deliverySlot.contents='meal';
 D.ring(s);
 A(!f.cells.E2.indicator.secure);A(f.cells.E3.indicator.deliveryWaiting);A(f.cells.E6.indicator.secure);
 A(!f.cells.E6.indicator.deliveryWaiting);A(!D.canEnter(s,'E2'));A(!D.staffPath('D','E2'));
});
test('D is damp but each dry cell has its own vent and a sealed front',()=>{
 const s=fresh();D.enter(s);const floor=D.state(s).sublevel;
 A.match(D.layout.D.description,/drip.*puddles/);
 for(const [k,cell] of Object.entries(floor.cells)){
  A.match(D.layout[k].description,/Dry air.*nonporous/);
  A(cell.indicator.airflow&&cell.indicator.secure);
 }
 floor.cells.E1.ventilation.flowing=false;floor.cells.E2.ventilation.slimeProof=false;
 D.ring(s);A(!floor.cells.E1.indicator.airflow);A(floor.cells.E1.indicator.secure);
 A(!floor.cells.E2.indicator.secure);A(floor.cells.E6.indicator.airflow);
});
test('Nightly E6 check takes place in D, resumes the same research after service and repeats next night',()=>{
 let s=fresh();D.enter(s);const f=D.state(s).sublevel;
 const visit=copy(f.cells.E6.lastVisit),work=copy(f.office.computer);
 A.equal(visit.from,'D');A(visit.secure&&visit.airflow&&visit.linked);
 A.equal(visit.guard,f.cells.E6.occupant.id);A.equal(f.office.notebook.lastRound.checkedAt,visit.at);
 A.equal(work.subject,f.office.notebook.current.subject);A.equal(work.status,'Running');
 D.ring(s);s=copy(s);s.worldClock.minutes+=25;D.sync(s);D.leave(s);
 const floor=D.state(s).sublevel;
 A.deepEqual(floor.cells.E6.lastVisit,visit);A.deepEqual(floor.office.computer,work);
 const a=s.world.alia,steps=[];let room=a.room;
 Object.defineProperty(a,'room',{get(){return room},set(v){if(room!==v)steps.push(v);room=v}});
 s.worldClock.minutes+=1440;D.sync(s);
 A.deepEqual(steps,['D','F']);A.equal(floor.cells.E6.lastVisit.night,visit.night+1);
 A.notEqual(floor.office.computer.subject,work.subject);A(floor.cells.E6.door.locked);
 A(floor.cells.E6.occupant.controlParasite.embedded);A.equal(floor.office.cylinders[5].occupant,null);
 floor.cells.E6.occupant=null;s.worldClock.minutes+=1440;D.sync(s);
 A.equal(floor.cells.E6.lastVisit.night,visit.night+1);A.equal(floor.office.notebook.lastRound.night,visit.night+1);
});
test('Version one migration preserves occupancy, the current study and the reserved cylinder',()=>{
 let s=fresh();D.enter(s);const old=D.state(s).sublevel;
 old.version=1;delete old.office.computer;delete old.office.notebook.lastRound;
 delete old.cells.E6.lastVisit;delete old.cells.E6.occupant.appearance;
 for(const e of Object.values(old.cells))delete e.ventilation;
 for(const c of old.office.cylinders)if(c.occupant)delete c.occupant.appearance;
 old.office.cylinders[2].occupant=null;
 const {subject,started}=old.office.notebook.current;
 s=copy(s);s.worldClock.minutes+=5;D.sync(s);
 const f=D.state(s).sublevel;A.equal(f.version,3);A.match(f.cells.E6.occupant.appearance,/double/);
 A.equal(f.office.computer.subject,subject);A.equal(f.office.notebook.current.started,started);
 A.equal(f.office.cylinders[2].occupant,null);A.equal(f.office.cylinders[5].occupant,null);
 A.equal(f.office.cylinders.filter(c=>c.occupant?.appearance.damage).length,1);
 A.match(f.office.cylinders[0].occupant.appearance.damage,/frayed/);
 A(f.office.cylinders.every(c=>!c.occupant||c.occupant.appearance.tendrils>=8));
 const stable=copy(f);D.sync(s);A.deepEqual(f,stable);
});

test('The counter meets the staff wall and the landing stays clear. Older saves retain small specimens and the empty tank',()=>{
 const s=fresh();D.enter(s);const f=D.state(s).sublevel;
 A.equal(D.layout.B.wall,'C');A(D.layout.B.doorwayClear);A.match(D.layout.D.description,/before the first cell doors/);
 f.version=2;const c=f.office.cylinders;
 for(const t of c)if(t.occupant)delete t.occupant.appearance.length;
 const old=copy(f.office.notebook.current);f.office.notebook.anatomy='old';
 const updated=D.state(copy(s)).sublevel.office;
 A(updated.cylinders.slice(0,5).every(t=>/middle finger/.test(t.occupant.appearance.length)));
 A.equal(updated.cylinders[5].occupant,null);A.deepEqual(updated.notebook.current,old);
 A.match(updated.notebook.anatomy,/upper cervical/);
});
