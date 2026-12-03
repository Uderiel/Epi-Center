/* Approved exercise core, final immersion and worn-time silence mastery. Ordinary lesson adapter remains separate. */
(function(r,f){const a=f(typeof module==='object'&&module.exports?require('./layla-persona'):r.EpiLaylaPersona,typeof module==='object'&&module.exports?require('./relationships'):r.EpiRelationships,typeof module==='object'&&module.exports?require('./internal-mastery'):r.EpiInternalMastery);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiLaylaImmersion=a;})(globalThis,function(Persona,Relationships,Mastery){
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x)),clamp=n=>Math.max(0,Math.min(100,n));
const COSTS=Object.freeze({awarenessResolve:0,activeResistanceResolve:3,finalSessionMinutes:5,finalStartInterval:30});
const OUTCOMES=Object.freeze(['follow','resisted']),COMMITMENTS=Object.freeze(['name','speech']);
function current(s){return s.activeForm===Persona.id?s.forms?.[Persona.id]:null;}
function eligible(s){const owner=current(s);return !!owner&&!s.encounter?.active&&owner.owned!==false&&(!owner.ownerId||owner.ownerId===Relationships.player(s))&&owner.completedTransformation===true&&!owner.mastered&&!owner.conquered&&!owner.permanentBound&&!owner.internal?.permanentBound&&!s.formBinding;}
function settlement(s,{eventId,outcome,commitment=null}={}){
 const owner=current(s);
 if(!owner||typeof eventId!=='string'||!eventId)throw Error('Use a resolved Layla exercise identity, outcome and optional commitment.');
 const prior=owner.laylaImmersion?.events?.[eventId],signature=JSON.stringify([outcome,commitment]);
 if(prior){if(prior.signature!==signature)throw Error('That exercise already has a different saved outcome.');return copy(prior);}
 if(!OUTCOMES.includes(outcome)||commitment!==null&&!COMMITMENTS.includes(commitment))throw Error('Settle an actually followed or resisted exercise; an unnoticed manipulation is not agreement.');
 if(!eligible(s))throw Error('No eligible fully worn unmastered Layla exercise is present.');
 Mastery.enforce(s);
 if(!eligible(s))throw Error('No eligible fully worn unmastered Layla exercise is present.');
 const m=owner.internal;if(!Number.isFinite(m?.progress)||!Number.isFinite(m?.influence)||m.progress<0||m.progress>100||m.influence<0||m.influence>100)throw Error('Use actual initialized progress and influence.');
 if(!Number.isFinite(owner.resources?.resolve)||owner.resources.resolve<=0)throw Error('Resolve/binding must be handled before exercise settlement.');
 const before={progress:m.progress,influence:m.influence},after={progress:clamp(before.progress+10),influence:clamp(before.influence+(outcome==='resisted'?-10:10))};
 const q=owner.laylaImmersion||={schema:1,events:{},commitments:{name:false,speech:false}};q.events||={};q.commitments||={name:false,speech:false};
 if(outcome==='follow')noteEngagement(s,{kind:'training',eventId:'exercise:'+eventId});
 if(outcome==='follow'&&commitment)q.commitments[commitment]=true;
 if(after.progress===100&&after.influence===100&&(before.progress!==100||before.influence!==100))q.finalPeak=(q.finalPeak||0)+1;
 m.progress=after.progress;m.influence=after.influence;
 const receipt={eventId,signature,outcome,commitment:outcome==='follow'?commitment:null,before,after,genuineMasteryEligible:after.progress===100&&after.influence===0,finalInductionEligible:after.progress===100&&after.influence===100};
 q.events[eventId]=receipt;return copy(receipt);
}
function perceiveManipulation(s,{eventId,rng=Math.random}={}){
 const owner=current(s);
 if(!owner||typeof eventId!=='string'||!eventId)throw Error('Use an actual Layla persuasion opportunity.');
 const old=owner.laylaImmersion?.perceptions?.[eventId];if(old)return copy(old);
 if(!eligible(s))throw Error('No eligible Layla persuasion opportunity is present.');
 const intuition=Number(s.attributes?.Intuition),influence=Number(owner.attributes?.Influence);
 if(!Number.isFinite(intuition)||intuition<0||intuition>10||!Number.isFinite(influence)||influence<0||influence>10)throw Error('Use original-player Intuition and an authored Layla Influence attribute.');
 if(typeof rng!=='function')throw Error('Supply a valid perception roll source.');
 Mastery.enforce(s);if(!eligible(s))throw Error('Binding prevents this unmastered-form opportunity.');
 const roll=Mastery.opposed(intuition,influence,()=>{const n=rng();if(!Number.isFinite(n)||n<0||n>=1)throw Error('Invalid perception roll.');return n;});
 const receipt={eventId,kind:'manipulation-awareness',resolveCost:COSTS.awarenessResolve,detected:roll.success,roll,automaticAgreement:false};
 const q=owner.laylaImmersion||={schema:1,events:{},commitments:{name:false,speech:false}};q.perceptions||={};q.perceptions[eventId]=receipt;
 return copy(receipt);
}

