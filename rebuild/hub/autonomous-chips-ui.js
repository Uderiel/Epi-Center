/* Uses existing Items groups, compact rows and contextual companion controls. */
let autonomousChipSelection=null;
function autonomousChipsMarkup(){
 const A=EpiAutonomousChips,loose=A.chips(save),installed=EpiFormStorage.list(save).filter(r=>r.record.autonomousRoutinesChip);
 if(!loose.length&&!installed.length)return '';
 const button=(act,id,label,form='')=>'<button class="btn secondary" data-autonomy="'+act+'" data-chip="'+htmlEscape(id)+'" data-form="'+htmlEscape(form)+'">'+htmlEscape(label)+'</button>';
 return compactRow('items:autonomous-chips','Autonomous-routines chips · '+A.quota(save)+' / 3 purchased',
 '<p>Installed and unused chips share your three-chip limit. Remove a form’s chip before wearing it.</p>'+loose.map(c=>compactRow('autonomy:'+c.id,c.name,button('select',c.id,'Equip')+(autonomousChipSelection===c.id?'<label>Form<select id="autonomousChipTarget">'+A.targets(save).map(f=>'<option value="'+htmlEscape(f.id)+'" '+(!f.available?'disabled':'')+'>'+htmlEscape(f.name)+(f.attachmentLabel?' · attach to '+htmlEscape(f.attachmentLabel):'')+(f.available?'':' · unavailable')+'</option>').join('')+'</select></label>'+button('install',c.id,'Apply chip')+button('cancel',c.id,'Cancel'):''))).join('')+
 installed.map(r=>compactRow('autonomy-installed:'+r.id,r.name+' · Chip installed','<p>'+htmlEscape(({independent:'Acting independently',following:'Following you',waiting:'Waiting where instructed',deflated:'Deflated in your inventory'})[r.record.autonomy?.mode]||'Installed')+'</p>'+button('remove',r.record.autonomousRoutinesChip.instanceId,'Remove chip',r.id))).join(''));
}
function autonomousCompanionMarkup(){const f=EpiAutonomousChips.kibbles(save);if(!f||f.autonomy.mode==='deflated')return '';return compactRow('companion:kibbles',f.name+' · Companion','<p>'+htmlEscape(f.autonomy.mode)+'</p>'+['follow','wait','automatic','attack','defend'].map(action=>'<button class="btn secondary" data-autonomy="command" data-command="'+action+'">'+({follow:'Follow me',wait:'Wait here',automatic:'Fight independently',attack:'Attack',defend:'Defend'}[action])+'</button>').join(''));}
function autonomousChipAction(action,id='',formId='',command=''){
 try{const A=EpiAutonomousChips;let result;
 if(action==='select'){if(!A.chips(save).some(c=>c.id===id))throw Error('Select a chip in your inventory.');autonomousChipSelection=id;}
 else if(action==='cancel')autonomousChipSelection=null;
 else if(action==='install'){result=A.install(save,id,formId||document.getElementById('autonomousChipTarget')?.value);autonomousChipSelection=null;}
 else if(action==='remove')result=A.remove(save,formId);
 else if(action==='command')result=A.command(save,command);
 else return false;
 if(result?.text)feedEntry('Game result',result.text,undefined,{origin:'mechanics'});
 }catch(e){feedEntry('Game result',e.message,undefined,{origin:'mechanics'});}store();render();return true;
}
function autonomousChipText(raw){const p=EpiRoleplayInput.parse(String(raw||''));if(!p.expressed||p.privateNarration)return false;const t=p.expressed.trim();if(/\?|\b(?:not|never|don't|imagine|suppose|would)\b/i.test(t))return false;
 const order=t.match(/^(?:I\s+)?(?:tell|ask|command)\s+Kibbles\s+to\s+(follow(?: me)?|wait(?: here)?|attack|defend|act independently)[.!]?$/i);
 if(order)return autonomousChipAction('command','','',/^follow/i.test(order[1])?'follow':/^wait/i.test(order[1])?'wait':/^act/i.test(order[1])?'automatic':order[1].toLowerCase());
 const m=t.match(/^(?:I\s+)?(equip|install|apply|remove)\s+(?:an? |the |my )?(?:autonomous(?:[- ]routines?)? chip|autonomy chip)(?:\s+(?:on|to|from|inside)\s+(.+?))?[.!]?$/i);if(!m)return false;
 const target=String(m[2]||'').replace(/^(?:the|my)\s+/i,'').toLowerCase(),forms=EpiFormStorage.list(save).filter(f=>[f.id,f.name].some(v=>String(v).toLowerCase()===target)||f.id==='erin'&&/^(?:erin(?:['’]s)?(?: cursed)? heels|cursed heels|red heels)$/.test(target));
 if(m[1].toLowerCase()==='remove'){if(forms.length!==1)return false;return autonomousChipAction('remove','',forms[0].id);}
 const chips=EpiAutonomousChips.chips(save);if(!chips.length){feedEntry('Game result','No unused autonomous-routines chip is in your inventory.',undefined,{origin:'mechanics'});return true;}
 if(!target)return autonomousChipAction('select',chips[0].id);
 if(forms.length!==1)return false;return autonomousChipAction('install',chips[0].id,forms[0].id);
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-autonomy]');if(b&&!b.disabled)autonomousChipAction(b.dataset.autonomy,b.dataset.chip,b.dataset.form,b.dataset.command);});
