const assert=require('node:assert/strict'),AI=require('./ai-context'),C=require('./alia-character'),A=require('./appearance-catalog');
const actor={id:'npc:alia',name:'Alia',kind:'npc',dossier:'Alia.',communication:''};
const s={slot:3,playerId:'alia-qa',hub:{location:'Daily Needs'},world:{},worldClock:{minutes:3480},forms:{},appearance:{},inventory:{},equipment:{},gold:99,attributes:{}};
require('./cherished-touch').state(s);
const before=JSON.stringify([s,actor]);
function test(n,f){f();console.log('PASS '+n);}
function packet(message,partner){return AI.build(s,actor,{message,...(partner?{conversation:{mode:'local-npc-exchange',replyToActorId:'npc:'+partner,replyToSpeaker:partner,sequence:1}}:{})});}
test('Same character section order as Trixie, no shared history',()=>{
 assert.deepEqual(Object.keys(C.profile),Object.keys(require('./trixie-character').profile));
 assert(Object.isFrozen(C.profile));assert(Object.isFrozen(C.profile['Representative short dialogue']));
 const v=packet('Hello!').actor;
 assert.match(v.dossier,/Friendly, animated and observant/);assert.match(v.dossier,/reclusive/);
 assert.match(v.communication,/contralto/);assert.match(v.communication,/Ordinary hesitation warrants patience/);
 assert.doesNotMatch(v.dossier,/Friendly Farms|Tits|parasite|genital|hive mind/i);
});
test('Crisis and privacy direction reach the writer without assigning an incident',()=>{
 assert.match(packet('Help!').actor.communication,/Only serious trouble or combat/);
 assert.match(packet('What happened to your head?').actor.dossier,/Never supply a cause/);
 for(const message of ['Is that a scar on your head?', 'What is that brown mark on your head?','What is that discoloration on your skin?']){
   const fields=A.context(actor.id,message);assert.match(fields.skin,/Brownish, scar-like discoloration.*base of the cerebral cortex.*back of her head/);
   assert.doesNotMatch(fields.skin,/injury|wound|parasite|guard/);
 }
});
test('Stock familiarity belongs to the actual Tits exchange only',()=>{
 assert.match(packet('Hello','tits').actor.communication,/already knows the Daily Needs stock/);
 assert.match(require('./tits').dossier,/already knows the stock at Daily Needs/);
 for(const v of [packet('I am Tits'),packet('Can you tell me about Tits?','sal')])
 assert.doesNotMatch(v.actor.communication,/knows the Daily Needs stock/);
});
test('No invented presence, mutated save or changed actor after recall',()=>{
 assert.deepEqual(packet('Hello!').actor,AI.build(JSON.parse(JSON.stringify(s)),actor,{message:'Hello!'}).actor);
 assert.equal(JSON.stringify([s,actor]),before);assert(!require('./scene-presence').defs.alia);
});
test('Social dining and limited outings reach dialogue without exposing the private reason',()=>{
 const a=packet('What do you do on a day off?').actor;
 assert.match(a.dossier,/only when the player invites her/);assert.match(a.dossier,/mime chewing, then swallows/);
 assert.match(a.dossier,/without needing to chew or swallow/);assert.match(a.dossier,/storefront in sight/);
 assert.doesNotMatch(a.dossier,/research|downstairs|basement|parasite|laboratory/i);
 assert.equal(JSON.stringify([s,actor]),before);
});
test('Alia keeps her friends in mind without disclosing the cause of her freedom or secret work',()=>{
 const a=packet('What do you do after hours?').actor;
 assert.match(a.dossier,/friends in the royal guard/);
 assert.match(a.dossier,/restocks between customers/);
 assert.doesNotMatch(a.dossier,/hairstyles|slogans|parasite|hive mind|accident|dislodg|room F\b|laboratory|research|downstairs/i);
});
test('Writer gets the local reaction without treating a tale as verified history or awarding points',()=>{
 const tale='I thought I was invincible until I charged the bandits and then I tripped over my own cape.';
 const before=JSON.stringify(s);
 assert.match(packet(tale).actor.communication,/left that part in/);
 assert.match(packet('I never make mistakes in combat.').actor.communication,/closest call/);
 assert.doesNotMatch(packet(tale,'tits').actor.communication,/left that part in/);
 assert.equal(JSON.stringify(s),before);
});
test('Alia distinguishes her slime from water in writer context',()=>{
 const a=packet('Can I have a glass of you?').actor;
 assert.match(a.communication,/can’t drink from me/);
 assert.match(a.dossier,/Water replenishes her/);
 assert.doesNotMatch(packet('Can I have a glass of water?').actor.communication,/can’t drink from me/);
});
