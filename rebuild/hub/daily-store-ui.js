/* Private, player-side shopping panel. Only the controller touches gold and stock. */
(function(){
 const skuIcons={
  drink:'<path d="M7 5h10l1 3v11l-1 2H7l-1-2V8zM7 2h10M6 9h12M6 17h12"/><path d="m13 10-3 4h4l-2 2"/>',
  bar:'<path d="M2 8h20v9H2zM5 8v9M19 8v9m-10-6h6m-6 3h3"/>',
  chew:'<path d="M7 3h10v4H7zM8 7l-3 3v10l1 1h12l1-1V10l-3-3M5 12h14M5 18h14"/>',
  bot:'<rect x="4" y="5" width="16" height="12" rx="4"/><path d="M2 9v4m20-4v4M9 10v1m6-1v1M12 5V2m-4 19v-4m8 4v-4m-7-3h6"/>',
  care:'<path d="M12 21 3 12C-2 5 8 0 12 7c4-7 14-2 9 5z"/>',
  counter:'<path d="M4 12 12 4a5.65 5.65 0 0 1 8 8l-8 8a5.65 5.65 0 1 1-8-8ZM8 8l8 8"/>',
  basket:'<path d="M2 9h20l-3 11H5zm5 0 4-6m6 6-4-6m-4 10v3m6-3v3"/>'
 };
 function icon(key){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+skuIcons[key]+'</svg>';}
 const aisles=EpiDailyNeeds.aisles;
 const groups=aisles.map(a=>a.category),headings=aisles.map(a=>a.label);
 function symbol(p){
  if(p.id.startsWith('energy-drink'))return 'drink';
  if(p.id.startsWith('bladder-chew')||p.id.startsWith('lubricant'))return 'chew';
  return ['bar','care','chew','bot','counter'][groups.indexOf(p.category)];
 }
 const btn=(action,text,id='',disabled=false,css='')=>'<button type="button" class="'+css+'" data-shop="'+action+'" data-sku="'+htmlEscape(String(id))+'"'+(disabled?' disabled':'')+'>'+text+'</button>';
 const money=n=>Number(n).toLocaleString('en-US')+' gold';
 let panel,section=0,basket=false,receipt=null;
 function lines(items){
  return items.map(l=>'<div class="dn-line"><span>'+l.n+' × '+htmlEscape(l.name)+'</span><strong>'+money(l.amount)+'</strong></div>').join('');
 }
 function refresh(message='',reset=false){
  const shop=EpiDailyRetail,q=EpiDailyNeeds.state(save),bill=shop.quote(save),ready=shop.staffed(save);
  const top=reset?0:panel.querySelector('.dn-scroll')?.scrollTop||0;
  const inRoom=shop.onFloor(save);
  if(!inRoom&&!receipt){panel.close();return;}
  const title='<header><div><small>CENTRAL HUB &nbsp; / &nbsp; REGISTER B</small><h2 id="dn-title">Daily Needs</h2></div><div class="dn-funds">'+money(save.gold)+'</div>'+btn('close','Close')+'</header>';
  const alert=message?'<div class="dn-note" role="status">'+htmlEscape(message)+'</div>':'';
  const unavailable=!ready?(EpiDailyNeeds.atCounter(save)?'<p>Alia is serving another customer.</p>':btn('ring','Ring for Alia')):'';
  let body='',footer='',nav='';
  if(receipt){
   body='<h3>Paid · Register B</h3>'+lines(receipt.items)+'<div class="dn-total">Total paid <b>'+money(receipt.total)+'</b></div><p>'+(EpiDailyNeeds.cautious(save)?'Alia leaves the bag within reach, steps back and smiles. '+EpiDailyNeeds.wipeLine:'Alia hands you the bag.')+' Your purchases are in Items.</p><small>Receipt '+htmlEscape(receipt.id)+'</small>';
   footer=btn('close','Done','','','dn-primary');
  }else if(basket){
   body='<h3>Your basket</h3>'+(ready&&EpiDailyNeeds.cautious(save)?'<p>'+htmlEscape(EpiDailyNeeds.trayLine)+'</p>':'')+bill.lines.map(l=>'<article><div><strong>'+htmlEscape(l.name)+'</strong><small>'+money(l.unit)+' each · '+money(l.amount)+'</small></div>'+stepper(l.id,l.n,q.stock[l.id])+'</article>').join('');
   if(!bill.count)body+='<p>Your basket is empty.</p>';
   if(bill.count&&bill.total>save.gold)body+='<p>You need '+money(bill.total-save.gold)+' more.</p>';
   body+=unavailable;
   if(bill.count)body+='<div class="dn-total">Total <b>'+money(bill.total)+'</b></div>'+btn('clear','Empty basket');
   footer=btn('browse','Back')+btn('pay','Pay '+money(bill.total),bill.token,!ready||!bill.count||bill.total>save.gold,'dn-primary');
  }else{
   nav='<nav aria-label="Aisles">'+headings.map((t,i)=>btn('section',t,i,false,section===i?'dn-current':'')).join('')+'</nav>';
   if(aisles[section].room==='B'&&!ready)body='<h3>Register B</h3><p>Alia keeps these items behind the counter.</p>'+unavailable;
   else{
    body='<p>'+htmlEscape(aisles[section].description)+'</p>';
    for(const p of Object.values(EpiDailyNeeds.catalogue)){
     if(p.category!==groups[section])continue;
     const n=q.stock[p.id]||0,chosen=bill.lines.find(l=>l.id===p.id)?.n||0;
     body+='<article><i>'+icon(symbol(p))+'</i><div class="dn-name"><strong>'+htmlEscape(p.name)+'</strong><small>'+htmlEscape(shop.restriction(save,p.id)||shop.description(p))+'</small><span>'+money(shop.price(p))+' · '+(n?n+' available':'Sold out')+'</span></div>'+stepper(p.id,chosen,n)+'</article>';
    }
   }
   footer='<span>'+bill.count+' in basket</span>'+btn('basket',icon('basket')+'Review · '+money(bill.total),'',!bill.count,'dn-primary');
  }
  panel.innerHTML='<div class="dn-shell">'+title+nav+alert+'<div class="dn-scroll">'+body+'</div><footer>'+footer+'</footer></div>';
  panel.querySelector('.dn-scroll').scrollTop=top;
 }
 function stepper(id,n,stock){
  const name=htmlEscape(EpiDailyNeeds.catalogue[id].name);
  const button=(action,t,disabled)=>btn(action,t,id,disabled).replace('type="button"','type="button" aria-label="'+(action==='add'?'Add ':'Remove ')+name+'"');
  return '<div class="dn-step">'+(n?button('less','−',false)+'<b>'+n+'</b>':'')+button('add',n?'+':'Add',n>=stock)+'</div>';
 }
 function open(){
  if(!EpiDailyRetail.onFloor(save))return;
  if(panel?.open)return;
  panel=document.createElement('dialog');panel.className='dn-shop';panel.setAttribute('aria-labelledby','dn-title');
  document.body.append(panel);receipt=null;section=0;basket=false;
  panel.addEventListener('close',()=>{panel.remove();panel=null;render();},{once:true});
  refresh();panel.showModal();
 }
 document.addEventListener('click',event=>{
  const el=event.target.closest?.('[data-shop]:not([data-shop-id])');if(!el||el.disabled)return;
  const action=el.dataset.shop,id=el.dataset.sku;
  if(action==='open'){open();return;}
  if(!el.isConnected||!panel?.open||!panel.contains(el))return;
  if(action==='close'){panel.close();return;}
  if(aiHasPending())return;
  let reset=false;
  try{
   switch(action){
    case 'section':section=Number(id);reset=true;break;
    case 'basket':case 'browse':basket=action==='basket';reset=true;break;
    case 'less':case 'add':EpiDailyRetail.edit(save,id,action==='add'?1:-1);break;
    case 'clear':EpiDailyRetail.clear(save);break;
    case 'ring':case 'pay':{
     const result=action==='ring'?EpiDailyNeeds.ring(save):EpiDailyRetail.checkout(save,id);
     receipt=result.receipt;reset=true;
     if(result.minutes)advanceGameTime(result.minutes,'Daily Needs');
     feedEntry('World',result.text);break;
    }
    default:return;
   }
   if(!store()){panel.close();return;}
   refresh('',reset);
  }catch(err){refresh(err.message);}
 });
})();
function dailyOwnedMarkup(consumables){
 const R=EpiDailyRetail;
 const items=R.carried(save);
 const rows=items.filter(p=>(p.usable||p.category==='Lubricants')===consumables).map(p=>{
  const quantity=p.servings>1?' · '+p.remaining+' uses left':'';
  const blocked=R.restriction(save,p.id);
  const action=!p.usable?dailyEquipmentMarkup(p,items):!save.encounter?.active?'<button class="btn" data-daily-use="'+p.id+'"'+(blocked?' disabled':'')+'>Use</button>':'';
  return compactRow('item:'+p.id,p.name+' ×'+p.quantity+quantity,'<p>'+htmlEscape(blocked||R.description(p))+'</p>'+action);
 }).join('');
 return rows+(!consumables?dailyControllersMarkup():'')+(!consumables?EpiDigitalDisposal.carried(save).map(i=>compactRow('item:'+i.id,i.name+' ×'+i.quantity,
  '<p>Dissolves within five game minutes after you drop it.</p><button class="btn secondary" data-serving-action="dispose" data-serving="'+htmlEscape(i.id)+'">Dispose</button>')).join(''):'');
}
document.addEventListener('click',event=>{
 const button=event.target.closest?.('[data-daily-use]');
 if(!button||!button.isConnected||aiHasPending())return;
 try{
  const result=EpiDailyRetail.use(save,button.dataset.dailyUse);
  advanceGameTime(result.minutes,'Daily Needs supplies');feedEntry('World',result.text);store();
 }catch(err){feedEntry('World',err.message);}
 screen='play';render();
});
