/* Default room displays are brief. Examination keeps the full authored text. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiRoomSummary=api;})(globalThis,function(){
 'use strict';
 function describe(value){
  const text=String(value||'').replace(/\s+/g,' ').trim();
  const sentence=text.match(/^.*?[.!?](?=\s|$)/)?.[0]||text;
  if(sentence.length<=140)return sentence;
  const cut=sentence.slice(0,137).replace(/\s+\S*$/,'').replace(/[,;:]$/,'');
  return cut+'…';
 }
 return Object.freeze({describe});
});
