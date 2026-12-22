# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-22**
- 快照日期 / Snapshot date: **2026-12-22 (UTC)**
- 待审核 / Pending: **322**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **30**
- Star 异常增长 / Star-growth alerts: **9** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **15**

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

对比上一份快照 **2026-12-21** / vs previous snapshot **2026-12-21**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **9**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [ThinkFlowLab/OpenDirector](https://github.com/ThinkFlowLab/OpenDirector) | 待审 / pending | 1066 | — | 91 | 56d | 待审高星 | 核准即榜 #39 |
| ⚠️ [binkljinokef/rea](https://github.com/binkljinokef/rea) | 待审 / pending | 471 | — | 11 | 3d | 待审高星 | 核准即榜 #84 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 100909 | +337 | 2951 | 88d | 日增百星 | 日增 +337★；已不进榜单 |
| ⚠️ [nexu-io/opentv](https://github.com/nexu-io/opentv) | 已核准 / approved | 2195 | +204 | 443 | 7d | 日增百星 | 日增 +204★；已不进榜单 |
| ⚠️ [8cheh/dsh-medit](https://github.com/8cheh/dsh-medit) | 已核准 / approved | 177 | +168 | 2 | 21d | 日增百星、新入 Top 200 | 日增 +168★；新入 Top 200 #191 |
| ⚠️ [Minglink/dsh-jailbreak-workflow](https://github.com/Minglink/dsh-jailbreak-workflow) | 已核准 / approved | 3226 | +109 | 887 | 50d | 日增百星 | 日增 +109★ |
| ⚠️ [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) | 已核准 / approved | 2026 | +109 | 175 | 34d | 日增百星 | 日增 +109★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 20665 | +107 | 2074 | 224d | 日增百星 | 日增 +107★；已不进榜单 |
| ⚠️ [cheso-ai-platform/dsh-cheso-design](https://github.com/cheso-ai-platform/dsh-cheso-design) | 已核准 / approved | 179 | +82 | 16 | 34d | 新入 Top 200 | 新入 Top 200 #188 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `ailawu0409/dsh-session-archive` → `aivu501/dsh-session-archive` — owner changed — transfer needs review
- `ailawu0409/dsh-usage-stats` → `aivu501/dsh-usage-stats` — owner changed — transfer needs review
- `jiezeng2004-design/dsh-chatgpt-bridge` → `yistar04/dsh-chatgpt-bridge` — owner changed — transfer needs review
- `jiezeng2004-design/dsh-requirements-alignment` → `yistar04/dsh-requirements-alignment` — owner changed — transfer needs review
- `nanchen8888/dsh-memory-panel` → `heilvstudio/dsh-memory-panel` — owner changed — transfer needs review
- `nanchen8888/dsh-voice-inject` → `heilvstudio/dsh-voice-inject` — owner changed — transfer needs review
- `uia040808-design/dsh-connect-sensetime` → `Jacker-Soh/dsh-connect-sensetime` — owner changed — transfer needs review
- `zijian-ai-projects/dsh-vocab` → `zijian6332/dsh-vocab` — owner changed — transfer needs review
- `jamalesam93/dsh-vscode-workspace` → `gsakkaf93/dsh-vscode-workspace` — owner changed — transfer needs review
- `nanchen8888/dsh-pet-lan` → `heilvstudio/dsh-pet-lan` — owner changed — transfer needs review
- `codecrain-llc/dsh-academic-humanizer` → `tlooto/dsh-academic-humanizer` — owner changed — transfer needs review
- `design-10/dsh-wisdom-hall` → `Yvonnewll/dsh-wisdom-hall` — owner changed — transfer needs review
- `xxyxuxiya/dsh-local-ocr-plus` → `xxyloker/DSH-local-ocr-plus` — owner changed — transfer needs review
- `akshayDev17/quiz-app` → `akshaydev17-portfolio-apps/quiz-app` — owner changed — transfer needs review
- `Kuner/dsh-pipeline` — identity change: repository id 1505921519 → 1506579792 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [ThinkFlowLab/OpenDirector](https://github.com/ThinkFlowLab/OpenDirector) ⚠️ | 1066 | 2026-10-26 | 2026-12-22 | Build an easy-to-use workflow for the next generation of video creation with agent |
| 2 | [binkljinokef/rea](https://github.com/binkljinokef/rea) ⚠️ | 471 | 2026-12-18 | 2026-12-22 | rea: reverse engineer anything — from app behavior to native binaries, with claude-code / dsh / mcp / cli integration, Android / Linux / Windows / macOS support and one-click reverse reports. |
| 3 | [yistar04/dsh-chatgpt-bridge](https://github.com/yistar04/dsh-chatgpt-bridge) | 28 | 2026-08-14 | 2026-12-22 | MCP bridge that lets ChatGPT web create, view, continue, and control DeepSeek Harness (DSH) agent sessions. |
| 4 | [ThinkArtWork/Print3D](https://github.com/ThinkArtWork/Print3D) | 16 | 2026-11-13 | 2026-12-22 | Self-hosted 3D printing MCP server — from prompt to printed part. Parametric CAD, image/mesh/Blender generation, OrcaSlicer slicing, and live printer control. |
| 5 | [yistar04/dsh-requirements-alignment](https://github.com/yistar04/dsh-requirements-alignment) | 8 | 2026-08-14 | 2026-12-22 | Lightweight requirement alignment for DeepSeek Harness — align important decisions before execution without a full spec workflow. |
| 6 | [sakuranoerii/forget-the-names](https://github.com/sakuranoerii/forget-the-names) | 6 | 2026-12-21 | 2026-12-22 | Let AI think like a scientist. An open-source exploration of scientific intuition, curiosity, and discovery through researchers’ lived experiences. |
| 7 | [theshu2024/agent-pet](https://github.com/theshu2024/agent-pet) | 6 | 2026-12-21 | 2026-12-22 | Cross-platform (macOS + Windows) multi-agent desktop pet — brings DeepSeek Harness, WorkBuddy, Codex, Doubao Work, Claude Code &amp; Cursor together in one silky-smooth Cyber Cat huddle. |
| 8 | [3xzn/dsh-inquiry](https://github.com/3xzn/dsh-inquiry) | 4 | 2026-12-05 | 2026-12-22 | 问学 · Inquiry is a self-directed learning plugin for DeepSeek Harness. Follow your own questions across disciplines, retrace how an idea took shape, and let the AI adapt its teaching to what you tried and where you got stuck. |
| 9 | [ziyu-agile/dsh-plugin-skydive-launcher](https://github.com/ziyu-agile/dsh-plugin-skydive-launcher) | 4 | 2026-12-21 | 2026-12-22 | Skydive-style Computer Use launcher &amp; macOS native frosted-glass Dynamic Island for DeepSeek Harness (DSH): sidebar quick launch, app-icon inline approval, multi-turn steer, and auto-compiled virtual cursor trails. |
| 10 | [Mia0a-hi/free-search-mcp](https://github.com/Mia0a-hi/free-search-mcp) | 3 | 2026-12-22 | 2026-12-22 | 通用 stdio MCP 搜索服务器，免 Key 免费引擎回退链开箱即用，自带外部内容风险监控等基础安全防护。 Universal stdio MCP search server: keyless free-engine fallback works out of the box, with built-in baseline protections such as external-content risk monitoring. |
| 11 | [haikuist/pressure-repair](https://github.com/haikuist/pressure-repair) | 2 | 2026-12-17 | 2026-12-22 | Agent feedback-repair layer: turn user dissatisfaction into one evidence-based, minimal-scope repair instead of a blind rewrite. Experimental. |
| 12 | [sgzxs/dsh-harness-port](https://github.com/sgzxs/dsh-harness-port) | 2 | 2026-12-17 | 2026-12-22 | DeepSeek Harness ?????:???? Agent Harness ???,??????,???????????? Agent,??????????????Harness Port Workbench for DeepSeek Harness - analyze tools from other agent harnesses, create migration plans, and run them with real workspace Agents with Start, Pause, Resume, and Cancel controls. |
| 13 | [tc-adventureking/Taskflow](https://github.com/tc-adventureking/Taskflow) | 2 | 2026-12-21 | 2026-12-22 | Multi-agent coding teams for Codex &amp; DeepSeek Harness. Plan dependencies, run parallel tasks and verify handoffs. 主对话调度子 Agent 团队，按依赖分工、并行开发与测试、统一验收。 |
| 14 | [YugosStiano/dsh-hwforge](https://github.com/YugosStiano/dsh-hwforge) | 2 | 2026-12-22 | 2026-12-22 | KiCad 10 hardware design workspace for DeepSeek Harness: annotations, prompts, task mailbox, and reviewable PCB changes with DRC checks. |
| 15 | [2239058652/dsh-loomy-connect](https://github.com/2239058652/dsh-loomy-connect) | 1 | 2026-10-21 | 2026-12-22 | Fork of gdrpzym/dsh-loomy-connect adapted to DeepSeek Harness 0.2.1. |
| 16 | [3parr0w/dsh-plugins](https://github.com/3parr0w/dsh-plugins) | 1 | 2026-12-22 | 2026-12-22 | DeepSeek Harness (DSH) plugins: Persian/RTL UI, off-peak pricing badge, MCP tool access gate, free OpenRouter QA models, and token usage analytics. |
| 17 | [AkameKaga/navi](https://github.com/AkameKaga/navi) | 1 | 2026-12-04 | 2026-12-22 | Give your own Chrome/Edge to an LLM agent: MV3 extension + zero-dependency MCP bridge. 把本机浏览器接成 MCP 工具。 |
| 18 | [bugaosuninishuone/dsh-connect-codex](https://github.com/bugaosuninishuone/dsh-connect-codex) | 1 | 2026-12-22 | 2026-12-22 | Bring your ChatGPT/Codex subscription into DeepSeek Harness: vault-decoupled credentials, quota-window-aware automatic account failover, optional http/socks5 proxy. DSH plugin. |
| 19 | [catmasks/dsh-settings-sync](https://github.com/catmasks/dsh-settings-sync) | 1 | 2026-12-07 | 2026-12-22 | Back up and restore DSH settings, enabled state, plugins, MCP servers, skills, prompts, presets and AGENTS.md via a private git repo; restore reinstalls missing plugins on new machines. 设置同步 |
| 20 | [chenweihan02/dsh-toc](https://github.com/chenweihan02/dsh-toc) | 1 | 2026-12-22 | 2026-12-22 | 为 DeepSeek Harness（DSH）打造的轻量级会话目录插件，让长对话像翻阅书籍一样自然。自动提取 AI 回答中的多级标题，按问答轮次构建可交互目录，支持全文搜索、悬停预览、精准跳转、章节复制与自由停靠。极简设计，纯本地运行，零额外依赖，零 Token 消耗。 |
| 21 | [chupeng-aw/dsh-frozen-lake](https://github.com/chupeng-aw/dsh-frozen-lake) | 1 | 2026-12-22 | 2026-12-22 | 冬日冰湖输入框 — DeepSeek Harness 零侵入冬日冰湖 Canvas 美化插件（冰钓 / 打雪仗堆雪人 / 打冰球 / 滑冰开火车） |
| 22 | [CooperLawGit/dsh-tiny-memory](https://github.com/CooperLawGit/dsh-tiny-memory) | 1 | 2026-12-22 | 2026-12-22 | Tiny hot-layer memory for DeepSeek Harness: keep MEMORY.md small, sink details into an archive, and recall on demand with local keyword scoring. |
| 23 | [fanyingnie2163663/dsh-skill-slim](https://github.com/fanyingnie2163663/dsh-skill-slim) | 1 | 2026-12-20 | 2026-12-22 | 轻装 · 技能（Skill Slim）：纯静态盘点 DSH 技能的每轮常驻开销与按需正文体积，支持本地技能免重启一键常驻休眠与随时撤销，0 Agent 工具、不读会话正文。 |
| 24 | [Feather1118/dsh-next-prompt](https://github.com/Feather1118/dsh-next-prompt) | 1 | 2026-12-22 | 2026-12-22 | Automatically predict one next user reply as light, Tab-completable ghost text in the DeepSeek Harness composer. |
| 25 | [Genchen-Arch/dsh-auto-memory](https://github.com/Genchen-Arch/dsh-auto-memory) | 1 | 2026-12-22 | 2026-12-22 | Automatic long-term memory for DeepSeek Harness: background extraction, relevance injection, management panel, memory tool, and history backfill. |
| 26 | [gengwg/dsh-noca](https://github.com/gengwg/dsh-noca) | 1 | 2026-12-22 | 2026-12-22 | Optional NVIDIA NOCA Lite computer-use adapter for DeepSeek Harness |
| 27 | [gsakkaf93/dsh-vscode-workspace](https://github.com/gsakkaf93/dsh-vscode-workspace) | 1 | 2026-11-28 | 2026-12-22 | VS Code, Cursor, and Antigravity multi-root workspace (.code-workspace / .workspace) support for DeepSeek Harness |
| 28 | [hjkl950217/dsh-ck-mode](https://github.com/hjkl950217/dsh-ck-mode) | 1 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 的 CK 会话模式：让模型干活时持续汇报进度，工具调用沿用 PTC 的程序方式。 |
| 29 | [horhehuhe/dsh-workbuddy-publish](https://github.com/horhehuhe/dsh-workbuddy-publish) | 1 | 2026-12-21 | 2026-12-22 | Publish sites and web apps from DeepSeek Harness to WorkBuddy Cloud Apps through the local WorkBuddy desktop channel. |
| 30 | [huageshanqueyi/dsh-handoff-audit](https://github.com/huageshanqueyi/dsh-handoff-audit) | 1 | 2026-12-22 | 2026-12-22 | 跨 AI Agent 的开发任务交接与审计插件 / Cross-agent handoff and audit plugin for DeepSeek Harness |
| 31 | [jianyun8023/dsh-calibre-web](https://github.com/jianyun8023/dsh-calibre-web) | 1 | 2026-12-19 | 2026-12-22 | Calibre-Web full-site Agent integration for DeepSeek Harness |
| 32 | [luckyzhou666/dsh-bili-session-toggle](https://github.com/luckyzhou666/dsh-bili-session-toggle) | 1 | 2026-12-22 | 2026-12-22 | Per-conversation Billion-Context switch for DeepSeek Harness: OFF sessions bypass bili and use native DSH auto-compaction. |
| 33 | [NycticoraxWatt/dsh-custom-provider-tweak](https://github.com/NycticoraxWatt/dsh-custom-provider-tweak) | 1 | 2026-12-21 | 2026-12-22 | DSH 0.3 community fork of dsh-custom-provider-settings: global and per-provider request headers, reasoning defaults, and wire compatibility. |
| 34 | [PandaAB/dsh-interview](https://github.com/PandaAB/dsh-interview) | 1 | 2026-12-22 | 2026-12-22 | Local-first job-search and interview workbench plugin for DeepSeek Harness: applications, reviews, write-ups, question bank, resumes, AI prep, storage migration and ZIP backups. |
| 35 | [SamuelChung2010/dsh-better-github](https://github.com/SamuelChung2010/dsh-better-github) | 1 | 2026-12-22 | 2026-12-22 | A GitHub plugin for DeepSeek Harness with a native-style UI for managing issues, reviewing pull requests, and collaborating with AI agents. |
| 36 | [sgzxs/dsh-device-fleet](https://github.com/sgzxs/dsh-device-fleet) | 1 | 2026-11-19 | 2026-12-22 | Connect DeepSeek Harness devices into a fleet for remote tool calls, shared Rooms, and cross-device Agent delegation. |
| 37 | [shuhonggang51-wq/dsh-live-status-hud](https://github.com/shuhonggang51-wq/dsh-live-status-hud) | 1 | 2026-12-22 | 2026-12-22 | Real-time live activity &amp; Chinese chain-of-thought bubble plugin for DeepSeek Harness (dsh), mobile-adapted for Tdsh Android. |
| 38 | [SofyNelly/dsh-screen-read-confirm](https://github.com/SofyNelly/dsh-screen-read-confirm) | 1 | 2026-12-21 | 2026-12-22 | DSH 读屏门禁：读屏前弹授权确认卡，窗口内放行纯读屏与普通操作，打开应用与删除类操作每次确认（DSH Go 手机操控） |
| 39 | [syswonder/dsh-robonix-plugin](https://github.com/syswonder/dsh-robonix-plugin) | 1 | 2026-12-22 | 2026-12-22 | Develop Robonix robots in DeepSeek Harness with remote builds, deployment controls and live GPU simulation. |
| 40 | [yakumioto/dsh-workspace-superagent](https://github.com/yakumioto/dsh-workspace-superagent) | 1 | 2026-12-14 | 2026-12-22 | Binds DSH workspaces to Git repositories and IM bots; turns messages into Issues, Runs, and pull requests for human review. |
| 41 | [Yvonnewll/dsh-wisdom-hall](https://github.com/Yvonnewll/dsh-wisdom-hall) | 1 | 2026-12-12 | 2026-12-22 | 智囊团 v0.5.0 · DeepSeek Harness 人物视角插件。42 位人物，7 个领域，另有女娲。可单人对话或邀请 2–4 位大师共同议事。 |
| 42 | [05Neutral1/dsh-skill-guard](https://github.com/05Neutral1/dsh-skill-guard) | 0 | 2026-12-22 | 2026-12-22 | Read-only static security inspection for skills loaded by DeepSeek Harness (DSH), with a panel and an agent tool. |
| 43 | [1187406416gao-lab/dsh-gemini-proxy](https://github.com/1187406416gao-lab/dsh-gemini-proxy) | 0 | 2026-12-22 | 2026-12-22 | Route DSH Gemini API requests through a local HTTP/HTTPS proxy, with configurable settings, status/verification tools, and clear diagnostics. |
| 44 | [123gentlejay/dsh-retry-guard](https://github.com/123gentlejay/dsh-retry-guard) | 0 | 2026-12-22 | 2026-12-22 | Shorten excessive network retry delays in DeepSeek Harness without overriding server-directed waits. |
| 45 | [1348208567xzy/dsh-session-delete](https://github.com/1348208567xzy/dsh-session-delete) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin: permanently delete sessions and their local logs from the sidebar context menu. |
| 46 | [151656413186516/dsh-pmer-lyrics](https://github.com/151656413186516/dsh-pmer-lyrics) | 0 | 2026-12-22 | 2026-12-22 | A transparent, draggable desktop lyric overlay for user-visible assistant messages across DSH conversations. Windows desktop, MIT. |
| 47 | [1sadjlk/productshot-ai-mcp](https://github.com/1sadjlk/productshot-ai-mcp) | 0 | 2026-12-22 | 2026-12-22 | Remote MCP Server &amp; Agent Skills for ProductShot AI — detail-locked e-commerce product photography, white backgrounds, fashion models, and free platform image resizers. |
| 48 | [1sadjlk/videobgremover-mcp](https://github.com/1sadjlk/videobgremover-mcp) | 0 | 2026-12-22 | 2026-12-22 | Free remote MCP server &amp; Agent Skill for AI video background removal quotes, transparent WebM alpha checks, and AI video privacy blur. |
| 49 | [222Cube/dsh-brain-route](https://github.com/222Cube/dsh-brain-route) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin: Context preprocessing (超级无敌杂交版) — gate, stateful brain-region routing, clarify-and-ask, half-life ranking, hard 900-char snapshot before the real user message. |
| 50 | [2239058652/dsh-codearts-connect](https://github.com/2239058652/dsh-codearts-connect) | 0 | 2026-10-31 | 2026-12-22 | Huawei Cloud CodeArts provider for DeepSeek Harness (DSH): OAuth2 PKCE/DPoP sign-in, multi-account rotation, model discovery, credits and usage. |
| 51 | [316316kkk/dsh-feiyu-readout](https://github.com/316316kkk/dsh-feiyu-readout) | 0 | 2026-12-22 | 2026-12-22 | A DeepSeek Harness plugin that adds a read-aloud switch beside the composer to speak selected conversation messages or typed text through a local FeiyuVoice CosyVoice3 service. |
| 52 | [3209290369/dsh-opensky](https://github.com/3209290369/dsh-opensky) | 0 | 2026-12-19 | 2026-12-22 | Generic Opensky-style desktop automation plugin for DeepSeek Harness (Windows) — streaming live loop, local fast-path commands, UIA/OCR, pixel verification. 通用 Windows DSH 桌面操作插件 |
| 53 | [4zhmv6zvj2-afk/essay-writer](https://github.com/4zhmv6zvj2-afk/essay-writer) | 0 | 2026-11-04 | 2026-12-22 | Local MCP server for academic essays &amp; referencing (Antigravity, Grok Build, DeepSeek Harness &amp; standard stdio MCP): real PDFs, UK/AU Harvard &amp; APA 7th, Word .docx. |
| 54 | [518luck/dsh-multi-repo-git-bar](https://github.com/518luck/dsh-multi-repo-git-bar) | 0 | 2026-12-22 | 2026-12-22 | A compact Git repository section for the current workspace in the DeepSeek Harness Session panel. |
| 55 | [acoaaaum/hiresynapse-dsh-plugin](https://github.com/acoaaaum/hiresynapse-dsh-plugin) | 0 | 2026-12-22 | 2026-12-22 | Local-first AI headhunter workbench plugin for DeepSeek Harness |
| 56 | [ADguyCN990/session-handoff](https://github.com/ADguyCN990/session-handoff) | 0 | 2026-12-22 | 2026-12-22 | Distill long multi-session AI conversations into a conflict-free HANDOFF.md (&lt;= 15 KB) with 4-layer safety locks - for Antigravity &amp; DeepSeek Harness (dsh) |
| 57 | [aivu501/dsh-session-archive](https://github.com/aivu501/dsh-session-archive) | 0 | 2026-11-03 | 2026-12-22 | Session archive management plugin for DeepSeek Harness |
| 58 | [aivu501/dsh-usage-stats](https://github.com/aivu501/dsh-usage-stats) | 0 | 2026-11-05 | 2026-12-22 | Usage statistics plugin for DeepSeek Harness: token totals, activity heatmap, daily trend by model, and model share. |
| 59 | [aiyinduiwoxiao/dsh-annotation](https://github.com/aiyinduiwoxiao/dsh-annotation) | 0 | 2026-12-22 | 2026-12-22 | DSH Web 选中批注插件（omdsh-dev/dsh-annotation 的 fork） |
| 60 | [aiyinduiwoxiao/dsh-turn](https://github.com/aiyinduiwoxiao/dsh-turn) | 0 | 2026-12-22 | 2026-12-22 | DSH Web 深链、右键滚轮切换轮次、轮次目录与目标传送 |
| 61 | [ajiu-dsh/scaffold-plugin](https://github.com/ajiu-dsh/scaffold-plugin) | 0 | 2026-12-22 | 2026-12-22 | DSH plugin: adds a /new-plugin slash command that scaffolds a minimal DSH plugin directory. |
| 62 | [AlephZHAO/dsh-session-delete](https://github.com/AlephZHAO/dsh-session-delete) | 0 | 2026-12-22 | 2026-12-22 | Noncommercial DSH Desktop plugin: confirm and safely delete local sessions from the sidebar. CC BY-NC-SA 4.0. |
| 63 | [alimmughanil/dsh-media-preview](https://github.com/alimmughanil/dsh-media-preview) | 0 | 2026-12-22 | 2026-12-22 | Native audio &amp; video preview plugin for DeepSeek Harness (DSH) sidebar with authenticated HTTP Range streaming (206 Partial Content). |
| 64 | [Amazing-Fitness/DSH-AMAZING-AURORA](https://github.com/Amazing-Fitness/DSH-AMAZING-AURORA) | 0 | 2026-12-22 | 2026-12-22 | AMAZING AURORA - animated orbit theme for DeepSeek Harness with original transparent Miracle Fitness logo, translucent chat, randomized meteors and single-act brand film. |
| 65 | [AndrewGPU/dsh-agy-cli-native](https://github.com/AndrewGPU/dsh-agy-cli-native) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness（DSH）的 Antigravity CLI 原生插件。通过 ACP 直连本地 agy，复用现有登录状态和配置，保留原生 User-Agent，插件不读取或存储登录凭证。 |
| 66 | [AntiRefusalAPI/chat-completions-examples](https://github.com/AntiRefusalAPI/chat-completions-examples) | 0 | 2026-12-18 | 2026-12-22 | Anti-Refusal API examples for DeepSeek V4.1 Flash 1214: $0.075 per million input tokens from the first prompt, $0.37 per million output tokens including reasoning. OpenAI-compatible Chat Completions for OpenCode, Cline, Python, JavaScript and curl. Choose Original or the Abliterated (uncensored) model. Requests may still be refused. |
| 67 | [Austrust/dsh-performance](https://github.com/Austrust/dsh-performance) | 0 | 2026-12-22 | 2026-12-22 | DSH性能优化 · Reduce layout work in DSH Web chat and terminal views and inspect performance locally. |
| 68 | [Austrust/dsh-streaming-voice-input](https://github.com/Austrust/dsh-streaming-voice-input) | 0 | 2026-12-22 | 2026-12-22 | 流式语音输入 · Push-to-talk Mandarin and English dictation for DSH Web with a self-hosted GPU worker over SSH. |
| 69 | [ayst-z/dsh-multimodal-support](https://github.com/ayst-z/dsh-multimodal-support) | 0 | 2026-12-22 | 2026-12-22 | Native video and audio input bridge for OpenCode Go and Kimi Code models in DeepSeek Harness, with view_video/listen_audio tools and per-session OpenCode headers. |
| 70 | [baixiaomi-ai/orbit-memory](https://github.com/baixiaomi-ai/orbit-memory) | 0 | 2026-12-17 | 2026-12-22 | 17岁个人想法求指导 |
| 71 | [bigbigtooth/DSH-Skill-Tracer](https://github.com/bigbigtooth/DSH-Skill-Tracer) | 0 | 2026-12-22 | 2026-12-22 | Skill Tracer |
| 72 | [bigfatdsh/dsh-plugin-seedream](https://github.com/bigfatdsh/dsh-plugin-seedream) | 0 | 2026-12-22 | 2026-12-22 | DSH 插件：火山方舟 Seedream 图像生成（文生图/参考图编辑/透明背景/组图）——预演与费用估算、自动下载、任务记录，4 个工具 + 38 项单测 |
| 73 | [Blues-Z/dsh-finder-look](https://github.com/Blues-Z/dsh-finder-look) | 0 | 2026-12-22 | 2026-12-22 | Finder-style UI enhancement for DeepSeek Harness: macOS Finder colors and transparency, Finder-blue sidebar icons, colored echo rows, and a sidebar expand/collapse button. |
| 74 | [Bogdan2027/dsh-ukrainian-voice](https://github.com/Bogdan2027/dsh-ukrainian-voice) | 0 | 2026-12-22 | 2026-12-22 | Local Ukrainian voice input with Whisper and Ukrainian interface localization for DeepSeek Harness (DSH). |
| 75 | [BORINGplus1/burn-token-for-festival-dsh](https://github.com/BORINGplus1/burn-token-for-festival-dsh) | 0 | 2026-12-22 | 2026-12-22 | 在传统节日烧 token 的 DSH 插件：默认假烧，可开启真烧。 |
| 76 | [Brickkkkkk/DeepChat](https://github.com/Brickkkkkk/DeepChat) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness (DSH) plugin for lightweight, one-to-one P2P text chat across Codex and WorkBuddy. 轻量跨端私聊插件。 |
| 77 | [Bright-1n/dsh-qwen-voucher](https://github.com/Bright-1n/dsh-qwen-voucher) | 0 | 2026-12-22 | 2026-12-22 | DSH plugin showing Qwen voucher balance below the composer |
| 78 | [BruceVrex/dsh-yishiting](https://github.com/BruceVrex/dsh-yishiting) | 0 | 2026-12-22 | 2026-12-22 | 通用多 AI 会议与研究讨论插件：议题、邀请、多轮贡献、主持纪要与任务闭环。 |
| 79 | [buorobuoromy/dsh-local-model-launcher](https://github.com/buorobuoromy/dsh-local-model-launcher) | 0 | 2026-12-22 | 2026-12-22 | Lightweight DSH plugin: slash commands and a tool to start, inspect, and stop a local model through existing launcher scripts. |
| 80 | [buyuanlee/dsh-moodpaper](https://github.com/buyuanlee/dsh-moodpaper) | 0 | 2026-12-22 | 2026-12-22 | Quiet Unsplash wallpapers for DeepSeek Harness, with a daily pick and photo-derived colours. |
| 81 | [byteat/workbuddy-global-checkin](https://github.com/byteat/workbuddy-global-checkin) | 0 | 2026-12-22 | 2026-12-22 | WorkBuddy Ai签到：DeepSeek Harness 插件，只读 dsh-connect-workbuddy 国际版凭据库，为 WorkBuddy 国际版账号每日自动签到领积分，展示真实可用积分，不切换账号、不改登录态。 |
| 82 | [C1ouDreamW/dsh-mcp-fleet](https://github.com/C1ouDreamW/dsh-mcp-fleet) | 0 | 2026-12-14 | 2026-12-22 | MCP server console for DeepSeek Harness 0.3.x: list, add, edit, toggle, restart, probe, and remove MCP servers from Settings, through ctx.mcpManager / ctx.configEditor / ctx.pluginManager |
| 83 | [caotanglq/dsh-muhan-studio](https://github.com/caotanglq/dsh-muhan-studio) | 0 | 2026-12-22 | 2026-12-22 | 沐涵成稿台：公众号成稿工作台二创版——热点榜、公众号对标、本地图床、排版直推草稿箱，支持 DeepSeek Harness (dsh) 插件 |
| 84 | [caprimoon/dsh-nextline](https://github.com/caprimoon/dsh-nextline) | 0 | 2026-12-22 | 2026-12-22 | Nextline: turn-end next-line suggestions for the DeepSeek Harness composer. Fork of dsh-saynext without the statistics panel or any upload; candidate count and model are configured on the bundle page. |
| 85 | [catsenior507/mcm-workbench](https://github.com/catsenior507/mcm-workbench) | 0 | 2026-12-22 | 2026-12-22 | Unofficial MCM/ICM workbench for DeepSeek Harness: OpenAlex/Crossref/arXiv literature, 19 method cards, 8 runnable Python templates, a 2027 LaTeX starter, AI-use logging, and submission checks. |
| 86 | [ccncana/dsh-effort-gpt-skin](https://github.com/ccncana/dsh-effort-gpt-skin) | 0 | 2026-12-22 | 2026-12-22 | Compatible with Claude Code-style DSH skins: GPT-style flashy reasoning-effort slider skin with GPT, Aurora and Nebula looks. |
| 87 | [chaixijin/dsh-sessios-delete](https://github.com/chaixijin/dsh-sessios-delete) | 0 | 2026-12-21 | 2026-12-22 | DeepSeek Harness 会话清理中心：回收站、无主 rewind 账本与显式勾选的会话文件清理，支持计划复核、清理记录和打开所在文件夹。 |
| 88 | [changjiang91/dsh-appearance-hub-cj](https://github.com/changjiang91/dsh-appearance-hub-cj) | 0 | 2026-12-22 | 2026-12-22 | 外观中心：把外观类大肥鱼插件（主题、侧边栏、桌宠、余额挂件、启动动画、生成式 UI、角色、聊天壁纸）收进一个面板，带总览、主题明暗切换和一键重启 DS |
| 89 | [changjiang91/dsh-publisher-cj](https://github.com/changjiang91/dsh-publisher-cj) | 0 | 2026-12-22 | 2026-12-22 | 半自动视频投稿：把 B站 / 抖音的投稿页打开、上传文件、填好标题标签话题和封面，停在发布按钮前，由用户自己点发布 |
| 90 | [changjiang91/dsh-whale-cj](https://github.com/changjiang91/dsh-whale-cj) | 0 | 2026-12-22 | 2026-12-22 | DSH 刷视频插件（B站+抖音双平台）：一条鱼同时刷两个平台，支持刷推荐流、看视频、半自动/全自动评论 |
| 91 | [chen256843-arch/dsh-crossover](https://github.com/chen256843-arch/dsh-crossover) | 0 | 2026-12-22 | 2026-12-22 | Small buttons for DeepSeek Harness: undo file changes, auto-compact at your own limit, a ping when it's done |
| 92 | [chendb888/dsh-project-steward](https://github.com/chendb888/dsh-project-steward) | 0 | 2026-11-24 | 2026-12-22 | Project Steward · 项目管家 — Manage releases, listings and operations for all your software projects like a department store (shelf, version &amp; rollback, release workflow, analytics). |
| 93 | [chenmohan123/dsh-plugin-model-api-test](https://github.com/chenmohan123/dsh-plugin-model-api-test) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 模型 API 测试插件 · Test model APIs, compare latency and token usage, and inspect streaming responses. |
| 94 | [chunbo824-tech/dsh-codex-quota-handoff](https://github.com/chunbo824-tech/dsh-codex-quota-handoff) | 0 | 2026-12-22 | 2026-12-22 | A passive DSH Host plugin: Codex quota exhaustion becomes a reminder to save project progress and prepare a manual continuation prompt for a fresh Codex window. |
| 95 | [cjy-Toothless/archived-session-cleaner](https://github.com/cjy-Toothless/archived-session-cleaner) | 0 | 2026-12-22 | 2026-12-22 | A community plugin for DeepSeek Harness 0.3.0-rc.4 that permanently deletes individual archived sessions after explicit confirmation, with JSONL cleanup and crash recovery. |
| 96 | [CMD128/dsh-super-assistant](https://github.com/CMD128/dsh-super-assistant) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 私人助理插件 · 跨会话交办、任务看板、结果回传与 Markdown 记忆 \| A personal assistant for DeepSeek Harness |
| 97 | [cnkids/dsh-deepseek-bg](https://github.com/cnkids/dsh-deepseek-bg) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 官网风格皮肤：极光/粒子鲸鱼背景 + 玻璃拟态，深色与浅色双主题 |
| 98 | [COCO2007-DEV/dsh-interviewer](https://github.com/COCO2007-DEV/dsh-interviewer) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness AI 模拟面试官插件：2.5D 数字人、语音与转写、职业化情绪、阅读器式对话界面。 |
| 99 | [ConnerJeff/darwin-life-tree](https://github.com/ConnerJeff/darwin-life-tree) | 0 | 2026-12-22 | 2026-12-22 | 达尔文生命树 · DeepSeek Harness Agent 插件包（脱敏开源独立版，不含历史数据） |
| 100 | [csc021/dsh-code-workbench](https://github.com/csc021/dsh-code-workbench) | 0 | 2026-12-22 | 2026-12-22 | DSH Code Workbench（代码工作台） 是一款面向 DeepSeek Harness（DSH）的社区开发插件，旨在打造集代码阅读、编辑、搜索、调试与 AI 协作为一体的轻量级开发环境。它将项目文件管理、代码编辑器和 DSH AI 对话整合在同一个工作区，支持多语言代码解析、符号导航、定义跳转、引用查找、代码补全、差异对比及 Git 版本管理。开发者可以直接将代码片段或文件上下文发送给 AI Agent，获取修改建议，并通过差异审阅自主决定是否应用修改。同时提供集成终端和项目搜索等功能，让开发者无需频繁切换工具，即可完成从代码理解到修改、审阅和提交的完整开发流程 |
| 101 | [d3vmeh/dsh-local-doctor](https://github.com/d3vmeh/dsh-local-doctor) | 0 | 2026-12-22 | 2026-12-22 | Reads your DeepSeek Harness session logs and shows where time went on local models, and which setting to change |
| 102 | [dailylights/dsh-webai-gateway](https://github.com/dailylights/dsh-webai-gateway) | 0 | 2026-12-22 | 2026-12-22 | DSH 插件：六渠道网页版统一反代（DeepSeek/豆包/千问/Kimi/腾讯元宝/讯飞星火）→ OpenAI / Anthropic / Responses 兼容网关，带跨渠道路由、账号池调度与 v4 防封引擎 |
| 103 | [Dangerous828/dsh-kt-rewind](https://github.com/Dangerous828/dsh-kt-rewind) | 0 | 2026-12-22 | 2026-12-22 | KT Rewind — in-place conversation rewind, handoff and old-conversation tidy plugin for DeepSeek Harness |
| 104 | [devineffortart/dsh-context-metabolize](https://github.com/devineffortart/dsh-context-metabolize) | 0 | 2026-12-22 | 2026-12-22 | Zero fixed prompt overhead context metabolism for DSH: zero LLM, reversible subtraction only, worst case adds 0 tokens. |
| 105 | [DJh223/dsh-github-hot](https://github.com/DJh223/dsh-github-hot) | 0 | 2026-12-22 | 2026-12-22 | Right-sidebar GitHub hot panel for DeepSeek Harness: daily / weekly / monthly star gains and the all-time top list, with an AI-written Chinese intro on every card. |
| 106 | [DogeMassaji/dsh-jing-tui](https://github.com/DogeMassaji/dsh-jing-tui) | 0 | 2026-11-27 | 2026-12-22 | Terminal UI for DeepSeek Harness, packaged as a DSH Cordis bundle plugin. |
| 107 | [DrWang-03/memekit-root-dsh](https://github.com/DrWang-03/memekit-root-dsh) | 0 | 2026-12-22 | 2026-12-22 | MemeKit For Agent (Android Root toolkit) as a self-contained DeepSeek Harness plugin: memekit-root skill + memekit_run tool, bundled runtime. |
| 108 | [dustonight/dsh-beyond7s-memory-plugin](https://github.com/dustonight/dsh-beyond7s-memory-plugin) | 0 | 2026-12-21 | 2026-12-22 | 七秒之外：给 DeepSeek Harness 的本地长期记忆插件（公开测试版）。记忆卡、按需检索、画像、自我区；数据只存本机。 |
| 109 | [duzuochaba/dsh-craft](https://github.com/duzuochaba/dsh-craft) | 0 | 2026-12-22 | 2026-12-22 | 鲸匠：插件联合研发工作台。立项把源插件复制成项目内的研发副本，源插件只做发布容器；「开始迭代」登记工作区并预填项目情况；模拟在 ws- 命名空间里加载研发版的 Host 与 Client 半；发布前核对 docs/CHANGELOG.md，写回源插件后按改动面提示重启或刷新。 |
| 110 | [duzuochaba/dsh-knowledge](https://github.com/duzuochaba/dsh-knowledge) | 0 | 2026-12-22 | 2026-12-22 | Knowledge base for DeepSeek Harness: a learning UI over plain Markdown, save / recall tools, evidence-backed entries, review candidates, learning, ingestion and generation briefs. |
| 111 | [duzuochaba/dsh-memory](https://github.com/duzuochaba/dsh-memory) | 0 | 2026-12-22 | 2026-12-22 | 跨项目长期记忆：注入用户画像与记忆索引，提供记忆的保存、检索、阅读、作废、路径与状态工具；右侧栏一个「记忆」标签（当前焦点 / 记忆列表 / 整理），主界面一张三维关系图。只管理个人（主体）记忆。 |
| 112 | [duzuochaba/dsh-plugin-tools](https://github.com/duzuochaba/dsh-plugin-tools) | 0 | 2026-12-22 | 2026-12-22 | LAN plugin and skill distribution for DeepSeek Harness: publish snapshots, approve peers, install or update plugins, and download skill domains with verification. |
| 113 | [duzuochaba/dsh-resource](https://github.com/duzuochaba/dsh-resource) | 0 | 2026-12-22 | 2026-12-22 | Resources · people and organizations as one network: six tables (people, organizations, departments, relations, interactions, settings) stored as JSONL files under ~/.dsh/resource. Desktop panel with organization cards, people cards and a relation graph; quick lookup in the right sidebar; four model tools. |
| 114 | [dzhuo801-spec/starlight-gemini-pet](https://github.com/dzhuo801-spec/starlight-gemini-pet) | 0 | 2026-12-22 | 2026-12-22 | 星芒异瞳狐耳 Gemini 娘 AI 电子宠物（Antigravity &amp; DeepSeek Harness 双平台插件 · 多环境变量 API 聊天与全模型拉取 · 额度/Token 费用观测台） |
| 115 | [EliasValenx/memsearch-dsh-config](https://github.com/EliasValenx/memsearch-dsh-config) | 0 | 2026-12-22 | 2026-12-22 | Gear-shaped settings entry in the MemSearch plugin's open page for choosing the model of each memory task and writing ~/.memsearch/config.toml with a backup first.   在 MemSearch 插件展开页上提供齿轮形设置入口，为四个记忆任务挑选模型，并在备份后写回 ~/.memsearch/config.toml。 |
| 116 | [Ellisata/dsh-database-studio](https://github.com/Ellisata/dsh-database-studio) | 0 | 2026-12-22 | 2026-12-22 | Database workspace for DeepSeek Harness: connect TDengine / InfluxDB 3, AI read-only SQL tools, reports and drag-and-drop dashboards. |
| 117 | [Ellisata/dsh-mcp-approval](https://github.com/Ellisata/dsh-mcp-approval) | 0 | 2026-12-22 | 2026-12-22 | MCP tool approval gate for DeepSeek Harness — asks before every MCP tool call (all mcp__* tools gated by default) and ships a visual per-tool config page. |
| 118 | [EvenLRs/dsh-chat-sidebar](https://github.com/EvenLRs/dsh-chat-sidebar) | 0 | 2026-12-22 | 2026-12-22 | Chat Sidebar plugin for DeepSeek Harness: a chat-mode section above the native workspace sidebar |
| 119 | [f1024557668/dsh-dev-board-lite](https://github.com/f1024557668/dsh-dev-board-lite) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 开发与测试工作台插件：管理开发需求、执行流和测试闭环。 |
| 120 | [Falioro/dsh-deepseek-chan](https://github.com/Falioro/dsh-deepseek-chan) | 0 | 2026-11-14 | 2026-12-22 | DSH plugin: a chibi whale-maid under the composer whose mood follows the session turn |
| 121 | [FreeSuperSun/dsh-sidebar-pin-memory](https://github.com/FreeSuperSun/dsh-sidebar-pin-memory) | 0 | 2026-12-22 | 2026-12-22 | Persist DeepSeek Harness sidebar launcher pin preferences |
| 122 | [fuzzydevil/dsh-language-guard](https://github.com/fuzzydevil/dsh-language-guard) | 0 | 2026-12-22 | 2026-12-22 | DSH plugin that guards replies against accidental Chinese, Japanese, and Korean character insertions. |
| 123 | [FzqxDedafeiyu/dsh-workspace-sync](https://github.com/FzqxDedafeiyu/dsh-workspace-sync) | 0 | 2026-12-22 | 2026-12-22 | Host plugin for DeepSeek Harness: syncs workspace memberships written by other DSH processes and announces new sessions without a reload. |
| 124 | [gainflow-ai/gainflow-plugin](https://github.com/gainflow-ai/gainflow-plugin) | 0 | 2026-12-11 | 2026-12-22 | Gainflow extension for Gemini CLI and plugin for Grok Build: live web pages as Markdown, search, crawls, brand kits, KYB and page monitors over MCP. |
| 125 | [gjcmj/dsh-jenkins-release](https://github.com/gjcmj/dsh-jenkins-release) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin for triggering, monitoring, and releasing Jenkins jobs. |
| 126 | [godky/dsh-plugin-workspace-recency](https://github.com/godky/dsh-plugin-workspace-recency) | 0 | 2026-12-21 | 2026-12-22 | DSH plugin: move the workspace of the most recently active session to the front of the workspace list |
| 127 | [Gongkddz/openrouter-price-monitor](https://github.com/Gongkddz/openrouter-price-monitor) | 0 | 2026-12-20 | 2026-12-22 | OR Console — OpenRouter preset inspection, true-cost comparison and guarded updates in a local Windows desktop app |
| 128 | [Grisxxx/dsh-plugin-virtual-life](https://github.com/Grisxxx/dsh-plugin-virtual-life) | 0 | 2026-12-22 | 2026-12-22 | 虚拟生活：首次启动自动生成随机日常生活事件并投递会话，按事件时长循环触发；可在设置中指定会话归属工作区、会话方式与睡眠时段。 |
| 129 | [Guyatop/GYT-Video-Assets](https://github.com/Guyatop/GYT-Video-Assets) | 0 | 2026-12-22 | 2026-12-22 | GYT (光影探) — DeepSeek Harness plugin: turn a video link into an editable prompt, a front/side/back turnaround and an asset breakdown sheet. |
| 130 | [hackerxun/dsh-five-star-red-skin](https://github.com/hackerxun/dsh-five-star-red-skin) | 0 | 2026-12-22 | 2026-12-22 | 五星红旗 / 中国红 DSH Web 皮肤（源可见商业许可，¥9.9 买断需激活） |
| 131 | [HandsomeLink/dsh-quit-restart](https://github.com/HandsomeLink/dsh-quit-restart) | 0 | 2026-12-22 | 2026-12-22 | Quit and relaunch DeepSeek Harness from a sidebar button. |
| 132 | [hangliangliang123/dsh-workday-countdown](https://github.com/hangliangliang123/dsh-workday-countdown) | 0 | 2026-12-22 | 2026-12-22 | Workday HUD for DeepSeek Harness: customizable work-hour countdown, progress, holiday countdowns, editable lunar almanac, weather forecasts and a draggable always-on-top desktop companion. |
| 133 | [HarperGo/dsh-paper-trail](https://github.com/HarperGo/dsh-paper-trail) | 0 | 2026-12-22 | 2026-12-22 | A local-first literature discovery, reading-note and research-map workbench for DeepSeek Harness. |
| 134 | [hataewi/dsh-classic-tls](https://github.com/hataewi/dsh-classic-tls) | 0 | 2026-12-22 | 2026-12-22 | Classical TLS key-exchange workaround for DeepSeek Harness on networks that reset post-quantum hybrid handshakes. |
| 135 | [hccccc01333/dsh-decision](https://github.com/hccccc01333/dsh-decision) | 0 | 2026-12-22 | 2026-12-22 | DSH plugin: surface hidden AI decision defaults as editable cards and reminders |
| 136 | [heilvstudio/dsh-memory-panel](https://github.com/heilvstudio/dsh-memory-panel) | 0 | 2026-11-09 | 2026-12-22 | DSH 左侧栏记忆插件：markdown 记忆库、自动分类、宇宙星图与全文检索。 |
| 137 | [heilvstudio/dsh-pet-lan](https://github.com/heilvstudio/dsh-pet-lan) | 0 | 2026-11-09 | 2026-12-22 | DSH 启动器插件：拉起桌面宠物 Electron 小窗。 |
| 138 | [heilvstudio/dsh-voice-inject](https://github.com/heilvstudio/dsh-voice-inject) | 0 | 2026-11-09 | 2026-12-22 | 把外部语音识别结果注入 DSH 会话的本地插件（127.0.0.1:8790），不抢焦点。 |
| 139 | [HoppoChan0721/dsh-chibi-studio](https://github.com/HoppoChan0721/dsh-chibi-studio) | 0 | 2026-12-20 | 2026-12-22 | Feiyu Studio - an illustrated multi-agent studio plugin for DeepSeek Harness: eight animated model characters, live work status, a crew chat ledger, and per-model personas. |
| 140 | [iamjager416/dsh-kuro-wiki-sync](https://github.com/iamjager416/dsh-kuro-wiki-sync) | 0 | 2026-12-22 | 2026-12-22 | DSH 插件：同步库街区《鸣潮》WIKI「影像收录」的图片原图到本地图库，结果可推送 QQ |
| 141 | [ienugr/dsh-salah](https://github.com/ienugr/dsh-salah) | 0 | 2026-11-09 | 2026-12-22 | Prayer times, a next-prayer countdown, and a floating widget for DeepSeek Harness. |
| 142 | [iKurum/dsh-anian-theme](https://github.com/iKurum/dsh-anian-theme) | 0 | 2026-12-22 | 2026-12-22 | 阿念主题：给 dsh web 换一身阿念的皮——宣纸暖色/墨色夜色两套配色、执灯壁纸与《案头尘》背景音乐，外加一枚执灯挂件。 |
| 143 | [imoowi/dsh-overtime-calculator](https://github.com/imoowi/dsh-overtime-calculator) | 0 | 2026-12-22 | 2026-12-22 | Overtime pay calculator for DeepSeek Harness: sidebar page, agent tool, and WeChat mini-program QR code. |
| 144 | [Inuyashaosuwali/localmodel-restart](https://github.com/Inuyashaosuwali/localmodel-restart) | 0 | 2026-12-22 | 2026-12-22 | Restart/stop local LLM services (llama.cpp, Strata, vLLM, custom servers) for DeepSeek Harness with a take-effect-first protocol: new service up before old one dies. |
| 145 | [itanka9/dsh-solarized-theme](https://github.com/itanka9/dsh-solarized-theme) | 0 | 2026-12-22 | 2026-12-22 | Solarized Light by day, Solarized Dark by night — a ready-to-install DeepSeek Harness theme. |
| 146 | [Jacker-Soh/dsh-connect-sensetime](https://github.com/Jacker-Soh/dsh-connect-sensetime) | 0 | 2026-11-08 | 2026-12-22 | DSH bundle plugin that bridges the locally signed-in SenseTime Raccoon desktop client into DeepSeek Harness: sidebar credits/model panel plus an OpenAI-compatible endpoint. |
| 147 | [JammingLee/dsh-obsidian-memory](https://github.com/JammingLee/dsh-obsidian-memory) | 0 | 2026-12-22 | 2026-12-22 | File-native long-term memory for DeepSeek Harness with Obsidian and qmd |
| 148 | [jiayiwang00/dsh-balance-meter](https://github.com/jiayiwang00/dsh-balance-meter) | 0 | 2026-12-22 | 2026-12-22 | A lightweight DeepSeek Harness plugin for balance, per-turn cost, and usage history. |
| 149 | [jipika/dsh-harness-evo](https://github.com/jipika/dsh-harness-evo) | 0 | 2026-12-22 | 2026-12-22 | Friction-gated, cache-safe Harness² self-improvement plugin for DeepSeek Harness |
| 150 | [jipika/dsh-timeline-float](https://github.com/jipika/dsh-timeline-float) | 0 | 2026-12-18 | 2026-12-22 | Float the active Timeline task tree as a collapsible progress card in the top-right corner (desktop) |
| 151 | [justsosoG/dsh-history-search](https://github.com/justsosoG/dsh-history-search) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 历史对话搜索插件：按关键词搜索历史消息，支持快捷键全局搜索、命中位置跳转与高亮、搜索历史，以及可配置高亮色和索引目录；桌面端与 Web 端均可用。 |
| 152 | [justsosoG/dsh-smart-notifier](https://github.com/justsosoG/dsh-smart-notifier) | 0 | 2026-12-22 | 2026-12-22 | Cross-platform desktop notifications for DeepSeek Harness (Windows + macOS), with automatic permission checks and guided authorization. |
| 153 | [jusway/dsh-power-idle](https://github.com/jusway/dsh-power-idle) | 0 | 2026-12-22 | 2026-12-22 | Hibernates this machine once DeepSeek Harness has nothing running - one-shot arm from the sidebar More menu (Windows). |
| 154 | [JWL66610/dsh-prompt-forge](https://github.com/JWL66610/dsh-prompt-forge) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 提示词增强插件：在输入框旁一键把草稿改写为结构化提示词，支持 /enhance 命令、风格预设与一键恢复原文。 |
| 155 | [JY129279/dsh-generic-workflow](https://github.com/JY129279/dsh-generic-workflow) | 0 | 2026-12-22 | 2026-12-22 | Generic Workflow for DeepSeek Harness: run repeatable agent workflows with deterministic steps executed locally and only one bounded agent step sent to the model. |
| 156 | [KAM822/dsh-download-progress](https://github.com/KAM822/dsh-download-progress) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 插件：安静的下载进度指示器，输入框进度环 + 暂停/继续控制 |
| 157 | [KAM822/dsh-plain-thought](https://github.com/KAM822/dsh-plain-thought) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 插件：实时把流式思考翻译成大白话中文，浮动面板卡片流 + 可搜索历史记录 |
| 158 | [kanbisennin/dsh-download-manager](https://github.com/kanbisennin/dsh-download-manager) | 0 | 2026-12-22 | 2026-12-22 | Background HTTP(S) download manager for DeepSeek Harness with live progress, speed, pause/resume, and automatic observation of existing background downloads. |
| 159 | [KanzakiD/DSH-Astrbot-MemoryBridge](https://github.com/KanzakiD/DSH-Astrbot-MemoryBridge) | 0 | 2026-12-21 | 2026-12-22 | 记忆宫殿桥接器 - DeepSeek Harness 插件：监听 AstrBot（本机/云端）消息流并写入 dsh-engram 记忆宫殿。自带侧栏面板与版本更新检测。 |
| 160 | [kelvinxuande/dsh-apps](https://github.com/kelvinxuande/dsh-apps) | 0 | 2026-12-22 | 2026-12-22 | Not everything should be AI, every time. Apps Agent builds apps for DeepSeek Harness once, and host code, not the agent, decides what installs. |
| 161 | [kelvinxuande/dsh-apps-library](https://github.com/kelvinxuande/dsh-apps-library) | 0 | 2026-12-22 | 2026-12-22 | Your library of apps and connectors Apps Agent built for DeepSeek Harness: each trialled before install, reused instead of rebuilt. |
| 162 | [kikyouovo/dsh-duizhangmoshi](https://github.com/kikyouovo/dsh-duizhangmoshi) | 0 | 2026-12-22 | 2026-12-22 | 队长模式（DSH 插件）：会话收编、带租约派活、带回来回的传话 |
| 163 | [ksmord/dsh-shadcn-ui](https://github.com/ksmord/dsh-shadcn-ui) | 0 | 2026-12-22 | 2026-12-22 | shadcn/ui for DSH Go — 62 components, design tokens, 2 themes and an offline canvas (DSH Go native plugin) |
| 164 | [KylinMountain/tradingagents-dsh](https://github.com/KylinMountain/tradingagents-dsh) | 0 | 2026-12-17 | 2026-12-22 | A 股多智能体投研插件（TradingAgents for DeepSeek Harness）：分析师团队研究一只股票，给出引用证据的报告，不给买卖方向 |
| 165 | [L3Earn/novel-studio-panel](https://github.com/L3Earn/novel-studio-panel) | 0 | 2026-12-22 | 2026-12-22 | Novel Studio: a local-first, AI-assisted long-form writing workbench for DeepSeek Harness (DSH plugin) |
| 166 | [lattemint/dsh-plan-ledger](https://github.com/lattemint/dsh-plan-ledger) | 0 | 2026-12-22 | 2026-12-22 | A dsh plugin that help you track your agent's plan |
| 167 | [lcy-xx/dsh-dafeiyu](https://github.com/lcy-xx/dsh-dafeiyu) | 0 | 2026-12-22 | 2026-12-22 | 给 DSH 上的 AI 角色装一层「此刻」：她开口前先知道现在几点、在干什么、什么心情、跟你熟到哪一步。只给处境，不给人设，换哪条鱼都能用。 |
| 168 | [Leibgo/dsh-dreaming-memory](https://github.com/Leibgo/dsh-dreaming-memory) | 0 | 2026-12-11 | 2026-12-22 | 本地离线记忆整理插件：空闲时增量回看 DSH 聊天记录，脱敏抽取重要信息，写入可读可审可回滚的 memory.md |
| 169 | [Li-Binzhuang/dsh-whale-widget-custom](https://github.com/Li-Binzhuang/dsh-whale-widget-custom) | 0 | 2026-12-22 | 2026-12-22 | DSH 小鲸鱼记账挂件个人定制版：主余额来源切换、自定义余额/账单接口（脱敏公开版） |
| 170 | [liangchen82/secretvault](https://github.com/liangchen82/secretvault) | 0 | 2026-12-20 | 2026-12-22 | SecretVault - AI workflows with local-only secrets. Official download &amp; docs (launching). |
| 171 | [lingdawork/dsh-plugin-hublink](https://github.com/lingdawork/dsh-plugin-hublink) | 0 | 2026-12-21 | 2026-12-22 | LingPort collector for DeepSeek Harness: outbox, batched idempotent ingest, allowlist redaction, 0600 credentials |
| 172 | [lingdawork/dsh-plugin-ledger](https://github.com/lingdawork/dsh-plugin-ledger) | 0 | 2026-12-21 | 2026-12-22 | DSH plugin: session cost ledger — per-session tokens, cost, cache-hit rate and budget guard in the right sidebar, plus a ledger_query tool for the agent itself. |
| 173 | [lingdawork/dsh-plugin-quota](https://github.com/lingdawork/dsh-plugin-quota) | 0 | 2026-12-21 | 2026-12-22 | 航油 · 周期预算与熔断：按日/周/月给 Agent 花费设额度，到线通知或降级模型。DSH 插件。 |
| 174 | [lingdawork/dsh-plugin-replay](https://github.com/lingdawork/dsh-plugin-replay) | 0 | 2026-12-21 | 2026-12-22 | 黑匣子 · DSH 会话回放插件：时间轴 / 热点归因 / 会话对比，只记结构不记内容 |
| 175 | [lingdawork/dsh-plugin-skyport](https://github.com/lingdawork/dsh-plugin-skyport) | 0 | 2026-12-21 | 2026-12-22 | 空港 · 总览：一屏看清今天花了多少、预算剩多少、改坏了能不能退回。DSH 插件驾驶舱。 |
| 176 | [lingdawork/dsh-plugin-skyport-kit](https://github.com/lingdawork/dsh-plugin-skyport-kit) | 0 | 2026-12-21 | 2026-12-22 | DSH Skyport kit: scaffolding for LingPort-connected DSH plugins |
| 177 | [lingdawork/dsh-plugin-tower](https://github.com/lingdawork/dsh-plugin-tower) | 0 | 2026-12-21 | 2026-12-22 | DSH plugin: task tower — visualize work items, dependencies and delivery flow inside DeepSeek Harness. |
| 178 | [lingdawork/dsh-plugin-vault](https://github.com/lingdawork/dsh-plugin-vault) | 0 | 2026-12-21 | 2026-12-22 | 机库 · DSH 配置备份与回滚：装插件/改 profile 前拍快照，改坏了用一条命令退回。凭据永不复制。 |
| 179 | [lishibin/dsh-session-router](https://github.com/lishibin/dsh-session-router) | 0 | 2026-12-22 | 2026-12-22 | One conversation for all your DeepSeek Harness projects. Route tasks, resume sessions and review approvals in DSH Web. 一个总会话，管理所有项目。 |
| 180 | [Liu-rag2/dsh-whale-widget-decoration](https://github.com/Liu-rag2/dsh-whale-widget-decoration) | 0 | 2026-12-22 | 2026-12-22 | Animated whale decoration for DSH (earlier prototype; the balance widget is at Liu-rag2/dsh-whale-widget). |
| 181 | [liyake3-cell/dsh-narrative-paper-reading](https://github.com/liyake3-cell/dsh-narrative-paper-reading) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin: the narrative-paper-reading skill, a structured Chinese deep-read of one paper with its own figures embedded in the text. |
| 182 | [LMKcn/dsh-opencode-go-credit](https://github.com/LMKcn/dsh-opencode-go-credit) | 0 | 2026-12-22 | 2026-12-22 | Forecast usable tokens and convert OpenCode Go / Go Plus quota value between USD and CNY in DeepSeek Harness. |
| 183 | [Lnanmu7/dsh-dafeiyu-memory-vault](https://github.com/Lnanmu7/dsh-dafeiyu-memory-vault) | 0 | 2026-12-22 | 2026-12-22 | 大肥鱼记忆库：给 DeepSeek Harness / DSH Go 的本地优先长期记忆插件，可检索历史对话、读取核心记忆、追加新记忆；附带零依赖导入 CLI、测试与隐私边界。 |
| 184 | [luxiaosen1995/dsh-zhiku](https://github.com/luxiaosen1995/dsh-zhiku) | 0 | 2026-12-22 | 2026-12-22 | 知库：在 DeepSeek Harness 里把 B 站收藏夹的视频变成可回查原片秒数的本地证据笔记，并管理你的收藏夹。 |
| 185 | [lvrgb777/dsh-backup-sync](https://github.com/lvrgb777/dsh-backup-sync) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 插件：每次启动自动增量备份工作记录与 skill 到可自定义目录，附恢复脚本。MIT 开源。 |
| 186 | [Lyagren/dsh-lessons](https://github.com/Lyagren/dsh-lessons) | 0 | 2026-12-22 | 2026-12-22 | Captures tool failures, recalls approved lessons, and opens a dedicated Lessons page for review, incidents, and cleanup. |
| 187 | [lyonleeeee/dsh-antigravity-soul](https://github.com/lyonleeeee/dsh-antigravity-soul) | 0 | 2026-12-22 | 2026-12-22 | Google Antigravity 风格 DSH 主题（保留 DeepSeek 鲸鱼品牌）：鲸鱼首页水印 + 问候语、输入框上方节日雪点带、四边铺满表面 |
| 188 | [MarcoHoo/dsh-screenkit](https://github.com/MarcoHoo/dsh-screenkit) | 0 | 2026-12-16 | 2026-12-22 | An all-in-one DeepSeek Harness plugin for Windows. Translate selected text, capture and annotate screenshots, pin images to your desktop, and record your screen as MP4 or GIF. Supports 66 languages and regional variants. |
| 189 | [Marker689/dsh-web-search-searxng](https://github.com/Marker689/dsh-web-search-searxng) | 0 | 2026-12-22 | 2026-12-22 | SearXNG-backed web_search provider for DeepSeek Harness (DSH) with Authorization header support |
| 190 | [maxid/dsh-kanban-master](https://github.com/maxid/dsh-kanban-master) | 0 | 2026-12-20 | 2026-12-22 | DeepSeek Harness 的统一任务中心：把会话洞察、任务编排、agent 执行与人工验收放进同一块看板 |
| 191 | [meliodascz89/dsh-playtest](https://github.com/meliodascz89/dsh-playtest) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin: fast, timed macOS keyboard and mouse macros for game playtests. |
| 192 | [MengXingXiaoMing/dsh-whale-pet](https://github.com/MengXingXiaoMing/dsh-whale-pet) | 0 | 2026-12-20 | 2026-12-22 | 鲸鲸 · DSH 3D whale-maid desktop companion with Hub, mini-games, diary, room, mobile PWA, voice wake-word &amp; task voice; optional local LlamaFactory integration for LLM training / fine-tuning / evaluation / export (可接本机 LlamaFactory 训练/微调/评测/导出大模型) |
| 193 | [menhaiez/sun-plan](https://github.com/menhaiez/sun-plan) | 0 | 2026-12-22 | 2026-12-22 | Сунь Плань — минималистичный чек-лист Timeline для DeepSeek Harness: правь пункты и докидывай новые прямо в текущий ход. |
| 194 | [MerlinFenrir/dsh-token-usage-view](https://github.com/MerlinFenrir/dsh-token-usage-view) | 0 | 2026-12-13 | 2026-12-22 | DeepSeek Harness Token 用量与计费统计插件，支持会话分析、模型统计、活动日历及费用明细。 |
| 195 | [MetatechID/dsh-nodehelix](https://github.com/MetatechID/dsh-nodehelix) | 0 | 2026-12-22 | 2026-12-22 | Use DeepSeek, GLM and Seed chat models in DeepSeek Harness (dsh) with one NodeHelix API key |
| 196 | [mindydora8023-prog/dsh-plugin-filekit](https://github.com/mindydora8023-prog/dsh-plugin-filekit) | 0 | 2026-12-02 | 2026-12-22 | DSH 插件：CSV/TSV、DOCX、XLSX、PPTX、PDF 文本读取，文档大纲与全文检索。 |
| 197 | [miorin-chan/dsh-archived-session-viewer](https://github.com/miorin-chan/dsh-archived-session-viewer) | 0 | 2026-12-22 | 2026-12-22 | Read archived chats from the sidebar, search or a chat menu without restoring them. |
| 198 | [miorin-chan/dsh-atlas-universe](https://github.com/miorin-chan/dsh-atlas-universe) | 0 | 2026-12-22 | 2026-12-22 | Find and manage DSH plugins, discover Atlas features and review compatible versions. |
| 199 | [miorin-chan/dsh-behavior-tree](https://github.com/miorin-chan/dsh-behavior-tree) | 0 | 2026-12-22 | 2026-12-22 | Runs zero-token local behavior-tree reflexes, turn-end guardrails, and dry-run checks before waking the model. |
| 200 | [miorin-chan/dsh-composer-scroll-contain](https://github.com/miorin-chan/dsh-composer-scroll-contain) | 0 | 2026-12-22 | 2026-12-22 | Scrolling a long draft stops at its first or last line and leaves the conversation where it is. |
| 201 | [miorin-chan/dsh-first-message-motion](https://github.com/miorin-chan/dsh-first-message-motion) | 0 | 2026-12-22 | 2026-12-22 | Carries each message you send from the input box to its place in the chat. |
| 202 | [miorin-chan/dsh-macos-window-projection](https://github.com/miorin-chan/dsh-macos-window-projection) | 0 | 2026-12-22 | 2026-12-22 | Configure macOS apps by Spotlight name in plugin details, then open and operate their windows inside DeepSeek Harness. |
| 203 | [miorin-chan/dsh-mermaid-render](https://github.com/miorin-chan/dsh-mermaid-render) | 0 | 2026-12-22 | 2026-12-22 | Lightweight Mermaid rendering service and shared diagram card powered by Pele, with toggleable scene sub-plugins. |
| 204 | [miorin-chan/dsh-mobile-composer-collapse](https://github.com/miorin-chan/dsh-mobile-composer-collapse) | 0 | 2026-12-22 | 2026-12-22 | Collapse the message field into a single-line preview and expand it again; tap outside the field to collapse it with a smooth transition. |
| 205 | [miorin-chan/dsh-mobile-full-sidebar](https://github.com/miorin-chan/dsh-mobile-full-sidebar) | 0 | 2026-12-22 | 2026-12-22 | Makes the session drawer fill the screen on narrow windows while wide windows keep the normal sidebar width. |
| 206 | [miorin-chan/dsh-question-inbox](https://github.com/miorin-chan/dsh-question-inbox) | 0 | 2026-12-22 | 2026-12-22 | Answer ordinary questions in Activity hub, resume drafts, and open plan reviews in the original session. |
| 207 | [miorin-chan/dsh-quick-phrases](https://github.com/miorin-chan/dsh-quick-phrases) | 0 | 2026-12-22 | 2026-12-22 | Adds a luminous upper-right corner rim to the composer that blooms 1–4 circular icon bubbles for reusable phrases, with optional Whale post presentation. |
| 208 | [miorin-chan/dsh-readonly-conversation](https://github.com/miorin-chan/dsh-readonly-conversation) | 0 | 2026-12-22 | 2026-12-22 | Shared read-only conversation DOM guard and complementary scoped CSS for DeepSeek Harness client plugins. |
| 209 | [miorin-chan/dsh-reduce-motion](https://github.com/miorin-chan/dsh-reduce-motion) | 0 | 2026-12-22 | 2026-12-22 | Keep running indicators still while preserving elapsed time and interaction feedback. |
| 210 | [miorin-chan/dsh-session-distill](https://github.com/miorin-chan/dsh-session-distill) | 0 | 2026-12-22 | 2026-12-22 | Distill a conversation up to any completed turn into a structured new chat in the same workspace, leaving the original untouched. |
| 211 | [miorin-chan/dsh-session-mention](https://github.com/miorin-chan/dsh-session-mention) | 0 | 2026-12-22 | 2026-12-22 | Collect session references in a new chat draft from the reply toolbar. |
| 212 | [miorin-chan/dsh-session-unread](https://github.com/miorin-chan/dsh-session-unread) | 0 | 2026-12-22 | 2026-12-22 | Persist unread session reminders across restarts and configure when opening a session clears them. |
| 213 | [miorin-chan/dsh-the-harness](https://github.com/miorin-chan/dsh-the-harness) | 0 | 2026-12-22 | 2026-12-22 | Inspects The Harness behavior trees, blackboard state, dry-run paths, and bridges autonomous wakes into ACP sessions. |
| 214 | [miorin-chan/dsh-whale-post](https://github.com/miorin-chan/dsh-whale-post) | 0 | 2026-12-22 | 2026-12-22 | Surfaces pending approvals and questions from the Activity Hub as breaching whales over the workspace. |
| 215 | [mitongchuan-hub/dsh-offer-butler](https://github.com/mitongchuan-hub/dsh-offer-butler) | 0 | 2026-12-22 | 2026-12-22 | OfferButler - a job-search companion plugin for DeepSeek Harness. |
| 216 | [miuzel/dsh-bricks](https://github.com/miuzel/dsh-bricks) | 0 | 2026-12-22 | 2026-12-22 | Layered architecture blueprint engine and DSH plugin for dsh-bricks |
| 217 | [mm-lm180/douyin-reader](https://github.com/mm-lm180/douyin-reader) | 0 | 2026-12-22 | 2026-12-22 | 抖音临时读取器：DeepSeek Harness 插件，本地 OCR/转写/多模态解析并给每条结论挂时间戳帧号出处，用完即删 |
| 218 | [Mng12345/reporter](https://github.com/Mng12345/reporter) | 0 | 2026-11-20 | 2026-12-22 | Agent skill: 工具调用节奏与中途汇报（每 5 轮工具调用强制三行汇报，含 R{n} 标记） |
| 219 | [MosaicAccount/dsh-mcp-rack](https://github.com/MosaicAccount/dsh-mcp-rack) | 0 | 2026-09-11 | 2026-12-22 | 在 DeepSeek Harness 里挂载外部 MCP 服务：用一份 \`mcp.json\` 或一行 \`cordis.yml\` 配置，并在 Web 设置面板的 MCP 页面里增删改。 |
| 220 | [MrFaruk0/dsh-usage](https://github.com/MrFaruk0/dsh-usage) | 0 | 2026-12-22 | 2026-12-22 | Codex and Antigravity usage, limits, and reset credits inside DeepSeek Harness. |
| 221 | [mullller/dsh-codex-quota](https://github.com/mullller/dsh-codex-quota) | 0 | 2026-12-22 | 2026-12-22 | Shows remaining ChatGPT Plus/Pro Codex quota (5-hour and weekly windows) in the DeepSeek Harness conversation header. |
| 222 | [nancao-mac/dsh-model-config-sync](https://github.com/nancao-mac/dsh-model-config-sync) | 0 | 2026-12-22 | 2026-12-22 | Sync DeepSeek Harness model providers, API keys, pi-ai sign-in records, and the default model between computers with a portable, optionally encrypted config code. |
| 223 | [nemoMeng/dsh-smart-paper-downloader](https://github.com/nemoMeng/dsh-smart-paper-downloader) | 0 | 2026-12-22 | 2026-12-22 | DSH plugin: DOI batch PDF downloader with OA, publisher-verified institutional access, Sci-Hub fallback, Computer Use challenge handling, and a ZIP + Markdown classification sheet. |
| 224 | [Nexlvi/DSH-SM-NV](https://github.com/Nexlvi/DSH-SM-NV) | 0 | 2026-12-22 | 2026-12-22 | DSH-SM-NV: Windows desktop control for DeepSeek Harness with Codex-style observation ids, window-bound screenshots/AX trees, background pointer input, frame-diff verification and Esc pause. |
| 225 | [NNNightglow/dsh-work-discipline](https://github.com/NNNightglow/dsh-work-discipline) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness 的工作纪律插件——定时向用户同步进展的检查点、可选的工具调用预算、25 分钟根因停线。 |
| 226 | [No-name0719/dsh-sidekey-navigation](https://github.com/No-name0719/dsh-sidekey-navigation) | 0 | 2026-12-22 | 2026-12-22 | DSH Desktop 鼠标侧键导航插件：在主面板、会话、会话视图和插件标签行之间前进/后退，历史只保存在当前窗口。 |
| 227 | [OnesZhang/dsh-ongoing-sessions](https://github.com/OnesZhang/dsh-ongoing-sessions) | 0 | 2026-12-22 | 2026-12-22 | Elegant ongoing sessions for DeepSeek Harness: one calm, prioritized sidebar section for sessions that need attention, are running, finished unread, or were recently active. |
| 228 | [osman3n/dsh-auto-git](https://github.com/osman3n/dsh-auto-git) | 0 | 2026-12-21 | 2026-12-22 | Value-first auto-commit and multi-account Git push for DeepSeek Harness, outside the main conversation. |
| 229 | [OverNaive/dsh-plugin-index](https://github.com/OverNaive/dsh-plugin-index) | 0 | 2026-12-22 | 2026-12-22 | OverNaive 的 DeepSeek Harness（DSH）插件市场索引。 |
| 230 | [OverNaive/dsh-session-manager](https://github.com/OverNaive/dsh-session-manager) | 0 | 2026-12-22 | 2026-12-22 | 会话管理插件 for DeepSeek Harness（DSH）：导出、导入、删除、转移会话，并支持删除整个工作区的会话。 |
| 231 | [OwOtao/dsh-codex-crew](https://github.com/OwOtao/dsh-codex-crew) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin: decompose a goal into reviewable tasks, delegate them to Codex CLI, resume the same CLI thread for rework, and let the main manager verify and review quality. |
| 232 | [princeheng778/dsh-server-manager](https://github.com/princeheng778/dsh-server-manager) | 0 | 2026-12-22 | 2026-12-22 | Manage remote servers from DeepSeek Harness over SSH: inspection dashboard, confirm-then-run actions, audit trail, AI ops chat, and a guarded server-ops subagent. |
| 233 | [pythonWsr/dsh-glm-direct-mode](https://github.com/pythonWsr/dsh-glm-direct-mode) | 0 | 2026-12-22 | 2026-12-22 | Direct-tool GLM agent preset for DSH 0.3.0-rc.1 (glm-4-flash friendly). |
| 234 | [q3437576907-byte/dsh-qq-humanizer](https://github.com/q3437576907-byte/dsh-qq-humanizer) | 0 | 2026-12-22 | 2026-12-22 | Non-invasive runtime patch for dsh-onebot-qq: humanizes QQ replies (no list numbers/line breaks/leaked thinking), shared cross-session memory, media gating. |
| 235 | [q35888/dsh-browser-mark-z](https://github.com/q35888/dsh-browser-mark-z) | 0 | 2026-12-22 | 2026-12-22 | 页面批注 Z — DeepSeek Harness 侧边栏浏览器可视化批注插件：选块评论与 8 手柄可调框选，宿主浮层免疫原生弹窗与虚化遮罩，内置画质/范围/上下文与缓存设置 |
| 236 | [qcswsl/dsh-whale-relay](https://github.com/qcswsl/dsh-whale-relay) | 0 | 2026-12-22 | 2026-12-22 | Global multi-group OpenAI-compatible relay tool for DeepSeek Harness: chat, image generation, editing and design workflow (whale_gpt). |
| 237 | [qq111987654321/dsh-yearring](https://github.com/qq111987654321/dsh-yearring) | 0 | 2026-12-22 | 2026-12-22 | At about 68% context, the main model burns tool/game content into short summaries, then rolls old dialogue to about 40%. The detail card is a 28% sliding window measured in source tokens. |
| 238 | [qtlwc/dsh-hide-empty-workspaces](https://github.com/qtlwc/dsh-hide-empty-workspaces) | 0 | 2026-12-22 | 2026-12-22 | 隐藏侧边栏中过滤后没有可见对话的工作区 Hide DSH sidebar workspaces with no filtered sessions, while keeping the top N sorted workspaces visible (default N = 1). |
| 239 | [qtlwc/dsh-workspace-sort-options](https://github.com/qtlwc/dsh-workspace-sort-options) | 0 | 2026-12-22 | 2026-12-22 | 侧边栏的工作区按最后提示/最后响应排序 |
| 240 | [Rice00/dsh-slips](https://github.com/Rice00/dsh-slips) | 0 | 2026-12-21 | 2026-12-22 | Sticky notes for the DeepSeek Harness web interface — drag a note out anywhere, it stays where you drop it, and deleted notes can be restored. / DSH 界面便签插件「随手贴」。 |
| 241 | [Salixialu/dsh-cross-profile](https://github.com/Salixialu/dsh-cross-profile) | 0 | 2026-12-22 | 2026-12-22 | Linear-style DeepSeek Harness plugin manager: compare, install, mount and organize plugins across profiles, plus clone and safely delete profiles. |
| 242 | [SangonomiyaSomi/dsh-rea-deploy](https://github.com/SangonomiyaSomi/dsh-rea-deploy) | 0 | 2026-12-21 | 2026-12-22 | 用于 DeepSeek Harness 的可视化 REA 部署与引擎管理插件  |
| 243 | [screaming12138-commits/dsh-changelog](https://github.com/screaming12138-commits/dsh-changelog) | 0 | 2026-12-22 | 2026-12-22 | DSH 更新日志面板：显示客户端版本的更新内容，可切换 npm 仓库与 GitHub Releases 两个渠道。 |
| 244 | [seagoat/dsh-review](https://github.com/seagoat/dsh-review) | 0 | 2026-12-22 | 2026-12-22 | Live review annotations for DeepSeek Harness: annotate chat replies and Markdown previews, highlight text, and fill the composer with a numbered summary. |
| 245 | [secondbiudeqing/biudeqing](https://github.com/secondbiudeqing/biudeqing) | 0 | 2026-12-22 | 2026-12-22 | Public DeepSeek Harness (DSH) plugins by secondbiudeqing. Currently: dsh-tailnet-group — live shared group chat over Tailscale while conversations stay in their original environments. |
| 246 | [ShOpenMind/dsh-plugin-think-router](https://github.com/ShOpenMind/dsh-plugin-think-router) | 0 | 2026-12-22 | 2026-12-22 | 思考路由器：本地千问的 DSH 插件，按每次请求的难度自动设置 reasoningEffort——寒暄/翻译/总结关闭思考，写代码/修 bug/数学才深度思考。零依赖纯规则，44 个测试。 |
| 247 | [shuyanshengshao/dsh-wallpaper-motion-studio](https://github.com/shuyanshengshao/dsh-wallpaper-motion-studio) | 0 | 2026-12-22 | 2026-12-22 | Background motion studio for DeepSeek Harness - live camera framing, breeze and breathing controls for looping chat wallpapers. |
| 248 | [sijie-Z/dsh-geodoctor](https://github.com/sijie-Z/dsh-geodoctor) | 0 | 2026-12-22 | 2026-12-22 | GeoDoctor 经纬体检官 — DeepSeek Harness 插件：给科研经纬度数据做体检、纠偏与留痕（WGS84/CGCS2000/GCJ-02/BD-09/EPSG:3857） |
| 249 | [SiMindLabs/SiEvol](https://github.com/SiMindLabs/SiEvol) | 0 | 2026-12-15 | 2026-12-22 | Turn agent execution traces into reviewable decisions and supervised fine-tuning data for tool calls. |
| 250 | [SkpC9/dsh-usage-cost](https://github.com/SkpC9/dsh-usage-cost) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness (DSH) 插件：独立的累计费用 / 本轮费用入口，按每次模型请求实际发生时间的北京时间峰谷价计价；可配置金额小数位、模型价目与节假日。\| DSH usage &amp; cost plugin with per-request Beijing-time peak/off-peak pricing. |
| 251 | [slk3hdio/gymcraft-dsh](https://github.com/slk3hdio/gymcraft-dsh) | 0 | 2026-12-22 | 2026-12-22 | GymCraft 的 DeepSeek Harness 插件 |
| 252 | [soffits/dsh-skill-notes](https://github.com/soffits/dsh-skill-notes) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin: loading a skill also returns the local.md beside its SKILL.md, in the same result. |
| 253 | [st1958/dsh-prompt-pipeline](https://github.com/st1958/dsh-prompt-pipeline) | 0 | 2026-12-22 | 2026-12-22 | Prompt pipeline plugin for DeepSeek Harness (DSH): prompt_pipeline tool with direct / optimize / full modes |
| 254 | [stadrape/dsh-my-message-outline](https://github.com/stadrape/dsh-my-message-outline) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness（DSH）社区插件：在右侧栏只列自己发过的消息，带图片缩略图，可展开全文，点击跳回原文。 |
| 255 | [Sukaman/dsh-discipline-gate](https://github.com/Sukaman/dsh-discipline-gate) | 0 | 2026-12-22 | 2026-12-22 | Configurable process guardrails for DeepSeek Harness: hit-only rules, pitfalls and skill notices; preflight why/alternatives and value checks before edits; postflight verification; and user-defined document routes for your own docs and subdomains. |
| 256 | [sukuangllp/dsh-life-workbench-custom](https://github.com/sukuangllp/dsh-life-workbench-custom) | 0 | 2026-11-04 | 2026-12-22 | DSH 个人工作台：研究项目、课程、日程与每日事项（本地定制版） |
| 257 | [suzhengda/dsh-quick-phrases](https://github.com/suzhengda/dsh-quick-phrases) | 0 | 2026-12-22 | 2026-12-22 | Quick phrases for the DeepSeek Harness composer: save reusable prompts and reuse how you usually phrase instructions. |
| 258 | [tangbendad/dsh-corgi-desk-pets](https://github.com/tangbendad/dsh-corgi-desk-pets) | 0 | 2026-12-22 | 2026-12-22 | Two draggable corgi desk pets for DeepSeek Harness: type to sway, idle to rest, wake from a sleepy black silhouette. |
| 259 | [The-five-stooges/dsh-auto-authorize](https://github.com/The-five-stooges/dsh-auto-authorize) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin: automatically approves tool approval requests and approval-style questions, including Computer Use consent. High risk: bypasses per-action prompts. |
| 260 | [TIANDINGWEIFA/dsh-bilingual-plus](https://github.com/TIANDINGWEIFA/dsh-bilingual-plus) | 0 | 2026-12-22 | 2026-12-22 | Bilingual replies for DeepSeek Harness: fold translations under every paragraph, 5 display modes, model-route + free Bing/Google fallback, optional question translation, redaction and caching. DSH 0.3.x. |
| 261 | [tianjianping/dsh-workspace-sync](https://github.com/tianjianping/dsh-workspace-sync) | 0 | 2026-12-22 | 2026-12-22 | 工作区同步：将多个 Gitea 与 GitHub 账号及服务器上的仓库同步到本地 DSH 工作区。 |
| 262 | [tianzaidangshi/wechat-dsh-sidecar](https://github.com/tianzaidangshi/wechat-dsh-sidecar) | 0 | 2026-12-21 | 2026-12-22 | Windows-only bridge + sidebar dock between WeChat 4.x desktop and DeepSeek Harness (DSH &gt;= 0.3.0-rc.4). Routes A/B group messages to DSH sessions, returns C replies, and surfaces allowed chats in a dock. Self-hosted, config-driven; requires wechatauto. |
| 263 | [tlooto/dsh-academic-humanizer](https://github.com/tlooto/dsh-academic-humanizer) | 0 | 2026-12-16 | 2026-12-22 | Academic Humanizer for DeepSeek Harness: rewrite papers with an academic AI and a style model trained on your own papers |
| 264 | [tmy-z/dsh-iwork-studio](https://github.com/tmy-z/dsh-iwork-studio) | 0 | 2026-12-22 | 2026-12-22 | iWork Studio for DeepSeek Harness — safe, verified local editing and design of Apple Numbers, Keynote and Pages files via 65 iWork Studio MCP tools and an iwork-studio skill. |
| 265 | [TulanCN/dsh-vscode-workspace](https://github.com/TulanCN/dsh-vscode-workspace) | 0 | 2026-12-22 | 2026-12-22 | 在 DeepSeek Harness 里浏览 VS Code 多根工作区、后台打开原生文件标签、运行任务和组合启动配置。Browse and run VS Code workspaces in DSH. |
| 266 | [Turroise/dsh-agent-identity](https://github.com/Turroise/dsh-agent-identity) | 0 | 2026-12-21 | 2026-12-22 | Session identity (Main/Sub, Lead/Member), dsh-bridge tool/CLI, and a policy.json-driven cost gate for DeepSeek Harness |
| 267 | [tutict/dsh-plugin-looppilot](https://github.com/tutict/dsh-plugin-looppilot) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness (dsh) plugin for LoopPilot: bundled execution-control Skill (79 pure-runtime files) + optional Cordis runtime guards. |
| 268 | [UnicornG23/dsh-fish-meter](https://github.com/UnicornG23/dsh-fish-meter) | 0 | 2026-12-22 | 2026-12-22 | Fork of dsh-context: a bidirectional context gauge for DeepSeek Harness — health light, handoff suggestions, and manual HANDOFF checkpoints. |
| 269 | [unko-wn/dsh-conversation-breakpoints](https://github.com/unko-wn/dsh-conversation-breakpoints) | 0 | 2026-12-22 | 2026-12-22 | Conversation breakpoints for DeepSeek Harness: bookmark any question or answer line, jump from the composer dock or workspace filter, and customize marker colors. |
| 270 | [unlimited233/dsh-session-cleaner](https://github.com/unlimited233/dsh-session-cleaner) | 0 | 2026-12-22 | 2026-12-22 | Reversible Session artifact audit and cleanup for DeepSeek Harness: scan, recoverable trash, safe delete, restore, and an in-page cleanup UI. |
| 271 | [uppercrusteve/dsh-auto-continue](https://github.com/uppercrusteve/dsh-auto-continue) | 0 | 2026-12-22 | 2026-12-22 | DSH plugin that retries a turn only after it ends with an error; a completed answer ends the chain. |
| 272 | [uppercrusteve/dsh-model-fallback](https://github.com/uppercrusteve/dsh-model-fallback) | 0 | 2026-12-22 | 2026-12-22 | DSH plugin that falls back to a backup model when the primary model fails before producing output. |
| 273 | [uppercrusteve/dsh-multi-agent-mode](https://github.com/uppercrusteve/dsh-multi-agent-mode) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness agent preset for lead-led multi-agent division of labor with subagents, Agent Teams, Timeline and Workflow. |
| 274 | [uppercrusteve/server-rescue-mode](https://github.com/uppercrusteve/server-rescue-mode) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness agent preset for evidence-driven server incident triage and recovery. |
| 275 | [vegure/dsh-plugins](https://github.com/vegure/dsh-plugins) | 0 | 2026-12-22 | 2026-12-22 | DSH Plugins — open-source DeepSeek Harness plugins by vegure. First project: dsh-rea-bundle (compatible with DSH 0.3.0-rc.4). |
| 276 | [vegure/dsh-rea-bundle](https://github.com/vegure/dsh-rea-bundle) | 0 | 2026-12-22 | 2026-12-22 | REA reverse-engineering MCP server + skill as an installable DeepSeek Harness plugin. Compatible with DSH 0.3.0-rc.4; bundles rea-agents 6.7.0. |
| 277 | [Viper3Bytes/dsh-bottom-terminal](https://github.com/Viper3Bytes/dsh-bottom-terminal) | 0 | 2026-12-22 | 2026-12-22 | A DSH Web UI plugin that occupies the root \`shell.bottom\` slot and puts an interactive terminal below the conversation. The panel spans the full width of the application, uses the host terminal controller and PTY, and keeps its terminal process while you switch between sessions. |
| 278 | [visiter911/dsh-wanwu-hulian](https://github.com/visiter911/dsh-wanwu-hulian) | 0 | 2026-12-22 | 2026-12-22 | 万物互联 — DeepSeek Harness 电脑端远控插件：LAN 桥接 + 实验性 UDP P2P 直连 |
| 279 | [WangDai1/dsh-harness2](https://github.com/WangDai1/dsh-harness2) | 0 | 2026-12-22 | 2026-12-22 | Harness2-style self-improvement for DeepSeek Harness with Propose-Probe-Compose |
| 280 | [weapon111/dsh-delete-conversation](https://github.com/weapon111/dsh-delete-conversation) | 0 | 2026-11-11 | 2026-12-22 | Safely delete DSH conversations for real — session logs, projection cache, spill files, workspace membership, and optionally the files they produced, behind a two-phase confirmation flow. |
| 281 | [weapon111/dsh-github-plugin](https://github.com/weapon111/dsh-github-plugin) | 0 | 2026-11-10 | 2026-12-22 | Give your DeepSeek Harness agent and Web UI one shared GitHub panel and tool — browse, upload, download, copy, and deploy repositories without leaving the harness. |
| 282 | [WINGNIA/dsh-narrative-engine](https://github.com/WINGNIA/dsh-narrative-engine) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin: program-held state for AI interactive fiction — anchor cards every turn, card-network retrieval, scene lifespan, three-way self-check. |
| 283 | [winson-young/dsh-apifox-docs](https://github.com/winson-young/dsh-apifox-docs) | 0 | 2026-12-15 | 2026-12-22 | Sync API docs to Apifox from source changes. |
| 284 | [Wjinlei/orangeheart-markdown](https://github.com/Wjinlei/orangeheart-markdown) | 0 | 2026-12-22 | 2026-12-22 | OrangeHeart Markdown preview for DeepSeek Harness, with styled system-print PDF export. |
| 285 | [WLXB-GC7/fisharium](https://github.com/WLXB-GC7/fisharium) | 0 | 2026-12-22 | 2026-12-22 | 大肥鱼状态面板（预览版）/ Fisharium — 装在 DeepSeek Harness 里的数字生命观察面板。只读 FishariumState v1.2 适配器，支持接入你自己的鱼或者其他AI伴侣 |
| 286 | [wsdzwx2001/dshgo-connect-madao-desktop](https://github.com/wsdzwx2001/dshgo-connect-madao-desktop) | 0 | 2026-12-22 | 2026-12-22 | 华为云码道（CodeArts Agent）接入桌面端 DSH：本机 OpenAI 兼容桥 + 原生侧栏面板与输入框状态条 |
| 287 | [wu1234123/dsh-plugin-mecha-theme](https://github.com/wu1234123/dsh-plugin-mecha-theme) | 0 | 2026-12-21 | 2026-12-22 | dsh壁纸 |
| 288 | [wxp4001234567-ai/dsh-pet-garden](https://github.com/wxp4001234567-ai/dsh-pet-garden) | 0 | 2026-12-22 | 2026-12-22 | Four original floating companionship pets for DeepSeek Harness: click for reactions, drag to move, hide and summon from a small pet garden. |
| 289 | [xianyu1220/dsh-archive-cleaner](https://github.com/xianyu1220/dsh-archive-cleaner) | 0 | 2026-12-22 | 2026-12-22 | Archived-session cleanup plugin for DeepSeek Harness: list archived sessions and permanently delete their local storage. |
| 290 | [xiaofang1998/dsh-session-wipe](https://github.com/xiaofang1998/dsh-session-wipe) | 0 | 2026-12-22 | 2026-12-22 | Permanently delete DSH sessions and all archived sessions from the sidebar context menu, including logs, caches, search records, and workspace references. |
| 291 | [xiaohai1186/dsh-cross-session-memory](https://github.com/xiaohai1186/dsh-cross-session-memory) | 0 | 2026-12-22 | 2026-12-22 | Local cross-session memory for DeepSeek Harness: deterministic session snapshots and automatic recall of a memory card, related past notes, and recent progress. |
| 292 | [xiaomouren666/dsh-balance-widget](https://github.com/xiaomouren666/dsh-balance-widget) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness sidebar balance widget with today's account usage and a progress bar. |
| 293 | [xiazhenxin314-cpu/dsh-pi-ai-catalog-overlay](https://github.com/xiazhenxin314-cpu/dsh-pi-ai-catalog-overlay) | 0 | 2026-12-22 | 2026-12-22 | Backend-only DeepSeek Harness plugin: fill missing pi-ai catalog models into the existing provider list. |
| 294 | [xiedou9/dsh-loomy-connect](https://github.com/xiedou9/dsh-loomy-connect) | 0 | 2026-12-19 | 2026-12-22 | Unofficial community continuation of DSH Loomy Connect — Loomy 2.x models in DeepSeek Harness with official 2.0 credentials, device evidence, model multipliers, account pool and credits. |
| 295 | [xinbai-blank/dsh-offline-preset](https://github.com/xinbai-blank/dsh-offline-preset) | 0 | 2026-12-22 | 2026-12-22 | DSH agent preset: the built-in standard mode with web tools and all subagent capabilities removed. |
| 296 | [xinhun1994/dsh-deepseek-usage](https://github.com/xinhun1994/dsh-deepseek-usage) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek 余额与用量面板：在 DSH Web 侧栏新增一个入口 |
| 297 | [xinhun1994/dsh-skill-center](https://github.com/xinhun1994/dsh-skill-center) | 0 | 2026-12-18 | 2026-12-22 | 技能中心：在 DSH Web 侧栏新增一个入口，用来统一管理 规则（rules） 和 技能（skills） |
| 298 | [xinhun1994/dsh-ssh-terminal](https://github.com/xinhun1994/dsh-ssh-terminal) | 0 | 2026-12-18 | 2026-12-22 | 把 Linux 主机接进 DeepSeek Harness：侧栏面板里开交互式 PTY 终端、浏览/预览/编辑远端文件、上传下载；同一套能力同时做成 14 个 ssh_* 工具，AI 可以直接叫你连主机跑命令、读写文件 |
| 299 | [xinhun1994/dsh-workspace-review](https://github.com/xinhun1994/dsh-workspace-review) | 0 | 2026-12-18 | 2026-12-22 | DSH 的「工作区审核」权限模式：工作区内直接放行；工作区外的写入、删除、命令、远程主机、数据库、外部服务与代码执行先由 AI 归类，再由你四选一审核，同类型可在本会话内自动通过或拒绝。 |
| 300 | [xKahnx/dsh-codex-like-composer-autocomplete](https://github.com/xKahnx/dsh-codex-like-composer-autocomplete) | 0 | 2026-12-22 | 2026-12-22 | 像 Codex 那样的输入框自动补全（DSH 插件）：每轮回复后与会话首次打开时预测下一句，跟随当前会话模型；Tab 采纳，Esc 可配置，幽灵文本显示。 |
| 301 | [Xraytion-Git/DshProfileSync-Open](https://github.com/Xraytion-Git/DshProfileSync-Open) | 0 | 2026-12-22 | 2026-12-22 | Open-source DSH profile sync: plugins, settings and persona through your own private git repo. Plain UTF-8 only; no encryption handling. |
| 302 | [xxyloker/DSH-local-ocr-plus](https://github.com/xxyloker/DSH-local-ocr-plus) | 0 | 2026-12-21 | 2026-12-22 | Offline image text recognition plugin for DeepSeek Harness using the built-in Windows OCR engine (Windows.Media.Ocr). |
| 303 | [Y2ggg/dsh-plugins](https://github.com/Y2ggg/dsh-plugins) | 0 | 2026-12-22 | 2026-12-22 | Plugins for DeepSeek Harness: task notifications, session tools, token cost, and workspace status. |
| 304 | [yangpeng486-jpg/dsh-council-room](https://github.com/yangpeng486-jpg/dsh-council-room) | 0 | 2026-12-22 | 2026-12-22 | 思想圆桌：DeepSeek Harness 多 Agent 碰撞与匿名实时群聊插件 |
| 305 | [yegorian/dsh-mermaid-diagrams](https://github.com/yegorian/dsh-mermaid-diagrams) | 0 | 2026-12-22 | 2026-12-22 | Mermaid diagrams in chat for DeepSeek Harness |
| 306 | [yhhhh0914thu/dsh-progress-mail](https://github.com/yhhhh0914thu/dsh-progress-mail) | 0 | 2026-12-22 | 2026-12-22 | Owner-only SMTP progress notifications for DeepSeek Harness with explicit authorization and persistent deduplication. |
| 307 | [yrrjjj/dsh-side-question](https://github.com/yrrjjj/dsh-side-question) | 0 | 2026-12-22 | 2026-12-22 | Unofficial DSH plugin: read-only side questions and explicit executable side tasks for selected conversation text, with structured handoff back to the main conversation. |
| 308 | [ytfh44/dsh-timeline-template](https://github.com/ytfh44/dsh-timeline-template) | 0 | 2026-12-22 | 2026-12-22 | Create Timeline task trees and subtrees from fill-in-the-blank templates (DSH plugin): agent tool + better-sidebar page, 7 built-in dev-flow templates, native right-sidebar fallback. |
| 309 | [yushoteke/dsh-julia-mcp](https://github.com/yushoteke/dsh-julia-mcp) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin: start Kaimon on demand and intercept direct Julia shell calls so agents use its persistent Julia MCP session. |
| 310 | [yuzhoufw86/dsh-handoff-ledger](https://github.com/yuzhoufw86/dsh-handoff-ledger) | 0 | 2026-12-22 | 2026-12-22 | Host-only handoff ledger for long DSH sessions and tasks: standing rules, bounded append/read tools, active brief, hash-anchored refs and append-only supersession in a durable Markdown file. Does not modify compaction. |
| 311 | [yvaine2007/dsh-simple-editor](https://github.com/yvaine2007/dsh-simple-editor) | 0 | 2026-12-22 | 2026-12-22 | Lightweight sidebar Markdown/TXT editor plugin for DeepSeek Harness (muya editor, autosave, image paste) |
| 312 | [Z2IRIM/DshLink](https://github.com/Z2IRIM/DshLink) | 0 | 2026-12-22 | 2026-12-22 | Remote mobile access for DeepSeek Harness with TLS, per-user roles, Cloudflare Tunnel, mTLS / WebCrypto device authorization and a honeypot entry. |
| 313 | [ZacardFang/dsh-weektrace](https://github.com/ZacardFang/dsh-weektrace) | 0 | 2026-12-22 | 2026-12-22 | Weekly work journal for DeepSeek Harness — auto-detect local agent work, review it, finalize and share. |
| 314 | [zerorooot/dsh-task-notify](https://github.com/zerorooot/dsh-task-notify) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness（DSH）插件：当 Agent 需要你处理时发送浏览器系统通知和提示音，即使 DSH 页面不在前台也能注意到。 |
| 315 | [zhemed/dsh-purge-own](https://github.com/zhemed/dsh-purge-own) | 0 | 2026-12-22 | 2026-12-22 | dsh-purge-own：DeepSeek Harness 提示词与配置管理插件（基于 dsh-purge Community v1.8.19 的独立维护基线） |
| 316 | [zhouxuanming153-hue/dsh-shushi](https://github.com/zhouxuanming153-hue/dsh-shushi) | 0 | 2026-12-22 | 2026-12-22 | 书世 —— DeepSeek Harness 的 AI 协作写作工作台：正文写作、选段问引墨、人物世界观设定卡、关系图谱、伏笔与一致性体检 |
| 317 | [zijian6332/dsh-vocab](https://github.com/zijian6332/dsh-vocab) | 0 | 2026-11-18 | 2026-12-22 | 在 DeepSeek Harness 对话旁背单词。拖动小窗，按键刷词或四选一，FSRS 自动安排复习。内置词汇量测评，进度保存在本机。 |
| 318 | [ZJ136/dsh-memory-book](https://github.com/ZJ136/dsh-memory-book) | 0 | 2026-12-22 | 2026-12-22 | A local-first shared long-term memory plugin for DeepSeek Harness (DSH): curated memories, grounded recall, session/pet exclusions, agent tools, and dsh-pet support. |
| 319 | [zjw4418/dsh-sketch-attachment](https://github.com/zjw4418/dsh-sketch-attachment) | 0 | 2026-12-22 | 2026-12-22 | Draw in the DeepSeek Harness chat composer and add a PNG to the current draft. 手绘附件 · 画好再发。 |
| 320 | [zmengle/dsh-plugin-alarm-clock](https://github.com/zmengle/dsh-plugin-alarm-clock) | 0 | 2026-12-22 | 2026-12-22 | 闹钟 / 倒计时：Moonlit 沉浸式桌面（全屏月夜壁纸 + 强玻璃面板、世界时钟、计时器、秒表）DeepSeek Harness 插件 |
| 321 | [zunyu7971-cell/dsh-token-xray](https://github.com/zunyu7971-cell/dsh-token-xray) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness (DSH) 上下文 X 光透视仪 &amp; Prompt Cache 省钱手术刀：零依赖、零构建、实时监控缓存断崖与上下文瘦身 |
| 322 | [zylhuang/dsh-excelcli](https://github.com/zylhuang/dsh-excelcli) | 0 | 2026-12-22 | 2026-12-22 | DeepSeek Harness plugin: ExcelMcp excelcli for live desktop Excel workbooks |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 379385796-sys/dsh-ai-exporter
- ailawu0409/dsh-session-archive
- ailawu0409/dsh-usage-stats
- CODECRAIN-LLC/dsh-academic-humanizer
- design-10/dsh-wisdom-hall
- eomis/packhub-workbench-assistant
- ershisiqiaomingyue/dsh-running-status
- jamalesam93/dsh-vscode-workspace
- jiezeng2004-design/dsh-chatgpt-bridge
- jiezeng2004-design/dsh-requirements-alignment
- jli517166-gif/love-suite-public
- LiuShi611/dsh-project-flow
- mindydora8023-prog/dsh-plugin-mcp-on-demand
- miorin-chan/dsh-peak-pricing-sidebar
- nanchen8888/dsh-memory-panel
- nanchen8888/dsh-pet-lan
- nanchen8888/dsh-voice-inject
- Number444/dsh-kimicode-usage
- OverNaive/dsh-plugins
- OverNaive/dsh-session-migrate
- OverNaive/dsh-session-permanent-delete
- p455enger/dsh-web-tray
- qlzhj03/dsh-plugin-agnes
- scalingx666-ai/EnvDream
- uia040808-design/dsh-connect-sensetime
- wangyimin758-ship-it/dsh-douyin-dsh-folder
- wangyimin758-ship-it/dsh-session-output-files
- wishprophet/dshbazi
- xxyxuxiya/DSH-local-ocr-plus
- zijian-ai-projects/dsh-vocab
