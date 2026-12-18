/* Positive arousal changes share the active-carrier modifier; resets/floors remain separate. */
(function(r,f){if(typeof module==='object'&&module.exports)module.exports=f(require);else r.EpiArousalEffects=f(null,r);})(globalThis,function(req,r){
const get=(p,k)=>req?req(p):r[k];
function multiplier(s,actorId='player'){const R=get('./relationships','EpiRelationships');return actorId==='player'||actorId===R.player(s)?(get('./bimbo-virus-identity','EpiBimboVirusIdentity').carrier(s)?2:1):(get('./bimbo-virus-policy','EpiBimboVirusPolicy').npcCarrier(s,actorId)?2:1);}
function gain(s,pool,amount,{actorId='player',maximum=null,at=s.worldClock?.minutes||0}={}){if(!pool||!Number.isFinite(pool.arousal)||!Number.isFinite(amount)||amount<0)throw Error('Use an actual arousal pool and nonnegative gain.');if(maximum===null){const u=s.encounter?.active?s.encounter.engine?.units?.find(x=>x.id==='player'):null,f=s.forms?.[s.activeForm];maximum=pool===u?.resources?u.max?.arousal:pool===f?.resources&&f.completedTransformation?f.max?.arousal:100;if(!Number.isFinite(maximum)||maximum<=0)maximum=100;}const before=pool.arousal,factor=multiplier(s,actorId);const reduction=get('./aniya-feeding','EpiAniyaFeeding')?.reduction(s,actorId,at)||0;pool.arousal=Math.min(maximum,before+Math.max(0,amount*factor-reduction));return {before,after:pool.arousal,delta:pool.arousal-before,multiplier:factor,...(reduction?{flatReduction:reduction}:{})};}
function syncCombat(s){const u=s.encounter?.active?s.encounter.engine?.units?.find(u=>u.id==='player'):null;if(u){u.arousalGainMultiplier=multiplier(s);const reduction=get('./aniya-feeding','EpiAniyaFeeding')?.reduction(s)||0;if(reduction||Object.hasOwn(u,'arousalGainReduction'))u.arousalGainReduction=reduction;}}
// Carrier status begins only at completion. Item resistance starts at infection,
// including the quiet incubation period, and follows the player across forms.
function blocksRestorative(s){
 const infection=get('./bimbo-virus-identity','EpiBimboVirusIdentity').record(s);
 if(!infection)return false;
 if(!infection.cured)return true;
 // A cure can leave the transformed baseline intact.
 const body=get('./bimbo-virus-physiology','EpiBimboVirusPhysiology');
 return body.gymBaseline(s)||body.sororityBaseline(s)||body.clubBaseline(s);
}
return Object.freeze({multiplier,gain,syncCombat,blocksRestorative});});
