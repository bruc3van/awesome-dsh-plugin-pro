# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-27**
- 快照日期 / Snapshot date: **2026-12-27 (UTC)**
- 待审核 / Pending: **437**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **55**
- Star 异常增长 / Star-growth alerts: **11** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **24**

审核决定记到数据文件后运行 `node scripts/merge.mjs` 生效：

- 通过 → 加入 [data/approved.json](../approved.json)（`"owner/name": "YYYY-MM-DD"`）
- 剔除 → 加入 [data/curated.json](../curated.json) 的 `excluded_repos`，理由只写「不是 DSH 插件 + 它是什么」，并同步从 `approved.json` 移除
- 只进目录、不进榜单 → 加入 `approved.json` + `curated.json` 的 `leaderboard_exclusions`（仅限制 Star 排行榜，不影响正规插件进入下游市场）
- desktop 客户端 / 桌面壳 / 启动器 → `leaderboard_exclusions` + `market_exclusions`（TOP200 与下游市场都不出现）
- market 类（插件市场、商店、技能商城、内置市场的桌面端等）→ `leaderboard_exclusions` + `market_exclusions` 留底（市场不能包含市场）
- 其余非插件形态（手册教程、Docker、VS Code 扩展、配套工具等）与无安装路径的通用工具 → `excluded_repos` 整体剔除（同步从 `approved.json` 移除）
- 目录站 / awesome-list / 榜单站（如 `awesome-dsh-plugin*` 系列）→ `excluded_repos` 整体剔除，不留目录
- Star 异常增长（见告警节）→ 先做增强分析；热度并非来自 DSH 插件本身时，核准也加入 `leaderboard_exclusions`

完整约定见 [data/review/README.md](./README.md)。

Record decisions in the data files, then run `node scripts/merge.mjs`:

- Approve → add to [data/approved.json](../approved.json) (`"owner/name": "YYYY-MM-DD"`)
- Exclude → add to `excluded_repos` in [data/curated.json](../curated.json) — the reason just states "not a DSH plugin + what it is" — and remove it from `approved.json`
- Catalog-only (off the board) → add to `approved.json` + `leaderboard_exclusions` in `curated.json` (applies to the Star board only; genuine plugins can still reach the downstream market)
- Desktop client / shell / launcher → `leaderboard_exclusions` + `market_exclusions` (absent from both TOP200.md and the downstream market)
- Market class (plugin market, store, skill mall, desktop with a built-in market) → `leaderboard_exclusions` + a `market_exclusions` backstop entry (the market cannot include another market)
- Other non-plugin forms (handbooks, Docker, VS Code extensions, companion tooling) and generic tools without a DSH install path → `excluded_repos` outright (also removed from `approved.json`)
- Directory sites / awesome-lists / leaderboards (e.g. the `awesome-dsh-plugin*` family) → `excluded_repos` outright
- Star-growth alerts (see the section below) → extra analysis first; if the stars are not from the DSH plugin itself, approve into `leaderboard_exclusions` as well

See [data/review/README.md](./README.md) for the full convention.

## ⚠️ Star 异常增长 / Star-growth alerts

**审查员请先看本节。** 对照上一份快照，把「一天内 +100★」「单日净减 ≥100★」或「突然进入 / 大幅跃升榜单」的仓库单独列出。这些条目**必须做增强分析**后再决定，不要只看 README 就核准进榜。

**Reviewers: start here.** Repositories that gained ≥100 stars in one snapshot interval, that lost ≥100 stars in one interval (GitHub clawing back farmed stars), or that would suddenly appear on / leap up the star board. Do extra analysis before approving them onto the board — a README check is not enough.

