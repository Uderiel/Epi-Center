function sharedActivitiesMarkup(){const A=EpiSharedActivities,x=A.state(save),l=EpiSharedHomeActivities.location(save);if(!l||!['living','kitchen'].includes(l.room)||save.world?.priyaFlats?.active)return '';const b=(action,label,id='')=>'<button class="btn secondary" data-shared-activity="'+action+'" data-shared-id="'+htmlEscape(String(id))+'">'+htmlEscape(label)+'</button>';const offers=EpiSharedHomeActivities.offers(save),suggestions=EpiSharedHomeActivities.suggestions(save);if(!x.current&&!offers.length&&!suggestions.length)return '';let h='<section class="card" data-ui-key="shared-activity"><h3>Spend time together</h3>';const q=x.current;if(q){h+='<p>'+htmlEscape(q.title)+' · '+q.elapsed+'/'+q.duration+' min · '+q.status+'</p><p>Leading: '+htmlEscape(q.lead==='form:erin'?'Erin':'You')+' · '+htmlEscape(q.participants.includes('npc:priya')?'Priya is participating':'You may continue independently')+'</p>'+b('continue','Continue · up to 5 min')+b('finish','Continue to end of segment')+b('pause',q.status==='paused'?'Resume':'Pause')+b('stop','Leave activity');}else{h+='<p>'+(offers.length?'Choose whether to join the available invitation.':'Suggest an activity, then choose whether to begin.')+'</p>';for(const o of offers)h+='<p>'+htmlEscape(o.title)+'</p>'+b('accept','Join activity',o.id)+b('decline','Not now',o.id);if(!offers.length)for(const [kind,arg,label]of suggestions)h+=b('offer-'+kind,label,arg);}return h+'</section>';}
function sharedActivityAction(action,id=''){try{const A=EpiSharedActivities,at=save.worldClock.minutes;let result;if(action.startsWith('offer-')){const o=EpiSharedHomeActivities.playerOffer(save,action.slice(6),id,at);result={text:'You suggest '+o.title.toLowerCase()+'. The invitation is ready to accept or decline.'};}else if(action==='accept'||action==='decline'){if(!EpiSharedHomeActivities.offers(save,at).some(o=>String(o.id)===String(id)))throw Error('That invitation is no longer available in this body and room.');result=A.respond(save,id,action==='accept',at);if(action==='accept'&&!EpiKibblesForm.capabilities(save).speech)result={...result,text:'You settle nearby to join Priya, without speaking. '+result.text};}else if(action==='stop')result=A.stop(save,at);else if(action==='pause')result=A.pause(save,at);else if(action==='continue'||action==='finish'){const q=A.state(save).current;if(!q)throw Error('No shared activity is running.');if(q.status==='paused')throw Error('Resume before continuing.');advanceGameTime(Math.min(q.duration-q.elapsed,action==='continue'?5:q.duration),'Shared activity');store();render();return;}else throw Error('Unknown shared activity action.');feedEntry('Shared activity',result.text,undefined,{origin:'mechanics'});}catch(e){feedEntry('Shared activity',e.message,undefined,{origin:'mechanics'});}store();render();}
document.addEventListener('click',event=>{const b=event.target.closest?.('[data-shared-activity]');if(b)sharedActivityAction(b.dataset.sharedActivity,b.dataset.sharedId);});
EpiSharedHomeActivities.install();

// Free text resolves the same saved invitation; it does not grant a cat speech.
function sharedActivityText(raw){
 if(save.hub.channel==='form'||!EpiSharedHomeActivities.location(save))return false;
 const meaning=EpiRoleplayInput.parse(raw);if(meaning.privateNarration)return false;
 if(save.hub.channel==='npc'&&!EpiKibblesForm.capabilities(save).speech)return false;
 const t=String(meaning.expressed||meaning.narration.filter(n=>n.kind==='action').map(n=>n.text).join(' ')||raw).trim().toLowerCase().replace(/[.!?]+$/,'');
 if(/\b(?:if|suppose|imagine|might|maybe|thinking|wondering)\b/.test(t))return false;
 const offers=EpiSharedHomeActivities.offers(save),q=EpiSharedActivities.state(save).current;
 let action=null;
 if(offers.length===1){
  if(/^(?:(?:yes|sure|okay|ok|absolutely|please)(?:[, ]+.*)?|(?:i(?:'d| would) like to|let(?:'s| us)) (?:join|watch|read|listen|cook)\b.*|(?:i )?(?:accept|join|nod)(?:\b.*)?)$/.test(t)&&! /\b(?:no|not|don't|won't|never|but|instead)\b/.test(t))action='accept';
  else if(/^(?:no(?:,? thanks|,? thank you)?|not now|(?:i )?(?:decline|pass)|(?:i )?(?:don't|do not) want to (?:join|watch|read|listen|cook).*)$/.test(t))action='decline';
  if(action){sharedActivityAction(action,offers[0].id);return true;}
 }
 if(q){
  if(/^(?:(?:please )?(?:continue|keep (?:watching|reading|going)|carry on)(?: please)?|(?:let's|let us) (?:keep (?:watching|reading)|continue))$/.test(t))action='continue';
  else if(/^(?:pause(?: (?:the )?(?:activity|movie|film|reading))?|resume(?: (?:the )?(?:activity|movie|film|reading))?)$/.test(t))action=(/^resume/.test(t)&&q.status==='active'||/^pause/.test(t)&&q.status==='paused')?null:'pause';
  else if(/^(?:(?:please )?stop(?: (?:the )?(?:activity|watching|reading|movie|film))?|(?:i(?:'d| would) like to|i want to) (?:stop|leave)(?: (?:the )?activity)?)$/.test(t))action='stop';
  if(action){sharedActivityAction(action);return true;}
 }
 if(!q&&!/\b(?:no|not|don't|never|won't)\b/.test(t)){
  const request=/^(?:(?:can|could|shall) we |(?:would you like|do you want) to |(?:let's|let us) |(?:i(?:'d| would) like to|i want to) |(?:please )?(?:suggest|start) )/.test(t);
  if(request){const kind=/\b(?:watch|watching)\b/.test(t)?'watch':/\b(?:read|reading)\b/.test(t)?'read':/\b(?:cook|cooking)\b/.test(t)?'cook':null;if(kind){const l=EpiSharedHomeActivities.location(save),arg=kind==='watch'?(/\b(?:nature|documentary)\b/.test(t)?'nature':'romcom'):kind==='cook'?(l.home==='erin'?'chicken':'bowl'):'';sharedActivityAction('offer-'+kind,arg);return true;}}
 }
 return false;
}
