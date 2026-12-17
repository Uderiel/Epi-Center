/* Form background is separate from its persona and experiences earned during play. */
(function(r,f){const a=f(typeof module==='object'&&module.exports?require('./relationship-authoring'):r.EpiRelationshipAuthoring);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiFormOrigins=a;})(globalThis,function(RelationshipAuthoring){
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x)),KINDS=Object.freeze(['world-established','store-bought']);
const SECTIONS=Object.freeze(['origin-and-identity','body-and-capabilities','mind-and-communication','needs-and-impulses','relationships-and-memory','control-and-mastery','ownership-and-equipment','persistence-and-verification']);
function template(kind,source=null){
 if(!KINDS.includes(kind))throw Error('Choose a world-established or store-bought form origin.');
 return {schema:1,kind,source,biography:null,worldAnchors:[],priorConnections:[],priorWelcome:[]};
}
function validate(origin){
 const errors=[];
 if(!origin||origin.schema!==1||!KINDS.includes(origin.kind))return ['Declare form-origin schema1 and a supported kind.'];
 if(origin.source!==null&&typeof origin.source!=='string')errors.push('Origin source must be an authored description or null.');
 if(origin.biography!==null&&typeof origin.biography!=='string')errors.push('Origin biography must be authored text or null.');
 for(const key of ['worldAnchors','priorConnections','priorWelcome'])if(!Array.isArray(origin[key]))errors.push('Declare '+key+' as an array.');
 if(origin.kind==='store-bought'&&(origin.biography!==null||['worldAnchors','priorConnections','priorWelcome'].some(k=>origin[k]?.length)))errors.push('A store-bought form has no inherited world biography, anchors, connections or welcome.');
 return errors;
}
function same(a,b){const ordered=x=>Array.isArray(x)?x.map(ordered):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,ordered(x[k])])):x;return JSON.stringify(ordered(a))===JSON.stringify(ordered(b));}
function context(origin){
 if(!origin)return null;
 const errors=validate(origin);if(errors.length)throw Error(errors.join('; '));
 return {...copy(origin),preexistingWorldLife:origin.kind==='store-bought'?'none':'authored-only',
  historyRule:origin.kind==='store-bought'
   ?'This form starts without a world biography, home, employer, clients, calendar, acquaintances or pre-existing venue access. Persona, appearance, apparent age and skills are not remembered world events. Only actual recorded experiences during play establish new history. Do not invent a past or erase earned memories.'
   :'Only specifically authored world history and actual recorded experiences are known. Source lore does not grant every NPC familiarity, permission or access.',
  permissionsGranted:false};
}
function storeRecord(record){
 const out=copy(record),origin=out.formOrigin||out.livingProfile?.formOrigin||template('store-bought','Form Repository');
 const errors=validate(origin);
 if(origin.kind!=='store-bought')errors.push('Repository shop stock must use the store-bought background.');
 const profile=out.livingProfile;
 if(profile){
  if(profile.schedule!==null)errors.push('Use a store-form living profile with schedule:null; do not supply an inherited daily calendar.');
  if(profile.formOrigin){errors.push(...validate(profile.formOrigin));if(!same(profile.formOrigin,origin))errors.push('The stock and living profile must use the same form origin.');}
 }
 if(errors.length)throw Error(errors.join('; '));
 out.formOrigin=copy(origin);if(profile)profile.formOrigin=copy(origin);
 return out;
}
function authoring(kind){
 const origin=template(kind);
 return {schema:1,template:'form-design-v1',formOrigin:origin,
  sections:SECTIONS.map(id=>({id,status:'unreviewed',...(id==='relationships-and-memory'?{relationshipReview:RelationshipAuthoring.createReview()}:{})})),
  inheritedLife:kind==='store-bought'?{status:'not-applicable',home:null,employer:null,calendar:null}:{status:'authored-only'},
  playable:false};
}
return Object.freeze({KINDS,SECTIONS,template,validate,same,context,storeRecord,authoring});
});
