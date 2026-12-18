const A=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const D=require('./daily-needs'),R=require('./daily-needs-retail'),S=require('./scene-presence'),
 art=require('./daily-needs-art'),m=require('./assets/daily-needs/v1/manifest.json'),peer=require('./npc-social-routines');
D.install();
const copy=s=>JSON.parse(JSON.stringify(s));
function test(label,run){run();console.log('PASS '+label);}
function fresh(){
 const s={slot:3,playerId:'test',name:'Player',worldClock:{minutes:1260},world:{},hub:{location:D.id},forms:{},appearance:{skin:'human'},gold:200,inventory:{keepsake:1}};
 D.enter(s);return s;
}
A.equal(m.status,'approved');A.equal(m.assets.length,24);A.equal(new Set(m.assets.map(o=>o.sha256)).size,24);
for(const room of art.keys)test('Approved day and night for '+room,()=>{
 for(const period of ['day','night']){
  const pic=art.frame(room,period),r=m.assets.find(r=>r.file===period+'/'+room.toLowerCase()+'.jpg');
  A.equal(r.status,'approved');A.deepEqual([pic.width,pic.height],r.size);
  A.equal(crypto.createHash('sha256').update(fs.readFileSync(__dirname+'/'+pic.art)).digest('hex'),r.sha256);
 }
});
test('Art follows clock and player, never staff or a stale room flag',()=>{
 const s=fresh();A.equal(s.world.alia.room,'F');
 for(const [minutes,phase] of [[419,'night'],[420,'day'],[1139,'day'],[1140,'night']]){
  s.worldClock.minutes=minutes;
  const before=copy(s);A.deepEqual(art.current(s),art.frame('A',phase));
  A.deepEqual(art.current(s,true),art.frame('B',phase));A.deepEqual(copy(s),before);
 }
 for(const key of Object.keys(D.layout).filter(k=>k!=='A')){
  s.world.dailyNeeds.room=key;A.equal(art.current(s),null);A.equal(art.current(s,true),null);
 }
 s.hub.location='Central Hub Spire';A.equal(art.current(s),null);
});
test('No speech or receipt details on the silent feed. Unpaid exits are reviewable, never a charge or transfer',()=>{
 let s=fresh();const seen=D.officeMonitor(s);
 A.equal(seen.mode,'live');A.equal(seen.display,'small inset');A(seen.frame.shopper);A(!seen.frame.audio);
 const e=S.speak(s,'The unrecorded phrase.');A(!e.listeners.includes('npc:alia'));
 R.edit(s,'energy-drink',1);const before=copy(s.world.dailyNeeds.stock);
 D.leave(s,()=>1);s=copy(s);D.sync(s);
 const log=s.world.dailyNeeds.security,clip=D.officeMonitor(s,log.lastReview.sequence);
 A.equal(clip.frame.event,'basket left behind');A.equal(clip.frame.quantity,1);A(!D.officeMonitor(s).frame.shopper);
 A.equal(s.gold,200);A.deepEqual(s.world.dailyNeeds.stock,before);A(!s.inventory['energy-drink']);
 A.doesNotMatch(JSON.stringify(log),/unrecorded|energy-drink|spoken|speech|owner|parasite/i);
 D.enter(s);D.ring(s);A.equal(D.officeMonitor(s),null);A(S.canHear(s,'alia'));
 R.edit(s,'tablet-settle',1);const token=R.quote(s).token;R.checkout(s,token);
 A.throws(()=>R.checkout(s,token));D.leave(s);
 const clips=s.world.dailyNeeds.security.clips;
 A.equal(clips.filter(f=>f.event==='checkout').length,1);A.equal(clips.at(-1).event,'departure');
 A(!JSON.stringify(clips).includes('tablet-settle'));
});
test('The shop schedule cannot expose Alia between a time jump and her return upstairs',()=>{
 const s=fresh();s.worldClock.minutes=1440+540;
 for(const k of Object.keys(D.layout).filter(k=>D.layout[k].level===-1)){
  s.world.alia.room=k;A(!S.canHear(s,'alia'));A(!S.canSee(s,'alia'));A(!S.present(s,'alia'));
  A.throws(()=>S.speak(s,'Hello','npc:alia'));A.equal(D.dialogueContext(s),null);
 }
 D.sync(s);A.equal(s.world.alia.room,'B');A(S.canHear(s,'alia'));
});
// Simulated observers never add a public route or a real NPC.
S.registerLocation('acoustic-test',{inside:s=>!!s.observer,space:s=>D.id+':'+s.observer});
for(const id of ['voice1','voice2'])S.registerActor(id,{name:id,space:s=>s.below?D.id+':'+s.below:null,actor:s=>s.below?{name:id,room:s.below,location:D.id}:null});
for(const upper of ['A','B','C'])for(const below of ['D','E1','E2','E3','E4','E5','E6','F']){
 test('No sublevel voices from '+below+' reach '+upper,()=>{
  const s={observer:upper,below,worldClock:{minutes:1200},world:{},hub:{location:D.id}};
  peer.tick(s,1200);const heard=peer.tick(s,1211);
  const exchange=s.world.npcSocialRoutines.history.at(-1);
  A.equal(exchange.space,D.id+':'+below);A.equal(exchange.heardByPlayer,false);A.equal(heard.length,0);
  A(!S.canHear(s,'voice1'));A(!S.canHear(s,'voice2'));
  s.observer=below;A(S.canHear(s,'voice1'));A(peer.tick(s,1222).length>0);
 });
}
