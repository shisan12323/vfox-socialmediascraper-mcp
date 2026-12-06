# SocialMediaScraper MCP — vfox plugin

Original MIT vfox installation glue for the existing [SocialMediaScraper](https://socialmediascraper.org/) Node stdio MCP client. Plugin **0.1.2** fixes launchers after the Node binary used during installation is removed; source validation is recorded below. [Published ZIP run47601287002](https://github.com/shisan12323/vfox-socialmediascraper-mcp/actions/runs/47601287002) passed actual install/select/exec from the public0.1.2 ZIP, original13 source/8dependencies/license/lock checks, same-client0.1.1 reinstall with the original18 assertions repeated, and uninstall/plugin remove on Ubuntu24.04amd64/vfox1.1.0/Node22.23.5/npm12.2.2. Node24 migration is covered by the separate source test above, not claimed repeated in this published-ZIP run. The immutable ZIP README retains its pre-public-validation stage; these online notes record the completed result. Historical plugin0.1.0/0.1.1 results remain below. [Official registry PR58](https://github.com/version-fox/vfox-plugins/pull/58) was merged on2026-12-04. The original official short name now adds and installs successfully, but its current source pointer still references plugin0.1.1 until the manifest-maintenance change is accepted and refreshed. Use the explicit0.1.2 release URL below for the fix. AI-assisted preparation, review and automated testing are disclosed; no human/security certification is claimed.

## Prerequisites and installation

**Linux, vfox>=1.1.0, existing Node>=20 and npm.** The plugin does not install Node. Windows and macOS are deliberately rejected by this version. Initialize only the current shell, then install the actual published plugin:

```sh
eval "$(vfox activate bash)"
vfox add --source https://github.com/shisan12323/vfox-socialmediascraper-mcp/releases/download/v0.1.2/vfox-socialmediascraper-mcp_0.1.2.zip
vfox install socialmediascraper-mcp@0.1.1
vfox use --project socialmediascraper-mcp@0.1.1
vfox exec socialmediascraper-mcp@0.1.1 -- socialmediascraper-mcp-check
```

For an existing installation, updating plugin code alone does not rewrite an already installed0.1.1 launcher. After the0.1.2 plugin has been installed/updated, use `vfox install --reinstall socialmediascraper-mcp@0.1.1` with an active Node>=20/npm to regenerate that installation. The official manifest-maintenance change is separate; do not assume `vfox update` already retrieves0.1.2.

The project-selection command writes that project's vfox version configuration. No global shell-profile edit is required for these steps. Plugin0.1.2, payload development archive0.1.1 and unchanged protocol `serverInfo.version`0.1.0 are distinct versions.

The installed `socialmediascraper-mcp` is an MCP stdin/stdout server, not an interactive help-screen command or hosted endpoint. Configure a compatible MCP client to launch `vfox exec socialmediascraper-mcp@0.1.1 -- socialmediascraper-mcp`. GUI-host configuration has not been tested.

## Developer workflow

Four actual MCP tools are preserved: `search_operations`, `inspect_operation`, `preview_request`, `execute_request`. The payload contains a **dated197-operation catalog**, not a current-provider synchronization guarantee.

For synthetic, keyless input, call `search_operations` with `{"query":"instagram profile","limit":3}`, inspect one returned operation and give its required parameters to `preview_request`. These results are catalog/request-plan metadata, not fabricated live provider responses. [20 scenario guides](https://github.com/aistudio12/socialmediascraper-mcp/blob/724ae6103d7f12b5212e3e60ad5399f2b64fd36e/docs/skills/index.md) provide fuller installation/schema/input examples.

The auxiliary `socialmediascraper-mcp-check` runs the original18 stdio assertions with synthetic inputs and paid execution forced off. Its unchanged historical marker includes `HOMEBREW`; no Homebrew is used by this plugin.

## Costs, integrity and limits

The MIT adapter is free software. [Real social-data execution](https://socialmediascraper.org/docs/) is a **separate paid service**, disabled by default. It requires the operator's own provider account/key, prepaid access, explicit opt-in, applicable price confirmation and positive process budget. A process budget is not an account-level billing cap. No account/key/credits are included. Verify current provider schemas/prices before opting in.

vfox verifies both fixed source-resource SHA256 values. Installation then checks the original immutable lock/test hashes, retains the verified shrinkwrap and copies the same bytes as package-lock.json for npm12. Production dependency installation disables lifecycle scripts, uses separate task-local npm configuration/cache and checks lock equality. The installer does not globally install the application with npm. It downloads public source/dependencies, so this is not an offline installer or kernel sandbox.

Unsupported OS/version, missing Node/npm, source hash mismatch, changed locks and npm failure cause explicit failure. Original source and dependency license files are retained. No provider/model/paid data calls or real-user payloads were used in testing.

## Plugin0.1.2: removed Node runtime

Both installed launchers retain the original executable while it remains executable. If it has been removed, they resolve `node` from the current PATH and require Node>=20. A missing or failed fallback stops explicitly; the plugin does not install another Node, change your shell profiles or enable paid data execution. Quoted installation/runtime paths and Unicode arguments remain literal. The check command still forces paid execution off and process budget0.

When using multiple SDKs, confirm `command -v node` in the actual launch context. A nested `vfox exec` can reselect PATH; an outer `node --version` alone does not prove the MCP process used that version. The tests below assert the original MCP runtime marker itself.

- [Full source run47599365583](https://github.com/shisan12323/vfox-socialmediascraper-mcp/actions/runs/47599365583), source7741ea900d260ab6521b5bfa48e9890af3a14f30, passed native hooks, six synthetic launcher scenarios, npm10.9.9/12.2.2 actual install/select/exec, original13 source/8dependency/license/lock checks, the original18 stdio assertions, and native uninstall/remove on Ubuntu24.04amd64/vfox1.1.0/Node22.23.5. It also repeated the120-second SIGKILL npm-child fixture; this is still not a whole-installer/process-tree timeout guarantee.
- That run successfully used the official plugin short name, then reproduced old plugin0.1.1's exit127 after removing the real vfox-managed installation Node. The fixed source fell back to another PATH Node22.23.5. Its task name mentioned Node24, but its actual MCP marker did not; that task label is not used as Node24 evidence.
- [Explicit managed-Node migration run47600456528](https://github.com/shisan12323/vfox-socialmediascraper-mcp/actions/runs/47600456528), source5958fb7a1e57ed67929889136a1c917c04bac4b3, corrected only the workflow launch context. The recorded Node22.23.5 binary was truly uninstalled, and the installed check/server were launched directly within vfox's Node24.23.0 context. The test required the original marker `HOMEBREW_MCP_PREVIEW_OK checks=18 node=24.23.0 providerKeys=0 paidCalls=0`, reproduced the old release's failure, and passed the fixed source plus client/runtime uninstall/remove. Runtime installer/launcher bytes did not change between these two source tests.

The same original18 assertions are repeated across contexts, not new sets of distinct tests. The six local synthetic launcher cases are separate from real vfox installation and managed-runtime migration. Only the stated Ubuntu amd64 contexts are verified; other Node versions/OS/architectures, GUI hosts, cancellation, live providers and account-level spending enforcement are not claimed tested. Plugin0.1.2 still installs the unchanged payload0.1.1/protocol serverInfo0.1.0/dated197 catalog.

## Historical plugin0.1.0 verification

- [Source installation47060652107](https://github.com/shisan12323/vfox-socialmediascraper-mcp/actions/runs/47060652107), exact runtime source44c9ffd9700c2d1b0361486bfea7e90fcc54a29b: Ubuntu24.04amd64/vfox1.1.0/Node22.23.5, npm10.9.9 and12.2.2. Both passed native hook tests, public plugin add/install/project selection/exec,13 original source hashes, eight dependency versions/license texts, both lock filenames/equality,18 real stdio assertions, uninstall and plugin removal.
- [Published ZIP installation47061292721](https://github.com/shisan12323/vfox-socialmediascraper-mcp/actions/runs/47061292721), documentation/workflow sourcea446866adc06af543b1a1c06b706a25ac0e3b548: the historical plugin0.1.0 public release URL passed the same native installation/installed-artifact/MCP/uninstall checks under npm12.2.2. Runtime hooks/glue are byte-identical to the source-tested version.
- The three public [release assets](https://github.com/shisan12323/vfox-socialmediascraper-mcp/releases/tag/v0.1.0) were anonymously downloaded and matched local bytes and GitHub SHA256 digests. Assets are immutable; release notes and this online README provide post-release validation evidence.

These are the same18 cases repeated, not36 or more distinct cases. Six local Node-VM failure guards are separate from real installation evidence. Only Ubuntu Linux amd64 was tested, not other architectures/distributions, Windows/macOS, GUI/hosted OAuth or current paid-provider contracts.

Historical source runs47057686972 (metadata HTTP429 before install) and47060239897 (installation succeeded but CI omitted normal shell initialization before project selection) remain public. They are not relabeled green. Source publication, runtime verification, upstream request, merge/index publication and database storage are separate states.

## Removal

```sh
vfox uninstall socialmediascraper-mcp@0.1.1
vfox remove --yes socialmediascraper-mcp
```

[Homepage](https://socialmediascraper.org/) · [Current API documentation](https://socialmediascraper.org/docs/)


## npm child timeout maintenance

Plugin 0.1.1 keeps the client archive 0.1.1 and protocol serverInfo 0.1.0 unchanged. The npm dependency-install child has a 120-second timeout with SIGKILL, so a child that ignores SIGTERM cannot indefinitely hold this phase open. This is not a timeout guarantee for downloads or the entire installation. A failed dependency install does not publish either launcher. Source verification is gated on run47076095104 (exact source33b0cda9dba3664b61700842de58dc0472fd7fb8). Its two native installation jobs cover npm10.9.9/12.2.2 with the same18 stdio assertions repeated, source13/dependencies8/license/lock equality and native uninstall. The separate hard-timeout job executes the real installer against a synthetic npm process that handles SIGTERM without exiting; no registry or provider requests occur in that failure fixture. [Published plugin0.1.1 ZIP run47076756526](https://github.com/shisan12323/vfox-socialmediascraper-mcp/actions/runs/47076756526), documentation/workflow source789b81ff8195b517708e465657d45e58a55b7adf, passed actual native installation, the same18 stdio/source13/dependencies8/license/lock checks and uninstall/remove with npm12.2.2. The timeout fixture elapsed120110ms, left no launcher or surviving synthetic npm; this is one real Linux process fixture, not a general process-tree timeout guarantee. The three new assets were anonymously downloaded and matched bytes and GitHub digests. The original registry request is maintained separately and is not an index/merge claim. Immutable ZIP README describes its pre-public-test stage; this online README and release notes record the subsequent published-URL verification.
