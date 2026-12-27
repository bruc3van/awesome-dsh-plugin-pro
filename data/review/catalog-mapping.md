# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-27。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **48**
- 待裁决总计 / total review: **48**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（48）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [LINNoot/dsh-co-pet](https://github.com/LINNoot/dsh-co-pet) | 2 | no install command extracted; no package.json | dsh plugin --profile web add &lt;本仓库路径&gt;/plugin |
| [jonah791/dsh-longhorizon](https://github.com/jonah791/dsh-longhorizon) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-model-test](https://github.com/jonah791/dsh-model-test) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-plugin-forge](https://github.com/jonah791/dsh-plugin-forge) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-preset-ops](https://github.com/jonah791/dsh-preset-ops) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-project-orientation](https://github.com/jonah791/dsh-project-orientation) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-project-state](https://github.com/jonah791/dsh-project-state) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-reze-render](https://github.com/jonah791/dsh-reze-render) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add link:&lt;path&gt;/dsh-reze-render |
| [jonah791/dsh-search-pro](https://github.com/jonah791/dsh-search-pro) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-semantic-docs](https://github.com/jonah791/dsh-semantic-docs) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-skill-router](https://github.com/jonah791/dsh-skill-router) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-task-journal](https://github.com/jonah791/dsh-task-journal) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonascarv/dsh-plugins](https://github.com/jonascarv/dsh-plugins) | 0 | no install command extracted; no package.json |  |
| [joymitu/xuyi-memory-release](https://github.com/joymitu/xuyi-memory-release) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add "/绝对路径/dsh-xuyi-memory-1.0.6.tgz" |
| [julian0zzx/ai-novelist](https://github.com/julian0zzx/ai-novelist) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add -w "$(pwd)/packages/novelist-bundle" |
| [junchaomo/dsh-traffic-counter-downloads](https://github.com/junchaomo/dsh-traffic-counter-downloads) | 0 | no install command extracted; no package.json |  |
| [jungu123154/dsh-douyin-agent](https://github.com/jungu123154/dsh-douyin-agent) | 0 | no install command extracted; no package.json |  |
| [jusspound-netizen/dsh-plugin-scanner](https://github.com/jusspound-netizen/dsh-plugin-scanner) | 0 | no install command extracted; no package.json |  |
| [jusspound-netizen/dsh-token-optimizer](https://github.com/jusspound-netizen/dsh-token-optimizer) | 0 | no install command extracted; no package.json |  |
| [jxboop/dsh-game](https://github.com/jxboop/dsh-game) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [kakassq/AiBench](https://github.com/kakassq/AiBench) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [KamiYA7/dsh-shot-ask](https://github.com/KamiYA7/dsh-shot-ask) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add &lt;路径&gt;\\dsh-shot-ask |
| [Kanzhenijuede/aurabot-mod-douyin-chat](https://github.com/Kanzhenijuede/aurabot-mod-douyin-chat) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [kbaynes/dsh-exploration-kit](https://github.com/kbaynes/dsh-exploration-kit) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile kitdemo add link:$PWD/kit-plugins |
| [kcufow/harness_project](https://github.com/kcufow/harness_project) | 0 | no install command extracted; package.json declares no dsh bundle | npx @deepseek-ai/dsh plugin --profile web add ./dangerous-op-precheck-0.1.1.tgz |
| [kelingfeng9/dshcj](https://github.com/kelingfeng9/dshcj) | 0 | no install command extracted; no package.json |  |
| [kelvinxuande/dsh-apps](https://github.com/kelvinxuande/dsh-apps) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [kevin-forge/dsh-plugins](https://github.com/kevin-forge/dsh-plugins) | 0 | unsupported source url:git+https://github.com/kevin-forge/dsh-plugins.git#path:/packages/dsh-demo; package.json declares no dsh bundle | dsh plugin --profile web add &lt;npm包名&gt; |
| [keyanc76/dsh-token-console](https://github.com/keyanc76/dsh-token-console) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [keycapai/dsh-prompt-aio](https://github.com/keycapai/dsh-prompt-aio) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [kezi000/dsh-plugin-win-control](https://github.com/kezi000/dsh-plugin-win-control) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [KhalidAlnujaidi/mr-meeseeks](https://github.com/KhalidAlnujaidi/mr-meeseeks) | 0 | no install command extracted; no package.json |  |
| [kinyokun/dsh-web-gzip](https://github.com/kinyokun/dsh-web-gzip) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [kipozannaki/DSH-Headroom-Plugin](https://github.com/kipozannaki/DSH-Headroom-Plugin) | 0 | no install command extracted; no package.json |  |
| [KleinBlue60/dsh-workbench-foundation](https://github.com/KleinBlue60/dsh-workbench-foundation) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add link:D:/项目文件/antigravity/工作台/工作台基座/packages/dsh-gateway |
| [kleinklein0824/dsh-obsidian-quote](https://github.com/kleinklein0824/dsh-obsidian-quote) | 0 | unsupported source url:https://github.com/kleinklein0824/dsh-obsidian-quote/releases/download/0.2.10/dsh-obsidian-quote-panel-0.7.0.tgz; no package.json | dsh plugin --profile web add https://github.com/kleinklein0824/dsh-obsidian-quote/releases/download/0.2.10/dsh-obsidian-quote-panel-0.7.0.tgz |
| [kolezka/agent-fleet](https://github.com/kolezka/agent-fleet) | 0 | no install command extracted; no package.json | dsh plugin --profile web add file:/absolute/path/to/agent-fleet/dsh |
| [kolezka/block-docs](https://github.com/kolezka/block-docs) | 0 | no install command extracted; no package.json | dsh plugin add ./dsh |
| [kolezka/claude-agents-def](https://github.com/kolezka/claude-agents-def) | 0 | no install command extracted; no package.json |  |
| [kolezka/claude-stealth-search-plugin](https://github.com/kolezka/claude-stealth-search-plugin) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add "file:$PWD/dsh" |
| [kolezka/design-studio](https://github.com/kolezka/design-studio) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [kolezka/docify](https://github.com/kolezka/docify) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [kolezka/repo-intel](https://github.com/kolezka/repo-intel) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;profile&gt; add file:/abs/path/to/repo-intel/dsh |
| [kovey/dsh-engineering-suite](https://github.com/kovey/dsh-engineering-suite) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;name&gt; add &lt;包路径&gt; 挂载（脚本做的是同一件事）。 |
| [KristoffLiu/dsh-advisor](https://github.com/KristoffLiu/dsh-advisor) | 0 | no install command extracted; no package.json |  |
| [KshineKX/the-herta-atelier](https://github.com/KshineKX/the-herta-atelier) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [ksmord/dsh-shadcn-ui](https://github.com/ksmord/dsh-shadcn-ui) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add ，不用 plugin_manager install_bundle 。 |
| [kun111-web/dsh-youhua](https://github.com/kun111-web/dsh-youhua) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add '&lt;新版 .tgz 下载地址&gt;' 原位替换，再重启核对版本。使用已下载的文件时，将下载地址替换为文件的完整路径。 |

