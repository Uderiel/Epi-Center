/* Owner-approved wardrobe component. No actor, schedule, home or service is created here. */
(function(root,factory){const api=factory((path,key)=>typeof module==='object'&&module.exports?require(path):root[key]);if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiTerrenceWardrobe=api;})(globalThis,function(get){
'use strict';
const OWNER='terrence',garments={},presets={};
const portrait=Object.freeze({src:'assets/character-art-review/terrence-v1.png',width:1536,height:1024,alt:'Approved full-body portrait of Terrence in his grooming work clothes'});
const copy=x=>JSON.parse(JSON.stringify(x));
function item(id,name,slot,extra={}){
 const key='terrence-'+id;
 garments[key]=Object.freeze({id:key,name,owner:OWNER,slot,variant:Object.freeze({name,slot,kind:'clothing'}),...extra});
 return key;
}
const underlayers=Object.freeze(Array.from({length:7},(_,i)=>item('boxer-briefs-'+(i+1),['Charcoal','Navy','Grey'][i%3]+' cotton boxer briefs '+(i+1),'underwear',{concealed:true,tailOpening:true})));
const workTop=item('work-polo','Forest-green short-sleeved cotton polo','top');
const workBottom=item('work-shorts','Charcoal knee-length twill shorts with pockets','bottom',{tailOpening:true});
const spareTop=item('work-polo-spare','Spare forest-green short-sleeved cotton polo','top');
const spareBottom=item('work-shorts-spare','Spare charcoal knee-length twill shorts with pockets','bottom',{tailOpening:true});
const apron=item('grooming-apron','Charcoal water-resistant grooming apron with adjustable straps and tool pockets','outer');
const blue=item('casual-blue-polo','Sky-blue cotton polo','top'),tan=item('casual-tan-shorts','Tan cotton-twill shorts','bottom',{tailOpening:true});
const burgundy=item('casual-burgundy-polo','Burgundy cotton polo','top'),stone=item('casual-stone-shorts','Stone-grey cotton-twill shorts','bottom',{tailOpening:true});
const cream=item('casual-cream-polo','Cream cotton polo','top'),olive=item('casual-olive-shorts','Olive cotton-twill shorts','bottom',{tailOpening:true});
const homeTop=item('home-shirt','Roomy faded-blue cotton T-shirt','top'),homeBottom=item('home-shorts','Soft charcoal jersey shorts','bottom',{tailOpening:true});
const navy=item('sleep-navy-shorts','Loose navy cotton sleep shorts','bottom',{tailOpening:true});
const plaid=item('sleep-plaid-shorts','Loose muted-green plaid cotton sleep shorts','bottom',{tailOpening:true});
const coldTop=item('sleep-cream-shirt','Soft cream T-shirt for colder nights','top');
function preset(id,name,role,items){presets[id]=Object.freeze({id,name,role,items:Object.freeze(items)});}
preset('work','Work polo,shorts and apron','work',[workTop,workBottom,apron,underlayers[0]]);
preset('work-spare','Clean spare work clothes','work',[spareTop,spareBottom,apron,underlayers[1]]);
preset('casual-blue','Sky-blue polo and tan shorts','casual',[blue,tan,underlayers[2]]);
preset('casual-burgundy','Burgundy polo and stone-grey shorts','casual',[burgundy,stone,underlayers[3]]);
preset('casual-cream','Cream polo and olive shorts','casual',[cream,olive,underlayers[4]]);
preset('home','Faded-blue shirt and jersey shorts','home',[homeTop,homeBottom,underlayers[5]]);
preset('sleep-navy','Navy sleep shorts,shirtless','sleep',[navy,underlayers[6]]);
preset('sleep-plaid','Green-plaid sleep shorts,shirtless','sleep',[plaid,underlayers[6]]);
preset('sleep-navy-cold','Navy sleep shorts and cream shirt','sleep',[navy,coldTop,underlayers[6]]);
preset('sleep-plaid-cold','Green-plaid sleep shorts and cream shirt','sleep',[plaid,coldTop,underlayers[6]]);
Object.freeze(garments);Object.freeze(presets);
function peek(s){return s.world?.terrenceWardrobe||null;}
function state(s){
 s.world||={};
 if(!Object.hasOwn(s.world,'terrenceWardrobe')){
  const worn=new Set(presets.work.items);
  s.world.terrenceWardrobe={schema:1,initialPreset:'work',garments:Object.fromEntries(Object.entries(garments).map(([id,d])=>[id,{...copy(d),holder:worn.has(id)?OWNER:null,location:worn.has(id)?'equipped':'personal-storage',condition:worn.has(id)?'worn':'clean'}]))};
 }
 return s.world.terrenceWardrobe;
}
function current(s){return Object.values(peek(s)?.garments||{}).filter(g=>g.owner===OWNER&&g.holder===OWNER&&g.location==='equipped'&&!g.concealed).map(g=>({id:g.id,name:g.name,slot:g.slot,condition:g.condition}));}
function context(s,options={}){
 const items=peek(s)?.garments||{},detailed=/wardrobe|outfit|cloth|wear|polo|shorts|shirt|apron|casual|sleep|bed|underwear|boxer/i.test(options.message||'');
 const alternatives=Object.values(presets).map(p=>({id:p.id,name:p.name,role:p.role,ownedComplete:p.items.every(id=>items[id]?.owner===OWNER),...(detailed?{garments:p.items.filter(id=>items[id]?.owner===OWNER&&!items[id].concealed).map(id=>items[id].name)}:{})}));
 return {worn:current(s),alternatives,barePaws:true,ownedGarmentCount:Object.values(items).filter(g=>g.owner===OWNER).length,rules:'Only actual worn holders/locations describe current attire. Presets are alternatives,not completed changes. Terrence owns these finite items;no player permission,automatic changing,laundry or replacement follows. No shoes or socks. Home and daily routine are not implemented by this component.'};
}
function describe(s){const worn=current(s),care=get('./terrence-care','EpiTerrenceCare');return (worn.length?'Terrence is wearing '+worn.map(g=>g.name).join(', ')+'. His digitigrade paws are bare.':'Terrence’s current clothing is not recorded.')+' His usual grooming scent is '+care.SCENT.toLowerCase()+'. He is fastidious about keeping his mouth wiped clean.';}
let installed=false;
function install(){
 if(installed)return;
 get('./player-clothing','EpiPlayerClothing').registerCustodySource(OWNER,{items:s=>peek(s)?.garments||{},authorized:()=>false,privatePlace:()=>false,npcContext:context});
 get('./npc-appearance-access','EpiNPCAppearanceAccess').register(OWNER,s=>({name:'Terrence',overview:describe(s),portrait}));
 installed=true;
}
return Object.freeze({OWNER,portrait,garments,presets,underlayers,state,peek,current,context,describe,install});
});
