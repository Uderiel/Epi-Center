function dailyButton(action,text,servingId){
 return '<button class="btn secondary" type="button" data-daily-needs="'+action+'"'+(servingId?' data-serving-id="'+htmlEscape(servingId)+'"':'')+'>'+text+'</button>';
}
function dailyAffection(){
 if(!EpiDailyNeeds.canShowAffection(save))return '';
 return dailyButton('holdHands','Hold hands')+dailyButton('briefHug','Share a brief hug')+
  dailyButton('cheek','Ask for a cheek kiss')+dailyButton('peck','Share a quick peck');
}
function guardVialMarkup(){
 const vial=EpiDailyNeeds.returnVial(save);
 return vial?compactRow('item:'+vial.id,'Royal slime vial ×1','<p>Restore your Royal Slime Guard form. You’ll need another kit to return to human form.</p>'+
  dailyButton('consumeVial','Drink vial · '+vial.minutes+' min',vial.id)):'';
}
function guardInventoryMarkup(combat=false){
 const D=EpiDailyNeeds,items=D.guardGear(save);
 if(!items.length)return '';
 const hint=D.trained(save)?'Summon in combat · 1 Minor each':'Ask Alia for a guard lesson to learn summoning.';
 if(combat)return '<small>'+hint+'</small>';
 return '<section class="card"><strong>Royal Slime Guard · Auto-equipped</strong>'+
  items.map(i=>'<div><b>'+i.side+' · '+i.name+'</b> · '+(i.summoned?'Summoned':'Concealed')+'<br><small>'+i.description+'</small></div>').join('')+
  '<p>Hands free while concealed · No pack space</p><p>'+hint+'</p>'+
  (D.trained(save)?'<details><summary>Alia’s lesson</summary><p>'+htmlEscape(D.lesson).replace(/\n\n/g,'</p><p>')+'</p></details>':'')+'</section>';
}
function guardWaterMarkup(){
 const D=EpiDailyNeeds,p=D.hydration(save);
 if(!p)return '';
 const offer=D.reconstructionOffer(save),kit=D.reconstructionService;
 const shop=offer?'<div><strong>'+kit.name+'</strong><p>'+kit.description+'</p>'+
  (offer.reason?htmlEscape(offer.reason):dailyButton('reconstruct','Buy and use · '+offer.price.toLocaleString('en-US')+' gold',offer.token))+'</div>':'';
 const time=p.overdue?'Water due now':'Replenish within '+Math.floor(p.remaining/60)+'h '+p.remaining%60+'m';
 const options=D.waterOptions(save);
 return '<section class="card" style="max-height:25dvh;overflow:auto;margin:3px 0;padding:6px">'+shop+'<details'+(p.overdue?' open':'')+'><summary>Royal Slime Guard · '+time+'</summary><p>'+
  (options.length?options.map(o=>dailyButton('replenish','Replenish · '+htmlEscape(o.label),o.id)).join(''):'Find water or bring a filled container.')+
  '</p><details><summary>Alia’s advice</summary><p>'+htmlEscape(D.briefing).replace(/\n\n/g,'</p><p>')+'</p></details></details></section>';
}
function dailyShelfMarkup(q){
 const bill=EpiDailyRetail.quote(save);
 return '<div class="dn-sign"><strong>Daily Needs</strong>'+htmlEscape(EpiDailyNeeds.rooms.A.description)+
 '<br><button type="button" class="btn" data-shop="open">Browse merchandise'+(bill.count?' · '+bill.count+' in basket':'')+'</button>'+dailyButton('viewRegister','View Register B')+'</div>';
}
function dailyMarkup(){
 const D=EpiDailyNeeds,b=dailyButton;
 if(save.hub.location!==D.id)return '';
 if(!D.inside(save))return '<section class="card"><h3>Daily Needs</h3><p>Open daily · 24 hours, mostly</p><p>Cherry blossoms frame the glass storefront just off the Central Hub. Through the windows you can see neatly faced shelves and a pair of illuminated android bays.</p>'+
  (D.atDoor(save)?'<p>'+htmlEscape(D.visitLine(save))+'</p>'+dailyAffection()+b('endVisit','Finish chatting'):'')+
  (D.availability(save).open?b('enter','Enter Daily Needs'):'<p>Temporarily closed.</p>')+'</section>';
 const q=D.state(save);
 let content='<p>Checkout is temporarily closed.</p>';
 const back=D.roomC(save),personal=D.inPrivate(save);
 if(personal||D.availability(save).open){
  content=back?'<p>'+htmlEscape(D.rooms.C.description)+'</p>':D.atCounter(save)?'<p>'+htmlEscape(D.registerLine(save))+'</p>':'<p>Ring for service.</p>'+b('ring','Ring the counter chime');
  if(!back&&!personal)content+=dailyShelfMarkup(q);
  if(D.canTrain(save))content+=b('trainGuard','Take Alia’s guard lesson · 5 min');
  if(q.visit){
   content+='<p>'+htmlEscape(D.visitLine(save))+'</p>';
   if(personal){
    content+=b('embrace','Share a longer embrace')+b('shoulder','Offer your shoulder');
    if(q.visit.moment.asking)content+='<p>“Could I… have another one?”</p>'+b('anotherKiss','Share another kiss')+b('noKiss','Just stay close');
   }
   if(back){
    if(q.visit.paused)content+=b('waitService','Wait a minute for Alia');
    content+=b('inspectStairs','Look at the stair door')+b('finishBreak','Return to the sales floor');
   }else if(D.canTakeBreak(save)){
    content+='<p>Alia lowers her voice. “Would you like to come back to Room C with me? We’d have a little privacy, and I’d still hear the chime.”</p>'+
     b('takeBreak','Join Alia in Room C')+b('declinePrivacy','Stay here together');
   }
   if(!back&&!q.visit.date&&!q.visit.paused&&D.canVisit(save))content+=b('stepOutside','Chat by the entrance');
   const stage=D.dateStage(save);
   if(stage==='shy')content+=b('giveTime','Tell Alia she can take her time');
   if(stage==='relaxing')content+=b('flirtBack','Smile and tell her you’re glad too');
   if(stage==='open')content+=b('askChoice','Ask what feels different for her');
   if(D.canChooseFriendship(save))content+=b('chooseFriendship','Tell Alia you’d like to be just friends');
   content+=dailyAffection()+b('endVisit',q.visit.date?'End the date':'Finish visiting');
  }else if(D.canVisit(save))content+=b('startVisit','Visit with Alia');
  if(D.offered(save))content+=b('beginDate','Have a first date here')+b('declineDate','Just talk for now');
  else if(D.canAsk(save))content+=b('askDate','Ask Alia on a date');
  for(const portion of D.mealOptions(save)){
   content+=b('inviteMeal', 'Invite Alia to eat · Offer '+htmlEscape(portion.name)+' (1 portion)',portion.id);
  }
  if(D.eligible(save)){
   if(q.request)content+='<p>Alia can twin you into a Royal Slime Guard like herself. For two game hours she surrounds you completely and supplies oxygen while you change inside and out. You won’t be able to speak or move independently until you can slip free.</p>'+b('begin','Confirm my conversion')+b('cancel','Back out');
   else content+=b('volunteer','Volunteer for conversion');
  }
 }
 return '<section class="card"><h3>Daily Needs · '+(back?'Room C':'Sales floor')+'</h3>'+content+b('leave','Leave Daily Needs')+'</section>';
}
function dailyProgress(){
 const p=EpiDailyNeeds.progress(save),last=p.changes.at(-1);
 // [explicit] Private process, visible only after the player's decision.
 const opening='Alia folds around you, keeping a steady supply of oxygen flowing. A cool tingling begins under the balls of your feet.';
 const entry=beat=>'<article data-conversion-field="'+beat.field+'" style="padding:.65rem 0;border-top:1px solid var(--line)">'+
  '<small style="color:var(--cyan)">Minute '+beat.minute+' · '+beat.label+'</small><p style="margin:.35rem 0">'+htmlEscape(beat.text)+'</p></article>';
 const controls=p.ready?dailyButton('separate','Slip free'):p.remaining?
  dailyButton('next','Next change')+(p.remaining>30?dailyButton('wait','Wait 30 minutes'):'')+
  dailyButton('finish','Wait until complete')+liveTimeControlsMarkup():'';
 const expanded=document.querySelector('#guardAppearance[open]')?' open':'';
 const fields=p.changes.map(b=>'<dt style="color:var(--mint)">'+b.label+'</dt><dd style="margin:0 0 .8rem">'+htmlEscape(String(b.value))+'</dd>').join('');
 return '<section class="card" style="max-width:39rem;margin:3vh auto;padding:clamp(1rem,4vw,1.6rem);line-height:1.5;overflow-wrap:anywhere;max-height:94dvh;overflow:auto" id="guardConversion" data-steady-scroll>'+
  '<h2 style="margin:0">Daily Needs · Private appointment</h2>'+
  '<p style="margin:.45rem 0">'+p.elapsed+' of 120 game minutes · '+p.changes.length+' of 24 changes</p>'+
  '<progress aria-label="Conversion" style="width:100%;accent-color:var(--cyan)" max="120" value="'+p.elapsed+'"></progress>'+
  '<div aria-live="polite">'+(last?entry(last):'<p>'+opening+'</p>')+
  (p.ready?'<p role="status" style="color:var(--mint)">'+htmlEscape(p.notice)+'</p>':!p.remaining?'<p role="alert">The change is incomplete. You cannot slip free yet.</p>':'')+'</div>'+
  '<div style="display:flex;gap:.4rem;flex-wrap:wrap;margin:.6rem 0">'+controls+'</div>'+
  (fields?'<details id="guardAppearance"'+expanded+'><summary style="cursor:pointer">Your changing appearance</summary><dl>'+fields+'</dl></details>':'')+
  (last?'<h3>Earlier changes</h3><p>'+opening+'</p>'+p.changes.slice(0,-1).map(entry).join(''):'')+'</section>';
}
function dailyAction(action,servingId){
 const D=EpiDailyNeeds;
 try{
  if(aiHasPending())return;
  if(action==='viewRegister'){closeDrawer();showHubArtwork('register');return;}
  if(D.locked(save)){
   if(action==='separate'){screen='play';feedEntry('World',D.separate(save).text);}
   else if(action==='wait'||action==='finish'||action==='next'){
    const {remaining,nextIn}=D.progress(save);
    if(remaining)advanceGameTime(Math.min(action==='next'?nextIn:action==='wait'?30:120,remaining),'Private appointment');
   }else return;
  }else{
   if(action==='reconstruct'||action==='consumeVial'){
    EpiClinicalSedation.assertAwake(save);
    const result=D[action](save,servingId);
    if(result.minutes)advanceGameTime(result.minutes,'Royal slime vial');
    screen='play';feedEntry('World',result.text);save.hub.actionDraft='';store();closeDrawer();render();return;
   }
   if(action==='replenish'){
    const result=D.replenish(save,servingId);
    feedEntry('World',result.text);save.hub.actionDraft='';store();closeDrawer();render();return;
   }
   if(action==='askDate'&&D.canAsk(save))return datingRequestAction({id:'npc:alia',name:'Alia'});
   if(['cheek','peck','french','lingering'].includes(action))return kissingRequest('npc:alia',action);
   if(action==='anotherKiss')return kissingResult(D.answerKiss(save,true));
   const privateGesture=['embrace','shoulder'].includes(action);
   const gesture=['holdHands','briefHug'].includes(action);
   const dateReply=['giveTime','flirtBack','askChoice'].includes(action);
   if(!privateGesture&&!gesture&&!dateReply&&!['chooseFriendship','takeBreak','declinePrivacy','waitService','inspectStairs','finishBreak','noKiss','beginDate','declineDate','enter','leave','ring','startVisit','stepOutside','endVisit','inviteMeal','trainGuard','volunteer','cancel','begin'].includes(action))return;
   if(save.encounter?.active)return;
   EpiClinicalSedation.assertAwake(save);
   navigationPause('Travel paused at Daily Needs.');
   const r=privateGesture?D.privateGesture(save,action):action==='noKiss'?D.answerKiss(save,false):gesture?D.briefContact(save,action):dateReply?D.dateReply(save,action):action==='inviteMeal'?D.inviteMeal(save,servingId):D[action](save);
   if(r.minutes)advanceGameTime(r.minutes,'Daily Needs');
   if(!D.locked(save)){
    if(dateReply||action==='beginDate')feedEntry('Alia',r.text,undefined,{origin:'dialogue',actorId:'npc:alia'});
    else feedEntry('World',r.text);
   }
  }
 }catch(error){feedEntry('World',error.message);}
 save.hub.actionDraft='';store();closeDrawer();render();
}
function dailyText(text){
 const D=EpiDailyNeeds;
 if(save.hub.channel==='world'&&D.hydration(save)){
  const cmd=String(text).trim().toLowerCase().replace(/[.!]+$/,'');
  if(/^(?:replenish(?: my water)?|absorb water|replenish from (?:my |a )?(?:water )?bottle)$/.test(cmd)){
   const items=D.waterOptions(save).filter(o=>o.id.startsWith('item:'));
   dailyAction('replenish',cmd.endsWith('bottle')?(items.length===1?items[0].id:'choose'):undefined);
   return true;
  }
 }
 if(save.hub.location!==D.id||!['world','npc'].includes(save.hub.channel))return false;
 if(save.hub.channel==='npc'&&save.hub.recipientId!=='npc:alia')return false;
 const spoken=EpiRoleplayInput.parse(text).expressed;
 const t=spoken.toLowerCase().trim().replace(/[.?!]+$/,'').replace(/^(?:alia,? |please |i |can i |could i )+/,'');
 if((D.atCounter(save)||D.atDoor(save)||D.inPrivate(save))&&(save.hub.channel==='npc'||/\balia\b/i.test(spoken))){
  const command=t.replace(/^alia[, ]+/,'');
  if(/^(?:let['’]s (?:just be|stay) friends|(?:i['’]d (?:rather|like to) |want to |would (?:rather|like to) |just want to )?(?:just be friends|be just friends|stay friends)|don['’]t want to (?:keep dating|date(?: you)? anymore))$/.test(command)){
   if(D.offered(save)){dailyAction('declineDate');return true;}
   if(D.canChooseFriendship(save)){dailyAction('chooseFriendship');return true;}
  }
  if(D.canTakeBreak(save)){
   if(/^(?:come with you|join (?:you|alia) in room c|go (?:back )?to room c|accept your invitation)$/.test(command)){dailyAction('takeBreak');return true;}
   if(/^(?:stay here(?: together)?|stay on the sales floor|no thanks)$/.test(command)){dailyAction('declinePrivacy');return true;}
  }
  if(D.inPrivate(save)){
   if(/^(?:hug (?:you|alia) (?:a little )?longer|share a longer embrace|hold (?:you|alia) close)$/.test(command)){dailyAction('embrace');return true;}
   if(/^(?:offer (?:you |alia )?my shoulder|rest your head on my shoulder)$/.test(command)){dailyAction('shoulder');return true;}
   if(D.state(save).visit.moment.asking){
    if(/^(?:another kiss|one more kiss|kiss me again|share another kiss)$/.test(command)){dailyAction('anotherKiss');return true;}
    if(/^(?:no|no thanks|just stay close|no more kisses)$/.test(command)){dailyAction('noKiss');return true;}
   }
  }
  let gesture;
  if(/^(?:hold (?:hands with (?:you|alia)|(?:your|alia['’]s) hand)|take (?:your|alia['’]s) hand)$/.test(command))gesture='holdHands';
  if(/^(?:hug (?:you|alia)|give (?:you|alia) a (?:brief |quick )?hug|(?:give me )?a (?:brief |quick )?hug)$/.test(command))gesture='briefHug';
  if(/^(?:french kiss (?:me|you|alia)|make out with (?:you|alia)|(?:let['’]s |can we )?make out|give me a french kiss)$/.test(command))gesture='french';
  if(/^(?:kiss me on (?:the |my )?cheek|give me a (?:quick )?cheek kiss|have a (?:quick )?cheek kiss)$/.test(command))gesture='cheek';
  if(/^(?:kiss me(?: on the lips)?|give me a (?:quick )?peck|have a (?:quick )?peck|share a (?:quick )?peck)$/.test(command))gesture='peck';
  if(gesture){dailyAction(gesture);return true;}
 }
 if((D.atCounter(save)||D.atDoor(save)||D.inPrivate(save))&&save.hub.channel==='npc'&&
    (EpiAliaCharacter.workAnswer(spoken)||EpiAliaCharacter.endingAnswer(spoken)||EpiAliaCharacter.giftHint(spoken)||EpiAliaCharacter.conflict(spoken,D.repairState(save))||EpiAliaCharacter.compliment(spoken)||EpiAliaCharacter.detail(spoken)))return socialSpeak(text,'npc:alia',{echo:true});
 if((D.atCounter(save)||D.atDoor(save)||D.inPrivate(save))&&EpiAliaCharacter.waterAnswer(spoken)&&
    (save.hub.channel==='npc'||/\balia\b/i.test(text)||EpiScene.listeners(save).length===1)){
  return socialSpeak(text,'npc:alia',{echo:true});
 }
 let action;
 if(D.state(save).visit&&/^(?:end|finish) (?:the |my )?(?:visit|chat)$/.test(t))action='endVisit';
 if(!D.inside(save)&&/^(?:enter|go into|go inside|walk into)(?: (?:the )?(?:daily needs|shop|store))?$/.test(t))action='enter';
 if(D.inside(save)){
  if(D.roomC(save)&&/^(?:look at|inspect|check|try|open|go down|take) (?:the )?(?:stairs|stairwell|stair door|staff door)$/.test(t))action='inspectStairs';
  if(D.roomC(save)&&/^(?:return|go back) to (?:the sales floor|room a)$/.test(t))action='finishBreak';
  if(D.offered(save)&&/^(?:start (?:our |the )?(?:first )?date|have (?:our |a )?first date here|let['’]s have our date here)$/.test(t))action='beginDate';
  if(D.offered(save)&&/^(?:just talk for now|maybe later|no|no thanks)$/.test(t))action='declineDate';
  const stage=D.dateStage(save);
  if(stage&&/^(?:end|finish) (?:the |our )?date$/.test(t))action='endVisit';
  if(stage==='shy'&&/^(?:take your time|you can take your time|there['’]s no rush|no rush|understand|like you too)$/.test(t))action='giveTime';
  if(stage==='relaxing'&&/^(?:smile at alia|i['’]m glad too|glad it['’]s with you too|i['’]m glad it['’]s with you too|like you too|understand)$/.test(t))action='flirtBack';
  if(stage==='open'&&/^(?:what (?:feels|is) different(?: (?:for you|about (?:it|this)))?|how does it feel to choose|what does it mean to you)$/.test(t))action='askChoice';
  if(D.canVisit(save)&&/^(?:visit with alia|stay and chat|linger at the counter)$/.test(t))action='startVisit';
  if(D.state(save).visit&&/^(?:step outside with alia|chat by the entrance)$/.test(t))action='stepOutside';
  if(!D.roomC(save)&&/^(?:ring|press|tap|use|sound) (?:the )?(?:counter |service )?(?:bell|chime)(?: for (?:service|alia))?$|^call (?:for )?alia$/.test(t))action='ring';
  if(/^(?:leave|exit|go outside)(?: (?:the )?(?:daily needs|shop|store))?$/.test(t))action='leave';
  if(D.canTrain(save)&&/^(?:train me|(?:take |start )?(?:the |alia’s |alia's )?guard (?:lesson|training))$/.test(t))action='trainGuard';
  if(D.eligible(save)&&/^(?:volunteer for (?:the )?conversion|(?:want to |would like to )?(?:become|turn into) a royal slime guard|(?:please )?(?:turn|convert) me into a royal slime guard)$/.test(t))action='volunteer';
  if(D.state(save).request&&/^(?:cancel|never mind|no|back out)$/.test(t))action='cancel';
 }
 if(!action)return false;
 dailyAction(action);return true;
}
document.addEventListener('click',event=>{
 const el=event.target.closest?.('[data-daily-needs]');
 if(el)dailyAction(el.dataset.dailyNeeds,el.dataset.servingId);
});
