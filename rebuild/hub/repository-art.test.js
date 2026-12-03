'use strict';
const assert=require('node:assert/strict'),Art=require('./repository-art');
function test(name,f){f();console.log('PASS '+name);}
const state=(inside=false,room='A',minutes=600)=>({playerId:'art-reader',hub:{location:'Form Repository'},worldClock:{minutes},world:{formRepository:{inside,room}},forms:{},inventory:{},equipment:{}});
test('exterior ignores stale private room and uses current clock',()=>{const s=state(false,'G');assert.match(Art.current(s).art,/day\/outside\.jpg$/);s.worldClock.minutes=1140;assert.match(Art.current(s).art,/night\/outside\.jpg$/);});
test('public rooms select their own existing-header image in both phases',()=>{for(const room of ['A','B','C'])for(const minutes of [600,1200]){const s=state(true,room,minutes),a=Art.current(s);assert.match(a.art,new RegExp('/'+room.toLowerCase()+'\\.jpg$'));assert.equal(a.width,1100);assert.equal(a.height,733);}});
test('private scenes remain hidden when escort authorization is absent',()=>{for(const room of ['D','E','F','G'])assert.equal(Art.current(state(true,room)),null);});
test('unrelated locations and unknown room keys have no Repository image',()=>{const s=state();s.hub.location='Central Hub NW';assert.equal(Art.current(s),null);assert.equal(Art.path('secret','day'),null);assert.equal(Art.current(state(true,'secret')),null);});
