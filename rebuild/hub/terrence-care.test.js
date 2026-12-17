const A=require('node:assert/strict'),Care=require('./terrence-care'),Clothes=require('./player-clothing'),W=require('./terrence-wardrobe'),AI=require('./ai-context'),Scene=require('./scene-presence'),Appearance=require('./npc-appearance-access');
const fresh=slot=>({slot:slot||3,playerId:'terrence-care-qa',name:'QA',hub:{location:'Pet Boutique',feed:[]},world:{},forms:{},inventory:{keepsake:1},equipment:{},gold:100,worldClock:{minutes:600},appearance:{},attributes:{Willpower:4,Fitness:4,Reasoning:4},combatResources:{health:80,stamina:70,resolve:60,arousal:0}});
function test(n,f){f();console.log('PASS '+n);}
Care.install();W.install();
test('read-only care context does not create stock,an actor or an apartment',()=>{const s=fresh(),before=JSON.stringify(s);A.equal(Care.peek(s),null);A.equal(Care.context(s).usualGroomingScent,'Sandalwood and sage');A.equal(Care.context(s).linens.length,0);A.equal(Scene.defs.terrence,undefined);A.equal(JSON.stringify(s),before);});
test('approved stock seeds once as15owned records with exactly three mouth cloths and finite products',()=>{
 const s=fresh(),before=JSON.stringify({inventory:s.inventory,equipment:s.equipment,gold:s.gold,resources:s.combatResources}),items=Care.state(s).items;
 A.equal(Object.keys(items).length,15);A.equal(Object.values(items).filter(x=>x.id.includes('mouth-cloth')).length,3);A.equal(Object.values(items).filter(x=>x.kind==='linen').length,10);
 A.equal(items['terrence-care-body-wash'].remaining,20);A.equal(items['terrence-care-shampoo'].remaining,20);A.equal(items['terrence-care-toothpaste'].remaining,30);
 A(Object.values(items).every(x=>x.owner==='terrence'));A.equal(Object.values(items).filter(x=>x.holder==='terrence').length,1);A.equal(items['terrence-care-mouth-cloth-1'].location,'inventory');
 A.equal(JSON.stringify({inventory:s.inventory,equipment:s.equipment,gold:s.gold,resources:s.combatResources}),before);
});
test('reload and repeated initialization preserve empty bottles,lost cloths,used conditions and laundry custody',()=>{
 let s=fresh(),items=Care.state(s).items;items['terrence-care-body-wash'].remaining=0;delete items['terrence-care-mouth-cloth-2'];items['terrence-care-towel-1'].condition='used';items['terrence-care-towel-1'].location='laundry';
 s=JSON.parse(JSON.stringify(s));Care.state(s);Care.state(s);const before=JSON.stringify(s),ctx=Care.context(s);
 A.equal(ctx.products.find(x=>x.id==='terrence-care-body-wash').remaining,0);A.equal(ctx.linens.filter(x=>x.id.includes('mouth-cloth')).length,2);A.equal(Care.peek(s).items['terrence-care-towel-1'].location,'laundry');A.equal(Care.peek(s).items['terrence-care-towel-1'].condition,'used');A.equal(JSON.stringify(s),before);
});
test('shared linen custody does not grant player possessions,equipping or private apartment access',()=>{
 const s=fresh();Care.state(s);const id='terrence-care-mouth-cloth-1';A.equal(Clothes.garment(s,id).owner,'terrence');A(!Clothes.list(s).some(x=>x.owner==='terrence'));A.throws(()=>Clothes.equip(s,id));A.deepEqual(s.inventory,{keepsake:1});
});
test('different slots and catalogue definitions never share mutable care stock',()=>{
 const a=fresh(1),b=fresh(2);Care.state(a).items['terrence-care-shampoo'].remaining=0;A.equal(Care.state(b).items['terrence-care-shampoo'].remaining,20);Care.peek(a).items['terrence-care-mouth-cloth-1'].name='Fixture';A.equal(Care.definitions['terrence-care-mouth-cloth-1'].name,'Small mouth cloth 1');
});
test('actual shared AI packet uses saved current stock and revised scent without claiming or performing care',()=>{
 const s=fresh();Care.state(s);W.state(s);require('./cherished-touch').state(s);Care.peek(s).items['terrence-care-shampoo'].remaining=7;const before=JSON.stringify(s),actor={id:'npc:terrence',name:'Terrence',kind:'npc',dossier:'An excitable groomer.',communication:'Quick gravelly baritone.'},p=AI.build(s,actor,{message:'What fragrance and care supplies do you use?'}),x=JSON.parse(p.scene.split('\n')[0]).characterState.personalCare;
 A.equal(x.usualGroomingScent,'Sandalwood and sage');A.equal(x.products.find(v=>v.id==='terrence-care-shampoo').remaining,7);A.equal(x.linens['mouth-cloth'].owned,3);A.equal(JSON.stringify(s),before);A(!Object.hasOwn(Care.peek(s),'lastApplied'));
});
test('combined detailed wardrobe and care requests stay within the existing scene limit while keeping actual quantities',()=>{
 const s=fresh();Care.state(s);W.state(s);require('./cherished-touch').state(s);const actor={id:'npc:terrence',kind:'npc',name:'Terrence',dossier:'An excitable groomer.',communication:'Quick gravelly baritone.'},before=JSON.stringify(s),p=AI.build(s,actor,{message:'What clothes do you wear for work,casual days and sleep,and what fragrance and care supplies do you use?'}),scene=JSON.parse(p.scene.split('\n')[0]);
 A(p.scene.length<=10000);A.equal(scene.characterState.personalCare.linens['mouth-cloth'].owned,3);A(scene.characterState.wardrobe.alternatives.some(x=>x.garments?.some(n=>n.includes('Sky-blue'))));A.equal(JSON.stringify(s),before);
});
test('visible fixture appearance includes revised usual scent and still hides absent actors and underwear',()=>{
 Scene.registerHome('terrence-care-fixture',{inside:s=>s.world.careFixture===true,space:()=> 'Pet Boutique:A'});Scene.registerActor('terrence',{name:'Terrence',actor:s=>s.world.fixtureTerrence,space:s=>s.world.fixtureTerrence?.space||null,ai:{dossier:'Synthetic care test only.',communication:'Read-only test.'}});
 const s=fresh();Care.state(s);W.state(s);s.world.careFixture=true;s.world.fixtureTerrence={space:'Pet Boutique:A'};const panel=Appearance.panel(s,'terrence');A.match(panel,/sandalwood and sage/);A(!panel.includes('boxer briefs'));s.world.fixtureTerrence.space=null;A.equal(Appearance.panel(s,'terrence'),'');
});
