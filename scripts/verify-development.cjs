/* Writes a separate current release report; preserves release evidence. */
const fs=require('node:fs'),vm=require('node:vm'),cp=require('node:child_process'),path=require('node:path');
const version=fs.readFileSync('rebuild/hub/index.html','utf8').match(/EPI-CENTER v(1\.0\.\d+)/)?.[1];if(!version)throw Error('Missing build version.');
require('./freeze-world-bible.cjs')(process.cwd(),{verifyOnly:true});
// Collaboration tooling has its own scope/evidence; never count it as game acceptance.
{const r=cp.spawnSync('python3',['scripts/verify-assistant-workflow.py'],{encoding:'utf8'});console.log(r.stdout);if(r.status!==0)throw Error('Assistant workflow verification failed: '+r.stderr);}
// Check decoded exports against the standing artwork contract, not generator defaults.
{const r=cp.spawnSync('python3',['scripts/artwork_contract.py','--manifest','rebuild/hub/assets/form-repository/v1/manifest.json'],{encoding:'utf8'});if(r.status!==0)throw Error('Repository artwork contract failed: '+r.stdout+' '+r.stderr);console.log('Repository artwork: 16 exports match the owner standard.');}
require('./audit-household-groceries.cjs');
const results=[];let failed=false,namedCases=0;
for(const dir of ['rebuild/combat','rebuild/hub'])for(const file of fs.readdirSync(dir).filter(n=>n.endsWith('.test.js'))){
 const r=cp.spawnSync(process.execPath,[path.join(dir,file)],{encoding:'utf8'});results.push({file:path.join(dir,file),exitCode:r.status,output:r.stdout,stderr:r.stderr});
 namedCases+=(r.stdout.match(/^PASS /gm)||[]).length;if(r.status!==0)failed=true;console.log(file+': '+(r.status===0?'PASS':'FAIL'));if(r.status!==0)console.log(r.stdout,r.stderr);
}
{const file='services/ai/test.mjs',r=cp.spawnSync(process.execPath,[file],{encoding:'utf8'});results.push({file,exitCode:r.status,output:r.stdout,stderr:r.stderr});namedCases+=(r.stdout.match(/^PASS /gm)||[]).length;if(r.status!==0)failed=true;console.log(file+': '+(r.status===0?'PASS':'FAIL'));if(r.status!==0)console.log(r.stdout,r.stderr);}
for(const file of ['services/ai/core.mjs','services/ai/worker.mjs']){const r=cp.spawnSync(process.execPath,['--check',file],{encoding:'utf8'});if(r.status!==0)throw Error(file+' '+r.stderr);}
for(const dir of ['rebuild/combat','rebuild/hub'])for(const file of fs.readdirSync(dir).filter(n=>n.endsWith('.js')&&!n.endsWith('.test.js')))new vm.Script(fs.readFileSync(path.join(dir,file),'utf8'),{filename:path.join(dir,file)});
for(const file of ['rebuild/hub/index.html','rebuild/title-screen/index.html','rebuild/character-creation/index.html']){
 const source=fs.readFileSync(file,'utf8');for(const m of source.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)){if(/\btype=["']module/.test(m[1]||'')||/\bsrc=/.test(m[1]||''))continue;new vm.Script(m[2],{filename:file});}
 for(const m of source.matchAll(/<script[^>]*src="([^"]+)"/g))if(!fs.existsSync(path.resolve(path.dirname(file),m[1].split('?')[0])))throw Error('Missing module '+m[1]);
}
const report={checkpoint:'v'+version+' implementation candidate',namedCases,suiteResults:results,syntax:'PASS',modulePaths:'PASS',passed:!failed};
fs.writeFileSync('docs/releases/v'+version+'-tests.json',JSON.stringify(report,null,2));console.log(namedCases+' named cases; entity assertions additionally run in their suite.');process.exitCode=failed?1:0;
