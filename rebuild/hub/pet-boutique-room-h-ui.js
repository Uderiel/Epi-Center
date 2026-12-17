/* Room H panel and typed controls share the native service. */
function boutiqueRoomHTime(t){
 return ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][Math.floor(t/1440)%7]+' '+String(Math.floor(t%1440/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
}
function boutiqueRoomHMarkup(){
 const H=EpiBoutiqueRoomH,q=H.peek(save),me=EpiRelationships.player(save),room=EpiPetBoutique.state(save).room;
 const pickup=EpiBoutiqueBoarding.peek(save)?.nurseryJobs?.[me];
 const r=q?.requests[q.active?.id],party=r?.owners.includes(me),time=boutiqueRoomHTime;
 const esc=x=>htmlEscape(String(x)),button=(action,label,id='')=>'<button type="button" class="btn secondary" data-room-h="'+action+'" data-request="'+esc(id)+'">'+esc(label)+'</button>';
 const label=(owner,req)=>owner===me?'You':owner==='business:pet-boutique'?'Pet Boutique':
  (req.names[req.ownerIds.indexOf(owner)]||'Other parent')+'’s owner';
 const terms=(owners,payer,firstPick,names)=>{
  const order=H.pickOrder(owners,payer,firstPick),req={names,ownerIds:owners};
  if(order.length===1)return 'Entire litter · '+label(order[0],req);
  if(!order.length)return 'Both owners must agree on first pick.';
  return 'First pick · '+label(order[0],req)+' · then '+label(order[1],req)+'. Picks alternate. A single newborn goes to the first owner.';
 };
 if(!['A','E','H'].includes(room)&&!party)return '';
 let out='<details class="card" data-h-panel'+(party||save.hub.roomHOpen?' open':'')+'><summary>Breeding Room · '+H.publicState(save)+'</summary>'+
  '<p>300 gold per compatible pair · three private hours · Trixie escorts both guests and leaves.</p>'+
  '<details><summary>Habitat and controls</summary><p>'+esc(H.fixtures.description)+'</p><p>Optional pheromone setting shortens settling from ten minutes to five. Return and cleaning are included.</p></details>';
 for(const family of H.families(save)){
  const left=Math.max(0,family.dueAt-save.worldClock.minutes);
  out+='<section data-h-family><strong>'+esc(family.parents.join(' and '))+'</strong>';
  const req=q.requests[family.id];
  if(!family.order.length&&room==='A'&&req.ownerIds.includes(me)){
   out+='<p>Earlier booking · agree on first pick. Both owners must choose the same person.</p>';
   for(const [i,owner] of req.ownerIds.entries())out+=button('agree-'+i,(family.vote===owner?'Your choice · ':'First pick · ')+label(owner,req),family.id);
  }
  if(family.status==='expecting')out+='<p>Expecting · '+Math.floor(left/1440)+' days '+Math.floor(left%1440/60)+' hours '+left%60+' minutes remaining · due '+time(family.dueAt)+'</p>';
  else{
   const pending=family.children.some(c=>c.allocationPending);
   out+='<p>Delivered · '+family.children.length+' offspring'+' · '+
    esc(!pending?'Ownership recorded.':family.next===me?'Your turn to choose.':family.next?'Next pick · '+label(family.next,req):'First pick pending.')+'</p>';
   for(const child of family.children){
    const age=H.growth(child,save.worldClock.minutes),profile=EpiBoutiqueAnimals.definition(save,child.id);
    const sale=child.saleId&&EpiBoutiqueSales.peek(save)?.offspringReceipts?.[child.saleId];
    const share=sale?.shares.find(x=>x.id===me);
    const where=sale?(sale.animalIds?.length>2?'Group sold to the Boutique · ':sale.animalIds?'Pair sold to the Boutique · ':'Sold to the Boutique · ')+sale.amount+' gold'+(share?' · Your share '+share.gold+' gold':''):child.collectedAt!=null?'Collected at Register B':child.handler?'With '+child.handler+' for collection':
     age.eligible?'Adaptive kennel · Room E':'Together in Room E · collection opens on day 15';
    out+='<p data-h-child>'+esc(child.name+' · '+profile.species+' · '+child.sex+' · Day '+age.day+' · '+age.stage)+
     '<br>'+esc(profile.appearance+' · '+profile.temperament)+'<br>'+esc(where)+
     '<br>'+esc(sale?'Ownership transferred':child.allocationPending?'Unassigned':'Owner · '+label(child.owner,req))+'</p>';
    if(room==='A'&&child.owner===me&&age.eligible&&child.collectedAt==null&&!pickup)
     out+=button('nursery-desk','Name or collect '+child.name+' at Register B',child.id);
    if(room==='A'&&child.owner===me&&!child.saleId&&age.eligible&&!pickup){
     const type=EpiBoutiqueAnimals.stockType(profile);
     if(type.count===1)out+=button('sale-desk','Ask for an offer · '+child.name,child.id);
     else{
      const choices=EpiBoutiqueSales.companionChoices(save,child.id);
      const need=type.count-1,unit=type.count===2?'pair':'group';
      if(choices.length>=need){
       const controls=need===1?'<label>Companion for '+esc(child.name)+' <select data-h-companion>'+
        choices.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>').join('')+'</select></label>':
        '<p>Choose '+need+' companions for '+esc(child.name)+'</p>'+choices.map(c=>
         '<label><input type="checkbox" data-h-companion value="'+esc(c.id)+'"> '+esc(c.name)+'</label> ').join('');
       out+='<div data-h-pair>'+controls+button('sale-desk','Ask for a '+unit+' offer · '+child.name,child.id)+'</div>';
      }else out+='<p>Offers require '+type.count+' compatible '+(type.category==='rabbits'?'':'same-sex ')+
       'animals of this species you own, each on day 15 or later.</p>';
     }
    }
    if(room==='A'&&family.next===me&&child.allocationPending)out+=button('pick','Choose '+child.name,child.id);
   }
  }
  out+='</section>';
 }
 if(room==='A'&&pickup){
  const id=pickup.animalIds[0],child=q.offspring[id],worker=save.world[pickup.worker];
  out+='<h4>Register B · '+esc(pickup.animalIds.map(key=>q.offspring[key].name).join(' and '))+'</h4>';
  if(pickup.stage==='desk'&&worker.room==='B'&&!worker.travel){
   if(pickup.offer){
    const t=pickup.offer.terms;
    const mine=t.shares.find(x=>x.id===me)?.gold||0;
    const split='You receive '+mine+' gold.'+(mine<t.amount?' Remaining proceeds for other parties · '+(t.amount-mine)+' gold.':'');
    out+='<p data-h-offer>'+esc('Sell '+t.name+' for '+t.amount+' gold? '+split+' The Boutique takes ownership and lists the '+(t.animalIds?.length>2?'group':t.animalIds?'pair':'animal')+' for '+t.retail+' gold.')+'</p>'+
     button('sale-confirm','Confirm sale · '+t.amount+' gold',pickup.offer.id)+button('sale-decline','Decline offer',id);
   }else if(pickup.sale){
    out+=button('sale-quote','Review purchase offer',id)+button('sale-decline','Leave without selling',id);
   }else out+='<label>Name <input maxlength="60" data-h-name value="'+esc(child.name)+'"></label>'+
    button('nursery-name','Save name and leave in care',id)+button('nursery-collect','Collect with this name',id);
  }else{
   const step={desk:'Walking to Register B', 'collect-kit':'Collecting the carrier',pickup:'Fetching from Room E',deliver:'Returning to Register B','stow-kit':'Handover complete · returning equipment'};
   if(pickup.shopIntake)Object.assign(step,{pickup:'Picking up at Register B',deliver:'Moving to Room E'});
   out+='<p data-h-progress>'+esc(pickup.worker+' · '+(pickup.reason||step[pickup.stage]))+'</p>'+button('wait','Wait one minute');
  }
 }
 if(party){
  const b=q.active,n=save.worldClock.minutes;
  const phases={pickup:'Collecting the transfer kit',gather:'Escorting the pair to E',enter:'Entering Room H',exit:'Trixie is leaving',waiting:'Habitat prepared',settling:'Settling in',private:'Private session',fetch:'Waiting for return escort','return-E':'Returning to E','return-A':'Returning to the counter','awaiting-owner':'Awaiting collection in E','get-kit':'Preparing for collection',recollect:'Collecting from E'};
  out+='<p>'+esc(r.names.join(' and '))+' · '+esc(phases[b.phase])+'</p><p>'+esc(b.habitat)+'</p><p>'+time(r.startAt)+' – '+time(r.startAt+180)+' · '+(r.scent?'Scent selected':'Scent off')+'</p>';
  if(room==='H')out+='<p>Clear chamber · '+esc(b.internalMetres.join(' × '))+' metres · two sheltered retreats</p>';
  if(b.phase==='private')out+='<p>'+Math.max(0,b.endAt-n)+' minutes remaining</p>';
  if(b.escrow)out+=button('stop','Stop and return',r.id);
  if(b.phase==='awaiting-owner')out+=button('collect','Collect at the counter',r.id);
  else out+=button('wait','Wait one minute')+button('next','Wait for next stage');
 }
 if(room==='A'){
  const list=H.roster(save),mine=list.filter(x=>x.form||EpiBoutiqueAnimals.peek(save).animals[x.id].owner===me);
  for(const pet of mine){
   const stay=EpiBoutiqueBoarding.activeFor(save,pet.id);
   if(stay?.status==='boarding'&&!stay.stage){
    const listed=EpiBoutiqueAnimals.peek(save).animals[pet.id].breedingListed;
    out+=button(listed?'unlist':'list',(listed?'Remove listing for ':'Allow pairing requests for ')+pet.name,pet.id);
   }
  }
  if(!r){
   if(!mine.length)out+='<p>Bring your own animal or visit in an active animal form to compare partners.</p>';
   else{
    const options=(items,chosen)=>items.map(x=>'<option value="'+esc(x.id)+'"'+(x.id===chosen?' selected':'')+'>'+esc(x.name+' · '+x.species)+'</option>').join('');
    const choice=save.hub.roomHChoice||{},first=mine.find(x=>x.id===choice.first)||mine[0];
    const times=H.slots(save),t=times.includes(choice.startAt)?choice.startAt:times[0];
    const {options:others,reason}=H.partnerOptions(save,list,first,t+H.DURATION);
    const partner=others.find(x=>x.id===choice.second)||others[0];
    out+='<p><label>Participant <select style="max-width:100%" data-h-field="first">'+options(mine,first.id)+'</select></label></p>';
    if(!partner)out+='<p data-h-preview>No compatible partner available. '+esc(reason)+'</p>';
    else{
     const v=H.preview(save,first.id,partner.id,t+H.DURATION);
     out+='<p><label>Partner <select style="max-width:100%" data-h-field="second">'+options(others,partner.id)+'</select></label></p>'+
      '<p>'+esc([partner.name,partner.sex,partner.age,partner.size,partner.temperament].filter(Boolean).join(' · '))+'</p><p>'+esc(H.habitats[first.category])+'</p>'+
      '<label>Private session <select style="max-width:100%" data-h-field="startAt">'+times.map(x=>'<option value="'+x+'"'+(t===x?' selected':'')+'>'+time(x)+' – '+time(x+180)+'</option>').join('')+'</select></label>'+
      '<p><label><input type="checkbox" data-h-field="scent"'+(choice.scent?' checked':'')+'> Optional pheromone setting</label></p>';
     for(const effect of v.treatments){
      const parts=[effect.sterilized?'Sterilized · ineligible':effect.channel+' ×'+effect.factor];
      if(effect.persistentHeat)parts.push('persistent heat');
      if(effect.heatIntensity!==1)parts.push('heat intensity ×'+effect.heatIntensity);
      for(const key of effect.expired){
       const label=({persistentHeat:'persistent heat',heatIntensity:'heat intensity reduction'})[key]||key;
       parts.push(label+' treatment expires by session end');
      }
      out+='<p data-h-treatment>'+esc(effect.name+' · Room G effects at session end · '+parts.join(' · '))+'</p>';
     }
     if(Number.isFinite(v.chance)){
      const percent=x=>Number((100*x).toFixed(2))+'%';
      out+='<p data-h-odds>Projected conception chance <strong>'+percent(v.chance)+'</strong> · '+percent(v.baseline)+' base, adjusted for Room G effects at session end.</p>';
     }
     out+='<p data-h-preview>'+esc(v.ok?v.terms:v.reason)+'</p>';
     if(v.ok){
      const order=H.pickOrder(v.ownerIds,me),names=[first.name,partner.name];
      const selected=order[0]||(v.ownerIds.includes(choice.firstPick)?choice.firstPick:'');
      if(!order.length){
       out+='<label>First pick <select data-h-field="firstPick" style="max-width:100%"><option value="">Choose an owner</option>'+
        v.ownerIds.map(o=>'<option value="'+esc(o)+'"'+(selected===o?' selected':'')+'>'+esc(label(o,{names,ownerIds:v.ownerIds}))+'</option>').join('')+'</select></label>';
      }
      out+='<p data-h-order>'+esc(terms(v.ownerIds,me,selected,names))+'</p>';
      if(selected)out+=button('request','Request this appointment');
     }
    }
   }
  }
  for(const req of Object.values(q?.requests||{}).filter(x=>x.owners.includes(me)&&x.status==='pending'&&x.startAt>save.worldClock.minutes)){
   out+='<p>'+esc(req.names.join(' and '))+' · '+time(req.startAt)+' · '+(req.scent?'Scent on':'Scent off')+' · '+esc(req.terms)+'</p>';
   out+='<p data-h-agreement>'+esc(terms(req.ownerIds,req.payer,req.firstPick,req.names))+'</p>';
   if(!H.pickOrder(req.ownerIds,req.payer,req.firstPick).length)out+='<p>Withdraw this old request and choose first pick before booking.</p>';
   else if(!req.approvals.includes(me))out+=button('approve','Approve this pair and time',req.id);
   else if(req.owners.some(x=>!req.approvals.includes(x)))out+='<p>Awaiting the other owner. No gold held.</p>';
   else if(req.payer===me&&!r){
    out+='<p>Arrive at Register B '+esc(H.checkinLabel(req.startAt))+' before the session. Unfinished visits are refunded. Payment covers the visit regardless of outcome.</p>';
    out+=q.desk?.owner===me?button('wait','Wait one minute')+button('book','Check in · hold 300 gold',req.id):button('desk','Request Trixie at Register B');
   }
   out+=button('stop','Withdraw request',req.id);
  }
  const last=Object.values(q?.receipts||{}).filter(x=>q.requests[x.id]?.payer===me).at(-1);
  if(last)out+='<p>'+esc(last.refund?'Returned '+last.refund+' gold · '+last.reason:'Visit paid · '+last.amount+' gold · '+(last.result.conceived?'Conception recorded':'No conception'))+'</p>';
 }
 return out+'</details>';
}
function roomHAction(action,id,choice){
 const H=EpiBoutiqueRoomH;
 try{
  if(action==='sale-desk')EpiBoutiqueBoarding.nurseryDesk(save,id,true,choice?.companion);
  else if(action==='sale-quote')EpiBoutiqueSales.quoteOffspring(save,id);
  else if(action==='sale-confirm')EpiBoutiqueSales.confirmOffspring(save,EpiBoutiqueBoarding.peek(save)?.nurseryJobs?.[EpiRelationships.player(save)]?.animalIds[0],id);
  else if(action==='sale-decline')EpiBoutiqueSales.declineOffspring(save,id);
  else if(action==='nursery-desk')EpiBoutiqueBoarding.nurseryDesk(save,id);
  else if(action==='nursery-name'||action==='nursery-collect')EpiBoutiqueBoarding.nurseryOrder(save,id,choice.name,action==='nursery-collect');
  else if(action==='request')H.request(save,choice);
  else if(action==='pick')H.pick(save,H.peek(save)?.offspring?.[id]?.appointmentId,id);
  else if(action==='agree-0'||action==='agree-1')H.agreeFirst(save,id,H.peek(save)?.requests[id]?.ownerIds[Number(action.slice(-1))]);
  else if(action==='list'||action==='unlist')H.offer(save,id,action==='list');
  else if(action==='approve')H.decide(save,id,true);
  else if(action==='stop')H.cancel(save,id);
  else if(action==='collect')H.collect(save,id);
  else if(action==='book')H.book(save,id);
  else if(action==='desk')H.desk(save);
  else if(action==='wait'||action==='next'){
   const b=H.peek(save)?.active,n=save.worldClock.minutes;
   const end=b?.phase==='private'?b.endAt:['waiting','settling'].includes(b?.phase)?H.peek(save).requests[b.id].startAt:n+1;
   advanceGameTime(action==='next'?Math.max(1,end-n):1,'Room H appointment');
  }else if(action!=='view')throw Error('Unknown appointment action.');
  save.hub.roomHOpen=true;store();render();closeDrawer();openDrawer('location');
 }catch(e){
  if(action.startsWith('sale-')){
   const panel=document.querySelector('#drawer882 [data-h-panel]');
   if(panel){
    panel.querySelector('[data-sale-error]')?.remove();
    const error=document.createElement('p');error.dataset.saleError='';error.setAttribute('role','alert');error.textContent=e.message;panel.append(error);
   }
  }
  feedEntry('Game result',e.message,undefined,{origin:'mechanics'});
 }
}
function roomHChoice(panel){
 const field=k=>panel.querySelector('[data-h-field="'+k+'"]');
 return {name:panel.querySelector('[data-h-name]')?.value,firstPick:field('firstPick')?.value||undefined,first:field('first')?.value,second:field('second')?.value,startAt:Number(field('startAt')?.value),scent:!!field('scent')?.checked};
}
document.addEventListener('change',e=>{
 if(!e.target.matches?.('[data-h-field]'))return;
 save.hub.roomHChoice=roomHChoice(e.target.closest('[data-h-panel]'));
 if(['first','second'].includes(e.target.dataset.hField))delete save.hub.roomHChoice.firstPick;
 roomHAction('view');
});
document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-room-h]');
 if(b){
  const choice=roomHChoice(b.closest('[data-h-panel]'));
  const group=b.closest('[data-h-pair]');
  if(group)choice.companion=[...group.querySelectorAll('select[data-h-companion],input[data-h-companion]:checked')].map(e=>e.value);
  roomHAction(b.dataset.roomH,b.dataset.request,choice);
 }
});
function boutiqueRoomHText(raw){
 if(save.hub.channel!=='world'||!EpiPetBoutique.inside(save))return false;
 const pick=String(raw).trim().match(/^(?:i )?(?:choose|pick) (?:the )?(puppy|kitten|kit|pup|chick|hatchling|fry) (\d+-\d+)[.!]?$/i);
 if(pick){
  const name=pick[1].toLowerCase()+' '+pick[2];
  const child=EpiBoutiqueRoomH.families(save).flatMap(f=>f.children).find(c=>c.name.toLowerCase()===name);
  roomHAction('pick',child?.id);return true;
 }
 const match=String(raw).trim().match(/^(?:i )?(view|request|approve|stop|cancel|collect|wait|continue|book|check in|call trixie for) (?:the )?(?:room h|breeding)(?: (?:appointment|visit|session|options))?(?: (room-h-\d+))?[.!]?$/i);
 if(!match)return false;
 const cmd=match[1].toLowerCase(),action=({cancel:'stop',continue:'next','check in':'book','call trixie for':'desk'})[cmd]||cmd;
 const q=EpiBoutiqueRoomH.peek(save),me=EpiRelationships.player(save),rows=Object.values(q?.requests||{}).filter(r=>r.owners.includes(me)&&r.status==='pending'&&r.startAt>save.worldClock.minutes);
 const id=match[2]||q?.active?.id||(rows.length===1?rows[0].id:null);
 if(action==='request'&&!save.hub.roomHChoice)roomHAction('view');
 else roomHAction(action,id,save.hub.roomHChoice);
 return true;
}
