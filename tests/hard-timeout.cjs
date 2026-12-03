// Synthetic failure fixture; no npm registry or provider requests.
'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {spawnSync}=require('node:child_process'),assert=require('node:assert/strict'),crypto=require('node:crypto');
assert.equal(process.platform,'linux');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'vfox-hard-timeout-'));
const root=path.join(temp,'root'),meta=path.join(temp,'metadata'),bin=path.join(temp,'fake-bin');
const pidFile=path.join(temp,'npm.pid');
let pid;
try {
 fs.mkdirSync(path.join(root,'src'),{recursive:true});fs.mkdirSync(path.join(meta,'examples/homebrew'),{recursive:true});fs.mkdirSync(bin);
 fs.writeFileSync(path.join(root,'src/cli.js'),'// synthetic fixture only\n');
 fs.writeFileSync(path.join(root,'package.json'),JSON.stringify({name:'socialmediascraper-mcp',version:'0.1.1'}));
 for(const name of ['npm-shrinkwrap.json','smoke.cjs'])fs.copyFileSync(path.join(__dirname,'fixtures',name),path.join(meta,'examples/homebrew',name));
 // The real child demonstrably handles SIGTERM; SIGKILL is required to stop it.
 fs.writeFileSync(path.join(bin,'npm'),'#!'+process.execPath+'\n'+"const fs=require('node:fs');fs.writeFileSync(process.env.VFOX_FIXTURE_PID,String(process.pid));process.on('SIGTERM',()=>{});setInterval(()=>{},1000);\n",{mode:0o755});
 const installer=path.join(__dirname,'../libexec/install.cjs');
 const start=process.hrtime.bigint();
 const result=spawnSync(process.execPath,[installer,root,meta],{env:{PATH:bin+path.delimiter+process.env.PATH,VFOX_FIXTURE_PID:pidFile},encoding:'utf8',timeout:140000,killSignal:'SIGKILL',maxBuffer:1024*1024});
 const elapsedMs=Number(process.hrtime.bigint()-start)/1e6;
 pid=Number(fs.readFileSync(pidFile,'utf8'));assert.ok(Number.isSafeInteger(pid)&&pid>1);
 assert.equal(result.error,undefined,'Outer safety timeout must not fire');assert.equal(result.status,1);assert.match(result.stderr,/ETIMEDOUT/);
 assert.ok(elapsedMs>=118000&&elapsedMs<135000,'npm child returned within tested tolerance');
 assert.throws(()=>process.kill(pid,0),e=>e.code==='ESRCH','Fake npm must no longer exist');pid=undefined;
 for(const name of ['socialmediascraper-mcp','socialmediascraper-mcp-check'])assert.ok(!fs.existsSync(path.join(root,'bin',name)));
 console.log('VFOX_REAL_NPM_HARD_TIMEOUT_OK '+JSON.stringify({elapsedMs,installerSHA256:crypto.createHash('sha256').update(fs.readFileSync(installer)).digest('hex'),sigtermResistantChild:true,noPublishedLaunchers:true,networkRequests:0,providerCalls:0,scope:'npm child phase only; synthetic npm, real Linux processes'}));
} finally {
 if(pid){try{process.kill(pid,'SIGKILL');}catch(e){if(e.code!=='ESRCH')throw e;}}
 fs.rmSync(temp,{recursive:true,force:true});
}
