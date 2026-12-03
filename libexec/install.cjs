// Original MIT installation glue; no provider data requests.
'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const {spawnSync} = require('node:child_process');
const assert = require('node:assert/strict');
assert.equal(process.platform, 'linux', 'This plugin version supports Linux only');
assert.ok(Number(process.versions.node.split('.')[0]) >= 20, 'Existing Node >=20 required');
const root = fs.realpathSync(process.argv[2]);
const metadata = fs.realpathSync(process.argv[3]);
function find(dir, suffix, depth=0) {
  const out = [];
  const target = path.join(dir, suffix);
  if (fs.existsSync(target)) out.push(target);
  if (depth < 2) for (const e of fs.readdirSync(dir, {withFileTypes:true})) {
    if (e.isDirectory() && !['node_modules','.git'].includes(e.name)) out.push(...find(path.join(dir,e.name), suffix, depth+1));
  }
  return [...new Set(out)];
}
const candidates = find(root, 'src/cli.js');
assert.equal(candidates.length, 1, 'Expected one unpacked client source');
const app = path.dirname(path.dirname(candidates[0]));
const locks = find(metadata, 'examples/homebrew/npm-shrinkwrap.json');
assert.equal(locks.length, 1, 'Expected one fixed metadata lock');
const lock = fs.readFileSync(locks[0]);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
assert.equal(sha(lock),'3668fd9e3a8b40dd516329dcb7929032765f7bdc87f00fb51d0c372895a0997f');
const smoke = fs.readFileSync(path.join(path.dirname(locks[0]),'smoke.cjs'));
assert.equal(sha(smoke),'ee67d4e7e003aeb912f4c802261c9c9a1b1c4255033247529ee7df7c1798a74c');
const pkg = JSON.parse(fs.readFileSync(path.join(app,'package.json')));
assert.equal(pkg.name,'socialmediascraper-mcp');assert.equal(pkg.version,'0.1.1');
for (const name of ['npm-shrinkwrap.json','package-lock.json']) fs.writeFileSync(path.join(app,name),lock,{flag:'wx'});
const state = path.join(root,'.planner-install');fs.mkdirSync(state);
for (const name of ['userconfig','globalconfig']) fs.writeFileSync(path.join(state,name),'',{flag:'wx'});
const env = {...process.env,NPM_CONFIG_USERCONFIG:path.join(state,'userconfig'),NPM_CONFIG_GLOBALCONFIG:path.join(state,'globalconfig'),NPM_CONFIG_CACHE:path.join(state,'cache'),NODE_AUTH_TOKEN:'',NPM_TOKEN:''};
const npm = spawnSync('npm',['ci','--omit=dev','--ignore-scripts','--no-audit','--no-fund','--registry','https://registry.npmjs.org'],{cwd:app,env,stdio:'inherit',timeout:120000,killSignal:'SIGKILL'});
if (npm.error) throw npm.error;
assert.equal(npm.status,0,'Integrity-locked production dependency install failed');
for (const name of ['npm-shrinkwrap.json','package-lock.json']) assert.ok(fs.readFileSync(path.join(app,name)).equals(lock),'Lock bytes changed');
fs.rmSync(path.join(state,'cache'),{recursive:true,force:true});
fs.writeFileSync(path.join(state,'smoke.cjs'),smoke,{flag:'wx'});
const quote = s => "'"+s.replace(/'/g,"'\"'\"'")+"'";
const relative = path.relative(root,app);assert.ok(!relative.startsWith('..') && !path.isAbsolute(relative));
const bin = path.join(root,'bin');fs.mkdirSync(bin,{recursive:true});
const pre = '#!/bin/sh\nset -eu\nhere=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)\n';
fs.writeFileSync(path.join(bin,'socialmediascraper-mcp'),pre+'exec '+quote(process.execPath)+' "$here/'+(relative ? relative+'/' : '')+'src/cli.js" "$@"\n',{mode:0o755,flag:'wx'});
fs.writeFileSync(path.join(bin,'socialmediascraper-mcp-check'),pre+'export SOCIALMEDIASCRAPER_ENABLE_PAID_REQUESTS=false\nexport SOCIALMEDIASCRAPER_PROCESS_BUDGET_USD=0\nexec '+quote(process.execPath)+' "$here/.planner-install/smoke.cjs" "$here/bin/socialmediascraper-mcp"\n',{mode:0o755,flag:'wx'});
fs.writeFileSync(path.join(state,'receipt.json'),JSON.stringify({archiveVersion:'0.1.1',protocolServerInfoVersion:'0.1.0',appRelativePath:relative,node:process.version,lockSHA256:sha(lock),providerCalls:0,paidCalls:0},null,2));
console.error('VFOX_LOCKED_INSTALL_GLUE_OK originalLockPreserved=true lifecycleScripts=false');
