# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --apply --write-report` 生成于 2026-12-13。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **200**
- 自动补充 / auto-applied: **180**（manifest 证据 157）
- 本轮新增待裁决 / new review: **20**
- 结转待裁决 / carried forward: **0**
- 待裁决总计 / total review: **20**

## 自动补充 / Auto-applied（180）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| [YaoQC-Ai/dsh-temporal-memory](https://github.com/YaoQC-Ai/dsh-temporal-memory) | 20 | `npm:dsh-temporal-memory` | manifest@package.json (npm repository match) |
| [Swingland-coder/dsh-video-workbench](https://github.com/Swingland-coder/dsh-video-workbench) | 2 | `github:swingland-coder/dsh-video-workbench` | manifest@package.json#dsh |
| [Yotaku304/Jmcomic-tools](https://github.com/Yotaku304/Jmcomic-tools) | 2 | `github:yotaku304/jmcomic-tools` | manifest@package.json#dsh |
| [0-atom/dsh-session-delete-plus](https://github.com/0-atom/dsh-session-delete-plus) | 1 | `npm:dsh-session-delete-plus` | manifest@package.json (npm repository match) |
| [1shero/dsh-pinocchio](https://github.com/1shero/dsh-pinocchio) | 1 | `github:1shero/dsh-pinocchio` | README |
| [562855250jcf-stack/dsh-coffee-bridge](https://github.com/562855250jcf-stack/dsh-coffee-bridge) | 1 | `github:562855250jcf-stack/dsh-coffee-bridge` | manifest@package.json#dsh |
| [785Coder/dsh-mermaid-fence](https://github.com/785Coder/dsh-mermaid-fence) | 1 | `github:785Coder/dsh-mermaid-fence` | README |
| [antoinewakim/dsh-delete-chats](https://github.com/antoinewakim/dsh-delete-chats) | 1 | `github:antoinewakim/dsh-delete-chats` | manifest@package.json#dsh |
| [DDNdles/dsh-orchestrator](https://github.com/DDNdles/dsh-orchestrator) | 1 | `npm:@ddnoodles/dsh-orchestrator`<br>`npm:@ddnoodles/dsh-orchestrator` | README |
| [Magica-Chen/kicad-guided-routing](https://github.com/Magica-Chen/kicad-guided-routing) | 1 | `github:magica-chen/kicad-guided-routing` | manifest@package.json#dsh |
| [nothing-to-say-oh/dsh-winbg](https://github.com/nothing-to-say-oh/dsh-winbg) | 1 | `github:nothing-to-say-oh/dsh-winbg` | manifest@package.json#dsh |
| [Oneone12345/dsh-prompt-optimizer](https://github.com/Oneone12345/dsh-prompt-optimizer) | 1 | `github:oneone12345/dsh-prompt-optimizer` | manifest@package.json#dsh |
| [qcy-good/dsh-compact-once](https://github.com/qcy-good/dsh-compact-once) | 1 | `github:qcy-good/dsh-compact-once` | README |
| [qcy-good/dsh-session-log](https://github.com/qcy-good/dsh-session-log) | 1 | `github:qcy-good/dsh-session-log` | manifest@package.json#dsh |
| [qinmanjiang1/agent-plugin-inventory](https://github.com/qinmanjiang1/agent-plugin-inventory) | 1 | `npm:agent-plugin-inventory` | README |
| [SiveAlice/dsh-upstream-radar](https://github.com/SiveAlice/dsh-upstream-radar) | 1 | `github:sivealice/dsh-upstream-radar` | manifest@package.json#dsh |
| [TC-ai-max/dsh-model-quota](https://github.com/TC-ai-max/dsh-model-quota) | 1 | `github:tc-ai-max/dsh-model-quota` | manifest@package.json#dsh |
| [yupaoa/dsh-workspace-hide](https://github.com/yupaoa/dsh-workspace-hide) | 1 | `npm:@yupaoa/dsh-workspace-hide` | README |
| [Yyhy110421/dsh-session-doctor](https://github.com/Yyhy110421/dsh-session-doctor) | 1 | `github:yyhy110421/dsh-session-doctor` | manifest@package.json#dsh |
| [1521036689/dsh-qingzhou](https://github.com/1521036689/dsh-qingzhou) | 0 | `github:1521036689/dsh-qingzhou` | manifest@package.json#dsh |
| [666su/dsh-multi-balance](https://github.com/666su/dsh-multi-balance) | 0 | `npm:dsh-multi-balance`<br>`github:666su/dsh-multi-balance` | README |
| [6977-com/dsh-ai-security-lab](https://github.com/6977-com/dsh-ai-security-lab) | 0 | `github:6977-com/dsh-ai-security-lab` | manifest@package.json#dsh |
| [6e6e6e/dsh-simple-calc](https://github.com/6e6e6e/dsh-simple-calc) | 0 | `github:6e6e6e/dsh-simple-calc` | manifest@package.json#dsh |
| [6e6e6e/dsh-simple-quote](https://github.com/6e6e6e/dsh-simple-quote) | 0 | `github:6e6e6e/dsh-simple-quote` | manifest@package.json#dsh |
| [6nh2nkdznz-dot/dsh-context-capacity](https://github.com/6nh2nkdznz-dot/dsh-context-capacity) | 0 | `github:6nh2nkdznz-dot/dsh-context-capacity` | manifest@package.json#dsh |
| [856tangbin/context-recap](https://github.com/856tangbin/context-recap) | 0 | `github:856tangbin/context-recap` | manifest@package.json#dsh |
| [8946ben/dsh-loomTree](https://github.com/8946ben/dsh-loomTree) | 0 | `github:8946ben/dsh-loomtree` | manifest@package.json#dsh |
| [911319534/dsh-preset-bridge](https://github.com/911319534/dsh-preset-bridge) | 0 | `github:911319534/dsh-preset-bridge` | manifest@package.json#dsh |
| [9527ccccccc/dsh-xiangqi](https://github.com/9527ccccccc/dsh-xiangqi) | 0 | `github:9527ccccccc/dsh-xiangqi` | manifest@package.json#dsh |
| [a-molecule-of-ATP/dsh-bandizip](https://github.com/a-molecule-of-ATP/dsh-bandizip) | 0 | `github:a-molecule-of-atp/dsh-bandizip` | manifest@package.json#dsh |
| [a-molecule-of-ATP/dsh-ghost-download](https://github.com/a-molecule-of-ATP/dsh-ghost-download) | 0 | `github:a-molecule-of-atp/dsh-ghost-download` | manifest@package.json#dsh |
| [a-molecule-of-ATP/dsh-subagent-model-guard](https://github.com/a-molecule-of-ATP/dsh-subagent-model-guard) | 0 | `github:a-molecule-of-atp/dsh-subagent-model-guard` | manifest@package.json#dsh |
| [A-Zee029/dsh-model-palette](https://github.com/A-Zee029/dsh-model-palette) | 0 | `github:a-zee029/dsh-model-palette` | manifest@package.json#dsh |
| [a0035s/dsh-workspace-mgr](https://github.com/a0035s/dsh-workspace-mgr) | 0 | `github:a0035s/dsh-workspace-mgr` | manifest@package.json#dsh |
| [a1286743184/dsh-subagent-ops](https://github.com/a1286743184/dsh-subagent-ops) | 0 | `github:a1286743184/dsh-subagent-ops` | manifest@package.json#dsh |
| [a1286743184/dsh-workspace-dispatch](https://github.com/a1286743184/dsh-workspace-dispatch) | 0 | `github:a1286743184/dsh-workspace-dispatch` | manifest@package.json#dsh |
| [a1398394385/dsh-active-compression](https://github.com/a1398394385/dsh-active-compression) | 0 | `npm:dsh-active-compression` | README |
| [a1ertx5s/dsh-blog](https://github.com/a1ertx5s/dsh-blog) | 0 | `github:a1ertx5s/dsh-blog` | manifest@package.json#dsh |
| [a2042798096-debug/dsh-deepseek-search](https://github.com/a2042798096-debug/dsh-deepseek-search) | 0 | `github:a2042798096-debug/dsh-deepseek-search` | manifest@package.json#dsh |
| [a3025sdf/dsh-pathmap](https://github.com/a3025sdf/dsh-pathmap) | 0 | `github:a3025sdf/dsh-pathmap` | manifest@package.json#dsh |
| [a3025sdf/dsh-pathmap-panel](https://github.com/a3025sdf/dsh-pathmap-panel) | 0 | `github:a3025sdf/dsh-pathmap-panel` | manifest@package.json#dsh |
| [a30300/dsh-infinite-context-orchestrator](https://github.com/a30300/dsh-infinite-context-orchestrator) | 0 | `github:a30300/dsh-infinite-context-orchestrator` | manifest@package.json#dsh |
| [a3079566007-pixel/dsh-forage](https://github.com/a3079566007-pixel/dsh-forage) | 0 | `github:a3079566007-pixel/dsh-forage` | manifest@package.json#dsh |
| [a348579184/dsh-report-auditor](https://github.com/a348579184/dsh-report-auditor) | 0 | `github:a348579184/dsh-report-auditor` | manifest@package.json#dsh |
| [a404670637-ch/dsh-session-prompt](https://github.com/a404670637-ch/dsh-session-prompt) | 0 | `github:a404670637-ch/dsh-session-prompt` | manifest@package.json#dsh |
| [a4223091/dsh-memory-book](https://github.com/a4223091/dsh-memory-book) | 0 | `npm:dsh-memory-book` | manifest@package.json (npm repository match) |
| [a5899/dsh-lan-peers](https://github.com/a5899/dsh-lan-peers) | 0 | `github:a5899/dsh-lan-peers` | manifest@package.json#dsh |
| [a643036114-sys/dsh-whale-pet](https://github.com/a643036114-sys/dsh-whale-pet) | 0 | `github:a643036114-sys/dsh-whale-pet` | manifest@package.json#dsh |
| [a792883583/dsh-smart-reminder](https://github.com/a792883583/dsh-smart-reminder) | 0 | `npm:dsh-smart-reminder` | manifest@package.json (npm repository match) |
| [a8848a1/dsh-affinity](https://github.com/a8848a1/dsh-affinity) | 0 | `github:a8848a1/dsh-affinity` | manifest@package.json#dsh |
| [a88le/dsh-keepawake](https://github.com/a88le/dsh-keepawake) | 0 | `github:a88le/dsh-keepawake` | README |
| [aa0330/Pixel-Clock](https://github.com/aa0330/Pixel-Clock) | 0 | `github:aa0330/pixel-clock` | manifest@package.json#dsh |
| [AA1AAAOQ/dsh-beginner-mode](https://github.com/AA1AAAOQ/dsh-beginner-mode) | 0 | `github:aa1aaaoq/dsh-beginner-mode` | manifest@package.json#dsh |
| [aaaLittleCloud/dsh-loan-cal](https://github.com/aaaLittleCloud/dsh-loan-cal) | 0 | `npm:dsh-loan-cal` | manifest@package.json (npm repository match) |
| [aaalog/dsh-chat-bridge](https://github.com/aaalog/dsh-chat-bridge) | 0 | `github:aaalog/dsh-chat-bridge` | manifest@package.json#dsh |
| [aaron999-h/dsh-screenshot](https://github.com/aaron999-h/dsh-screenshot) | 0 | `github:aaron999-h/dsh-screenshot` | manifest@package.json#dsh |
| [aarondyl/dsh-desktop-pet](https://github.com/aarondyl/dsh-desktop-pet) | 0 | `github:aarondyl/dsh-desktop-pet` | manifest@package.json#dsh |
| [AAxium/dsh-usage](https://github.com/AAxium/dsh-usage) | 0 | `github:aaxium/dsh-usage` | manifest@package.json#dsh |
| [aazh2026/dsh-specgate](https://github.com/aazh2026/dsh-specgate) | 0 | `github:aazh2026/dsh-specgate` | README |
| [abangbang/dsh-delete-chat](https://github.com/abangbang/dsh-delete-chat) | 0 | `github:abangbang/dsh-delete-chat` | manifest@package.json#dsh |
| [ABC144321/dsh-grok-bot](https://github.com/ABC144321/dsh-grok-bot) | 0 | `github:abc144321/dsh-grok-bot` | manifest@package.json#dsh |
| [abc3147342582-ship-it/dsh-quote-bookmarks](https://github.com/abc3147342582-ship-it/dsh-quote-bookmarks) | 0 | `github:abc3147342582-ship-it/dsh-quote-bookmarks` | README |
| [ABccgh/dsh-ck3-mod-dev](https://github.com/ABccgh/dsh-ck3-mod-dev) | 0 | `github:abccgh/dsh-ck3-mod-dev` | manifest@package.json#dsh |
| [ABccgh/dsh-input](https://github.com/ABccgh/dsh-input) | 0 | `github:abccgh/dsh-input` | manifest@package.json#dsh |
| [abcd753951-gg/dsh-claude-mode](https://github.com/abcd753951-gg/dsh-claude-mode) | 0 | `github:abcd753951-gg/dsh-claude-mode` | manifest@package.json#dsh |
| [abdelhamiderrahmouni/dsh-plugin-dev-manager](https://github.com/abdelhamiderrahmouni/dsh-plugin-dev-manager) | 0 | `github:abdelhamiderrahmouni/dsh-plugin-dev-manager` | manifest@package.json#dsh |
| [abdounasser202/dsh-deepseek-budget](https://github.com/abdounasser202/dsh-deepseek-budget) | 0 | `github:abdounasser202/dsh-deepseek-budget` | manifest@package.json#dsh |
| [abogitoff/fuxux-claude-plugin](https://github.com/abogitoff/fuxux-claude-plugin) | 0 | `github:abogitoff/fuxux-claude-plugin#path:/plugins/dsh-fuxux` | README |
| [abraxasLi/dsh-desktop-capsule](https://github.com/abraxasLi/dsh-desktop-capsule) | 0 | `github:abraxasli/dsh-desktop-capsule` | manifest@package.json#dsh |
| [abworks-dev/dsh-hooks](https://github.com/abworks-dev/dsh-hooks) | 0 | `github:abworks-dev/dsh-hooks` | manifest@package.json#dsh |
| [acae2w3/dsh-soviet-console](https://github.com/acae2w3/dsh-soviet-console) | 0 | `github:acae2w3/dsh-soviet-console` | manifest@package.json#dsh |
| [accoutmissing/dsh-codex-workbench](https://github.com/accoutmissing/dsh-codex-workbench) | 0 | `github:accoutmissing/dsh-codex-workbench` | manifest@package.json#dsh |
| [accoutmissing/dsh-feishu-board](https://github.com/accoutmissing/dsh-feishu-board) | 0 | `github:accoutmissing/dsh-feishu-board` | manifest@package.json#dsh |
| [accoutmissing/dsh-herdr](https://github.com/accoutmissing/dsh-herdr) | 0 | `github:accoutmissing/dsh-herdr` | manifest@package.json#dsh |
| [accoutmissing/dsh-material-cards](https://github.com/accoutmissing/dsh-material-cards) | 0 | `github:accoutmissing/dsh-material-cards` | manifest@package.json#dsh |
| [accoutmissing/dsh-restart-button](https://github.com/accoutmissing/dsh-restart-button) | 0 | `github:accoutmissing/dsh-restart-button` | manifest@package.json#dsh |
| [accoutmissing/dsh-visual-mcp](https://github.com/accoutmissing/dsh-visual-mcp) | 0 | `github:accoutmissing/dsh-visual-mcp` | manifest@package.json#dsh |
| [ace202321-cloud/dsh-agent-chat](https://github.com/ace202321-cloud/dsh-agent-chat) | 0 | `github:ace202321-cloud/dsh-agent-chat` | manifest@package.json#dsh |
| [achievejia/session-title-summary](https://github.com/achievejia/session-title-summary) | 0 | `npm:dsh-session-title-summary` | manifest@package.json (npm repository match) |
| [Activer007/solar-odyssey-dsh](https://github.com/Activer007/solar-odyssey-dsh) | 0 | `github:activer007/solar-odyssey-dsh` | manifest@package.json#dsh |
| [adamcjm/dsh-genui-bugfix](https://github.com/adamcjm/dsh-genui-bugfix) | 0 | `npm:@adamcjm/dsh-genui-bugfix` | manifest@package.json (npm repository match) |
| [adcgesdad/dsh-blob-download](https://github.com/adcgesdad/dsh-blob-download) | 0 | `github:adcgesdad/dsh-blob-download` | manifest@package.json#dsh |
| [AdekSisn215/dsh-openrouter-quota](https://github.com/AdekSisn215/dsh-openrouter-quota) | 0 | `github:adeksisn215/dsh-openrouter-quota` | manifest@package.json#dsh |
| [ADkun/dsh-anysearch-fallback](https://github.com/ADkun/dsh-anysearch-fallback) | 0 | `github:adkun/dsh-anysearch-fallback` | manifest@package.json#dsh |
| [ADkun/dsh-anysearch-key-mgm](https://github.com/ADkun/dsh-anysearch-key-mgm) | 0 | `github:adkun/dsh-anysearch-key-mgm` | manifest@package.json#dsh |
| [ADkun/dsh-git-bash](https://github.com/ADkun/dsh-git-bash) | 0 | `github:adkun/dsh-git-bash` | manifest@package.json#dsh |
| [ADkun/dsh-maximize](https://github.com/ADkun/dsh-maximize) | 0 | `github:adkun/dsh-maximize` | manifest@package.json#dsh |
| [admiremaozhuxi/dsh-steamtools](https://github.com/admiremaozhuxi/dsh-steamtools) | 0 | `github:admiremaozhuxi/dsh-steamtools` | manifest@package.json#dsh |
| [Adrenaline036/MAGI](https://github.com/Adrenaline036/MAGI) | 0 | `github:adrenaline036/magi` | manifest@package.json#dsh |
| [adrian-atlas/dsh-avatar-balance](https://github.com/adrian-atlas/dsh-avatar-balance) | 0 | `github:adrian-atlas/dsh-avatar-balance` | manifest@package.json#dsh |
| [adrianzeng/dsh-plugin-scratchpad](https://github.com/adrianzeng/dsh-plugin-scratchpad) | 0 | `github:adrianzeng/dsh-plugin-scratchpad` | manifest@package.json#dsh |
| [adsorgcn/dsh-plugin-media-timeline](https://github.com/adsorgcn/dsh-plugin-media-timeline) | 0 | `npm:dsh-plugin-media-timeline` | README |
| [adsorgcn/dsh-plugin-seo](https://github.com/adsorgcn/dsh-plugin-seo) | 0 | `npm:dsh-plugin-seo` | README |
| [advance-lion/dsh-history-plugin](https://github.com/advance-lion/dsh-history-plugin) | 0 | `github:advance-lion/dsh-history-plugin` | manifest@package.json#dsh |
| [advance-lion/dsh-lan-link](https://github.com/advance-lion/dsh-lan-link) | 0 | `github:advance-lion/dsh-lan-link` | manifest@package.json#dsh |
| [aeonsscope/dsh-fellowmoon-theme](https://github.com/aeonsscope/dsh-fellowmoon-theme) | 0 | `github:aeonsscope/dsh-fellowmoon-theme` | manifest@package.json#dsh |
| [Aeroflot2021/dsh-chat-cleanup](https://github.com/Aeroflot2021/dsh-chat-cleanup) | 0 | `github:aeroflot2021/dsh-chat-cleanup` | manifest@package.json#dsh |
| [aestheticses/k-boost-cmyk](https://github.com/aestheticses/k-boost-cmyk) | 0 | `github:aestheticses/k-boost-cmyk` | manifest@package.json#dsh |
| [AFGSMSI/dsh-plugin-wechat-mp](https://github.com/AFGSMSI/dsh-plugin-wechat-mp) | 0 | `github:AFGSMSI/dsh-plugin-wechat-mp` | README |
| [agenius666/dsh-ai-database-assistant](https://github.com/agenius666/dsh-ai-database-assistant) | 0 | `npm:@agenius/dsh-ai-database-assistant` | manifest@package.json (npm repository match) |
| [ags-neto/dsh-status-telemetry](https://github.com/ags-neto/dsh-status-telemetry) | 0 | `github:ags-neto/dsh-status-telemetry` | manifest@package.json#dsh |
| [ahhTou/dsh-mcp-bridge](https://github.com/ahhTou/dsh-mcp-bridge) | 0 | `github:ahhtou/dsh-mcp-bridge` | manifest@package.json#dsh |
| [Ahjol-XDN/dsh-tts-baidu](https://github.com/Ahjol-XDN/dsh-tts-baidu) | 0 | `github:ahjol-xdn/dsh-tts-baidu` | manifest@package.json#dsh |
| [ahmedtohamy1/dsh-commandcode-deepseek](https://github.com/ahmedtohamy1/dsh-commandcode-deepseek) | 0 | `github:ahmedtohamy1/dsh-commandcode-deepseek` | manifest@package.json#dsh |
| [ai-workspace-lab/dsh-connectors](https://github.com/ai-workspace-lab/dsh-connectors) | 0 | `github:ai-workspace-lab/dsh-connectors` | manifest@package.json#dsh |
| [ai-workspace-lab/dsh-workbench-analytics](https://github.com/ai-workspace-lab/dsh-workbench-analytics) | 0 | `github:ai-workspace-lab/dsh-workbench-analytics` | manifest@package.json#dsh |
| [Aiasti/dsh-amdl-suite](https://github.com/Aiasti/dsh-amdl-suite) | 0 | `github:aiasti/dsh-amdl-suite` | manifest@package.json#dsh |
| [AidenX0704/dsh-mcp](https://github.com/AidenX0704/dsh-mcp) | 0 | `github:aidenx0704/dsh-mcp` | manifest@package.json#dsh |
| [ailixiya24865-alt/dsh-jellyfish-theme](https://github.com/ailixiya24865-alt/dsh-jellyfish-theme) | 0 | `github:ailixiya24865-alt/dsh-jellyfish-theme` | manifest@package.json#dsh |
| [AiLunSin/dsh-reasoning-audit](https://github.com/AiLunSin/dsh-reasoning-audit) | 0 | `github:ailunsin/dsh-reasoning-audit` | manifest@package.json#dsh |
| [aimedweboff-ai/dsh-balance-strip](https://github.com/aimedweboff-ai/dsh-balance-strip) | 0 | `github:aimedweboff-ai/dsh-balance-strip` | manifest@package.json#dsh |
| [Aimer779/dsh-xiaoyaoyou](https://github.com/Aimer779/dsh-xiaoyaoyou) | 0 | `github:aimer779/dsh-xiaoyaoyou` | manifest@package.json#dsh |
| [airfloats/dsh-context-selector](https://github.com/airfloats/dsh-context-selector) | 0 | `github:airfloats/dsh-context-selector` | manifest@package.json#dsh |
| [aiShuiJiaoDeXioShou/dsh-chat-dock](https://github.com/aiShuiJiaoDeXioShou/dsh-chat-dock) | 0 | `github:aishuijiaodexioshou/dsh-chat-dock` | manifest@package.json#dsh |
| [aizhawai/dsh-session-cost-foraliyun](https://github.com/aizhawai/dsh-session-cost-foraliyun) | 0 | `github:aizhawai/dsh-session-cost-foraliyun` | manifest@package.json#dsh |
| [Ajiu-yo/dsh-trae-bridge](https://github.com/Ajiu-yo/dsh-trae-bridge) | 0 | `github:ajiu-yo/dsh-trae-bridge` | manifest@package.json#dsh |
| [AJYDX-swj/dsh-deepseek-web-dock](https://github.com/AJYDX-swj/dsh-deepseek-web-dock) | 0 | `github:ajydx-swj/dsh-deepseek-web-dock` | manifest@package.json#dsh |
| [ak471220/dsh-snowbreak-vow](https://github.com/ak471220/dsh-snowbreak-vow) | 0 | `github:ak471220/dsh-snowbreak-vow` | manifest@package.json#dsh |
| [akamuyyds/dsh-hindsight-panel](https://github.com/akamuyyds/dsh-hindsight-panel) | 0 | `github:akamuyyds/dsh-hindsight-panel` | manifest@package.json#dsh |
| [akeno6388/dsh-plugin-avalonia-mcp](https://github.com/akeno6388/dsh-plugin-avalonia-mcp) | 0 | `github:akeno6388/dsh-plugin-avalonia-mcp` | manifest@package.json#dsh |
| [akira5646/dsh-teahouse](https://github.com/akira5646/dsh-teahouse) | 0 | `github:akira5646/dsh-teahouse` | manifest@package.json#dsh |
| [akisukaro/dsh-turn-error-retry](https://github.com/akisukaro/dsh-turn-error-retry) | 0 | `github:akisukaro/dsh-turn-error-retry` | manifest@package.json#dsh |
| [akizono/dsh-settings-resize](https://github.com/akizono/dsh-settings-resize) | 0 | `github:akizono/dsh-settings-resize` | manifest@package.json#dsh |
| [akopichin/dsh-afm](https://github.com/akopichin/dsh-afm) | 0 | `github:akopichin/dsh-afm` | manifest@package.json#dsh |
| [AkotaP/dsh-mcp-glue](https://github.com/AkotaP/dsh-mcp-glue) | 0 | `github:akotap/dsh-mcp-glue` | manifest@package.json#dsh |
| [AlanQi1/zju-campus](https://github.com/AlanQi1/zju-campus) | 0 | `github:alanqi1/zju-campus` | manifest@package.json#dsh |
| [AlanWYChen/dsh-github-actions](https://github.com/AlanWYChen/dsh-github-actions) | 0 | `github:alanwychen/dsh-github-actions` | manifest@package.json#dsh |
| [Alaraby527/dsh-plan-board](https://github.com/Alaraby527/dsh-plan-board) | 0 | `github:alaraby527/dsh-plan-board` | manifest@package.json#dsh |
| [albedo-1/dsh-auto-plan-mode](https://github.com/albedo-1/dsh-auto-plan-mode) | 0 | `npm:dsh-auto-plan-mode` | manifest@package.json (npm repository match) |
| [albumsean441-lang/psyche-core](https://github.com/albumsean441-lang/psyche-core) | 0 | `github:albumsean441-lang/psyche-core` | README |
| [alei37/dsh-english-coach](https://github.com/alei37/dsh-english-coach) | 0 | `github:alei37/dsh-english-coach` | manifest@package.json#dsh |
| [alei37/dsh-lectero](https://github.com/alei37/dsh-lectero) | 0 | `github:alei37/dsh-lectero` | manifest@package.json#dsh |
| [aleksandr-ermakov/dsh-yandex-wiki](https://github.com/aleksandr-ermakov/dsh-yandex-wiki) | 0 | `github:aleksandr-ermakov/dsh-yandex-wiki` | README |
| [alexbigdic/dsh-memo-kit](https://github.com/alexbigdic/dsh-memo-kit) | 0 | `github:alexbigdic/dsh-memo-kit` | manifest@package.json#dsh |
| [alexey-marochkin/dsh-chatgpt-codex](https://github.com/alexey-marochkin/dsh-chatgpt-codex) | 0 | `npm:@devos-dsh/dsh-chatgpt-codex` | manifest@package.json (npm repository match) |
| [AlexLin0803/dsh-usage-panel](https://github.com/AlexLin0803/dsh-usage-panel) | 0 | `github:alexlin0803/dsh-usage-panel` | manifest@package.json#dsh |
| [alexz949/dsh-personal-agent](https://github.com/alexz949/dsh-personal-agent) | 0 | `npm:dsh-personal-agent` | manifest@package.json (npm repository match) |
| [alfredhuang211/dsh-configandplugin-sync](https://github.com/alfredhuang211/dsh-configandplugin-sync) | 0 | `npm:@alfredhuang211/dsh-configandplugin-sync` | README |
| [alfredhuang211/dsh-ssh-hosts](https://github.com/alfredhuang211/dsh-ssh-hosts) | 0 | `npm:@alfredhuang211/dsh-ssh-hosts` | manifest@package.json (npm repository match) |
| [alfredhuang211/dsh-tailscale](https://github.com/alfredhuang211/dsh-tailscale) | 0 | `npm:@alfredhuang211/dsh-tailscale` | manifest@package.json (npm repository match) |
| [ali-shahabi/dsh-client-ui-auto-direction](https://github.com/ali-shahabi/dsh-client-ui-auto-direction) | 0 | `github:ali-shahabi/dsh-client-ui-auto-direction` | manifest@package.json#dsh |
| [ali-shahabi/dsh-client-ui-ports](https://github.com/ali-shahabi/dsh-client-ui-ports) | 0 | `npm:dsh-client-ui-ports` | manifest@package.json (npm repository match) |
| [ali-shahabi/dsh-client-ui-vazirmatn](https://github.com/ali-shahabi/dsh-client-ui-vazirmatn) | 0 | `npm:dsh-client-ui-vazirmatn` | manifest@package.json (npm repository match) |
| [Aliax-LI/dsh-photoshop-genfill](https://github.com/Aliax-LI/dsh-photoshop-genfill) | 0 | `github:aliax-li/dsh-photoshop-genfill` | manifest@package.json#dsh |
| [Alice-P197/dsh-xiaomi-home](https://github.com/Alice-P197/dsh-xiaomi-home) | 0 | `github:alice-p197/dsh-xiaomi-home` | manifest@package.json#dsh |
| [alifirozjaei/dsh-fa-bidi](https://github.com/alifirozjaei/dsh-fa-bidi) | 0 | `github:alifirozjaei/dsh-fa-bidi` | README |
| [ALingStudio/dsh-cookie-sweep](https://github.com/ALingStudio/dsh-cookie-sweep) | 0 | `github:alingstudio/dsh-cookie-sweep` | manifest@package.json#dsh |
| [Allenyou1126/dsh-donetick-webhook](https://github.com/Allenyou1126/dsh-donetick-webhook) | 0 | `github:allenyou1126/dsh-donetick-webhook` | manifest@package.json#dsh |
| [Allenyou1126/dsh-im-adapter-milky](https://github.com/Allenyou1126/dsh-im-adapter-milky) | 0 | `github:allenyou1126/dsh-im-adapter-milky` | manifest@package.json#dsh |
| [Allenyou1126/dsh-prompt-overrides](https://github.com/Allenyou1126/dsh-prompt-overrides) | 0 | `github:allenyou1126/dsh-prompt-overrides` | manifest@package.json#dsh |
| [Allenyou1126/dsh-pwa](https://github.com/Allenyou1126/dsh-pwa) | 0 | `github:allenyou1126/dsh-pwa` | manifest@package.json#dsh |
| [AlleyRain/dsh-notifier](https://github.com/AlleyRain/dsh-notifier) | 0 | `github:alleyrain/dsh-notifier` | manifest@package.json#dsh |
| [Almost-Noob/dsh-wordx](https://github.com/Almost-Noob/dsh-wordx) | 0 | `npm:dsh-wordx`<br>`github:Almost-Noob/dsh-wordx` | README |
| [alorsss/dsh-agenda](https://github.com/alorsss/dsh-agenda) | 0 | `github:alorsss/dsh-agenda` | manifest@package.json#dsh |
| [aloscha-elk/dsh-context-panel](https://github.com/aloscha-elk/dsh-context-panel) | 0 | `npm:dsh-context-panel` | README |
| [alphaaaaa001/dsh-chloe-ding-pop](https://github.com/alphaaaaa001/dsh-chloe-ding-pop) | 0 | `github:alphaaaaa001/dsh-chloe-ding-pop` | manifest@package.json#dsh |
| [Alphazer01214/dsh-usage-dashboard](https://github.com/Alphazer01214/dsh-usage-dashboard) | 0 | `github:alphazer01214/dsh-usage-dashboard` | manifest@package.json#dsh |
| [alst123/dsh-session-delete](https://github.com/alst123/dsh-session-delete) | 0 | `github:alst123/dsh-session-delete` | manifest@package.json#dsh |
| [Altairpaca/dsh-windows-desktop](https://github.com/Altairpaca/dsh-windows-desktop) | 0 | `github:altairpaca/dsh-windows-desktop` | manifest@package.json#dsh |
| [Altermoe/dsh-onedev](https://github.com/Altermoe/dsh-onedev) | 0 | `github:altermoe/dsh-onedev` | manifest@package.json#dsh |
| [alvachhhhh/dsh-linkify](https://github.com/alvachhhhh/dsh-linkify) | 0 | `github:alvachhhhh/dsh-linkify` | manifest@package.json#dsh |
| [am87tt-sys/dsh-googledrive](https://github.com/am87tt-sys/dsh-googledrive) | 0 | `github:am87tt-sys/dsh-googledrive` | manifest@package.json#dsh |
| [amaji61/dsh-pet-extras](https://github.com/amaji61/dsh-pet-extras) | 0 | `github:amaji61/dsh-pet-extras` | manifest@package.json#dsh |
| [amazon-yu/dsh-skill-link-sentinel](https://github.com/amazon-yu/dsh-skill-link-sentinel) | 0 | `github:amazon-yu/dsh-skill-link-sentinel` | manifest@package.json#dsh |
| [amberpulse/dsh-storymine](https://github.com/amberpulse/dsh-storymine) | 0 | `github:amberpulse/dsh-storymine` | manifest@package.json#dsh |
| [AmethystLuna/dsh-model-everything](https://github.com/AmethystLuna/dsh-model-everything) | 0 | `npm:dsh-model-everything` | manifest@package.json (npm repository match) |
| [ami3go/dsh-sidebar-sysmon](https://github.com/ami3go/dsh-sidebar-sysmon) | 0 | `github:ami3go/dsh-sidebar-sysmon` | manifest@package.json#dsh |
| [AmigaMeow/dsh-asset-library](https://github.com/AmigaMeow/dsh-asset-library) | 0 | `github:amigameow/dsh-asset-library` | manifest@package.json#dsh |
| [Amir83Nasr/dsh-rastin](https://github.com/Amir83Nasr/dsh-rastin) | 0 | `npm:@amir83nasr/dsh-rastin` | manifest@package.json (npm repository match) |
| [AmirReeve/dsh-meeting-ears](https://github.com/AmirReeve/dsh-meeting-ears) | 0 | `github:amirreeve/dsh-meeting-ears` | manifest@package.json#dsh |
| [amonisachicken/dsh-shift-enter](https://github.com/amonisachicken/dsh-shift-enter) | 0 | `github:amonisachicken/dsh-shift-enter` | manifest@package.json#dsh |
| [amoswzw/dsh-macos-menu-bar](https://github.com/amoswzw/dsh-macos-menu-bar) | 0 | `npm:@amoswzw/dsh-macos-menu-bar` | manifest@package.json (npm repository match) |
| [amumulam/dsh-tldraw-canvas](https://github.com/amumulam/dsh-tldraw-canvas) | 0 | `github:amumulam/dsh-tldraw-canvas` | manifest@package.json#dsh |
| [amvchillsad/dsh-file-integrity-check](https://github.com/amvchillsad/dsh-file-integrity-check) | 0 | `github:amvchillsad/dsh-file-integrity-check` | README |
| [amvchillsad/dsh-live-wallpaper](https://github.com/amvchillsad/dsh-live-wallpaper) | 0 | `github:amvchillsad/dsh-live-wallpaper` | README |
| [amyaxy/dsh-prompt-boost-model](https://github.com/amyaxy/dsh-prompt-boost-model) | 0 | `npm:@amyaxy/dsh-prompt-boost-model` | manifest@package.json (npm repository match) |
| [ana0643/dsh-skill-panel](https://github.com/ana0643/dsh-skill-panel) | 0 | `github:ana0643/dsh-skill-panel` | manifest@package.json#dsh |
| [Anakonda124/dsh-peak-status](https://github.com/Anakonda124/dsh-peak-status) | 0 | `github:anakonda124/dsh-peak-status` | manifest@package.json#dsh |
| [Anakonda124/dsh-uno-office-win](https://github.com/Anakonda124/dsh-uno-office-win) | 0 | `github:anakonda124/dsh-uno-office-win` | manifest@package.json#dsh |
| [Ananpng123/dsh-disk-manager](https://github.com/Ananpng123/dsh-disk-manager) | 0 | `npm:@ananyang/dsh-disk-manager` | manifest@package.json (npm repository match) |

## 待裁决 / Needs review（20）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [agentearth-ai/agentearth-integrations](https://github.com/agentearth-ai/agentearth-integrations) | 2 | no install command extracted; no package.json |  |
| [A-pei-lun/intelligent-ui](https://github.com/A-pei-lun/intelligent-ui) | 0 | unsupported source url:https://github.com/A-pei-lun/intelligent-ui/releases/download/v0.1.1/a-pei-lun-dsh-intelligent-ui-0.1.1.tgz; unsupported source url:git+https://github.com/A-pei-lun/intelligent-ui.git#path:/packages/dsh; package.json declares no dsh bundle | dsh plugin add https://github.com/A-pei-lun/intelligent-ui/releases/download/v0.1.1/a-pei-lun-dsh-intelligent-ui-0.1.1.tgz |
| [abadiegie/dsh-jetbrains](https://github.com/abadiegie/dsh-jetbrains) | 0 | no install command extracted; no package.json |  |
| [ad-vertly/adextract-mcp-server](https://github.com/ad-vertly/adextract-mcp-server) | 0 | no install command extracted; no package.json |  |
| [Ailirag/Plugins](https://github.com/Ailirag/Plugins) | 0 | no install command extracted; no package.json |  |
| [AION-Battlecruiser/dsh-worker-orchestrator](https://github.com/AION-Battlecruiser/dsh-worker-orchestrator) | 0 | no install command extracted; no package.json |  |
| [aix-plugin/ai-courses](https://github.com/aix-plugin/ai-courses) | 0 | no install command extracted; no package.json | dsh plugin --profile web add dsh-ai-courses |
| [AksuRedapple/dsh-paseo-provider](https://github.com/AksuRedapple/dsh-paseo-provider) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [akvi0921/dsh-build-progress](https://github.com/akvi0921/dsh-build-progress) | 0 | no install command extracted; no package.json |  |
| [alebgl77/dsh-plugin-otel-genai](https://github.com/alebgl77/dsh-plugin-otel-genai) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [aliez656/pre-optimization-audit](https://github.com/aliez656/pre-optimization-audit) | 0 | no install command extracted; no package.json |  |
| [Alih-b/fox-pet](https://github.com/Alih-b/fox-pet) | 0 | no install command extracted; no package.json |  |
| [alotherss/DeepSeekHarness-plugin](https://github.com/alotherss/DeepSeekHarness-plugin) | 0 | no install command extracted; no package.json | dsh plugin --profile web add dsh-pdf-tools |
| [Altermoe/fluent2-design-skills](https://github.com/Altermoe/fluent2-design-skills) | 0 | no install command extracted; no package.json |  |
| [alxraun/frostline](https://github.com/alxraun/frostline) | 0 | no install command extracted; no package.json |  |
| [AMap-Web/gaode-dsh-experts](https://github.com/AMap-Web/gaode-dsh-experts) | 0 | no install command extracted; no package.json | dsh plugin --profile web add "$(pwd)/dist/gaode-dsh-experts-0.1.6.tgz" |
| [amazing-fish/dsh-plugins](https://github.com/amazing-fish/dsh-plugins) | 0 | no install command extracted; no package.json |  |
| [amd47802574/dsh-auto-full-permission](https://github.com/amd47802574/dsh-auto-full-permission) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [amosogra/dsh-subscription-signin](https://github.com/amosogra/dsh-subscription-signin) | 0 | no install command extracted; no package.json |  |
| [analystsandeep/Chatgpt-DSH](https://github.com/analystsandeep/Chatgpt-DSH) | 0 | no install command extracted; no package.json | dsh plugin add &lt;path&gt; — see your DSH |

