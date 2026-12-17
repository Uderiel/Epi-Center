/* Shared authoring coverage only. This grants no romance, contact, history or runtime permissions. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiRelationshipAuthoring=api;})(globalThis,function(){
'use strict';
const FIELDS=Object.freeze(['eligibility','thresholds','partner_qualities','courtship','giving_affection','receiving_appreciation','public_contact','private_contact','conflict_repair','date_preferences','gift_preferences','refusal_and_ending']);
function createReview(){return {schema:1,applicability:'unreviewed',fields:Object.fromEntries(FIELDS.map(id=>[id,{state:'unreviewed',value:null,sources:[]}]))};}
return Object.freeze({FIELDS,createReview});
});
