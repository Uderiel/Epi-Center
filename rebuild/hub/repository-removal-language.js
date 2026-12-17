/* Contextual native intent routing. Examples are not required command strings. */
(function(r,f){const a=f((p,k)=>typeof module==='object'&&module.exports?require(p):r[k]);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiRepositoryRemovalLanguage=a;})(globalThis,function(get){
'use strict';
const M=()=>get('./repository-removal','EpiRepositoryRemoval'),C=()=>get('./repository-consultation','EpiRepositoryConsultation');
function interpret(s,raw){
 const p=get('./roleplay-input','EpiRoleplayInput').parse(raw);if(!p.expressed)return null;
 const t=p.expressed.replace(/[’]/g,"'").trim();
 // An autonomous chip is the requested object even when its anchor is a heel.
 // Its owner-operated controller handles it; this is not cursed-item removal.
 if(/\b(?:autonomous(?:[- ]routines?)?|autonomy)[- ]chip\b/i.test(t))return null;
 const j=M().job(s),c=j?.consultation,a=s.world?.formRepository?.removal?.accounts?.[get('./relationships','EpiRelationships').player(s)];
 // Private narration has already been separated. Quoted/reported/hypothetical
 // requests cannot grant consent, move a body, spend money or perform treatment.
 const nonRequest=/^(?:imagine|suppose|hypothetically|what if)\b|\b(?:said|says|told me|would say)\b|^[\"“].*[\"”][.!?]?$/i.test(t);
 const relevant=!!j||!!a?.pending||s.equipment?.feet==='shoes-0'&&/\b(?:shoes|these|them|off|remov\w*)\b/i.test(t)||/\b(?:Anya|heels?|flats|cursed (?:item|shoes)|curse removal|restor(?:e|ation)|removal (?:assessment|quote))\b/i.test(t);
 if(!relevant)return null;
 if(nonRequest)return {action:'clarify',text:'No service action is taken from a quotation, reported speech or a hypothetical. State your own request when you wish to proceed.'};
 if(/\b(?:if I pay|do I have to|does (?:the )?removal grant)\b/i.test(t)&&/[?]/.test(t))return {action:'help',restorationPolicy:true};
 const clarify=text=>({action:'clarify',text});
 if(/\b(?:(?:don't|do not|never|not to)\s+(?:(?:want|wish)\s+to\s+)?|not\s+)(?:pay|charge|follow|resume|continue|pause|stop|cancel|decline|accept|begin|start|wait|return)\b/i.test(t))return clarify('That action will not be taken. You can say which service action you do want, or use the current choice.');
 if(/\b(?:how (?:would|do|does|will|can)|what would happen|what happens)\b/i.test(t)&&/\b(?:remov\w*|treatment|restor\w*)\b/i.test(t))return {action:'help'};
 const yes=/^(?:(?:oh|well)[, ]+)?(?:yes|yeah|yep|sure|certainly|please do|go ahead|okay|ok)(?:[, ]+(?:please|thanks|thank you))?[.!]?$/i.test(t),no=/^(?:no|nope|no thanks|no thank you|not now)[.!]?$/i.test(t);
 if(j&&!c&&/\b(?:begin|start|ready)\b.*\b(?:consultation|assessment)\b/i.test(t))return {action:'consult'};
 if(yes||no){if(a?.pending&&!j)return {action:yes?'accept':'cancel'};if(c?.pending==='removal')return {action:'respond',value:yes};if(c?.pending==='restoration')return {action:'restore',value:yes};if(c?.pending==='payment')return {action:yes?'pay':'return'};return clarify('Do you mean removal, appearance restoration, or payment? Choose the current service option or say which one you mean.');}
 if(/\b(?:keep it professional|no flirting|stop flirting|just (?:the )?treatment)\b/i.test(t))return {action:'professional'};
 if(/\b(?:heels?|flats|shoes|curse|item|pair|these|this|them|it|Erin|Priya|origin|mastery)\b/i.test(t)&&/\b(?:what|tell|explain|where|who|how|help|options|can you)\b/i.test(t)&&/\b(?:do|work|curse|mastery|find|found|origin|Erin|Priya|personality|options|help)\b/i.test(t)&&!(/\b(?:get|take|remov(?:e|ing)|restore|revert|put)\b/i.test(t)))return {action:'info',item:/\b(?:Priya|flats)\b/i.test(t)?'priya-flats':j?.target||'shoes-0',topic:/\b(?:found|find|origin|where)\b/i.test(t)?'origin':/\b(?:who|personality|likes|interests|person)\b/i.test(t)?'personality':/\bmastery\b/i.test(t)?'mastery':'effects'};
 if(!/\b(?:remov(?:e|ing)|take|restore|revert)\b/i.test(t)&&/\b(?:help|options|what can|what should|what next|how (?:do|can) I)\b/i.test(t))return {action:'help'};
 if(/\b(?:wait|pause|stop|hold on|hold off|take a break)\b/i.test(t)&&!(/\b(?:don't|do not|not to)\s+(?:wait|pause|stop)\b/i.test(t))){if(j?.status==='performing')return {action:'return'};if(/\b(?:wait for|finish)\b/i.test(t)&&j)return {action:'wait'};return clarify('Nothing is being performed. You can review the current consultation or return with Anya.');}
 if(/\b(?:let's|let us|can we|please|I'd like to|I want to)?\s*(?:resume|carry on|continue|finish)\b/i.test(t)&&j){return {action:j.status==='paused'?'resume':'wait'};}
 if(/\b(?:follow|walk|come|go|head)\b.*\bAnya\b|\bfollow (?:her|you)\b/i.test(t)&&j)return {action:'follow'};
 if(/\b(?:return|back|leave)\b.*\b(?:Reception|counter|upstairs)\b/i.test(t)&&j)return {action:'return'};
 if(/\b(?:refresh|review|update|show)\b.*\b(?:quote|price|cost)\b/i.test(t)&&j)return {action:'refresh'};
 if(/\b(?:cancel|decline)\b.*\b(?:assessment|appointment|treatment|removal)\b/i.test(t))return {action:j?'return':'cancel'};
 // The last explicit appearance instruction wins before an outcome is applied.
 if(/\b(?:trapped|inside|original player)\b/i.test(t)&&/\b(?:answer|speak|my turn)\b/i.test(t))return clarify(c?.originalPlayerWindow?'Anya is giving the original player a brief response opportunity. Would you like the item removed?':'There is no open original-player response question at this moment.');
 const keep=/\b(?:leave|keep)\s+(?:me\s+)?(?:looking (?:like )?this|(?:my |the |this |current |cursed )*(?:appearance|look)|as I am)\b|\b(?:don't|do not|not to)\s+(?:restore|revert|change (?:my|the) appearance)\b/ig;
 const restore=/\b(?:restore|revert|return|put)\s+(?:me\s+)?(?:back\s+)?(?:to\s+)?(?:my\s+)?(?:original|old|normal)\s*(?:appearance|look|body|self)?|\bput me back (?:the way|how) I (?:originally )?(?:looked|was)\b/ig;
 const ks=[...t.matchAll(keep)],rs=[...t.matchAll(restore)].filter(m=>!/(?:don't|do not|not to)\s*$/i.test(t.slice(0,m.index)));
 const declineLook=/\bno[, ]+(?:thanks|thank you)\b.*\b(?:like|keep|this way|as I am)\b|\bno[, ]+leave me as I am\b/i.test(t)||/\b(?:don't|do not)\s+want\b[^.!?;]*\b(?:original|old|normal)\s+(?:appearance|look|body)\s+(?:back|restored|returned)\b/i.test(t);
 let appearance=declineLook?false:ks.length||rs.length?(ks.at(-1)?.index??-1)>(rs.at(-1)?.index??-1)?false:true:null;
 if(/\b(?:both|either)\b/i.test(t)&&ks.length&&rs.length)return clarify('Would you like your original appearance restored, or would you like to keep your current appearance?');
 const negativeRemoval=/\b(?:don't|do not|not to)\s+(?:want|wish)\b[^.!?;]*\b(?:removed|off|unbuckled)\b/i.test(t)||/\b(?:don't|do not|not to|never)\s+(?:(?:want|wish)\s+(?:you\s+)?to\s+)?(?:remove|take|unbuckle|get)\b/i.test(t)||/\bleave (?:the |my |these )?(?:heels|shoes) on\b/i.test(t);
 if(negativeRemoval){if(c?.pending==='removal')return {action:'respond',value:false};return clarify('The item will stay as it is. If you mean only to decline appearance restoration, say “keep my current appearance.”');}
 const removal=/\b(?:remov(?:e|ing)|unbuckle|take|taking|get)\b.*\b(?:heels?|shoes|them|these|it|off|anchor)\b|\b(?:heels?|shoes|them|these)\b.*\b(?:off|removed)\b|\b(?:assess|assessment|request heel removal|cursed.item removal)\b|\b(?:go ahead|proceed)\b.*\bremoval\b/i.test(t);
 if(removal){if(!j)return {action:'review',appearance};if(c?.pending==='removal')return {action:'respond',value:true,appearance};if(appearance!==null)return {action:'restore',value:appearance};return clarify('Your removal request is recorded. Use the current quote to pay, or continue the treatment if it has already started.');}
 if(appearance!==null&&j)return {action:'restore',value:appearance};
 if(/\b(?:pay|charge|spend|payment)\b/i.test(t)&&j){if(/\b(?:don't|do not|not to|without|haven't|haven't)\b|\b(?:would|what if|how much|why)\b/i.test(t))return {action:'help'};return {action:'pay'};}
 if(/\baccept\b.*\bassessment\b/i.test(t)&&a?.pending)return {action:'accept'};
 if(/\b(?:inspect|examine|assess|tell me about)\b/i.test(t)&&/\b(?:Priya|flats)\b/i.test(t))return {action:'review',item:'priya-flats'};
 return j&&/\b(?:it|this|that|them|these|choice|appearance|look|item|heels|flats|removal|treatment|restoration|quote)\b/i.test(t)?clarify('You can ask about the item, answer the current choice, review the quote, continue treatment, or return with Anya. Which would you like?'):null;
}
function help(s){const j=M().job(s),c=j?.consultation;return c?.pending==='removal'?'Anya is asking the original player whether to remove the item. You can ask questions first, request removal, or decline. No payment has been taken.':c?.pending==='restoration'?'Would you like your original appearance restored? You can accept, or keep your current appearance. Item removal is already complete.':c?.pending==='payment'?'The current quote is '+j.quote.total+' gold for '+j.quote.durationMinutes+' game minutes. Would you like to pay and begin?':j?.status==='performing'?'You can continue the remaining treatment or pause and return with Anya. Paid progress is saved.':'Ask Anya to examine your actual heels or flats, review an assessment, or follow her on an accepted appointment.';}
function perform(s,raw){const intent=interpret(s,raw);if(!intent)return null;const draft=JSON.parse(JSON.stringify(s)),m=M(),j=m.job(draft),account=m.account(draft),normalized=String(raw).toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');let r;
 if(intent.action==='pay'&&/^(?:yes|yeah|yep|sure|certainly|please do|go ahead|okay|ok)/i.test(String(raw).trim())&&account.lastNaturalReply?.normalized===normalized&&account.lastNaturalReply.at===(draft.worldClock?.minutes||0))return {minutes:0,intent:'clarify',text:'Your previous answer is already recorded. To authorize payment, ask Anya to charge the quoted amount or use the payment button.'};
 switch(intent.action){
 case 'clarify':r={minutes:0,text:intent.text};break;
 case 'help':r={minutes:0,text:(intent.restorationPolicy?get('./repository-specialists','EpiRepositorySpecialists').RESTORATION_POLICY+' ':'')+help(draft)};break;
 case 'professional':m.assertConsultation(draft,j?.target||'shoes-0');if(!j?.consultation)throw Error('Begin the consultation with Anya first.');j.consultation.professional=true;r={minutes:0,text:'Anya keeps the consultation professional. Your service and choices are unchanged.'};break;
 case 'info':r=C().info(draft,intent.item,intent.topic);break;
 case 'consult':r=m.consult(draft);break;
 case 'review':r=m.review(draft,intent.item);break;
 case 'accept':r=m.accept(draft,m.account(draft).revision);break;
 case 'respond':if(intent.appearance!==null&&intent.appearance!==undefined)m.chooseRestoration(draft,intent.appearance);r=m.respond(draft,intent.value);break;
 case 'restore':r=m.chooseRestoration(draft,intent.value);break;
 case 'pay':r=m.start(draft,j?.id,j?.revision);break;
 case 'cancel':r=m.cancelReview(draft);break;
 case 'return':r=m.returnToReception(draft);break;
 case 'refresh':r=m.refreshQuote(draft);break;
 case 'resume':r=m.resume(draft);break;
 case 'follow':r=m.follow(draft);break;
 case 'wait':r=m.wait(draft);break;
 default:throw Error('Unknown native consultation action.');
 }
 if(!['clarify','info','help'].includes(intent.action))m.account(draft).lastNaturalReply={normalized,action:intent.action,at:draft.worldClock?.minutes||0};
 for(const k of Object.keys(s))if(!Object.hasOwn(draft,k))delete s[k];Object.assign(s,draft);return {...r,intent:intent.action};
}
return Object.freeze({interpret,perform,help});
});
