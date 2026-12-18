/* Combat Inventory. The same validation supplies the menu and resolves the
   click against the current player inventory and encounter, never a UI copy. */
(function(root,factory){
 const node=typeof module==='object'&&module.exports;
 const api=factory((path,key)=>node?require(path):root[key]);
 if(node)module.exports=api;else root.EpiCombatRestoratives=api;
})(globalThis,function(get){
'use strict';
const prefix='Use · ';
function effect(id){
 // Working item strengths from the Daily Needs proposal.
 if(id==='tablet-settle')return {arousal:20};
 if(id.startsWith('energy-drink'))return {fatigue:35};
 if(id.startsWith('energy-bar'))return {fatigue:20,hunger:10};
 if(id.startsWith('protein-bar'))return {hunger:25};
 if(id.startsWith('jerky'))return {hunger:40};
 if(id.startsWith('bladder-chew-'))return {bladder:30};
 return null;
}
function restriction(s,id){
 return effect(id)?.arousal&&get('./arousal-effects','EpiArousalEffects').blocksRestorative(s)
  ?'This item cannot lower your arousal.':'';
}
function choices(s){
 const result=[];
 for(const [id,n] of Object.entries(s.inventory||{})){
  if(!Number.isSafeInteger(n)||n<1)continue;
  const amounts=effect(id);if(!amounts)continue;
  const item=get('./daily-needs','EpiDailyNeeds').catalogue[id];
  if(item)result.push({id,item,amounts,label:prefix+item.name});
 }
 return result;
}
function check(s,adapter,choice){
 const e=s.encounter,u=e?.engine?.units?.find(x=>x.id==='player');
 if(!e?.active||e.engine.finished||!u||u.outcome||e.phase!=='player')return 'Wait for your turn.';
 if(e.mainUsed)return 'Main action already spent.';
 const blocked=restriction(s,choice.id);
 if(blocked)return blocked;
 if(!adapter.discipline(e))return 'Choose your archetype first.';
 const coverage=e.anatomy?.coverage;
 if(e.playerForm==='kibbles'||e.playerBodyType==='feline'||!get('../combat/kibbles-form','EpiKibblesForm').capabilities({...s,forms:{...s.forms}}).manipulation||
    (coverage&&(coverage.head>=75||(coverage.rightHand>=75&&coverage.leftHand>=75))))return 'You cannot handle or take this item.';
 const needs=get('./needs-consequences','EpiNeedsConsequences');
 const changes={};
 for(const [key,n] of Object.entries(choice.amounts)){
  const arousal=key==='arousal';
  if(!arousal&&!needs.applicable(s,key))continue;
  const value=arousal?u.resources.arousal:s.devVitals?.needs?.[key];
  const floor=arousal?Math.max(0,Number(u.resourceFloors?.arousal)||0):0;
  if(Number.isFinite(value)&&value>floor)changes[key]=Math.min(n,value-floor);
 }
 return Object.keys(changes).length?changes:'This item would have no effect.';
}
function view(s,adapter){
 const v=adapter.view(s.encounter);
 if(!v)return v;
 const items=choices(s);
 if(!items.length)return v;
 v.actions.Inventory=(v.actions.Inventory||[]).filter(label=>label!=='Use Item');
 for(const choice of items){
  const {label,amounts}=choice,result=check(s,adapter,choice);
  v.actions.Inventory.push(label);
  v.costs[label]='1 Main';
  v.effects[label]=restriction(s,choice.id)||Object.entries(amounts).map(([k,n])=>'−'+n+' '+k).join(', ');
  v.disabled[label]=typeof result==='string'?result:'';
 }
 return v;
}
function use(s,adapter,label){
 const choice=choices(s).find(x=>x.label===label);
 if(!choice)throw Error('This restorative is no longer in your inventory.');
 const changes=check(s,adapter,choice);
 if(typeof changes==='string')throw Error(changes);
 const {id,item}=choice;
 const next=JSON.parse(JSON.stringify(s.encounter));
 const player=next.engine.units.find(x=>x.id==='player');
 if(changes.arousal)get('../combat/engine','EpiCombat').change(player,'arousal',-changes.arousal);
 next.events=[{kind:'action',text:'Main spent · '+item.name+' · '+Object.entries(changes).map(([k,n])=>'−'+n+' '+k).join(', ')}];
 next.mainUsed=true;
 adapter.finishItemTurn(next);
 takeServing(s,item);
 for(const [k,n] of Object.entries(changes)){
  if(k==='arousal')continue;
  s.devVitals.needs[k]-=n;
  delete get('./needs-consequences','EpiNeedsConsequences').state(s).full[k];
 }
 s.encounter=next;
 return next;
}
function takeServing(s,item){
 const id=item.id;
 if(!Number.isSafeInteger(s.inventory?.[id])||s.inventory[id]<1)throw Error('That serving is unavailable.');
 // Keep partial packs as one inventory entry. Open one pack at a time.
 const left=(s.dailyPackRemaining?.[id]??item.servings)-1;
 if(!Number.isSafeInteger(left)||left<0||left>=item.servings)throw Error('Invalid remaining servings.');
 if(left)(s.dailyPackRemaining??={})[id]=left;
 else{
  if(s.dailyPackRemaining)delete s.dailyPackRemaining[id];
  if(--s.inventory[id]===0)delete s.inventory[id];
 }
}
return Object.freeze({prefix,view,use,effect,restriction,takeServing});
});
