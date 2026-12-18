/* Existing shop room dock; duties require a recorded on-duty coverage state. */
function charityServiceMarkup(){const C=EpiCherishedTouch;if(!C.inside(save))return '';const S=EpiCharityService,v=S.view(save),room=C.state(save).room;if(!['H','C','I1','I2','I3','I4'].includes(room))return '';const button=(a,label,id='')=>'<button class="btn secondary" data-charity-service="'+a+'" data-charity-service-id="'+htmlEscape(id)+'">'+htmlEscape(label)+'</button>';let body='<p>Confirmed available fitting rooms: '+htmlEscape(v.stalls.join(', ')||'None')+'.</p>';if(!v.worker)body+=charityFatigueMarkup();if(EpiCherishedTouch.charityPresent(save)&&!v.worker)for(const item of EpiServedItems.list(save).filter(i=>i.status==='ready'&&['meal','snack'].includes(i.kind)))body+=button('give','Give Charity '+item.name,item.id);for(const gift of EpiCharityVisitors.state(save).gifts.filter(g=>g.recipient===EpiRelationships.player(save)&&!g.reaction))body+=button('grateful','Thank the meal giver',gift.id)+button('rude','Respond rudely to the meal giver',gift.id);if(v.worker){body+='<p>Counter queue: '+htmlEscape(v.queue.map(e=>e.name+' — '+e.kind).join('; ')||'No waiting customers')+'</p>';if(['H','C'].includes(room)&&v.queue.length)for(const [id,label]of Object.entries({acknowledge:'Acknowledge waiting customer',welcome:'Welcome and offer help',day:'Ask about their day',items:'Help examine clothing',stall:'Check fitting-room availability',scan:'Check recorded basket scans',finish:'Thank customer / finish service'}))body+=button('serve',label,id);if(S.quiet(save)&&v.upkeep[room]&&v.upkeep[room].cleaned<v.upkeep[room].revision)body+=button('clean',room==='H'?'Sweep floor and fold shop clothes':'Check, wipe and sweep empty stall',room);}else if(['H','C'].includes(room)){for(const [id,label]of Object.entries({help:'Ask for help',day:'Chat about your day',items:'Ask about clothing',stall:'Ask about fitting rooms',scan:'Ask for a basket scan check',checkout:'Join checkout queue',quiet:'Browse quietly'}))body+=button('request',label,id);if(v.waiting)body+=button('done','Finish conversation / return to browsing');}return '<details class="card" data-ui-key="charity-service"><summary>Customer service</summary>'+body+'</details>';}
function charityServiceAction(action,id){try{const S=EpiCharityService,V=EpiCharityVisitors,r=action==='concern'?EpiCharity.talk(save,'Are you tired?',{publicIdentity:currentBodyName()}):action==='reimburse'||action==='decline'?EpiDailyFatigue.handover(save,id,action):action==='give'?V.give(save,id,{publicIdentity:currentBodyName()}):['grateful','rude'].includes(action)?V.react(save,id,action):action==='request'?S.request(save,id):action==='serve'?S.serve(save,id):action==='clean'?S.clean(save,id):S.done(save);feedEntry('Shop service',r.text,undefined,{origin:'mechanics',playerAction:true});for(const e of S.tick(save))feedEntry('Shop service',e.text,undefined,{origin:'mechanics'});}catch(e){feedEntry('Shop service',e.message,undefined,{origin:'mechanics'});}store();render();}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-charity-service]');if(b&&!b.disabled)charityServiceAction(b.dataset.charityService,b.dataset.charityServiceId);});
window.addEventListener('pagehide',()=>{if(typeof save!=='undefined'&&save){EpiCharityService.disconnect(save);store();}});

function charityFatigueMarkup(){
 const F=EpiDailyFatigue,help=F.request(save);
 if(!EpiCherishedTouch.charityPresent(save)||EpiCharityHousehold.duty(save)!==EpiCharityHousehold.NPC)return '';
 if(!help){
  return '<button class="btn secondary" data-charity-service="concern">Ask whether Charity needs a break</button>';
 }
 if(help.resolvedAt!=null)return '';
 const choices=F.choices(save);
 let text='<p>Charity asked for one Second Wind drink or Trail Spark bar from Daily Needs.</p>';
 for(const p of choices){
  const button=(mode,label,disabled=false)=>'<button class="btn secondary" data-charity-service="'+mode+'" data-charity-service-id="'+htmlEscape(p.id)+'"'+(disabled?' disabled':'')+'>'+label+'</button>';
  text+=compactRow('charity-fatigue:'+p.id,p.name+' · '+p.price+' gold',
   (p.canPay?'':'<p>Charity is short on gold. You can bring this back later.</p>')+
   button('reimburse','Give one · Accept '+p.price+' gold (+3)',!p.canPay)+button('decline','Give one · Decline repayment (+6)'));
 }
 return text;
}
