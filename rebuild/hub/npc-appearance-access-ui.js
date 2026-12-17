/* One named look control for the actual visible NPC selected in communication. */
function selectedNPCAppearance(){if(save.hub.channel!=='npc')return null;return EpiNPCAppearanceAccess.resolve(save,save.hub.recipientId);}
function npcAppearanceLookButton(id){const p=EpiNPCAppearanceAccess.resolve(save,id);return p?'<button type="button" class="btn secondary" data-npc-look="'+htmlEscape(p.id)+'">'+htmlEscape(p.label)+'</button>':'';}
function refreshNPCAppearance(){const slot=document.getElementById('npcAppearanceSlot');if(!slot)return;const p=selectedNPCAppearance();slot.innerHTML=p?npcAppearanceLookButton(p.id):'';const viewed=save.hub.npcAppearanceView;if(viewed&&!EpiNPCAppearanceAccess.available(save,viewed)&&document.querySelector('#drawer882[data-drawer-type="npc-appearance"]'))closeDrawer();}
function npcAppearanceAccessMarkup(){const id=save.hub.npcAppearanceView;return EpiNPCAppearanceAccess.panel(save,id)||'<p>That character is not currently visible here.</p>';}
function openNPCAppearance(id){if(!EpiNPCAppearanceAccess.available(save,id)){feedEntry('Game result','That character is not currently visible here.',undefined,{origin:'mechanics'});return;}save.hub.npcAppearanceView=id;store();openDrawer('npc-appearance');}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-npc-look]');if(b)openNPCAppearance(b.dataset.npcLook);});
document.addEventListener('change',e=>{if(e.target?.id==='recipientSelect')queueMicrotask(refreshNPCAppearance);});
document.addEventListener('click',e=>{if(e.target.closest?.('[data-channel]'))queueMicrotask(refreshNPCAppearance);});
