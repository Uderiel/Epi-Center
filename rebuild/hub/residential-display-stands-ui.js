/* Shared Items/home compact rows; all actions use the same owned physical controller. */
function residentialDisplayStandsMarkup(roomOnly=false){
 const A=EpiResidentialDisplayStands,here=A.here(save),rows=roomOnly?here:A.list(save).filter(r=>r.stand.location==='inventory').concat(here);
 if(!rows.length)return '';
 const esc=htmlEscape,button=(r,a,label,disabled=false)=>'<button class="btn secondary" data-residential-stand="'+a+'" data-stand="'+esc(r.id)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';
 return compactRow('residential-display-stands:'+String(roomOnly),'Residential display stands',rows.map(r=>{const q=r.stand,expanded=q.phase==='expanded',form=q.formId&&EpiFormStorage.list(save).find(f=>f.id===q.formId),h=A.home(save);let body='<p>'+esc(q.location==='inventory'?'Coin-sized disc · safely compressed in inventory':(q.spot+' · '+q.phase))+'</p>';
 if(q.location==='inventory')body+='<p>Place the disc at home, tap twice, then step back. It cannot expand in your inventory or while you remain too close.</p><label>Position in this room<input id="stand-spot-'+esc(r.id)+'" placeholder="e.g. beside the living-room window" maxlength="120"></label>'+button(r,'activate','Activate',!h)+(!h?'<p>Enter your accessible personal residence to deploy it.</p>':'');
 else if(!expanded)body+=button(r,'activate','Activate')+button(r,'compress','Recompress and pick up');
 else if(form)body+='<p>'+esc(form.name)+' is displayed with a complete, lifelike shape, rather than hollow. The blue suspension field automatically fits this form’s size. Only one form is displayed. It is the same stored form.</p>'+button(r,'retrieve','Remove displayed form')+'<p>Remove the form before recompressing this stand.</p>'+button(r,'compress','Recompress and pick up',true);
 else body+='<p>Expanded · default size: three feet in diameter and nine feet tall: one-foot base and crown, seven feet inside the blue suspension field.</p><label>Owned form<select id="stand-form-'+esc(r.id)+'">'+A.eligible(save).map(f=>'<option value="'+esc(f.id)+'">'+esc(f.name)+'</option>').join('')+'</select></label>'+button(r,'store','Display selected form',!A.eligible(save).length)+button(r,'compress','Recompress and pick up');
 return compactRow('residential-stand:'+r.id,r.name,body);}).join(''));
}
function residentialStandAction(action,id,option=''){
 try{const A=EpiResidentialDisplayStands;let result;
 if(action==='activate')result=A.activate(save,id,option||document.getElementById('stand-spot-'+id)?.value||'at your chosen position in the room');
 else if(action==='place')result=A.place(save,id,option);
 else if(action==='tap'||action==='doubletap'){result=A.tap(save,id);if(action==='doubletap')result=A.tap(save,id);}
 else if(action==='stepback')result=A.stepBack(save,id);
 else if(action==='compress')result=A.compress(save,id);
 else if(action==='store')result=A.storeForm(save,id,option||document.getElementById('stand-form-'+id)?.value);
 else if(action==='retrieve')result=A.retrieveForm(save,id);
 else return false;
 if(result?.text)feedEntry('Game result',result.text,undefined,{origin:'mechanics'});
 }catch(e){feedEntry('Game result',e.message,undefined,{origin:'mechanics'});}store();render();return true;
}
function residentialStandText(raw){
 const p=EpiRoleplayInput.parse(String(raw||'')),t=String(p.expressed||'').trim().replace(/[.!]+$/,'');
 if(p.privateNarration||p.onlyNarration||!t||/\?|["“”]|\b(?:not|never|don't|won't|want to|wish|imagine|suppose|would|could|might)\b/i.test(t))return false;
 let action,target='',option='',requestedForm='',m;
 if(m=t.match(/^(?:I )?(activate|deploy|expand|place|tap|double[- ]tap|recompress|compress|pack up)\s+(?:the |my |a )?(?:residential )?(?:form )?display (?:stand|disc)(?:\s+([^]*?))?$/i)){
  action=({deploy:'activate',expand:'activate','double-tap':'doubletap','double tap':'doubletap',recompress:'compress','pack up':'compress'})[m[1].toLowerCase()]||m[1].toLowerCase();target=m[2]||'';
  const at=target.match(/^(.*?)\s*\b(at|beside|near|in the centre of)\s+(.+)$/i);if(at){target=at[1].trim();option=at[2]+' '+at[3];}
  if(action==='tap'&&/\btwice$/i.test(target)){target=target.replace(/\s*twice$/i,'');action='doubletap';}
 }else if(m=t.match(/^(?:I )?step back(?:\s+(?:from|away from)\s+(?:the |my )?display (?:stand|disc)(?:\s+(.+))?)?$/i)){action='stepback';target=m[1]||'';}
 else if(m=t.match(/^(?:I )?(?:store|display|put)\s+(.+?)\s+(?:in|on|inside)\s+(?:the |my )?display stand(?:\s+(.+))?$/i)){action='store';target=m[2]||'';const name=m[1].replace(/^(?:the |my )/i,'').toLowerCase(),forms=EpiResidentialDisplayStands.eligible(save).filter(f=>[f.id,f.name].some(x=>String(x).toLowerCase()===name));if(forms.length!==1){feedEntry('Action clarification','Choose one of your carried, unworn forms from the stand controls.',undefined,{origin:'mechanics'});return true;}option=forms[0].id;}
 else if(m=t.match(/^(?:I )?(?:remove|retrieve|take)\s+(?:the |my )?(displayed form|form|.+?)\s+from\s+(?:the |my )?display stand(?:\s+(.+))?$/i)){action='retrieve';requestedForm=m[1];target=m[2]||'';}
 else return false;
 const A=EpiResidentialDisplayStands,rows=action==='place'?A.list(save).filter(r=>r.stand.location==='inventory'):action==='activate'?A.list(save).filter(r=>r.stand.location==='inventory'||A.here(save).some(x=>x.id===r.id)):A.here(save),wanted=target.trim().toLowerCase(),matches=wanted?rows.filter(r=>[r.id,r.name].some(x=>String(x).toLowerCase()===wanted)):rows;
 if(matches.length!==1){feedEntry('Action clarification',matches.length?'More than one display stand matches. Select the intended stand in Items.':'No matching owned display stand is available here.',undefined,{origin:'mechanics'});store();render();return true;}
 if(action==='retrieve'&&!/^(?:displayed form|form)$/i.test(requestedForm)){const row=EpiFormStorage.list(save).find(f=>f.id===matches[0].stand.formId);if(!row||![row.id,row.name].some(n=>String(n).toLowerCase()===requestedForm.toLowerCase())){feedEntry('Action clarification','That named form is not displayed in this stand.',undefined,{origin:'mechanics'});return true;}}
 return residentialStandAction(action,matches[0].id,option);
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-residential-stand]');if(b&&!b.disabled)residentialStandAction(b.dataset.residentialStand,b.dataset.stand);});
