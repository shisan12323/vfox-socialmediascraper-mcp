// Original MIT launcher rendering. This changes no client/provider implementation.
'use strict';
const path = require('node:path');
const assert = require('node:assert/strict');
const quote = value => "'" + value.replace(/'/g, "'\"'\"'") + "'";
module.exports = function launchers(recordedNode, appRelativePath) {
  assert.ok(path.isAbsolute(recordedNode) && !recordedNode.includes('\0'));
  assert.ok(!path.isAbsolute(appRelativePath) && !appRelativePath.split(path.sep).includes('..'));
  const pre = '#!/bin/sh\nset -eu\nhere=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)\n';
  const select = 'node_bin=' + quote(recordedNode) + '\n' +
    'if [ ! -x "$node_bin" ]; then\n' +
    '  node_bin=$(command -v node || :)\n' +
    '  if [ -z "$node_bin" ]; then\n' +
    '    printf "%s\\n" "The recorded Node runtime was removed; activate Node >=20 on PATH and retry." >&2\n' +
    '    exit 127\n' +
    '  fi\n' +
    '  "$node_bin" -e ' + quote('if (Number(process.versions.node.split(".")[0]) < 20) { console.error("Active Node >=20 is required after the recorded runtime was removed."); process.exit(1); }') + '\n' +
    'fi\n';
  return {
    server: pre + select + 'exec "$node_bin" "$here"/' + quote(path.join(appRelativePath, 'src/cli.js')) + ' "$@"\n',
    check: pre + 'export SOCIALMEDIASCRAPER_ENABLE_PAID_REQUESTS=false\nexport SOCIALMEDIASCRAPER_PROCESS_BUDGET_USD=0\n' + select + 'exec "$node_bin" "$here/.planner-install/smoke.cjs" "$here/bin/socialmediascraper-mcp"\n'
  };
};
