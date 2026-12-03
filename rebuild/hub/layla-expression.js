/* Approved influence-driven expression. Final-resolution adapter is authored separately. */
(function(r,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiLaylaExpression=a;})(globalThis,function(){
'use strict';
const ID='layla-hamza',NAME='Layla Hamza';
function policy(s){
 const sealed=s.laylaDominance?.formId===ID&&s.laylaDominance?.permanent===true&&s.laylaDominance?.resolutionId;
 const f=s.activeForm===ID?s.forms?.[ID]:null;
 if(!sealed&&(!f||f.owned===false||f.ownerId&&f.ownerId!==(s.playerId||s.id)||!f.completedTransformation||f.mastered||f.conquered))return null;
 const n=sealed?100:Number(f.internal?.influence);if(!Number.isFinite(n)||n<0||n>100)return null;
 const stage=n>=80?4:n>=60?3:n>=40?2:n>=20?1:0;
 return {name:NAME,influence:n,stage,permanent:!!sealed,concise:stage>=2,oldNameBlocked:stage>=3,authoritative:stage>=4,manner:stage>=4?'Assured economical delivery; expects cooperation without inventing it. The player retains choices.':stage>=1?'Steady confident delivery, fewer hesitant pauses.':null,actionStyle:sealed?'The player chooses objectives and actions. Permanently interpret their presentation through Layla’s self-possessed, concise, confident, self-serving manner; pleading becomes assertive bargaining and generosity seeks acknowledgment. Preserve actual action, target, cost, outcome and other participants’ decisions. Do not invent independent NPC control.':null};
}
function spoken(s,text,p){
 let out=text;
 if(p.stage>=1)out=out.replace(/(^|[.!?]\s+)(?:hey[,!]?\s+)?(?:um|uh|erm|uhm)[,\s]+/gi,'$1');
 if(p.concise)out=out.replace(/^(?:Hey[,!]?\s+)?do you think (?:that )?we (?:could|can)\s+/i,'I’d like us to ').replace(/^(?:Hey[,!]?\s+)?(?:I was wondering if I could|I think I would like to)\s+/i,'I’d like to ');
 if(p.concise&&out!==text&&/^I’d like/i.test(out))out=out.replace(/\?\s*$/,'.');
 if(p.permanent)out=out.replace(/^I beg you to\s+/i,'I want you to ').replace(/^Please[,!]\s+/i,'');
 const old=String(s.name||'').trim();
 if(p.oldNameBlocked&&old&&old.toLowerCase()!==NAME.toLowerCase()){
  const escaped=old.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  out=out.replace(new RegExp('(^|[^\\p{L}\\p{N}_])'+escaped+'(?=$|[^\\p{L}\\p{N}_])','giu'),(_,prefix)=>prefix+NAME);
 }
 return out;
}
function translate(s,raw,{privateInput=false}={}){
 raw=String(raw??'');const p=policy(s);if(!p||privateInput||s.hub?.channel==='form')return {text:raw};
 // Narrated actions/private thoughts remain exactly as entered. Only spoken spans change.
 const parts=raw.split(/(\*{1,2}[^*]*(?:\*{1,2}|$))/g);let hasSpeech=false;
 const text=parts.map(part=>{if(part.startsWith('*'))return part;if(part.trim())hasSpeech=true;return spoken(s,part,p);}).join('');
 return hasSpeech?{text,laylaExpression:{stage:p.stage,permanent:p.permanent,manner:p.manner}}:{text:raw};
}
function stamp(s,entry){const p=policy(s);if(entry.playerAction&&p?.permanent)return {...entry,laylaActionStyle:p.actionStyle};if(entry.origin!=='player'||entry.playerAction||entry.actor)return entry;const raw=String(entry.inputText??entry.text??''),q=translate(s,raw);if(!q.laylaExpression)return entry;return {...entry,inputText:raw,presentationText:q.text,spokenText:q.text,laylaExpression:q.laylaExpression};}
function recordDominance(s,eventId){
 const f=s.forms?.[ID],r=f?.laylaImmersion?.finalResolution;
 if(!eventId||!r||r.eventId!==eventId||r.outcome!=='layla-dominant'||r.resolved!==true)throw Error('An actual resolved final Layla dominance outcome is required.');
 if(s.laylaDominance){if(s.laylaDominance.resolutionId!==eventId)throw Error('Layla dominance is already recorded.');return {...s.laylaDominance};}
 s.laylaDominance={formId:ID,name:NAME,permanent:true,resolutionId:eventId,at:r.at};return {...s.laylaDominance};
}
return Object.freeze({ID,NAME,policy,translate,stamp,recordDominance});
});
