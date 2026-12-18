// Local conversation. Public catalogue facts come from the same controllers as checkout.
// Remember only what a directed conversation was about, never a quote or a price.
(function(root,make){
 const node=typeof module==='object'&&module.exports;
 const api=make((file,key)=>node?require(file):root[key]);
 if(node)module.exports=api;else root.EpiAliaDialogue=api;
})(globalThis,function(get){
'use strict';
const clean=t=>String(t||'').slice(0,1200).toLowerCase().replace(/[’‘]/g,"'").replace(/[-–—]/g,' ').replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
const phrase=(t,x)=>(' '+t+' ').includes(' '+clean(x)+' ');
function thread(s,raw){
 const events=s.world?.localSpeech||[],now=events.at(-1),prev=events.at(-2);
 const rel=get('./relationships','EpiRelationships');
 if(!now||now.directedTo!=='npc:alia'||!now.listeners?.includes('npc:alia')||
    now.playerId!==rel.player(s)||now.text!==raw||now.at!==s.worldClock?.minutes)return {};
 const connected=prev?.directedTo===now.directedTo&&prev.playerId===now.playerId&&
  prev.presentationKey===now.presentationKey&&prev.space===now.space&&
  prev.at<=now.at&&now.at-prev.at<=15&&prev.id>(s.world.dailyNeeds.enteredAfter||0);
 return {last:connected?prev.aliaSubject:null,save:value=>{now.aliaSubject=value;}};
}
const groups=[
 ['energy-drink',/\b(?:energy drinks?|second wind|drinks?|beverages?|soda|something to sip)\b/],
 ['energy-bar',/\b(?:energy bars?|trail spark)\b/],
 ['protein-bar',/\b(?:protein bars?|trail pack)\b/],
 ['jerky',/\b(?:jerky|ridgeway|dried beef)\b/],
 ['bladder-chew',/\b(?:bladder chew|chews|chewables?|easy trek)\b/],
 ['pocket-relief',/\b(?:pocket relief|pouches|pouch|disposal kit|restroom kit)\b/],
 ['homehand',/\b(?:homehands?|domestic bots?|bots?|androids?|robots?|housework|chores)\b/],
 ['lubricant',/\b(?:lubes?|lubricants?)\b/],
 ['tablet-settle',/\b(?:settle tablets?|settle pills?|anti arousal|settle|(?:decrease|reduce|lower|bring down) (?:my |your )?arousal)\b/],
 ['tablet-spark',/\b(?:spark tablets?|spark pills?|raise arousal)\b/],
 ['tablet',/\b(?:tablets?|pills?|arousal)\b/],
 ['personal',/\b(?:personal devices?|toys?|accessories)\b/]
];
const fatigue=/\b(?:awake|alert|wake (?:me )?up|energy|energi[sz]e|fatigue|tired|sleepy|sleepiness|exhausted|worn out|wiped out|drowsy|dozing|falling asleep|all nighter|pick me up|second wind|keep me going|out of steam|out of energy)\b/;
const hunger=/\b(?:hunger|hungry|starving|famished|peckish|empty stomach|fill me up|filling|something to eat|snacks?|food)\b/;
const bladder=/\b(?:bladder|bathroom|restroom|loo|pee|toilet|hold it)\b/;
const shopping=/\b(?:which|sell|buy|stock|available|price|cost|cheapest|cheap|afford|carry|recommend|suggest|need|get me|how much|how many|any left|looking for|do you have|got any|pick up|what can i|what should i|what would|what helps|anything|something|got for|give me|i want|gold|flavou?rs?)\b/;
const family=p=>groups.find(([key])=>p.id===key||p.id.startsWith(key+'-'))?.[0]||p.id;
const list=a=>new Intl.ListFormat('en',{type:'conjunction'}).format(a);
const names=ps=>[...new Set(ps.map(p=>p.name.split(' · ')[1]).filter(Boolean))];
const flavors=/\b(?:flavou?rs?|varieties|kinds|options|choices|which ones|other ones|what else)\b/;
const more=/\b(?:cheaper|less expensive|stronger|strongest|how much|how many|in stock|per pack|gold|any left|how long does it|(?:it|one|them|that|those) (?:cost|help|do|last|work|give|in combat|in battle|in a fight)|(?:use|take|carry|buy|get|have|try|does|is|do|are) (?:it|those|them|that one|one))\b/;
function budget(t){
 const small=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
 t=t.replace(/\b[a-z]+(?= gold\b)/g,w=>small.includes(w)?String(small.indexOf(w)):w);
 const m=t.match(/\b(under|below|less than|at most|no more than|up to|only|just|budget of|spend|with|have|got) (\d+)(?! (?:pack|chews?|bars?|drinks?))(?: gold)?\b/)||t.match(/\b()(\d+) gold\b/);
 return m?Number(m[2])-Number(['under','below','less than'].includes(m[1])):Infinity;
}
function goods(t,ctx,s,catalogue){
 const previous=ctx.last?.product&&catalogue[ctx.last.product];
 const asking=shopping.test(t);
 if(/\b(?:drink with me|share a drink|you (?:have to |ever |actually )?(?:chew|swallow|eat|drink|get hungry)|glass of water|drink water|water bottle|a drink of water|you get hungry|do you need|your (?:diet|food)|when you eat)\b/.test(t)&&!(/\b(?:sell|buy|price|stock|cost)\b/.test(t)))return '';
 const retail=get('./daily-needs-retail','EpiDailyRetail'),effects=get('./combat-restoratives','EpiCombatRestoratives');
 const all=Object.values(catalogue);
 const stock=p=>Math.max(0,s.world.dailyNeeds.stock?.[p.id]||0);
 const item=all.find(p=>phrase(t,p.name));
 const variant=all.find(p=>{
  const flavor=p.name.split(' · ')[1];
  return flavor&&phrase(t,flavor)&&(!/^homehand/.test(p.id)||/\b(?:homehand|bot|android|model|robot)\b/.test(t)||previous?.id.startsWith('homehand'));
 })?.name.split(' · ')[1];
 const selected=groups.find(([,re])=>re.test(t));
 let kind=item?family(item):selected?.[0];
 const bar=/\bbars?\b/.test(t);
 const pack=t.replace(/\b(?:\d+|ten|five) gold/g,'');
 const size=/\b(?:ten|10)\b/.test(pack)?10:/\b(?:five|5)\b/.test(pack)?5:/\bsingle\b/.test(pack)?1:null;
 const wantsEnergy=fatigue.test(t),wantsFood=hunger.test(t),needsBladder=bladder.test(t);
 const need=wantsEnergy?'fatigue':wantsFood?'hunger':needsBladder?'bladder':null;
 const compare=/\b(?:cheaper|less expensive|stronger|instead|other options|what else)\b/.test(t);
 const follow=previous&&(more.test(t)||flavors.test(t)||(size&&family(previous)==='bladder-chew')||variant);
 if(!kind&&!variant&&!need&&!bar&&!follow)return '';
 if(!asking&&!follow&&!item&&!variant&&!kind&&!/\b(?:i'm|i am|i feel|i get|we're|we are|my|i could|i could use)\b/.test(t))return '';
 if(!asking&&!follow&&/\b(?:yesterday|last week|once|used to|i love|i collect|i built|met a|i fought|when i was)\b/.test(t))return '';
 if(!asking&&!item&&!variant&&/^(?:i|i'm|i've|my|we|our)\b/.test(t)&&/\b(?:repairing|restoring|mending|building|painting|inventing|training|writing|learning|making|designing)\b/.test(t))return '';
 const goal=need||(follow&&!kind&&!variant?ctx.last.goal:null);
 if(!kind&&!need&&!bar&&!variant&&follow&&(!compare||!goal))kind=family(previous);
 let candidates=all;
 if(item)candidates=[item];
 else if(kind)candidates=all.filter(p=>kind==='personal'?p.category==='Personal devices':p.id===kind||p.id.startsWith(kind+'-'));
 else if(bar)candidates=all.filter(p=>family(p).endsWith('-bar'));
 if(variant)candidates=candidates.filter(p=>p.name.split(' · ')[1]===variant);
 if(!item&&!variant&&follow&&!compare&&!flavors.test(t)&&!need&&!bar&&kind===family(previous)&&previous.name.includes(' · ')){
  candidates=candidates.filter(p=>p.name.split(' · ')[1]===previous.name.split(' · ')[1]);
 }
 const benefit=(p,key)=>key==='bladder'&&p.id==='pocket-relief'?100:effects.effect(p.id)?.[key]||0;
 if(!kind&&!variant&&!bar&&goal)candidates=candidates.filter(p=>benefit(p,goal)>0);
 if(bar&&!kind&&need)candidates=candidates.filter(p=>benefit(p,need)>0);
 if(wantsEnergy&&wantsFood&&candidates.some(p=>benefit(p,'hunger')&&benefit(p,'fatigue')))
  candidates=candidates.filter(p=>benefit(p,'hunger')&&benefit(p,'fatigue'));
 if(size&&candidates.some(p=>family(p)==='bladder-chew'))candidates=candidates.filter(p=>family(p)==='bladder-chew'&&p.servings===size);
 if(!candidates.length)return 'I can’t find that combination on the shelf. Which part matters most to you?';
 const available=candidates.filter(stock);
 if(!available.length){
  const label=item?.name||variant||candidates[0].name.split(' · ')[0];
  focus(candidates[0]);
  const other=names(all.filter(p=>family(p)===family(candidates[0])&&stock(p)&&(!size||p.servings===size)));
  return label+' is sold out.'+(other.length?' I still have '+list(other)+'.':'');
 }
 const cost=retail.price;
 function focus(p){
  const reason=(goal&&benefit(p,goal)?goal:null)||['fatigue','hunger','bladder'].find(k=>benefit(p,k))||null;
  ctx.save?.({product:p.id,goal:reason});
 }
 const limit=Math.min(budget(t),follow&&/\b(?:cheaper|less expensive)\b/.test(t)?cost(previous)-1:Infinity);
 const low=/\b(?:cheap\w*|least|afford\w*|budget|lowest|low cost|save (?:money|gold))\b/.test(t)||limit!==Infinity;
 const ranked=available.filter(p=>cost(p)<=limit).sort((a,b)=>!low&&goal?benefit(b,goal)-benefit(a,goal)||cost(a)-cost(b):cost(a)-cost(b));
 if(!ranked.length){
  const cheapest=available.reduce((a,b)=>cost(a)<cost(b)?a:b);
  focus(cheapest);
  const min=cost(cheapest);
  return 'The lowest price I can offer for that is '+min+' gold. Would a different kind of item work?';
 }
 const pick=ranked[0],type=family(pick),brand=pick.name.split(' · ')[0];
 focus(pick);
 const same=ranked.filter(p=>family(p)===type);
 if(type==='homehand')return 'A Homehand costs '+cost(pick)+' gold. I have '+list(names(same).map(x=>x.toLowerCase()))+' models ready. Both can sweep, do laundry, wash dishes and put groceries away.';
 if(type==='bladder-chew'&&!size&&!variant&&!low&&!flavors.test(t)&&!follow){
  const sizes=[...new Map(same.map(p=>[p.servings,p])).values()];
  return 'Easy Trek comes as '+list(sizes.map(p=>(p.servings===1?'a single':'a '+p.servings+'-pack')+' for '+cost(p)+' gold'))+'. Use one chew at a time.';
 }
 if(flavors.test(t)&&names(same).length>0)return 'For '+brand+', I have '+list(names(same))+'. '+(type==='bladder-chew'?'How many chews would you like?':'They’re '+cost(pick)+' gold each.');
 if(kind==='personal'||kind==='tablet'||kind==='lubricant'&&!item)return 'You can just point. I have '+list(ranked.map(p=>p.name+' for '+cost(p)+' gold'))+'.';
 const label=pick.name.replaceAll(' · ',' ');
 const count=/\b(?:how many|quantity|left|stock count)\b/.test(t)&&!size?' I have '+stock(pick)+' left.':'';
 const use=/\b(?:combat|battle|fight)\b/.test(t)&&effects.effect(pick.id)?' Using it in combat takes your Main action.':'';
 const details=effects.effect(pick.id);
 if(details?.arousal)return label+' is '+cost(pick)+' gold. It normally reduces arousal by '+details.arousal+', but it won’t work during incubation, during the change or in a bimbo variant. It can’t slow the virus.'+count+use;
 const effect=details?'It reduces '+list(Object.entries(details).map(([k,v])=>k+' by '+v))+(type==='bladder-chew'?' per chew':'')+'.':retail.description(pick)+'.';
 return label+' is '+cost(pick)+' gold. '+effect+count+use;
}
function reply(s,raw,catalogue){
 const t=clean(raw),ctx=thread(s,raw);
 if(/\b(?:why|what|how come|are you|do you)\b.*\b(?:stand(?:ing)? (?:so )?far|back(?:ing)? away|distance|afraid of me|avoiding me|wet wipes|wiping|cleaning|so careful|payment tray|so cautious|keeping away|scared of me|keep away)\b/.test(t))
  return '“I’m glad you’re here.” Alia smiles. “My gel stays porous even when I firm it up. A little space helps, and I can hear you just fine from here.”';
 if(/\b(?:virus|bimbo|incubati\w*|infect\w*)\b/.test(t)&&/\b(?:settle|restoratives?|arousal|tablets?|pills?|medicine)\b/.test(t))
  return 'Arousal restoratives won’t slow the virus. They stop working as soon as incubation begins and don’t work on any bimbo variant.';
 if(ctx.last?.topic==='company'){
  if(/\b(?:company|sit|stay|quiet|rather not|don't want to talk|no thanks)\b/.test(t))
   return 'Alia settles beside the counter. “We can be quiet for a while. I’m glad you’re here.”';
  if(/^(?:yes|please|i (?:want to|would like to) talk|i'd like to talk)\b/.test(t))
   return '“Take your time. Where would you like to start?”';
 }
 if(ctx.last?.topic==='day'&&/^(?:fine|pretty good|good|great|wonderful|fantastic|really good|it was (?:good|great))\b/.test(t))
  return '“Oh, good!” A ripple runs through her hair. “What was the best part?”';
 if(/\b(?:cameras?|cctv|recordings?|recorded|surveillance|footage|video feed|watching (?:me|us|the store)|filming|being filmed)\b/.test(t)||
   (ctx.last?.topic==='camera'&&/\b(?:sound|audio|hear|listen|voice|voices|microphones?|watch|see|record|recordings|they|them|playback|how long)\b/.test(t))){
  ctx.save?.({topic:'camera'});
  if(/\b(?:show me|can (?:i|we)|let me|who can|access|play back|playback|watch the)\b/.test(t))
   return 'I can review the footage myself. I keep it private. The cameras don’t pick up sound.';
  if(/\b(?:hear|listen|voice|voices|microphones?|audio|sound|talking|conversation)\b/.test(t))
   return 'There’s no audio on the feed or the recordings. I can hear the service chime separately.';
  return 'The cameras stay on and cover the whole sales floor. I can check the live view or look back at recent activity. It’s all silent.';
 }
 if(/\b(?:without paying|unpaid|walk out with|abandon (?:my|the) basket|leave (?:my|the) basket)\b/.test(t))
  return 'Changed your mind? You can leave the basket here. Only paid items go into your pack.';
 if(/\b(?:delivery|deliveries|shipment|shipments|next order|back in stock|refill the shelves)\b/.test(t))
  return 'My Tuesday order comes in Wednesday at eleven in the morning. If something drops to half stock, I order early and it arrives the next morning at eleven.';
 if(/\b(?:when|how late|what time|are you|is (?:this|the shop)|still|always|do you|can i)\b.*\b(?:open|closing|close|hours|midnight|chime|bell)\b/.test(t)||/\b(?:24 7|midnight|before dawn|late at night)\b/.test(t)&&!fatigue.test(t))
  return 'You can usually come by at any hour. If I’m away from the counter, ring the bell. If the shop’s closed, come back a little later.';
 if(/\b(?:how (?:do|can|should) i (?:pay|check out|checkout)|where (?:do|can) i (?:pay|check out)|where[' ]s the (?:till|register))\b/.test(t))
  return 'Bring your basket to me here at the counter. You can check the total before you pay.';
 if(/\b(?:how (?:are you|have you been|is it going)|how's (?:it going|life|your (?:day|night|shift))|how (?:was|is) your (?:day|night)|you doing (?:all right|okay))\b/.test(t))
  {ctx.save?.({topic:'day'});return 'Alia smiles. “Much better for a bit of company. How’s your day been?”';}
 if(/\b(?:you (?:ever |even |actually )?(?:need (?:to )?|have to )?(?:sleep|rest|get tired|get sleepy)|you (?:ever )?tired|you stay awake|you (?:ever )?get exhausted)\b/.test(t))
  return 'I don’t need sleep. A little fresh water now and then keeps me going. Makes the night shift easy!';
 if(/\b(?:who are you|introduce yourself|tell me (?:a little |more )?about yourself|what are you|what kind of slime|are you a (?:slime|guard)|were you (?:ever )?a guard)\b/.test(t)&&!shopping.test(t))
  return 'I’m Alia. I run Daily Needs. I’m a royal slime guard, though my days of standing watch for the Queen are behind me.';
 if(/\b(?:your (?:guard days|time in the guard)|miss (?:being|the guard)|life (?:in|as) (?:the|a) (?:royal )?(?:slime )?guard|being a (?:royal )?(?:slime )?guard|what (?:does|do) (?:freedom|choices?) mean)\b/.test(t))
  return 'I miss my friends. I do like getting to decide for myself what to do with a quiet evening.';
 if(/\b(?:make you laugh|makes you laugh|kind of stor(?:y|ies)|like (?:to hear )?stories|tell you (?:a|my) story|sense of humor)\b/.test(t))
  return 'Tell me about a close call. And if you tripped over your own feet halfway through, please leave that bit in.';
 if((ctx.last?.topic==='day'&&/^(?:rough|bad|awful|terrible|pretty bad|not great|not good)\b/.test(t))||/\b(?:i'm|i am|i feel|i've been feeling|i've had a|i had a|it was a|it's been a)\b.*\b(?:lonely|anxious|nervous|sad|scared|upset|worried|rough|awful|terrible|bad day|hard day)\b/.test(t))
  {ctx.save?.({topic:'company'});return 'Alia sets her work aside. “I’m glad you came in. Do you want to tell me what happened, or would you like some company for a bit?”';}
 if(/\b(?:i'm in danger|i am in danger|i'm panicking|i can't think straight|someone(?:'s| is) (?:after|following|chasing) me|help me please)\b/.test(t))
  return 'Alia goes still. “Look at me. Take a breath. Are you hurt? Tell me what’s happening, one thing at a time.”';
 const offer=goods(t,ctx,s,catalogue);
 if(offer)return offer;
 if(/\b(?:what (?:do you|can i|can you) (?:sell|buy|offer|get|carry)|what(?:'s| is) (?:for sale|on offer|in stock)|what have you got|show me (?:around|your stock))\b/.test(t))
  return 'Drinks and trail food are on the shelves. We also have personal care supplies and Homehand androids. Ask me here for tablets. What do you need for the road?';
 if(/^(?:thanks|thank you|cheers|much appreciated|that helps|perfect|great thanks)\b/.test(t))return 'Any time. Take care out there!';
 if(/^(?:bye|goodbye|see you|take care|good night)\b/.test(t))return 'See you soon. I’ll want to hear how it went!';
 return '';
}
function fallback(s,raw){
 const t=clean(raw);
 if(/^(?:(?:hi|hello|hiya|hey|good morning|good afternoon|good evening|greetings)(?: there)?(?: alia)?|alia)$/.test(t))return 'Alia smiles. “Hello! What can I help you with?”';
 if(/\b(?:do you (?:think|reckon|imagine)|what if|suppose|would you rather|ever wonder)\b/.test(t))
  return 'Alia tilts her head. “Now you’ve got me wondering too. What’s your guess?”';
 if(shopping.test(t))return 'Give me a little more to go on. What do you need it for, and how much do you want to spend?';
 if(/[?]/.test(raw)||/^(?:what|where|when|why|how|who|can|could|would|is|are|do|does|did)\b/.test(t))
  return 'I’m not sure I follow. Could you ask me that another way?';
 return 'You’ve got my attention. Tell me a little more?';
}
return Object.freeze({reply,fallback});
});
