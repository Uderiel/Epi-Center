/* Service stock joins the Boutique's existing next-day freight batch. */
(function(root,factory){
 const api=factory((path,key)=>typeof module==='object'&&module.exports?require(path):root[key]);
 if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiBoutiqueSupplies=api;
})(globalThis,function(get){
'use strict';
const SHOP='Pet Boutique', OWNER='business:pet-boutique', DAY=1440;
const freight=()=>get('./business-freight','EpiBusinessFreight');
const work=()=>get('./trixie-work','EpiTrixieWork');
const values=x=>Object.values(x||{});
const orders=s=>s.world?.petBoutique?.retail?.careOrders;
const owns=(x,room)=>x?.owner===OWNER&&x.location===SHOP+':'+room;

// Only inspect initialized stock. Neither an order nor a menu read issues supplies.
function inventory(s){
 const w=s.world||{},rows=new Map();
 function counter(id,name,target,holder,key='remaining'){
  if(Number.isSafeInteger(holder?.[key])&&holder[key]>=0)
   rows.set(id,{id,name,target,count:holder[key],holder,key});
 }
 const a=w.boutiqueHabitats;
 if(a?.owner===OWNER){
  for(const [key,name,target] of [['cleaner','Habitat cleaner',100],['bedding','Bedding',100],['waterConditioner','Water conditioner',1000]])
   counter('A:'+key,name,target,a.stock,key);
  for(const key of Object.keys(a.stock||{}))if(key.startsWith('food:'))
   counter('A:'+key,'Food · '+key.slice(5).replaceAll('-',' '),100,a.stock,key);
 }
 function products(room,items,defs){
  for(const d of values(defs)){
   if(d.kind!=='product')continue;
   const x=items[d.id];
   if(owns(x,room)&&(room!=='F'||x.holder===OWNER))counter(room+':'+d.key,d.name,d.capacity,x);
  }
 }
 if(w.petGrooming?.items)products('F',w.petGrooming.items,get('./pet-grooming','EpiPetGrooming').definitions);
 const g=w.boutiqueClinicRoom,t=w.trixieWork;
 if(t?.items)products('G',t.items,work().definitions);
 if(t&&g?.clinicalStockInitialized){
  for(const [key,name,target] of [['alcoholWipes','Alcohol wipes',60],['sedativeGas','Sedation gas',20]])
   if(owns(g.stock[key],'G'))counter('G:'+key,name,target,g.stock[key]);
  // Count both unopened cabinet stock and units issued to Trixie, exactly once.
  const issued=x=>values(x).filter(v=>v.owner===OWNER&&v.room==='G');
  const needles=[...values(g.needles).filter(v=>owns(v,'G')&&v.wrapped),...issued(t.units)];
  const count=needles.filter(v=>v.status==='sterile'&&v.wrapperOpenedAt==null).length;
  rows.set('G:needles',{id:'G:needles',name:'Wrapped needles',target:30,count,kind:'units'});
  const meds=[...issued(g.vials),...issued(t.medicines)];
  for(const [key,p] of Object.entries(get('./clinical-effects','EpiClinicalEffects').specs)){
   const id='G:'+p.vial,name=work().administration[key].name;
   const count=meds.reduce((n,v)=>n+((v.stockKey||v.id)===p.vial&&v.sealed!==false?v.remaining:0),0);
   rows.set(id,{id,name,count,target:1,kind:'medicines',stockKey:p.vial});
  }
  const bins=issued(t.sharps);
  if(g.sharps?.owner===OWNER)bins.push(g.sharps);
  const space=bins.reduce((n,b)=>n+(b.sealed?0:Math.max(0,b.capacity-b.contents.length)),0);
  rows.set('G:sharps',{id:'G:sharps',name:'Sharps container',count:space,target:100,kind:'containers'});
 }
 const h=w.boutiqueRoomH;
 if(h?.owner===OWNER){
  counter('H:scent','Room H scent',30,h.stock,'scent');
  counter('H:cleaning','Room H cleaner',40,h.stock,'cleaning');
 }
 return rows;
}
function pending(s){
 const result=[];
 for(const o of values(orders(s))){
  if(o.receipt)continue;
  const f=s.world.businessFreight?.orders?.[JSON.stringify([SHOP,o.id])];
  if(f&&f.status!=='cancelled'&&f.status!=='received')result.push({order:o,freight:f,batch:s.world.businessFreight.batches[f.batch]});
 }
 return result;
}
function orderLowStock(s,x,at){
 const rows=inventory(s),open=pending(s),today=Math.floor(at/DAY);
 const current=open.find(v=>v.batch.orderDay===today);
 const covered=new Set(open.filter(v=>v!==current).flatMap(v=>v.freight.lines.map(l=>l.id)));
 const lines=(current?.freight.lines||[]).map(l=>({...l}));
 let changed=false;
 for(const r of rows.values()){
  if(r.count*4>r.target||covered.has(r.id))continue;
  const quantity=r.kind==='containers'?1:r.target-r.count;
  const line=lines.find(l=>l.id===r.id);
  if(line&&line.quantity>=quantity)continue;
  if(line)line.quantity=quantity;
  else lines.push({id:r.id,quantity,packageClass:r.kind==='containers'?'standard':'small'});
  changed=true;
 }
 if(!changed)return null;
 const F=freight();
 if(current){
  F.amend(s,SHOP,current.order.id,lines,at);
  return current.order;
 }
 const order={id:'boutique-care-'+(++x.sequence),orderedBy:'sal',orderedAt:at};
 x.careOrders||={};x.careOrders[order.id]=order;
 try{F.submit(s,{business:SHOP,id:order.id,address:SHOP,at,lines});}
 catch(err){if(!F.order(s,SHOP,order.id))delete x.careOrders[order.id];throw err;}
 return order;
}
function receiptPatches(s,shipment,receipt){
 const record=orders(s)?.[shipment.id],rows=inventory(s),patches=[],actual=[];
 const delivery={eventId:shipment.id,resolved:true,units:[],medicines:[],containers:[]};
 if(!record||record.receipt)throw Error('No open care order for this shipment.');
 for(const line of shipment.lines){
  const r=rows.get(line.id);
  if(!r)throw Error('Missing Boutique stock for '+line.id);
  const quantity=Math.min(line.quantity,Math.max(0,r.target-r.count));
  if(!quantity)continue;
  actual.push({id:r.id,quantity});
  if(!r.kind){
   patches.push({target:r.holder,key:r.key,value:r.count+quantity,label:'Restock '+r.id});
   continue;
  }
  // New physical IDs preserve previous case, disposal and container records.
  for(let i=0;i<quantity;i++){
   const item={id:shipment.id+'-'+r.id+'-'+i,room:'G'};
   if(r.kind==='medicines')Object.assign(item,{name:r.name,stockKey:r.stockKey,sealed:true,remaining:1});
   if(r.kind==='containers')item.capacity=r.target;
   if(r.kind==='units')item.wrapped=true;
   delivery[r.kind].push(item);
  }
 }
 if(delivery.units.length||delivery.medicines.length||delivery.containers.length)
  patches.push(...work().deliveryPatches(s,delivery,receipt.at));
 patches.push({target:record,key:'receipt',value:{id:receipt.id,at:receipt.at,items:actual},label:'Sal receives care supplies'});
 return patches;
}
function summary(s){
 const open=pending(s);if(!open.length)return [];
 const rows=inventory(s);
 return open.map(({batch,freight})=>({status:batch.status,dueAt:batch.dueAt,
  items:freight.lines.map(l=>({name:rows.get(l.id)?.name||l.id,quantity:l.quantity}))}));
}
function canStore(s,shipments){
 const care=shipments.filter(o=>orders(s)?.[o.id]);
 if(!care.length)return true;
 const rows=inventory(s);
 return care.every(o=>o.lines.every(l=>rows.has(l.id)));
}
function answer(s,message){
 if(!/\b(?:care|habitat|grooming|clinic|treatment|breeding|room [afgh])\s+(?:supplies|consumables|supply orders?)\b/i.test(message||''))return '';
 const open=summary(s);
 const rule='I reorder care supplies at a quarter of our starting stock. They come on the next-day delivery and we count them when I receive them. The linens have their own weekly pickup.';
 if(!open.length)return rule+' No care orders are outstanding.';
 return rule+' '+open.slice(0,4).map(o=>{
  const status=o.status==='awaiting-funds'?'awaiting transport funds':o.status==='awaiting-receiver'?'waiting for me to receive it':'on order';
  const names=o.items.slice(0,4).map(i=>i.name+' × '+i.quantity).join(', ');
  return names+(o.items.length>4?' and '+(o.items.length-4)+' more lines':'')+' — '+status+'.';
 }).join(' ');
}
return Object.freeze({orderLowStock,receiptPatches,summary,canStore,answer});
});
