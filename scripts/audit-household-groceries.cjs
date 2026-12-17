/* Authoring/build contract: new household registrations cannot omit the shared lifecycle. */
const A=require('node:assert/strict'),fs=require('node:fs'),G=require('../rebuild/hub/household-groceries');
const expected=['erin','nadia','richard','priya','charity','sal'];A.deepEqual(G.owners(),expected);
const s={slot:3,world:{},hub:{location:'Central Hub NW'},worldClock:{minutes:1080},forms:{},inventory:{},equipment:{},gold:100};
for(const id of expected){G.state(s,id);A(G.existing(s,id),'Registered household not discoverable: '+id);const a=G.resolve(s,id);A(Object.keys(a.targets).length>0,'Actual food catalogue required: '+id);A.equal(typeof a.balance(),'number');}
A.throws(()=>G.register('incomplete-future',()=>({})),/contract/);
A.throws(()=>G.registerHousehold({id:'missing-driver',resolve:()=>({}),exists:()=>true,homeLocation:'Test'}),/physical routine driver/);
const index=fs.readFileSync('rebuild/hub/index.html','utf8');A(index.includes('EpiHouseholdGroceries.tick(save,from,EpiWorldClock.ensure(save).minutes)'),'Shared clock must drive future registrations');A(index.includes('src="household-groceries-ui.js"'),'Actual controls must be loaded');
console.log('PASS shared grocery authoring contract: six existing catalogues,mandatory future lifecycle,and live clock/UI wiring');
