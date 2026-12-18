/* Completion naming uses stable account identity; it never creates or changes a player ID. */
(function(r,f){const a=f(typeof module==='object'&&module.exports?require('./relationships'):r.EpiRelationships);if(typeof module==='object'&&module.exports)module.exports=a;else r.EpiBimboVirusIdentity=a;})(globalThis,function(R){
const names=Object.freeze(['Kandi','Brandi','Mandi','Randi','Tiffani','Brittani','Stephani','Lexi','Roxy','Pixie','Trixie','Bambi','Gigi','Mimi','Fifi','Cindi','Mindy','Wendy','Lindy','Candy','Sugar','Honey','Peaches','Cookie','Cupcake','Muffin','Cherry','Lolly','Popsicle','Taffy','Bonbon','Cinnamon','Vanilla','Coco','Berry','Diamond','Crystal','Ruby','Pearl','Star','Angel','Venus','Diva','Babs','Barbie-Sue','Dollie','Polly','Kitty','Krystal','Kourtney','Khloe','Kassidy','Kiki','Kaylee','Kylie','Kinsley','Tammy-Lynn','Misty-May','Bobby-Jo','Daisy-Mae','Chastity','Destiny','Serenity','Trinity']);
// Immunity belongs to an animal identity, never a name, costume, or carried form.
const staff=Object.freeze(['sal','trixie','terrence']);
function animalImmune(s,who='player',body){
 const actor=who==='player'?(s.player?.id||s.playerId||who):who;
 const id=String(actor).replace(/^(npc|animal):/,'');
 if(who!=='player'&&(staff.includes(id)||id==='alia'))return false;
 if(id==='dart'&&who!=='player')return true;
 if(Object.hasOwn(s.world?.boutiqueAnimals?.animals||{},id))return true;
 const subject=body||(who==='player'?s.player:s.world?.[id]);
 if(!subject)return false;
 const animals=typeof module==='object'&&module.exports?require('./animal-comprehension'):globalThis.EpiAnimalComprehension;
 return animals.regular(subject);
}
const staffGuidance='Your skin and fur give you extra protection against the bimbo virus. You can still catch it. Serve carriers with your usual ease and courtesy. Ordinary animals of every species are immune. Never diagnose a visitor or reveal private information.';
function staffAnswer(id,raw){
 if(!staff.includes(id))return '';
 const t=String(raw||'').toLowerCase();
 if(!/\b(?:bimbo virus|bimbo carriers?|bvc|the virus|virus carriers?|carrying the virus)\b/.test(t))return '';
 if(/\b(?:pets?|animals?|dogs?|cats?|puppies|puppy|kittens?|canines?|felines?|rabbits?|birds?|fish|ferrets?|gerbils?|dart)\b/.test(t)){
  if(id==='sal')return '“Your pets are in the clear. Dogs, cats, the whole lot. Ordinary animals can’t catch the bimbo virus.”';
  if(id==='trixie')return '“Ordinary animals are immune to the bimbo virus. That goes for every species we care for here.”';
  return '“You can breathe easy about the pets. Ordinary animals can’t catch the bimbo virus, right down to the tiniest kitten.”';
 }
 if(id==='sal')return '“You’re welcome at my counter. This fur gives me an extra layer over my skin. I can still catch it, so I take care.”';
 if(id==='trixie')return '“I’m comfortable seeing carriers here. My fur gives my skin an extra layer of protection. I’m still susceptible, so I keep up my usual precautions.”';
 return '“Of course you’re welcome! This coat does more than keep me warm. Fur over skin helps protect me, though I can still catch it.”';
}
function record(s){const rows=s.world?.bimboVirus?.infections;return rows&&Object.hasOwn(rows,R.player(s))?rows[R.player(s)]:null;}
function carrier(s){return !!record(s)?.courseCompleted&&!record(s)?.cured;}
function reconcile(s,rng=Math.random){const r=record(s);if(!r?.courseCompleted||r.cured)return [];if(!r.displayName){const roll=rng();if(!Number.isFinite(roll)||roll<0||roll>=1)throw Error('Naming requires a random value in [0,1).');r.displayName=names[Math.floor(roll*names.length)];}s.name=r.displayName;const F=typeof module==='object'&&module.exports?require('./form-living'):globalThis.EpiFormLiving;const u=s.encounter?.active?s.encounter.engine?.units?.find(x=>x.id==='player'):null;if(u&&!F?.current(s)){u.name=r.displayName;if(u.identity)u.identity.name=r.displayName;}r.carrier=true;if(r.namingApplied)return [];r.namingApplied=true;const e={id:'carrier-identity',kind:'identity-change',name:r.displayName,text:'Your displayed name is now '+r.displayName+'. Pink name text marks your carrier status.'};r.events||=[];r.events.push(e);return [e];}
return Object.freeze({names,record,carrier,reconcile,animalImmune,staffGuidance,staffAnswer});});
