const A=require('node:assert/strict'),I=require('./bimbo-virus-identity'),X=require('./bimbo-virus-exposure'),
 Policy=require('./bimbo-virus-policy'),B=require('./pet-boutique'),Pets=require('./pet-boutique-animals'),
 S=require('./scene-presence'),AI=require('./ai-context');
B.install();
function fresh(){
 return {slot:3,playerId:'animal-qa',name:'QA',hub:{location:'Pet Boutique',feed:[]},world:{},
  worldClock:{minutes:3480},forms:{},appearance:{age:30,gender:'Male'},inventory:{keepsake:1},
  equipment:{},gold:1000,attributes:{Endurance:4,Willpower:4}};
}
function trial(s){
 X.fluid(s,{id:'source',sourceId:'npc:tits',resolved:true,bodilyFluid:true,infectious:true,createdAt:0});
 X.begin(s,{id:'attempt',resolved:true,route:'skin',fluidId:'source'},{at:0});
 const after=JSON.parse(JSON.stringify(s));
 let rolled=false;X.tick(after,60,{realAt:1800000000000,rng:()=>{rolled=true;return 0;}});
 return [rolled,!!I.record(after)];
}
const animals=fresh(),rows=Pets.state(animals).animals;
for(const id of Object.keys(rows)){
 A(I.animalImmune(animals,'animal:'+id));
 A(Pets.profile(animals,id).bimboVirusImmune);
 A.deepEqual(trial({...fresh(),playerId:id,world:{boutiqueAnimals:{animals:{[id]:rows[id]}}}}),[false,false]);
}
console.log('PASS all '+Object.keys(rows).length+' stock animal identities immune without any roll, even after reload');
for(const subject of [{species:'cat'},{bodyType:'canine'},{species:'dog'},{bodyType:'feline'},{bodyType:'avian'},{bodyType:'fish'},{traits:{animal:true}}]){
 A.deepEqual(trial({...fresh(),player:subject}),[false,false]);
}
A(I.animalImmune(animals,'npc:dart'));A(!Policy.npcCarrier(animals,'npc:dart'));
for(const subject of [{bodyType:'human'},{species:'dog',anthropomorphic:true},{bodyType:'humanoid',species:'rat'}]){
 A.deepEqual(trial({...fresh(),player:subject}),[true,true]);
}
const held=fresh();held.forms.dog={completedTransformation:true,bodyType:'canine'};held.activeForm='dog';
held.world.bimboVirus={infections:{'animal-qa':{courseCompleted:true}}};
A(I.carrier(held));A(!I.animalImmune(held));
console.log('PASS real pets, human and anthropomorphic controls, no cure by changing forms');
for(const id of ['sal','trixie','terrence']){
 const s=fresh(),staff=require('./'+id);staff.install();if(id==='trixie')s.worldClock.minutes=600;B.enter(s);
 const a=staff.state(s);A.equal(a.location,B.id);B.state(s).room=a.room;
 A(!I.animalImmune(s,'npc:'+id,a));A(staff.available(s),id+' on duty');
 const ask=text=>S.interaction(id).act(s,'talk',text).text;
 const self=ask('Are you worried about bimbo virus carriers?');
 A.match(self,/fur/i);A.match(self,/skin/);A.match(self,/catch|susceptible/);
 A.match(ask('Can my cat catch the bimbo virus?'),/immune|can’t catch/i);
 const packet=AI.build(s,{id:'npc:'+id,name:a.name,kind:'npc',dossier:'At the boutique.',communication:''},{message:'Do you worry about the virus?'});
 A.match(packet.actor.communication,/fur give you extra protection/);
 console.log('PASS '+id+' on shift, local answers and AI guidance');
}
