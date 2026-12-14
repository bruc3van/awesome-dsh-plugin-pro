# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --apply --write-report` 生成于 2026-12-14。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **200**
- 自动补充 / auto-applied: **186**（manifest 证据 146）
- 本轮新增待裁决 / new review: **14**
- 结转待裁决 / carried forward: **0**
- 待裁决总计 / total review: **14**

## 自动补充 / Auto-applied（186）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) | 1529 | `npm:dsh-open-artifacts` | README |
| [pscly/cn-api](https://github.com/pscly/cn-api) | 8 | `npm:cn-api` | manifest@package.json (npm repository match) |
| [pscly/a-api](https://github.com/pscly/a-api) | 7 | `npm:a-apis` | manifest@package.json (npm repository match) |
| [DDNdles/Better-DeepSeek-Harness](https://github.com/DDNdles/Better-DeepSeek-Harness) | 2 | `npm:better-deepseek-harness@next`<br>`npm:better-deepseek-harness@next` | README |
| [DDNdles/dsh-toolsearch](https://github.com/DDNdles/dsh-toolsearch) | 2 | `npm:@ddnoodles/dsh-toolsearch`<br>`npm:@ddnoodles/dsh-toolsearch` | README |
| [0disoft/dsh-chatgpt-connect](https://github.com/0disoft/dsh-chatgpt-connect) | 1 | `npm:@0disoft/dsh-chatgpt-connect` | manifest@package.json (npm repository match) |
| [aaronlei/dsh-prompt-scope](https://github.com/aaronlei/dsh-prompt-scope) | 1 | `npm:dsh-prompt-scope` | README |
| [byok123g-debug/dsh-theme-claude-code](https://github.com/byok123g-debug/dsh-theme-claude-code) | 1 | `github:byok123g-debug/dsh-theme-claude-code` | manifest@package.json#dsh |
| [Ckarefulon/dsh-context-webchat](https://github.com/Ckarefulon/dsh-context-webchat) | 1 | `npm:dsh-context-webchat` | README |
| [DDNdles/dsh-active-top](https://github.com/DDNdles/dsh-active-top) | 1 | `npm:@ddnoodles/dsh-active-top`<br>`npm:@ddnoodles/dsh-active-top` | README |
| [DDNdles/dsh-agent-md](https://github.com/DDNdles/dsh-agent-md) | 1 | `npm:@ddnoodles/dsh-agent-md`<br>`npm:@ddnoodles/dsh-agent-md` | README |
| [DDNdles/dsh-archive-manager](https://github.com/DDNdles/dsh-archive-manager) | 1 | `npm:@ddnoodles/dsh-archive-manager`<br>`npm:@ddnoodles/dsh-archive-manager` | README |
| [DDNdles/dsh-autocompact](https://github.com/DDNdles/dsh-autocompact) | 1 | `npm:@ddnoodles/dsh-autocompact`<br>`npm:@ddnoodles/dsh-autocompact` | README |
| [DDNdles/dsh-clean](https://github.com/DDNdles/dsh-clean) | 1 | `npm:@ddnoodles/dsh-clean`<br>`npm:@ddnoodles/dsh-clean` | README |
| [DDNdles/dsh-followups](https://github.com/DDNdles/dsh-followups) | 1 | `npm:@ddnoodles/dsh-followups`<br>`npm:@ddnoodles/dsh-followups` | README |
| [DDNdles/dsh-grill-me](https://github.com/DDNdles/dsh-grill-me) | 1 | `npm:@ddnoodles/dsh-grill-me`<br>`npm:@ddnoodles/dsh-grill-me` | README |
| [DDNdles/dsh-model-hub](https://github.com/DDNdles/dsh-model-hub) | 1 | `npm:@ddnoodles/dsh-model-hub@next`<br>`npm:@ddnoodles/dsh-model-hub@next` | README |
| [DDNdles/dsh-notify](https://github.com/DDNdles/dsh-notify) | 1 | `npm:@ddnoodles/dsh-notify`<br>`npm:@ddnoodles/dsh-notify` | README |
| [DDNdles/dsh-office-annotate](https://github.com/DDNdles/dsh-office-annotate) | 1 | `npm:@ddnoodles/dsh-office-annotate`<br>`npm:@ddnoodles/dsh-office-annotate` | README |
| [DDNdles/dsh-output-style](https://github.com/DDNdles/dsh-output-style) | 1 | `npm:@ddnoodles/dsh-output-style`<br>`npm:@ddnoodles/dsh-output-style` | README |
| [DDNdles/dsh-session-import](https://github.com/DDNdles/dsh-session-import) | 1 | `npm:@ddnoodles/dsh-session-import`<br>`npm:@ddnoodles/dsh-session-import` | README |
| [DDNdles/dsh-share](https://github.com/DDNdles/dsh-share) | 1 | `npm:@ddnoodles/dsh-share`<br>`npm:@ddnoodles/dsh-share` | README |
| [DDNdles/dsh-side-question](https://github.com/DDNdles/dsh-side-question) | 1 | `npm:@ddnoodles/dsh-side-question`<br>`npm:@ddnoodles/dsh-side-question` | README |
| [DDNdles/dsh-skill-manager](https://github.com/DDNdles/dsh-skill-manager) | 1 | `npm:@ddnoodles/dsh-skill-manager@next`<br>`npm:@ddnoodles/dsh-skill-manager@next` | README |
| [Fuuuuuji/dsh-plugin-markdown-editor](https://github.com/Fuuuuuji/dsh-plugin-markdown-editor) | 1 | `github:fuuuuuji/dsh-plugin-markdown-editor` | manifest@package.json#dsh |
| [gmzybzc/dsh-memory-archiver](https://github.com/gmzybzc/dsh-memory-archiver) | 1 | `github:gmzybzc/dsh-memory-archiver` | manifest@package.json#dsh |
| [hello-helloo/hammer-for-deepseek](https://github.com/hello-helloo/hammer-for-deepseek) | 1 | `github:hello-helloo/hammer-for-deepseek` | manifest@package.json#dsh |
| [hengjunguo35-oss/GPT-SoVITS-DSH-Read-Aloud](https://github.com/hengjunguo35-oss/GPT-SoVITS-DSH-Read-Aloud) | 1 | `github:hengjunguo35-oss/gpt-sovits-dsh-read-aloud` | manifest@package.json#dsh |
| [huangziyuan-general/taichu-memory](https://github.com/huangziyuan-general/taichu-memory) | 1 | `npm:taichu-memory` | manifest@package.json (npm repository match) |
| [ILVACM/DSH-Deveco2API](https://github.com/ILVACM/DSH-Deveco2API) | 1 | `github:ilvacm/dsh-deveco2api` | manifest@package.json#dsh |
| [kldrgm718/dsh-chat-qa-outline](https://github.com/kldrgm718/dsh-chat-qa-outline) | 1 | `npm:dsh-chat-qa-outline`<br>`npm:dsh-chat-qa-outline` | README |
| [lakitu12/dsh-thinking-resume](https://github.com/lakitu12/dsh-thinking-resume) | 1 | `github:lakitu12/dsh-thinking-resume` | manifest@package.json#dsh |
| [liaty8/muteki-bin](https://github.com/liaty8/muteki-bin) | 1 | `github:liaty8/muteki-bin` | manifest@package.json#dsh |
| [lin1526615/dsh-plugin-command-hider](https://github.com/lin1526615/dsh-plugin-command-hider) | 1 | `github:lin1526615/dsh-plugin-command-hider` | manifest@package.json#dsh |
| [MatsuriAzuma/MiniMax-Balance-Octo](https://github.com/MatsuriAzuma/MiniMax-Balance-Octo) | 1 | `github:matsuriazuma/minimax-balance-octo` | manifest@package.json#dsh |
| [Maxwelltoo/dsh-live-pixel](https://github.com/Maxwelltoo/dsh-live-pixel) | 1 | `npm:dsh-live-pixel` | manifest@package.json (npm repository match) |
| [PenglinChina/dsh-micromanage](https://github.com/PenglinChina/dsh-micromanage) | 1 | `npm:dsh-micromanage` | manifest@package.json (npm repository match) |
| [Phoeky/dsh-tencent-lighthouse-mcp](https://github.com/Phoeky/dsh-tencent-lighthouse-mcp) | 1 | `npm:dsh-tencent-lighthouse-mcp` | manifest@package.json (npm repository match) |
| [qicheng-YAN/dsh-send-to-chat](https://github.com/qicheng-YAN/dsh-send-to-chat) | 1 | `github:qicheng-yan/dsh-send-to-chat` | manifest@package.json#dsh |
| [qicheng-YAN/dsh-session-trash-bin](https://github.com/qicheng-YAN/dsh-session-trash-bin) | 1 | `github:qicheng-yan/dsh-session-trash-bin` | manifest@package.json#dsh |
| [qicheng-YAN/dsh-sidebar-focus](https://github.com/qicheng-YAN/dsh-sidebar-focus) | 1 | `github:qicheng-yan/dsh-sidebar-focus` | manifest@package.json#dsh |
| [r56661828-cloud/dsh-auth-refresh](https://github.com/r56661828-cloud/dsh-auth-refresh) | 1 | `github:r56661828-cloud/dsh-auth-refresh` | manifest@package.json#dsh |
| [r56661828-cloud/dsh-updater](https://github.com/r56661828-cloud/dsh-updater) | 1 | `github:r56661828-cloud/dsh-updater` | manifest@package.json#dsh |
| [r56661828-cloud/dsh-workspace-radar](https://github.com/r56661828-cloud/dsh-workspace-radar) | 1 | `github:r56661828-cloud/dsh-workspace-radar` | manifest@package.json#dsh |
| [regrevia/dsh-lifeguard](https://github.com/regrevia/dsh-lifeguard) | 1 | `npm:dsh-lifeguard`<br>`npm:dsh-lifeguard` | README |
| [regrevia/pocket-harness](https://github.com/regrevia/pocket-harness) | 1 | `npm:pocket-harness`<br>`npm:pocket-harness` | README |
| [Roozenlz/dsh-connect-workbuddy-gateway](https://github.com/Roozenlz/dsh-connect-workbuddy-gateway) | 1 | `npm:dsh-connect-workbuddy-gateway` | manifest@package.json (npm repository match) |
| [shiliman/dsh-steam-sentry](https://github.com/shiliman/dsh-steam-sentry) | 1 | `github:shiliman/dsh-steam-sentry` | manifest@package.json#dsh |
| [Shoren-Syi/dsh-plugin-xujie-memory](https://github.com/Shoren-Syi/dsh-plugin-xujie-memory) | 1 | `npm:dsh-plugin-xujie-memory` | manifest@package.json (npm repository match) |
| [Sinkear/pstack-for-dsh](https://github.com/Sinkear/pstack-for-dsh) | 1 | `npm:pstack-for-dsh` | manifest@package.json (npm repository match) |
| [Sonnet360/dsh-gigachat-provider](https://github.com/Sonnet360/dsh-gigachat-provider) | 1 | `github:sonnet360/dsh-gigachat-provider` | manifest@package.json#dsh |
| [Sonnet360/dsh-ru-tools](https://github.com/Sonnet360/dsh-ru-tools) | 1 | `github:sonnet360/dsh-ru-tools` | manifest@package.json#dsh |
| [spark779988/gleam-dsh](https://github.com/spark779988/gleam-dsh) | 1 | `github:spark779988/gleam-dsh` | manifest@package.json#dsh |
| [Stijnus/dsh-local-router](https://github.com/Stijnus/dsh-local-router) | 1 | `npm:dsh-local-router` | README |
| [t4ngk1ng-droid/dsh-loom](https://github.com/t4ngk1ng-droid/dsh-loom) | 1 | `npm:@t4ngk1ng/dsh-loom` | README |
| [TeFuirnever/dsh-context-mode-pure](https://github.com/TeFuirnever/dsh-context-mode-pure) | 1 | `npm:dsh-context-mode-pure` | manifest@package.json (npm repository match) |
| [ThreeBody6666/dsh-codex-app-provider](https://github.com/ThreeBody6666/dsh-codex-app-provider) | 1 | `github:ThreeBody6666/dsh-codex-app-provider` | README |
| [YaeAyako/dsh-cot-zh](https://github.com/YaeAyako/dsh-cot-zh) | 1 | `github:yaeayako/dsh-cot-zh` | manifest@package.json#dsh |
| [YBX21366/dsh-aliyun-voucher](https://github.com/YBX21366/dsh-aliyun-voucher) | 1 | `github:ybx21366/dsh-aliyun-voucher` | manifest@package.json#dsh |
| [ziyingzhishang/dsh-workspaces](https://github.com/ziyingzhishang/dsh-workspaces) | 1 | `npm:@ziyingzhishang/dsh-workspaces` | manifest@package.json (npm repository match) |
| [zjh3828-boop/dsh-video-to-script](https://github.com/zjh3828-boop/dsh-video-to-script) | 1 | `github:zjh3828-boop/dsh-video-to-script` | manifest@package.json#dsh |
| [16bh/dsh-pdf-study](https://github.com/16bh/dsh-pdf-study) | 0 | `github:16bh/dsh-pdf-study` | manifest@package.json#dsh |
| [58ossbar/dsh-edu-three-podium](https://github.com/58ossbar/dsh-edu-three-podium) | 0 | `npm:dsh-edu-three-podium`<br>`github:58ossbar/dsh-edu-three-podium` | README |
| [793788ppp-create/ai-group-chat-skill](https://github.com/793788ppp-create/ai-group-chat-skill) | 0 | `github:793788ppp-create/ai-group-chat-skill#path:/plugin` | README |
| [8mbdpw7d9m-maker/beadvoxel-workbench](https://github.com/8mbdpw7d9m-maker/beadvoxel-workbench) | 0 | `github:8mbdpw7d9m-maker/beadvoxel-workbench` | manifest@package.json#dsh |
| [9527ttt/dsh-selfwake](https://github.com/9527ttt/dsh-selfwake) | 0 | `github:9527ttt/dsh-selfwake` | manifest@package.json#dsh |
| [afnath-ahamed/dsh-project-icons](https://github.com/afnath-ahamed/dsh-project-icons) | 0 | `npm:dsh-project-icons` | README |
| [aiLinMc/dsh-vibe-knowledge](https://github.com/aiLinMc/dsh-vibe-knowledge) | 0 | `github:ailinmc/dsh-vibe-knowledge` | manifest@package.json#dsh |
| [aliasmaya/dsh-eva-theme](https://github.com/aliasmaya/dsh-eva-theme) | 0 | `npm:dsh-eva-theme` | manifest@package.json (npm repository match) |
| [alvingao/pstack-dsh](https://github.com/alvingao/pstack-dsh) | 0 | `github:alvingao/pstack-dsh` | manifest@package.json#dsh |
| [Ambulr/dsh-soda-ps1-guard](https://github.com/Ambulr/dsh-soda-ps1-guard) | 0 | `github:ambulr/dsh-soda-ps1-guard` | manifest@package.json#dsh |
| [anthony1x6000/dsh-telemetry-shield](https://github.com/anthony1x6000/dsh-telemetry-shield) | 0 | `github:anthony1x6000/dsh-telemetry-shield` | README |
| [AXTUT/dsh-action-progress](https://github.com/AXTUT/dsh-action-progress) | 0 | `npm:dsh-action-progress` | manifest@package.json (npm repository match) |
| [baicheng2333/dsh-background](https://github.com/baicheng2333/dsh-background) | 0 | `github:baicheng2333/dsh-background` | manifest@package.json#dsh |
| [baidada1020/dsh-go-phone](https://github.com/baidada1020/dsh-go-phone) | 0 | `github:baidada1020/dsh-go-phone` | manifest@package.json#dsh |
| [baigaobai/dsh-paper-harness](https://github.com/baigaobai/dsh-paper-harness) | 0 | `github:baigaobai/dsh-paper-harness` | manifest@package.json#dsh |
| [baiger01/dsh-browser-annotations](https://github.com/baiger01/dsh-browser-annotations) | 0 | `github:baiger01/dsh-browser-annotations` | manifest@package.json#dsh |
| [baigo8/dsh-page-annotate](https://github.com/baigo8/dsh-page-annotate) | 0 | `github:baigo8/dsh-page-annotate` | manifest@package.json#dsh |
| [baigo8/dsh-session-immersion](https://github.com/baigo8/dsh-session-immersion) | 0 | `github:baigo8/dsh-session-immersion` | manifest@package.json#dsh |
| [BaihaiMianbaofang/dsh-liangdeng](https://github.com/BaihaiMianbaofang/dsh-liangdeng) | 0 | `github:baihaimianbaofang/dsh-liangdeng` | manifest@package.json#dsh |
| [baihui3311/dsh-aipp](https://github.com/baihui3311/dsh-aipp) | 0 | `npm:dsh-plugin-aipp` | manifest@package.json (npm repository match) |
| [baihui3311/dsh-ems](https://github.com/baihui3311/dsh-ems) | 0 | `npm:dsh-plugin-m10-device-personal` | README |
| [baihui3311/dsh-erp](https://github.com/baihui3311/dsh-erp) | 0 | `npm:dsh-plugin-m10-erp` | manifest@package.json (npm repository match) |
| [baihui3311/dsh-material](https://github.com/baihui3311/dsh-material) | 0 | `npm:dsh-plugin-m10-material-personal` | README |
| [bailong-Hakuryu/dsh-engineering-control-plane](https://github.com/bailong-Hakuryu/dsh-engineering-control-plane) | 0 | `github:bailong-hakuryu/dsh-engineering-control-plane` | manifest@package.json#dsh |
| [Baimacao/dsh-course-autoplay](https://github.com/Baimacao/dsh-course-autoplay) | 0 | `github:baimacao/dsh-course-autoplay` | manifest@package.json#dsh |
| [baiqieji-LuLu/DSH-DREAM](https://github.com/baiqieji-LuLu/DSH-DREAM) | 0 | `github:baiqieji-lulu/dsh-dream` | manifest@package.json#dsh |
| [baiqiuzhang/dsh-stats-sparkline](https://github.com/baiqiuzhang/dsh-stats-sparkline) | 0 | `github:baiqiuzhang/dsh-stats-sparkline` | manifest@package.json#dsh |
| [baisauce/dsh-performance-stats](https://github.com/baisauce/dsh-performance-stats) | 0 | `github:baisauce/dsh-performance-stats` | manifest@package.json#dsh |
| [baixiaoyin666/dsh-skill-manager](https://github.com/baixiaoyin666/dsh-skill-manager) | 0 | `github:baixiaoyin666/dsh-skill-manager` | manifest@package.json#dsh |
| [baizhu66018/dsh-pitfall-memory](https://github.com/baizhu66018/dsh-pitfall-memory) | 0 | `github:baizhu66018/dsh-pitfall-memory` | manifest@package.json#dsh |
| [bakasbk/dsh-paid-poop](https://github.com/bakasbk/dsh-paid-poop) | 0 | `github:bakasbk/dsh-paid-poop` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-ban-strikethrough](https://github.com/baldovinmarques391-design/dsh-ban-strikethrough) | 0 | `github:baldovinmarques391-design/dsh-ban-strikethrough` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-ban-wait](https://github.com/baldovinmarques391-design/dsh-ban-wait) | 0 | `github:baldovinmarques391-design/dsh-ban-wait` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-compact](https://github.com/baldovinmarques391-design/dsh-compact) | 0 | `github:baldovinmarques391-design/dsh-compact` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-composer-hold](https://github.com/baldovinmarques391-design/dsh-composer-hold) | 0 | `github:baldovinmarques391-design/dsh-composer-hold` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-computer-control](https://github.com/baldovinmarques391-design/dsh-computer-control) | 0 | `github:baldovinmarques391-design/dsh-computer-control` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-file-path-repair](https://github.com/baldovinmarques391-design/dsh-file-path-repair) | 0 | `github:baldovinmarques391-design/dsh-file-path-repair` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-goal-resume](https://github.com/baldovinmarques391-design/dsh-goal-resume) | 0 | `github:baldovinmarques391-design/dsh-goal-resume` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-plugin-hot-reload](https://github.com/baldovinmarques391-design/dsh-plugin-hot-reload) | 0 | `github:baldovinmarques391-design/dsh-plugin-hot-reload` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-qoder-provider](https://github.com/baldovinmarques391-design/dsh-qoder-provider) | 0 | `github:baldovinmarques391-design/dsh-qoder-provider` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-qoder-subagent](https://github.com/baldovinmarques391-design/dsh-qoder-subagent) | 0 | `github:baldovinmarques391-design/dsh-qoder-subagent` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-qwen-mode](https://github.com/baldovinmarques391-design/dsh-qwen-mode) | 0 | `github:baldovinmarques391-design/dsh-qwen-mode` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-subagent-gate](https://github.com/baldovinmarques391-design/dsh-subagent-gate) | 0 | `github:baldovinmarques391-design/dsh-subagent-gate` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-web-fetch-vpn](https://github.com/baldovinmarques391-design/dsh-web-fetch-vpn) | 0 | `github:baldovinmarques391-design/dsh-web-fetch-vpn` | manifest@package.json#dsh |
| [baldovinmarques391-design/dsh-workspace-menu-rows](https://github.com/baldovinmarques391-design/dsh-workspace-menu-rows) | 0 | `github:baldovinmarques391-design/dsh-workspace-menu-rows` | manifest@package.json#dsh |
| [banchengpin-dev/dsh-roleplay](https://github.com/banchengpin-dev/dsh-roleplay) | 0 | `github:banchengpin-dev/dsh-roleplay` | manifest@package.json#dsh |
| [banka2101/dsh-md3-monet-background](https://github.com/banka2101/dsh-md3-monet-background) | 0 | `github:banka2101/dsh-md3-monet-background` | manifest@package.json#dsh |
| [BaoBao1996121/dsh-composer-draft-cache](https://github.com/BaoBao1996121/dsh-composer-draft-cache) | 0 | `github:baobao1996121/dsh-composer-draft-cache` | manifest@package.json#dsh |
| [barnetshen/dsh-yingma-canvas](https://github.com/barnetshen/dsh-yingma-canvas) | 0 | `npm:dsh-yingma-canvas` | manifest@package.json (npm repository match) |
| [BarrierFly/approval-detail-plugin](https://github.com/BarrierFly/approval-detail-plugin) | 0 | `github:barrierfly/approval-detail-plugin` | manifest@package.json#dsh |
| [BarryAlllen/dsh-trash](https://github.com/BarryAlllen/dsh-trash) | 0 | `github:barryalllen/dsh-trash` | manifest@package.json#dsh |
| [basaltfold/douyin-expert](https://github.com/basaltfold/douyin-expert) | 0 | `github:basaltfold/douyin-expert` | manifest@package.json#dsh |
| [basaltfold/dsh-auto-expand-thinking](https://github.com/basaltfold/dsh-auto-expand-thinking) | 0 | `github:basaltfold/dsh-auto-expand-thinking` | manifest@package.json#dsh |
| [basaltfold/dsh-ofm-codearts-pin](https://github.com/basaltfold/dsh-ofm-codearts-pin) | 0 | `github:basaltfold/dsh-ofm-codearts-pin` | manifest@package.json#dsh |
| [basaltfold/xiaohongshu-expert](https://github.com/basaltfold/xiaohongshu-expert) | 0 | `github:basaltfold/xiaohongshu-expert` | manifest@package.json#dsh |
| [bauerelizabeth07139/dsh-pet-liangzi](https://github.com/bauerelizabeth07139/dsh-pet-liangzi) | 0 | `github:bauerelizabeth07139/dsh-pet-liangzi` | manifest@package.json#dsh |
| [bbaz123/dsh-auto-plan-executor](https://github.com/bbaz123/dsh-auto-plan-executor) | 0 | `github:bbaz123/dsh-auto-plan-executor` | manifest@package.json#dsh |
| [bbaz123/dsh-confirmation-resolution](https://github.com/bbaz123/dsh-confirmation-resolution) | 0 | `github:bbaz123/dsh-confirmation-resolution` | manifest@package.json#dsh |
| [bbaz123/dsh-openviking-autostart](https://github.com/bbaz123/dsh-openviking-autostart) | 0 | `github:bbaz123/dsh-openviking-autostart` | manifest@package.json#dsh |
| [bbaz123/dsh-operation-security](https://github.com/bbaz123/dsh-operation-security) | 0 | `github:bbaz123/dsh-operation-security` | manifest@package.json#dsh |
| [bbaz123/dsh-plugin-verification](https://github.com/bbaz123/dsh-plugin-verification) | 0 | `github:bbaz123/dsh-plugin-verification` | manifest@package.json#dsh |
| [bbaz123/dsh-self-plugin-manager](https://github.com/bbaz123/dsh-self-plugin-manager) | 0 | `github:bbaz123/dsh-self-plugin-manager` | manifest@package.json#dsh |
| [bbskye5008/dsh-task-runner](https://github.com/bbskye5008/dsh-task-runner) | 0 | `github:bbskye5008/dsh-task-runner` | manifest@package.json#dsh |
| [bcdws/dsh-ssh-helper](https://github.com/bcdws/dsh-ssh-helper) | 0 | `github:bcdws/dsh-ssh-helper` | manifest@package.json#dsh |
| [bdmyd6/dsh-received-ack](https://github.com/bdmyd6/dsh-received-ack) | 0 | `npm:dsh-received-ack` | README |
| [bearjew77-design/dsh-plugin-paste-path](https://github.com/bearjew77-design/dsh-plugin-paste-path) | 0 | `github:bearjew77-design/dsh-plugin-paste-path` | manifest@package.json#dsh |
| [BeckChiang/aris-wiki-panel](https://github.com/BeckChiang/aris-wiki-panel) | 0 | `github:beckchiang/aris-wiki-panel` | manifest@package.json#dsh |
| [beex-labs/dsh-smart-ui](https://github.com/beex-labs/dsh-smart-ui) | 0 | `github:beex-labs/dsh-smart-ui` | manifest@package.json#dsh |
| [beicause/dsh-sandbox-presets-extra](https://github.com/beicause/dsh-sandbox-presets-extra) | 0 | `github:beicause/dsh-sandbox-presets-extra` | manifest@package.json#dsh |
| [beiheng127/dsh-dfy-qq](https://github.com/beiheng127/dsh-dfy-qq) | 0 | `github:beiheng127/dsh-dfy-qq` | manifest@package.json#dsh |
| [beiheng127/dsh-role-sum](https://github.com/beiheng127/dsh-role-sum) | 0 | `github:beiheng127/dsh-role-sum` | manifest@package.json#dsh |
| [believe3071/dsh-go-quick-switches](https://github.com/believe3071/dsh-go-quick-switches) | 0 | `github:believe3071/dsh-go-quick-switches` | README |
| [belowthetree/dsh-chat](https://github.com/belowthetree/dsh-chat) | 0 | `github:belowthetree/dsh-chat` | manifest@package.json#dsh |
| [belowthetree/dsh-note](https://github.com/belowthetree/dsh-note) | 0 | `npm:@belowthetree/dsh-floating-note` | README |
| [belowthetree/dsh-openjev-browser](https://github.com/belowthetree/dsh-openjev-browser) | 0 | `github:belowthetree/dsh-openjev-browser` | manifest@package.json#dsh |
| [beng003/dsh-spic-brand](https://github.com/beng003/dsh-spic-brand) | 0 | `github:beng003/dsh-spic-brand` | manifest@package.json#dsh |
| [benjiyaya/dsh_AsaAgent](https://github.com/benjiyaya/dsh_AsaAgent) | 0 | `github:benjiyaya/dsh_asaagent` | manifest@package.json#dsh |
| [beqikaer/dsh-conversation-completion-reminder](https://github.com/beqikaer/dsh-conversation-completion-reminder) | 0 | `npm:dsh-conversation-completion-reminder` | README |
| [Bert0000000000/dsh-rsi](https://github.com/Bert0000000000/dsh-rsi) | 0 | `github:bert0000000000/dsh-rsi` | manifest@package.json#dsh |
| [bestGi/dsh-rf-toolkit](https://github.com/bestGi/dsh-rf-toolkit) | 0 | `github:bestgi/dsh-rf-toolkit` | manifest@package.json#dsh |
| [betty598/dsh-split-reply](https://github.com/betty598/dsh-split-reply) | 0 | `github:betty598/dsh-split-reply` | manifest@package.json#dsh |
| [beyondgjc/dsh-agent-chat](https://github.com/beyondgjc/dsh-agent-chat) | 0 | `npm:dsh-agent-chat` | manifest@package.json (npm repository match) |
| [beyondgjc/dsh-persona-presets](https://github.com/beyondgjc/dsh-persona-presets) | 0 | `npm:dsh-persona-presets` | manifest@package.json (npm repository match) |
| [bfzdhld/dsh-allinstar](https://github.com/bfzdhld/dsh-allinstar) | 0 | `npm:dsh-allinstar` | manifest@package.json (npm repository match) |
| [bgfhsnm/dsh-text2img](https://github.com/bgfhsnm/dsh-text2img) | 0 | `github:bgfhsnm/dsh-text2img` | manifest@package.json#dsh |
| [bgmmd/dsh-completion-notifier](https://github.com/bgmmd/dsh-completion-notifier) | 0 | `github:bgmmd/dsh-completion-notifier` | manifest@package.json#dsh |
| [bgmmd/dsh-todo-list](https://github.com/bgmmd/dsh-todo-list) | 0 | `github:bgmmd/dsh-todo-list` | manifest@package.json#dsh |
| [bgmmd/dsh-vibecoding-preflight](https://github.com/bgmmd/dsh-vibecoding-preflight) | 0 | `github:bgmmd/dsh-vibecoding-preflight` | manifest@package.json#dsh |
| [bhjia-phys/aitp-research-desk](https://github.com/bhjia-phys/aitp-research-desk) | 0 | `github:bhjia-phys/aitp-research-desk` | manifest@package.json#dsh |
| [bhjia-phys/dsh-inline-images](https://github.com/bhjia-phys/dsh-inline-images) | 0 | `github:bhjia-phys/dsh-inline-images` | manifest@package.json#dsh |
| [bie-666/dsh-session-delete](https://github.com/bie-666/dsh-session-delete) | 0 | `github:bie-666/dsh-session-delete` | manifest@package.json#dsh |
| [biedongbin/dsh-cli-panel](https://github.com/biedongbin/dsh-cli-panel) | 0 | `github:biedongbin/dsh-cli-panel` | manifest@package.json#dsh |
| [biezhixiwodainiwanzhangba/dsh-session-delete](https://github.com/biezhixiwodainiwanzhangba/dsh-session-delete) | 0 | `github:biezhixiwodainiwanzhangba/dsh-session-delete` | manifest@package.json#dsh |
| [biezhixiwodainiwanzhangba/dsh-webin](https://github.com/biezhixiwodainiwanzhangba/dsh-webin) | 0 | `github:biezhixiwodainiwanzhangba/dsh-webin` | manifest@package.json#dsh |
| [big-li99/dsh-zentao-panel](https://github.com/big-li99/dsh-zentao-panel) | 0 | `npm:dsh-zentao-panel` | manifest@package.json (npm repository match) |
| [Big-Smarty/dsh-btw-sidechat](https://github.com/Big-Smarty/dsh-btw-sidechat) | 0 | `github:big-smarty/dsh-btw-sidechat` | manifest@package.json#dsh |
| [Bigdusk/dsh-git-backup](https://github.com/Bigdusk/dsh-git-backup) | 0 | `github:bigdusk/dsh-git-backup` | manifest@package.json#dsh |
| [bigfatdsh/dsh-task-progress](https://github.com/bigfatdsh/dsh-task-progress) | 0 | `github:bigfatdsh/dsh-task-progress` | manifest@package.json#dsh |
| [bigfatdsh/dsh-tdx](https://github.com/bigfatdsh/dsh-tdx) | 0 | `github:bigfatdsh/dsh-tdx` | manifest@package.json#dsh |
| [biggishv/dsh-speech-gigaam-v4](https://github.com/biggishv/dsh-speech-gigaam-v4) | 0 | `github:biggishv/dsh-speech-gigaam-v4` | manifest@package.json#dsh |
| [bigu23/turn-chime-mac](https://github.com/bigu23/turn-chime-mac) | 0 | `github:bigu23/turn-chime-mac` | manifest@package.json#dsh |
| [bingzzz-cugb/dsh-usage](https://github.com/bingzzz-cugb/dsh-usage) | 0 | `github:bingzzz-cugb/dsh-usage` | manifest@package.json#dsh |
| [binsonHao/dsh-llm-gateway](https://github.com/binsonHao/dsh-llm-gateway) | 0 | `github:binsonHao/dsh-llm-gateway` | README |
| [binsonHao/dsh-workspace-links](https://github.com/binsonHao/dsh-workspace-links) | 0 | `github:binsonhao/dsh-workspace-links` | manifest@package.json#dsh |
| [bionexit/dsh-notify](https://github.com/bionexit/dsh-notify) | 0 | `github:bionexit/dsh-notify` | manifest@package.json#dsh |
| [bitons/dsh-crease](https://github.com/bitons/dsh-crease) | 0 | `github:bitons/dsh-crease` | manifest@package.json#dsh |
| [biyuhao/dsh-model-proxy](https://github.com/biyuhao/dsh-model-proxy) | 0 | `github:biyuhao/dsh-model-proxy` | manifest@package.json#dsh |
| [bizbin/dsh-local-transcribe](https://github.com/bizbin/dsh-local-transcribe) | 0 | `github:bizbin/dsh-local-transcribe` | manifest@package.json#dsh |
| [bjpd6/dsh-client-ui-usage-hud](https://github.com/bjpd6/dsh-client-ui-usage-hud) | 0 | `github:bjpd6/dsh-client-ui-usage-hud` | manifest@package.json#dsh |
| [blackCatYoung/dsh-night-museum](https://github.com/blackCatYoung/dsh-night-museum) | 0 | `github:blackCatYoung/dsh-night-museum` | README |
| [blackstone-leixin/dsh-db](https://github.com/blackstone-leixin/dsh-db) | 0 | `github:blackstone-leixin/dsh-db` | manifest@package.json#dsh |
| [Blake-John/dsh-remote-control](https://github.com/Blake-John/dsh-remote-control) | 0 | `npm:@blake_john/dsh-remote-control` | manifest@package.json (npm repository match) |
| [BlakrPander/dsh-side-chat](https://github.com/BlakrPander/dsh-side-chat) | 0 | `github:blakrpander/dsh-side-chat` | manifest@package.json#dsh |
| [blankwy/dsh-workspace-relink](https://github.com/blankwy/dsh-workspace-relink) | 0 | `github:blankwy/dsh-workspace-relink` | manifest@package.json#dsh |
| [blibilijojo/dsh-plugin-opencode-go-quota](https://github.com/blibilijojo/dsh-plugin-opencode-go-quota) | 0 | `github:blibilijojo/dsh-plugin-opencode-go-quota` | manifest@package.json#dsh |
| [blkot/dsh-github-workspace](https://github.com/blkot/dsh-github-workspace) | 0 | `github:blkot/dsh-github-workspace` | manifest@package.json#dsh |
| [blkot/dsh-usage-hub](https://github.com/blkot/dsh-usage-hub) | 0 | `github:blkot/dsh-usage-hub` | manifest@package.json#dsh |
| [bloodtmai-cmyk/dsh-activity-view](https://github.com/bloodtmai-cmyk/dsh-activity-view) | 0 | `github:bloodtmai-cmyk/dsh-activity-view` | manifest@package.json#dsh |
| [bloolab/dsh-blootrue](https://github.com/bloolab/dsh-blootrue) | 0 | `github:bloolab/dsh-blootrue` | README |
| [Bluebagbag/dsh-read-together](https://github.com/Bluebagbag/dsh-read-together) | 0 | `github:bluebagbag/dsh-read-together` | manifest@package.json#dsh |
| [bluefateludi/dsh-token-seismograph](https://github.com/bluefateludi/dsh-token-seismograph) | 0 | `github:bluefateludi/dsh-token-seismograph` | manifest@package.json#dsh |
| [blueskymoon/dsh-net-inspector](https://github.com/blueskymoon/dsh-net-inspector) | 0 | `github:blueskymoon/dsh-net-inspector` | manifest@package.json#dsh |
| [blueziii/dsh-job-progress](https://github.com/blueziii/dsh-job-progress) | 0 | `github:blueziii/dsh-job-progress` | manifest@package.json#dsh |
| [bmqy/dsh-provider-quota](https://github.com/bmqy/dsh-provider-quota) | 0 | `github:bmqy/dsh-provider-quota` | README |
| [boingsetta/dsh-opencode-go-quota](https://github.com/boingsetta/dsh-opencode-go-quota) | 0 | `github:boingsetta/dsh-opencode-go-quota` | manifest@package.json#dsh |

## 待裁决 / Needs review（14）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [lingkai1/Image2PPTX](https://github.com/lingkai1/Image2PPTX) | 4 | no install command extracted; no package.json |  |
| [Youth314/RA2YR-Agent](https://github.com/Youth314/RA2YR-Agent) | 2 | no install command extracted; no package.json |  |
| [fourzkw/four-seasons-train](https://github.com/fourzkw/four-seasons-train) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile desktop add ./dsh-plugin-four-seasons-train-1.0.0.tgz |
| [NanQiaoMi/dsh-agent-team-workflow](https://github.com/NanQiaoMi/dsh-agent-team-workflow) | 1 | no install command extracted; no package.json |  |
| [xiao-ye433/dsh-defender-kit](https://github.com/xiao-ye433/dsh-defender-kit) | 1 | no install command extracted; no package.json |  |
| [yuxiaole-bili/dsh-mobile-proxy-agent](https://github.com/yuxiaole-bili/dsh-mobile-proxy-agent) | 1 | no install command extracted; no package.json |  |
| [baobao1994/dsh-tone-deck](https://github.com/baobao1994/dsh-tone-deck) | 0 | command is not a concrete paste-safe \`dsh plugin\` invocation; no package.json | dsh plugin --profile &lt;你的 profile&gt; add dsh-tone-deck |
| [Bavoch/dsh-plugins](https://github.com/Bavoch/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile desktop add "$PWD"/plugins/* |
| [bbaz123/dsh-turn-chime](https://github.com/bbaz123/dsh-turn-chime) | 0 | no install command extracted; no package.json |  |
| [BeckChiang/aris-dsh](https://github.com/BeckChiang/aris-dsh) | 0 | no install command extracted; no package.json |  |
| [bei7777/dsh-plugin-minder](https://github.com/bei7777/dsh-plugin-minder) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin 要求在 add 前指定 --profile &lt;名称&gt; 。对已经发布到当前注册表的包，可在现有 Web profile 中按需安装。 |
| [bensonalexander/dsh-boot-splash-liangwufeng](https://github.com/bensonalexander/dsh-boot-splash-liangwufeng) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [bigfatorangecatjohn/opening-free-0.21.0](https://github.com/bigfatorangecatjohn/opening-free-0.21.0) | 0 | no install command extracted; no package.json |  |
| [Bocland/dsh-privacy-plugins](https://github.com/Bocland/dsh-privacy-plugins) | 0 | no install command extracted; no package.json |  |

