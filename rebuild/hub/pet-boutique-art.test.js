const assert=require('node:assert/strict'),fs=require('fs'),crypto=require('crypto'),path=require('path'),art=require('./pet-boutique-art'),manifest=require('./assets/pet-boutique/v1/manifest.json');
assert.equal(manifest.assets.length,18);
assert.equal(art.keys.length,9);
for(const key of art.keys){
 for(const [minutes,phase] of [[419,'night'],[420,'day'],[1139,'day'],[1140,'night']]){
  const s={hub:{location:'Pet Boutique'},world:{petBoutique:{inside:key!=='outside',room:key}},worldClock:{minutes}},before=JSON.stringify(s);
  const pic=art.current(s);
  assert.equal(pic.art,'assets/pet-boutique/v1/'+phase+'/'+key.toLowerCase()+'.jpg');
  assert.equal(JSON.stringify(s),before);
  const record=manifest.assets.find(a=>a.file===phase+'/'+key.toLowerCase()+'.jpg');
  assert.equal(record.status,'approved');
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.resolve(__dirname,pic.art))).digest('hex'),record.sha256);
  assert.deepEqual([pic.width,pic.height],record.size);
 }
 console.log('PASS Boutique '+key+' uses approved frames at both clock boundaries without changing custody');
}
assert.equal(art.current({hub:{location:'Form Repository'}}),null);
assert.equal(art.current({hub:{location:'Pet Boutique'},world:{petBoutique:{inside:true,room:'Z'}}}),null);
console.log('PASS no Boutique image outside the location or for an invalid room');