function initialize(s){
 const owner=current(s);if(!owner||!eligible(s))return null;
 const m=Mastery.begin(owner,s.worldClock?.minutes??0,0);quietState(s,s.worldClock?.minutes??0);return m;
}
function finalStatus(s){
 const f=current(s),q=f?.laylaImmersion,at=s.worldClock?.minutes;
 const pending=q?.finals?.[q?.activeFinal];
 const attrs=[s.attributes?.Intuition,f?.attributes?.Influence],allowed=eligible(s)&&Number.isFinite(f?.resources?.resolve)&&f.resources.resolve>0&&attrs.every(n=>Number.isFinite(n)&&n>=0&&n<=10);
 return {available:!!allowed&&f.internal?.progress===100&&f.internal?.influence===100&&Number.isSafeInteger(at)&&at>=(q?.nextFinalAt??0)&&pending?.status!=='pending',pending:pending?.status==='pending'?copy(pending):null};
}
function startFinal(s,{eventId,rng=Math.random}={}){
 const f=current(s);if(!f||typeof eventId!=='string'||!eventId)throw Error('Use an actual final-session identity.');
 const old=f.laylaImmersion?.finals?.[eventId];if(old)return copy(old);
 Mastery.enforce(s);if(!finalStatus(s).available)throw Error('Both meters must be100 and the final session must be available.');
 const q=f.laylaImmersion||={schema:1,events:{},commitments:{name:false,speech:false}},at=s.worldClock.minutes;
 // Reopening the same peak cannot reroll its warning; actual meter recovery creates another peak.
 const awareness=perceiveManipulation(s,{eventId:'final-awareness:'+Number(q.finalPeak||0),rng});
 noteEngagement(s,{kind:'training',eventId:'final-session:'+eventId});
 const session={eventId,status:'pending',startedAt:at,readyAt:at+COSTS.finalSessionMinutes,location:s.hub?.location,awareness,pitch:Persona.pitches.final,conditioning:['Her private voice returns to the same measured rhythm, praising the effort you have put into practice.', '“Better. That confidence suits you.” She treats each familiar phrase and assured response as another accomplishment.', '“Layla Hamza. A better fit.” She encourages you to associate that name with the progress you have made.', '“You’ve done the hard work. Take a break.” Her reassurance presents yielding the lead as a reward for your effort.', '“Trust me. Relax. Let me handle things.” The invitation remains for you to answer.'],minutes:COSTS.finalSessionMinutes};
 q.finals||={};q.finals[eventId]=session;q.activeFinal=eventId;q.nextFinalAt=at+COSTS.finalStartInterval;return copy(session);
}
function resolveFinal(s,{eventId,choice}={}){
 if(!['keep-control','let-layla-lead'].includes(choice))throw Error('Choose whether to keep control or let Layla take the lead.');
 const f=current(s),q=f?.laylaImmersion,session=q?.finals?.[eventId];
 if(!session)throw Error('Start the actual final session first.');
 if(session.status==='resolved'){if(session.choice!==choice)throw Error('That final session already has a different resolved choice.');return copy(session);}
 Mastery.enforce(s);
 if(choice!=='keep-control'&&(!eligible(s)||s.worldClock?.minutes<session.readyAt||s.hub?.location!==session.location||f.internal?.influence!==100||f.internal?.progress!==100))throw Error('The final session is no longer ready in this body and location.');
 const at=s.worldClock.minutes,outcome=choice==='keep-control'?'kept-control':'layla-dominant';
 if(outcome==='layla-dominant'){
  noteEngagement(s,{kind:'control',eventId:'final-control:'+eventId});
  q.finalResolution={eventId,outcome,resolved:true,at};
  const Expression=typeof module==='object'&&module.exports?require('./layla-expression'):globalThis.EpiLaylaExpression;
  Expression.recordDominance(s,eventId);f.mastered=false;f.permanentBound=true;f.internal.permanentBound=true;
  s.formBinding={id:Persona.id,at,reason:'Final immersion: Layla became the permanent dominant identity',announced:true};
 }
 Object.assign(session,{status:'resolved',choice,outcome,resolvedAt:at});return copy(session);
}
function quietEligible(s){
 const f=current(s),resources=s.encounter?.active?(s.encounter.engine?.units?.find(u=>u.id==='player')?.resources||f?.resources):f?.resources;return !!f&&f.owned!==false&&(!f.ownerId||f.ownerId===Relationships.player(s))&&f.completedTransformation===true&&!f.mastered&&!f.conquered&&!f.permanentBound&&!f.internal?.permanentBound&&!s.formBinding&&!s.laylaDominance?.permanent&&Number.isFinite(resources?.resolve)&&resources.resolve>0;
}
function quietState(s,at){
 const f=s.forms?.[Persona.id];if(!f)return null;
 const q=f.laylaImmersion||={schema:1,events:{},commitments:{name:false,speech:false}};
 return q.quiet||={schema:1,minutes:0,startedAt:at,observedThrough:at,resets:{}};
}
function quietSnapshot(s){return {formId:Persona.id,at:s.worldClock?.minutes,eligible:quietEligible(s)};}
function noteEngagement(s,{kind,eventId}={}){
 if(!['private-reply','training','control'].includes(kind)||!quietEligible(s))return {reset:false};
 if(typeof eventId!=='string'||!eventId)throw Error('Use the actual Layla engagement event identity.');
 const at=s.worldClock?.minutes;if(!Number.isSafeInteger(at)||at<0)throw Error('Use the actual game clock.');
 const q=quietState(s,at);q.resets||={};if(q.resets[eventId])return {reset:false,duplicate:true};
 q.resets[eventId]={kind,at};q.minutes=0;q.lastResetAt=at;q.lastResetKind=kind;q.observedThrough=Math.max(q.observedThrough??at,at);return {reset:true,at};
}
function notePrivateReply(s,raw){
 const node=typeof module==='object'&&module.exports,Input=node?require('./roleplay-input'):globalThis.EpiRoleplayInput,Body=node?require('./form-body'):globalThis.EpiFormBody;
 const parsed=Input.parse(raw),text=parsed.expressed.trim();
 if(!text||Body?.intent(s,raw)||/^(?:I )?(?:(?:try|attempt) to )?(?:resist(?: (?:influence|this decision|the decision|her decision))?|desperate resistance|regain composure|recover|keep control)[.!]?$/i.test(text))return {reset:false};
 return noteEngagement(s,{kind:'private-reply',eventId:'private:'+s.worldClock?.minutes+':'+String(raw)});
}
function quietTick(s,from,to,before){
 if(!Number.isSafeInteger(from)||!Number.isSafeInteger(to)||from<0||to<from||s.worldClock?.minutes!==to||before?.at!==from||before.formId!==Persona.id)throw Error('Use the actual before-and-after game-clock interval for Layla worn time.');
 const f=s.forms?.[Persona.id];if(!f)return [];
 const prior=f.laylaImmersion?.quiet;
 if(!prior&&!before.eligible)return [];
 Mastery.enforce(s);
 const q=quietState(s,from),creditFrom=Math.max(from,q.observedThrough??from,q.lastResetAt??from);
 q.observedThrough=Math.max(q.observedThrough??from,to);
 if(q.completedAt!==undefined||!before.eligible||!quietEligible(s)||to<=creditFrom)return [];
 const remaining=3*1440-q.minutes,added=Math.min(remaining,to-creditFrom);q.minutes+=added;
 if(q.minutes<3*1440)return [];
 q.completedAt=creditFrom+remaining;f.mastered=true;f.masteryRoute='layla-silence-72h';f.masteryAt=q.completedAt;f.influence=0;
 const m=Mastery.begin(f,to,0);m.progress=100;m.influence=0;
 const pending=f.laylaImmersion.finals?.[f.laylaImmersion.activeFinal];if(pending?.status==='pending')Object.assign(pending,{status:'cancelled',reason:'Genuine mastery acquired',endedAt:q.completedAt});
 return [{kind:'layla-silence-mastery',at:q.completedAt,text:'Layla mastery acquired. Her influence falls to zero; your own speech and identity choices are restored. No healing, money or tier experience is granted.'}];
}
function commitments(owner){return {name:owner?.laylaImmersion?.commitments?.name===true,speech:owner?.laylaImmersion?.commitments?.speech===true};}
return Object.freeze({ID:Persona.id,NAME:Persona.name,LABEL:'Immersion training',IGNORE_MINUTES:3*1440,COSTS,OUTCOMES,COMMITMENTS,eligible,initialize,settlement,perceiveManipulation,finalStatus,startFinal,resolveFinal,quietSnapshot,quietTick,noteEngagement,notePrivateReply,commitments,quietConfigured:true,finalConfigured:true,liveConfigured:false});
});
