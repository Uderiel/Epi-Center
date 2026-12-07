/* D62 owner-approved starting outfit: one plain everyday set, owned and worn by a newly created character. Issued once; never for existing saves. */
(function(r,f){const n=typeof module==='object'&&module.exports,a=f(...(n?['./cherished-shop','./player-clothing','./equipment-regions'].map(require):[r.EpiCherishedShop,r.EpiPlayerClothing,r.EpiEquipmentRegions]));if(n)module.exports=a;else r.EpiStarterOutfit=a;})(globalThis,function(Shop,Clothing,Regions){
'use strict';
const COLOR='gray';
function style(s){return /female/i.test(String(s.appearance?.gender||''))?'female':'male';}
function pieces(s){const st=style(s);return [['tops','Crew neck · short sleeve'],['underwear',st==='female'?'Regular briefs':'Briefs'],['trousers','Trousers'],['socks','Crew socks'],['shoes','Basic everyday shoes']].map(([category,cut])=>({category,style:st,cut,color:COLOR}));}
function apply(s){if(!s?.pendingStarterOutfit)return [];delete s.pendingStarterOutfit;if(s.starterOutfit)return [];s.equipment||={};const issued=[];for(const raw of pieces(s)){const variant=Shop.variant(raw),slot=Regions.slot(variant);if(s.equipment[slot])continue;const item=Clothing.issue(s,variant,{source:'starter-outfit',price:0});item.location='equipped';item.condition='clean';item.equippedAt=s.worldClock?.minutes||0;s.equipment[slot]=item.id;issued.push(item.id);}s.starterOutfit={issuedAt:new Date().toISOString(),items:issued};return issued;}
return Object.freeze({apply,pieces});
});
