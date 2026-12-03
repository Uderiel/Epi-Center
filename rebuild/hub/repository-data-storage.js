/* Presentation/custody metadata on the SAME owned form; no disc inventory clone. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require);else root.EpiRepositoryDataStorage=factory(null,root);})(globalThis,function(req,root){
'use strict';const get=(p,k)=>req?req(p):root[k],ROOMS=Object.freeze({Common:'D',Uncommon:'D',Rare:'D',Epic:'E',Legendary:'E'}),now=s=>get('./world-clock','EpiWorldClock').ensure(s).minutes;
function record(s,id){return id==='erin'?s.erinRestoration:s.forms?.[id];}
function location(f,id){return id==='erin'?f?.heels?.location:f?.storage;}
function rarity(f,id){return f?.rarity||(id==='erin'?'Common':null);}
function disc(s,id,f,source){const room=ROOMS[rarity(f,id)];if(!room)return {schema:1,formId:id,phase:'awaiting-classification',compressed:false,source};return {schema:1,formId:id,discId:'repository-disc:'+String(f.ownerId||s.playerId||'local')+':'+id,phase:'compressed',compressed:true,medium:'miniature-data-disc',circumferenceInches:2,room,section:room==='D'?'standard':'high-security',rarity:rarity(f,id),source};}
function stored(s,id,f){const current=f.repositoryData;if(current?.phase==='compressed'&&current.rarity===rarity(f,id)&&current.room===ROOMS[rarity(f,id)])return current;if(current?.phase==='awaiting-classification'&&!ROOMS[rarity(f,id)])return current;f.repositoryData={...disc(s,id,f,'existing-repository-custody'),migratedAt:now(s)};return f.repositoryData;}
function sync(s){for(const [id,f]of Object.entries(s.forms||{}))if(id!=='erin'&&f&&location(f,id)==='repository')stored(s,id,f);if(s.erinRestoration?.heels?.location==='repository')stored(s,'erin',s.erinRestoration);}
function transition(s,id,action,receiptId){const f=record(s,id);if(!f)throw Error('Use the actual form record for storage presentation.');const deposit=action==='deposit';if(!['deposit','withdraw'].includes(action)||location(f,id)!==(deposit?'repository':'inventory'))throw Error('Complete the actual staff custody transfer before its presentation.');if(deposit){f.repositoryData={...disc(s,id,f,'staff-storage-transfer'),receiptId,storedAt:now(s)};}
 else{const prior=f.repositoryData||disc(s,id,f,'legacy-stored-custody');f.repositoryData={...prior,phase:'physical',compressed:false,withdrawalReceiptId:receiptId,withdrawnAt:now(s)};}
 const d=f.repositoryData;
 if(deposit&&d.phase==='awaiting-classification')return 'The same form remains in secure staff custody pending its missing rarity classification; no storage tier is invented.';
 if(deposit)return 'At '+(d.room==='D'?'Standard':'High-Security')+' Storage, '+(id==='erin'?'the stored form and its associated item':'the form')+' breaks into a shimmer of tiny digital cubes. They draw tighter and tighter, condensing into a miniature data disc, approximately two inches in circumference, secured in its '+d.rarity+' storage system.';
 return priorCompressed(d)?'The miniature disc blossoms into a lattice of digital cubes, unfolding and rejoining until the same form has re-expanded to its original physical state.':'The same form is returned from secure staff custody in its original physical state.';
}
function priorCompressed(d){return d.medium==='miniature-data-disc';}
function view(s,id){const f=record(s,id);if(!f)return null;if(location(f,id)==='repository')return JSON.parse(JSON.stringify(stored(s,id,f)));return f.repositoryData?JSON.parse(JSON.stringify(f.repositoryData)):null;}
return Object.freeze({ROOMS,sync,transition,view});
});
