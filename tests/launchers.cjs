// Synthetic POSIX launcher tests using the existing local Node, not a vfox install.
'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {spawnSync}=require('node:child_process');
const assert=require('node:assert/strict');
const render=require('../libexec/launchers.cjs');
const base=fs.mkdtempSync(path.join(os.tmpdir(),'sms-vfox-launchers-'));
try {
  const root=path.join(base,"install ' space"),bin=path.join(root,'bin'),app="client ' folder",runtime=path.join(base,"recorded ' node"),active=path.join(base,'active-bin');
  fs.mkdirSync(bin,{recursive:true});fs.mkdirSync(active);
  fs.mkdirSync(path.join(root,app,'src'),{recursive:true});fs.mkdirSync(path.join(root,'.planner-install'));
  fs.symlinkSync(process.execPath,runtime);fs.symlinkSync('/usr/bin/dirname',path.join(active,'dirname'));
  const node=path.join(active,'node');fs.writeFileSync(node,'#!/bin/sh\nexit 29\n',{mode:0o755});
  fs.writeFileSync(path.join(root,app,'src/cli.js'),'console.log(JSON.stringify({args:process.argv.slice(2),node:process.version}));\n');
  fs.writeFileSync(path.join(root,'.planner-install/smoke.cjs'),'console.log(JSON.stringify({server:process.argv[2],paid:process.env.SOCIALMEDIASCRAPER_ENABLE_PAID_REQUESTS,budget:process.env.SOCIALMEDIASCRAPER_PROCESS_BUDGET_USD}));\n');
  const outputs=render(runtime,app),server=path.join(bin,'socialmediascraper-mcp'),check=path.join(bin,'socialmediascraper-mcp-check');
  fs.writeFileSync(server,outputs.server,{mode:0o755});fs.writeFileSync(check,outputs.check,{mode:0o755});
  const args=['synthetic_雪 spaces','semi;literal','$literal'];
  const run=(file,args=[])=>spawnSync(file,args,{env:{PATH:active,SOCIALMEDIASCRAPER_ENABLE_PAID_REQUESTS:'true',SOCIALMEDIASCRAPER_PROCESS_BUDGET_USD:'99'},encoding:'utf8'});
  let r=run(server,args);assert.equal(r.status,0,r.stderr);assert.deepEqual(JSON.parse(r.stdout).args,args);
  r=run(check);assert.equal(r.status,0,r.stderr);assert.deepEqual(JSON.parse(r.stdout),{server,paid:'false',budget:'0'});
  fs.unlinkSync(runtime);fs.unlinkSync(node);fs.symlinkSync(process.execPath,node);
  r=run(server,args);assert.equal(r.status,0,r.stderr);assert.deepEqual(JSON.parse(r.stdout).args,args);
  r=run(check);assert.equal(r.status,0,r.stderr);assert.deepEqual(JSON.parse(r.stdout),{server,paid:'false',budget:'0'});
  fs.unlinkSync(node);r=run(server);assert.equal(r.status,127);assert.match(r.stderr,/activate Node >=20/);
  fs.writeFileSync(node,'#!/bin/sh\nexit 42\n',{mode:0o755});r=run(server);assert.equal(r.status,42);assert.equal(r.stdout,'');
  console.log('VFOX_LAUNCHER_SYNTHETIC_6_SCENARIOS_OK pinnedPreference=2 fallbackAfterRemoval=2 missingNode=1 failedFallback=1 providerCalls=0');
} finally { assert.ok(path.basename(base).startsWith('sms-vfox-launchers-'));fs.rmSync(base,{recursive:true,force:true}); }
