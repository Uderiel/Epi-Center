/* Native Room F consultation and bounded, observable Anya dialogue. No AI call. */
(function(r,f){const a=f((p,k)=>typeof module==='object'&&module.exports?require(p):r[k]);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiRepositoryConsultation=a;})(globalThis,function(get){
'use strict';
const E=()=>get('./erin-restoration','EpiErin'),L=()=>get('./erin-life','EpiErinLife'),M=()=>get('./repository-removal','EpiRepositoryRemoval');
const now=s=>s.worldClock?.minutes||0;
const WARNING='Removal does not award mastery. Re-equipping the heels can resume their normal transformation. You may return to Anya, obtain mastery, or remove them yourself and visit Nip Tite Cosmetics for remaining appearance changes.';
const BANK=Object.freeze({
 assessment:['Let us establish who is speaking before we do anything to those heels.','A curse can be rather persuasive. First, I want to hear both sides.','Before I touch the anchor, let us be quite clear about what you want.'],
 partial:['Those heels are lovely. Removing their hold need not mean undoing the physical changes you already have.','We can remove the anchor without presuming what you want done about your appearance.'],
 current:['Are you sure you would like to part with such beautiful heels? You are quite attractive this way, you know.','I would not mind looking like a rather attractive secretary myself. Whether you keep the appearance is entirely up to you.','Those heels are lovely. Removing their hold need not mean giving up this appearance.'],
 offer:['The anchor is off. Would you like your original appearance restored? You may keep this look instead.','You are free of the anchor. Shall I restore your original appearance? You can also leave your appearance as it is.','Now for your appearance: would you like the original restored? The choice is yours.'],
 kept:['As you wish. I shall leave your appearance exactly as it is.','Then we keep this look. The heels remain yours, with their hold removed.','Quite right; it is your appearance to choose. No restoration, then.'],
 restored:['There you are. That is the original appearance you asked me to restore.','Finished. Your original appearance is restored, and those heels are still yours.','There we are. The restoration is complete; no mastery has been added.'],
 gothic:['I am terribly fond of that gothic look. I would be tempted to keep it, but I shall honor your choice.','That gothic air is making professional restraint rather difficult. Your appearance is still your decision.','I am loath to undo such a striking gothic look. Say the word, though, and I shall restore you.'],
 unpleasant:['I would be eager to leave that transformation myself. Would you like your original appearance restored?','That looks rather uncomfortable. Shall we restore your original appearance?','I can understand wanting that change undone. Would you prefer your original appearance?'],
 gothicAfter:['I rather liked the gothic look better on you. Still, your appearance is your choice.','I shall miss that gothic appearance, I admit. What matters is that this is the look you chose.'],
 gothicOriginal:['Oh, I can see why you prefer your original appearance. It is quite uniquely you.','Ah, the gothic style is your own as well. I can see the appeal of returning to it.'],
 pleasantAfter:['Oh, wow. That is much better than I was expecting.','Ah, that is a welcome change from the transformation. I can see why you wanted it undone.']
});
// These select text only. A provider must establish curse-caused visible traits;
// clothing alone, a player claim or an unseen original never supplies that fact.
function line(c,key){const lines=BANK[key]||BANK.assessment;c.lines||={};const n=c.lines[key]??c.variantSeed??0;c.lines[key]=n+1;return lines[n%lines.length];}
function visible(s){const b=get('./current-appearance','EpiCurrentAppearance').current(s);return Object.fromEntries(['gender','face','hair','eyes','height','build','skin','style'].filter(k=>typeof b[k]==='string').map(k=>[k,b[k]]));}
function authority(s){const e=E().state(s);if(!E().present(s))return 'player-led';const a=L().runtime(s).actor,m=get('./form-minds','EpiFormMinds').mind(s,'erin'),at=now(s);return a.delegation?.status==='active'?'voluntarily-form-led':e.mastered||m.influence===0||a.pauseUntil>at?'player-led':m.influence>=75||a.forcedRoutine||a.pending&&!a.consent?'form-led':'contested';}
function item(s,id='shoes-0'){
 if(id===E().ITEM){const e=s.erinRestoration;if(!e||e.owned===false||!['inventory','equipped'].includes(e.heels?.location)||e.ownerId&&e.ownerId!==get('./relationships','EpiRelationships').player(s)||e.heels.location==='equipped'&&s.equipment?.feet!==id||e.heels.location==='inventory'&&!s.inventory?.[id])throw Error('Bring the actual heels in your custody for Anya to examine.');return {id,name:'Erin’s cursed heels',affected:E().present(s)||!!e.retainedCurseAppearance,origin:e.heels.source||null};}
 if(id==='priya-flats'){const q=s.world?.priyaFlats;if(!q?.held||q.active||q.heldLocation!==s.hub.location)throw Error('Bring the actual unbound flats to Anya; naming them does not put them here.');return {id,name:'Priya’s flats',affected:false,origin:q.source==='held'&&q.parkLocation?q.parkLocation:null};}
 throw Error('Anya needs an actual recognized cursed item. Ordinary forms are not cursed-item consultation targets.');
}
function begin(s,j){
 if(j.consultation)return '';
 const mode=j.readOnly?'player-led':authority(s),c=j.consultation={at:now(s),authority:mode,originalPlayerWindow:!j.readOnly,pending:j.readOnly?null:'removal',removalConsent:null,restorationChoice:null,observedCurrent:visible(s),lines:{},professional:false,variantSeed:M().account(s).history.length};
 // Only authored, reached curse changes can classify the transformation; an
 // unrelated dark outfit or a player’s claim cannot create a gothic curse case.
 const changed=j.target===E().ITEM?E().data.stages.slice(0,E().state(s).stage).map(row=>row[2]).join(' '):'';
 c.fullAppearance=j.target===E().ITEM&&E().state(s).stage===23;
 c.curseLook=/\bgoth(?:ic)?\b/i.test(changed)?'gothic':/\b(?:grotesque|disfigured|distasteful)\b/i.test(changed)?'unpleasant':'ordinary';
 let text=line(c,'assessment')+' Anya identifies '+(mode.includes('form-led')?'Erin as the outward speaker':mode==='contested'?'contested control between the player and Erin':'the player as the outward speaker')+'.';
 if(j.readOnly)return text+' '+describe(s,j.target,'effects');
 if(E().present(s)&&E().state(s).heels.location==='equipped'){
  const result=L().willingness(s,{actionId:'consultation-release',tone:'polite'});c.voluntary=result.outcome;
  L().runtime(s).actor.dialogue.recent.push({actionId:'consultation-release',at:now(s),outcome:result.outcome});
  text+=' Anya asks Erin whether she will release the player voluntarily. '+(result.outcome==='agree'?'Erin agrees to release the player if they choose.':'Erin does not agree to voluntary release.');
 }else c.voluntary='not-needed';
 return text+' Anya gives the original player a brief direct opportunity to answer: do you want the cursed item removed? Nothing is charged by answering.';
}
function describe(s,id,topic='effects'){
 const t=item(s,id),e=E().state(s);
 if(topic==='origin')return t.origin?'The recorded place where you acquired '+t.name+' is '+t.origin+'. I cannot promise a history beyond what is known.':'I can identify the curse, but I do not know where you found this particular item.';
 if(topic==='personality')return id===E().ITEM?'Erin is a secretary who values her work, her home and her daily routines. She enjoys reading; understanding her is different from mastering her curse.':'These are associated with Priya Shah. They can bind a player into the footwear itself; do not confuse the player in the flats with Priya, who remains a separate person.';
 if(topic==='mastery')return WARNING;
 if(id==='priya-flats')return 'These flats are cursed: handling them can bind a player into inanimate footwear. An inspection does not activate them, transfer ownership or remove an established binding.';
 return 'Wearing these heels causes Erin’s physical transformation and can give her influence. Taking them off stops worn progression, but existing appearance changes can remain. '+(e.retainedCurseAppearance?'Your anchor is already detached; restoration is your choice.':'Mastery and appearance are separate.');
}
function reaction(c,{after=false}={}){
 if(after){if(!c.originalObserved)return '';const originalGothic=/\bgoth(?:ic)?\b/i.test(Object.values(c.originalObserved).join(' '));return line(c,c.curseLook==='gothic'?(originalGothic?'gothicOriginal':'gothicAfter'):c.curseLook==='unpleasant'?'pleasantAfter':'restored');}
 if(c.professional)return 'I shall keep this entirely professional. Your restoration choice is yours.';
 return line(c,c.curseLook==='gothic'?'gothic':c.curseLook==='unpleasant'?'unpleasant':c.fullAppearance?'current':'partial');
}
function offer(s,j){const c=j.consultation;c.pending='restoration';return line(c,'offer');}
function observeOriginal(s,j){j.consultation.originalObserved=visible(s);return reaction(j.consultation,{after:true});}
function info(s,id,topic){M().assertConsultation(s,id);const j=M().job(s);if(j&&!j.consultation)begin(s,j);return {minutes:0,text:describe(s,id,topic)};}
function context(s){const j=M().job(s);if(!j?.consultation)return null;const c=j.consultation;return {authority:c.authority,pending:c.pending,removalConsent:c.removalConsent,restorationChoice:c.restorationChoice,originalObserved:!!c.originalObserved,professional:c.professional,knowledge:'Speak only from actual item facts and the observed current appearance. Do not compare with the original before observed restoration. Honor the player’s choice; no dialogue changes mechanics.'};}
return Object.freeze({WARNING,BANK,line,visible,authority,item,begin,describe,reaction,offer,observeOriginal,info,context});
});
