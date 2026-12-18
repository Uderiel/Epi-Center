/* Only the owning player's Items drawer exposes controllers and device settings. */
function dailyControl(action,id,text,extra=''){
 return '<button class="btn secondary" type="button" data-dn-control="'+action+'" data-dn-id="'+htmlEscape(id)+'" '+extra+'>'+htmlEscape(text)+'</button>';
}
function dailyEquipmentMarkup(p,items){
 const B=EpiDailyEquipment;
 if(p.category==='Domestic androids'){
  return '<p>Pair one unit with its included stand in Applewood, Unit 3C. The paired controller stays in Items.</p>'+dailyControl('install',p.id,'Set up at home');
 }
 if(p.category==='Lubricants')return '<p>Choose this under a compatible device in Items. Each use takes one serving.</p>';
 const model=B.devices[p.id];
 if(!model)return '';
 const options=items.filter(x=>x.category==='Lubricants').map(x=>{
  const ok=B.compatible(p.id,x.id);
  return '<option value="'+x.id+'"'+(ok?'':' disabled')+'>'+htmlEscape(x.name)+' · '+(ok?x.remaining+' left':'incompatible')+'</option>';
 }).join('');
 return Array.from({length:p.quantity},(_,i)=>{
  const unit=B.settings(save,p.id)[i]||{uses:0};
  const btn=(a,t)=>dailyControl(a,p.id,t,'data-unit="'+i+'"');
  const status=(p.quantity>1?'Unit '+(i+1)+' · ':'')+(model.rechargeable?(6-unit.uses)+' of 6 uses left':model.washable?(unit.uses?'Wash needed':'Clean liner'):'Ready');
  let controls='';
  if(model.washable&&unit.uses)controls=btn('wash','Wash liner · 1 min');
  else{
   if(!model.rechargeable||unit.uses<6)controls=
    '<label>Setting<select data-dn-setting>'+model.levels.map((name,j)=>'<option value="'+j+'"'+(unit.level===j?' selected':'')+'>'+name+' · +'+(j+1)*5+' base arousal</option>').join('')+'</select></label>'+
    (options?'<label>Lubricant · optional (+2)<select data-dn-liquid><option value="">None</option>'+options+'</select></label>':'')+btn('use','Use · 1 min');
   if(model.rechargeable&&unit.uses)controls+=btn('charge','Recharge · 10 min');
  }
  return '<div class="dn-controls"><strong>'+status+'</strong>'+controls+'</div>';
 }).join('');
}
function dailyStandMarkup(){
 const units=EpiDailyEquipment.list(save);
 if(!units.length)return '';
 const room=EpiResidentialDisplayStands.home(save);
 return units.filter(u=>u.stand.key===room?.key).map(u=>compactRow('stand:'+u.id,u.name+' · Charging stand',
  '<p>'+htmlEscape(u.job?'Away · '+EpiDailyEquipment.jobs[u.job.key]:'Docked · amber status light steady')+'</p><p>Use the controller in Items to assign a job or pack the unit.</p>')).join('');
}
function dailyControllersMarkup(){
 const B=EpiDailyEquipment;
 return B.list(save).map(u=>{
  const active=u.job,remaining=active?Math.max(0,active.due-save.worldClock.minutes):0;
  const status=active?B.jobs[active.key]+' · '+remaining+' min left':'Docked'+(u.last?' · '+u.last.text:'');
  const actions=active?'':Object.entries(B.jobs).map(([key,label])=>dailyControl('job',u.id,label,'data-job="'+key+'"')).join('');
  return compactRow('homehand:'+u.id,u.name+' · '+(active?'Working':'Controller'),
   '<div class="dn-controls"><strong>'+htmlEscape(u.stand.name)+'</strong><span>'+htmlEscape(status)+'</span>'+actions+(active?'':dailyControl('pack',u.id,'Pack up at stand'))+'</div>');
 }).join('');
}
document.addEventListener('click',event=>{
 const el=event.target.closest?.('[data-dn-control]');
 if(!el?.isConnected||el.disabled||screen!=='inventory'||aiHasPending())return;
 const B=EpiDailyEquipment,{dnControl:action,dnId:id,unit,job}=el.dataset;
 const row=el.closest('[data-ui-key]'),controls=el.closest('.dn-controls');
 let key=row.dataset.uiKey,result;
 const show=(parent,message)=>{
  const note=parent.querySelector('[data-dn-feedback]')||document.createElement('p');
  note.dataset.dnFeedback='';note.setAttribute('role','status');note.textContent=message;
  parent.querySelector('summary').after(note);
 };
 try{
  if(action==='install'){
   result=B.install(save,id);key='homehand:'+result.id;
  }else if(action==='pack'){
   result=B.pack(save,id);key='item:'+result.sku;
  }else if(action==='job')result=B.command(save,id,job);
  else result=B.accessory(save,id,Number(unit),action,Number(controls.querySelector('[data-dn-setting]')?.value||0),controls.querySelector('[data-dn-liquid]')?.value||'');
 }catch(err){show(row,err.message);return;}
 if(result.minutes)advanceGameTime(result.minutes,'Daily Needs equipment');
 if(!store())return;
 render();
 const group=document.querySelector('[data-ui-key="group:items"]');
 const updated=group?.querySelector('[data-ui-key="'+CSS.escape(key)+'"]');
 if(updated){
  group.open=true;updated.open=true;show(updated,result.text);
  updated.scrollIntoView({block:'nearest'});
 }
});