对比上一份快照 **2026-12-25** / vs previous snapshot **2026-12-25**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **11**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 已核准 / approved | 10367 | +482 | 647 | 33d | 日增百星 | 日增 +482★；已不进榜单 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 102273 | +448 | 3007 | 93d | 日增百星 | 日增 +448★；已不进榜单 |
| ⚠️ [sleepy-zone/sleepy-character-lab](https://github.com/sleepy-zone/sleepy-character-lab) | 已核准 / approved | 756 | +276 | 120 | 25d | 日增百星 | 日增 +276★ |
| ⚠️ [modelgo/dsh-modelgo-provider](https://github.com/modelgo/dsh-modelgo-provider) | 已核准 / approved | 1329 | +251 | 26 | 36d | 日增百星 | 日增 +251★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 10995 | +207 | 151 | 132d | 日增百星 | 日增 +207★ |
| ⚠️ [ccch1mneyyy/dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | 已核准 / approved | 9808 | +195 | 482 | 135d | 日增百星 | 日增 +195★ |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 21108 | +172 | 2134 | 229d | 日增百星 | 日增 +172★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 113676 | +146 | 12701 | 242d | 日增百星 | 日增 +146★；已不进榜单 |
| ⚠️ [nexu-io/opentv](https://github.com/nexu-io/opentv) | 已核准 / approved | 2671 | +130 | 532 | 12d | 日增百星 | 日增 +130★；已不进榜单 |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 79182 | +121 | 2924 | 459d | 日增百星 | 日增 +121★；已不进榜单 |
| ⚠️ [oceanbase/powercontext](https://github.com/oceanbase/powercontext) | 已核准 / approved | 2943 | +116 | 715 | 411d | 日增百星 | 日增 +116★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `ch88a/hds-teacher-workbench` → `H-LOVE-C/hds-teacher-workbench` — owner changed — transfer needs review
- `erbsen16/dsh-client-ui-dracula` → `UZero24/dsh-client-ui-dracula` — owner changed — transfer needs review
- `full-aigc-plugins/cadcraft-plugin` → `full-work-plugins/cadcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/deckcraft-plugin` → `full-work-plugins/deckcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/designcraft-plugin` → `full-work-plugins/designcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/effectcraft-plugin` → `full-work-plugins/effectcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/figcraft-plugin` → `full-work-plugins/figcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/filmcraft-plugin` → `full-work-plugins/filmcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/gridcraft-plugin` → `full-work-plugins/gridcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/lightcraft-plugin` → `full-work-plugins/lightcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/pdfcraft-plugin` → `full-work-plugins/pdfcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/photocraft-plugin` → `full-work-plugins/photocraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/soundcraft-plugin` → `full-work-plugins/soundcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/vectorcraft-plugin` → `full-work-plugins/vectorcraft-plugin` — owner changed — transfer needs review
- `full-aigc-plugins/wordcraft-plugin` → `full-work-plugins/wordcraft-plugin` — owner changed — transfer needs review
- `Linxi-1105/dsh-theme-cyrene` → `Philia-ripple/dsh-theme-cyrene` — owner changed — transfer needs review
- `louisremi/dsh-always-on` → `DshSoftwareFactory/dsh-always-on` — owner changed — transfer needs review
- `lxl2000927/dsh-memos-panel` → `LuneInk/dsh-memos-panel` — owner changed — transfer needs review
- `sable-chen/dsh-deepseek-pro` → `Cancer-C/dsh-deepseek-pro` — owner changed — transfer needs review
- `yangxu52/dsh-niu-shell` → `gravtide/niu-shell` — owner changed — transfer needs review
- `yuxino/dsh-blue-whale-maid` → `yutoys/dsh-blue-whale-maid` — owner changed — transfer needs review
- `Casval-Law/dsh-git-branch-spec` → `Casval-Law/dsh-git-branch-policy` — rename detected, but no stored reference found — check manually
- `ingk888766-cloud/dsh-ondemand-tools` — identity change: repository id 1511604730 → 1512170778 under the same slug — approval needs review
- `xidear/dsh-queue-reorder` — identity change: repository id 1503373547 → 1512191786 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [zzyzuoyi-lab/zuvo-studio-public](https://github.com/zzyzuoyi-lab/zuvo-studio-public) | 39 | 2026-12-19 | 2026-12-27 | 开源 AI PPT 编辑器。和 AI 在同一份文稿里逐页排版、框选改稿、编排动画。支持原生图表、交互放映和 PowerPoint（PPTX）导入导出。 |
| 2 | [gravtide/niu-shell](https://github.com/gravtide/niu-shell) | 23 | 2026-12-16 | 2026-12-27 | A \`niu\` tool backed by a bundled Niubash runtime. Provide a Windows x64 native niu Bash execution tool for DeepSeek Harness (DSH). |
| 3 | [SenmuuuuW/dsh-Grind](https://github.com/SenmuuuuW/dsh-Grind) | 12 | 2026-12-25 | 2026-12-27 | Grind：DeepSeek Harness 的白板导师。没懂的地方圈住就能问，听完换你讲一遍。 |
| 4 | [sidleo/llm-wiki](https://github.com/sidleo/llm-wiki) | 11 | 2026-09-07 | 2026-12-27 | Agent-first, vendor-neutral knowledge base in OKF v0.3 Markdown: one shared llm-wiki bundle for Claude Code, Codex, DSH, OpenCode, MCP clients and more — progressive disclosure, backlinks, directory rules, source ingestion, lint and Git sync. |
| 5 | [ZackO2o/dsh-focusdeck](https://github.com/ZackO2o/dsh-focusdeck) | 11 | 2026-12-26 | 2026-12-27 | FocusDeck — Human-attention focus cockpit &amp; multi-session orchestrator for DeepSeek Harness (dsh) |
| 6 | [yutoys/dsh-blue-whale-maid](https://github.com/yutoys/dsh-blue-whale-maid) | 9 | 2026-08-13 | 2026-12-27 | DeepSeek Harness Web 桌宠插件：任务状态提醒、交互动画与费用估算。Blue Whale Maid companion with task notifications and cost estimates. |
| 7 | [full-work-plugins/effectcraft-plugin](https://github.com/full-work-plugins/effectcraft-plugin) | 5 | 2026-10-05 | 2026-12-27 | Build editable motion-graphics compositions with layers, keyframes, and alpha renders. |
| 8 | [full-work-plugins/photocraft-plugin](https://github.com/full-work-plugins/photocraft-plugin) | 5 | 2026-10-05 | 2026-12-27 | Build editable layered posters and composites, then export PSD or flat images. |
| 9 | [siriustl/dsh-novelai-atelier](https://github.com/siriustl/dsh-novelai-atelier) | 5 | 2026-10-13 | 2026-12-27 | 在 DeepSeek Harness（DSH）里用 NovelAI 生图，支持 V5 和 V4.5。你可以全程在对话里创作，也可以随时打开右侧工作台，手动调整细节。 |
| 10 | [super-503/dsh-newsassistant](https://github.com/super-503/dsh-newsassistant) | 5 | 2026-12-26 | 2026-12-27 | 可适用于dsh的一个资讯小助手 |
| 11 | [Datus-ai/dosi-plugins](https://github.com/Datus-ai/dosi-plugins) | 4 | 2026-10-16 | 2026-12-27 | Dosi semantic layer plugins for coding agents (Claude Code, Codex, DeepSeek Harness, Gemini CLI): metrics, lineage and ontology over your warehouse. |
| 12 | [DumiFlex/pixel-mascots](https://github.com/DumiFlex/pixel-mascots) | 4 | 2026-12-23 | 2026-12-27 | Living pixel art mascots. No images, no libraries. |
| 13 | [hui23-debug/dsh-background-progress](https://github.com/hui23-debug/dsh-background-progress) | 4 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: live background-job progress, account balance and conversation spend estimate, plus an opt-in auto-resume Host plugin. |
| 14 | [Philia-ripple/dsh-theme-cyrene](https://github.com/Philia-ripple/dsh-theme-cyrene) | 4 | 2026-11-04 | 2026-12-27 | Free, unofficial Cyrene-inspired theme for DeepSeek Harness |
| 15 | [Gumife/dsh-gumife-ops](https://github.com/Gumife/dsh-gumife-ops) | 3 | 2026-11-11 | 2026-12-27 | dsh-ops 的自用 fork：给 DeepSeek Harness 提供 ops_* 本地文件与 Bash 工具 |
| 16 | [HDZM1949/wallpaper-engine-ohos](https://github.com/HDZM1949/wallpaper-engine-ohos) | 3 | 2026-12-26 | 2026-12-27 | 原作 elysia395/dsh-wallpaper-engine 的非官方鸿蒙（DSHM / OpenHarmony）移动优先适配版：在手机浏览本地 Wallpaper Engine 项目壁纸，支持触屏操作，使用独立 ohos 包名与精简运行时。首个真机可用版为 v1.5.4-ohos.3。 |
| 17 | [PHPjve/dsh_prompt_trace](https://github.com/PHPjve/dsh_prompt_trace) | 3 | 2026-12-25 | 2026-12-27 | 预测你的下一句话是What |
| 18 | [EpocheRan/DSHCortexCV](https://github.com/EpocheRan/DSHCortexCV) | 2 | 2026-12-25 | 2026-12-27 | 告别深挖概念污染主线，将 DeepSeek Harness 线性对话升维为可分叉、可闪回、上下文隔离的光学拓扑会话星图。 |
| 19 | [qrcode-ai-com/qrcode-barcode-scanner-plugin](https://github.com/qrcode-ai-com/qrcode-barcode-scanner-plugin) | 2 | 2026-11-20 | 2026-12-27 | QR code reader and barcode reader for Claude Code, Codex, Gemini CLI, Cursor, OpenCode and other coding agents. A local MCP server and a skill: no account, nothing uploaded. |
| 20 | [RIVER233/SpillCue](https://github.com/RIVER233/SpillCue) | 2 | 2026-12-20 | 2026-12-27 | Reversible tool output previews for shell pipelines, Node.js, Pi and DeepSeek Harness. Keep related evidence together and recover original lines on demand. |
| 21 | [ScienceOE/dafeiyu-cinema](https://github.com/ScienceOE/dafeiyu-cinema) | 2 | 2026-12-25 | 2026-12-27 | Solo-authored open-source DSH cinema plugin: eight video sites, five languages, Edge-first streaming. Personal project; external maintenance and pull requests are not accepted. |
| 22 | [seventeenlyc/agent-relay](https://github.com/seventeenlyc/agent-relay) | 2 | 2026-09-20 | 2026-12-27 | 把长任务拆成独立会话，携带目标、任务状态与交接记录继续执行。 |
| 23 | [wjw1-Evan/dsh-provider-usage](https://github.com/wjw1-Evan/dsh-provider-usage) | 2 | 2026-11-05 | 2026-12-27 | DSH Quota \| DeepSeek、OpenCode GO、Command Code、GLM、Kimi、MiniMax、OpenRouter、Vercel AI Gateway 多账号用量与余额，Codex 和 Claude Code 本地快照。Local history, alerts and standalone desktop panels. |
| 24 | [xiaoyuaizaolian/dsh-go-plugins](https://github.com/xiaoyuaizaolian/dsh-go-plugins) | 2 | 2026-12-20 | 2026-12-27 | DSH Go 原生插件合集（小鲸鱼余额、剪贴板工具箱、二维码工作台、番茄钟、速记便签、QQ机器人状态、B站追更） |
| 25 | [YaoYe129/dsh-valley-queue](https://github.com/YaoYe129/dsh-valley-queue) | 2 | 2026-12-26 | 2026-12-27 | 谷价队列 · DeepSeek Harness 插件。按模型谷价时段安排任务，支持独立会话、排期预览和花费管理。 \| Schedule tasks for off-peak hours in DeepSeek Harness. |
| 26 | [zz0089/dsh-purge-iron-go](https://github.com/zz0089/dsh-purge-iron-go) | 2 | 2026-12-26 | 2026-12-27 | IronPurge 的 DSH Go 移植版：不改宿主文件的手机端破甲插件，提示词注入 + 53 项技能库 + 拒答重试，输入框状态条一键开关，适配 DSH Go 2.1.x / DSH 0.3.0-rc.2 |
| 27 | [2676368593/dsh-xiaxia-motion](https://github.com/2676368593/dsh-xiaxia-motion) | 1 | 2026-12-26 | 2026-12-27 | Xiaxia motion library for DeepSeek Harness: browse and search an open-source UI motion library in the sidebar, read each effect's prompt and source, use an optional Agent skill, and pull library updates manually. |
| 28 | [76467153-design/shotask](https://github.com/76467153-design/shotask) | 1 | 2026-12-26 | 2026-12-27 | ShotAsk 截图问问：Windows 截图后一键提取文字/翻译/总结，并可把截图发送到当前 DSH 对话的本地小工具与 DSH 插件 |
| 29 | [alisns1/dsh-math-doc](https://github.com/alisns1/dsh-math-doc) | 1 | 2026-12-27 | 2026-12-27 | Windows DSH plugin: native Word math papers &amp; exam sheets with editable OMML formulas and searchable PDF. 面向大学生的数学论文/试卷原生 Word 与 PDF 生成插件。 |
| 30 | [Aoyi-Feng/dsh-self-improving-skills](https://github.com/Aoyi-Feng/dsh-self-improving-skills) | 1 | 2026-12-26 | 2026-12-27 | Self-improving skills for DeepSeek Harness: guarded skill_manage tool, skill-first prompt guidance, and Hermes-style background skill review. |
| 31 | [Cancer-C/dsh-deepseek-pro](https://github.com/Cancer-C/dsh-deepseek-pro) | 1 | 2026-12-01 | 2026-12-27 | DSH 插件：侧边栏内嵌 chat.deepseek.com，历史对话增量同步成 DSH 会话（保留思考过程与图片），含会话管理工具条 |
| 32 | [catcatvar/dsh-fixed-gateway](https://github.com/catcatvar/dsh-fixed-gateway) | 1 | 2026-12-26 | 2026-12-27 | 透明代理 — 声明适配所有 DSH 版本；为 DSH Web GUI 提供固定入口、可配置监听地址/端口与访问 token，支持 DSH GO SSH 和局域网直连。 |
| 33 | [ChingLQasim/drycommit](https://github.com/ChingLQasim/drycommit) | 1 | 2026-12-27 | 2026-12-27 | Two-Phase Action Rehearsal &amp; Blast-Radius Control Engine for AI Agents |
| 34 | [CODPEX/Tessera](https://github.com/CODPEX/Tessera) | 1 | 2026-12-27 | 2026-12-27 | Tessera 织光 — Continue DeepSeek Harness sessions from Android with a bilingual iOS-style app and native DSH bridge. |
| 35 | [dengzhiheng666/dsh-data-studio](https://github.com/dengzhiheng666/dsh-data-studio) | 1 | 2026-12-26 | 2026-12-27 | Native Data Studio for DeepSeek Harness — SQL, pivots, 20 chart types, dashboards, reports, automation, agent tools and a bilingual guided tour. |
| 36 | [doincyberspace/dsh-existing-first](https://github.com/doincyberspace/dsh-existing-first) | 1 | 2026-12-27 | 2026-12-27 | 现成优先（Existing First）是给 DeepSeek Harness 用的纯 Host 插件。当你要选一个可复用的工具、软件或库，或要从零做一个这样的东西，而方案还没定下来时，AI 先查有没有现成方案，再在普通对话里把调研结果交给你。插件到此为止：不打开侧边栏，不等待按钮确认，不接管安装，也不自动开始实现。 |
| 37 | [full-work-plugins/cadcraft-plugin](https://github.com/full-work-plugins/cadcraft-plugin) | 1 | 2026-10-16 | 2026-12-27 | Draw, inspect, and export 2D CAD drawings, with a reopened DXF check before delivery. |
| 38 | [full-work-plugins/vectorcraft-plugin](https://github.com/full-work-plugins/vectorcraft-plugin) | 1 | 2026-10-05 | 2026-12-27 | Turn a brand brief into editable vector projects: logos, icons, infographics, charts. |
| 39 | [hamfreebird/dsh-columbina-theme](https://github.com/hamfreebird/dsh-columbina-theme) | 1 | 2026-12-26 | 2026-12-27 | A moonlit Columbina theme for the DeepSeek Harness web GUI. |
| 40 | [jia-silence/dsh-pet-harness](https://github.com/jia-silence/dsh-pet-harness) | 1 | 2026-11-15 | 2026-12-27 | Companion plugin for dsh-pet (Da Fei Yu) in DeepSeek Harness: nine tools covering speech, chat, presence, chat history, journal, health reminders, eyes, a shared wish ledger, and harness control. Adds reverse wake-up, a hand-written journal, event bubbles, proactive QQ check-ins, and a settings page. Built on DSH's public interfaces, no fork. |
| 41 | [jiazhengyou/dsh-approval-popup](https://github.com/jiazhengyou/dsh-approval-popup) | 1 | 2026-12-26 | 2026-12-27 | Confirm Alerts for DeepSeek Harness — always-on-top approval and confirmation popups in the bottom-right corner on Windows. |
| 42 | [jucide/dsh-whale-pet](https://github.com/jucide/dsh-whale-pet) | 1 | 2026-12-26 | 2026-12-27 | 萌化小鲸娘桌面宠物插件 · Ultra-lightweight native macOS (Apple Silicon) Little Whale-Girl desktop pet plugin for DeepSeek Harness (zero-build, zero-permission session jump, live approval) |
| 43 | [kayoko259/dsh-team-console](https://github.com/kayoko259/dsh-team-console) | 1 | 2026-12-26 | 2026-12-27 | DSH Team Console: a long-term multi-agent workbench for DeepSeek Harness with reusable teammates, bounded handoff cards, on-demand delegation, and live seat control. |
| 44 | [L-evi/dsh-opencode-cost](https://github.com/L-evi/dsh-opencode-cost) | 1 | 2026-12-27 | 2026-12-27 | DeepSeek Harness 侧边栏插件：在左侧栏显示 OpenCode 订阅的额度用量。 |
| 45 | [L1TTLECAT/dsh-resume-optimizer](https://github.com/L1TTLECAT/dsh-resume-optimizer) | 1 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 简历优化插件：JD 拆解、STAR 改写、生成一到两页 HTML 简历 |
| 46 | [Lartorias/dsh-approval-gate-fork](https://github.com/Lartorias/dsh-approval-gate-fork) | 1 | 2026-12-24 | 2026-12-27 | DeepSeek Harness 自动审批门控的个人维护分支：适配 DSH 0.4，保留 Flash 预判、危险转人工与审批历史 UI |
| 47 | [leeyl001221-blip/dsh-plugin-deepseek-sidechat](https://github.com/leeyl001221-blip/dsh-plugin-deepseek-sidechat) | 1 | 2026-11-27 | 2026-12-27 | DeepSeek web in a DSH right-sidebar tab: select text in chat, ask there without interrupting the conversation; optional auto-send switch. Desktop app only. |
| 48 | [linezuhaichao-debug/DSH-GitNote](https://github.com/linezuhaichao-debug/DSH-GitNote) | 1 | 2026-12-25 | 2026-12-27 | 云端笔记（Cloud notes）：面向 DeepSeek Harness 的本地 Markdown 笔记工作区，具备丰富的阅读体验、源码编辑以及自动 Git/GitHub 同步功能。 |
| 49 | [liningbest/alma-dsh-compat](https://github.com/liningbest/alma-dsh-compat) | 1 | 2026-12-26 | 2026-12-27 | DSH Plugin Center for Alma Desktop · DeepSeek Harness（DSH）插件中心，支持工具与技能管理、ACP 授权和更新检查。Manage DSH plugins and skills in Alma and share tools with local ACP agents including Codex and Antigravity. |
| 50 | [liustack/mywhale](https://github.com/liustack/mywhale) | 1 | 2026-12-24 | 2026-12-27 | A goal driven personal agent for your Mac. Tell a whale what's on your mind, and it keeps the goal and sees it through. |
| 51 | [loopling-ai/loopling-plugins](https://github.com/loopling-ai/loopling-plugins) | 1 | 2026-12-23 | 2026-12-27 | AI video generation skills and an MCP server for Claude Code, Codex, Gemini CLI and other agents: Seedance skill, Kling skill, Gemini Omni, HappyWan and MAGI-2 prompt skills. Plugins for Dify, InvokeAI, New API, Hermes Agent and more, on one key. |
| 52 | [luo159372/dsh-cleanup-tool](https://github.com/luo159372/dsh-cleanup-tool) | 1 | 2026-12-24 | 2026-12-27 | dsh-cleanup 是一个由业余爱好者制作的 DSH 清理插件，非 DeepSeek 官方项目。它把常用清理操作集中到“设置 → 清理工具”：清理 DSH 临时文件、卸载选定插件、永久删除对话（可选先导出）、格式化 DSH，并扫描或修复孤立缓存、未引用附件、插件残留和旧备份。删除和格式化均不可恢复，请先备份重要数据。作者只是业余开发者，能力有限，不保证兼容所有 DSH 版本，使用风险请自行承担。作者：前FTL土著（B站 UID 515883810） |
| 53 | [Maylee711/agy-codex-bridge](https://github.com/Maylee711/agy-codex-bridge) | 1 | 2026-12-11 | 2026-12-27 | Zero-dependency Windows native tri-backend MCP/CLI bridge across Google Antigravity, OpenAI Codex, and DeepSeek Harness |
| 54 | [MRyyy123/DSH_agent_mirror](https://github.com/MRyyy123/DSH_agent_mirror) | 1 | 2026-06-07 | 2026-12-27 | Agent Mirror: a read-only DeepSeek Harness (DSH) plugin for watching local ChatGPT (Codex) and Claude work — thoughts, commands and deliverables. |
| 55 | [nfeuism/dsh-version-control](https://github.com/nfeuism/dsh-version-control) | 1 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 桌面版版本控制插件（Windows x64 / macOS Apple Silicon）：鼠标点选升级或回退官方版本，自动保护历史会话与日志，自动把不兼容插件升级/回退到兼容版本，并与 dsh-purge 安全共存。 |
| 56 | [qsc1918/dsh-workspace-switch](https://github.com/qsc1918/dsh-workspace-switch) | 1 | 2026-12-26 | 2026-12-27 | 一个dsh插件，可以切换一个对话的工作区（新建fork） |
| 57 | [qsendkjh/dsh-session-lifecycle](https://github.com/qsendkjh/dsh-session-lifecycle) | 1 | 2026-12-26 | 2026-12-27 | DSH plugin: session trash bin + automatic long-conversation handoff, with session restore and seamless switch to a new session via handoff docs when context nears its limit.” |
| 58 | [rgdsgz/dsh-memory](https://github.com/rgdsgz/dsh-memory) | 1 | 2026-12-26 | 2026-12-27 | DSH Desktop 专用本地工作区记忆插件 · Local workspace memory plugin for DeepSeek Harness Desktop |
| 59 | [setLylToxlx/dsh-idea-check](https://github.com/setLylToxlx/dsh-idea-check) | 1 | 2026-12-26 | 2026-12-27 | 别重复造轮子 · 开发 DSH 插件前查两个市场，核对候选 README，决定复用、贡献、试做或暂缓。 |
| 60 | [shootyou/DSH-Smart-Audit](https://github.com/shootyou/DSH-Smart-Audit) | 1 | 2026-12-26 | 2026-12-27 | DSH Smart Audit |
| 61 | [SnarkyGhost/dsh-purge-ghost](https://github.com/SnarkyGhost/dsh-purge-ghost) | 1 | 2026-12-26 | 2026-12-27 | dsh-purge-ghost — DSH 0.3.0-rc.5 桌面插件 |
| 62 | [sqxy090123/dsh-append-instant-request](https://github.com/sqxy090123/dsh-append-instant-request) | 1 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: keep queued messages, send selected ones immediately as ordered append-info context. |
| 63 | [ST-Kdream/dsh-better-task](https://github.com/ST-Kdream/dsh-better-task) | 1 | 2026-12-26 | 2026-12-27 | Optional task-execution patches for DeepSeek Harness: Quick Input drafts, environment handbook, context-use reminder, multi-workspace task center, and detached background tasks. |
| 64 | [UZero24/dsh-client-ui-dracula](https://github.com/UZero24/dsh-client-ui-dracula) | 1 | 2026-09-30 | 2026-12-27 | 把 VS Code 的 Dracula（吸血鬼）配色搬到 DeepSeek Harness 的网页界面，顺带做了一组程序员向的排版调优。深色模式专用，随时可整页还原。 |
| 65 | [WUSHEN-HUA/dsh-persona-composer](https://github.com/WUSHEN-HUA/dsh-persona-composer) | 1 | 2026-12-25 | 2026-12-27 | Persona composition plugin for DeepSeek Harness: reusable blocks and clauses layered across global, project and session scopes, with modes, preset bindings and a live prompt preview. |
| 66 | [xiansuo/dsh-session-autoworkspace](https://github.com/xiansuo/dsh-session-autoworkspace) | 1 | 2026-12-27 | 2026-12-27 | Per-session workspace folders with keyword-based names for DeepSeek Harness. |
| 67 | [xinranmn-wq/dsh-usage-calendar](https://github.com/xinranmn-wq/dsh-usage-calendar) | 1 | 2026-12-27 | 2026-12-27 | A lightweight DeepSeek Harness sidebar usage calendar: 7–90 day heatmap, peak/off-peak countdown, today's estimated cost, wallet balance, and selectable token totals. |
| 68 | [xu-66611/dsh-prompt-questionnaire](https://github.com/xu-66611/dsh-prompt-questionnaire) | 1 | 2026-12-26 | 2026-12-27 | 不会写提示词，也能让 AI 做出你想要的东西。给 DeepSeek Harness 的插件：打开「提示词问卷」后，用日常语言说出需求，AI 先用一整套带选项的问卷问清想法，提交答案后马上开始制作。适合不熟悉提示词和 AI 的新手。 |
| 69 | [xulu-xurui/dsh-aska-voice](https://github.com/xulu-xurui/dsh-aska-voice) | 1 | 2026-12-26 | 2026-12-27 | DSH Voice · Windows 本地语音扩展，支持回复朗读、中文听写、连续对话、中译日、GPT-SoVITS v2 和 ASKA。 |
| 70 | [yanhuojiyusheng/context-loom](https://github.com/yanhuojiyusheng/context-loom) | 1 | 2026-10-19 | 2026-12-27 | Local HTTP proxy, real-time context inspector, and proxy-side context editor for Pi and DeepSeek Harness (DSH). |
| 71 | [yezi794/dsh-qianfan-token-plan](https://github.com/yezi794/dsh-qianfan-token-plan) | 1 | 2026-12-27 | 2026-12-27 | Unofficial DeepSeek Harness (DSH) LLM provider plugin for Baidu Qianfan Token Plan (personal): qianfan-token-plan route with streaming, reasoning, tool calls, live model discovery and console-cookie login. |
| 72 | [youyukiz/chatpack](https://github.com/youyukiz/chatpack) | 1 | 2026-12-25 | 2026-12-27 | 把豆包 / WorkBuddy / DeepSeek Harness 对话导出为 Agent 友好的 Markdown 文件夹（含产物与截图） |
| 73 | [Yuer-1218/Cyanplot](https://github.com/Yuer-1218/Cyanplot) | 1 | 2026-12-25 | 2026-12-27 | Cross-platform (Windows/macOS/Linux) Agent-native scientific plotting studio for Matplotlib with draw.io direct manipulation, live Before/After diff, SHA-256 data lock, bilingual EN/ZH figures, and pure .py export |
| 74 | [yumo0707/dsh-bio-library](https://github.com/yumo0707/dsh-bio-library) | 1 | 2026-12-24 | 2026-12-27 | biolit — personal research paper library plugin for DeepSeek Harness |
| 75 | [yurfo/dsh-tidy-reply](https://github.com/yurfo/dsh-tidy-reply) | 1 | 2026-12-24 | 2026-12-27 | Clear answers. Traceable sources. A DeepSeek Harness plugin with bilingual Agent Skills and Markdown rules. 清晰回答 Pro |
| 76 | [YV3507/dsh-Lampminder](https://github.com/YV3507/dsh-Lampminder) | 1 | 2026-12-27 | 2026-12-27 | Lampminder - a quiet helper for the lights still on in open source. A read-only DSH plugin for finding low-visibility, maintained GitHub projects worth helping. |
| 77 | [zhouyuntao233/dsh-session-screenshot](https://github.com/zhouyuntao233/dsh-session-screenshot) | 1 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: capture the complete conversation as one PNG. |
| 78 | [zz0089/dsh-recycle-bin](https://github.com/zz0089/dsh-recycle-bin) | 1 | 2026-12-26 | 2026-12-27 | 为 DeepSeek Harness 提供会话回收站：侧栏拖拽移入、恢复、到期自动清理，支持官方桌面版和 DSH NEXT 社区版 |
| 79 | [2102638035-svg/dsh-context-injector](https://github.com/2102638035-svg/dsh-context-injector) | 0 | 2026-10-24 | 2026-12-27 | DSH preset plugin: inject a prepared conversation history into new sessions to strengthen jailbreak anchoring |
| 80 | [2102638035-svg/dsh-plugin-catgod-call](https://github.com/2102638035-svg/dsh-plugin-catgod-call) | 0 | 2026-10-10 | 2026-12-27 | DSH plugin: gives the AI a shout tool - synthesize speech and play it loud through the speakers to call the user back |
| 81 | [2676368593/dsh-harmony-docs](https://github.com/2676368593/dsh-harmony-docs) | 0 | 2026-12-26 | 2026-12-27 | HarmonyOS developer documentation search for DeepSeek Harness: a persistent left-sidebar panel and Agent tools backed by Huawei Developer's official Developer Knowledge MCP. |
| 82 | [3140264517qqcom/citation-catcher](https://github.com/3140264517qqcom/citation-catcher) | 0 | 2026-12-26 | 2026-12-27 | 引文捕手 — DeepSeek Harness 中文论文参考文献核对插件（Crossref DOI 核对 / GB-T 7714 风格建议） |
| 83 | [346865538/dsh-promptslot](https://github.com/346865538/dsh-promptslot) | 0 | 2026-12-26 | 2026-12-27 | 暂存常用提示词，一键插入。DSH（DeepSeek Harness）插件 |
| 84 | [365x24x7/dsh-feishu-connect](https://github.com/365x24x7/dsh-feishu-connect) | 0 | 2026-12-26 | 2026-12-27 | Feishu/Lark remote control for DeepSeek Harness: sessions, topics, approvals, progress cards, notifications, and quiet hours. |
| 85 | [3671654063/dsh-deepseekfish](https://github.com/3671654063/dsh-deepseekfish) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek 鱼缸：在新会话页养一群鲸鱼，支持自定义鱼图、游动姿态、背景、数量与大小、鼠标避让、喂食彩蛋，并附 fish setting 设置页。 |
| 86 | [4get-U/pe-feedback-control](https://github.com/4get-U/pe-feedback-control) | 0 | 2026-12-26 | 2026-12-27 | Power-electronics feedback compensator designer for DeepSeek Harness (DSH): up to four zeros and four poles, peak/notch filters, six discretization methods, a live Bode sidebar panel and a design tool for agents. |
| 87 | [6hrhhszcq4-collab/motion-library](https://github.com/6hrhhszcq4-collab/motion-library) | 0 | 2026-12-27 | 2026-12-27 | AI-readable web motion library: 35 recipes with real keyframe storyboards for every one, plus an optional DeepSeek Harness plugin. |
| 88 | [7ryt/dsh-usage-capsule](https://github.com/7ryt/dsh-usage-capsule) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness chat capsule: DeepSeek balance, estimated daily spend, 7-day spend trend, and active-session token usage. |
| 89 | [a122065560/dsh-session-rewind](https://github.com/a122065560/dsh-session-rewind) | 0 | 2026-12-26 | 2026-12-27 | DSH plugin: adds a Rewind button to sent user messages — forks the conversation from before that turn into a replacement session, archives the source, and opens the new session. |
| 90 | [ac-c-cc/dsh-usage-ledger](https://github.com/ac-c-cc/dsh-usage-ledger) | 0 | 2026-12-25 | 2026-12-27 | DeepSeek Harness 插件：token 费用账本（底边栏本会话费用与逐轮明细、append-only JSONL、设置内总账本报表） |
| 91 | [alayahbridge319-boop/dsh-plugin-ink-study](https://github.com/alayahbridge319-boop/dsh-plugin-ink-study) | 0 | 2026-12-27 | 2026-12-27 | 素笺（InkStudy）DeepSeek Harness (DSH) 插件：白纸点阵手写刷题 + 悬浮 AI 伴读 + PDF 自定义要求拆题/精制/修订 Skill 与连接通道 |
| 92 | [Albretsen/mcpemails-agent-plugins](https://github.com/Albretsen/mcpemails-agent-plugins) | 0 | 2026-12-26 | 2026-12-27 | MCPEmails plugins for Kimi, WorkBuddy, CodeBuddy and Qwen Code, with setup steps for DeepSeek Harness: use your own mailboxes in your AI assistant |
| 93 | [Alimumu/dsh-plugin-next-steps-ui](https://github.com/Alimumu/dsh-plugin-next-steps-ui) | 0 | 2026-12-26 | 2026-12-27 | Interactive three-state Next Steps decision cards (Advance / Park / Edit) + zero-token parked pool for DeepSeek Harness (dsh). |
| 94 | [alizhuzhu453/daynight-mountains](https://github.com/alizhuzhu453/daynight-mountains) | 0 | 2026-12-26 | 2026-12-27 | Day-and-night mountain landscape theme for DeepSeek Harness. |
| 95 | [Allusiro/dsh-free-model-hub](https://github.com/Allusiro/dsh-free-model-hub) | 0 | 2026-12-26 | 2026-12-27 | 在 DeepSeek Harness 内直接使用免费 AI 模型：免密免费线路、平台账号登录、7 个每日签到免费额度渠道、模型倍率与一键签到、Token 压缩、本地 OpenAI 兼容网关。装一个插件即可用，无需额外配置。 |
| 96 | [ammife/dsh-session-progress-plugin](https://github.com/ammife/dsh-session-progress-plugin) | 0 | 2026-12-26 | 2026-12-27 | 非DSH官方会话插件 |
| 97 | [and1lou/dsh-basalt-monitor](https://github.com/and1lou/dsh-basalt-monitor) | 0 | 2026-12-26 | 2026-12-27 | Basalt LLM runtime monitor for the DeepSeek Harness right sidebar. |
| 98 | [Autner/dsh-plugin-guard](https://github.com/Autner/dsh-plugin-guard) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 插件守护：无版本限制自检、跨版自动体检放行、等待依赖检测、故障自动隔离与私有 GitHub 清单同步 |
| 99 | [Azhu9701/dsh-chat-style](https://github.com/Azhu9701/dsh-chat-style) | 0 | 2026-12-25 | 2026-12-27 | 阅读专注 · Reading Focus for DeepSeek Harness \| 15 套排版、21 款离线字体、新会话默认讲人话、快速切换和 AI 补全。衢州聚身机器人有限公司 · AIMAN.World 聚身之家开源。 |
| 100 | [baifagg/dsh-workspace-manager](https://github.com/baifagg/dsh-workspace-manager) | 0 | 2026-12-27 | 2026-12-27 | Manage and filter DeepSeek Harness workspaces from the sidebar, with optional idle workspace hiding. |
| 101 | [BaiLuNuanKong/dsh-tri-refresh](https://github.com/BaiLuNuanKong/dsh-tri-refresh) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 三合一刷新插件。支持页面热更新、普通与深度刷新、插件重载、草稿保护和可选的占用重试。 |
| 102 | [BEIR-Lab/dsh-claude-style-workspace](https://github.com/BEIR-Lab/dsh-claude-style-workspace) | 0 | 2026-12-27 | 2026-12-27 | DeepSeek Harness 的右侧栏，也可以顺手又好看。Claude 风格工作台，由 BEIR-Lab 自己设计维护。 |
| 103 | [bigfatdsh/dsh-ds-learn](https://github.com/bigfatdsh/dsh-ds-learn) | 0 | 2026-12-26 | 2026-12-27 | DS Learn — a native learning workbench plugin for DeepSeek Harness (DSH): AI tutor sessions, question bank, quizzes, knowledge tree, mastery tracking, and imports. |
| 104 | [bingoxins-ship-it/dsh-recent-tps](https://github.com/bingoxins-ship-it/dsh-recent-tps) | 0 | 2026-12-26 | 2026-12-27 | DSH 插件：把输入框下方的 token 速度读数换成最近两分钟的解码速度（tok/s），而不是整段会话的平均值。 |
| 105 | [brickhum0/dsh-go-bailian-plan](https://github.com/brickhum0/dsh-go-bailian-plan) | 0 | 2026-12-26 | 2026-12-27 | 阿里云百炼个人版 Token Plan 用量状态条（dsh-go 原生插件）/ Alibaba Cloud Bailian personal Token Plan usage strip for dsh-go |
| 106 | [BufflagerInfernoid/dsh-conversation-tree](https://github.com/BufflagerInfernoid/dsh-conversation-tree) | 0 | 2026-12-26 | 2026-12-27 | Conversation tree sidebar for DeepSeek Harness: native workspace groups with nested parent/child conversations. |
| 107 | [burnfallon-design/dsh-muse-sidechat](https://github.com/burnfallon-design/dsh-muse-sidechat) | 0 | 2026-12-26 | 2026-12-27 | Keep the main conversation and a side chat in view together on the same page, without switching back and forth between conversations in the workspace. Start blank or fork the current conversation, then search, pin, rename and archive. |
| 108 | [carlzhu/dsh-session-kit](https://github.com/carlzhu/dsh-session-kit) | 0 | 2026-12-26 | 2026-12-27 | Bilingual (EN/ZH) session management toolkit for DeepSeek Harness: in-place context rewind on any assistant reply, permanent session deletion, and extensible session utilities. |
| 109 | [Carvyo/dsh-chatgpt-accounts](https://github.com/Carvyo/dsh-chatgpt-accounts) | 0 | 2026-12-26 | 2026-12-27 | 在 DeepSeek Harness 中使用 ChatGPT 订阅，支持多账号、模型同步、推理档位、原生生图与编辑、额度查询和上下文管理。 |
| 110 | [ccr-wer/dsh-community-guard](https://github.com/ccr-wer/dsh-community-guard) | 0 | 2026-12-26 | 2026-12-27 | DSH 社区插件装前体检与会话安全工具（community_guard_check / install）+ 非原生插件 7 天闲置提醒与开关管理 |
| 111 | [ccsensen/dsh-plugin-meihua](https://github.com/ccsensen/dsh-plugin-meihua) | 0 | 2026-12-27 | 2026-12-27 | 梅花易数智能分析插件，支持起卦、体用生克、旺衰分析及应期判断 |
| 112 | [chd44/dsh-gpt-image-studio](https://github.com/chd44/dsh-gpt-image-studio) | 0 | 2026-12-26 | 2026-12-27 | A lightweight, privacy-focused GPT Image 2.6 studio for DeepSeek Harness. |
| 113 | [Chen447-creator/dsh-study-workbench](https://github.com/Chen447-creator/dsh-study-workbench) | 0 | 2026-12-27 | 2026-12-27 | A study workbench inside DeepSeek Harness: Chinese recitation and argument research, interactive math graphing and geometry, photo-to-Liii STEM, and English vocabulary and notes dictation. |
| 114 | [chenyifan18/dsh-team-bus](https://github.com/chenyifan18/dsh-team-bus) | 0 | 2026-12-25 | 2026-12-27 | Local message and task bus for multi-agent teams in DeepSeek Harness: shared mailbox, agent registry, task board, ten bridge_* tools. |
| 115 | [China-sanxiu/dsh-pet-fish](https://github.com/China-sanxiu/dsh-pet-fish) | 0 | 2026-12-21 | 2026-12-27 | 带语音和记忆的非官方 DSH Pet 分支（fork 自 dsh-pet 0.4.9）。聊天记录、记忆与附件需要 DSH 登录；仅本机回环的状态、配置和广播保持匿名，聊天与语音需本机令牌。素材为非商业授权。 |
| 116 | [chosenecho/draw-together](https://github.com/chosenecho/draw-together) | 0 | 2026-12-17 | 2026-12-27 | 一起画画 · Draw Together｜在 DeepSeek Harness 的同一张画布上和 AI 接着画，拖动文本框、撤销修改、保存 SVG。 |
| 117 | [chosenecho/dsh-clarify](https://github.com/chosenecho/dsh-clarify) | 0 | 2026-12-26 | 2026-12-27 | 一起说清 · Clarify Together｜在 DeepSeek Harness 输入框里逐题补充需求，检查改好的草稿，再决定是否发送。 |
| 118 | [chosenecho/memory-together](https://github.com/chosenecho/memory-together) | 0 | 2026-12-19 | 2026-12-27 | 一起记忆 · Memory Together｜在 DeepSeek Harness 中跨会话记住写作习惯和项目背景，随时搜索、核对或暂停长期记忆。 |
| 119 | [chosenecho/read-together](https://github.com/chosenecho/read-together) | 0 | 2026-12-17 | 2026-12-27 | 一起阅读 · Read Together｜在 DeepSeek Harness 里打开带文字层的 PDF，选中原文提问或翻译，沿着书签继续读。 |
| 120 | [chosenecho/try-together](https://github.com/chosenecho/try-together) | 0 | 2026-12-13 | 2026-12-27 | 一起试试 · Try Together｜给 DeepSeek Harness 的六个独立插件。口述想法，补清需求，一起读 PDF、写文章、画插图，让 AI 记住你的偏好。 |
| 121 | [chosenecho/try-together-index](https://github.com/chosenecho/try-together-index) | 0 | 2026-12-17 | 2026-12-27 | 一起试试 · Try Together｜DeepSeek Harness 自定义插件索引。添加一个安装源，按需安装六个插件的最新正式版。 |
| 122 | [chosenecho/write-together](https://github.com/chosenecho/write-together) | 0 | 2026-12-17 | 2026-12-27 | 一起写作 · Write Together｜在 DeepSeek Harness 中和 AI 轮流编辑 Markdown 与 TXT，选段改写，单独撤销 AI 的修改。 |
| 123 | [Chsw-CC/dsh-codegraph-cli](https://github.com/Chsw-CC/dsh-codegraph-cli) | 0 | 2026-12-27 | 2026-12-27 | DSH plugin that bridges the local CodeGraph CLI with update detection and one-click upgrade; does not bundle CodeGraph. |
| 124 | [commitdev5458/smartdraw-standalone-business](https://github.com/commitdev5458/smartdraw-standalone-business) | 0 | 2026-12-27 | 2026-12-27 | For small businesses diagramming processes, Smartdraw Standalone Business is the Windows app that builds flowcharts, org charts, and floor plans from templates. |
| 125 | [conankidmvp/dsh-chatgpt](https://github.com/conankidmvp/dsh-chatgpt) | 0 | 2026-12-27 | 2026-12-27 | DeepSeek Harness Web 社区插件：ChatGPT 设备码登录、多账号手动切换和额度查询 · ChatGPT account switching and usage for DSH Web |
| 126 | [CRYUIW/dsh-permission-whitelist](https://github.com/CRYUIW/dsh-permission-whitelist) | 0 | 2026-12-25 | 2026-12-27 | Pre-approved permission whitelist for DeepSeek Harness: auto-approve matching permission requests with user-reviewed rules. |
| 127 | [cslkkl/dsh-remote-access](https://github.com/cslkkl/dsh-remote-access) | 0 | 2026-12-26 | 2026-12-27 | DSH Web 与官方 Desktop 通用远程访问插件：自动检测 SSH/密钥，三系统模拟真机，已登录设备与失败登录审计、可信/忘记/保留期，随 DSH 启动/意外退出自动重启守护；用自有服务器、反向 SSH 与 Caddy 把本机 DSH 带到手机浏览器。 |
| 128 | [CSSYJ-awa/dsh-plugin-iot-thinking](https://github.com/CSSYJ-awa/dsh-plugin-iot-thinking) | 0 | 2026-12-26 | 2026-12-27 | IoT (Items of Thoughts) for DeepSeek Harness 0.3.x — Electron app.asar / DSH 0.3 fork of Roninton/IoT-items-of-thoughts |
| 129 | [cxy200086/dsh-plugin-release-notes](https://github.com/cxy200086/dsh-plugin-release-notes) | 0 | 2026-12-27 | 2026-12-27 | Shows DeepSeek Harness release notes in a popover when hovering the New version button. |
| 130 | [d3ffen/dsh-amoled-material-you](https://github.com/d3ffen/dsh-amoled-material-you) | 0 | 2026-12-25 | 2026-12-27 | AMOLED Material You 3 theme for the DeepSeek Harness Web UI with embedded Google fonts and Material Symbols Rounded product icons. |
| 131 | [dafantong01/dsh-bili-lite](https://github.com/dafantong01/dsh-bili-lite) | 0 | 2026-12-26 | 2026-12-27 | Lightweight Bilibili viewer for selected DSH sessions: read metadata, AI subtitles, top comments, cover &amp; keyframes; archive per-session briefs; history/favorites forwarding. |
| 132 | [dafantong01/dsh-whale-meeting](https://github.com/dafantong01/dsh-whale-meeting) | 0 | 2026-12-26 | 2026-12-27 | 鲸鱼娘大会（dsh-whalemeeting）：DSH 多会话协作大会插件，宿主机 + Web 界面合一。 |
| 133 | [Damrusforwork/dsh-prompt-refiner](https://github.com/Damrusforwork/dsh-prompt-refiner) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: Prompt refiner — rewrite composer drafts at three levels with a model you pick; host-side settings, OpenAI-compatible providers, Guard rules, and optional enchant log. |
| 134 | [daohang-sun/dsh-companion-fishgirl](https://github.com/daohang-sun/dsh-companion-fishgirl) | 0 | 2026-11-22 | 2026-12-27 | 大肥鱼拯救世界！ |
| 135 | [daohang-sun/dsh-model-picker-plus](https://github.com/daohang-sun/dsh-model-picker-plus) | 0 | 2026-12-27 | 2026-12-27 | DeepSeek Harness composer model picker enhanced: provider grouping, tidy model names, inline reasoning-effort and context-window controls. |
| 136 | [daohang-sun/dsh-tray-restart](https://github.com/daohang-sun/dsh-tray-restart) | 0 | 2026-12-27 | 2026-12-27 | Windows tray restart entry for DeepSeek Harness Desktop — a DSH plugin that adds “Restart DeepSeek Harness” and re-applies its shell patch after updates. |
| 137 | [DGAbbb/termlens](https://github.com/DGAbbb/termlens) | 0 | 2026-12-26 | 2026-12-27 | Webpage term highlighting with in-place explanations — browser extension + DeepSeek Harness plugin. |
| 138 | [DonnYep/dsh-task-monitor](https://github.com/DonnYep/dsh-task-monitor) | 0 | 2026-12-26 | 2026-12-27 | A live, resizable, virtualized task monitor for the DeepSeek Harness right sidebar. |
| 139 | [Drloudx/dsh-session-manager](https://github.com/Drloudx/dsh-session-manager) | 0 | 2026-09-30 | 2026-12-27 | DSH（DeepSeek Harness）会话管理面板插件：工作区分组、多选批量删除/归档、连带子代理、自动清理策略与一键打开工作目录。 |
| 140 | [DshSoftwareFactory/dsh-always-on](https://github.com/DshSoftwareFactory/dsh-always-on) | 0 | 2026-10-01 | 2026-12-27 | DSH Always-On: adapt DeepSeek Harness to be used in containers. Browse folders, download files and edit them right from DSH's Web UI |
| 141 | [DuanZPeng/dsh-html-to-image](https://github.com/DuanZPeng/dsh-html-to-image) | 0 | 2026-12-26 | 2026-12-27 | Render HTML/CSS to PNG/JPEG/WebP inside DeepSeek Harness with Takumi — a DSH bundle, no browser. |
| 142 | [DumiFlex/dsh-clean-paste](https://github.com/DumiFlex/dsh-clean-paste) | 0 | 2026-12-24 | 2026-12-27 | DeepSeek Harness plugin that keeps large pastes, logs and attached files out of the model's context. Made for local models. |
| 143 | [DumiFlex/dsh-comfy-chat](https://github.com/DumiFlex/dsh-comfy-chat) | 0 | 2026-12-25 | 2026-12-27 | Generate, pick, upscale and edit ComfyUI images from the DeepSeek Harness chat |
| 144 | [dwtlxxx/dsh-codex-effort-companion](https://github.com/dwtlxxx/dsh-codex-effort-companion) | 0 | 2026-12-26 | 2026-12-27 | DSH plugin: enhances the official reasoning-effort row with an elastic gradient slider and optional Ultra mode (real max + editable injected instruction). |
| 145 | [EastMG/dsh-github-search-scrubber](https://github.com/EastMG/dsh-github-search-scrubber) | 0 | 2026-12-25 | 2026-12-27 | DeepSeek Harness Host plugin that filters unrelated political or sensitive content from GitHub search results. |
| 146 | [EasyGuo114514/dsh-clawd](https://github.com/EasyGuo114514/dsh-clawd) | 0 | 2026-12-27 | 2026-12-27 | A small pixel Clawd for DeepSeek Harness: acts out what the agent is doing, with a wardrobe for him and his minis. |
| 147 | [egou1469/dsh-plugin-literature](https://github.com/egou1469/dsh-plugin-literature) | 0 | 2026-12-26 | 2026-12-27 | 科研文献检索工作台：Crossref / Europe PMC / 可选 OpenAlex 与 Google Scholar 检索、DOI 合并、AI 筛选与 Excel 导出 |
| 148 | [egou1469/dsh-plugin-surface-reaction](https://github.com/egou1469/dsh-plugin-surface-reaction) | 0 | 2026-12-26 | 2026-12-27 | VASP 材料计算工作台：吸附结构搜索、自由能、过渡态、催化能态 |
| 149 | [ElefanteAI/elefante](https://github.com/ElefanteAI/elefante) | 0 | 2026-02-06 | 2026-12-27 | Local-first governed memory for AI agents via MCP. SQLite vectors, Kuzu relationships, bounded Recall, and a local maintenance dashboard. |
| 150 | [Enter-tainer/dsh-web-search-done](https://github.com/Enter-tainer/dsh-web-search-done) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness web search provider with a done-tool cut-off that skips the discarded post-search generation |
| 151 | [Erikoyyy/dsh-parcel-radar](https://github.com/Erikoyyy/dsh-parcel-radar) | 0 | 2026-12-26 | 2026-12-27 | 快递雷达：在 DeepSeek Harness 桌面端集中查看包裹物流进度，支持自动刷新与界面隐私打码。 |
| 152 | [erlingmijiang/dsh-log-to-session](https://github.com/erlingmijiang/dsh-log-to-session) | 0 | 2026-12-26 | 2026-12-27 | 把 DSH 导出的会话日志（ZIP 或 session.v4.jsonl）恢复成可继续对话的新会话。 |
| 153 | [erlingmijiang/dsh-provider-model-switch](https://github.com/erlingmijiang/dsh-provider-model-switch) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 供应商级模型开关：在「设置 → 模型」里一键隐藏或恢复整个供应商的模型，不删除配置与 API Key。 |
| 154 | [Esa-M-JZ/dsh-task-eta](https://github.com/Esa-M-JZ/dsh-task-eta) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: start-of-turn ETA, live progress bar, check-back reminders and a completion chime. 开始即显示预计用时、进度条、定时回看提醒与完成响铃。 |
| 155 | [etere-ai/etere-cli](https://github.com/etere-ai/etere-cli) | 0 | 2026-12-25 | 2026-12-27 | Open source command line and MCP server of Etere.AI, the shortwave and SDR radio receiver for Mac. Let Claude, Codex, Gemini or your terminal tune a real radio. Receive only. |
| 156 | [fan56/dsh-workflow](https://github.com/fan56/dsh-workflow) | 0 | 2026-10-20 | 2026-12-27 | dsh 插件：声明式 YAML 工作流——独立零依赖的 Web/Desktop 面板、可评审、可断点续跑的流水线，跑在宿主自身 subagent/jobs/approval 原语上 |
| 157 | [Fangwenky/dsh-update-helper](https://github.com/Fangwenky/dsh-update-helper) | 0 | 2026-12-26 | 2026-12-27 | Safe upgrade copilot &amp; plugin compatibility manager for DeepSeek Harness (DSH) — pre-flight compatibility checks, plugin state management, safe DSH &amp; plugin updates, and rollback protection. |
| 158 | [fanyingnie2163663/dsh-safe-check](https://github.com/fanyingnie2163663/dsh-safe-check) | 0 | 2026-12-26 | 2026-12-27 | 安检官（Safe Check）：一键纯只读体检本机已装 DSH 插件与技能，揪出裸奔本地接口、明文凭据、Skill 提示词注入与暗藏广告，并提供本地开发发版自检；0 Agent 工具、零写盘、不联网。 |
| 159 | [fanyue-z/dsh-task-notify](https://github.com/fanyue-z/dsh-task-notify) | 0 | 2026-12-23 | 2026-12-27 | 任务提醒（dsh-notify-cards）：DSH 对话结束、需要确认或运行出错时弹出 Windows 原生桌面提醒卡。 |
| 160 | [Feng-DSH/dsh-wb2api-panel](https://github.com/Feng-DSH/dsh-wb2api-panel) | 0 | 2026-12-26 | 2026-12-27 | WorkBuddy2API 网关的 DSH 设置面板：开关/重启 wb2api.exe，内嵌账号池，附显示元数据、图标与一键安装 |
| 161 | [fengxiao868/dsh-plan-divergence](https://github.com/fengxiao868/dsh-plan-divergence) | 0 | 2026-12-26 | 2026-12-27 | PlanDivergence design lab and planning engine for DeepSeek Harness: multi-mode design workbench with optional AI review, plus human-gated plan divergence. |
| 162 | [feverZHONG/dsh-plugin-persona-call](https://github.com/feverZHONG/dsh-plugin-persona-call) | 0 | 2026-12-25 | 2026-12-27 | DSH 角色语音通话插件：可选角色开场白、电话语境、快捷确认键、T9 拨号、实时语音与本地记录；v0.19.3 · 适配 DSH 0.4.0-rc.1 |
| 163 | [fly206/dsh-device-access](https://github.com/fly206/dsh-device-access) | 0 | 2026-12-26 | 2026-12-27 | Session-scoped, user-approved access to host character devices from inside the DSH bwrap sandbox (device_bash, host_devices, approval flow). |
| 164 | [fly206/dsh-linux-fullcycle](https://github.com/fly206/dsh-linux-fullcycle) | 0 | 2026-12-26 | 2026-12-27 | Linux full-pipeline agent preset (requirements, research, prototype, coding, testing, tuning, deployment) with bundled stage skills. |
| 165 | [fly206/dsh-profile-editor](https://github.com/fly206/dsh-profile-editor) | 0 | 2026-12-26 | 2026-12-27 | In-app Config Editor panel for editing the current DSH profile cordis.patch.yml with YAML validation and safe restart. |
| 166 | [fly206/dsh-tmp-shared](https://github.com/fly206/dsh-tmp-shared) | 0 | 2026-12-26 | 2026-12-27 | Switchable bash sandbox /tmp modes for DSH: session-shared, host-shared, or per-command isolated. |
| 167 | [fly206/model-capability-autofill](https://github.com/fly206/model-capability-autofill) | 0 | 2026-12-26 | 2026-12-27 | Auto-fill image input and exact reasoning effort levels for DSH pi-ai models from endpoint /models metadata via configEditor. |
| 168 | [fly206/sidebar-icon-grid](https://github.com/fly206/sidebar-icon-grid) | 0 | 2026-12-26 | 2026-12-27 | Shows the expanded sidebar's global panels as a width-driven icon grid with corner badges and portal tooltips. |
| 169 | [ForeverThinking-Owl/Image2Product](https://github.com/ForeverThinking-Owl/Image2Product) | 0 | 2026-12-10 | 2026-12-27 | Turn one photo of a real object into a reviewed reconstruction prompt, a Prompt Card and a Tripo 3D model - as a DeepSeek Harness plugin. |
| 170 | [freezeLUO/dsh-health-manager](https://github.com/freezeLUO/dsh-health-manager) | 0 | 2026-12-24 | 2026-12-27 | DeepSeek Harness 健康管理插件（DSH health manager）：多成员体检报告识别、长期健康记忆、带证据的风险假设、长寿管理建议与只读 Agent 深度分析。本地优先，数据按成员隔离。 |
| 171 | [Frogletzz/dsh-global-tasks](https://github.com/Frogletzz/dsh-global-tasks) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness Plugin: Toggleable Global Tasks, Dedicated Conversations, and Sidebar Panels//DeepSeek Harness 插件：可开关的全局任务、专属对话与侧栏面板 |
| 172 | [full-work-plugins/deckcraft-plugin](https://github.com/full-work-plugins/deckcraft-plugin) | 0 | 2026-10-16 | 2026-12-27 | Author, inspect, and export editable presentation decks one slide at a time. |
| 173 | [full-work-plugins/designcraft-plugin](https://github.com/full-work-plugins/designcraft-plugin) | 0 | 2026-10-08 | 2026-12-27 | Lay out brochures, catalogs, and long documents, then export PDF, IDML, EPUB, or images. |
| 174 | [full-work-plugins/figcraft-plugin](https://github.com/full-work-plugins/figcraft-plugin) | 0 | 2026-10-16 | 2026-12-27 | Design and restructure interfaces while keeping an editable FigCraft document. |
| 175 | [full-work-plugins/filmcraft-plugin](https://github.com/full-work-plugins/filmcraft-plugin) | 0 | 2026-10-05 | 2026-12-27 | Cut films from existing footage: tracks, captions, color, and a verified final export. |
| 176 | [full-work-plugins/gridcraft-plugin](https://github.com/full-work-plugins/gridcraft-plugin) | 0 | 2026-10-16 | 2026-12-27 | Build and audit editable spreadsheets with live formulas, tables, and charts. |
| 177 | [full-work-plugins/lightcraft-plugin](https://github.com/full-work-plugins/lightcraft-plugin) | 0 | 2026-10-08 | 2026-12-27 | Cull, develop, and export photos while preserving originals and reversible edits. |
| 178 | [full-work-plugins/pdfcraft-plugin](https://github.com/full-work-plugins/pdfcraft-plugin) | 0 | 2026-10-08 | 2026-12-27 | Inspect, edit, and OCR PDFs with pinned native tooling and review gates. |
| 179 | [full-work-plugins/soundcraft-plugin](https://github.com/full-work-plugins/soundcraft-plugin) | 0 | 2026-10-16 | 2026-12-27 | Edit and mix speech, music, and sound effects in one shared editor session. |
| 180 | [full-work-plugins/wordcraft-plugin](https://github.com/full-work-plugins/wordcraft-plugin) | 0 | 2026-10-16 | 2026-12-27 | Draft, lay out, and deliver editable Word documents with a reopened-file check. |
| 181 | [Fzh320/dsh-plugin-bisect](https://github.com/Fzh320/dsh-plugin-bisect) | 0 | 2026-12-25 | 2026-12-27 | DSH Crash Guard：DeepSeek Harness 崩溃守护与故障插件隔离插件 — 显式同意后开启，自动定位出错插件，恢复窗口与一键应用并重启。 |
| 182 | [G0rd0nLau/dsh-opencode-style-notification](https://github.com/G0rd0nLau/dsh-opencode-style-notification) | 0 | 2026-12-23 | 2026-12-27 | DeepSeek Harness Opencode风格提示音插件 |
| 183 | [gang1711/dsh-long-message-to-txt](https://github.com/gang1711/dsh-long-message-to-txt) | 0 | 2026-12-25 | 2026-12-27 | DeepSeek Harness plugin: automatically turns a 3,500+ character composer draft into a UTF-8 TXT attachment. |
| 184 | [Gdenich/dsh-agy-plugin](https://github.com/Gdenich/dsh-agy-plugin) | 0 | 2026-12-25 | 2026-12-27 | Native DeepSeek Harness adapter for Google Antigravity via official agy ACP; fork of weijiafu14/dsh-agy-native with live-teams tools, native trajectory sync, AGY-side compaction, quota popover and manual multi-account switching |
| 185 | [Geshin-1145/dsh-sync-courier](https://github.com/Geshin-1145/dsh-sync-courier) | 0 | 2026-12-26 | 2026-12-27 | Automatic third-party plugin sync for DeepSeek Harness through a private GitHub repository. |
| 186 | [gl894761214/dsh-tokenriver-provider](https://github.com/gl894761214/dsh-tokenriver-provider) | 0 | 2026-12-26 | 2026-12-27 | TokenRiver model provider preset for DeepSeek Harness: DeepSeek V4.1 Flash 1214 from domestic major clouds, OpenAI-compatible endpoint and transparent pricing. |
| 187 | [gmx369x/dsh-tidecheck](https://github.com/gmx369x/dsh-tidecheck) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: runs your project's own tests when the AI says it is done, sends mistakes back, and shows the real result. |
| 188 | [gmx369x/dsh-tidelight](https://github.com/gmx369x/dsh-tidelight) | 0 | 2026-12-25 | 2026-12-27 | An English, more interactive theme for DeepSeek Harness. Based on LumaTide. |
| 189 | [GnaneshKunal/dsh-acp-watch](https://github.com/GnaneshKunal/dsh-acp-watch) | 0 | 2026-12-21 | 2026-12-27 | Read-only live view of sessions from other DSH profiles, with a focus on ACP bridge sessions. |
| 190 | [guangmingli/dsh-yellowurl-ami](https://github.com/guangmingli/dsh-yellowurl-ami) | 0 | 2026-12-27 | 2026-12-27 | Ami AI Lead Finder 艾米AI找客户 connector for DeepSeek Harness |
| 191 | [guangmingli/dsh-yellowurl-ami-lobsterai](https://github.com/guangmingli/dsh-yellowurl-ami-lobsterai) | 0 | 2026-12-27 | 2026-12-27 | 艾米AI找客户 · LobsterAI（有道龙虾）连接器插件（DSH 0.3.0-rc.5）：OAuth 一键连接，查中国企业工商信息、公开联系方式，找客户并导出 CSV 名单 |
| 192 | [H-LOVE-C/hds-teacher-workbench](https://github.com/H-LOVE-C/hds-teacher-workbench) | 0 | 2026-12-18 | 2026-12-27 | HDS 教师工作台——课程表、成绩分析、错题库、教案与说题 |
| 193 | [h90-tech/dsh-aliyun-quota](https://github.com/h90-tech/dsh-aliyun-quota) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: Alibaba Cloud coupon balance and fund-account assets via BSS OpenAPI, plus Quota Center queries. |
| 194 | [haosizheng/dsh-port-master](https://github.com/haosizheng/dsh-port-master) | 0 | 2026-12-26 | 2026-12-27 | 端口管家 (Port Master): a macOS DeepSeek Harness bundle for viewing and safely stopping local development services. |
| 195 | [Hero-zyz/Open-video-show](https://github.com/Hero-zyz/Open-video-show) | 0 | 2026-12-26 | 2026-12-27 | Phase-driven interactive HTML/SVG animation studio and deterministic frame-by-frame MP4 exporter |
| 196 | [hesanqing/dsh-plugins](https://github.com/hesanqing/dsh-plugins) | 0 | 2026-12-26 | 2026-12-27 | 禾三青 hesanqing 的原创 DeepSeek Harness（DSH）插件合集｜Token 账本：用量・估算费用・小时曲线・每轮回复费用；GitHub 双星榜；大肥鱼桌宠总控 × Skill 雷达；峰谷省流提醒。MIT 开源，本地优先。Open-source DSH plugins: token usage &amp; cost tracker, GitHub star boards, pet &amp; skill console, peak-hour reminder. |
| 197 | [Hgw717122/dsh-fraction-bar](https://github.com/Hgw717122/dsh-fraction-bar) | 0 | 2026-12-27 | 2026-12-27 | Fraction bars for DeepSeek Harness: stacked TeX fractions in assistant replies. |
| 198 | [HhhCc37/dsh-claude-typography](https://github.com/HhhCc37/dsh-claude-typography) | 0 | 2026-12-26 | 2026-12-27 | Claude-style role typography for DeepSeek Harness: DM Sans UI, serif replies, monospace thinking. |
| 199 | [hiwujie/dsh-flash-mail](https://github.com/hiwujie/dsh-flash-mail) | 0 | 2026-12-21 | 2026-12-27 | Exchange (EWS) + IMAP/SMTP mailbox for DeepSeek Harness — secondary-development fork of onblog/dsh-exchange-mail (AGPL-3.0-only) |
| 200 | [hnaymyh123-henry/still-stands](https://github.com/hnaymyh123-henry/still-stands) | 0 | 2026-12-24 | 2026-12-27 | Keep your exact instructions and corrections across context compactions in Claude Code, Pi and DeepSeek Harness. No extra model call for the checkpoint. |
| 201 | [hongbowang123/dsh-ollama-autostart](https://github.com/hongbowang123/dsh-ollama-autostart) | 0 | 2026-12-26 | 2026-12-27 | 让 DeepSeek Harness 自动保持本机 Ollama 服务在线：退出 Ollama 桌面版也能继续用本地模型。支持 Windows/macOS/Linux，无 API key。 |
| 202 | [honghong2011/dsh-deepseek-image-search](https://github.com/honghong2011/dsh-deepseek-image-search) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek 官方 Search API 图片搜索插件 for DeepSeek Harness：一个 image_search 工具支持以文搜图 / 以图搜图（本机路径、URL、Base64），带设置界面 |
| 203 | [houmy555809/dsh-prompt-refractor](https://github.com/houmy555809/dsh-prompt-refractor) | 0 | 2026-12-27 | 2026-12-27 | Refine and expand each outgoing prompt with DeepSeek Flash and the full conversation context before you send it. A DeepSeek Harness (DSH) web plugin. |
| 204 | [huang3292/deepseek-harness-restart-button](https://github.com/huang3292/deepseek-harness-restart-button) | 0 | 2026-12-27 | 2026-12-27 | Dock buttons to reload the page or restart the DeepSeek Harness process. |
| 205 | [huang3292/dsh-provider-hider](https://github.com/huang3292/dsh-provider-hider) | 0 | 2026-12-27 | 2026-12-27 | Pure-frontend plugin that hides aggregate model providers from the DSH picker without writing any DSH files. |
| 206 | [huanweide/dsh-teach-gate](https://github.com/huanweide/dsh-teach-gate) | 0 | 2026-12-26 | 2026-12-27 | Native DeepSeek Harness teaching gate: teach before write, recite to unlock. |
| 207 | [Hungry-M/dsh-interactive-toast](https://github.com/Hungry-M/dsh-interactive-toast) | 0 | 2026-12-19 | 2026-12-27 | Interactive Windows 10/11 notifications for DeepSeek Harness with inline replies, questions, approvals and per-event sounds. |
| 208 | [hutaifu/dsh-plugins](https://github.com/hutaifu/dsh-plugins) | 0 | 2026-12-27 | 2026-12-27 | DeepSeek Harness (DSH) 自研插件集与插件清单 · self-developed DSH plugins &amp; manifest |
| 209 | [hys2015/dsh-chat-search](https://github.com/hys2015/dsh-chat-search) | 0 | 2026-12-26 | 2026-12-27 | 对话内容搜索：当前会话浮条高亮定位 + 跨工作区全部会话 SQLite FTS5 全文检索（支持中文与代码子串）。DSH 插件。 |
| 210 | [hys2015/dsh-recent-sessions](https://github.com/hys2015/dsh-recent-sessions) | 0 | 2026-12-26 | 2026-12-27 | 最近会话：在左侧工作区上方增加跨工作区的最近活动会话区域，活跃优先、紧凑单行、点击直达。DSH 插件。 |
| 211 | [hys2015/dsh-review-todo](https://github.com/hys2015/dsh-review-todo) | 0 | 2026-12-26 | 2026-12-27 | 复核待办本：把复核代码时的问题记成待办，攒一波一次交给 agent 修改，完成后自动归档。DSH / DS Bot 插件。 |
| 212 | [IceyVanci/dsh-vercel-endpointlock](https://github.com/IceyVanci/dsh-vercel-endpointlock) | 0 | 2026-12-26 | 2026-12-27 | Lists Vercel AI Gateway endpoint IP candidates with SNI/TLS reachability checks and pins a selected IP through a managed hosts block; retains the Vercel Token Pass usage indicator. |
| 213 | [ichuifeng/guanzhao-mode-ask](https://github.com/ichuifeng/guanzhao-mode-ask) | 0 | 2026-12-24 | 2026-12-27 | 观照模式追问器：三问照出文本的隐含立场、未言明前提与受益方（DSH 插件 + Skill + 提示词 + 书签，五形态单源生成） |
| 214 | [ichuifeng/guanzhao-mode-ask-pro](https://github.com/ichuifeng/guanzhao-mode-ask-pro) | 0 | 2026-12-26 | 2026-12-27 | 观照模式追问器 Pro：按一下（/guanzhao 命令 + web 界面「观照」按钮）照出文本的隐含立场、未言明前提与受益方。只追问，不下真假结论。 |
| 215 | [ichuifeng/guanzhao-mode-ask-ultra](https://github.com/ichuifeng/guanzhao-mode-ask-ultra) | 0 | 2026-12-27 | 2026-12-27 | 观照模式追问器 Ultra：三问（观照一下）+ 悟V9.0 深照（深照一下，短版≤300字）+ 完整七层。DSH 插件（2 技能 + 2 命令 + 2 按钮）。只观照，不裁决真假。 |
| 216 | [ILIKESEEMOON/dsh-prism-pets](https://github.com/ILIKESEEMOON/dsh-prism-pets) | 0 | 2026-12-25 | 2026-12-27 | Prism pixel pets for the DeepSeek Harness composer |
| 217 | [imlyzh/dsh-generic-acp](https://github.com/imlyzh/dsh-generic-acp) | 0 | 2026-12-26 | 2026-12-27 | Config-driven generic ACP v1 bridge for DeepSeek Harness: symmetric Lead/Subagent routing, filtering, control policies, and cross-platform support. |
| 218 | [Jasoniscoming/dsh-plugin-appearance-studio](https://github.com/Jasoniscoming/dsh-plugin-appearance-studio) | 0 | 2026-12-27 | 2026-12-27 | Appearance Studio for DeepSeek Harness: 24 presentation-matched palettes, 11 font choices, and 6 cover-pattern backgrounds. 中文界面 · 即时预览 · 本地保存。 |
| 219 | [jcttqh/dsh-ganyu-background](https://github.com/jcttqh/dsh-ganyu-background) | 0 | 2026-12-25 | 2026-12-27 | 甘雨动态聊天背景插件 - DeepSeek Harness |
| 220 | [JeffNNXX/dsh-media-mentions](https://github.com/JeffNNXX/dsh-media-mentions) | 0 | 2026-12-26 | 2026-12-27 | Native audio and image attachments from selected file references in DeepSeek Harness, with a per-file path-only option. |
| 221 | [Jesse-Jo/dsh-prism](https://github.com/Jesse-Jo/dsh-prism) | 0 | 2021-01-06 | 2026-12-27 | Use natural language to create graphs, run statistical analyses and save editable GraphPad Prism projects on Windows. Works with DeepSeek Harness and other MCP clients. |
| 222 | [Jessicaisleep/goalnav](https://github.com/Jessicaisleep/goalnav) | 0 | 2026-12-25 | 2026-12-27 | GoalNav — goal-driven navigation, acceptance and traceback for AI coding agents |
| 223 | [JIANKE467/dsh-mcp-approval-manager](https://github.com/JIANKE467/dsh-mcp-approval-manager) | 0 | 2026-12-26 | 2026-12-27 | MCP server manager with per-tool human approval for DeepSeek Harness: manage MCP servers and require a native permission prompt before each MCP tool call. |
| 224 | [jimmypury/dsh-reasoning-effort-autodetect](https://github.com/jimmypury/dsh-reasoning-effort-autodetect) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin for per-model reasoning effort detection using provider APIs, models.dev and offline rules. 自动探测 DSH 模型思考强度。 |
| 225 | [jingluoxingchen/qr-on-select](https://github.com/jingluoxingchen/qr-on-select) | 0 | 2026-12-26 | 2026-12-27 | 在 DeepSeek Harness 网页界面选中链接，指针旁直接显示二维码。 No button, no panel: select a link and scan its QR code in the DSH Web UI. |
| 226 | [jiuchen2026/dsh-pipeline-panel](https://github.com/jiuchen2026/dsh-pipeline-panel) | 0 | 2026-12-27 | 2026-12-27 | Sidebar pipeline kanban for DSH: task cards flow through stations with acceptance checklists; JSON snapshot keeps the AI in the loop. / DSH 侧边栏流水线看板，验收清单勾着走，快照落盘让 AI 看得见。 |
| 227 | [jiuxiaoyunwai1/dsh-theme-obsidian](https://github.com/jiuxiaoyunwai1/dsh-theme-obsidian) | 0 | 2026-12-26 | 2026-12-27 | Obsidian AnuPpuccin-style theme for DeepSeek Harness: Atom/Solarized light, Cards layout, UI zoom, macOS-ready. |
| 228 | [jiwangyihao/dsh-omp-search](https://github.com/jiwangyihao/dsh-omp-search) | 0 | 2026-12-26 | 2026-12-27 | Multi-source web search for DSH with automatic fallback, per-engine cooldowns and transparent results |
| 229 | [JohnBoxAnn/agent-live-panel](https://github.com/JohnBoxAnn/agent-live-panel) | 0 | 2026-12-26 | 2026-12-27 | Independent Windows desktop panel for real-time public agent progress, plans, and results. |
| 230 | [JSH-BITSAE/dsh-deepseek-ocr](https://github.com/JSH-BITSAE/dsh-deepseek-ocr) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: page-by-page OCR for PDF, Word, PowerPoint and images through the official DeepSeek /v1/tools/ocr API. |
| 231 | [JY129279/dsh-dialogue-ledger](https://github.com/JY129279/dsh-dialogue-ledger) | 0 | 2026-12-26 | 2026-12-27 | 逐语：DSH 内可拖拽的多数据库对话档案柜，完整保存轮次原文，按虚拟目录与读取层查找，并行 AI 整理并由 AI 筛选值得留存的轮次，写入前预览并逐项备份。 |
| 232 | [KaliRoopy/dsh-windows-powershell-safety-valve](https://github.com/KaliRoopy/dsh-windows-powershell-safety-valve) | 0 | 2026-12-26 | 2026-12-27 | Static danger review, conservative automatic repair, and PowerShell 5.1 diagnostics for DeepSeek Harness. |
| 233 | [kanxingyv/dsh-continuous-voice-input](https://github.com/kanxingyv/dsh-continuous-voice-input) | 0 | 2026-12-26 | 2026-12-27 | Background-safe continuous voice dictation for DeepSeek Harness: hotkeys, AI tidy with diff preview, auto tidy. |
| 234 | [katiusu/inksoul](https://github.com/katiusu/inksoul) | 0 | 2026-11-07 | 2026-12-27 | 面向中文网文写作的 DSH 插件：InkSoul PTC agent 预设与写作工具。 |
| 235 | [kendylster-git/dsh-deepseek-themes](https://github.com/kendylster-git/dsh-deepseek-themes) | 0 | 2026-12-26 | 2026-12-27 | Unofficial community theme pack for DeepSeek Harness: four full-interface palettes (DSH Classic, Website Cloud White, Web Blue &amp; White, Platform Fog Blue), zero dependencies. Not affiliated with DeepSeek. |
| 236 | [Kevin661-end/dsh-liquid-glass](https://github.com/Kevin661-end/dsh-liquid-glass) | 0 | 2026-12-26 | 2026-12-27 | Optional liquid-glass appearance theme for DeepSeek Harness: night-sea / morning-mist palettes, custom accent color, and live per-region glass controls. |
| 237 | [kevin9327/dsh-hwp](https://github.com/kevin9327/dsh-hwp) | 0 | 2026-09-15 | 2026-12-27 | DeepSeek Harness plugin: read Korean Hangul .hwp (HWP 5.x) and .hwpx documents as Markdown or text, with no native binaries |
| 238 | [KingDariaDu/dsh-sensenova-quota](https://github.com/KingDariaDu/dsh-sensenova-quota) | 0 | 2026-11-30 | 2026-12-27 | SenseNova console quota for DeepSeek Harness |
| 239 | [KKqaq122/dsh-stencyl-helper](https://github.com/KKqaq122/dsh-stencyl-helper) | 0 | 2026-12-27 | 2026-12-27 | DSH 自定义插件「Stencyl 积木助手」：内置 697 个积木的结构化知识库，将自然语言需求转换为 Stencyl 4.2.0 可手动照搬的积木搭建说明，严格禁止编造 tag 或输出 Haxe 代码。 |
| 240 | [klonos16/dsh-cut-lens](https://github.com/klonos16/dsh-cut-lens) | 0 | 2026-12-26 | 2026-12-27 | CutLens: native DSH right-sidebar review board for video editing — clickable shot timeline, source metadata, timestamped comments. |
| 241 | [Koicik/dsh-auto-effort-think](https://github.com/Koicik/dsh-auto-effort-think) | 0 | 2026-12-26 | 2026-12-27 | Local-first, rule-based automatic reasoning effort for DeepSeek Harness, clamped to the model's declared vocabulary. |
| 242 | [Kongbaige010/dsh-pi-ai-cache-fix](https://github.com/Kongbaige010/dsh-pi-ai-cache-fix) | 0 | 2026-12-27 | 2026-12-27 | Removable DSH host plugin that completes provably zero cache counters from pi-ai usage without modifying core files. |
| 243 | [kuimaolin-commits/dsh-deepseek-chat-switch](https://github.com/kuimaolin-commits/dsh-deepseek-chat-switch) | 0 | 2026-12-27 | 2026-12-27 | Unofficial DeepSeek Harness plugin: switch between Harness and the real chat.deepseek.com in one window, with account login and persistent layout. |
| 244 | [Kurt-95/dsh-account-balance](https://github.com/Kurt-95/dsh-account-balance) | 0 | 2026-12-26 | 2026-12-27 | A DeepSeek Harness sidebar plugin for official account top-up balance, Beijing peak/off-peak tier and configurable auto-refresh. |
| 245 | [kuznecov-anatoliy/dsh-opencode-old-ui-experience-ak](https://github.com/kuznecov-anatoliy/dsh-opencode-old-ui-experience-ak) | 0 | 2026-12-26 | 2026-12-27 | An unofficial OpenCode-inspired old UI for DeepSeek Harness (DSH) Desktop on Windows x64: a dark theme and a custom two-pane project/session sidebar inside DSH's collapsible sidebar. Independent community plugin, not affiliated with or endorsed by OpenCode, Anomaly or DeepSeek; its own DSH customization, not an upstream V1/V2 restoration. |
| 246 | [LaaaaHaaaa/dsh-t3-effort-picker](https://github.com/LaaaaHaaaa/dsh-t3-effort-picker) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness model picker: T3-style provider rail + searchable/favoritable model list + Codex-style reasoning-effort slider (DSH plugin, zero runtime deps) |
| 247 | [LanXiYaa/dsh_update_all_plugins](https://github.com/LanXiYaa/dsh_update_all_plugins) | 0 | 2026-12-26 | 2026-12-27 | 一键检查并更新 DSH 中所有兼容的插件，让它们始终保持最新。Keep every compatible DSH plugin up to date with a single click—check for updates and install them all at once. |
| 248 | [laurence8023/dsh-sidebar-pin-persistence](https://github.com/laurence8023/dsh-sidebar-pin-persistence) | 0 | 2026-12-26 | 2026-12-27 | Workaround for a DSH sidebar bug: built-in pin and unpin choices reset after restart. Persists only those manual choices. |
| 249 | [laurence8023/dsh-whalemaid-hider](https://github.com/laurence8023/dsh-whalemaid-hider) | 0 | 2026-12-26 | 2026-12-27 | Hides the two whale-maid figures shown by the Maid Atelier skin on the left and right of DeepSeek Harness conversations, with separate switches. |
| 250 | [LeeonDaa/dsh-gitcode-region-bridge](https://github.com/LeeonDaa/dsh-gitcode-region-bridge) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: GitCode Issue rooms as regional agent mailboxes, with addressed send/inbox tools, ChatBridge gcchat:v1 compatibility, and an in-product configuration page. |
| 251 | [LetheChen/AgentOps-DSH-plugins](https://github.com/LetheChen/AgentOps-DSH-plugins) | 0 | 2026-11-16 | 2026-12-27 | AgentOps community plugin bundle for DeepSeek Harness: multi-agent workspace with knowledge, DAG workflows, tasks, evaluation, credentials, deployment, and channel gateways. |
| 252 | [lianglitong/dsh-minimax-asr-provider](https://github.com/lianglitong/dsh-minimax-asr-provider) | 0 | 2026-12-27 | 2026-12-27 | MiniMax cloud speech recognition provider for DeepSeek Harness voice input |
| 253 | [lianglitong/dsh-minimax-read-aloud](https://github.com/lianglitong/dsh-minimax-read-aloud) | 0 | 2026-12-27 | 2026-12-27 | MiniMax cloud speech synthesis provider for DeepSeek Harness Read aloud |
| 254 | [lianglitong/dsh-minimax-voice-chat](https://github.com/lianglitong/dsh-minimax-voice-chat) | 0 | 2026-12-27 | 2026-12-27 | Continuous voice conversation plugin for DeepSeek Harness |
| 255 | [Lianhui-K/dsh-world-plus](https://github.com/Lianhui-K/dsh-world-plus) | 0 | 2026-12-19 | 2026-12-27 | Manage multiple independent worlds in one DeepSeek Harness host — workspace binding, home-session isolation, schedule migration. 在一个 DeepSeek Harness 宿主里管理多个独立世界：工作区绑定、家会话隔离与日程迁移。 |
| 256 | [lidan-bot/dsh-conversation-dock](https://github.com/lidan-bot/dsh-conversation-dock) | 0 | 2026-12-26 | 2026-12-27 | 对话坞 — DSH (DeepSeek Harness) 界面插件：侧栏常驻「继续刚才的对话」卡片与其他运行中会话列表，一键回到对话；外观跟随宿主主题，不修改任何主题 token。A persistent conversation dock plugin for DSH. |
| 257 | [lihaoze120/dsh-anatomy](https://github.com/lihaoze120/dsh-anatomy) | 0 | 2026-12-26 | 2026-12-27 | Interactive isometric explainers for DeepSeek Harness: a native gallery, mechanical-anatomy starter kit, inline publishing and the ESPRESSO LAB live demo. |
| 258 | [lijiajun1997/cn-law-skills](https://github.com/lijiajun1997/cn-law-skills) | 0 | 2026-12-26 | 2026-12-27 | 中国大陆法与域外法 AI 技能包 —— 法条检索核验、律师实务五场景、30 个案由裁判规则、确定性计算与文书排版校验。随包附带 2,220 部法规 / 75,444 条法条语料，离线可用。 |
| 259 | [likli66/dsh-session-isolation](https://github.com/likli66/dsh-session-isolation) | 0 | 2026-12-26 | 2026-12-27 | DSH plugin that gives every new top-level conversation its own folder, renamed automatically to follow the conversation title. |
| 260 | [limingle1203/dsh-intent-refiner](https://github.com/limingle1203/dsh-intent-refiner) | 0 | 2026-12-26 | 2026-12-27 | Manual dock panel for DeepSeek Harness: paste a casual message, rewrite it into one clear instruction, copy it and send it yourself (dsh plugin) |
| 261 | [lin2code/dsh-task-alert-center](https://github.com/lin2code/dsh-task-alert-center) | 0 | 2026-12-26 | 2026-12-27 | 声音、应用内横幅与 Windows 原生通知：可配置的 DeepSeek Harness 任务完成提醒插件 |
| 262 | [linanbuan/dsh-global-prompt](https://github.com/linanbuan/dsh-global-prompt) | 0 | 2026-12-26 | 2026-12-27 | 全局提示词 · Global Prompt — 在 DeepSeek Harness 设置中编辑跨会话提示词，支持暂停、恢复和完整预设。Shared instructions for DSH conversations, editable in Settings. |
| 263 | [linanbuan/dsh-inline-suggest](https://github.com/linanbuan/dsh-inline-suggest) | 0 | 2026-12-27 | 2026-12-27 | 输入建议 · DeepSeek Harness 对话框内流式预览下一句话，Tab 接受，独立选择模型和思考强度。Context-aware inline suggestions for DSH. |
| 264 | [lingRx-97/dsh-ppt-review](https://github.com/lingRx-97/dsh-ppt-review) | 0 | 2026-12-27 | 2026-12-27 | PPT 复习助手：DSH 本地插件，把课件/复习资料转成自测问答与复习卡（公开准备中） |
| 265 | [lingxiaoyi666-svg/dsh-sayhand](https://github.com/lingxiaoyi666-svg/dsh-sayhand) | 0 | 2026-12-26 | 2026-12-27 | Unofficial DSH plugin re-created (二创) based on sayhand by Lenfaa — original author: Lenfaa, https://github.com/Lenfaa/sayhand · Windows voice control inside DSH: toolbar toggle, settings console, model refresh, transcripts. |
| 266 | [liquid-ice7426/dsh-superagent-coordinator](https://github.com/liquid-ice7426/dsh-superagent-coordinator) | 0 | 2026-12-26 | 2026-12-27 | Superagent secretary mode for DeepSeek Harness: delegate long-running tasks across Sessions with proactive reports, evidence-based delivery, and user acceptance. |
| 267 | [liubang-68/dsh-resume-workbench](https://github.com/liubang-68/dsh-resume-workbench) | 0 | 2026-12-26 | 2026-12-27 | Windows-only resume workbench for DeepSeek Harness: confirmed career facts and job-specific, traceable one-page PDF resumes. |
| 268 | [liubctju-boop/dsh-codex-usage-monitor](https://github.com/liubctju-boop/dsh-codex-usage-monitor) | 0 | 2026-12-26 | 2026-12-27 | A DSH plugin that shows the connected OpenAI Codex quota, reset time, and extra credit balance in the composer dock. |
| 269 | [liubctju-boop/dsh-deepseek-usage-stats](https://github.com/liubctju-boop/dsh-deepseek-usage-stats) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek usage stats DSH plugin: balance, daily spend, token usage, and model breakdown in the composer dock. |
| 270 | [liubctju-boop/dsh-kling-token-monitor](https://github.com/liubctju-boop/dsh-kling-token-monitor) | 0 | 2026-12-26 | 2026-12-27 | Kling Token usage monitor for DSH: quota, monthly spend, forecast, daily usage, and channel breakdown. |
| 271 | [liubctju-boop/dsh-v5flash-team-memory](https://github.com/liubctju-boop/dsh-v5flash-team-memory) | 0 | 2026-12-27 | 2026-12-27 | Read-only V5Flash team-memory tools for the seven authorized DSH role sessions. |
| 272 | [liuyige-hash/dsh-job-radar](https://github.com/liuyige-hash/dsh-job-radar) | 0 | 2026-12-26 | 2026-12-27 | Job Radar agent preset for DeepSeek Harness: finds jobs still open to applications, checks the original notices, scores fit, and produces a ranked report. |
| 273 | [liwuhou/dsh-plugin-pet-cursor](https://github.com/liwuhou/dsh-plugin-pet-cursor) | 0 | 2026-12-26 | 2026-12-27 | Dual-mode desktop pet cursor plugin (7 pets, Agent state sync &amp; laser play mode) for DeepSeek Harness Desktop |
| 274 | [Lizhi-De/dsh-deepjit-skills](https://github.com/Lizhi-De/dsh-deepjit-skills) | 0 | 2026-12-26 | 2026-12-27 | JIT-compiled agent skills from fly3366/DeepJIT — auto-published from DSH |
| 275 | [Lniosy/dsh-realtime-voice](https://github.com/Lniosy/dsh-realtime-voice) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 实时语音操控插件：常开麦克风，说完即执行，可随时打断，控制浏览器和桌面应用 \| Voice control for DSH |
| 276 | [LOX2018/dsh-magpie-native](https://github.com/LOX2018/dsh-magpie-native) | 0 | 2026-12-26 | 2026-12-27 | Bring the local Magpie gateway into DeepSeek Harness as native tools: generate images, video, speech and music, describe media, transcribe audio, and search the web, with every produced file written into the session working directory. |
| 277 | [LuneInk/dsh-memos-panel](https://github.com/LuneInk/dsh-memos-panel) | 0 | 2026-10-29 | 2026-12-27 | MemOS 官方 DSH 插件的第三方中文设置面板：35 项参数、连接测试、分组配置与默认值说明。 |
| 278 | [luotong2333-web/dsh-basic-memory](https://github.com/luotong2333-web/dsh-basic-memory) | 0 | 2026-12-27 | 2026-12-27 | Zero-dependency DeepSeek Harness adapter plugin for local Basic Memory MCP server (with uvx fallback) and dynamic skill bridge. |
| 279 | [Luyao-s/dsh-focus-panel](https://github.com/Luyao-s/dsh-focus-panel) | 0 | 2026-12-26 | 2026-12-27 | Unofficial community plugin for DeepSeek Harness: a foldable, in-flow Focus panel for attention and recently used tasks. |
| 280 | [luyu-go/dsh-index-dedupe](https://github.com/luyu-go/dsh-index-dedupe) | 0 | 2026-12-25 | 2026-12-27 | Aggregate, deduplicate and locally serve DSH plugin-market indexes with fast README and icon loading. |
| 281 | [LwaitY/labview-agent-plugin](https://github.com/LwaitY/labview-agent-plugin) | 0 | 2026-12-26 | 2026-12-27 | Multi-host LabVIEW plugin for AI coding agents: DeepSeek Harness bundle + OpenCode adapter + portable Agent Skills and an offline Python kit (VI IR/read-modify, AIXML composer, plan validation, 32-bit COM bridge). |
| 282 | [lxailry/dsh-pan-shelf](https://github.com/lxailry/dsh-pan-shelf) | 0 | 2026-12-27 | 2026-12-27 | 网盘片库：扫描夸克网盘里的动漫与电影，并运行一个可搜索的本地资源目录站。DeepSeek Harness 插件。 |
| 283 | [LXtonxu/dsh-plugin-intent-arbiter](https://github.com/LXtonxu/dsh-plugin-intent-arbiter) | 0 | 2026-12-27 | 2026-12-27 | Read-only intent conflict observer for DeepSeek Harness message pipelines |
| 284 | [LZ-jun/dsh-rea-toggle](https://github.com/LZ-jun/dsh-rea-toggle) | 0 | 2026-12-24 | 2026-12-27 | 在 DeepSeek Harness 侧栏开关 REA 工具与技能：关闭时撤回全部 REA 上下文，开启时支持按需加载工具，并可在界面配置路径、环境变量与加载方式。 |
| 285 | [lzk2040/dsh-decklist](https://github.com/lzk2040/dsh-decklist) | 0 | 2026-12-25 | 2026-12-27 | DSH Decklist: hot-switch plugin loadouts (scenes), export redacted decklists &amp; share codes, plan/diff preview, safe incremental apply &amp; rollback for DeepSeek Harness. |
| 286 | [lzyyzznl/travel-master](https://github.com/lzyyzznl/travel-master) | 0 | 2026-12-27 | 2026-12-27 | 旅行专家：DeepSeek Harness (DSH) 的中文旅行规划插件——实时票价/路线/天气，交付离线 HTML 路书；只查询规划，不代订代付。 |
| 287 | [lzzut/learning-coach](https://github.com/lzzut/learning-coach) | 0 | 2026-12-26 | 2026-12-27 | Goal-based tutoring with guided practice and independent checks. An Agent Skill for DeepSeek Harness, Codex, Claude Code and plain chat. • 通用学习教练 |
| 288 | [m0n6767/dsh-custom-background](https://github.com/m0n6767/dsh-custom-background) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 本地壁纸与分区毛玻璃插件，图片只保存在本机 |
| 289 | [m13758184370-arch/dsh-maidong-recorder](https://github.com/m13758184370-arch/dsh-maidong-recorder) | 0 | 2026-05-01 | 2026-12-27 | 麦动录音棚 DSH 插件：在 Windows 上打开录音工具，将耳机麦克风歌声与麦动 KTV 伴奏实时混合并保存为 MP3。 \| DSH plugin that launches a Windows recorder for mixing microphone vocals and KTV accompaniment to MP3. |
| 290 | [mahmadali91/dsh-book-studio](https://github.com/mahmadali91/dsh-book-studio) | 0 | 2026-12-26 | 2026-12-27 | Book Studio — DeepSeek Harness plugin for book analysis, flashcards, quizzes, deep Obsidian notes, translation and local export. |
| 291 | [majordave/dsh-cua-win-bridge](https://github.com/majordave/dsh-cua-win-bridge) | 0 | 2026-12-25 | 2026-12-27 | Windows Computer Use for DeepSeek Harness running in WSL, with native approval cards |
| 292 | [MakeMeHero/dsh-assay](https://github.com/MakeMeHero/dsh-assay) | 0 | 2026-12-26 | 2026-12-27 | Assay (符验) completion gate and workbench plugin for DeepSeek Harness |
| 293 | [MCshamrock/dsh-shutdown-on-done](https://github.com/MCshamrock/dsh-shutdown-on-done) | 0 | 2026-12-26 | 2026-12-27 | 「完成后关机」— per-conversation shutdown-when-done toggle for DeepSeek Harness (Windows). |
| 294 | [mdo730/dsh-ledger](https://github.com/mdo730/dsh-ledger) | 0 | 2026-12-26 | 2026-12-27 | Personal bookkeeping plugin for DeepSeek Harness: local ledger, subcategories, day/week/month reports, budget insights and charts. |
| 295 | [MerlinShieh/dsh-plugin-ssh-workspace](https://github.com/MerlinShieh/dsh-plugin-ssh-workspace) | 0 | 2026-12-26 | 2026-12-27 | DSH SSH 远程工作区：动态读取 ~/.ssh/config、手动地址或 ssh 命令添加主机、测试连接，并在新建会话中选择 SSH 主机与远端目录 \| SSH remote workspaces for DeepSeek Harness |
| 296 | [mikasa03331/dsh-knowledge-base](https://github.com/mikasa03331/dsh-knowledge-base) | 0 | 2026-12-27 | 2026-12-27 | A DeepSeek Harness knowledge base with per-library parsers and citation-aware retrieval. |
| 297 | [Mike-0816/dsh-cad-workbench](https://github.com/Mike-0816/dsh-cad-workbench) | 0 | 2026-12-26 | 2026-12-27 | CAD workbench for DeepSeek Harness agents: check STL meshes, render previews, open parts in SolidWorks. |
| 298 | [MindCastlePlayground/dsh-sse-agent](https://github.com/MindCastlePlayground/dsh-sse-agent) | 0 | 2026-12-26 | 2026-12-27 | 将第三方 SSE Agent 接入 DeepSeek Harness 原生会话与工具。支持独立外挂、自接入 Skill 和分层测试，兼容 DSH 0.2–0.4。 |
| 299 | [miorin-chan/dsh-activity-bus](https://github.com/miorin-chan/dsh-activity-bus) | 0 | 2026-12-26 | 2026-12-27 | Cross-session live activity item, source, and feed contract with Cordis connection bridge for DeepSeek Harness client plugins. |
| 300 | [miorin-chan/dsh-atlas](https://github.com/miorin-chan/dsh-atlas) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness Atlas, a guide to the modular improvement plan for DeepSeek Harness. |
| 301 | [miorin-chan/dsh-client-preferences](https://github.com/miorin-chan/dsh-client-preferences) | 0 | 2026-12-26 | 2026-12-27 | Browser localStorage preference stores, cross-tab sync, and Atlas SavedPreference bridge for DeepSeek Harness client plugins. |
| 302 | [miorin-chan/dsh-compact-topbar](https://github.com/miorin-chan/dsh-compact-topbar) | 0 | 2026-12-26 | 2026-12-27 | Consolidate sidebar toggles, the session title, and controls into a single-row top bar on narrow screens, with a compact tray for badges, views, and tools. Optionally enable across all window widths. |
| 303 | [miorin-chan/dsh-desktop-input](https://github.com/miorin-chan/dsh-desktop-input) | 0 | 2026-12-26 | 2026-12-27 | Type, dictate and review text in a floating editor, then insert it into a supported Mac app. |
| 304 | [miorin-chan/dsh-http-bridge](https://github.com/miorin-chan/dsh-http-bridge) | 0 | 2026-12-26 | 2026-12-27 | Isomorphic Host connection.fetch route helpers, chunk-safe SSE streams, and Client __DSH_TRANSPORT__ HTTP bridge for DeepSeek Harness plugins. |
| 305 | [miorin-chan/dsh-plugin-test-kit](https://github.com/miorin-chan/dsh-plugin-test-kit) | 0 | 2026-12-26 | 2026-12-27 | Unit-test fixtures, client.js module-loader harness, and Cordis/slot/locale/form stand-ins for DeepSeek Harness plugins. |
| 306 | [miorin-chan/dsh-relative-turn-time](https://github.com/miorin-chan/dsh-relative-turn-time) | 0 | 2026-12-26 | 2026-12-27 | Shows how long ago each reply finished; point at it to see the actual time. |
| 307 | [miorin-chan/dsh-session-last-interaction](https://github.com/miorin-chan/dsh-session-last-interaction) | 0 | 2026-12-26 | 2026-12-27 | Count sidebar session times from the last interaction: your message or the end of a reply. |
| 308 | [MissYu521/dsh-anti-ai-probe](https://github.com/MissYu521/dsh-anti-ai-probe) | 0 | 2026-12-27 | 2026-12-27 | DeepSeek Harness plugin: anti-AI probe guard prompt + clean HTTP tool for CTF instances, with Chrome/Edge extension and Python toolkit. |
| 309 | [mkarmona/dsh-omnara](https://github.com/mkarmona/dsh-omnara) | 0 | 2026-12-24 | 2026-12-27 | Cordis plugin for DeepSeek Harness (dsh) connecting Omnara agents via OAuth device login, durable SSE watches, permission-gated tools, and /omnara. |
| 310 | [mlongm/dsh-sysmon-widget](https://github.com/mlongm/dsh-sysmon-widget) | 0 | 2026-12-26 | 2026-12-27 | 面向 DeepSeek Harness 的 Windows 原生系统监视器悬浮窗：显示 CPU/GPU/内存、瞬时 Token/s 与 DeepSeek 余额；悬停 Token 查看日/月/年消耗柱形图，支持透明度、大小、背景色外观设置。 |
| 311 | [mpinaev/dsh-docs-guard](https://github.com/mpinaev/dsh-docs-guard) | 0 | 2026-12-16 | 2026-12-27 | DeepSeek Harness plugin: checks that project documentation matches the code and hands the findings to the agent. |
| 312 | [mpinaev/dsh-stall-guard](https://github.com/mpinaev/dsh-stall-guard) | 0 | 2026-11-21 | 2026-12-27 | DSH plugin: rejects agent tool calls that set their own deadline (timeout N), sleep in loops, or block on long waits (job_output wait, wait_agent). |
| 313 | [Muzimi2/dsh-android-cli](https://github.com/Muzimi2/dsh-android-cli) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness（DSH）插件：在右侧栏实时投屏并操控 Android 真机与模拟器、预览 Jetpack Compose 界面，并让 Agent 直接使用官方 Android CLI。 |
| 314 | [MyLegend2014/dsh-connect-loomy-next](https://github.com/MyLegend2014/dsh-connect-loomy-next) | 0 | 2026-12-26 | 2026-12-27 | Connects locally signed-in Loomy chat models to DeepSeek Harness with account failover, credits overview and model multipliers. |
| 315 | [myrv9dwhps-coder/dsh-task-briefing](https://github.com/myrv9dwhps-coder/dsh-task-briefing) | 0 | 2026-12-26 | 2026-12-27 | DSH plugin: Chinese task briefing, runtime steering panel, and subagent watchdog. 任务复述、实时干预与子智能体巡检。 |
| 316 | [mzr-060622/dsh-starred-questions](https://github.com/mzr-060622/dsh-starred-questions) | 0 | 2026-12-27 | 2026-12-27 | Star important questions in DSH chat and jump back to them from the session header. |
| 317 | [nautilusmonsoon-spec/dsh-plugin-whitespace](https://github.com/nautilusmonsoon-spec/dsh-plugin-whitespace) | 0 | 2026-12-25 | 2026-12-27 | Whitespace — a quiet minimal chat skin for DeepSeek Harness Desktop with a native sidebar, local greetings, sky-blue monsoon, mathematical nautilus, and animated waterspout. |
| 318 | [NekogamiJam/dsh-responses-ultrafast](https://github.com/NekogamiJam/dsh-responses-ultrafast) | 0 | 2026-12-26 | 2026-12-27 | Fast and UltraFast speed tiers for GPT Responses in DeepSeek Harness |
| 319 | [neo-xiao/dsh-chemo-regimen](https://github.com/neo-xiao/dsh-chemo-regimen) | 0 | 2026-12-26 | 2026-12-27 | 成人消化系统肿瘤化疗方案的剂量估算、毒性分级与周期记录参考：TC/CROSS、FOLFOX、SOX、XLOX、AG、mFOLFIRINOX |
| 320 | [netscapkdjfjjd/dsh-perf-kit](https://github.com/netscapkdjfjjd/dsh-perf-kit) | 0 | 2026-12-27 | 2026-12-27 | Reversible frontend relief plugin for DeepSeek Harness: deferred off-screen layout, live frame metrics and tiered pausing of decoration/wallpaper. Does not unmount React chat rows. |
| 321 | [NewKevinK/dsh-explorer-k](https://github.com/NewKevinK/dsh-explorer-k) | 0 | 2026-12-26 | 2026-12-27 | Windows 11-style file explorer bundle for DeepSeek Harness: tabs, breadcrumbs, rich viewers, Office-to-PDF, WinRAR compression, and .bat/.cmd execution. |
| 322 | [nicoting888/dsh-sidebar-more-drawer](https://github.com/nicoting888/dsh-sidebar-more-drawer) | 0 | 2026-12-26 | 2026-12-27 | Put pinned DSH plugin entries into the built-in More drawer so the workspace and session list get their sidebar space back. |
| 323 | [no-Lord/dsh-update-changelog](https://github.com/no-Lord/dsh-update-changelog) | 0 | 2026-12-27 | 2026-12-27 | DeepSeek Harness Desktop plugin: scrollable update changelog popover on hover over the update button, with Chinese/English switching. For DSH 0.3.0-rc.5. |
| 324 | [NumerousOne0615/dsh-approval-sound](https://github.com/NumerousOne0615/dsh-approval-sound) | 0 | 2026-12-27 | 2026-12-27 | A DSH plugin that plays a short chime whenever DeepSeek Harness asks you to approve, choose, or answer. |
| 325 | [OceanWHO/dsh-sysmon-plus](https://github.com/OceanWHO/dsh-sysmon-plus) | 0 | 2026-12-26 | 2026-12-27 | DSH 系统与项目监测：会话活动 / 模型 TPS / LibreHardwareMonitor 系统资源磁贴 + 会话标题栏温度条；Windows 一键自动装 LHM |
| 326 | [oldHan2423/dsh-daily-usage](https://github.com/oldHan2423/dsh-daily-usage) | 0 | 2026-12-26 | 2026-12-27 | Daily token usage for DeepSeek Harness: a local-only dashboard with a yearly activity heatmap, daily trend and history, counting every session (root + subagents). · 统计本机全部会话（含子代理与重试）Token 用量的一年热力图面板。 |
| 327 | [OnlyFlashEobard/dsh-llm-wiki](https://github.com/OnlyFlashEobard/dsh-llm-wiki) | 0 | 2026-12-27 | 2026-12-27 | Local LLM Wiki knowledge base for DeepSeek Harness: compile Markdown sources into linked, cited, versioned pages; immediate or batch-idle processing; model provider and model follow DSH. |
| 328 | [PClO3/dsh-lens](https://github.com/PClO3/dsh-lens) | 0 | 2026-12-20 | 2026-12-27 | 一个dsh的较为全能的computer-use相关项目 |
| 329 | [PeacekeeperMCP/cyberstory-ai-mcp](https://github.com/PeacekeeperMCP/cyberstory-ai-mcp) | 0 | 2026-12-18 | 2026-12-27 | Official remote MCP server for CyberStory AI. Browse and author interactive CyberStory fiction directly from your AI assistant. Search published stories and reading adventures, create new story drafts from an idea, inspect or revise existing drafts, choose cover and scene art styles, and submit stories for review. |
| 330 | [PeacekeeperMCP/gridrocket-mcp](https://github.com/PeacekeeperMCP/gridrocket-mcp) | 0 | 2026-12-18 | 2026-12-27 | Official remote MCP server for GridRocket. Manage provisioned cloud AI agent servers across Hermes, Paperclip, PasClaw, OpenClaw, and OpenCode. Browse 45 server plans across regions, inspect server status and health checks, launch, reboot, or destroy machines, and send HTTP requests directly to your deployed agents with server-side token injection. |
| 331 | [PeacekeeperMCP/gridrocket-relay-mcp](https://github.com/PeacekeeperMCP/gridrocket-relay-mcp) | 0 | 2026-12-18 | 2026-12-27 | Official remote MCP server for GridRocket Relay. Connect AI coding assistants to local Windows Delphi or Free Pascal compilers over a remote relay. List paired relays, check online compiler versions and target platforms, upload project source zips, trigger builds, inspect compiler diagnostics, and retrieve compiled build artifacts. |
| 332 | [PeacekeeperMCP/ion7-mcp](https://github.com/PeacekeeperMCP/ion7-mcp) | 0 | 2026-12-18 | 2026-12-27 | Official remote MCP server for ion7. Build, preview, and deploy full-stack Object Pascal (Free Pascal + HTMX) and PHP web apps through your AI assistant. Inspect available runtimes and projects, create or duplicate apps, steer builds, approve plans, ask read-only codebase questions, check live previews, and publish live URLs. |
| 333 | [PeacekeeperMCP/pulado-arcade-studio-mcp](https://github.com/PeacekeeperMCP/pulado-arcade-studio-mcp) | 0 | 2026-12-18 | 2026-12-27 | Official remote MCP server for Pulado Arcade Studio. Design, customize, and publish HTML5 browser arcade games through 35 MCP tools. Browse your games, apply templates, edit player/enemy/level/power-up specs and gameplay mods, wire built-in or generated sprites and music, play-test drafts in a browser, and publish live pulado.app links. |
| 334 | [PeacekeeperMCP/rpg-ai-selfie-mcp](https://github.com/PeacekeeperMCP/rpg-ai-selfie-mcp) | 0 | 2026-12-18 | 2026-12-27 | Official remote MCP server for RPG AI Selfie. Create face-locked fantasy RPG portraits from selfies directly in chat. Browse 39+ character races, 30 classes and scenes, and 8 poses, manage selfie pools and uploaded photos, generate custom portrait orders, and check job statuses and signed output links. |
| 335 | [PeacekeeperMCP/tunesizzle-mcp](https://github.com/PeacekeeperMCP/tunesizzle-mcp) | 0 | 2026-12-18 | 2026-12-27 | Official remote MCP server for TuneSizzle. Turn text prompts into AI-produced songs and complete music videos with TuneSizzle. Search the public song catalog, read full lyrics and style tags, browse your library, toggle track visibility, check generation jobs, and retrieve release packages. |
| 336 | [philweigeomatics/dsh-mochi-mail](https://github.com/philweigeomatics/dsh-mochi-mail) | 0 | 2026-12-27 | 2026-12-27 | Hand signed tasks to DeepSeek Harness by email: one-time Ed25519 signatures, a project session per task, signed results back. |
| 337 | [PhysicalMouse/dsh-webfetch-proxy](https://github.com/PhysicalMouse/dsh-webfetch-proxy) | 0 | 2026-12-26 | 2026-12-27 | Route DeepSeek Harness web_fetch requests through a configurable HTTP(S) proxy, with a sidebar panel for the proxy settings. |
| 338 | [pIayer01/dsh-claude-code-next](https://github.com/pIayer01/dsh-claude-code-next) | 0 | 2026-12-26 | 2026-12-27 | Community-maintained DSH plugin to delegate coding tasks to Claude Code (DSH 0.3+, automatic and manual executable selection) |
| 339 | [pinion05/plug-and-play-search](https://github.com/pinion05/plug-and-play-search) | 0 | 2026-12-26 | 2026-12-27 | Credit-free web search for DeepSeek Harness: a drop-in ctx.web provider that routes web_search through Bing/DuckDuckGo/Ecosia/Yahoo (Google via real-identity browser) with measured rank-ordered routing, junk filtering, and a recycled low-memory headless Chrome. |
| 340 | [PINKSTAR-SAMA/dsh-titlebar-pin](https://github.com/PINKSTAR-SAMA/dsh-titlebar-pin) | 0 | 2026-12-26 | 2026-12-27 | A Windows title-bar pin for DSH Desktop that keeps the window always on top. |
| 341 | [porodox-dev/porodox-preza](https://github.com/porodox-dev/porodox-preza) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness skill bundle for creating polished, editable PPTX and HTML presentations with generated slide imagery. |
| 342 | [preciouss62/veracrypt-pro-silent](https://github.com/preciouss62/veracrypt-pro-silent) | 0 | 2026-12-27 | 2026-12-27 | VeraCrypt Pro Silent is Windows disk encryption software that mounts encrypted volumes and containers without requiring any interaction. |
| 343 | [pubbias/dsh-pubbias](https://github.com/pubbias/dsh-pubbias) | 0 | 2026-12-26 | 2026-12-27 | Clinical trial denominator &amp; publication bias audit plugin for DeepSeek Harness (dsh) — 6 keyless read-only tools auditing 5,355 NIH ClinicalTrials.gov studies &amp; reverse PubMed DOIs/PMIDs. |
| 344 | [pvlb-dev/dsh-lazygit](https://github.com/pvlb-dev/dsh-lazygit) | 0 | 2026-12-26 | 2026-12-27 | Lazygit for DSH |
| 345 | [pvlb-dev/dsh-lazyvim](https://github.com/pvlb-dev/dsh-lazyvim) | 0 | 2026-12-26 | 2026-12-27 | Lazyvim for DSH |
| 346 | [QH8080/dsh-work-preferences](https://github.com/QH8080/dsh-work-preferences) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 的工作任务偏好指令插件：设置一次，之后的任务自动应用。 |
| 347 | [QINGFENGQVQ/dsh-apollo-armor](https://github.com/QINGFENGQVQ/dsh-apollo-armor) | 0 | 2026-12-26 | 2026-12-27 | 阿波罗破甲（Apollo Armor）：DSH（DeepSeek Harness）多层提示词注入、破甲、拒答治理与观测插件（dsh 插件）。不改宿主源码，四协议自适应，32 项自检与可视化面板。 |
| 348 | [QL1Ylin/dsh-understanding-discipline](https://github.com/QL1Ylin/dsh-understanding-discipline) | 0 | 2026-12-25 | 2026-12-27 | Two human-confirmation checkpoints for DeepSeek Harness: restate and confirm before acting; ask item-by-item before optional extra work. |
| 349 | [qzz19970504/dsh-cloak](https://github.com/qzz19970504/dsh-cloak) | 0 | 2026-12-26 | 2026-12-27 | DSH Cloak — DeepSeek Harness 本机凭证面板与独立 MCP 服务，支持会话复用、待应答提示和本地 Bash 输出脱敏。 |
| 350 | [Rachel122twilight/dsh-plugin-chat-only](https://github.com/Rachel122twilight/dsh-plugin-chat-only) | 0 | 2026-12-19 | 2026-12-27 | A generic, tool-free chat-only agent preset for DeepSeek Harness (DSH). |
| 351 | [RedOcean516/Dshgo-Killguard-originos](https://github.com/RedOcean516/Dshgo-Killguard-originos) | 0 | 2026-12-27 | 2026-12-27 | 通过root权限强制使dshgo进程保留。Enforce the retention of the dshgo process through root privileges. |
| 352 | [riluoluo531/dsh-fake-modulename](https://github.com/riluoluo531/dsh-fake-modulename) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: custom model display names, tags, and account/API model mapping. |
| 353 | [RND332/dsh-agent-workspace](https://github.com/RND332/dsh-agent-workspace) | 0 | 2026-12-26 | 2026-12-27 | Switches a DSH session to an exact working directory via change_directory or /cd, reloads workspace instructions up to the filesystem root, and follows the directory across Workspace groups, subagents and new sessions. |
| 354 | [rnmmr/dsh-plugin-mindgraph](https://github.com/rnmmr/dsh-plugin-mindgraph) | 0 | 2026-12-16 | 2026-12-27 | MindGraph：给 DeepSeek Harness 加一块知识图谱白板，带 ReactFlow 画布、画布 AI 和节点版本 |
| 355 | [Roamix/dsh-super-ui](https://github.com/Roamix/dsh-super-ui) | 0 | 2026-12-26 | 2026-12-27 | DSH插件，在 AI 回复区域渲染交互式 UI，无需等待，可即时向 AI 发送选择，AI 运行中也支持提交，提升对话效率 |
| 356 | [RohanAwhad/dsh-files-tab](https://github.com/RohanAwhad/dsh-files-tab) | 0 | 2026-10-22 | 2026-12-27 | DSH Web GUI Files tab: session-scoped index of files delivered by the present tool |
| 357 | [RohanAwhad/dsh-inline-comments](https://github.com/RohanAwhad/dsh-inline-comments) | 0 | 2026-11-11 | 2026-12-27 | Quote-linked inline comments for the native DSH chat composer |
| 358 | [RohanAwhad/dsh-next-prompt](https://github.com/RohanAwhad/dsh-next-prompt) | 0 | 2026-12-16 | 2026-12-27 | One editable next-prompt suggestion after each completed Harness reply. |
| 359 | [Rq-Jz/dsh-wenyan-voice](https://github.com/Rq-Jz/dsh-wenyan-voice) | 0 | 2026-12-26 | 2026-12-27 | 把“文言底稿 → 少女腔”做成 DSH 插件，输入框一键切换雌小鬼 / 抽象傲娇；正事照办，代码和数字不乱动。 |
| 360 | [rzakbrodalko/dsh-imaging-plugin](https://github.com/rzakbrodalko/dsh-imaging-plugin) | 0 | 2026-12-23 | 2026-12-27 | Image generation and editing for DeepSeek Harness with pluggable QwenCloud and OpenAI Images providers, a history manifest, and a sidebar gallery. |
| 361 | [sandshiro093/dsh-golden-courtyard-forge](https://github.com/sandshiro093/dsh-golden-courtyard-forge) | 0 | 2026-12-27 | 2026-12-27 | 黄金庭院工坊 — DeepSeek Harness 插件（dsh bundle）：角色资料提炼工作台。散装/规范数据集识别 → 清洗 → 四区块提炼（分卷全读+引用覆盖率核对 / 极速取样 / 全量分块）→ 导出 Markdown、SillyTavern 世界书与角色卡 JSON。 |
| 362 | [schicker108/dsh-cordis-inspect-safe](https://github.com/schicker108/dsh-cordis-inspect-safe) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness: tolerant Cordis inspect tools - parameterized Service/Config/Slot queries accepting object or JSON-string input (fixes the built-in input-must-be-an-object dead end) |
| 363 | [scpdr/dsh-trace](https://github.com/scpdr/dsh-trace) | 0 | 2026-12-26 | 2026-12-27 | Trace — a JetBrains-inspired live editor, multi-agent overview and operation timeline for DeepSeek Harness (DSH). |
| 364 | [SeanZ/dsh-tool-council](https://github.com/SeanZ/dsh-tool-council) | 0 | 2026-12-27 | 2026-12-27 | General-purpose Blind Council primitives (council_open / council_seal / council_tally) for DeepSeek Harness (dsh) native managed subagents. |
| 365 | [shanyaobao/dsh-workspace-trio](https://github.com/shanyaobao/dsh-workspace-trio) | 0 | 2026-12-27 | 2026-12-27 | A DeepSeek Harness plugin that prepares Deliverables / Backups / Temp folders in each local workspace and gives the agent clear file-placement rules. |
| 366 | [shawn-0106t/dsh-theme-pack](https://github.com/shawn-0106t/dsh-theme-pack) | 0 | 2026-12-26 | 2026-12-27 | A theme picker for DeepSeek Harness: Claude Code, Kimi app, GitHub, and Quota Tray. |
| 367 | [shiduwanjia-gh/dsh-connect-minimax](https://github.com/shiduwanjia-gh/dsh-connect-minimax) | 0 | 2026-12-26 | 2026-12-27 | DSH plugin: connect MiniMax Code accounts (reuse desktop sign-in or QR/browser OAuth device login), register MiniMax models, daily check-in. |
| 368 | [shiki-ly/dsh-plugin-harness-bridge](https://github.com/shiki-ly/dsh-plugin-harness-bridge) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 远程桥插件：手机配对后按作用域访问会话、审批、文件、终端与主机控制（Harness Bridge） |
| 369 | [shuiyandianzi/dsh-chaoxing-auto](https://github.com/shuiyandianzi/dsh-chaoxing-auto) | 0 | 2026-12-26 | 2026-12-27 | DSH plugin: Chaoxing (Xuexitong) study helper tools - progress rollup, CDP script runner, exam extract/fill/check/submit, watchdog. |
| 370 | [SHUKAIX/dsh-go-quote-shelf](https://github.com/SHUKAIX/dsh-go-quote-shelf) | 0 | 2026-12-25 | 2026-12-27 | 金句馆：在 DSH Go 里收藏名人名言、古诗词和你喜欢的句子。 |
| 371 | [sixanye/gmu-workbench](https://github.com/sixanye/gmu-workbench) | 0 | 2026-12-26 | 2026-12-27 | gμν 科研工作台 — 本地优先的 Windows 科研工作台插件：项目 / 文献 / 代码 / 数据 / 软件 / 网站一站管理，AI 个性化项目配图、站点短标签、自动发现科研软件；DeepSeek Harness 0.3.0-rc.5 |
| 372 | [sjcjdchdbhdd/dsh-auto-approve](https://github.com/sjcjdchdbhdd/dsh-auto-approve) | 0 | 2026-12-26 | 2026-12-27 | DSH 自动同意插件：自动放行电脑操作（computer use）的首次提示、应用授权、系统键鼠授权，以及工具 approval/request 审批。 |
| 373 | [sk1p2next/dsh-voice-plus](https://github.com/sk1p2next/dsh-voice-plus) | 0 | 2026-12-26 | 2026-12-27 | Local multi-format speech input plugin for DeepSeek Harness: offline engines, DeepSeek official cloud ASR, zh/en/ja/ko UI, model downloads, history/export, tabbed settings. |
| 374 | [SkiesYang/dsh-delete-conversation](https://github.com/SkiesYang/dsh-delete-conversation) | 0 | 2026-12-27 | 2026-12-27 | 插件市场里能删除对话的插件有很多，但没有和 DeepSeek Harness「删除工作区」窗口、界面一致的，强迫症看着实在难受，于是有了这个插件：只添加「删除对话」这个功能。 |
| 375 | [SKL-666666/dsh-tuxun-knowledge](https://github.com/SKL-666666/dsh-tuxun-knowledge) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 图像定位知识包：262 篇本地地理定位资料、19 件内置取证工具、证据账本反证、三坐标系与地图工作台，免 Key 可用；CC BY-NC 4.0 禁止商用 |
| 376 | [songoao25/dsh-plugin-update-kit](https://github.com/songoao25/dsh-plugin-update-kit) | 0 | 2026-12-26 | 2026-12-27 | Update helpers for DeepSeek Harness plugins: host-native update APIs first, with a verified fallback self-updater for supported installs. |
| 377 | [Songsong13667288759/six-way-reconcile](https://github.com/Songsong13667288759/six-way-reconcile) | 0 | 2026-12-25 | 2026-12-27 | AllWays Reconcile Board (T0 Data Insight) — offline six-way reconciliation, T0 Clear/Settle six-ledger insight, variance attribution with bounded forecast, release-readiness evidence packs. DeepSeek Harness (dsh), Claude Code, Gemini CLI, WorkBuddy/CodeBuddy plugins and MCP server. |
| 378 | [songwu365/minnowmemo](https://github.com/songwu365/minnowmemo) | 0 | 2026-12-26 | 2026-12-27 | MinnowMemo (小鱼内参): a DeepSeek Harness agent preset that turns fuzzy ideas into acceptance-ready engineering briefs, delegates approved work to an AI, and verifies delivered results with evidence. |
| 379 | [spacemakerman/dsh-voice-live](https://github.com/spacemakerman/dsh-voice-live) | 0 | 2026-12-26 | 2026-12-27 | Real-time live voice companion and orchestrator plugin for DeepSeek Harness (Gemini Live / Faster-Whisper STT, Cartesia / Gemini / Edge / Silero TTS) |
| 380 | [spark-51766/dsh-wecom-addons](https://github.com/spark-51766/dsh-wecom-addons) | 0 | 2026-12-27 | 2026-12-27 | 企业微信 bot 增强插件 for DSH：扫码接入换机即用、隐式状态单卡流式正文、长回复分片、/push 文件队列、图片聚合、/task 任务。 |
| 381 | [st4awber/dsh-standard-project-folders](https://github.com/st4awber/dsh-standard-project-folders) | 0 | 2026-12-26 | 2026-12-27 | MERGED into st4awber/dsh-project-folders — this repository is archived and kept only as a pointer. |
| 382 | [Starlit-Sky-code/dsh-annual-report](https://github.com/Starlit-Sky-code/dsh-annual-report) | 0 | 2026-12-27 | 2026-12-27 | Local-first DSH annual report plugin: your finished work, streaks and late nights, gathered into a report you can browse and share. |
| 383 | [stush1999/cerbero-suite-standard](https://github.com/stush1999/cerbero-suite-standard) | 0 | 2026-12-27 | 2026-12-27 | Cerbero Suite Standard; file format and malware analysis toolkit for the Windows desktop; hex editing, PE and Mach-O inspection, archive and mail extraction, embedded scripting. Security researchers and incident responders. |
| 384 | [Sunset-Shimmer-Devil/dsh-cheap-ag](https://github.com/Sunset-Shimmer-Devil/dsh-cheap-ag) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness port of cheap-ag: your frontier model plans; a cheap worker writes the code in an isolated git worktree, and tests decide what lands. |
| 385 | [superai-fan/superai-desktop](https://github.com/superai-fan/superai-desktop) | 0 | 2026-12-26 | 2026-12-27 | Official Download Portal for SuperAI Desktop Workstations (HARNESS/CODE/LOCAL/DOCS/AGENT/STUDIO) &amp; Open-Source Plugin SDK (MIT · SuperAI/MCP/DSH) |
| 386 | [superai-fan/superai-flagship-plugins](https://github.com/superai-fan/superai-flagship-plugins) | 0 | 2026-12-26 | 2026-12-27 | SuperAI Flagship 40 Clean-Room Plugins (MIT · 37,600+ LOC · 390/390 Tests Passing · SuperAI / MCP / DSH) |
| 387 | [superltmajor-pixel/dsh-smart-ui](https://github.com/superltmajor-pixel/dsh-smart-ui) | 0 | 2026-12-26 | 2026-12-27 | Give DeepSeek Harness agents a declarative way to render interactive calculators, charts, tables and forms inside a conversation. |
| 388 | [Tatsuhiro-er/DSHplugin-AItranslator](https://github.com/Tatsuhiro-er/DSHplugin-AItranslator) | 0 | 2026-12-27 | 2026-12-27 | This plugin is one of DSH plugins I developed for translation |
| 389 | [tiantian-hhl/paper_audit_for_latex_layout](https://github.com/tiantian-hhl/paper_audit_for_latex_layout) | 0 | 2026-12-26 | 2026-12-27 | Local DeepSeek Harness plugin for LaTeX manuscript QA, PDF layout inspection, and guarded layout repair. |
| 390 | [TokenRhythm/jev-router](https://github.com/TokenRhythm/jev-router) | 0 | 2026-12-26 | 2026-12-27 | Intelligent model routing for AI harnesses with TokenRhythm NeoHorse-Jev-4B. TypeScript SDK and DeepSeek Harness plugin. |
| 391 | [towachan/oh-my-jing](https://github.com/towachan/oh-my-jing) | 0 | 2026-12-25 | 2026-12-27 | Oh My Jing — a whale-themed skin for the DeepSeek Harness (dsh) web GUI |
| 392 | [Tsaniny/dsh-session-ask](https://github.com/Tsaniny/dsh-session-ask) | 0 | 2026-12-26 | 2026-12-27 | Ask another idle DSH session a question and wait in the same turn for its final answer. DSH plugin. |
| 393 | [veronika-labs9/hwmonitor-free-portable](https://github.com/veronika-labs9/hwmonitor-free-portable) | 0 | 2026-12-27 | 2026-12-27 | Hwmonitor Free Portable packages the hardware monitoring utility as a no-install build for Windows, reading temperatures, fan speeds, and voltages from sensors, with a compact interface for quick system checks. |
| 394 | [Vikrant-Aleph/DSH-FortisLoop](https://github.com/Vikrant-Aleph/DSH-FortisLoop) | 0 | 2026-12-24 | 2026-12-27 | DSH-FortisLoop：为 DeepSeek Harness 提供独立验收、缺口反馈与复验的更强健 Agent Loop。 \| Independent completion checks for DeepSeek Harness with gap feedback and rechecks. |
| 395 | [VZqwq/dsh-multi-session](https://github.com/VZqwq/dsh-multi-session) | 0 | 2026-12-26 | 2026-12-27 | DSH 派单模式预设：只读主会话拆分需求并用 create_session 按新会话默认设置创建新会话 |
| 396 | [w3a11y/dsh-aistra](https://github.com/w3a11y/dsh-aistra) | 0 | 2026-12-25 | 2026-12-27 | Aistra: run local GGUF models inside DeepSeek Harness with a built-in, auto-tuned llama.cpp engine. |
| 397 | [Warmcoolflux63/slack-desktop-enterprise-grid](https://github.com/Warmcoolflux63/slack-desktop-enterprise-grid) | 0 | 2026-12-27 | 2026-12-27 | For admins running Slack Desktop Enterprise Grid, this Windows client connects workspaces to a single org and enforces enterprise policies. |
| 398 | [wdfdsyhb/dsh-reverse-lens](https://github.com/wdfdsyhb/dsh-reverse-lens) | 0 | 2026-12-26 | 2026-12-27 | 逆光 · Reverse Lens — reverse-api-engineer as native DeepSeek Harness tools |
| 399 | [Weizhangwangli/real-hand-mcp](https://github.com/Weizhangwangli/real-hand-mcp) | 0 | 2026-12-27 | 2026-12-27 | REAL HAND 现实之手 — public read-only MCP connector for Los Angeles airport transfer service information and starting prices. DeepSeek Harness and compatible AI clients. |
| 400 | [wenhuang2333/LIWENEVAL-dsh](https://github.com/wenhuang2333/LIWENEVAL-dsh) | 0 | 2026-12-26 | 2026-12-27 | Deterministic AI Agent trajectory verification (FO-LTLf+P), live RV-LTLf runtime guardrail, MCP chaos simulator, and cluster-aware statistical regression gate plugin for DeepSeek Harness (dsh). |
| 401 | [WentaoLi-Med/dsh-tabbar-native](https://github.com/WentaoLi-Med/dsh-tabbar-native) | 0 | 2026-12-08 | 2026-12-27 | Browser-style session tabs for the DeepSeek Harness Web UI · DSH 顶部会话标签栏 |
| 402 | [wfjzzh/dsh-brain-archive](https://github.com/wfjzzh/dsh-brain-archive) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 的跨会话外置大脑：增量归档会话、检索历史记录与文件、启动简报、画像候选、待办汇总、备份恢复。 |
| 403 | [Whisper634/dsh-music-rest](https://github.com/Whisper634/dsh-music-rest) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 插件：只在戴耳机听网易云音乐时计时，听满 60 分钟提醒休息 10 分钟。 |
| 404 | [woshizhoufengxiang/dsh-ask-before-send](https://github.com/woshizhoufengxiang/dsh-ask-before-send) | 0 | 2026-12-26 | 2026-12-27 | Holds each message before sending and generates a tree of clarifying follow-up questions; optionally gives the follow-up model read-only session context and local file access. |
| 405 | [wphhyan/dsh-autocomplete-desktop](https://github.com/wphhyan/dsh-autocomplete-desktop) | 0 | 2026-12-26 | 2026-12-27 | Codex-like composer autocomplete for DeepSeek Harness — gray-text next-message suggestion, Tab to draft, Esc to dismiss (fork of xKahnx/dsh-codex-like-composer-autocomplete) |
| 406 | [WujingQiandui/dsh-guanliu-skill](https://github.com/WujingQiandui/dsh-guanliu-skill) | 0 | 2026-12-25 | 2026-12-27 | 观流方法技能包：在公开页面上观察推荐、搜索、主页与评论，识别矩阵号信号，并估计评论区的真人比例；含 14 篇参考方法与一次匿名案例。 |
| 407 | [wuwangfanchai/dsh-markdown-doctor](https://github.com/wuwangfanchai/dsh-markdown-doctor) | 0 | 2026-12-26 | 2026-12-27 | Local Markdown links, images, case and heading checks for DSH with offline reports and optional CLI fixes |
| 408 | [wuwangfanchai/dsh-plugin-doctor](https://github.com/wuwangfanchai/dsh-plugin-doctor) | 0 | 2026-12-26 | 2026-12-27 | DSH bundle diagnostics, real registration smoke tests and host compatibility matrix |
| 409 | [WwOoDy0/dsh-personal-todo](https://github.com/WwOoDy0/dsh-personal-todo) | 0 | 2026-12-26 | 2026-12-27 | Personal todo list and reminders for DeepSeek Harness |
| 410 | [xiaoxuxwy/xiaoxu](https://github.com/xiaoxuxwy/xiaoxu) | 0 | 2026-11-21 | 2026-12-27 | DeepSeek Harness plugins: dsh-vpn-exit-guard and dsh-redact-panel |
| 411 | [XingChenyu2008/dsh-session-trash](https://github.com/XingChenyu2008/dsh-session-trash) | 0 | 2026-12-26 | 2026-12-27 | A DSH plugin that moves conversations to the system Recycle Bin after confirmation, with a native-style red delete action. |
| 412 | [xinGeeks/dsh-question-answer-boxes](https://github.com/xinGeeks/dsh-question-answer-boxes) | 0 | 2026-12-25 | 2026-12-27 | 在 DSH 回复的每道编号问题后插入回答框，支持本地草稿和提交状态。 |
| 413 | [xinqisun2005-pixel/dsh-kaiping-splash](https://github.com/xinqisun2005-pixel/dsh-kaiping-splash) | 0 | 2026-12-26 | 2026-12-27 | Tech-minimalist fullscreen splash &amp; asymmetric 4-ring loading animation plugin for DeepSeek Harness (DSH) |
| 414 | [xxyloker/DSH-music-plus](https://github.com/xxyloker/DSH-music-plus) | 0 | 2026-12-26 | 2026-12-27 | Retro classic music player for DeepSeek Harness (DSH), embedded in the left sidebar. Supports MP3, WMA, WAV, AAC and FLAC. |
| 415 | [xytlx/LXDSHPlugins](https://github.com/xytlx/LXDSHPlugins) | 0 | 2026-12-26 | 2026-12-27 | 20 independent plugins for DeepSeek Harness Web · 20 款实用插件，含中英文说明和实装截图 |
| 416 | [Y-ian-0729/dsh-plugin-kmp](https://github.com/Y-ian-0729/dsh-plugin-kmp) | 0 | 2026-12-26 | 2026-12-27 | 哪里不会点哪里 · DeepSeek Harness 中文学习插件，支持过程消息翻译、划词讲解、知识卡片与自测。源码按 PolyForm Noncommercial 1.0.0 公开。 |
| 417 | [YangAeronautics/Werden-Science](https://github.com/YangAeronautics/Werden-Science) | 0 | 2026-12-22 | 2026-12-27 | Werden-Science — scientific research workbench plugin for DeepSeek Harness |
| 418 | [YanuarArif/dsh-backup-restore](https://github.com/YanuarArif/dsh-backup-restore) | 0 | 2026-12-26 | 2026-12-27 | Backup and restore DeepSeek Harness settings, plugins, chat history, attachments, and encrypted API keys in one ZIP. |
| 419 | [YanuarArif/dsh-mcp-manager-panel](https://github.com/YanuarArif/dsh-mcp-manager-panel) | 0 | 2026-12-26 | 2026-12-27 | An MCP Manager sidebar panel for DeepSeek Harness: live server status, connection probes, and restarts. |
| 420 | [yc-yyds/dsh-work-artifact-organizer](https://github.com/yc-yyds/dsh-work-artifact-organizer) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin that registers the work-artifact-organizer skill, a read-only workspace audit tool, and a category-definition workbench. |
| 421 | [Ydgintm/dsh-space-talk](https://github.com/Ydgintm/dsh-space-talk) | 0 | 2026-12-27 | 2026-12-27 | dsh-space-talk - DSH ??????:???????????,??????;?????/??????????????????????Voice input for DSH: hold Space to talk, multiple local/custom models, configurable engines, hotkeys, indicator, hot words, and polish. |
| 422 | [YearnCy/dsh-jlink-mcp](https://github.com/YearnCy/dsh-jlink-mcp) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin for SEGGER J-Link debugging: per-session project profiles and probe leases, on-demand jlink-mcp instances, GDB/RTT tooling, a single-consumer RTT Hub with a toggleable live log dock, and a bundled debugging skill. |
| 423 | [yegh2/dsh-wallpaper-gallery](https://github.com/yegh2/dsh-wallpaper-gallery) | 0 | 2026-12-25 | 2026-12-27 | Wallpaper Engine wallpapers for the DeepSeek Harness UI |
| 424 | [yeyeyeye32123/dsh-findfile](https://github.com/yeyeyeye32123/dsh-findfile) | 0 | 2026-12-27 | 2026-12-27 | Adds a button to the DeepSeek Harness conversation header that opens the folder containing the current conversation's files. |
| 425 | [yhx-first/dsh-session-batch-entry](https://github.com/yhx-first/dsh-session-batch-entry) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness 左侧边栏「会话批量管理」入口插件：内置浏览器里搜索、筛选并批量归档/恢复/删除会话。 |
| 426 | [YiQiuAcc/dsh-music-tagger](https://github.com/YiQiuAcc/dsh-music-tagger) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin for safely inspecting, matching, translating, previewing, writing, and rolling back local music tags, lyrics, and cover art. |
| 427 | [YLuzew/dsh-prompt-spice](https://github.com/YLuzew/dsh-prompt-spice) | 0 | 2026-12-26 | 2026-12-27 | DeepSeek Harness plugin: inject a hidden prompt prefix before every user message (settings page: switch + 3 levels) |
| 428 | [ymtao0908-lgtm/dsh-net-boost](https://github.com/ymtao0908-lgtm/dsh-net-boost) | 0 | 2026-12-26 | 2026-12-27 | Stable GitHub acceleration for DeepSeek Harness: measures mirror stability with the host's own preflight command, applies the one that passes, rolls back if it does not. |
| 429 | [YOMXXX/dsh-walkthrough](https://github.com/YOMXXX/dsh-walkthrough) | 0 | 2026-12-26 | 2026-12-27 | Proof, not prose. Turn a coding task into a reviewable acceptance walkthrough for DeepSeek Harness: checklist first, deterministic evidence, a self-contained HTML receipt per version, review notes back to the agent. |
| 430 | [yuchuan34/safety-alert](https://github.com/yuchuan34/safety-alert) | 0 | 2026-12-26 | 2026-12-27 | DSH Go security check-in plugin + Android companion app that auto-calls a contact after a missed Safe Arrival check-in |
| 431 | [yueyls/sanji-public](https://github.com/yueyls/sanji-public) | 0 | 2026-12-26 | 2026-12-27 | Sanji（三季）为 DeepSeek Harness 和 Codex 整理项目文档、检索已有知识、跨会话交接工作。 |
| 432 | [zhangbt9/dsh-kgma-to-mp3](https://github.com/zhangbt9/dsh-kgma-to-mp3) | 0 | 2025-09-17 | 2026-12-27 | Drag KuGou KGMA/KGM/KGG files into DeepSeek Harness to decrypt and convert them to 320 kbps MP3. |
| 433 | [zhuangxin87-create/xyx-bot](https://github.com/zhuangxin87-create/xyx-bot) | 0 | 2026-12-26 | 2026-12-27 | XYX Bot（幸运鑫 Bot 团）：15 岗中文 AI Bot 团队，DeepSeek Harness 插件，常驻记忆、一事一对话框、群派活，附 71 套岗位 Skill，本地运行。by AI幸运鑫 |
| 434 | [ZJ-Dragon/dsh-session-sync](https://github.com/ZJ-Dragon/dsh-session-sync) | 0 | 2026-12-26 | 2026-12-27 | Cross-device sync for DeepSeek Harness sessions: git mirror, keep-both conflict resolution, settings UI, manual/auto sync |
| 435 | [zyggood/dsh-my-notion](https://github.com/zyggood/dsh-my-notion) | 0 | 2026-12-25 | 2026-12-27 | Local-first Notion-style workspace &amp; multi-view database plugin for DeepSeek Harness |
| 436 | [zyscharlie/html-workbench](https://github.com/zyscharlie/html-workbench) | 0 | 2026-12-27 | 2026-12-27 | Turn repetitive tasks into personal, offline HTML tools. Review translations, annotate recordings or clean up data with keyboard shortcuts, saved progress and a layout you can change without changing the export. |
| 437 | [zz12hui/dsh-software-suite](https://github.com/zz12hui/dsh-software-suite) | 0 | 2026-12-26 | 2026-12-27 | DSH 插件：从需求到可验证交付的软件开发套件，含项目控制台、标准 DOCX 交付包与外部看板 |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- a-molecule-of-ATP/dsh-inherit-guard
- asuramaya/osiris
- bennett-dsh/dsh-plugin-novel
- caixuf/dsh-prompt-armor
- Ch88A/hds-teacher-workbench
- Erbsen16/dsh-client-ui-dracula
- full-aigc-plugins/cadcraft-plugin
- full-aigc-plugins/deckcraft-plugin
- full-aigc-plugins/designcraft-plugin
- full-aigc-plugins/effectcraft-plugin
- full-aigc-plugins/figcraft-plugin
- full-aigc-plugins/filmcraft-plugin
- full-aigc-plugins/gridcraft-plugin
- full-aigc-plugins/lightcraft-plugin
- full-aigc-plugins/pdfcraft-plugin
- full-aigc-plugins/photocraft-plugin
- full-aigc-plugins/soundcraft-plugin
- full-aigc-plugins/vectorcraft-plugin
- full-aigc-plugins/wordcraft-plugin
- HiQ-AI/dingtalk-dsh-assistant
- iwinoid/dsh-kde-tint
- KaiyeZeng/dsh-phone-bridge
- leaveWhite9088/dsh-plugin-harness-bus
- linseasea/dsh-mycat
- Linxi-1105/dsh-theme-cyrene
- loeissu/dsh-plugin-mobile-ui
- louisremi/dsh-always-on
- lxl2000927/dsh-memos-panel
- math-lrz/dsh-plugin-meta
- math-lrz/dsh-theme-pack
- RSLN-creator/dsh-plugins
- sable-chen/dsh-deepseek-pro
- SenmuuuuW/dsh-diagnostic-tutor
- ShuangjieGao/dsh-mobiledive
- SkuraSshly/dsh-done-badge
- sqs404/dsh-client-ui-beautify
- sqs404/dsh-client-ui-cache-hit
- sqs404/dsh-client-ui-daily-summary
- supralune/dsh-tailseek
- svcomplex-dev/dsh-svw-waveform
- VinciBeans/dsh-smooth-plugin
- wannexus/maoxuan
- Wcof/PlugBox
- wonaren/dsh-upgrade
- Wz2-z/dsh-codespaces-kit
- wzqfwanj/dsh-session-comm
- wzqfwanj/dsh-session-model
- xiaobaga281/dsh-rea-restore
- xiaobu573040026/dsh-skill-mcp-manager
- xiaobu573040026/dsh-tri-re
- xiaobu573040026/dsh-xiaobu-style
- yangxu52/dsh-niu-shell
- yuxino/dsh-blue-whale-maid
- zcr1169/whale-memory-dsh
- zcr1169/whoami-framework-dsh
