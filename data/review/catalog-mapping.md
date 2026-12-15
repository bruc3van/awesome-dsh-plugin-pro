# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --apply --write-report` 生成于 2026-12-15。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **200**
- 自动补充 / auto-applied: **177**（manifest 证据 138）
- 本轮新增待裁决 / new review: **23**
- 结转待裁决 / carried forward: **0**
- 待裁决总计 / total review: **23**

## 自动补充 / Auto-applied（177）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| [Xintao-H/dsh-lumatide](https://github.com/Xintao-H/dsh-lumatide) | 11 | `github:xintao-h/dsh-lumatide` | manifest@package.json#dsh |
| [savormundane/miliastra-wonderland-plugin](https://github.com/savormundane/miliastra-wonderland-plugin) | 5 | `npm:dsh-miliastra-wonderland` | manifest@package.json (npm repository match) |
| [shkzhang/dsh-latex-workshop](https://github.com/shkzhang/dsh-latex-workshop) | 3 | `npm:dsh-latex-workshop`<br>`npm:dsh-latex-workshop` | README |
| [AkeFun/dsh-handoff-note](https://github.com/AkeFun/dsh-handoff-note) | 2 | `github:akefun/dsh-handoff-note` | manifest@package.json#dsh |
| [cys6wtkp8j-prog/dsh-repeat-loop-guard](https://github.com/cys6wtkp8j-prog/dsh-repeat-loop-guard) | 2 | `github:cys6wtkp8j-prog/dsh-repeat-loop-guard` | manifest@package.json#dsh |
| [foxsave1015/bilibili-toolkit](https://github.com/foxsave1015/bilibili-toolkit) | 2 | `github:foxsave1015/bilibili-toolkit` | manifest@package.json#dsh |
| [HCY-PNG-png/dsh-auto-cad](https://github.com/HCY-PNG-png/dsh-auto-cad) | 2 | `npm:@hcykksk/dsh-auto-cad` | README |
| [Kopchan/chadAI-plugins](https://github.com/Kopchan/chadAI-plugins) | 2 | `npm:dsh-chadai` | README |
| [python3603/dsh-seasonal-composer](https://github.com/python3603/dsh-seasonal-composer) | 2 | `npm:dsh-seasonal-composer` | README |
| [shkzhang/dsh-file-link-menu](https://github.com/shkzhang/dsh-file-link-menu) | 2 | `npm:dsh-file-link-menu`<br>`npm:dsh-file-link-menu` | README |
| [0nlyLetter/dsh-whale-dialog](https://github.com/0nlyLetter/dsh-whale-dialog) | 1 | `github:0nlyletter/dsh-whale-dialog` | manifest@package.json#dsh |
| [1010231693/dsh-tool-set](https://github.com/1010231693/dsh-tool-set) | 1 | `npm:dsh-tool-set` | README |
| [42ans/ToolAntifriction](https://github.com/42ans/ToolAntifriction) | 1 | `npm:dsh-tool-antifriction` | manifest@package.json (npm repository match) |
| [BDES23/dsh-claude-widget](https://github.com/BDES23/dsh-claude-widget) | 1 | `github:bdes23/dsh-claude-widget` | manifest@package.json#dsh |
| [bqtree/dsh-plugin-recite](https://github.com/bqtree/dsh-plugin-recite) | 1 | `npm:dsh-plugin-recite` | README |
| [coyomii/dsh-fish-stock](https://github.com/coyomii/dsh-fish-stock) | 1 | `npm:dsh-fish-stock` | manifest@package.json (npm repository match) |
| [CYQ2007/dsh-prompt-scheduler](https://github.com/CYQ2007/dsh-prompt-scheduler) | 1 | `npm:dsh-prompt-scheduler` | README |
| [flying-viber/dsh-brand-setting](https://github.com/flying-viber/dsh-brand-setting) | 1 | `github:flying-viber/dsh-brand-setting` | README |
| [gsskvn/dsh-antigravity-bridge](https://github.com/gsskvn/dsh-antigravity-bridge) | 1 | `github:gsskvn/dsh-antigravity-bridge`<br>`github:gsskvn/dsh-antigravity-bridge` | README |
| [MaYucong6/dsh-grid-layout](https://github.com/MaYucong6/dsh-grid-layout) | 1 | `github:mayucong6/dsh-grid-layout` | manifest@package.json#dsh |
| [mymofo/dsh-ghd-freedownload](https://github.com/mymofo/dsh-ghd-freedownload) | 1 | `npm:dsh-ghd-freedownload` | manifest@package.json (npm repository match) |
| [mymofo/dsh-github-desk](https://github.com/mymofo/dsh-github-desk) | 1 | `npm:dsh-github-desk` | manifest@package.json (npm repository match) |
| [mymofo/dsh-page-reload](https://github.com/mymofo/dsh-page-reload) | 1 | `npm:dsh-page-reload` | manifest@package.json (npm repository match) |
| [Mynaniao/dsh-workbuddy-connect-plus](https://github.com/Mynaniao/dsh-workbuddy-connect-plus) | 1 | `npm:dsh-workbuddy-connect-plus` | manifest@package.json (npm repository match) |
| [nevercanner/dsh-tool-toggle](https://github.com/nevercanner/dsh-tool-toggle) | 1 | `github:nevercanner/dsh-tool-toggle` | manifest@package.json#dsh |
| [nk6tnyvw2z-pixel/dsh-mail-sticky-notes](https://github.com/nk6tnyvw2z-pixel/dsh-mail-sticky-notes) | 1 | `npm:dsh-mail-sticky-notes` | manifest@package.json (npm repository match) |
| [nk6tnyvw2z-pixel/dsh-prompt-enhancer](https://github.com/nk6tnyvw2z-pixel/dsh-prompt-enhancer) | 1 | `github:nk6tnyvw2z-pixel/dsh-prompt-enhancer` | manifest@package.json#dsh |
| [Rex-LX/win-disk-cleanup](https://github.com/Rex-LX/win-disk-cleanup) | 1 | `github:Rex-LX/win-disk-cleanup` | README |
| [Rheasilvia/dsh-swarmbeat](https://github.com/Rheasilvia/dsh-swarmbeat) | 1 | `npm:dsh-swarmbeat`<br>`npm:dsh-swarmbeat` | README |
| [ruoyehua0/dsh-game-asset-forge](https://github.com/ruoyehua0/dsh-game-asset-forge) | 1 | `npm:dsh-game-asset-forge` | manifest@package.json (npm repository match) |
| [scstar0405-stack/dsh-ops-preset](https://github.com/scstar0405-stack/dsh-ops-preset) | 1 | `github:scstar0405-stack/dsh-ops-preset` | manifest@package.json#dsh |
| [shuhe-ya/dsh-turn-compaction](https://github.com/shuhe-ya/dsh-turn-compaction) | 1 | `github:shuhe-ya/dsh-turn-compaction` | manifest@package.json#dsh |
| [sybeau/dsh-bailian-usage](https://github.com/sybeau/dsh-bailian-usage) | 1 | `github:sybeau/dsh-bailian-usage` | manifest@package.json#dsh |
| [thundreclap/dsh-cherry-session-sync](https://github.com/thundreclap/dsh-cherry-session-sync) | 1 | `github:thundreclap/dsh-cherry-session-sync` | manifest@package.json#dsh |
| [thundreclap/dsh-sidebar-group-tree](https://github.com/thundreclap/dsh-sidebar-group-tree) | 1 | `github:thundreclap/dsh-sidebar-group-tree` | manifest@package.json#dsh |
| [trhieu6179/dsh-theme-soft](https://github.com/trhieu6179/dsh-theme-soft) | 1 | `github:trhieu6179/dsh-theme-soft` | README |
| [undsh/dsh-unified-model](https://github.com/undsh/dsh-unified-model) | 1 | `npm:dsh-unified-model` | README |
| [yang-yizhe/dsh-remote-cockpit](https://github.com/yang-yizhe/dsh-remote-cockpit) | 1 | `npm:dsh-remote-cockpit` | README |
| [2212323/dsh-ssh-gpu-monitor](https://github.com/2212323/dsh-ssh-gpu-monitor) | 0 | `npm:dsh-ssh-gpu-monitor` | README |
| [3452908025/dsh-go-drink-water](https://github.com/3452908025/dsh-go-drink-water) | 0 | `github:3452908025/dsh-go-drink-water` | manifest@package.json#dsh |
| [3shisan3/dsh-plugin-model-deck](https://github.com/3shisan3/dsh-plugin-model-deck) | 0 | `github:3shisan3/dsh-plugin-model-deck` | manifest@package.json#dsh |
| [a-molecule-of-ATP/dsh-inherit-guard](https://github.com/a-molecule-of-ATP/dsh-inherit-guard) | 0 | `github:a-molecule-of-ATP/dsh-inherit-guard` | README |
| [Adam1315138/dsh-file-versioner](https://github.com/Adam1315138/dsh-file-versioner) | 0 | `github:adam1315138/dsh-file-versioner` | manifest@package.json#dsh |
| [aidea-labs/dsh-device-overview](https://github.com/aidea-labs/dsh-device-overview) | 0 | `github:aidea-labs/dsh-device-overview` | manifest@package.json#dsh |
| [Aiden-J112/DSH-Bamboo](https://github.com/Aiden-J112/DSH-Bamboo) | 0 | `github:aiden-j112/dsh-bamboo` | manifest@package.json#dsh |
| [Ainkom/llm-rate-pacer](https://github.com/Ainkom/llm-rate-pacer) | 0 | `github:ainkom/llm-rate-pacer` | manifest@package.json#dsh |
| [AlbertDope/dsh-prompt-refine](https://github.com/AlbertDope/dsh-prompt-refine) | 0 | `github:albertdope/dsh-prompt-refine` | manifest@package.json#dsh |
| [alexey-marochkin/dsh-remote-cua-win](https://github.com/alexey-marochkin/dsh-remote-cua-win) | 0 | `npm:@devos-dsh/dsh-remote-cua-win` | manifest@package.json (npm repository match) |
| [Allone8/dsh-ding](https://github.com/Allone8/dsh-ding) | 0 | `github:allone8/dsh-ding` | manifest@package.json#dsh |
| [Ambulr/dsh-soda-session-caretaker](https://github.com/Ambulr/dsh-soda-session-caretaker) | 0 | `github:ambulr/dsh-soda-session-caretaker` | manifest@package.json#dsh |
| [Ambulr/dsh-soda-session-keeper](https://github.com/Ambulr/dsh-soda-session-keeper) | 0 | `github:ambulr/dsh-soda-session-keeper` | manifest@package.json#dsh |
| [AngelCloudflare/dsh-global-proxy-router](https://github.com/AngelCloudflare/dsh-global-proxy-router) | 0 | `github:angelcloudflare/dsh-global-proxy-router` | manifest@package.json#dsh |
| [Aslamak-lank/dsh-stall-monitor](https://github.com/Aslamak-lank/dsh-stall-monitor) | 0 | `github:Aslamak-lank/dsh-stall-monitor` | README |
| [Azhu9701/dsh-caileme](https://github.com/Azhu9701/dsh-caileme) | 0 | `npm:dsh-caileme` | manifest@package.json (npm repository match) |
| [Azhu9701/dsh-stack-compass](https://github.com/Azhu9701/dsh-stack-compass) | 0 | `npm:dsh-stack-compass` | README |
| [borodach23/dsh-better-local-ai](https://github.com/borodach23/dsh-better-local-ai) | 0 | `github:borodach23/dsh-better-local-ai` | README |
| [btsd321/dsh-sculta](https://github.com/btsd321/dsh-sculta) | 0 | `npm:dsh-sculta` | manifest@package.json (npm repository match) |
| [byok123g-debug/dsh-theme-duo](https://github.com/byok123g-debug/dsh-theme-duo) | 0 | `github:byok123g-debug/dsh-theme-duo` | manifest@package.json#dsh |
| [Cenballad/dsh-cy-boot](https://github.com/Cenballad/dsh-cy-boot) | 0 | `github:cenballad/dsh-cy-boot` | manifest@package.json#dsh |
| [changjiang91/dsh-dfy-mood](https://github.com/changjiang91/dsh-dfy-mood) | 0 | `npm:dsh-dfy-mood` | manifest@package.json (npm repository match) |
| [changjiang91/dsh-dfy-voice](https://github.com/changjiang91/dsh-dfy-voice) | 0 | `npm:dsh-dfy-voice` | manifest@package.json (npm repository match) |
| [changjiang91/dsh-ef-heartbeat](https://github.com/changjiang91/dsh-ef-heartbeat) | 0 | `npm:dsh-ef-heartbeat` | manifest@package.json (npm repository match) |
| [changjiang91/dsh-memcore](https://github.com/changjiang91/dsh-memcore) | 0 | `npm:dsh-memcore` | manifest@package.json (npm repository match) |
| [chaoqini/dsh-model-guard](https://github.com/chaoqini/dsh-model-guard) | 0 | `github:chaoqini/dsh-model-guard` | manifest@package.json#dsh |
| [chen-baiqiu/dsh-turn-editor](https://github.com/chen-baiqiu/dsh-turn-editor) | 0 | `github:chen-baiqiu/dsh-turn-editor` | manifest@package.json#dsh |
| [chenzerozero/dsh-ocg-quota](https://github.com/chenzerozero/dsh-ocg-quota) | 0 | `github:chenzerozero/dsh-ocg-quota` | manifest@package.json#dsh |
| [chernogriff11-alt/dsh-transcribe](https://github.com/chernogriff11-alt/dsh-transcribe) | 0 | `github:chernogriff11-alt/dsh-transcribe` | manifest@package.json#dsh |
| [cherrchen/dsh-auto-review-panel](https://github.com/cherrchen/dsh-auto-review-panel) | 0 | `github:cherrchen/dsh-auto-review-panel` | manifest@package.json#dsh |
| [cherrchen/dsh-plugin-scaffold](https://github.com/cherrchen/dsh-plugin-scaffold) | 0 | `github:cherrchen/dsh-plugin-scaffold` | manifest@package.json#dsh |
| [cherub0/dsh-kb](https://github.com/cherub0/dsh-kb) | 0 | `github:cherub0/dsh-kb` | manifest@package.json#dsh |
| [chfeizy/dsh-paste-as-file](https://github.com/chfeizy/dsh-paste-as-file) | 0 | `github:chfeizy/dsh-paste-as-file` | README |
| [chguo-3/dsh-screenshot](https://github.com/chguo-3/dsh-screenshot) | 0 | `github:chguo-3/dsh-screenshot` | manifest@package.json#dsh |
| [chick-soups/dsh-unreal-mcp](https://github.com/chick-soups/dsh-unreal-mcp) | 0 | `npm:@chick-soups/dsh-unreal-mcp` | manifest@package.json (npm repository match) |
| [Chih-Kai-Wang/dsh-architecture-lab](https://github.com/Chih-Kai-Wang/dsh-architecture-lab) | 0 | `github:chih-kai-wang/dsh-architecture-lab` | manifest@package.json#dsh |
| [Chih-Kai-Wang/dsh-second-agent-kit](https://github.com/Chih-Kai-Wang/dsh-second-agent-kit) | 0 | `github:chih-kai-wang/dsh-second-agent-kit` | manifest@package.json#dsh |
| [china-wkz/dsh-window-state](https://github.com/china-wkz/dsh-window-state) | 0 | `github:china-wkz/dsh-window-state` | manifest@package.json#dsh |
| [chinaantonyfeng/dsh-pi-tower](https://github.com/chinaantonyfeng/dsh-pi-tower) | 0 | `github:chinaantonyfeng/dsh-pi-tower` | manifest@package.json#dsh |
| [Chinayuesir/dsh-dreaming](https://github.com/Chinayuesir/dsh-dreaming) | 0 | `github:chinayuesir/dsh-dreaming` | manifest@package.json#dsh |
| [chinokoyuki/dsh-anime-model-avatars](https://github.com/chinokoyuki/dsh-anime-model-avatars) | 0 | `github:chinokoyuki/dsh-anime-model-avatars` | manifest@package.json#dsh |
| [chishan-ai/openpals](https://github.com/chishan-ai/openpals) | 0 | `npm:openpals`<br>`github:chishan-ai/openpals` | README |
| [chjy090/dsh-pairing-gate](https://github.com/chjy090/dsh-pairing-gate) | 0 | `github:chjy090/dsh-pairing-gate` | manifest@package.json#dsh |
| [chliny/dsh-permission-auto-default](https://github.com/chliny/dsh-permission-auto-default) | 0 | `github:chliny/dsh-permission-auto-default` | README |
| [chliny/dsh-workspace-order](https://github.com/chliny/dsh-workspace-order) | 0 | `github:chliny/dsh-workspace-order` | README |
| [chnanxu/dsh-theme-siji](https://github.com/chnanxu/dsh-theme-siji) | 0 | `github:chnanxu/dsh-theme-siji` | manifest@package.json#dsh |
| [chocobo77/dsh-search-path-guard](https://github.com/chocobo77/dsh-search-path-guard) | 0 | `github:chocobo77/dsh-search-path-guard` | manifest@package.json#dsh |
| [chocosuki/dsh-session-folders](https://github.com/chocosuki/dsh-session-folders) | 0 | `github:chocosuki/dsh-session-folders` | manifest@package.json#dsh |
| [Chonwai/dsh-gsap-skills](https://github.com/Chonwai/dsh-gsap-skills) | 0 | `github:chonwai/dsh-gsap-skills` | manifest@package.json#dsh |
| [Chonwai/dsh-uupm](https://github.com/Chonwai/dsh-uupm) | 0 | `github:chonwai/dsh-uupm` | manifest@package.json#dsh |
| [chopperH0824/dsh-annotate-sync](https://github.com/chopperH0824/dsh-annotate-sync) | 0 | `npm:dsh-annotate-sync` | manifest@package.json (npm repository match) |
| [chou109/dsh-archives](https://github.com/chou109/dsh-archives) | 0 | `github:chou109/dsh-archives` | manifest@package.json#dsh |
| [chou109/dsh-msgrail](https://github.com/chou109/dsh-msgrail) | 0 | `github:chou109/dsh-msgrail` | manifest@package.json#dsh |
| [chou109/dsh-strength-meter](https://github.com/chou109/dsh-strength-meter) | 0 | `github:chou109/dsh-strength-meter` | manifest@package.json#dsh |
| [ChreeTina/dsh-disconnect-relay](https://github.com/ChreeTina/dsh-disconnect-relay) | 0 | `github:chreetina/dsh-disconnect-relay` | manifest@package.json#dsh |
| [ChrisGanbare/dsh-plugin-conflict-guardian](https://github.com/ChrisGanbare/dsh-plugin-conflict-guardian) | 0 | `github:chrisganbare/dsh-plugin-conflict-guardian` | manifest@package.json#dsh |
| [ChrisGanbare/dsh-sidechat](https://github.com/ChrisGanbare/dsh-sidechat) | 0 | `github:chrisganbare/dsh-sidechat` | manifest@package.json#dsh |
| [ChrisZqaq/dsh-cpamc-pill](https://github.com/ChrisZqaq/dsh-cpamc-pill) | 0 | `github:chriszqaq/dsh-cpamc-pill` | manifest@package.json#dsh |
| [ChrisZqaq/dsh-token-pill](https://github.com/ChrisZqaq/dsh-token-pill) | 0 | `github:chriszqaq/dsh-token-pill` | manifest@package.json#dsh |
| [chuanjunzhang/dsh-power-monitor](https://github.com/chuanjunzhang/dsh-power-monitor) | 0 | `github:chuanjunzhang/dsh-power-monitor` | manifest@package.json#dsh |
| [chubbyclaw-com/dsh-acp-full](https://github.com/chubbyclaw-com/dsh-acp-full) | 0 | `npm:@chubbyclaw/dsh-acp-full` | manifest@package.json (npm repository match) |
| [chuyuanguo/dsh-opening](https://github.com/chuyuanguo/dsh-opening) | 0 | `github:chuyuanguo/dsh-opening` | manifest@package.json#dsh |
| [cii9862/inkbrook-manor](https://github.com/cii9862/inkbrook-manor) | 0 | `github:cii9862/inkbrook-manor` | README |
| [CilaWaller/opencodego-buddy](https://github.com/CilaWaller/opencodego-buddy) | 0 | `github:cilawaller/opencodego-buddy` | manifest@package.json#dsh |
| [cinewave0/dsh-quick-panel-mac](https://github.com/cinewave0/dsh-quick-panel-mac) | 0 | `github:cinewave0/dsh-quick-panel-mac` | manifest@package.json#dsh |
| [cion771/dsh-status](https://github.com/cion771/dsh-status) | 0 | `github:cion771/dsh-status` | manifest@package.json#dsh |
| [cjh235142-svg/dsh-trigger](https://github.com/cjh235142-svg/dsh-trigger) | 0 | `npm:dsh-trigger-task` | README |
| [ckanner/dsh-subagent-antigravity](https://github.com/ckanner/dsh-subagent-antigravity) | 0 | `npm:@ckanner/dsh-subagent-antigravity` | manifest@package.json (npm repository match) |
| [ckbw1941-crypto/dsh-paperang-print](https://github.com/ckbw1941-crypto/dsh-paperang-print) | 0 | `github:ckbw1941-crypto/dsh-paperang-print` | manifest@package.json#dsh |
| [clarkgyg/dsh-init](https://github.com/clarkgyg/dsh-init) | 0 | `github:clarkgyg/dsh-init` | manifest@package.json#dsh |
| [clarois/dsh-nutaraline-credits](https://github.com/clarois/dsh-nutaraline-credits) | 0 | `github:clarois/dsh-nutaraline-credits` | manifest@package.json#dsh |
| [ClassmateYue/dsh-connect-dbwork](https://github.com/ClassmateYue/dsh-connect-dbwork) | 0 | `github:classmateyue/dsh-connect-dbwork` | manifest@package.json#dsh |
| [cleanpasteai/clean-paste-ai-mcp](https://github.com/cleanpasteai/clean-paste-ai-mcp) | 0 | `github:cleanpasteai/clean-paste-ai-mcp` | README |
| [clear0/dsh-sag-wiki](https://github.com/clear0/dsh-sag-wiki) | 0 | `github:clear0/dsh-sag-wiki` | manifest@package.json#dsh |
| [clioo/dsh-claude-agent](https://github.com/clioo/dsh-claude-agent) | 0 | `github:clioo/dsh-claude-agent` | manifest@package.json#dsh |
| [clioo/dsh-monitors](https://github.com/clioo/dsh-monitors) | 0 | `github:clioo/dsh-monitors` | manifest@package.json#dsh |
| [clistna/offwork-countdown](https://github.com/clistna/offwork-countdown) | 0 | `github:clistna/offwork-countdown` | manifest@package.json#dsh |
| [ClockworkParrot/dsh-prompt-optimize](https://github.com/ClockworkParrot/dsh-prompt-optimize) | 0 | `github:clockworkparrot/dsh-prompt-optimize` | manifest@package.json#dsh |
| [cloudwqy/dsh-desktop-alert](https://github.com/cloudwqy/dsh-desktop-alert) | 0 | `npm:dsh-desktop-alert` | manifest@package.json (npm repository match) |
| [cloudylapis/dsh-see-act](https://github.com/cloudylapis/dsh-see-act) | 0 | `github:cloudylapis/dsh-see-act` | manifest@package.json#dsh |
| [cloveraicomputer-byte/dsh-jetson-bsp](https://github.com/cloveraicomputer-byte/dsh-jetson-bsp) | 0 | `github:cloveraicomputer-byte/dsh-jetson-bsp` | manifest@package.json#dsh |
| [cloveraicomputer-byte/dsh-jetson-device](https://github.com/cloveraicomputer-byte/dsh-jetson-device) | 0 | `github:cloveraicomputer-byte/dsh-jetson-device` | manifest@package.json#dsh |
| [cloveraicomputer-byte/dsh-web-hub](https://github.com/cloveraicomputer-byte/dsh-web-hub) | 0 | `github:cloveraicomputer-byte/dsh-web-hub` | manifest@package.json#dsh |
| [clown-lee/dsh-qwenwork-bridge](https://github.com/clown-lee/dsh-qwenwork-bridge) | 0 | `github:clown-lee/dsh-qwenwork-bridge` | README |
| [clown-lee/dsh-trae-bridge](https://github.com/clown-lee/dsh-trae-bridge) | 0 | `github:clown-lee/dsh-trae-bridge` | README |
| [cn-zhangpeng/dsh-shanhai-kanban](https://github.com/cn-zhangpeng/dsh-shanhai-kanban) | 0 | `github:cn-zhangpeng/dsh-shanhai-kanban` | manifest@package.json#dsh |
| [cn-zhangpeng/dsh-shanhai-pet](https://github.com/cn-zhangpeng/dsh-shanhai-pet) | 0 | `npm:dsh-shanhai-pet`<br>`github:cn-zhangpeng/dsh-shanhai-pet` | README |
| [CN751/dsh-repo-memory](https://github.com/CN751/dsh-repo-memory) | 0 | `github:CN751/dsh-repo-memory` | README |
| [cndoin/dsh-custom-theme](https://github.com/cndoin/dsh-custom-theme) | 0 | `github:cndoin/dsh-custom-theme` | manifest@package.json#dsh |
| [cndoin/dsh-lean4](https://github.com/cndoin/dsh-lean4) | 0 | `github:cndoin/dsh-lean4` | README |
| [cnfatal/dsh-google-ai-ultra](https://github.com/cnfatal/dsh-google-ai-ultra) | 0 | `github:cnfatal/dsh-google-ai-ultra` | manifest@package.json#dsh |
| [cnhemiya/dsh-strata-panel](https://github.com/cnhemiya/dsh-strata-panel) | 0 | `github:cnhemiya/dsh-strata-panel` | README |
| [cnhenaihui/dsh-session-export](https://github.com/cnhenaihui/dsh-session-export) | 0 | `github:cnhenaihui/dsh-session-export` | manifest@package.json#dsh |
| [cnhenaihui/dsh-skill-manager](https://github.com/cnhenaihui/dsh-skill-manager) | 0 | `github:cnhenaihui/dsh-skill-manager` | manifest@package.json#dsh |
| [cnHuaShao/dsh-gitee-enterprise](https://github.com/cnHuaShao/dsh-gitee-enterprise) | 0 | `npm:dsh-gitee-enterprise` | manifest@package.json (npm repository match) |
| [cnHuaShao/dsh-remote-server-manager](https://github.com/cnHuaShao/dsh-remote-server-manager) | 0 | `github:cnhuashao/dsh-remote-server-manager` | manifest@package.json#dsh |
| [cnlove7777777-art/dsh-memos-compat](https://github.com/cnlove7777777-art/dsh-memos-compat) | 0 | `github:cnlove7777777-art/dsh-memos-compat` | manifest@package.json#dsh |
| [cobaltions/dsh-pet-madoka](https://github.com/cobaltions/dsh-pet-madoka) | 0 | `github:cobaltions/dsh-pet-madoka` | manifest@package.json#dsh |
| [codeforbuddy/exam-analyzer](https://github.com/codeforbuddy/exam-analyzer) | 0 | `github:codeforbuddy/exam-analyzer` | manifest@package.json#dsh |
| [codelearnerlu/dsh-occlusion-throttle](https://github.com/codelearnerlu/dsh-occlusion-throttle) | 0 | `github:codelearnerlu/dsh-occlusion-throttle` | manifest@package.json#dsh |
| [coder-zkl1988/dsh-chat-translator](https://github.com/coder-zkl1988/dsh-chat-translator) | 0 | `github:coder-zkl1988/dsh-chat-translator` | manifest@package.json#dsh |
| [CODERH42/dsh-compact-kit](https://github.com/CODERH42/dsh-compact-kit) | 0 | `github:coderh42/dsh-compact-kit` | manifest@package.json#dsh |
| [coffee405/dsh-qwen-scope](https://github.com/coffee405/dsh-qwen-scope) | 0 | `github:coffee405/dsh-qwen-scope` | manifest@package.json#dsh |
| [cogito0823/dsh-video-reel](https://github.com/cogito0823/dsh-video-reel) | 0 | `npm:dsh-video-reel` | manifest@package.json (npm repository match) |
| [cognicores/claraconverts-agents](https://github.com/cognicores/claraconverts-agents) | 0 | `npm:claraconverts` | README |
| [coldrainthreeautumnleaves/dsh-concierge](https://github.com/coldrainthreeautumnleaves/dsh-concierge) | 0 | `npm:dsh-concierge` | manifest@package.json (npm repository match) |
| [colin4k/dsh-del-msg](https://github.com/colin4k/dsh-del-msg) | 0 | `github:colin4k/dsh-del-msg` | manifest@package.json#dsh |
| [colin4k/dsh-gowa-whatsapp-mcp](https://github.com/colin4k/dsh-gowa-whatsapp-mcp) | 0 | `github:colin4k/dsh-gowa-whatsapp-mcp` | manifest@package.json#dsh |
| [colin4k/DSH-webtokens-desktop](https://github.com/colin4k/DSH-webtokens-desktop) | 0 | `github:colin4k/dsh-webtokens-desktop` | manifest@package.json#dsh |
| [colin4k/dsh-workboard](https://github.com/colin4k/dsh-workboard) | 0 | `github:colin4k/dsh-workboard` | manifest@package.json#dsh |
| [comchris/deepamp-audio](https://github.com/comchris/deepamp-audio) | 0 | `github:comchris/deepamp-audio` | manifest@package.json#dsh |
| [comfanworld/dsh-minimax-image](https://github.com/comfanworld/dsh-minimax-image) | 0 | `github:comfanworld/dsh-minimax-image` | manifest@package.json#dsh |
| [comoror/dsh-lights](https://github.com/comoror/dsh-lights) | 0 | `github:comoror/dsh-lights` | README |
| [compilink/dsh-apply-updates-plugin](https://github.com/compilink/dsh-apply-updates-plugin) | 0 | `github:compilink/dsh-apply-updates-plugin` | manifest@package.json#dsh |
| [compilink/dsh-codex-plugin](https://github.com/compilink/dsh-codex-plugin) | 0 | `github:compilink/dsh-codex-plugin` | manifest@package.json#dsh |
| [compilink/dsh-docker-upgrade-plugin](https://github.com/compilink/dsh-docker-upgrade-plugin) | 0 | `github:compilink/dsh-docker-upgrade-plugin` | manifest@package.json#dsh |
| [compilink/dsh-qq-channel-plugin](https://github.com/compilink/dsh-qq-channel-plugin) | 0 | `github:compilink/dsh-qq-channel-plugin` | manifest@package.json#dsh |
| [cong7781/novel](https://github.com/cong7781/novel) | 0 | `github:cong7781/novel` | manifest@package.json#dsh |
| [constraint21/dsh-long-message-fold](https://github.com/constraint21/dsh-long-message-fold) | 0 | `github:constraint21/dsh-long-message-fold` | manifest@package.json#dsh |
| [continuing2022/dsh-plugin-panoramic-room](https://github.com/continuing2022/dsh-plugin-panoramic-room) | 0 | `npm:dsh-plugin-panoramic-room` | manifest@package.json (npm repository match) |
| [cooleye/dsh-dafeiyu-pro](https://github.com/cooleye/dsh-dafeiyu-pro) | 0 | `github:cooleye/dsh-dafeiyu-pro` | manifest@package.json#dsh |
| [coopobot/dsh-notification-chime](https://github.com/coopobot/dsh-notification-chime) | 0 | `github:coopobot/dsh-notification-chime` | manifest@package.json#dsh |
| [copyninja123/dsh-bubble-skins](https://github.com/copyninja123/dsh-bubble-skins) | 0 | `npm:dsh-bubble-skins` | manifest@package.json (npm repository match) |
| [cover17/dsh-stealth-ticker](https://github.com/cover17/dsh-stealth-ticker) | 0 | `github:cover17/dsh-stealth-ticker` | README |
| [cpf505213159/dsh-season-fx](https://github.com/cpf505213159/dsh-season-fx) | 0 | `github:cpf505213159/dsh-season-fx` | manifest@package.json#dsh |
| [CQQ-ING/dsh-usage-cost](https://github.com/CQQ-ING/dsh-usage-cost) | 0 | `github:cqq-ing/dsh-usage-cost` | manifest@package.json#dsh |
| [CQQOOQ123/jiheng](https://github.com/CQQOOQ123/jiheng) | 0 | `github:cqqooq123/jiheng` | manifest@package.json#dsh |
| [craig90x/dsh-macos-restart](https://github.com/craig90x/dsh-macos-restart) | 0 | `github:craig90x/dsh-macos-restart` | manifest@package.json#dsh |
| [crawfordxx/dsh-wecom-lead](https://github.com/crawfordxx/dsh-wecom-lead) | 0 | `github:crawfordxx/dsh-wecom-lead` | manifest@package.json#dsh |
| [crazy3water/dsh-prompt-brain](https://github.com/crazy3water/dsh-prompt-brain) | 0 | `npm:dsh-prompt-brain` | README |
| [createjy/dsh-plugin-update-entry](https://github.com/createjy/dsh-plugin-update-entry) | 0 | `npm:dsh-plugin-update-entry` | manifest@package.json (npm repository match) |
| [crg64st5y6-beep/dsh-chajian-ch](https://github.com/crg64st5y6-beep/dsh-chajian-ch) | 0 | `github:crg64st5y6-beep/dsh-chajian-ch` | README |
| [crychic-Mortis/dsh-session-delete](https://github.com/crychic-Mortis/dsh-session-delete) | 0 | `github:crychic-mortis/dsh-session-delete` | manifest@package.json#dsh |
| [CSH215/dsh-session-delete](https://github.com/CSH215/dsh-session-delete) | 0 | `github:csh215/dsh-session-delete` | manifest@package.json#dsh |
| [cslkkl/dsh-switchboard](https://github.com/cslkkl/dsh-switchboard) | 0 | `github:cslkkl/dsh-switchboard` | manifest@package.json#dsh |
| [csw7777/dsh-trajectory-diff](https://github.com/csw7777/dsh-trajectory-diff) | 0 | `github:csw7777/dsh-trajectory-diff` | README |
| [ct-jaryn/dsh-plugin-baizhi-agent-toolkit](https://github.com/ct-jaryn/dsh-plugin-baizhi-agent-toolkit) | 0 | `github:ct-jaryn/dsh-plugin-baizhi-agent-toolkit` | manifest@package.json#dsh |
| [ctrlasistent/dsh-tts-supertonic](https://github.com/ctrlasistent/dsh-tts-supertonic) | 0 | `github:ctrlasistent/dsh-tts-supertonic` | manifest@package.json#dsh |
| [ctrlasistent/dsh-voice-parlaspeech-hr](https://github.com/ctrlasistent/dsh-voice-parlaspeech-hr) | 0 | `github:ctrlasistent/dsh-voice-parlaspeech-hr` | manifest@package.json#dsh |

## 待裁决 / Needs review（23）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [Tianyichi123/redline](https://github.com/Tianyichi123/redline) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [18706/personal-plugins](https://github.com/18706/personal-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [ACTlost/dsh-plugins](https://github.com/ACTlost/dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add link:/绝对路径/packages/dsh-token-dashboard |
| [Blazinghands/paopaoHands](https://github.com/Blazinghands/paopaoHands) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [cherub0/dsh-workbench](https://github.com/cherub0/dsh-workbench) | 0 | no install command extracted; no package.json |  |
| [chou109/dsh-toolkit](https://github.com/chou109/dsh-toolkit) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;profile&gt; add /absolute/path/to/components/msgrail/plugin/dsh-msgrail |
| [chou109/dsh-workspace-launcher](https://github.com/chou109/dsh-workspace-launcher) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;profile&gt; add /absolute/path/to/plugin/dsh-workspace-launcher |
| [chrock-hyper/dsh-bundle-template](https://github.com/chrock-hyper/dsh-bundle-template) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile dev add ./packages/bundle |
| [chrock-hyper/dsh-hyper-mode](https://github.com/chrock-hyper/dsh-hyper-mode) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [chuyue-1/deepseek-harness-gamepad-cursor](https://github.com/chuyue-1/deepseek-harness-gamepad-cursor) | 0 | no install command extracted; no package.json | dsh plugin --profile web add ../deepseek-harness-gamepad-cursor/plugin |
| [Ck-epsilon/Aura](https://github.com/Ck-epsilon/Aura) | 0 | no install command extracted; no package.json | dsh plugin --profile aurafolio add "$r\\core" "$r\\cardea" "$r\\rail" "$r\\tools" "$r\\theme" "$r\\settings" "$r\\bundle" |
| [clawk2026/dsh-precheck](https://github.com/clawk2026/dsh-precheck) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [codeh007/mtmdsh](https://github.com/codeh007/mtmdsh) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [codeloki15/deepseek_SCP](https://github.com/codeloki15/deepseek_SCP) | 0 | no install command extracted; no package.json |  |
| [codesimplebird/dsh-plugins](https://github.com/codesimplebird/dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add "file:&lt;本仓库路径&gt;\\plugins\\dsh-turn-tps" |
| [coffee401/ftir-toolkit](https://github.com/coffee401/ftir-toolkit) | 0 | no install command extracted; no package.json |  |
| [colerehbein/dsh-hermes-kit](https://github.com/colerehbein/dsh-hermes-kit) | 0 | no install command extracted; no package.json |  |
| [ColorlessBoy/murdoku-teacher](https://github.com/ColorlessBoy/murdoku-teacher) | 0 | no install command extracted; no package.json |  |
| [conple/dsh-plugins](https://github.com/conple/dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add ./plugins/dsh-sky-tint |
| [constx1337/dsh-chat](https://github.com/constx1337/dsh-chat) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [cookie-zl/colony-dsh-plugins](https://github.com/cookie-zl/colony-dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin add /path/to/colony-dsh-plugins/packages/workspace-guard |
| [CoolrfulDARkness/resource-lease](https://github.com/CoolrfulDARkness/resource-lease) | 0 | no install command extracted; no package.json |  |
| [ctcbyzx/baizhi-cloud-browser](https://github.com/ctcbyzx/baizhi-cloud-browser) | 0 | no install command extracted; no package.json |  |

