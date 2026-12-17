const A=require('node:assert/strict'),R=require('./terrence-relationships'),AI=require('./ai-context');
const fresh=()=>({slot:3,hub:{location:'Pet Boutique'},world:{},worldClock:{minutes:600},forms:{},inventory:{keepsake:1},gold:77});
const actor={id:'npc:terrence',name:'Terrence',kind:'npc',dossier:'An excitable adult groomer.',communication:'Quick gravelly baritone.'};
function test(n,f){f();console.log('PASS '+n);}
test('approved attitude source is immutable and unrelated questions do not receive a relationship dump',()=>{A(Object.isFrozen(R.attitudes));A.equal(R.dossier('Which shampoo do you use?'),'');A.equal(R.relevant('Do you like salsa?'),false);A.match(R.dossier('How do you feel about your boss?'),/Sal/);});
test('specific Sal and Trixie questions project only the approved relevant attitude without hidden lore',()=>{A.match(R.dossier('How do you feel about Sal?'),/affection and gratitude/);A(!R.dossier('How do you feel about Sal?').includes('Trixie'));A.match(R.dossier('What do you think of Trixie?'),/values|Values/);A(!/rebellion|Countess|faction/i.test(R.dossier('Tell me about Sal and Trixie.')));});
test('actual writer packet carries approved attitudes without changing standing,history or entry permissions',()=>{
 const s=fresh();require('./cherished-touch').state(s);const before=JSON.stringify(s),original=JSON.stringify(actor),p=AI.build(s,actor,{message:'How do you feel about Sal and Trixie?'});
 A.match(p.actor.dossier,/affection and gratitude/);A.match(p.actor.dossier,/Values Trixie/);A.equal(JSON.stringify(s),before);A.equal(JSON.stringify(actor),original);A.equal(s.world.relationships,undefined);A.equal(s.world.terrence,undefined);
});
test('reload retains the same approved view without inventing earlier player encounters or a romantic partner',()=>{const s=fresh();require('./cherished-touch').state(s);const restored=JSON.parse(JSON.stringify(s)),a=AI.build(s,actor,{message:'How do you treat new acquaintances?'}),b=AI.build(restored,actor,{message:'How do you treat new acquaintances?'});A.equal(a.actor.dossier,b.actor.dossier);A.match(a.actor.dossier,/Warmth is not automatically romantic interest/);A.equal(JSON.stringify(restored),JSON.stringify(s));A(!a.actor.dossier.includes('bisexual'));});
test('unrelated NPC dossiers are unaffected by Terrence-only projection',()=>{const s=fresh(),other={id:'npc:test-other',kind:'npc',name:'Other',dossier:'Other original personality.',communication:'Natural speech.'};require('./cherished-touch').state(s);const before=JSON.stringify(other),d=AI.build(s,other,{message:'What do you think about Sal?'}).actor.dossier;A(d.endsWith(other.dossier));A(!d.includes('Terrence’s approved relationship attitudes'));A.equal(JSON.stringify(other),before);});
test('approved affection and care questions project the expression style without claiming current affection or memories',()=>{const s=fresh();require('./cherished-touch').state(s);const before=JSON.stringify(s);for(const message of ['How do you show affection?','How do you show love?','How do you express your feelings?']){const p=AI.build(s,actor,{message});A.match(p.actor.dossier,/Warm,earnest appreciation/);A.match(p.actor.dossier,/remembers things actually shared/);A.match(p.actor.dossier,/not proof of feelings toward this visitor/);A.equal(JSON.stringify(s),before);}A(Object.isFrozen(R.givingAffection));A(!R.dossier('Which shampoo do you use?').includes('Approved affection style'));});
test('thanks,praise and receiving affection use approved reactions without inventing gratitude history or consent',()=>{const s=fresh();require('./cherished-touch').state(s);const before=JSON.stringify(s);for(const message of ['Thank you!','How do you react to praise?','How do you respond to affection?']){const p=AI.build(s,actor,{message});A.match(p.actor.dossier,/Visible happiness and earnest appreciation/);A.match(p.actor.dossier,/a little bashful surprise/);A.match(p.actor.dossier,/do not invent an earlier helpful act/);A.equal(JSON.stringify(s),before);}A(Object.isFrozen(R.receivingAffection));A(!R.dossier('Thank you!').includes('bisexual'));A(!R.dossier('Which shampoo do you use?').includes('Approved response to thanks'));});
test('private affection reaches actual writer context without creating contact,access,history or later progression',()=>{
 const s=fresh();require('./cherished-touch').state(s);const before=JSON.stringify(s),original=JSON.stringify(actor);
 for(const message of ['Do you enjoy cuddling?','What are your private boundaries?','How do you feel about kissing in private?']){
  const packet=AI.build(s,actor,{message});
  A.match(packet.actor.dossier,/Approved private affection preferences: With an actual willing partner:cuddling,sitting close,longer hugs and kissing/);
  A.match(packet.actor.dossier,/Gentle,unhurried affection and warm reassurance;either partner may initiate/);
  A.match(packet.actor.dossier,/Dislikes being rushed or pressured/);
  A.match(packet.actor.dossier,/Wipes his mouth clean before willingness to kiss;actual preparation is not consent/);
  A.match(packet.actor.dossier,/first-date stage only;later romantic progression remains unauthored/);
  A.match(packet.actor.dossier,/do not supply private-home access or consent to a specific action/);
  A.equal(JSON.stringify(s),before);A.equal(JSON.stringify(actor),original);
  A.equal(AI.build(JSON.parse(before),actor,{message}).actor.dossier,packet.actor.dossier);
 }
 A(Object.isFrozen(R.privateAffection));
 A(!R.dossier('Which shampoo do you use?').includes('Approved private affection preferences'));
 const other={...actor,id:'npc:other',name:'Other'};
 A(!AI.build(s,other,{message:'Do you enjoy cuddling?'}).actor.dossier.includes('Approved private affection preferences'));
});
test('corrected emotional hurt projects restraint without old near-tears cues or creating a hurt event',()=>{
 const s=fresh();require('./cherished-touch').state(s);const before=JSON.stringify(s),original=JSON.stringify(actor);
 for(const message of ['How do you react to criticism?','What do you do when hurt?','How do you show that you are sad?']){
  const p=AI.build(s,actor,{message}),d=p.actor.dossier;
  A.match(d,/Turns his head slightly away,lowers his gaze,stiffens his chin and gives a slight sniffle/);
  A.match(d,/as if trying to compose himself/);A.match(d,/Restrained,visible sadness/);
  A.match(d,/not a mandatory repeated animation or proof that the present visitor has hurt him/);
  A(!/trembl|watery/i.test(d));A.equal(JSON.stringify(s),before);A.equal(JSON.stringify(actor),original);
  A.equal(AI.build(JSON.parse(before),actor,{message}).actor.dossier,d);
 }
 A(Object.isFrozen(R.hurtFeelings));
 A(!R.dossier('Which shampoo do you use?').includes('Approved expression of emotional hurt'));
 A(!AI.build(s,{...actor,id:'npc:other',name:'Other'},{message:'How do you react to criticism?'}).actor.dossier.includes('Approved expression of emotional hurt'));
});
test('approved cooling-off and apology/repair style uses actual writer context without granting forgiveness or changing standing',()=>{
 const s=fresh();require('./cherished-touch').state(s);const before=JSON.stringify(s);
 for(const message of ['How do you react when someone apologizes?','How do you make amends?','Do you need time to cool off?']){
  const packet=AI.build(s,actor,{message}),d=packet.actor.dossier;
  A.match(d,/May need a little time to steady himself,but remains willing to talk/);
  A.match(d,/Sincere acknowledgement of what hurt him and kind reassurance help/);
  A.match(d,/Forgiveness is not automatic/);
  A.match(d,/When at fault,admits his mistake,apologizes earnestly and offers a practical way to fix it/);
  A.match(d,/explained moral disappointment/);A.match(d,/gives a slight sniffle/);
  A.match(d,/not an apology already made,completed repair,forgiveness or a numerical standing change/);
  A(!/trembl|watery/i.test(d));A.equal(JSON.stringify(s),before);
  A.equal(AI.build(JSON.parse(before),actor,{message}).actor.dossier,d);
 }
 A(Object.isFrozen(R.repair));
 A(!R.dossier('Which shampoo do you use?').includes('Approved apology and repair style'));
 A(!AI.build(s,{...actor,id:'npc:other',name:'Other'},{message:'How do you make amends?'}).actor.dossier.includes('Approved apology and repair style'));
});
test('approved first-date preferences reach actual writer context without scheduling an event or changing availability',()=>{
 const s=fresh();require('./cherished-touch').state(s);const before=JSON.stringify(s),original=JSON.stringify(actor);
 for(const message of ['Where would you like a first date?','When would you prefer a date?','What would you enjoy doing together?']){
  const packet=AI.build(s,actor,{message}),d=packet.actor.dossier;
  A.match(d,/Approved first-date preferences: A relaxed meal or chai at Neko Cafe/);
  A.match(d,/short walk or bench conversation in the nearby southwest Central Hub park/);
  A.match(d,/Eagerly suggests places or dishes and helps plan/);
  A.match(d,/either person may initiate or suggest a change/);
  A.match(d,/late morning or afternoon on Monday or Tuesday/);
  A.match(d,/not a booked date or guaranteed availability/);
  A.match(d,/actual venue access,body suitability,travel and commitments still apply/);
  A.equal(JSON.stringify(s),before);A.equal(JSON.stringify(actor),original);
  A.equal(AI.build(JSON.parse(before),actor,{message}).actor.dossier,d);
 }
 A(Object.isFrozen(R.firstDate));
 A(!R.dossier('Which shampoo do you use?').includes('Approved first-date preferences'));
 A(!AI.build(s,{...actor,id:'npc:other',name:'Other'},{message:'Where would you like a first date?'}).actor.dossier.includes('Approved first-date preferences'));
});
test('approved pacing remains in courtship without adding a relationship stage or forced check-in script',()=>{const s=fresh();require('./cherished-touch').state(s);const before=JSON.stringify(s),d=AI.build(s,actor,{message:'What relationship pace feels right to you?'}).actor.dossier;A.match(d,/Steady,gradual deepening/);A.match(d,/shared creativity/);A.match(d,/room for routines and care tasks/);A.match(d,/not a new progression stage or fixed script/);A.equal(JSON.stringify(s),before);A(!R.dossier('Thank you!').includes('Approved courtship pacing'));});
test('approved decline/ending style projects politeness,space and actual obligations without inventing a breakup or penalty',()=>{const s=fresh();require('./cherished-touch').state(s);const before=JSON.stringify(s);for(const message of ['How do you decline romantic interest?','How would you end a relationship?']){const d=AI.build(s,actor,{message}).actor.dossier;A.match(d,/Polite and brief;says no without teasing it along/);A.match(d,/Direct and calm;makes space rather than arguing/);A.match(d,/actual shared routines or obligations/);A.match(d,/not an invented relationship,breakup or obligation;no automatic penalties/);A.equal(JSON.stringify(s),before);}A(Object.isFrozen(R.declinedInterest));A(!R.dossier('What shampoo do you use?').includes('Approved declined-interest'));});
