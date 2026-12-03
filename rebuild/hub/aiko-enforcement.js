/* Approved nonsexual service override. Consumes venue receipts; never creates a shift, debt account or staff event. */
(function(r,f){const n=typeof module==='object'&&module.exports,a=f(n?require('./relationships'):r.EpiRelationships);if(n)module.exports=a;else r.EpiAikoEnforcement=a;})(globalThis,function(R){
'use strict';
// (explicit adult)
const ID='aiko-takahashi',OVERRIDE_MINUTES=30,FINE_PER_DAY=500;
const serviceViolationKinds=Object.freeze(['late-drink-delivery','abandoned-duty','refused-service-instruction']);
const violationKinds=Object.freeze([...serviceViolationKinds,'out-of-uniform']);
const requiredUniformPieces=Object.freeze(['leotard','bodysuit','collar','cuffs','bow-tie','tights','service-shoes','bunny-headband']);
const copy=x=>JSON.parse(JSON.stringify(x));
const minute=x=>Number.isSafeInteger(x)&&x>=0;
const key=x=>typeof x==='string'&&x.length>0&&!['__proto__','prototype','constructor'].includes(x);
function current(s){const f=s.forms?.[ID];return s.activeForm===ID&&f?.owned===true&&f.ownerId===R.player(s)&&f.completedTransformation&&(!s.formBinding||s.formBinding.id===ID)&&!s.laylaDominance?.permanent?f:null;}
function source(s){const v=s.world?.silverShackle?.service,p=R.player(s),account=v?.accounts?.[p];return v&&account?.playerId===p&&account.formId===ID&&account.casinoHeadbandAttached===true&&Number.isSafeInteger(account.balance)&&account.balance>=0?{v,p,account}:null;}
function status(s){
 if(!current(s)||!minute(s.worldClock?.minutes))return null;
 const src=source(s);if(!src)return null;
 const state=src.v.enforcement?.[src.p];if(!state||state.playerId!==src.p||state.formId!==ID||!Array.isArray(state.periods))return null;
 const at=s.worldClock.minutes,period=state.periods.find(x=>minute(x.start)&&minute(x.end)&&x.end-x.start===OVERRIDE_MINUTES&&at>=x.start&&at<x.end);
 if(!period)return null;
 const event=src.v.events?.[period.eventId],receipt=state.receipts?.[period.eventId];
 if(!event||event.confirmed!==true||event.playerId!==src.p||event.formId!==ID||event.shiftId!==period.shiftId||event.at!==period.start||receipt?.outcome!=='override'||receipt.eventId!==period.eventId)return null;
 return {active:true,shiftId:period.shiftId,eventId:period.eventId,until:period.end,remainingMinutes:period.end-at,controller:'Silver Shackle service program',presentation:'Required professional service presentation. Aiko remains a private, resentful consciousness.',debtBalance:src.account.balance};
}
function consumeEvent(s,eventId){
 if(!current(s))throw Error('A real completed Aiko body is required.');
 const src=source(s);if(!src)throw Error('The casino service account and attached device are not established.');
 const {v,p,account}=src,e=key(eventId)&&Object.hasOwn(v.events||{},eventId)?v.events[eventId]:null,shift=e&&key(e.shiftId)&&Object.hasOwn(v.shifts||{},e.shiftId)?v.shifts[e.shiftId]:null;
 if(!e||e.id!==eventId||e.confirmed!==true||e.playerId!==p||e.formId!==ID||!shift||shift.playerId!==p||shift.formId!==ID||!minute(shift.startedAt)||!minute(e.at)||!minute(s.worldClock?.minutes)||e.at<shift.startedAt||e.at>s.worldClock.minutes||(shift.endedAt!=null&&(!minute(shift.endedAt)||e.at>shift.endedAt)))throw Error('Use an actual confirmed casino event for this worker and shift.');
 if(e.kind!=='authorized-supervisor-report'&&!violationKinds.includes(e.kind))throw Error('That event is not an approved service violation.');
 const uniform=e.kind==='out-of-uniform';
 if(uniform&&(!Array.isArray(e.missingUniformPieces)||!e.missingUniformPieces.every(x=>typeof x==='string')))throw Error('Use the actual ordinary-uniform assessment.');
 const ordinaryMissing=uniform&&e.missingUniformPieces.some(x=>requiredUniformPieces.includes(x));
 const old=v.enforcement?.[p];
 if(old&&(old.playerId!==p||old.formId!==ID||old.schema!==1||!Array.isArray(old.periods)||!old.receipts||!old.fines))throw Error('The saved enforcement record needs reconciliation.');
 if(old&&Object.hasOwn(old.receipts,eventId))return {...copy(old.receipts[eventId]),duplicate:true};
 // All checks precede mutation. Replayed or delayed events retain their real event times.
 const state=copy(old||{schema:1,playerId:p,formId:ID,periods:[],receipts:{},fines:{}});
 if(state.periods.some(x=>x.start>e.at))throw Error('Resolve service events in chronological order.');
 const enforced=state.periods.some(x=>e.at>=x.start&&e.at<x.end);
 const exempt=e.kind==='authorized-supervisor-report'||e.authorizedSupervisorDeparture===true;
 let receipt,balance=account.balance;
 if(exempt||enforced){receipt={ok:true,eventId,shiftId:e.shiftId,at:e.at,outcome:exempt?'authorized-exception':'during-override',charge:0};}
 else if(uniform){
  const day=Math.floor(e.at/1440),dayKey='day-'+day,charged=Object.hasOwn(state.fines,dayKey),charge=ordinaryMissing&&!charged?FINE_PER_DAY:0;
  if(!Number.isSafeInteger(balance+charge))throw Error('Debt balance exceeds the supported range.');
  balance+=charge;
  if(charge)state.fines[dayKey]={eventId,shiftId:e.shiftId,day,at:e.at,amount:charge,reason:'ordinary-uniform'};
  receipt={ok:true,eventId,shiftId:e.shiftId,at:e.at,outcome:ordinaryMissing?'uniform-fine':'no-required-uniform-violation',charge};
 }else{
  const day=Math.floor(e.at/1440),dayKey='day-'+day,failureCount=Object.values(state.receipts).filter(r=>r.outcome==='override'&&Math.floor(r.at/1440)===day).length+1,charge=failureCount>=4&&!Object.hasOwn(state.fines,dayKey)?FINE_PER_DAY:0;
  if(!Number.isSafeInteger(balance+charge))throw Error('Debt balance exceeds the supported range.');
  if(!Number.isSafeInteger(e.at+OVERRIDE_MINUTES))throw Error('Override expiry exceeds the supported clock range.');
  balance+=charge;
  if(charge)state.fines[dayKey]={eventId,shiftId:e.shiftId,day,at:e.at,amount:charge,reason:'four-service-failures'};
  const period={eventId,shiftId:e.shiftId,start:e.at,end:e.at+OVERRIDE_MINUTES};
  state.periods.push(period);
  receipt={ok:true,eventId,shiftId:e.shiftId,at:e.at,outcome:'override',charge,failureCount,until:period.end};
 }
 state.receipts[eventId]=receipt;
 v.enforcement||={};v.enforcement[p]=state;account.balance=balance;
 return copy(receipt);
}
function requireVoluntaryControl(s){const q=status(s);if(q)throw Error('Casino service control is active for '+q.remainingMinutes+' more game minutes.');}
function releaseEligibility(s){const src=source(s);return {accountEstablished:!!src,debtPaid:!!src&&src.account.balance===0,casinoRemovalAssessmentAvailable:!!src&&src.account.balance===0,automaticRemoval:false,reason:!src?'Actual casino account and custody are not established.':src.account.balance?'Casino debt remains unpaid.':'Debt is paid. Only the casino may perform the separately authored removal procedure.'};}
return Object.freeze({ID,OVERRIDE_MINUTES,FINE_PER_DAY,violationKinds,requiredUniformPieces,status,consumeEvent,requireVoluntaryControl,releaseEligibility});
});
