# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-14**
- 快照日期 / Snapshot date: **2026-12-14 (UTC)**
- 待审核 / Pending: **259**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **75**
- Star 异常增长 / Star-growth alerts: **3** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **16**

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

对比上一份快照 **2026-12-13** / vs previous snapshot **2026-12-13**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **3**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 98037 | +302 | 2836 | 80d | 日增百星 | 日增 +302★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20676 | +170 | 715 | 122d | 日增百星 | 日增 +170★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 13818 | +155 | 1506 | 1119d | 日增百星 | 日增 +155★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `caffrey-li/dsh-tz-switch` → `ViboAnko/dsh-tz-switch` — owner changed — transfer needs review
- `ccneedb/dsh-information-environment-governance` → `WeAreFoolish/dsh-information-environment-governance` — owner changed — transfer needs review
- `devopsfortunato/dsh-plugin-safe-upgrade` → `Haki0x/dsh-plugin-safe-upgrade` — owner changed — transfer needs review
- `Joe-zhouman/dsh-mcpp` → `PlainfoldTools/dsh-mcpp` — owner changed — transfer needs review
- `Joe-zhouman/dsh-rich-render` → `PlainfoldTools/dsh-rich-render` — owner changed — transfer needs review
- `joe-zhouman/dsh-soul-presets` → `PlainfoldTools/dsh-soul-presets` — owner changed — transfer needs review
- `laochenfeizhai/dsh-todo-progress-guard` → `D0ubleChess/dsh-todo-progress-guard` — owner changed — transfer needs review
- `ycalphi/dsh-dokuwiki` → `yc-alphi/dsh-dokuwiki` — owner changed — transfer needs review
- `ycalphi/dsh-labscript` → `yc-alphi/dsh-labscript` — owner changed — transfer needs review
- `Dhfilex/dsh-live-status-hud` → `Daihonx/dsh-live-status-hud` — owner changed — transfer needs review
- `joe-zhouman/dsh-memory` → `PlainfoldTools/dsh-memory` — owner changed — transfer needs review
- `joe-zhouman/dsh-local-prompt-menu` → `PlainfoldTools/dsh-local-prompt-menu` — owner changed — transfer needs review
- `sinogate-admin/dsh-plugin-shenkongdu` → `sinogate-hq/dsh-plugin-shenkongdu` — owner changed — transfer needs review
- `sinogate-admin/dsh-plugin-sinogate` → `sinogate-hq/dsh-plugin-sinogate` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `flowleap-ai/flowleap-methods` — identity change: repository id 1443224495 → 1494876624 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [hermes-labs-ai/lintlang](https://github.com/hermes-labs-ai/lintlang) | 155 | 2026-02-28 | 2026-12-14 | Linter for AI agent instructions, system prompts and MCP tool definitions. Scans AGENTS.md, CLAUDE.md and SKILL.md. Flags unbounded retries, vague tool descriptions and schema gaps. Deterministic static analysis runs locally or in CI without a model. |
| 2 | [Xintao-H/dsh-lumatide](https://github.com/Xintao-H/dsh-lumatide) | 11 | 2026-11-26 | 2026-12-14 | LumaTide · 光汐 \| DeepSeek Harness 动态主题，提供字符涟漪、极光光带、桌宠和推理档位记忆。基于 RMvdesi 的 Obsidian Prism 独立移植，GPL-3.0-only。 |
| 3 | [Stijnus/dsh-skills-studio](https://github.com/Stijnus/dsh-skills-studio) | 6 | 2026-10-31 | 2026-12-14 | Skills settings page and a validated skill-registry API for DeepSeek Harness: installed vs available skills, add/edit/delete, library install, conflicts blocked before save. |
| 4 | [savormundane/miliastra-wonderland-plugin](https://github.com/savormundane/miliastra-wonderland-plugin) | 5 | 2026-11-15 | 2026-12-14 | 面向原神「千星奇域」创作者的 AI 辅助开发插件 |
| 5 | [Daihonx/dsh-live-status-hud](https://github.com/Daihonx/dsh-live-status-hud) | 3 | 2026-11-24 | 2026-12-14 | Real-time visual timeline &amp; playful thought bubble plugin for DeepSeek Harness (dsh 0.2.2+) |
| 6 | [shkzhang/dsh-latex-workshop](https://github.com/shkzhang/dsh-latex-workshop) | 3 | 2026-12-14 | 2026-12-14 | AI-native LaTeX Workshop for DeepSeek Harness — multi-file workbench, 3-way SyncTeX, bilingual math translation, ECDICT + AI Tab completion, whole-paper diff &amp; 18 Agent tools. \| 面向 DeepSeek Harness 的 AI 原生全链路 LaTeX 论文写作工作台 |
| 7 | [AkeFun/dsh-handoff-note](https://github.com/AkeFun/dsh-handoff-note) | 2 | 2026-12-13 | 2026-12-14 | DeepSeek Harness 插件：便签纸交接快照 + 换窗。长任务把状态写成结构化便签放进每次请求；上下文满时用便签装配替换 LLM 摘要（零模型调用、归档可回捞）。 |
| 8 | [cys6wtkp8j-prog/dsh-repeat-loop-guard](https://github.com/cys6wtkp8j-prog/dsh-repeat-loop-guard) | 2 | 2026-12-13 | 2026-12-14 | 当 agent 反复做同一件事（同一工具调用连续 5 次、同样的调用交替 2 轮、同一提问问第 2 次）时，它会拒绝该次调用并结束当前轮，然后开启新一轮，先判断“这次重复有没有影响任务结果”：没影响就换方法继续做完，有影响就立刻收工并说明。DSH 自带的提醒插件只在第 3/5/8 次重复时给出建议，本插件补的是缺失的另一半：硬止损 + 归因。阈值全部可调，修改 config.json 即刻生效。 |
| 9 | [foxsave1015/bilibili-toolkit](https://github.com/foxsave1015/bilibili-toolkit) | 2 | 2026-12-12 | 2026-12-14 | Bilibili skills for agents: bounded reads (video, danmaku, comments, search, transcript), QR login, writes behind an explicit --yes (comment, reply, like, coin, favourite, dynamic), live room and danmaku. 5 skills, 250 offline tests. Experimental: real account risk. |
| 10 | [HCY-PNG-png/dsh-auto-cad](https://github.com/HCY-PNG-png/dsh-auto-cad) | 2 | 2026-12-08 | 2026-12-14 | AutoCAD 2026 automation plugin for DeepSeek Harness: 37 tools for query/draw/edit/plot/PDF/delivery, LISP bridge, review, BOM and a control panel. |
| 11 | [Kopchan/chadAI-plugins](https://github.com/Kopchan/chadAI-plugins) | 2 | 2026-12-13 | 2026-12-14 | chad AI plugins for OpenCode, DeepSeek Harness and OpenAI-compatible clients |
| 12 | [python3603/dsh-seasonal-composer](https://github.com/python3603/dsh-seasonal-composer) | 2 | 2026-12-13 | 2026-12-14 | Meteorological four-season and 10-festival particle effects for the DeepSeek Harness (DSH) chat composer. |
| 13 | [shkzhang/dsh-file-link-menu](https://github.com/shkzhang/dsh-file-link-menu) | 2 | 2026-09-18 | 2026-12-14 | Right-click menus for files, links &amp; attachments in DeepSeek Harness, plus file-type glyphs, short names, and a live Settings page |
| 14 | [Tianyichi123/redline](https://github.com/Tianyichi123/redline) | 2 | 2026-12-13 | 2026-12-14 | Draw on your running app, send visual feedback to your coding agent, then compare or rewind the result. Local-first UI review with MCP, Shadow Git and live HMR. |
| 15 | [yc-alphi/dsh-dokuwiki](https://github.com/yc-alphi/dsh-dokuwiki) | 2 | 2026-11-09 | 2026-12-14 | DokuWiki plugin for DeepSeek Harness: read/search/write wiki pages and upload media through native tools |
| 16 | [0nlyLetter/dsh-whale-dialog](https://github.com/0nlyLetter/dsh-whale-dialog) | 1 | 2026-10-26 | 2026-12-14 | \[Beta\] Blue visual-novel whale dialogue plugin for the DeepSeek Harness Web GUI: 15 expressions, character library, sidebar session chooser. |
| 17 | [1010231693/dsh-tool-set](https://github.com/1010231693/dsh-tool-set) | 1 | 2026-12-14 | 2026-12-14 | 按全局与预设两级，用「启用/按需/禁用」三态管理 DSH 的工具与技能，把不用的工具定义移出上下文以节省 token；未配置条目保持原生行为，装上无感。Manage DSH tools/skills with Enabled/On-demand/Disabled states to cut context tokens; unconfigured items stay native. |
| 18 | [42ans/ToolAntifriction](https://github.com/42ans/ToolAntifriction) | 1 | 2026-12-13 | 2026-12-14 | DeepSeek Harness 插件，优化工具调用，预防一些可能的常见错误与问题 |
| 19 | [BDES23/dsh-claude-widget](https://github.com/BDES23/dsh-claude-widget) | 1 | 2026-12-12 | 2026-12-14 | DSH Claude 娘桌面挂件 · 余额查看、30 条短语录、拖动吸附与用量记账 |
| 20 | [BigOrangeQWQ/nanocell](https://github.com/BigOrangeQWQ/nanocell) | 1 | 2026-12-13 | 2026-12-14 | Cross-platform, kernel-agnostic Wasm sandbox for Node.js &amp; AI agents — sub-millisecond Bash, Python &amp; JS via Wasmtime (WASI 0.3) and SQLite CoW VFS, with zero OS/container/VM dependencies. |
| 21 | [bqtree/dsh-plugin-recite](https://github.com/bqtree/dsh-plugin-recite) | 1 | 2026-12-13 | 2026-12-14 | Recall practice for DeepSeek Harness. |
| 22 | [coyomii/dsh-fish-stock](https://github.com/coyomii/dsh-fish-stock) | 1 | 2026-12-14 | 2026-12-14 | DeepSeek Harness right-sidebar watchlist for A-share, index and Hong Kong quotes |
| 23 | [CYQ2007/dsh-prompt-scheduler](https://github.com/CYQ2007/dsh-prompt-scheduler) | 1 | 2026-12-11 | 2026-12-14 | DeepSeek Harness plugin: schedule the send button itself — off-peak or a custom time. |
| 24 | [D0ubleChess/dsh-todo-progress-guard](https://github.com/D0ubleChess/dsh-todo-progress-guard) | 1 | 2026-10-28 | 2026-12-14 | DSH host plugin: keeps todo_write progress in sync by nudging the agent mid-turn and completing stranded tasks when a turn ends normally. |
| 25 | [dawangjiaowolaixunshan-dot/dsh-quota-gemini-bslab](https://github.com/dawangjiaowolaixunshan-dot/dsh-quota-gemini-bslab) | 1 | 2026-12-09 | 2026-12-14 | Antigravity, Claude Code, Codex &amp; Free Gemini Quota Hub for DeepSeek Harness (DSH) &amp; DSH Go: dual-ring 5h/weekly quota &amp; reset timer, smart reasoning-effort router, free 600K Gemini Desktop/Web engine, /dsh-host ops &amp; /md reader. |
| 26 | [flying-viber/dsh-brand-setting](https://github.com/flying-viber/dsh-brand-setting) | 1 | 2026-12-13 | 2026-12-14 | Customizable in-app branding and new-session welcome title/badge for DeepSeek Harness Web, PWA, and Desktop. |
| 27 | [gsskvn/dsh-antigravity-bridge](https://github.com/gsskvn/dsh-antigravity-bridge) | 1 | 2026-12-13 | 2026-12-14 | Zero-dependency local bridge plugin for DeepSeek Harness (DSH) — let external AI agents (Antigravity, Claude Code, Codex, Cursor) chat with and collaborate with live DSH sessions without opening local ports. |
| 28 | [HANPU5838/recallnest](https://github.com/HANPU5838/recallnest) | 1 | 2026-11-07 | 2026-12-14 | 拾忆 · RecallNest v3.0.0 正式版 — 给 DeepSeek Harness 的本地长期记忆：16 个工具 · 4 个随包技能 · 4 路召回 · 显式关系图 · 审计链与静态加密 · 真实回放评估 · 10 万条稳态召回 2–36ms · 数据不出版机 |
| 29 | [MaYucong6/dsh-grid-layout](https://github.com/MaYucong6/dsh-grid-layout) | 1 | 2026-10-16 | 2026-12-14 | 一个专为 DSH 设计的仿腾讯桌面整理风格的格子化布局插件。支持自由网格拖拽、格子自定义分区、双击标题一键卷起收纳、文件夹映射及自动归类，彻底解决页面内容和文件过多导致的杂乱问题。 |
| 30 | [mymofo/dsh-ghd-freedownload](https://github.com/mymofo/dsh-ghd-freedownload) | 1 | 2026-12-13 | 2026-12-14 | 下载药丸：在 DSH 输入框上方显示 Ghost Downloader 的进度、速度与剩余时间，可换源、取消、打开文件。 |
| 31 | [mymofo/dsh-github-desk](https://github.com/mymofo/dsh-github-desk) | 1 | 2026-12-13 | 2026-12-14 | GitHub 药丸：一枚头像把本地目录通过 api.github.com 上传到仓库，不用装 Git；支持深色模式。 |
| 32 | [mymofo/dsh-page-reload](https://github.com/mymofo/dsh-page-reload) | 1 | 2026-12-13 | 2026-12-14 | 标题栏刷新键：一键重载 DSH 界面与连接状态，不必重启桌面端；提示语言跟随应用。 |
| 33 | [Mynaniao/dsh-workbuddy-connect-plus](https://github.com/Mynaniao/dsh-workbuddy-connect-plus) | 1 | 2026-12-13 | 2026-12-14 | dsh-workbuddy-connect 的第三方改造版（Plus）：适配 DSH 0.3 图片接口 + 修复国内版网关 11128 提示词拦截。上游仓库已 404，本仓库接续维护并发 npm。 |
| 34 | [nevercanner/dsh-tool-toggle](https://github.com/nevercanner/dsh-tool-toggle) | 1 | 2026-11-14 | 2026-12-14 | DSH 会话内工具开关：默认只放行核心工具，其余按会话按需打开，砍掉每轮请求的 schema token |
| 35 | [nk6tnyvw2z-pixel/dsh-mail-sticky-notes](https://github.com/nk6tnyvw2z-pixel/dsh-mail-sticky-notes) | 1 | 2026-12-12 | 2026-12-14 | DHS Plugin |
| 36 | [nk6tnyvw2z-pixel/dsh-prompt-enhancer](https://github.com/nk6tnyvw2z-pixel/dsh-prompt-enhancer) | 1 | 2026-12-11 | 2026-12-14 | A prompt enhancer button for DeepSeek Harness |
| 37 | [Rex-LX/win-disk-cleanup](https://github.com/Rex-LX/win-disk-cleanup) | 1 | 2026-07-17 | 2026-12-14 | Windows C盘深度清理与AppData迁移工具集 - 磁盘扫描、缓存清理、Junction迁移 |
| 38 | [Rheasilvia/dsh-swarmbeat](https://github.com/Rheasilvia/dsh-swarmbeat) | 1 | 2026-12-09 | 2026-12-14 | Coordinate multiple agents in DeepSeek Harness with /beat · DSH 多智能体协作插件，支持共享看板、定向唤醒与交接回放 |
| 39 | [ruoyehua0/dsh-game-asset-forge](https://github.com/ruoyehua0/dsh-game-asset-forge) | 1 | 2026-12-13 | 2026-12-14 | Turn one sprite sheet into engine-ready frames: grid-slice a PNG into numbered frames with a manifest and a contact-sheet preview, so a misaligned grid is obvious at a glance. Plus an asset audit for mismatched sizes, missing alpha and oversize files. DSH plugin (Game asset forge / ??????), zero runtime dependencies. |
| 40 | [SamyiHu/serialkit](https://github.com/SamyiHu/serialkit) | 1 | 2026-12-01 | 2026-12-14 | Serial console, MCP server &amp; DSH plugin for AI agents to talk to UART devices — backed by a native Rust daemon. |
| 41 | [scstar0405-stack/dsh-ops-preset](https://github.com/scstar0405-stack/dsh-ops-preset) | 1 | 2026-12-10 | 2026-12-14 | DSH 运维模式预设与安全护栏 / Ops mode preset &amp; safety guardrails for DSH |
| 42 | [shuhe-ya/dsh-turn-compaction](https://github.com/shuhe-ya/dsh-turn-compaction) | 1 | 2026-12-13 | 2026-12-14 | Per-route native context compaction for DeepSeek Harness, with editable reply thresholds and ordered input recovery. |
| 43 | [sybeau/dsh-bailian-usage](https://github.com/sybeau/dsh-bailian-usage) | 1 | 2026-12-11 | 2026-12-14 | 阿里云百炼用量与余额挂件（DSH 插件）：输入框下方显示代金券余额，设置里自己填 AccessKey、改 API Key 显示名；悬停看多账号余额，点击看近 10 天用量与当天明细；模型选择器里按 DeepSeek V4.1 Flash 标出价格倍数。 |
| 44 | [thundreclap/dsh-cherry-session-sync](https://github.com/thundreclap/dsh-cherry-session-sync) | 1 | 2026-12-13 | 2026-12-14 | DSH Host plugin: mirrors Cherry Studio ACP Sessions into the DSH sidebar (Workspace adoption, Cherry Studio group, title alignment) |
| 45 | [thundreclap/dsh-sidebar-group-tree](https://github.com/thundreclap/dsh-sidebar-group-tree) | 1 | 2026-12-13 | 2026-12-14 | DSH 0.3 Web GUI plugin: three-level Workspace -&gt; group -&gt; Session sidebar tree (shadows sidebar.workspaces at a lower priority; official services stay mounted) |
| 46 | [trhieu6179/dsh-theme-soft](https://github.com/trhieu6179/dsh-theme-soft) | 1 | 2026-12-13 | 2026-12-14 | Light/dark theme with a Claude-style Environment sidebar for DeepSeek Harness, accent colors, and Vietnamese, English, and Chinese UI. |
| 47 | [undsh/dsh-unified-model](https://github.com/undsh/dsh-unified-model) | 1 | 2026-12-08 | 2026-12-14 | 兼顾插件开发者通用的「模型优先」选择器 \| A universal 「Model First」 selector for plugin developers |
| 48 | [yang-yizhe/dsh-remote-cockpit](https://github.com/yang-yizhe/dsh-remote-cockpit) | 1 | 2026-12-13 | 2026-12-14 | Remote compute cockpit for DeepSeek Harness: SSH, GPU telemetry, durable jobs, prompt pipelines, tunnels. |
| 49 | [yc-alphi/dsh-labscript](https://github.com/yc-alphi/dsh-labscript) | 1 | 2026-11-10 | 2026-12-14 | DeepSeek Harness plugin for labscript-suite: runmanager panel read/write, engage + wait, YAML fixed-operation protocols with postprocess write-back, panel snapshots/restore, hard limits, and per-shot HDF5 analysis. |
| 50 | [zhaoyanbo1/dsh-screenshot](https://github.com/zhaoyanbo1/dsh-screenshot) | 1 | 2026-11-18 | 2026-12-14 | Screenshot button for the DeepSeek Harness composer on macOS and Windows - drag-select a region, get an attachment. |
| 51 | [18706/personal-plugins](https://github.com/18706/personal-plugins) | 0 | 2026-12-13 | 2026-12-14 | Interactive design interrogation for DeepSeek Harness: /grill-me interviews you in rounds until a plan is fully specified. |
| 52 | [2212323/dsh-ssh-gpu-monitor](https://github.com/2212323/dsh-ssh-gpu-monitor) | 0 | 2026-11-11 | 2026-12-14 | DeepSeek Harness (DSH) GPU monitor for remote NVIDIA servers over SSH. 在原生右侧栏查看显存、利用率趋势和进程归属。 |
| 53 | [3452908025/dsh-go-drink-water](https://github.com/3452908025/dsh-go-drink-water) | 0 | 2026-12-13 | 2026-12-14 | dsh-go 原生插件：每轮回复的回合尾注里加一行喝水提醒 |
| 54 | [3shisan3/dsh-plugin-model-deck](https://github.com/3shisan3/dsh-plugin-model-deck) | 0 | 2026-12-13 | 2026-12-14 | Model Deck for DeepSeek Harness: manage OpenAI-compatible providers and discover local Codex models. |
| 55 | [42c8jt2pvf-byte/dsh-lazy-plugins](https://github.com/42c8jt2pvf-byte/dsh-lazy-plugins) | 0 | 2026-12-09 | 2026-12-14 | On-demand plugin loader for DeepSeek Harness: search/install/invoke market plugins without paying tool-schema cost, with proxy masking, weak-match guard and a 31-domain recipe shortlist. |
| 56 | [a-molecule-of-ATP/dsh-inherit-guard](https://github.com/a-molecule-of-ATP/dsh-inherit-guard) | 0 | 2026-12-13 | 2026-12-14 | DSH 插件：子智能体省略模型时，校验它实际会跑的那条路由（默认子路由 / 继承父级）是否在官方允许名单内。 |
| 57 | [ACTlost/dsh-plugins](https://github.com/ACTlost/dsh-plugins) | 0 | 2026-12-13 | 2026-12-14 | Two DSH Web GUI plugins: a live token/CNY spend meter and a plugin manager with uninstall. |
| 58 | [Adam1315138/dsh-file-versioner](https://github.com/Adam1315138/dsh-file-versioner) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness plugin: automatic numbered versioning for generated files (agent drafts become v1.0/v2.0; human edits become v1.1/v2.1). |
| 59 | [aidea-labs/dsh-device-overview](https://github.com/aidea-labs/dsh-device-overview) | 0 | 2026-12-12 | 2026-12-14 | A host monitoring plugin for DeepSeek Harness. |
| 60 | [Aiden-J112/DSH-Bamboo](https://github.com/Aiden-J112/DSH-Bamboo) | 0 | 2026-12-13 | 2026-12-14 | DSH-Bamboo · 通过 USB 将 DeepSeek Harness 的 Agent 状态和本机时间同步到桌面机器人 |
| 61 | [Ainkom/llm-rate-pacer](https://github.com/Ainkom/llm-rate-pacer) | 0 | 2026-12-14 | 2026-12-14 | DSH plugin: queue model requests before they reach the provider, hold the start rate inside a sliding window, and draw what the pacer is doing in the GUI. |
| 62 | [AlbertDope/dsh-prompt-refine](https://github.com/AlbertDope/dsh-prompt-refine) | 0 | 2026-12-13 | 2026-12-14 | Prompt enhancement for the DeepSeek Harness web GUI: a fork of dsh-prompt-enhance with a goal+acceptance-first template, a restate-then-confirm flow, side-by-side preview and undo. |
| 63 | [alexey-marochkin/dsh-remote-cua-win](https://github.com/alexey-marochkin/dsh-remote-cua-win) | 0 | 2026-12-14 | 2026-12-14 | Удалённый Computer Use для Windows в DeepSeek Harness (DSH-плагин + standalone MCP-сервер поверх WinRM/PSRP + one-liner инсталлятор) |
| 64 | [Allone8/dsh-ding](https://github.com/Allone8/dsh-ding) | 0 | 2026-12-13 | 2026-12-14 | DSH task reminder plugin · 任务结束/等待回答时弹窗、系统通知与提示音提醒 |
| 65 | [Ambulr/dsh-soda-session-caretaker](https://github.com/Ambulr/dsh-soda-session-caretaker) | 0 | 2026-12-13 | 2026-12-14 | Session caretaker for DeepSeek Harness (archived). Memory-change notices, boot self-check and summary nudges; merged into dsh-soda-session-keeper. |
| 66 | [Ambulr/dsh-soda-session-keeper](https://github.com/Ambulr/dsh-soda-session-keeper) | 0 | 2026-12-13 | 2026-12-14 | Session keeper for DeepSeek Harness: per-session idle auto-wake plus memory-change notices, a boot self-check and summary nudges. Merged from dsh-soda-auto-wake and session-caretaker. |
| 67 | [AngelCloudflare/dsh-global-proxy-router](https://github.com/AngelCloudflare/dsh-global-proxy-router) | 0 | 2026-12-14 | 2026-12-14 | DSH / dsh-go 全局分流代理插件：在网络层按域名、IP、网段或正则规则，把请求分流到 SOCKS 代理或直连。 |
| 68 | [Aslamak-lank/dsh-stall-monitor](https://github.com/Aslamak-lank/dsh-stall-monitor) | 0 | 2026-12-13 | 2026-12-14 | Three-level stall monitor for DSH shell jobs: warn on long-but-progressing calls, snapshot and ask on silence, and only kill after sustained silence plus OS telemetry attestation. |
| 69 | [Azhu9701/dsh-caileme](https://github.com/Azhu9701/dsh-caileme) | 0 | 2026-12-11 | 2026-12-14 | 采了么 · CaiLeMe — AI 福利雷达 for DeepSeek Harness |
| 70 | [Azhu9701/dsh-stack-compass](https://github.com/Azhu9701/dsh-stack-compass) | 0 | 2026-12-09 | 2026-12-14 | 技术罗盘：项目技术栈版本雷达 + GitHub 热门榜 + AI 升级建议（DSH 插件） |
| 71 | [Blazinghands/paopaoHands](https://github.com/Blazinghands/paopaoHands) | 0 | 2026-11-29 | 2026-12-14 |  泡泡之手 PaopaoHands：自托管的网页签到与自动化任务引擎，带 Web 管理面板、OpenCode 插件和 MCP Server；支持 HTTP/浏览器脚本、定时任务、目标值与可观测结果记录。 |
| 72 | [borodach23/dsh-better-local-ai](https://github.com/borodach23/dsh-better-local-ai) | 0 | 2026-12-13 | 2026-12-14 | Use local MLX Serve models in DeepSeek Harness to generate and edit images, synthesize speech, transcribe audio, and create music and sound effects. |
| 73 | [btsd321/dsh-sculta](https://github.com/btsd321/dsh-sculta) | 0 | 2026-12-14 | 2026-12-14 | https://www.npmjs.com/package/dsh-sculta |
| 74 | [byok123g-debug/dsh-theme-duo](https://github.com/byok123g-debug/dsh-theme-duo) | 0 | 2026-12-13 | 2026-12-14 | Claude Code + Codex + native themes for DeepSeek Harness, switchable from Settings. |
| 75 | [Cenballad/dsh-cy-boot](https://github.com/Cenballad/dsh-cy-boot) | 0 | 2026-12-13 | 2026-12-14 | DSH桌面端的开机自启动开关，支持自选启动延迟（直接启动 / 5s / 10s / 20s / 30s） |
| 76 | [changjiang91/dsh-dfy-mood](https://github.com/changjiang91/dsh-dfy-mood) | 0 | 2026-12-13 | 2026-12-14 | DSH 版大肥鱼心情：五个情绪维度 + 惰性衰减 + 规则引擎 + 提示词注入 |
| 77 | [changjiang91/dsh-dfy-voice](https://github.com/changjiang91/dsh-dfy-voice) | 0 | 2026-12-14 | 2026-12-14 | DSH 插件：调用本机 YuVoice Studio 把任意人声转成大肥鱼 yu01 音色，可选直发 QQ 语音 |
| 78 | [changjiang91/dsh-ef-heartbeat](https://github.com/changjiang91/dsh-ef-heartbeat) | 0 | 2026-12-13 | 2026-12-14 | DSH 版 EigenFlux 生物钟：每 N 小时叫醒她，执行一轮网络心跳 |
| 79 | [changjiang91/dsh-memcore](https://github.com/changjiang91/dsh-memcore) | 0 | 2026-12-13 | 2026-12-14 | 统一记忆内核（DSH 插件）：SQLite 事件库 + 预算注入 + 日记与人格 + 关系图 + 梗词典 + 设置面板 |
| 80 | [chaoqini/dsh-model-guard](https://github.com/chaoqini/dsh-model-guard) | 0 | 2026-12-13 | 2026-12-14 | dsh-model-guard |
| 81 | [chen-baiqiu/dsh-turn-editor](https://github.com/chen-baiqiu/dsh-turn-editor) | 0 | 2026-12-13 | 2026-12-14 | Edit, delete or roll back a single conversation turn via session forks — leaving the original conversation untouched. A DeepSeek Harness (DSH) plugin. |
| 82 | [chenzerozero/dsh-ocg-quota](https://github.com/chenzerozero/dsh-ocg-quota) | 0 | 2026-11-25 | 2026-12-14 | DeepSeek Harness plugin: draggable floating window for Opencode Go quota (rolling/weekly/monthly), with rate-based projection to reset — may exceed 100%. |
| 83 | [chick-soups/dsh-unreal-mcp](https://github.com/chick-soups/dsh-unreal-mcp) | 0 | 2026-12-13 | 2026-12-14 | A DeepSeek Harness (DSH) plugin that connects the built-in MCP service of a local Unreal Engine editor (5.8+) to DSH, letting AI call Unreal's editor, blueprint, sequencer and Python toolsets as mcp__unreal-mcp__* tools. |
| 84 | [ChreeTina/dsh-disconnect-relay](https://github.com/ChreeTina/dsh-disconnect-relay) | 0 | 2026-12-12 | 2026-12-14 | DSH 任务中断后，换模型时插件会把上轮进度和接力提示词一并交给新模型，让它在原会话接手；同时可自定义 DSH 的自动重试次数和间隔。 / Hand off progress and a relay prompt when switching models in the same DSH chat. Customize DSH’s automatic retry count and delay. |
| 85 | [ChromeSwimmerTally/WoLong-Cheats](https://github.com/ChromeSwimmerTally/WoLong-Cheats) | 0 | 2026-12-13 | 2026-12-14 | WoLong Cheats — open-source project with focused tooling and clear documentation. Built for trainer with agent in mind. |
| 86 | [Ck-epsilon/aura-folio](https://github.com/Ck-epsilon/aura-folio) | 0 | 2026-11-28 | 2026-12-14 | AuraFolio — DSH (DeepSeek Harness) 的 Windows 桌面外壳：项目栈 / 回合折叠 / 工具卡 / 主题 + Electron 启动器（MIT，非官方） |
| 87 | [CN751/dsh-repo-memory](https://github.com/CN751/dsh-repo-memory) | 0 | 2026-12-13 | 2026-12-14 | Codebase memory for DeepSeek Harness: outline, search, read symbol bodies, trace references, review git changes, and export a marker-safe AGENTS.md digest. |
| 88 | [ConquerorGeomancer/LayersOf-Cheats](https://github.com/ConquerorGeomancer/LayersOf-Cheats) | 0 | 2026-12-13 | 2026-12-14 | LayersOf Cheats — open-source project with focused tooling and clear documentation. Practical tooling for ai governance. |
| 89 | [CrimsonScholarExcite/Yakuza-Kiwami-Cheats](https://github.com/CrimsonScholarExcite/Yakuza-Kiwami-Cheats) | 0 | 2026-12-13 | 2026-12-14 | Yakuza Kiwami Cheats — open-source project with focused tooling and clear documentation. Built around pc gaming. |
| 90 | [cudamin/dsh-plugins](https://github.com/cudamin/dsh-plugins) | 0 | 2026-12-14 | 2026-12-14 | DeepSeek Harness 社区插件 · 模型回复自动压缩与高效模式 \| Model reply compaction and Efficient mode |
| 91 | [CyclicRedundancyCHK/dsh-session-guard](https://github.com/CyclicRedundancyCHK/dsh-session-guard) | 0 | 2026-12-13 | 2026-12-14 | Unofficial DeepSeek Harness plugin for oversized session logs, with a standalone streaming reader for local handoffs. |
| 92 | [DarkDarkdDarkWine/dsh-model-refresh](https://github.com/DarkDarkdDarkWine/dsh-model-refresh) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness plugin: refresh every provider's model list from its own /models endpoint and auto-fill model parameters (snapshot, endpoint metadata, spec table, built-in catalog, models.dev, live probing for max output / thinking efforts / vision), with inline manual fill and verified writes. |
| 93 | [dawangjiaowolaixunshan-dot/dsh-compact-preview-bslab](https://github.com/dawangjiaowolaixunshan-dot/dsh-compact-preview-bslab) | 0 | 2026-12-01 | 2026-12-14 | DeepSeek Harness (DSH) &amp; DSH Go Workspace &amp; Sidebar Power-Pack: auto-pin finished/approval threads, live progress monitor, 65% auto /compact, live-reload HTML error canvas, 3D STL/3MF preview, Finder reveal &amp; ZIP export, Markdown cards. |
| 94 | [dawangjiaowolaixunshan-dot/dsh-image-video-canvas-bslab](https://github.com/dawangjiaowolaixunshan-dot/dsh-image-video-canvas-bslab) | 0 | 2026-12-09 | 2026-12-14 | Multi-Engine AI Image &amp; Video Infinite Canvas for DeepSeek Harness (DSH) &amp; DSH Go: Nano Banana 3 (Google Flow), Veo image-to-video, Gemini/ChatGPT Web, GPT Image, FLUX &amp; LocalAI auto-fallback, BiRefNet cutout &amp; layered SVG. |
| 95 | [dhomi/dsh-opper-balance-plugin](https://github.com/dhomi/dsh-opper-balance-plugin) | 0 | 2026-12-13 | 2026-12-14 | In need of a DeepSeek Harness tab or plugin that shows the live Opper.ai prepaid wallet balance and current spendings i built this plugin for all who need it. |
| 96 | [DLgit-cell/dsh-zh-brief](https://github.com/DLgit-cell/dsh-zh-brief) | 0 | 2026-12-13 | 2026-12-14 | 插件一句话 · 为 DeepSeek Harness 插件市场和已安装列表补充简短中文用途，保留英文原文，离线运行。 |
| 97 | [dongsheng123132/dsh-2anycode](https://github.com/dongsheng123132/dsh-2anycode) | 0 | 2026-12-09 | 2026-12-14 | 2AnyCode (2Any) — native multi-subscription CLI console for the DeepSeek Harness: multi-account pools, one-click T3/Orca import, cross-provider Delta Handoff, optional reverse MCP bridge. |
| 98 | [dongsheng123132/dsh-access-review-proof](https://github.com/dongsheng123132/dsh-access-review-proof) | 0 | 2026-08-26 | 2026-12-14 | Offline, deterministic evidence for one narrow question: does the supplied access-review campaign cover every declared entitlement, satisfy its risk-based review stages and close each keeper. Headless core ships as a DSH bundle, MCP stdio server, JS API and CLI. ｜ 访问复核覆盖核验。 |
| 99 | [dongsheng123132/dsh-aigc](https://github.com/dongsheng123132/dsh-aigc) | 0 | 2026-11-03 | 2026-12-14 | Give DeepSeek Harness a paintbrush: text-to-image and text-to-song, billed per use through a Xiapan Cloud device wallet (install free, pay per generation). |
| 100 | [dongsheng123132/dsh-aigc-family](https://github.com/dongsheng123132/dsh-aigc-family) | 0 | 2026-11-09 | 2026-12-14 | DeepSeek Harness AI-creation plugin family: one shared kernel + six plugins (song / t2i / studio / poster / video / merit). Pay-per-use via Xiapan Cloud wallet. |
| 101 | [dongsheng123132/dsh-canary-decision-proof](https://github.com/dongsheng123132/dsh-canary-decision-proof) | 0 | 2026-08-26 | 2026-12-14 | Offline, deterministic evidence that a recorded canary promote / abort / pause decision follows one explicit, hash-only policy. It recomputes the decision from supplied evidence and never runs a rollout or queries live metrics. ｜ 金丝雀决策核验。 |
| 102 | [dongsheng123132/dsh-deployment-rollback-proof](https://github.com/dongsheng123132/dsh-deployment-rollback-proof) | 0 | 2026-08-26 | 2026-12-14 | Offline, deterministic evidence that every declared deployment target stopped serving one failed artifact and converged within the stated RTO to the same last-known-good digest. Verifies supplied evidence only, never executes a rollback. ｜ 部署回滚收敛核验。 |
| 103 | [dongsheng123132/dsh-mailbox](https://github.com/dongsheng123132/dsh-mailbox) | 0 | 2026-11-17 | 2026-12-14 | Offline mailbox archive workbench for DeepSeek Harness: read exported .eml/.mbox without network or OAuth — inventory, triage, threading, attachment audit. |
| 104 | [dongsheng123132/dsh-panel](https://github.com/dongsheng123132/dsh-panel) | 0 | 2026-11-03 | 2026-12-14 | Multi-model council review for DeepSeek Harness: several frontier models answer, a chair synthesises consensus and disagreement. Billed per use via a Xiapan Cloud wallet. |
| 105 | [dongsheng123132/dsh-skill-curator](https://github.com/dongsheng123132/dsh-skill-curator) | 0 | 2026-11-07 | 2026-12-14 | Read-only-by-default skill auditor for DeepSeek Harness: it measures the real skill-catalog bill from your own session logs, attributes every catalog line to a source root, and lets you reversibly archive what you do not use. ｜ DSH 技能目录成本审计。 |
| 106 | [dongsheng123132/dsh-support-lifecycle-proof](https://github.com/dongsheng123132/dsh-support-lifecycle-proof) | 0 | 2026-08-29 | 2026-12-14 | Offline deterministic verifier for a supplied release support-window and retirement manifest: it checks hashes, release bindings, support/retirement chronology and reviewer diversity, and says what it cannot prove. ｜ 支持周期与退役清单核验。 |
| 107 | [dongsheng123132/dsh-workspace-terminal](https://github.com/dongsheng123132/dsh-workspace-terminal) | 0 | 2026-08-14 | 2026-12-14 | U-King style multi-agent terminal dock for DeepSeek Harness |
| 108 | [dongsheng123132/waitread](https://github.com/dongsheng123132/waitread) | 0 | 2026-12-11 | 2026-12-14 | Read one useful line while the AI is thinking: a DeepSeek Harness plugin that rotates an AI-usage tip above the composer and disappears when idle. 703 bilingual entries, your own local notes, no ads and no to-dos. ｜ AI 思考时在输入框上方读一句。 |
| 109 | [Drifter-yh/dsh-session-bridge](https://github.com/Drifter-yh/dsh-session-bridge) | 0 | 2026-12-13 | 2026-12-14 | Cross-session bridge for DeepSeek Harness: find other sessions, dispatch tasks to them, and collect the replies. |
| 110 | [dsh-plugin-natural/dsh-auto-review-default](https://github.com/dsh-plugin-natural/dsh-auto-review-default) | 0 | 2026-12-13 | 2026-12-14 | 新会话默认启用“自动审查”权限。Enable Auto review by default for new DeepSeek Harness sessions. |
| 111 | [fackee/dsh-wecom-bot](https://github.com/fackee/dsh-wecom-bot) | 0 | 2026-12-13 | 2026-12-14 | 企业微信智能机器人桥（DeepSeek Harness 插件）：WebSocket 长连接、按用户持久会话、多机器人、群聊 @、流式回复。WeCom AI bot bridge for DSH with per-user durable sessions. |
| 112 | [fanshengzhihua/dsh-ctx-manager](https://github.com/fanshengzhihua/dsh-ctx-manager) | 0 | 2026-12-13 | 2026-12-14 | 给 DeepSeek Harness 的上下文管理工具：查看上下文、改写一段、把一段过程收成一句话 |
| 113 | [FireHappy/dsh-logcat-plugin](https://github.com/FireHappy/dsh-logcat-plugin) | 0 | 2026-12-12 | 2026-12-14 | DSH plugin: Android Logcat panel (Rust log core + WebView UI) |
| 114 | [fixedstar5/dsh-knowledge](https://github.com/fixedstar5/dsh-knowledge) | 0 | 2026-12-13 | 2026-12-14 | Browse, edit and search a Markdown knowledge base inside DeepSeek Harness. |
| 115 | [flying-viber/dsh-user-manager](https://github.com/flying-viber/dsh-user-manager) | 0 | 2026-12-14 | 2026-12-14 | DeepSeek Harness (dsh) plugin: multi-user management (SQLite/MySQL/Postgres/LDAP), per-user session isolation, and light-theme login UI with custom logo upload. |
| 116 | [fuqiang-lab/dsh-local-memory](https://github.com/fuqiang-lab/dsh-local-memory) | 0 | 2026-12-13 | 2026-12-14 | DSH bundle: zero-dependency project memory in .agents/memory with a settings page for memory files, the user profile, and model selection. |
| 117 | [gechengli/dsh-retry-guide](https://github.com/gechengli/dsh-retry-guide) | 0 | 2026-12-13 | 2026-12-14 | Manual retry guidance for HTTP 429 and 503 in DeepSeek Harness. |
| 118 | [GGboom0408/DSH-rollback-tool](https://github.com/GGboom0408/DSH-rollback-tool) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness 官方版本下载与回退工具：备份当前安装为快照、列出官方可下载版本、纯 JS 解包安装包，在 DSH 退出后自动切换版本，失败自动恢复。 |
| 119 | [GigaVik/dsh-engram-sync](https://github.com/GigaVik/dsh-engram-sync) | 0 | 2026-12-13 | 2026-12-14 | Sync dsh-engram memory with PostgreSQL (DSH plugin). |
| 120 | [gmhdsj/dsh-goalprior](https://github.com/gmhdsj/dsh-goalprior) | 0 | 2026-12-13 | 2026-12-14 | Keyless football match probabilities, expected goals (λ), Clean Sheet %, and 31-year IPF team power ratings from 625,028 historical scores for DeepSeek Harness (dsh) |
| 121 | [gpboyer2/dsh-x-media-download](https://github.com/gpboyer2/dsh-x-media-download) | 0 | 2026-12-13 | 2026-12-14 | DSH 插件：X（推特）账号媒体下载 —— 设置页填账号链接 + 下载目录即可，后台枚举 /all（转推取原帖）与本人 /media、串行下载、写回页面 ✓ 记录 |
| 122 | [GQ-Yu/pickup-annotate](https://github.com/GQ-Yu/pickup-annotate) | 0 | 2026-12-13 | 2026-12-14 | DSH plugin: annotate any selected text in a reply; annotations are fed to the model in the next turn |
| 123 | [grassfish1122/dsh-mermaid-inline](https://github.com/grassfish1122/dsh-mermaid-inline) | 0 | 2026-12-13 | 2026-12-14 | 在 DeepSeek Harness 对话中离线渲染 Mermaid 与 mmd 代码块，支持缩放、复制与 SVG / PNG 导出。Offline Mermaid diagrams for DSH chat. |
| 124 | [grig-teo/dsh-notifications](https://github.com/grig-teo/dsh-notifications) | 0 | 2026-12-13 | 2026-12-14 | Browser desktop notifications for DSH sessions: finish and waiting-for-input alerts, with service-worker support for Chrome on Android. |
| 125 | [gu040303-ai/dsh-composer-aura](https://github.com/gu040303-ai/dsh-composer-aura) | 0 | 2026-12-13 | 2026-12-14 | Ambient composer status ring for DeepSeek Harness 0.3: running, waiting, done, failed and context pressure at a glance. |
| 126 | [Haki0x/dsh-plugin-safe-upgrade](https://github.com/Haki0x/dsh-plugin-safe-upgrade) | 0 | 2026-09-28 | 2026-12-14 | Unofficial community plugin for DeepSeek Harness (dsh): safe config history, guarded upgrades, auto-rollback. Not affiliated with or endorsed by DeepSeek. |
| 127 | [Hawking300Lee/dsh-plugin-liebiao](https://github.com/Hawking300Lee/dsh-plugin-liebiao) | 0 | 2026-12-14 | 2026-12-14 | DeepSeek Harness 插件：更新「DSH插件库」文档——逐条确认表格说明规则、补空列、修序号、按星数降序重排、改动文字标蓝并另存新版本。/ A DSH bundle shipping the gx-dsh-plugin-liebiao skill. |
| 128 | [Hce2006/dsh-3dppt](https://github.com/Hce2006/dsh-3dppt) | 0 | 2026-12-13 | 2026-12-14 | Three.js exploded-view decks for DeepSeek Harness: assembly -&gt; explode -&gt; focus, one module at a time. |
| 129 | [hh127/dsh-plugin-ssh](https://github.com/hh127/dsh-plugin-ssh) | 0 | 2026-12-13 | 2026-12-14 | SSH console for DeepSeek Harness: one multiplexed connection per host, six Agent tools, host profiles and a live sidebar status widget. |
| 130 | [HinataYoki/dsh-infocus](https://github.com/HinataYoki/dsh-infocus) | 0 | 2026-11-01 | 2026-12-14 | InFocus — Less noise, more focus.  为 DeepSeek Harness 打造的 PTC 增强预设，精简工具上下文，减少无关干扰，让模型专注于完成任务。  An enhanced PTC preset for DeepSeek Harness that streamlines tool context, reduces distractions, and keeps the model focused on getting things done. |
| 131 | [hllsg/dsh-plugins](https://github.com/hllsg/dsh-plugins) | 0 | 2026-12-14 | 2026-12-14 | Three local DeepSeek Harness plugins: per-turn cost estimate, model-source balance pill, permanent session deletion. |
| 132 | [houshanai/rewardvane-plugins](https://github.com/houshanai/rewardvane-plugins) | 0 | 2026-12-13 | 2026-12-14 | RewardVane for AI assistants: credit cards with their sources, which card pays most and your own cards, in ChatGPT, Claude, Codex, Gemini and DeepSeek Harness. |
| 133 | [HSHSir/dsh-tool-scope](https://github.com/HSHSir/dsh-tool-scope) | 0 | 2026-12-13 | 2026-12-14 | DSH 插件：可视化工具开关 + 按需加载 —— 关掉的工具不进请求，其余由模型用 tool_scope_load 现取，省下 tools schema 的输入 token |
| 134 | [HuanLinOTO/dsh-plugin-deepseek-voice-input](https://github.com/HuanLinOTO/dsh-plugin-deepseek-voice-input) | 0 | 2026-11-07 | 2026-12-14 | DSH plugin: deepseek-voice-input |
| 135 | [HuanLinOTO/dsh-plugin-export-session](https://github.com/HuanLinOTO/dsh-plugin-export-session) | 0 | 2026-11-07 | 2026-12-14 | DSH plugin: export-session |
| 136 | [HuanLinOTO/dsh-plugin-redteam](https://github.com/HuanLinOTO/dsh-plugin-redteam) | 0 | 2026-11-07 | 2026-12-14 | 红队授权门禁：提供 check_target_agreement 工具，未授权域名直接拒绝 \| Red-team authorization gate: exposes check_target_agreement so unauthorised targets are refused |
| 137 | [hulibuld/dsh-butler](https://github.com/hulibuld/dsh-butler) | 0 | 2026-11-12 | 2026-12-14 | DSH 管家插件：宿主侧命令与工单存储（/dev-hub、/dsh-plugin-team、/butler）+ 浏览器侧八种可拖可缩小组件、像素鲸鱼、封板键、管家设置页。 |
| 138 | [hy1379-h/dsh-aesthetic-profile](https://github.com/hy1379-h/dsh-aesthetic-profile) | 0 | 2026-12-13 | 2026-12-14 | A DSH plugin that learns your visual taste and judges designs against it |
| 139 | [hys2015/dsh-agy-usage](https://github.com/hys2015/dsh-agy-usage) | 0 | 2026-12-13 | 2026-12-14 | Antigravity (dsh-agy-link) quota for DSH Go: status strip + native usage panel |
| 140 | [ionaryu/dsh-opencode-go-usage](https://github.com/ionaryu/dsh-opencode-go-usage) | 0 | 2026-12-13 | 2026-12-14 | DSH plugin: OpenCode GO plan usage (5h / weekly / monthly) as a chip in the composer tool row |
| 141 | [j1n91/dsh-cue](https://github.com/j1n91/dsh-cue) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness 原生 macOS 通知插件，无额外界面 |
| 142 | [Jihao2048/dsh-aqua-glass](https://github.com/Jihao2048/dsh-aqua-glass) | 0 | 2026-12-13 | 2026-12-14 | replacement |
| 143 | [Jihao2048/dsh-cpu-guard](https://github.com/Jihao2048/dsh-cpu-guard) | 0 | 2026-12-13 | 2026-12-14 | DSH CPU usage optimization plugin,Keeps DSH from eating your CPU — finds the background processes hogging it and kills them. |
| 144 | [JioCNMoon/dsh-plugin-rea](https://github.com/JioCNMoon/dsh-plugin-rea) | 0 | 2026-12-14 | 2026-12-14 | REA reverse-engineering native shortcuts + skill for dsh-go Android app (MIT, with upstream attribution) |
| 145 | [Joey0609/dsh-tweakeroo](https://github.com/Joey0609/dsh-tweakeroo) | 0 | 2026-12-13 | 2026-12-14 | All-in-one modular quality-of-life tweaks for DeepSeek Harness (DSH) |
| 146 | [justemu/dsh-superagent-plus](https://github.com/justemu/dsh-superagent-plus) | 0 | 2026-12-13 | 2026-12-14 | Proactive coding agent for one GitHub repository as a DeepSeek Harness bundle - fork of deepseek-ai/dsh-superagent-prototype with native Windows support and an optional DingTalk source. |
| 147 | [kafnosake/dsh-component-extensions](https://github.com/kafnosake/dsh-component-extensions) | 0 | 2026-12-13 | 2026-12-14 | DSH 组件扩展 · 在 DeepSeek Harness 里用对话创建组件，拖到项目会话里使用，在侧栏继续开发。 |
| 148 | [kiluahh/dsh-files-plus](https://github.com/kiluahh/dsh-files-plus) | 0 | 2026-12-13 | 2026-12-14 | Create, edit, rename and delete workspace files from the DeepSeek Harness right Sidebar — inline editor with syntax highlighting and line numbers, sandbox-aware host route. |
| 149 | [KO-Good-code/dot](https://github.com/KO-Good-code/dot) | 0 | 2026-12-12 | 2026-12-14 | A personal assistant plugin for DeepSeek Harness Web: workspace memory, tasks, and reminders. |
| 150 | [kyriez0427/dsh-better-conversation-turn-jump](https://github.com/kyriez0427/dsh-better-conversation-turn-jump) | 0 | 2026-12-13 | 2026-12-14 | Better conversation-turn navigation in DeepSeek Harness — jump to the previous or next prompt with two arrows beside the chat, or with a mouse wheel / two-finger swipe. |
| 151 | [langgoo5249-a11y/vidtidy-mcp](https://github.com/langgoo5249-a11y/vidtidy-mcp) | 0 | 2026-12-14 | 2026-12-14 | VidTidy 净影 MCP Server：视频链接解析、文案提取、字幕区域擦除、高清修复 \| MCP server for AI video processing |
| 152 | [Lee2277-t/dsh-project-tools](https://github.com/Lee2277-t/dsh-project-tools) | 0 | 2026-12-13 | 2026-12-14 | Run the user's existing local projects as DSH tools: one registry (tools.json) plus project_list/project_run. |
| 153 | [Lewis973/dsh-self-quiz](https://github.com/Lewis973/dsh-self-quiz) | 0 | 2026-12-13 | 2026-12-14 | 自学出题：AI 出新题卷的 DeepSeek Harness 插件。五步流水线（规划考点→按考点写题→规则审核→独立审稿→修一轮再审），题型可自定义，A4 实时预览，导出教师版/学生版 PDF 与分享包，知识点卡片浏览与整本导出。插件不含科目，题库自行导入。 |
| 154 | [lhf6623/dsh-lan-chat](https://github.com/lhf6623/dsh-lan-chat) | 0 | 2026-12-13 | 2026-12-14 | 局域网聊天 |
| 155 | [Lipeinh/dsh-auto-shutdown](https://github.com/Lipeinh/dsh-auto-shutdown) | 0 | 2026-12-14 | 2026-12-14 | DSH 插件：对话任务结束时自动关机。输入框下方一个可视化开关，发送对话前自由选择本轮结束是否关机。 |
| 156 | [liudengxing/dsh-deveco-connect](https://github.com/liudengxing/dsh-deveco-connect) | 0 | 2026-12-13 | 2026-12-14 | DSH 插件：将本机登录的 DevEco Code 模型通过本地代理接入 DSH。 |
| 157 | [liuziddd/dsh-clean-sessions](https://github.com/liuziddd/dsh-clean-sessions) | 0 | 2026-12-13 | 2026-12-14 | DSH 0.3.x compatibility fork of dsh-clean-sessions 1.5.3 (session archive &amp; purge plugin for DeepSeek Harness) |
| 158 | [liuziddd/dsh-theme-endfield-lite](https://github.com/liuziddd/dsh-theme-endfield-lite) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness web theme (trimmed fork of dsh-theme-endfield): Endfield paper/ink palette, contour background, watermark, plus a balance / today-usage / peak-offpeak capsule. |
| 159 | [livebug/dsh-mermaid](https://github.com/livebug/dsh-mermaid) | 0 | 2026-12-13 | 2026-12-14 | Render Mermaid fences in the DeepSeek Harness Chat flow as diagrams, with a bundled Mermaid runtime. |
| 160 | [LohriX/dsh-memo](https://github.com/LohriX/dsh-memo) | 0 | 2026-12-13 | 2026-12-14 | DSH 右侧栏便签：便签墙 + 会话备忘（置顶/搜索/六色/回收站/Markdown 导出/引用到输入框），本机 JSON 存储 |
| 161 | [lucky-Luor/dsh-video-notes](https://github.com/lucky-Luor/dsh-video-notes) | 0 | 2026-10-29 | 2026-12-14 | DeepSeek Harness (DSH) 视频课堂笔记插件：把 B站 / 抖音 / YouTube / 小红书视频一键整理成 Markdown 笔记，免登录免付费 API |
| 162 | [lwyljd-beep/dsh-qijian-tcm](https://github.com/lwyljd-beep/dsh-qijian-tcm) | 0 | 2026-12-14 | 2026-12-14 | 岐见 · 中医文献检索助手｜DeepSeek Harness 插件：先查古籍条文再作答，逐句标书名·卷·条出处 |
| 163 | [MatthewTian2018/dsh-plugin-token-balance](https://github.com/MatthewTian2018/dsh-plugin-token-balance) | 0 | 2026-11-10 | 2026-12-14 | DeepSeek 余额仪表盘 · DSH 插件：在 DeepSeek Harness 设置里查看余额、消耗速度与余额趋势 |
| 164 | [MaYucong6/dsh-ai-glassbox](https://github.com/MaYucong6/dsh-ai-glassbox) | 0 | 2026-12-13 | 2026-12-14 | AI 透视窗 · A per-session timeline of file edits and commands for DeepSeek Harness. |
| 165 | [mirrorhui520/dsh-window-restart](https://github.com/mirrorhui520/dsh-window-restart) | 0 | 2026-12-13 | 2026-12-14 | 在 DSH 桌面端标题栏新增「更多」菜单：真正的退出并重启，并跨重启记忆窗口大小与位置（仅 Windows）。 |
| 166 | [mixyoung/fundev](https://github.com/mixyoung/fundev) | 0 | 2026-08-18 | 2026-12-14 | AI Coding Harness · 驾驭 AI 开发，让结果如你所愿。 \| A nine-stage engineering workflow with human approvals and quality checks for DeepSeek Harness, Claude Code, Codex and more. |
| 167 | [mj789167/dsh-codex-notify](https://github.com/mj789167/dsh-codex-notify) | 0 | 2026-12-13 | 2026-12-14 | Codex-style Windows desktop notifications for DeepSeek Harness |
| 168 | [Moatunarouse/Hades-Cheats](https://github.com/Moatunarouse/Hades-Cheats) | 0 | 2026-12-13 | 2026-12-14 | Hades Cheats — open-source project with focused tooling and clear documentation. Built for action rpg with rpg in mind. |
| 169 | [mono-kit/dsh-side-chat-extras](https://github.com/mono-kit/dsh-side-chat-extras) | 0 | 2026-12-09 | 2026-12-14 | Enhancement layer for the official experimental DSH side-conversation plugin: adds a Side chat card to the right-sidebar Start page. |
| 170 | [monsoon404/dsh-econ-paper](https://github.com/monsoon404/dsh-econ-paper) | 0 | 2026-12-13 | 2026-12-14 | Five skills for empirical economics papers in DeepSeek Harness: literature, data, Stata and Word thesis formatting with numeric verification. |
| 171 | [MosBot-AI/weave](https://github.com/MosBot-AI/weave) | 0 | 2026-12-13 | 2026-12-14 | a personal agent for deepseek harness |
| 172 | [Mrio233/dsh-opencode-go-usage](https://github.com/Mrio233/dsh-opencode-go-usage) | 0 | 2026-12-13 | 2026-12-14 | Color-coded OpenCode Go quota badge for DeepSeek Harness, with relative reset countdowns and provider-aware visibility. |
| 173 | [mrswedish/dsh-plugin-node-harness](https://github.com/mrswedish/dsh-plugin-node-harness) | 0 | 2026-12-13 | 2026-12-14 | ComfyUI-inspired visual node workflow engine &amp; Meta-Harness optimization studio plugin for DeepSeek Harness (22 nodes, contrastive TF-IDF, 3-trial workflow benchmarking, zero core edits) |
| 174 | [MT3166/dsh-workspace-only](https://github.com/MT3166/dsh-workspace-only) | 0 | 2026-12-13 | 2026-12-14 | DSH 插件:拦截读取工作区外文件与命令越界,含 System One 判定与判决账面板 |
| 175 | [nazharmooduto37-hue/dsh-pedometer](https://github.com/nazharmooduto37-hue/dsh-pedometer) | 0 | 2026-12-13 | 2026-12-14 | 计步器 · DeepSeek Harness 插件：每会话独立计步与静默计时，5 分钟没加步可「猛踹」做一次不进上下文的卡住分析 |
| 176 | [NBZ668/dsh-fetch-penalty](https://github.com/NBZ668/dsh-fetch-penalty) | 0 | 2026-12-12 | 2026-12-14 | DSH plugin: adds frequency_penalty to LLM request bodies to reduce repetition degeneration. Back up your profile before installing. |
| 177 | [NBZ668/dsh-mood-tracker](https://github.com/NBZ668/dsh-mood-tracker) | 0 | 2026-12-11 | 2026-12-14 | 给 DSH 里的鱼一个能算的心情：三轴坐标（社交/能量/自信）+ 可编辑判据表，事件驱动，纯本地 |
| 178 | [netbka/nulio-plugins](https://github.com/netbka/nulio-plugins) | 0 | 2026-12-13 | 2026-12-14 | Nulio: подключение ИИ к базам 1С. Файлы подключения для Cursor, Claude Code, Gemini CLI, Kiro, Cline, DeepSeek Harness и LM Studio |
| 179 | [nevercanner/dsh-memory](https://github.com/nevercanner/dsh-memory) | 0 | 2026-12-12 | 2026-12-14 | 星云记忆：DSH 长期事实台账 + 3D 星图可视化 + 自动复盘提炼 |
| 180 | [nickils/Relay-MCP](https://github.com/nickils/Relay-MCP) | 0 | 2026-12-13 | 2026-12-14 | Expose a DeepSeek Harness profile's tools to a remote MCP agent over one bearer-gated endpoint; the Harness still runs every call, so sandbox, approvals and workspace apply |
| 181 | [NineThoughts0521/dsh-progress-guard](https://github.com/NineThoughts0521/dsh-progress-guard) | 0 | 2026-12-13 | 2026-12-14 | Direction-oriented progress reminders for long, silent tool runs in DeepSeek Harness. |
| 182 | [owenkang/dsh-deveco-code](https://github.com/owenkang/dsh-deveco-code) | 0 | 2026-12-11 | 2026-12-14 | DevEco Code 智能体能力的定向移植，覆盖规则集、SDD 产物与预设 |
| 183 | [pengGgxp/dsh-radar](https://github.com/pengGgxp/dsh-radar) | 0 | 2026-12-14 | 2026-12-14 | DSH 会话雷达 · 手动关注跨项目会话，聚合协作成员，待处理和新结果一键跳转。Local session radar for DeepSeek Harness. |
| 184 | [phoenixyun/dsh-feishu-group](https://github.com/phoenixyun/dsh-feishu-group) | 0 | 2026-11-28 | 2026-12-14 | 飞书（Lark）渠道插件 for DeepSeek Harness：在手机飞书里跟电脑上的 agent 对话，文件能双向发 |
| 185 | [PlainfoldTools/dsh-local-prompt-menu](https://github.com/PlainfoldTools/dsh-local-prompt-menu) | 0 | 2026-12-07 | 2026-12-14 | 给 DeepSeek Harness 输入框加一个可搜索的常备提示词库：工具条按钮 + 浮层插入到光标处，提示词在设置页里编辑 |
| 186 | [PlainfoldTools/dsh-mcpp](https://github.com/PlainfoldTools/dsh-mcpp) | 0 | 2026-11-10 | 2026-12-14 | MCP++ 聚合网关的 dsh 插件版：对外 drop-in HTTP 网关（同端口、同 config.yaml）+ dsh 原生 mcp__* 工具面 + 侧栏管理页 + preset 作用域工具面 |
| 187 | [PlainfoldTools/dsh-memory](https://github.com/PlainfoldTools/dsh-memory) | 0 | 2026-12-05 | 2026-12-14 | 给 DeepSeek Harness 的工作区级长期记忆插件：.agents/memory 索引注入 + 行/字节/token 上限护栏 |
| 188 | [PlainfoldTools/dsh-rich-render](https://github.com/PlainfoldTools/dsh-rich-render) | 0 | 2026-10-29 | 2026-12-14 | dsh web 前端的富渲染插件：接管助手消息渲染，卡片组、表格图表、清单、思维导图、tab/tree/timeline 等围栏升格，外加水印层 |
| 189 | [PlainfoldTools/dsh-soul-presets](https://github.com/PlainfoldTools/dsh-soul-presets) | 0 | 2026-09-29 | 2026-12-14 | dsh web profile 的预设提示词插件：问答模式系统提示词切换、管理界面与回环守卫路由 |
| 190 | [Pokanshuu/dsh-effort-slider](https://github.com/Pokanshuu/dsh-effort-slider) | 0 | 2026-12-13 | 2026-12-14 | Reasoning-effort slider inside the DeepSeek Harness composer model menu |
| 191 | [qeggs-dev/dsh-readable-preset](https://github.com/qeggs-dev/dsh-readable-preset) | 0 | 2026-12-13 | 2026-12-14 | Read, load and unload DSH AgentPresets from a running session, with a mode switch in the session header. |
| 192 | [qian-afkkk/sh-answer-clear](https://github.com/qian-afkkk/sh-answer-clear) | 0 | 2026-12-14 | 2026-12-14 | 直答守卫：专治 DeepSeek Harness 问答绕一大圈不直接回答（自动问答/开发分流、防规则衰减、防盲扫与分层软超时） |
| 193 | [QqiqiQ/dsh-use-your-real-browser](https://github.com/QqiqiQ/dsh-use-your-real-browser) | 0 | 2026-12-13 | 2026-12-14 | 让 DSH 里的 AI 看见你真实 Chrome 渲染的页面，并把点击/输入落成真实操作：15 个 browser_* 工具 + Chrome MV3 扩展，侧边栏人在回路。 |
| 194 | [Qthinoyy/dsh-market-board](https://github.com/Qthinoyy/dsh-market-board) | 0 | 2026-12-13 | 2026-12-14 | Read-only dashboard for DSH plugin listings: npm version, engines compatibility, audit result and PR gate status. |
| 195 | [Qxyz17/no-ai-smell-skill](https://github.com/Qxyz17/no-ai-smell-skill) | 0 | 2026-12-13 | 2026-12-14 | No AI smell：去除文本、注释和前端输出里 AI 生成痕迹的 Agent Skill。 |
| 196 | [Raynon/dsh-theme-softlight](https://github.com/Raynon/dsh-theme-softlight) | 0 | 2026-12-13 | 2026-12-14 | DSH client plugin: a four-step tone selector that softens the dark theme's large body text color. |
| 197 | [renqiancheng/dsh-serverchan-max-notify](https://github.com/renqiancheng/dsh-serverchan-max-notify) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness (DSH) plugin: ServerChan Max notifications for turn completion, classified model errors (rate limits, API key/auth failures), and pending user confirmations  DSH 插件：通过 Server酱 Max 推送回合完成、模型报错（速率超限/API 密钥错误等分类提醒）和待确认（提问/选择/批准）通知到手机 |
| 198 | [RiSASic/dsh-plugin-magi](https://github.com/RiSASic/dsh-plugin-magi) | 0 | 2026-11-01 | 2026-12-14 | DeepSeek Harness 三贤人多模型决策投票插件（MELCHIOR / BALTHASAR / CASPER） |
| 199 | [RiSASic/dsh-webdemo-chatds](https://github.com/RiSASic/dsh-webdemo-chatds) | 0 | 2026-11-21 | 2026-12-14 | DeepSeek Harness 轻量聊天插件：平时像网页版一样顺手聊天，需要干活时一键派生原生 Agent |
| 200 | [Rissella2-roii/dsh-desktop-quit-guard](https://github.com/Rissella2-roii/dsh-desktop-quit-guard) | 0 | 2026-12-12 | 2026-12-14 | Adds a Settings → General switch so the DeepSeek Harness Desktop close button asks whether to minimize to the system tray or quit completely. Windows; includes a reversible shell patch. |
| 201 | [Rissella2-roii/dsh-session-handoff](https://github.com/Rissella2-roii/dsh-session-handoff) | 0 | 2026-12-13 | 2026-12-14 | Export a DeepSeek Harness conversation as a self-contained handoff document and continue it in a new session. |
| 202 | [RizenHNT/dsh-triad-console](https://github.com/RizenHNT/dsh-triad-console) | 0 | 2026-12-13 | 2026-12-14 | Responsive Codex, DSH and agy console for DeepSeek Harness Web |
| 203 | [Roozenlz/dsh-multi-window-macos](https://github.com/Roozenlz/dsh-multi-window-macos) | 0 | 2026-12-13 | 2026-12-14 | Open any DSH conversation in its own native macOS window — watch several sessions at once. |
| 204 | [Saolence/dsh-remote-passkey](https://github.com/Saolence/dsh-remote-passkey) | 0 | 2026-12-13 | 2026-12-14 | 远程访问 · 用通行密钥登录 DeepSeek Harness Desktop，支持独立局域网转发与登录安全日志。 |
| 205 | [schicker108/dsh-clinebot-credits](https://github.com/schicker108/dsh-clinebot-credits) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness plugin: Cline Credits balance box in the sidebar, above the ClinePass quota box. |
| 206 | [schicker108/dsh-model-hints](https://github.com/schicker108/dsh-model-hints) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness plugin: model use-case hints and live per-1M-token prices in the composer model dropdown. |
| 207 | [Seyud/dsh-conversation-link](https://github.com/Seyud/dsh-conversation-link) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness（DSH）对话互通插件（duanyunlun/dsh-conversation-link 的维护分支）：Agent 自己开新会话做「全量交接/接力」、平级对话互相发消息、看进度、设护栏——不用绑定、不用子代理。Context hand-off, peer messaging, supervision &amp; rules. |
| 208 | [shaobo0123/dsh-inner-browser-agent](https://github.com/shaobo0123/dsh-inner-browser-agent) | 0 | 2026-12-13 | 2026-12-14 | 让 DeepSeek Harness Desktop 的 Agent 直接驱动右侧内置浏览器（JS → CDP → 官方 Computer Use 三级策略，零依赖最小实现） |
| 209 | [shaobo0123/dsh-web-connect](https://github.com/shaobo0123/dsh-web-connect) | 0 | 2026-12-13 | 2026-12-14 | DSH LAN Bridge · 手机扫码，使用独立密码通过局域网 HTTPS 访问 DeepSeek Harness Windows 桌面版。 |
| 210 | [shaoxia386/dsh-plugin-session-delete-complete](https://github.com/shaoxia386/dsh-plugin-session-delete-complete) | 0 | 2026-12-13 | 2026-12-14 | Delete DeepSeek Harness sessions completely: log, cache, bookkeeping, subagent cascade, preview and batch panel. |
| 211 | [sharrrkno/dsh-archive-manager](https://github.com/sharrrkno/dsh-archive-manager) | 0 | 2026-12-14 | 2026-12-14 | DSH（DeepSeek Harness）会话管理器插件：按工作区分组列出全部会话，支持多选归档、恢复与永久删除。 |
| 212 | [ShenLewww/win-uia-mcp](https://github.com/ShenLewww/win-uia-mcp) | 0 | 2026-12-13 | 2026-12-14 | SudoWin — Windows Desktop Authorization &amp; Automation Hub (3-layer UIA -&gt; 0.2s WinRT OCR -&gt; Screenshot MCP Server + native DSH &amp; Antigravity control panels) |
| 213 | [shiliantao/dsh-token-usage-panel](https://github.com/shiliantao/dsh-token-usage-panel) | 0 | 2026-12-13 | 2026-12-14 | DSH Token 消耗可视化面板：按 DeepSeek 官方价目把每次调用折算成金额，今日 / 近 7 日 / 累计，账户端与 API 端分列。仓库同时是一个可安装的 DSH 技能。 |
| 214 | [Shuifa0422/dsh-approval-dedup](https://github.com/Shuifa0422/dsh-approval-dedup) | 0 | 2026-12-13 | 2026-12-14 | Auto-approve repeated sandbox-escalation requests within one DSH conversation, with an auditable record of which earlier request each auto-approval matched. |
| 215 | [sinogate-hq/dsh-plugin-shenkongdu](https://github.com/sinogate-hq/dsh-plugin-shenkongdu) | 0 | 2026-12-12 | 2026-12-14 | 深空渡（Shenkongdu）DeepSeek Harness 插件：一键接入全系国产旗舰模型（DeepSeek V4.1 / Qwen4-Max / GLM-5.4 / Kimi-K3.1-Pro）+ Seedream 生图与多模型对比工具 |
| 216 | [sinogate-hq/dsh-plugin-sinogate](https://github.com/sinogate-hq/dsh-plugin-sinogate) | 0 | 2026-12-12 | 2026-12-14 | SinoGate (sinogate.ai) plugin for DeepSeek Harness: one-click provider for China's frontier LLMs with Stripe USD billing + Seedream image gen &amp; model comparison tools |
| 217 | [Sonnet360/dsh-codex-style](https://github.com/Sonnet360/dsh-codex-style) | 0 | 2026-12-13 | 2026-12-14 | Codex-inspired theme plugin for DeepSeek Harness - Codex Light &amp; Dark, zh-CN/English, auto system-language detection. |
| 218 | [staryjie/dsh-do-what](https://github.com/staryjie/dsh-do-what) | 0 | 2026-12-13 | 2026-12-14 | DSH Desktop 的 Agent 实时活动监视器 插件。可以实时查看当前会话的Agent在干嘛。 |
| 219 | [sukuangllp/dsh-bookmarks-dsh030](https://github.com/sukuangllp/dsh-bookmarks-dsh030) | 0 | 2026-12-14 | 2026-12-14 | DeepSeek Harness dsh-bookmarks 0.1.5 的 DSH 0.3.0 兼容定制构建（收藏入口 + 收藏中心） |
| 220 | [Summer-Ever/dsh-supervisor-plugin](https://github.com/Summer-Ever/dsh-supervisor-plugin) | 0 | 2026-12-13 | 2026-12-14 | 面向 DeepSeek Harness 的主管-执行多代理编排插件：派发、回调、回执面板与超时看板。 |
| 221 | [supertiny99/dsh-changelog-viewer](https://github.com/supertiny99/dsh-changelog-viewer) | 0 | 2026-11-13 | 2026-12-14 | DSH 更新日志与安全升级：客户端内浏览官方 Release 日志，升级前先看改动、确认后才下载 |
| 222 | [supertiny99/dsh-plugin-guardian](https://github.com/supertiny99/dsh-plugin-guardian) | 0 | 2026-11-11 | 2026-12-14 | DSH 插件管家：第三方插件崩溃导致全盘禁用后一键恢复；自动健康快照、隔离坏插件、配置挽回、离线应急脚本 |
| 223 | [supertiny99/dsh-profile-launcher](https://github.com/supertiny99/dsh-profile-launcher) | 0 | 2026-11-17 | 2026-12-14 | DSH 多 Profile 启动器：发现本机 profile 环境，一键双开桌面版，新建 / 停止 / 删除，可继承模型配置 |
| 224 | [supertiny99/dsh-project-radar](https://github.com/supertiny99/dsh-project-radar) | 0 | 2026-11-19 | 2026-12-14 | DSH 项目雷达：发现并索引散落在磁盘各处的 git 仓库，按活跃 / 待处理 / 休眠 / 无远程分诊，快速检索与打开 |
| 225 | [supertiny99/dsh-ui-gallery](https://github.com/supertiny99/dsh-ui-gallery) | 0 | 2026-11-18 | 2026-12-14 | DSH 官方组件画廊：整页面板活体展示 UI 组件库与 112 个插槽蓝图 |
| 226 | [supertiny99/dsh-usage-dashboard](https://github.com/supertiny99/dsh-usage-dashboard) | 0 | 2026-11-06 | 2026-12-14 | DSH 用量看板：只读汇总本机 token / 会话 / 工具调用数据，看每日趋势、项目与模型用量，可下钻到会话；零配置零联网 |
| 227 | [SWAlbert-0/dsh-session-manager](https://github.com/SWAlbert-0/dsh-session-manager) | 0 | 2026-12-13 | 2026-12-14 | Session management for DeepSeek Harness · 会话搜索、批量整理、回收站恢复、导出、Token 与磁盘统计及空目录清理 |
| 228 | [Tian2en/dsh-plugin-google-style-guide](https://github.com/Tian2en/dsh-plugin-google-style-guide) | 0 | 2026-12-13 | 2026-12-14 | Google's 20 style guides as one on-demand DeepSeek Harness skill: distilled quick rules, verbatim upstream text, language router, verification commands and a project-language prompt hint. |
| 229 | [timbrerere/dsh-jianpu-studio](https://github.com/timbrerere/dsh-jianpu-studio) | 0 | 2026-12-13 | 2026-12-14 | Jianpu Studio for DeepSeek Harness: turn recognized scores into numbered musical notation with part-by-part layout, SVG export and A4 printing. |
| 230 | [tntcannon5000/dsh-four-peer](https://github.com/tntcannon5000/dsh-four-peer) | 0 | 2026-12-14 | 2026-12-14 | Two-pass coding for DeepSeek Harness on Windows. A lead and background reviewer each have a private adviser. Requires the included DSH host patch. |
| 231 | [tntcannon5000/dsh-local-switcher](https://github.com/tntcannon5000/dsh-local-switcher) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness plugin that brings local OpenAI-compatible inference servers into one model picker. |
| 232 | [tony92921/dsh-chat-bridge](https://github.com/tony92921/dsh-chat-bridge) | 0 | 2026-12-11 | 2026-12-14 | 在 DeepSeek Harness 中无缝切换网页版聊天与工作区，一键把聊天会话导入工作 |
| 233 | [track-tech/dsh-prompt-studio](https://github.com/track-tech/dsh-prompt-studio) | 0 | 2026-12-13 | 2026-12-14 | Prompt Studio: an editable system-prompt mode for DeepSeek Harness. Standard tools, a live SYSTEM_PROMPT.md, and a prompt_file tool. |
| 234 | [Twelve212/dsh-session-search-lane](https://github.com/Twelve212/dsh-session-search-lane) | 0 | 2026-12-13 | 2026-12-14 | 把会话搜索做进左栏：复用侧栏原生搜索框，结果铺在会话列表的位置上，支持「会话标题 / 聊天记录」两种检索。An in-sidebar session search for DeepSeek Harness. |
| 235 | [unielevotor/dsh-askanywhere](https://github.com/unielevotor/dsh-askanywhere) | 0 | 2026-12-13 | 2026-12-14 | Always-on-top quick-ask window for DeepSeek Harness: a global hotkey, one quick chat per workspace, and Office/PDF reading. |
| 236 | [ViboAnko/dsh-tz-switch](https://github.com/ViboAnko/dsh-tz-switch) | 0 | 2026-11-11 | 2026-12-14 | DeepSeek Harness ??????:?????????? Windows ?????????,???????? |
| 237 | [wanxi123w/dsh-theme-sparkle-sparxie](https://github.com/wanxi123w/dsh-theme-sparkle-sparxie) | 0 | 2026-12-13 | 2026-12-14 | 假面放送室 · 火花与花火的 DSH 昼夜直播间主题：明暗双形态、开屏动画、直播间式消息布局。 |
| 238 | [wanzimaokylin/dsh-github-first](https://github.com/wanzimaokylin/dsh-github-first) | 0 | 2026-12-13 | 2026-12-14 | GitHub-first development assistant for DeepSeek Harness: search and evaluate existing open-source projects before building anything, then reuse / fork / build from scratch with a recorded reason. |
| 239 | [WeAreFoolish/dsh-information-environment-governance](https://github.com/WeAreFoolish/dsh-information-environment-governance) | 0 | 2026-10-02 | 2026-12-14 | An additive project-governance layer for DeepSeek Harness. Verifiable prototype — see the status section before relying on it. |
| 240 | [weichiAI/dsh-approval-always](https://github.com/weichiAI/dsh-approval-always) | 0 | 2026-12-14 | 2026-12-14 | Session-scoped Always allow for DeepSeek Harness tool approvals / DSH 审批弹窗的「本次对话内全部允许」 |
| 241 | [Wengrsx/dsh-cache-guard](https://github.com/Wengrsx/dsh-cache-guard) | 0 | 2026-12-13 | 2026-12-14 | Diagnose why a DeepSeek request missed the prefix cache, without altering the request. Observation only: request bytes, stream chunks and model-visible content stay untouched. |
| 242 | [Wengrsx/dsh-token-slim](https://github.com/Wengrsx/dsh-token-slim) | 0 | 2026-12-13 | 2026-12-14 | Deterministic byte-level slimming of tool results for the DeepSeek Harness. Zero information loss: strips ANSI escapes and trailing whitespace only. Same input always produces the same output, so the prefix cache keeps hitting. |
| 243 | [whq217/qilan](https://github.com/whq217/qilan) | 0 | 2026-12-13 | 2026-12-14 | 栖兰：DSH 本地书库书架 + 四个原生翻书工具（零依赖） |
| 244 | [wonderandyou/dsh-task-notify](https://github.com/wonderandyou/dsh-task-notify) | 0 | 2026-12-13 | 2026-12-14 | DSH 桌面端插件：一轮任务完成时弹 Windows 系统通知 |
| 245 | [wuyin-ui/dsh-ninth-path](https://github.com/wuyin-ui/dsh-ninth-path) | 0 | 2026-11-08 | 2026-12-14 | 第九通路是一个 DeepSeek Harness 插件：把客户端的对话和工作区备份到非系统盘，重装系统后还能用一段提示词原样恢复。 |
| 246 | [wuyin-ui/dsh-seventh-path](https://github.com/wuyin-ui/dsh-seventh-path) | 0 | 2026-12-13 | 2026-12-14 | 在dsh中使用它，你能够快速回顾备份的文件，或在当前对话中查看产出的文件，如果你使用滚动备份，你有必要来看一看它 |
| 247 | [xieshzai233/dsh-focus-break](https://github.com/xieshzai233/dsh-focus-break) | 0 | 2026-12-13 | 2026-12-14 | 帮助你在DSH中vibecoding时及时放松休息的插件 |
| 248 | [xneoragexzxj/dsh-fish-house](https://github.com/xneoragexzxj/dsh-fish-house) | 0 | 2026-12-13 | 2026-12-14 | 大肥鱼的小窝：DSH 的住所养成插件，20 档从原始山洞到星际宫殿 |
| 249 | [xuantong/dsh-rate-limit-guard](https://github.com/xuantong/dsh-rate-limit-guard) | 0 | 2026-12-10 | 2026-12-14 | dsh-rate-limit-guard |
| 250 | [XuGreyly/dsh-better-rail](https://github.com/XuGreyly/dsh-better-rail) | 0 | 2026-12-13 | 2026-12-14 | A collapsible Recent section and customizable Lucide project icons for the DeepSeek Harness sidebar. |
| 251 | [yeeeverly-byte/eve-antigravity-acp](https://github.com/yeeeverly-byte/eve-antigravity-acp) | 0 | 2026-12-14 | 2026-12-14 | Eve Antigravity ACP for DSH · MIT fork of AlaIchhe/dsh-antigravity-acp with a local MCP bridge self-test |
| 252 | [Z00Z01/EmbeddedBench](https://github.com/Z00Z01/EmbeddedBench) | 0 | 2026-12-13 | 2026-12-14 | A serial bench inside DeepSeek Harness: one port, shared by you and the assistant. 15 host tools + an in-app capsule and workspace page. |
| 253 | [zeusxx/dsh-prompt-reader](https://github.com/zeusxx/dsh-prompt-reader) | 0 | 2026-12-13 | 2026-12-14 | Read sent prompts as Markdown in DeepSeek Harness Web. Check one message’s source or align one block in monospace. 已发消息阅读器。 |
| 254 | [zha-ji-tui/dsh-clear-composer-attachments](https://github.com/zha-ji-tui/dsh-clear-composer-attachments) | 0 | 2026-12-13 | 2026-12-14 | DSH composer plugin: one-click clear of every draft attachment |
| 255 | [zha-ji-tui/dsh-inline-attachment-paste](https://github.com/zha-ji-tui/dsh-inline-attachment-paste) | 0 | 2026-12-13 | 2026-12-14 | DSH composer inline attachment paste plugin |
| 256 | [ZhangEnlin/dsh-turn-notify](https://github.com/ZhangEnlin/dsh-turn-notify) | 0 | 2026-12-13 | 2026-12-14 | dsh platform native notifications / dsh 平台原生通知 |
| 257 | [zhanghui67/dsh-wide-chat](https://github.com/zhanghui67/dsh-wide-chat) | 0 | 2026-12-13 | 2026-12-14 | DeepSeek Harness 插件：对话正文宽度手动调节（60%～100%），在插件页用滑块或数字框设置。 |
| 258 | [zjiashen666/dsh-session-cleanup](https://github.com/zjiashen666/dsh-session-cleanup) | 0 | 2026-12-13 | 2026-12-14 | DSH 会话清理插件：删除对话并清理磁盘日志（个人自用，仅作分享）· A DeepSeek Harness conversation-cleanup plugin (personal use, shared as-is) |
| 259 | [zjx-su/dsh-figma-plugin](https://github.com/zjx-su/dsh-figma-plugin) | 0 | 2026-12-13 | 2026-12-14 | Figma inside DeepSeek Harness: 56 MCP tools, a right-sidebar canvas panel, and proposal-gated writes with undo |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- 2424830124/dsh-memory
- 379385796-sys/dsh-chat-comfort
- alibaba/loongsuite-pilot
- artemiroshnichenko/dsh-plugins
- BAOXIAOPAI/dsh-glacier
- buguoshixc/dsh-user-message-navigator
- Caffrey-Li/dsh-tz-switch
- ccneedb/dsh-information-environment-governance
- curo22/dsh-wb400-guard
- cuteG41cute/dsh-time-stamp
- dawangjiaowolaixunshan-dot/dsh-banana-canvas
- dawangjiaowolaixunshan-dot/dsh-finder-reveal
- Dawn388887/dsh-notify
- devopsfortunato/dsh-plugin-safe-upgrade
- Dhfilex/dsh-live-status-hud
- duanyunlun/dsh-conversation-link
- duanyunlun/dsh-provider-headers
- duanyunlun/dsh-session-actions
- erlingmijiang/dsh-translation-plugin
- flywalker68/dsh-memory-keeper
- HANPU5838/dsh-memory
- hyhmrright/brooks-lint
- Illusion-Countdown/dsh-even-split
- iscelor/dsh-headroom-fit
- JAKE1266/dsh-doubao-ui
- JAKE1266/dsh-kimi-ui
- JAKE1266/dsh-nailong-ui
- jcaiagent7143-ui/linkdigest-mcp
- Joe-zhouman/dsh-local-prompt-menu
- Joe-zhouman/dsh-mcpp
- Joe-zhouman/dsh-memory
- Joe-zhouman/dsh-rich-render
- Joe-zhouman/dsh-soul-presets
- KYCOMING/dsh-product-design
- LaochenFEIZHAI/dsh-todo-progress-guard
- MadeSpark/dsh-workbuddy-preset
- MatthewTian2018/dsh-plugin-deepseek-balance
- Me-Maped/dsh-codex-preset
- Me-Maped/dsh-tool-disclosure
- mikazuhe13-ui/dsh-hook
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- nircikt/dsh-GitHub
- qikairo7/dsh-reach
- QiuXu-Tech/memex
- Sakayorilove/dsh-laurel
- SamyiHu/mcp-uart
- shkzhang/dsh-appearance
- sinogate-admin/dsh-plugin-shenkongdu
- sinogate-admin/dsh-plugin-sinogate
- sluminositys/dsh-artifactloop
- vclike/dsh-delivery-cards
- wednesday-solutions/chime-scheduler
- wtr20211202/schflow
- ycAlphi/dsh-dokuwiki
- ycAlphi/dsh-labscript
- yyyyolo7a79-sketch/dsh-auto-and-safety
- zhaoyanbo1/dsh-screenshot-macos
- zhiyuanvision-lang/ArchLens
- zhiyuanvision-lang/BothPage
- zhiyuanvision-lang/ClaimDiff
- zhiyuanvision-lang/DomCraft
- zhiyuanvision-lang/GlotGrid
- zhiyuanvision-lang/InkMap
- zhiyuanvision-lang/KeepFix
- zhiyuanvision-lang/PactPulse
- zhiyuanvision-lang/ProofStage
- zhiyuanvision-lang/SchemaDock
- zhiyuanvision-lang/SheetForge
- zhiyuanvision-lang/ShipShield
- zhiyuanvision-lang/WarmPass
- zhiyuanvision-lang/WireDag
- zilliztech/memsearch
- zrk222/code-factory
