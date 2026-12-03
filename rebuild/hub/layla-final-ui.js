/* Final immersion buttons and explicit typed actions share the same controller. */
function laylaFinalMarkup(){
 const T=EpiLaylaImmersion,f=save.forms?.[T.ID];if(save.activeForm!==T.ID||!f?.completedTransformation)return '';
 const st=T.finalStatus(save),pending=st.pending;
 const button=(id,label,disabled=false)=>'<button type="button" class="btn secondary" data-layla-final="'+id+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
 const ended=save.laylaDominance?.permanent;
 return '<details class="mind-dock" id="internalResistance" data-ready="'+st.available+'"><summary>Layla Hamza · Internal resistance · Influence '+htmlEscape(String(f.internal?.influence??0))+'%</summary><div class="mind-body"><p>Mastery '+htmlEscape(String(f.internal?.progress??0))+'/100.</p>'+(ended?'<p>Layla Hamza is your permanent identity.</p>'+laylaPermanentMarkup():pending?'<p>'+htmlEscape(pending.pitch)+'</p><div class="mind-actions">'+button('lead','Let Layla take the lead')+button('keep','Keep control / end session')+'</div>':st.available?'<p>Layla offers another immersion session.</p>'+button('start','Begin immersion training · 5 game minutes'):'<p>No immersion session is available right now.</p>')+'</div></details>';
}
function laylaFinalAction(kind){
 const T=EpiLaylaImmersion;try{
  if(kind==='start'){
   const at=EpiWorldClock.ensure(save).minutes,eventId='layla-final:'+save.playerId+':'+at;
   const r=T.startFinal(save,{eventId});feedEntry('Layla Hamza · Private',r.pitch,undefined,{origin:'dialogue',audience:'owner'});
   if(r.awareness.detected)feedEntry('Private awareness','She is asking you to surrender your place permanently, rather than offering a short break.',undefined,{origin:'mechanics',audience:'owner'});
   else feedEntry('Private awareness','Her offer feels like reassurance after your practice.',undefined,{origin:'mechanics',audience:'owner'});
   if(save.worldClock.minutes<r.readyAt){advanceGameTime(r.readyAt-save.worldClock.minutes,'Layla final immersion');feedEntry('Private immersion',r.conditioning.join('\n\n'),undefined,{origin:'mechanics',audience:'owner'});}
  }else{
   const pending=T.finalStatus(save).pending;if(!pending)throw Error('No final immersion choice is pending.');
   const r=T.resolveFinal(save,{eventId:pending.eventId,choice:kind==='lead'?'let-layla-lead':'keep-control'});
   feedEntry('Private outcome',r.outcome==='layla-dominant'?'Layla becomes the permanent dominant identity. Her speech and action presentation now persist.':'You keep control and end the session.',undefined,{origin:'mechanics',audience:'owner'});
  }
 }catch(e){feedEntry('A.S.S.',e.message,undefined,{origin:'mechanics'});}store();render();return true;
}
function laylaFinalText(raw){
 if(save.activeForm!==EpiLaylaImmersion.ID)return false;
 const text=String(raw).trim().replace(/[.!]+$/,'');
 if(/^(?:I )?(?:begin|start) (?:Layla(?:’s|'s)? )?(?:immersion training|immersion session|final immersion|final immersion training|final immersion session)$/i.test(text))return laylaFinalAction('start');
 if(/^(?:I )?let Layla take (?:the lead|over)$/i.test(text))return laylaFinalAction('lead');
 if(/^(?:I )?(?:keep control|end (?:the |Layla(?:’s|'s) )?final (?:immersion|session))$/i.test(text))return laylaFinalAction('keep');
 return false;
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-layla-final]');if(b&&!b.disabled)laylaFinalAction(b.dataset.laylaFinal);});
function laylaPermanentMarkup(){
 if(typeof EpiLaylaPermanent==='undefined'||!EpiLaylaPermanent.active(save))return '';
 const P=EpiLaylaPermanent,items=P.supplies(save),penalty=P.presenceModifier(save);
 return '<div><p>You choose your actions; their expression remains permanently Layla’s.</p><p>Presentation care:15 game minutes daily.'+(penalty?' Current Presence modifier:−2.':'')+'</p>'+(items.length?items.map(x=>'<button type="button" class="btn secondary" data-layla-care="'+htmlEscape(x.id)+'">Tend presentation with '+htmlEscape(x.name)+'</button>').join(''):'<p>Carry grooming supplies to tend your presentation.</p>')+'</div>';
}
function laylaCareAction(itemId){try{const P=EpiLaylaPermanent,items=P.supplies(save);if(!itemId){if(items.length!==1)throw Error(items.length?'Choose which carried grooming supplies to use.':'Carry actual grooming supplies first.');itemId=items[0].id;}const eventId='layla-care:'+save.playerId+':'+save.worldClock.minutes;P.startCare(save,{eventId,itemId});advanceGameTime(15,'Layla presentation care');}catch(e){feedEntry('Presentation',e.message,undefined,{origin:'mechanics'});}store();render();return true;}
function laylaCareText(raw){if(!EpiLaylaPermanent.active(save))return false;return /^(?:I )?(?:tend (?:my )?(?:presentation|appearance)|groom (?:myself|my presentation)|do (?:my )?(?:daily )?grooming)[.!]?$/i.test(String(raw).trim())?laylaCareAction():false;}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-layla-care]');if(b&&!b.disabled)laylaCareAction(b.dataset.laylaCare);});
