const A=require('node:assert/strict'),W=require('./terrence-wardrobe'),Clothes=require('./player-clothing'),Scene=require('./scene-presence'),Appearance=require('./npc-appearance-access'),AI=require('./ai-context');
const fresh=slot=>({slot:slot||3,playerId:'terrence-wardrobe-qa',name:'QA',hub:{location:'Pet Boutique',feed:[]},world:{},forms:{},inventory:{keepsake:1},equipment:{},gold:100,worldClock:{minutes:600},appearance:{},attributes:{Willpower:4,Fitness:4,Reasoning:4},combatResources:{health:80,stamina:70,resolve:60,arousal:0}});
function test(name,fn){fn();console.log('PASS '+name);}
W.install();
test('installing the wardrobe creates no scene actor,home,schedule or item on a read-only request',()=>{
 const s=fresh(),before=JSON.stringify(s);A.equal(Scene.defs.terrence,undefined);A.deepEqual(W.current(s),[]);W.context(s);A.equal(JSON.stringify(s),before);A.equal(Appearance.available(s,'terrence'),false);
});
test('approved owned pieces initialize once without touching player funds,inventory,equipment or resources',()=>{
 const s=fresh(),before=JSON.stringify({inventory:s.inventory,equipment:s.equipment,gold:s.gold,resources:s.combatResources});const x=W.state(s);
 A.equal(Object.keys(x.garments).length,23);A.equal(Object.keys(W.presets).length,10);A.equal(W.underlayers.length,7);A.equal(W.current(s).length,3);
 A(Object.values(x.garments).every(g=>g.owner==='terrence'&&!['shoes','feet','socks'].includes(g.slot)));A.match(W.describe(s),/Forest-green.*Charcoal knee-length.*apron/);A.match(W.describe(s),/paws are bare/);A(!W.describe(s).includes('briefs'));
 A.equal(JSON.stringify({inventory:s.inventory,equipment:s.equipment,gold:s.gold,resources:s.combatResources}),before);
});
test('reload and repeated initialization retain losses,soiling and laundry custody without replenishing',()=>{
 let s=fresh();const x=W.state(s);x.garments['terrence-casual-blue-polo'].condition='soiled';x.garments['terrence-casual-blue-polo'].location='machine';delete x.garments['terrence-sleep-plaid-shorts'];s=JSON.parse(JSON.stringify(s));W.state(s);W.state(s);
 A.equal(W.peek(s).garments['terrence-casual-blue-polo'].location,'machine');A.equal(W.peek(s).garments['terrence-casual-blue-polo'].condition,'soiled');A.equal(W.peek(s).garments['terrence-sleep-plaid-shorts'],undefined);A.equal(Object.keys(W.peek(s).garments).length,22);A.equal(W.context(s).alternatives.find(p=>p.id==='sleep-plaid').ownedComplete,false);
});
test('shared custody recognizes actual owner and rejects player appropriation or accidental inventory disclosure',()=>{
 const s=fresh();W.state(s);const id='terrence-work-polo';A.equal(Clothes.garment(s,id).owner,'terrence');A.equal(Clothes.list(s).some(g=>g.owner==='terrence'),false);A.throws(()=>Clothes.equip(s,id));A.deepEqual(s.inventory,{keepsake:1});
});
test('separate slots and definitions do not share mutable garment state',()=>{
 const a=fresh(1),b=fresh(2);W.state(a).garments['terrence-work-polo'].condition='soiled';A.equal(W.state(b).garments['terrence-work-polo'].condition,'worn');W.peek(a).garments['terrence-work-polo'].variant.name='Changed fixture';A.equal(W.garments['terrence-work-polo'].variant.name,'Forest-green short-sleeved cotton polo');
});
// The component deliberately does not place Terrence. The fixture supplies a physical actor
// solely to exercise the existing generic appearance and provider contracts.
Scene.registerHome('terrence-wardrobe-fixture',{inside:s=>s.world.wardrobeFixture===true,space:()=> 'Pet Boutique:A'});
Scene.registerActor('terrence',{name:'Terrence',actor:s=>s.world.fixtureTerrence,space:s=>s.world.fixtureTerrence?.space||null,ai:{dossier:'Synthetic wardrobe integration actor;not a production NPC registration.',communication:'Read-only wardrobe integration test.'}});
test('appearance and real AI builder consume current custody through shared registration without mutating the save',()=>{
 const s=fresh();W.state(s);s.world.wardrobeFixture=true;s.world.fixtureTerrence={id:'terrence',location:'Pet Boutique',room:'A',space:'Pet Boutique:A'};require('./cherished-touch').state(s);const before=JSON.stringify(s);
 const panel=Appearance.panel(s,'terrence');A.match(panel,/Forest-green/);A.match(panel,/paws are bare/);A(!panel.includes('boxer briefs'));
 const actor=AI.target('Terrence',s),packet=AI.build(s,actor,{message:'What do you wear casually and for sleep?'});const wardrobe=JSON.parse(packet.scene).characterState.wardrobe;
 A.equal(wardrobe.worn.length,3);A.equal(wardrobe.alternatives.length,10);A(wardrobe.alternatives.some(p=>p.garments?.some(n=>n.includes('Sky-blue'))));A(wardrobe.alternatives.some(p=>p.garments?.some(n=>n.includes('plaid'))));A.deepEqual(s,JSON.parse(before));
});
test('visible attire follows actual saved custody and disappears when the actor is absent',()=>{
 const s=fresh();const x=W.state(s);s.world.wardrobeFixture=true;s.world.fixtureTerrence={space:'Pet Boutique:A'};
 for(const g of Object.values(x.garments))if(g.holder==='terrence'){g.holder=null;g.location='dirty-storage';}
 for(const id of W.presets['sleep-navy'].items){x.garments[id].holder='terrence';x.garments[id].location='equipped';}
 const panel=Appearance.panel(s,'terrence');A.match(panel,/navy cotton sleep shorts/);A(!panel.includes('Forest-green'));A(!panel.includes('cream T-shirt'));A(!panel.includes('boxer briefs'));
 s.world.fixtureTerrence.space=null;A.equal(Appearance.panel(s,'terrence'),'');
});
test('unrelated registered clothing consumers retain their original context and no time-based outfit is invented',()=>{
 const s=fresh();W.state(s);const before=JSON.stringify(W.peek(s));s.worldClock.minutes+=1440;A.equal(Clothes.npcWardrobe(s,'npc:unregistered'),null);W.context(s);A.equal(JSON.stringify(W.peek(s)),before);
});
