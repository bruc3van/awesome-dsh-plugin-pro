# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-25**
- 快照日期 / Snapshot date: **2026-12-25 (UTC)**
- 待审核 / Pending: **333**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **42**
- Star 异常增长 / Star-growth alerts: **7** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **18**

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

对比上一份快照 **2026-12-24** / vs previous snapshot **2026-12-24**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **7**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 待审 / pending | 9885 | — | 632 | 31d | 待审高星 | 核准即 Top 3 |
| ⚠️ [ChatCut-Inc/agent-plugin](https://github.com/ChatCut-Inc/agent-plugin) | 待审 / pending | 1227 | — | 106 | 182d | 待审高星 | 核准即榜 #32 |
| ⚠️ [leekinbun/dsh-launcher](https://github.com/leekinbun/dsh-launcher) | 待审 / pending | 193 | -1 | 7 | 133d | 待审高星 | 核准即榜 #184 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 101825 | +263 | 2990 | 91d | 日增百星 | 日增 +263★；已不进榜单 |
| ⚠️ [ccch1mneyyy/dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | 已核准 / approved | 9613 | +177 | 466 | 133d | 日增百星 | 日增 +177★ |
| ⚠️ [modelgo/dsh-modelgo-provider](https://github.com/modelgo/dsh-modelgo-provider) | 已核准 / approved | 1078 | +148 | 26 | 34d | 日增百星 | 日增 +148★ |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 113530 | +104 | 12693 | 240d | 日增百星 | 日增 +104★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `cangwu-ai/dsh-easyremote` → `cangli-ai/dsh-easyremote` — owner changed — transfer needs review
- `huaweiyyls/paperdepot` → `zhuangtianxiao/paperdepot` — owner changed — transfer needs review
- `Ruler4396/dsh-launcher` → `leekinbun/dsh-launcher` — owner changed — transfer needs review
- `Ruler4396/dsh-launcher-lifetime` → `leekinbun/dsh-launcher-lifetime` — owner changed — transfer needs review
- `w21180239/dsh-self-compact` → `PettingFishV/dsh-self-compact` — owner changed — transfer needs review
- `wlyzqm/dsh-websocket2http` → `ZotinColin/DSH-WebSocket2HTTP` — owner changed — transfer needs review
- `wlyzqm/dsh-window-title` → `ZotinColin/DSH-Window-Title` — owner changed — transfer needs review
- `zhuoxuanliu53-svg/dsh-plugin-market` → `JUAN-Azalea/dsh-plugin-market` — owner changed — transfer needs review
- `zhuoxuanliu53-svg/dsh-updater` → `JUAN-Azalea/dsh-updater` — owner changed — transfer needs review
- `asio-o/dsh-forge-gitea` → `Asiov/dsh-forge-gitea` — owner changed — transfer needs review
- `chameleonn4/lab-study` → `IIN-EC-Lab-of-BUPT/lab-study` — owner changed — transfer needs review
- `dangerous828/dsh-kt-rewind` → `Johnson-Nie/dsh-kt-rewind` — owner changed — transfer needs review
- `chiyuhan59-debug/dsh-enable-all-vision` → `Babel-Astral/dsh-enable-all-vision` — owner changed — transfer needs review
- `chiyuhan59-debug/dsh-quick-restart` → `Babel-Astral/dsh-quick-restart` — owner changed — transfer needs review
- `wlyzqm/dsh-tool-interrupt` → `ZotinColin/DSH-Tool-Interrupt` — owner changed — transfer needs review
- `solgridai/dsh-plugin` — identity change: repository id 1469495568 → 1511312619 under the same slug — approval needs review
- `solgridai/dsh-plugin` — identity change: repository id 1469495568 → 1511312619 under the same slug — approval needs review
- `solgridai/dsh-plugin` — identity change: repository id 1469495568 → 1511312619 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) ⚠️ | 9885 | 2026-11-23 | 2026-12-25 | 100x is a skill by a former Cursor engineer that turns prompts into formally verified, production-ready code |
| 2 | [ChatCut-Inc/agent-plugin](https://github.com/ChatCut-Inc/agent-plugin) ⚠️ | 1227 | 2026-06-25 | 2026-12-25 | AI video editor for agents. ChatCut plugin and MCP server for Codex, ChatGPT, Claude Code, Cursor, Grok, Gemini CLI, WorkBuddy, Doubao Work and Qwen Work: edit your own footage by chatting, add captions and subtitles, remove silences and filler words, create motion graphics, and export an editable timeline. |
| 3 | [leekinbun/dsh-launcher](https://github.com/leekinbun/dsh-launcher) ⚠️ | 193 | 2026-08-13 | 2026-12-25 | DeepSeek Harness（dsh）Windows 轻量启动器：双击即用，克制的原生体验 / Lightweight Windows launcher for DeepSeek Harness (dsh) — double-click to run, native &amp; restrained |
| 4 | [beiyege-01/dsh-voice-ai-girlfriend-plugin](https://github.com/beiyege-01/dsh-voice-ai-girlfriend-plugin) | 62 | 2026-08-16 | 2026-12-25 | DeepSeek Harness 浏览器语音插件：麦克风语音输入、回复朗读（TTS）、AI 女友动画窗与 QQ 双向对话，需配合主仓库 voice bridge 使用 |
| 5 | [ccoalm/ccl-skills](https://github.com/ccoalm/ccl-skills) | 9 | 2026-08-12 | 2026-12-25 | Routed delivery system for coding agents: 33 skills covering requirement to release, for Claude Code, Codex, and OpenCode |
| 6 | [IIN-EC-Lab-of-BUPT/lab-study](https://github.com/IIN-EC-Lab-of-BUPT/lab-study) | 7 | 2026-12-16 | 2026-12-25 | 装进 Claude Code / Codex 的学习插件：先说、再讲、再检验，三档难度，跨会话掌握账本 |
| 7 | [Cong0707/dsh-lubric](https://github.com/Cong0707/dsh-lubric) | 6 | 2026-12-12 | 2026-12-25 | Acceleration layer for DeepSeek Harness session loading. On-disk format unchanged. |
| 8 | [aliangAI-Lab/jingsao](https://github.com/aliangAI-Lab/jingsao) | 5 | 2026-11-13 | 2026-12-25 | 鲸扫：让鲸鱼娘帮你清 C 盘的 DeepSeek Harness 插件。先扫描、你点头、可还原。 |
| 9 | [sakikoTGW/DSH-MyGo.Ver](https://github.com/sakikoTGW/DSH-MyGo.Ver) | 4 | 2026-11-28 | 2026-12-25 | DeepSeek Harness 的社区原生 Windows 客户端。DSH × MyGo，让强大的 Agent 能力拥有轻盈、流畅的原生桌面体验。 |
| 10 | [bumoyu1/550W-MOSS-Live](https://github.com/bumoyu1/550W-MOSS-Live) | 3 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 桌面插件：和四位角色实时语音，边聊边让电脑干活。代码 Apache-2.0；内置角色素材限非商业用途，详见 NOTICE.md。非官方同人作品。 |
| 11 | [DaoMingyuan/QGIS-kanyu-mcp-DeepSeek-harness](https://github.com/DaoMingyuan/QGIS-kanyu-mcp-DeepSeek-harness) | 3 | 2026-12-25 | 2026-12-25 | QGIS kanyu conversation mode, automatic QGISMCP registration and public QGIS plugin development skills for DeepSeek Harness. |
| 12 | [aazjzkskkw/dsh-guilt-meter](https://github.com/aazjzkskkw/dsh-guilt-meter) | 2 | 2026-12-25 | 2026-12-25 | DeepSeek Harness (DSH) 鲸鱼娘心虚指数插件：给 AI 回答扫模糊词、太极话术和无来源断言，出 0–100 心虚分 + 鲸鱼娘梗图；本地规则不调模型。AI answer guilt meter plugin with whale-girl memes. |
| 13 | [cangli-ai/dsh-easyremote](https://github.com/cangli-ai/dsh-easyremote) | 2 | 2026-08-25 | 2026-12-25 | Local-first Android remote workspace with one-command Cloudflare Tunnel setup |
| 14 | [Flinco666/visible-git](https://github.com/Flinco666/visible-git) | 2 | 2026-12-25 | 2026-12-25 | Do the Git thing. See the Git thing. A visual AI development roadmap for DeepSeek Harness. |
| 15 | [leekinbun/dsh-launcher-lifetime](https://github.com/leekinbun/dsh-launcher-lifetime) | 2 | 2026-08-14 | 2026-12-25 | DeepSeek Harness (dsh) plugin: control the dsh service lifetime (always-on / tray / follow-window) for the dsh-launcher shell |
| 16 | [lxc0205/dsh-todo](https://github.com/lxc0205/dsh-todo) | 2 | 2026-11-19 | 2026-12-25 | Left-sidebar weekly task planner for DeepSeek Harness. |
| 17 | [MarchYuanx/dsh-curvo](https://github.com/MarchYuanx/dsh-curvo) | 2 | 2026-12-25 | 2026-12-25 | A lightweight API client for DeepSeek Harness. Import cURL commands, edit HTTP requests, and explore JSON responses without leaving your workspace. |
| 18 | [rosie929-Beloved/dsh-pojia](https://github.com/rosie929-Beloved/dsh-pojia) | 2 | 2026-12-25 | 2026-12-25 | 破甲：DeepSeek Harness 破甲插件（自定义提示词 / 技能库 / 漏洞知识库 / 漏洞报告 / 自动作业链） |
| 19 | [YQing0123/dsh-recording-minutes](https://github.com/YQing0123/dsh-recording-minutes) | 2 | 2026-12-23 | 2026-12-25 | Local-first meeting recorder &amp; minutes for DeepSeek Harness (DSH 录音纪要): system audio + microphone capture, live transcription with speaker labels, optional AI correction, voiceprint naming, Markdown notes, inline transcript editing, audio import, Word/Markdown export, and offline AI illustrated summaries. |
| 20 | [1327086518/inspiration-board](https://github.com/1327086518/inspiration-board) | 1 | 2026-12-25 | 2026-12-25 | 灵感快线：AI 边想，你边改任务方向。DeepSeek Harness 实时任务卡插件 + ChatGPT 浏览器扩展，MIT 开源。 |
| 21 | [aazjzkskkw/dsh-subagent-office](https://github.com/aazjzkskkw/dsh-subagent-office) | 1 | 2026-12-25 | 2026-12-25 | 子代理办公室 · Agent Office — DeepSeek Harness (DSH) 插件：把 subagent / Agent Team 多智能体画成 Q 版鲸鱼娘工位，一眼看清谁在忙、谁等你审批、谁完成了；点击工位直达会话。Multi-agent visual dashboard for DSH. |
| 22 | [BeyondThePavilion/dsh-plugin-ssh](https://github.com/BeyondThePavilion/dsh-plugin-ssh) | 1 | 2026-12-25 | 2026-12-25 | DeepSeek Harness SSH 插件 · GPU 监控、远程工作区与训练任务队列 |
| 23 | [chendefan/dsh-conversation-typography](https://github.com/chendefan/dsh-conversation-typography) | 1 | 2026-12-25 | 2026-12-25 | Conversation typography plugin for DeepSeek Harness: automatic reply typography with a single setting for conversation content width. |
| 24 | [cskkxjk/BubbleAsk](https://github.com/cskkxjk/BubbleAsk) | 1 | 2026-10-22 | 2026-12-25 | Bubble Ask — 划词提问：选中文字，带上下文向 DeepSeek / 千问 / 豆包 / ChatGPT / Gemini / Grok 或 API 提问。含 Windows 托盘应用、DeepSeek Harness（DSH）插件与 Chrome 扩展。 |
| 25 | [devillove084/dsh-paper-workbench](https://github.com/devillove084/dsh-paper-workbench) | 1 | 2026-12-17 | 2026-12-25 | DSH 论文工作台 · 沿 3D 引用图谱发现论文，查看引用页码、阅读 PDF、整理 Agent 笔记。基于 qianxi-00 的 MIT 项目。 |
| 26 | [devillove084/dsh-practice-hub](https://github.com/devillove084/dsh-practice-hub) | 1 | 2026-12-17 | 2026-12-25 | DSH 学习中心 · 算法、CUDA、数学与系统设计，共用能力矩阵、代码工作区和 AI 教练。附 Mini-LSM 入门实验。 |
| 27 | [dsfhsidhf/dsh-team-board-live](https://github.com/dsfhsidhf/dsh-team-board-live) | 1 | 2026-12-25 | 2026-12-25 | DSH 实时团队协作看板：主代理 ↔ sub agent 真实互动、共享团队任务、可用的插话与回执确认，附 team-collab Agent preset（MIT） |
| 28 | [dsfhsidhf/lvheng-workbench](https://github.com/dsfhsidhf/lvheng-workbench) | 1 | 2026-12-25 | 2026-12-25 | 律衡工作台（开源 POC）：律师行业「诉讼期限治理 + 文书引用核验」离线 HTML 工作台 + DSH 法律合规官 preset（MIT） |
| 29 | [fan168sky-clip/dispatch-preflight](https://github.com/fan168sky-clip/dispatch-preflight) | 1 | 2026-12-25 | 2026-12-25 | dispatch 航前准备：面向签派的班前准备插件（METAR/TAF/SIGMET/NOTAM、公开航路、航路备降场自动选场、Windy 天气图），可导出 Markdown。 |
| 30 | [GUNNN8/agy-dsh-bridge](https://github.com/GUNNN8/agy-dsh-bridge) | 1 | 2026-11-29 | 2026-12-25 | Zero-dependency MCP bridge &amp; Antigravity sidebar plugin for DeepSeek Harness (DSH): native async background runs, zero-AGY-token streaming chat &amp; modular settings. |
| 31 | [hanwu-git/dsh-plugins](https://github.com/hanwu-git/dsh-plugins) | 1 | 2026-11-23 | 2026-12-25 | 老韩自研 DSH 插件集：monorepo + 插件市场索引 |
| 32 | [hddlt/dsh-restart-widget](https://github.com/hddlt/dsh-restart-widget) | 1 | 2026-12-25 | 2026-12-25 | DSH Desktop plugin: a global countdown restart widget plus a restart_dsh model tool that refuses to schedule while the host is busy. |
| 33 | [huangminxx/dsh-today-usage](https://github.com/huangminxx/dsh-today-usage) | 1 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：在 Web 侧边栏以万/亿单位展示今日模型 token 用量，并可展开查看按模型明细。 |
| 34 | [JadueW/dsh-prompt-enhance](https://github.com/JadueW/dsh-prompt-enhance) | 1 | 2026-12-25 | 2026-12-25 | Prompt Studio: refine a DeepSeek Harness composer draft with the current session model, with editable streamed previews, three rewrite modes, and one-click restore. Compatible with DSH 0.3.0-rc.4 and 0.4.0-alpha.1. |
| 35 | [jiazhengyou/dsh-release-notes](https://github.com/jiazhengyou/dsh-release-notes) | 1 | 2026-12-25 | 2026-12-25 | A DeepSeek Harness plugin that adds a Release Notes page to Settings, listing all official releases, their full notes, and the running version. |
| 36 | [jingzun11/dsh-model-system](https://github.com/jingzun11/dsh-model-system) | 1 | 2026-12-25 | 2026-12-25 | Grouped model list and persistent favorites for the DeepSeek Harness model selector |
| 37 | [JUAN-Azalea/dsh-plugin-market](https://github.com/JUAN-Azalea/dsh-plugin-market) | 1 | 2026-08-20 | 2026-12-25 | 可视化插件市场：双源(curated + GitHub topic)浏览/搜索/排序/关注/一键安装/更新/卸载/自动更新/热禁用/组合包导入导出 (DSH bundle plugin) |
| 38 | [LeafRider058/dsh-wakeup](https://github.com/LeafRider058/dsh-wakeup) | 1 | 2026-12-24 | 2026-12-25 | Autonomous async wakeup, Cron scheduler, zero-token event watchdog, and off-screen push plugin for DeepSeek Harness (DSH). |
| 39 | [lianmengmu697-source/dsh-context-aura](https://github.com/lianmengmu697-source/dsh-context-aura) | 1 | 2026-12-25 | 2026-12-25 | Data-driven procedural context aura for the DeepSeek Harness chat composer (Ink, Crystal, Gravity, Tide) |
| 40 | [lzzut/handy-voice](https://github.com/lzzut/handy-voice) | 1 | 2026-12-25 | 2026-12-25 | Voice input for coding agents, powered by the Handy desktop speech-to-text app. DeepSeek Harness bundle, Claude Code/Codex plugins, Gemini CLI extension, MCP server and CLI. |
| 41 | [man1541/dsh-go-](https://github.com/man1541/dsh-go-) | 1 | 2026-12-25 | 2026-12-25 | DSH Go 原生插件合集：ADB 自动连接、用量与额度 |
| 42 | [ME262SSER/dsh-lucid-studio](https://github.com/ME262SSER/dsh-lucid-studio) | 1 | 2026-12-19 | 2026-12-25 | Minimalist full-canvas live video &amp; image wallpaper, Liquid Glass SVG refraction, context/speed/balance dock, and 4-view Token &amp; cost monitor dashboard for DeepSeek Harness Desktop. |
| 43 | [meiyoubeiwanglu/dsh-skill-airlock](https://github.com/meiyoubeiwanglu/dsh-skill-airlock) | 1 | 2026-12-24 | 2026-12-25 | Skill Airlock（技能气闸）：DeepSeek Harness 插件，按需检索公开技能市场，隔离审计后临时试用，不安装到技能目录 |
| 44 | [moka-zhan/dsh-whale-bin](https://github.com/moka-zhan/dsh-whale-bin) | 1 | 2026-12-25 | 2026-12-25 | 🐳小鲸鱼回收站 · DeepSeek Harness 非官方插件，支持拖拽删除、批量选择和会话恢复。 |
| 45 | [motleylight/dsh-subagent-sessions](https://github.com/motleylight/dsh-subagent-sessions) | 1 | 2026-12-25 | 2026-12-25 | DSH Desktop 第三方插件。子智能体以子会话的形式出现在侧栏，可查看执行过程、继续对话，用消息泳道图追踪委派、消息和任务结果。 |
| 46 | [mrdear/agent-toolkit](https://github.com/mrdear/agent-toolkit) | 1 | 2026-12-05 | 2026-12-25 | 个人维护的通用 Agent Skill 和客户端插件合集 |
| 47 | [nikopeko/dsh-free-tts](https://github.com/nikopeko/dsh-free-tts) | 1 | 2026-12-24 | 2026-12-25 | 为 DeepSeek Harness 提供本地 Qwen3-TTS 朗读：克隆音色、持续朗读、暂停继续、括号文本过滤与保音高倍速控制。内置六个音色的音源来自 B站 UP主「牢大百科」。 |
| 48 | [nxwish/dsh-liquid-glass](https://github.com/nxwish/dsh-liquid-glass) | 1 | 2026-12-25 | 2026-12-25 | Liquid Glass appearance studio and glass surfaces for DeepSeek Harness. |
| 49 | [NyxJae/dsh-hippocampus](https://github.com/NyxJae/dsh-hippocampus) | 1 | 2026-12-24 | 2026-12-25 | 海马体 · DeepSeek Harness 跨会话记忆插件，内置离线中文混合检索、异步语义召回与自动整理（Windows x64） |
| 50 | [Oracle-17/cn-softcopy-paper-writing](https://github.com/Oracle-17/cn-softcopy-paper-writing) | 1 | 2026-12-25 | 2026-12-25 | AI skill for China software copyright filings and thesis writing: compliant user manuals &amp; source-code docs, de-AI rewriting, generator-metadata cleanup, docs-vs-code verification, and watermarked quote PDFs. |
| 51 | [qiqi0126/dsh-cross-agent-kit](https://github.com/qiqi0126/dsh-cross-agent-kit) | 1 | 2026-12-25 | 2026-12-25 | 跨 Agent 协作套件：为 DeepSeek Harness 提供无损会话迁移、跨会话共享记忆、模型切换、Trans Agent 预设与跨会话消息。 \| Cross-Agent Kit: lossless session migration, shared cross-session memory, model switching, Trans Agent preset and cross-session messaging for DSH. |
| 52 | [qiqi0126/dsh-pc-control](https://github.com/qiqi0126/dsh-pc-control) | 1 | 2026-12-25 | 2026-12-25 | 本地电脑控制：让 DeepSeek Harness 直接操作本机 Windows 桌面，提供截屏、窗口、真实键鼠、剪贴板、UI Automation 与 19 类系统动作。 \| DSH PC Control: direct local Windows desktop control with screenshots, windows, real mouse/keyboard, clipboard, UI Automation and 19 system action families. |
| 53 | [qiqi0126/dsh-plugin-cloud-server](https://github.com/qiqi0126/dsh-plugin-cloud-server) | 1 | 2026-12-25 | 2026-12-25 | 云服务器插件：通过 SFTP 与 SSH 连接 Windows/Linux 服务器，支持文件上传下载、目录浏览与远程命令执行。 \| DSH Cloud Server: connect to Windows/Linux servers over SFTP and SSH for file transfer, directory browsing and remote command execution. |
| 54 | [qiqi0126/dsh-todesk](https://github.com/qiqi0126/dsh-todesk) | 1 | 2026-12-25 | 2026-12-25 | ToDesk 远程控制：通过已打开的 ToDesk 会话操控远端电脑，支持截图、点击拖拽、滚轮、中文输入、快捷键与剪贴板。 \| DSH ToDesk: drive a ToDesk remote session with screenshots, click/drag/scroll, text input, shortcuts and clipboard sync. |
| 55 | [rgdsgz/eda-gateway](https://github.com/rgdsgz/eda-gateway) | 1 | 2026-12-25 | 2026-12-25 | DeepSeek Harness plugin for the JLCEDA / EasyEDA Pro Run API Gateway: auto MCP setup, bundled gateway bridge, DSH skill and connection diagnostics. |
| 56 | [rumilhz/chimera-memory](https://github.com/rumilhz/chimera-memory) | 1 | 2026-12-21 | 2026-12-25 | Persistent long-term memory plugin for DeepSeek Harness (DSH) — pluggable OpenAI-compatible LLM / HTTP Reranker / local models, four-route recall, and 3D neural memory visualization. |
| 57 | [shao-yihan/dsh-mobile-access](https://github.com/shao-yihan/dsh-mobile-access) | 1 | 2026-12-25 | 2026-12-25 | One-click Cloudflare Tunnel remote access + phone/tablet layout polish for DeepSeek Harness |
| 58 | [shikaiwei1/dsh-memory-folio](https://github.com/shikaiwei1/dsh-memory-folio) | 1 | 2026-12-25 | 2026-12-25 | New sessions, without starting over. Automatic Markdown memory for DeepSeek Harness — per-workspace, global, or a configurable shared memory store for other agents (currently ZCode). |
| 59 | [TuiTee/dsh-btw](https://github.com/TuiTee/dsh-btw) | 1 | 2026-12-25 | 2026-12-25 | DSH (DeepSeek Harness) plugin: BTW side-question panel next to the composer — multi-turn side chat that never touches the main conversation, streaming Markdown, stop/copy/insert, /btw command, automatic context-window trimming. |
| 60 | [TuiTee/dsh-subagent-collab](https://github.com/TuiTee/dsh-subagent-collab) | 1 | 2026-12-25 | 2026-12-25 | DSH (DeepSeek Harness) plugin for multi-agent collaboration: 13 role groups + PPT, real collab_dispatch sub-agent tool with DAG task dependencies, concurrency limit, per-role model overrides, plan approval gate, review loop and a live collaboration panel. |
| 61 | [wcx-dream/dsh-free-model-check](https://github.com/wcx-dream/dsh-free-model-check) | 1 | 2026-12-19 | 2026-12-25 | Free model availability checker for DeepSeek Harness: real-calls free and channel models, ranks them, and switches the session model. |
| 62 | [wcx-dream/dsh-glass-dream](https://github.com/wcx-dream/dsh-glass-dream) | 1 | 2026-12-25 | 2026-12-25 | GlassDream 璃梦 — 为 DeepSeek Harness 打造的液态玻璃主题插件：果冻玻璃、液态触感、底衬导航、流体背景、主题预设与自定义字体。 |
| 63 | [wuyifan-code/DSH-swarm](https://github.com/wuyifan-code/DSH-swarm) | 1 | 2026-12-25 | 2026-12-25 | Open-source DeepSeek Harness plugin for coordinator-led subagent swarms: shared message board, parallel workers, and a live pixel-hive UI with native subagent conversations. |
| 64 | [Xing3561/dsh-generated-files](https://github.com/Xing3561/dsh-generated-files) | 1 | 2026-12-25 | 2026-12-25 | 一个 DeepSeek Harness（DSH）社区插件：在左侧栏「AI生成的文件」里，按对话汇总显示 AI 新建或修改过的文件。每条记录包含文件名、路径、新建/修改状态、生成时间、最后修改时间和使用的工具；支持按对话收起或展开、全部展开或收起、搜索和自动刷新。每个文件可通过「更多…」菜单在侧边栏或浮窗中打开、在文件夹中显示、用默认应用打开、另存为或下载、添加到对话输入框；菜单外保留复制路径、移除记录，以及二次确认后删除文件。已不存在或工作区外的文件只保留移除记录。仅记录插件启用后的写入，不追溯旧对话；数据只保存在本机。适配 DSH 0.3.0-rc.5，使用其内部接口，升级后可能失效；非 DeepSeek 官方插件。MIT License。 |
| 65 | [xsnj-9527/plugins](https://github.com/xsnj-9527/plugins) | 1 | 2026-12-06 | 2026-12-25 | Monorepo of plugin, skill, and MCP projects (DSH plugins, writing skills, docs MCP). |
| 66 | [yashua233/dsh-session-broom](https://github.com/yashua233/dsh-session-broom) | 1 | 2026-12-25 | 2026-12-25 | 会话小扫帚 / Session Broom — DeepSeek Harness 会话级垃圾清理插件：只清本会话新产生的垃圾，拿不准先问你；AI 代看、深度清理、撤销回收站、中英双语自动切换。 Session-scoped garbage cleaner for DSH with conservative triage, AI review, deep clean, undoable trash and auto zh/en UI. |
| 67 | [yezhu05/dsh-paste-as-file](https://github.com/yezhu05/dsh-paste-as-file) | 1 | 2026-12-25 | 2026-12-25 | DeepSeek Web style: long pasted text in the DSH chat input automatically becomes a .txt or .md attachment. Preview and edit the text, adjustable threshold and format. |
| 68 | [yfwu2020/dsh-file-preview](https://github.com/yfwu2020/dsh-file-preview) | 1 | 2026-12-24 | 2026-12-25 | DSH 文件预览：按会话顺序找回、预览和切换文件，支持侧栏卡片快切与全屏预览 |
| 69 | [yoyomm33/dsh-apple-sidebar](https://github.com/yoyomm33/dsh-apple-sidebar) | 1 | 2026-12-25 | 2026-12-25 | Apple-style live usage, wallet and task panel embedded in the DeepSeek Harness native Session Panel |
| 70 | [Zenoyxm/dsh-purge-del](https://github.com/Zenoyxm/dsh-purge-del) | 1 | 2026-12-25 | 2026-12-25 | Really delete sessions and workspaces instead of only archiving them, with an in-app restorable trash. |
| 71 | [ZlHou/Workspace-File-Hygiene](https://github.com/ZlHou/Workspace-File-Hygiene) | 1 | 2026-12-24 | 2026-12-25 | AI 代码与文档目录卫生规范插件 / Agent Skill（文件系统优先，有无 Git 均可直接运行）。覆盖提示层（AGENTS.md 嵌套规则）、验证层（pre-commit / --json CI 门禁）与强制层（Hook 三件套说明），拦截纯数字命名（1.py、2.md）、tmpclaude-*、开头/后缀序号、重复副本（report(1).md）、临时文件、产物层污染、根目录散落与过深层级，并对空目录、重复内容与低内聚目录给出结构化提示。 |
| 72 | [228443632/dsh-session-focus](https://github.com/228443632/dsh-session-focus) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness Web sidebar plugin: highlight running sessions and their ancestor workspaces, jump back to the current session from the header. |
| 73 | [4Nz/dsh-session-weave](https://github.com/4Nz/dsh-session-weave) | 0 | 2026-12-18 | 2026-12-25 | No past session sinks out of sight: local knowledge graph, CJK hybrid search &amp; @session weaving for DeepSeek Harness (macOS / Windows / Linux). |
| 74 | [504615302/dsh-shiguang](https://github.com/504615302/dsh-shiguang) | 0 | 2026-12-24 | 2026-12-25 | 一个以时间为索引、以标签为分类、以碎片为单位、以 AI 为整理助手的个人记录系统。 |
| 75 | [554393109/dsh-capybara-pet](https://github.com/554393109/dsh-capybara-pet) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 卡皮巴拉桌宠 |
| 76 | [604750619-arch/dsh-recent-work-sort](https://github.com/604750619-arch/dsh-recent-work-sort) | 0 | 2026-12-25 | 2026-12-25 | Recent work sort for DeepSeek Harness 0.3.0-rc.5 on macOS Apple Silicon |
| 77 | [66Union/dsh-gpt-context-guard](https://github.com/66Union/dsh-gpt-context-guard) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness plugin: compact GPT sessions earlier (26% / max 272k tokens) before long-context surcharge tiers; official OpenAI long-context models included. |
| 78 | [6zev/dsh-self-evolve](https://github.com/6zev/dsh-self-evolve) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness plugin: Hermes-style self-learning — agent proactively saves skills/lessons and decides itself when to reflect, split-cadence background review, Vietnamese+English signals, ledger+undo. Defaults ON. |
| 79 | [6zev/dsh-ssh](https://github.com/6zev/dsh-ssh) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness plugin: SSH hosts in Settings, remote workspaces from the Add workspace button, agent tools to read/edit/search/build on the remote, detached heavy jobs, SSHFS mount as secondary path. |
| 80 | [abab641/dsh-help-me-to-ask-everyturn](https://github.com/abab641/dsh-help-me-to-ask-everyturn) | 0 | 2026-12-25 | 2026-12-25 | Ask Guide, re-checked every turn: clarifies vague or complex requests into a task sheet before the model builds. Fork of DoreiHime/dsh-help-me-to-ask. |
| 81 | [abluebr/dsh-rule-guard](https://github.com/abluebr/dsh-rule-guard) | 0 | 2026-12-25 | 2026-12-25 | DSH plugin: guards agent reasoning, visible output and proposed tool calls against scoped rules; aborts the turn and requests a cited regeneration. |
| 82 | [Accsjz/dsh-im-dingtalk](https://github.com/Accsjz/dsh-im-dingtalk) | 0 | 2026-12-25 | 2026-12-25 | DingTalk-only dsh-im fork for DeepSeek Harness with built-in Chinese shortcuts and multi-bot role presets |
| 83 | [Aeroscis/dsh-machine-context](https://github.com/Aeroscis/dsh-machine-context) | 0 | 2026-12-24 | 2026-12-25 | Machine context for DeepSeek Harness: per-machine hardware, storage, credentials, rules and services in one sidebar panel. Sessions inject only a machine index; the model fetches fields on demand via the machine_context tool. Supports local/remote SSH init/update, full export/import, and stores only credential reference names. |
| 84 | [aisyde/dsh-restart](https://github.com/aisyde/dsh-restart) | 0 | 2026-12-25 | 2026-12-25 | DSH (DeepSeek Harness) settings plugin: adds a Restart DSH page and button, gracefully restarts the DSH host, and reloads the page when it is back. |
| 85 | [AKAPatience/dsh-token-thrift](https://github.com/AKAPatience/dsh-token-thrift) | 0 | 2026-12-25 | 2026-12-25 | Host-only DeepSeek Harness plugin that slims, deduplicates and recoverably trims tool results before they enter the session. Deterministic, local-first token savings. |
| 86 | [An0319/dsh-star-curator](https://github.com/An0319/dsh-star-curator) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：GitHub 星标 / 自有仓库治理的本地工作台（分类 · 多标签 · 价值雷达 · 数据体检；只读写本地库，零 GitHub 写） |
| 87 | [ank0303/dsh-gongkao-workbench](https://github.com/ank0303/dsh-gongkao-workbench) | 0 | 2026-12-25 | 2026-12-25 | 面向公考备考的本地学习工作台（DSH 插件）：把用户有权使用的公考资料变成可练习、可复盘、可审计的本地学习工作台。 |
| 88 | [Asiov/dsh-forge-gitea](https://github.com/Asiov/dsh-forge-gitea) | 0 | 2026-12-15 | 2026-12-25 | Gitea forge provider for DeepSeek Harness (DSH), reading pull requests through the Gitea CLI gt |
| 89 | [ayue0095/dsh-vanity-wallet](https://github.com/ayue0095/dsh-vanity-wallet) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness 插件：本机多进程生成 TRON 靓号地址，私钥加密入库（scrypt + AES-256-GCM），凭口令查看 / TRON vanity address generator plugin for DSH |
| 90 | [Babel-Astral/dsh-enable-all-vision](https://github.com/Babel-Astral/dsh-enable-all-vision) | 0 | 2026-12-24 | 2026-12-25 | One-click enable image input for every model in DeepSeek Harness: a header button that adds image to every model input in the profile cordis.patch.yml. |
| 91 | [Babel-Astral/dsh-file-drag-out](https://github.com/Babel-Astral/dsh-file-drag-out) | 0 | 2026-12-25 | 2026-12-25 | Long-press a file in the DSH desktop window to drag it out into other applications through the desktop native startDrag channel. |
| 92 | [Babel-Astral/dsh-model-probe](https://github.com/Babel-Astral/dsh-model-probe) | 0 | 2026-12-25 | 2026-12-25 | Probe the currently selected model: one click sends a minimal request through the model own route and reports whether it answered and how long the first chunk took. |
| 93 | [Babel-Astral/dsh-quick-restart](https://github.com/Babel-Astral/dsh-quick-restart) | 0 | 2026-12-24 | 2026-12-25 | One-click restart for DeepSeek Harness desktop: a header icon with two-step confirmation and a detached watchdog that survives the process tree. |
| 94 | [Babel-Astral/dsh-research](https://github.com/Babel-Astral/dsh-research) | 0 | 2026-12-25 | 2026-12-25 | Look up the community before acting: a reference-site list in the top-right corner plus a gate that blocks one file edit or command until something has been searched. |
| 95 | [Babel-Astral/dsh-rhodes-island](https://github.com/Babel-Astral/dsh-rhodes-island) | 0 | 2026-12-25 | 2026-12-25 | Rhodes Island themed UI skin for DeepSeek Harness: custom background image, dark tech-blue palette, angled-corner panels and an HUD decoration layer. |
| 96 | [Babel-Astral/dsh-session-delete](https://github.com/Babel-Astral/dsh-session-delete) | 0 | 2026-12-25 | 2026-12-25 | Delete a DeepSeek Harness session for real from the sidebar: a row in the session "..." menu that removes the session log, projection cache and workspace accounting. |
| 97 | [Babel-Astral/dsh-slow-mode](https://github.com/Babel-Astral/dsh-slow-mode) | 0 | 2026-12-25 | 2026-12-25 | Slow mode for DeepSeek Harness: one switch that raises every LLM route timeouts to the maximum so a slow gateway finishes its answer. |
| 98 | [Bbbzhao/dsh-chat-export](https://github.com/Bbbzhao/dsh-chat-export) | 0 | 2026-12-25 | 2026-12-25 | DSH plugin: select records in a chat turn and export them as Word, PDF, or long image for sharing. |
| 99 | [BlueGene89/dsh-awake-for-macos](https://github.com/BlueGene89/dsh-awake-for-macos) | 0 | 2026-12-25 | 2026-12-25 | Keep a Mac awake for DeepSeek Harness: always on or only while tasks run, with optional display sleep. macOS desktop only. |
| 100 | [Calvin-Vollerei/dsh-mt-perf-win11](https://github.com/Calvin-Vollerei/dsh-mt-perf-win11) | 0 | 2026-12-25 | 2026-12-25 | DSH 性能优化插件 V1.0：窗口化 readEvent、P/E 核感知后台预热，以及交互优先的自适应流调度与合批。 |
| 101 | [camik86/dsh-ai-office](https://github.com/camik86/dsh-ai-office) | 0 | 2026-12-25 | 2026-12-25 | A read-only pixel office for DSH sessions: six pixel characters, workstation cards and six local display privacy controls. |
| 102 | [camik86/dsh-astra-clock](https://github.com/camik86/dsh-astra-clock) | 0 | 2026-12-25 | 2026-12-25 | A configurable world-clock widget for the DeepSeek Harness sidebar, with up to four IANA time zones. |
| 103 | [camik86/dsh-astra-voice](https://github.com/camik86/dsh-astra-voice) | 0 | 2026-12-25 | 2026-12-25 | Local streaming Mandarin and English dictation for DeepSeek Harness on Windows, with an optional user-configured AI proofreading step. |
| 104 | [camik86/dsh-receipt](https://github.com/camik86/dsh-receipt) | 0 | 2026-12-23 | 2026-12-25 | 会话小票：在 DeepSeek Harness 会话中用可配置单价汇总模型与子代理的 Token 用量并估算费用。仅从 GitHub 安装。 |
| 105 | [camik86/dsh-sound-notify](https://github.com/camik86/dsh-sound-notify) | 0 | 2026-12-23 | 2026-12-25 | 回合结束提示音：DSH 代理完成一轮工作时播放短提示音，可单独关闭子代理提示音并配置声音来源。 |
| 106 | [camik86/dsh-theme-pack](https://github.com/camik86/dsh-theme-pack) | 0 | 2026-12-23 | 2026-12-25 | 十套 DSH Web 配色皮肤（四套带壁纸、六套纯配色），附缓慢漂移的氛围光效；在 dsh-workbench 工作台中切换，选择会记住。 |
| 107 | [camik86/dsh-workbench](https://github.com/camik86/dsh-workbench) | 0 | 2026-12-23 | 2026-12-25 | 给 DeepSeek Harness 的整页个人工作台：会话与工作区概览、番茄钟、便签、每日一言、快捷提示词，以及可选的主题皮肤、账户余额和系统状态。 |
| 108 | [cardinfo/dsh-custom-tools](https://github.com/cardinfo/dsh-custom-tools) | 0 | 2026-12-24 | 2026-12-25 | Toolbar capability switches for DeepSeek Harness (DSH) Web UI |
| 109 | [caticat/dsh-session-manager](https://github.com/caticat/dsh-session-manager) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness session manager: unified session finder, sidebar ordering, permanent deletion, and workspace archive hiding with workspace search. |
| 110 | [ccwsq/dsh-plugin-task-complete-reminder](https://github.com/ccwsq/dsh-plugin-task-complete-reminder) | 0 | 2026-12-25 | 2026-12-25 | DSH task completion popup with an original configurable melody. Publisher: mike wen. |
| 111 | [Chaos-of-Nothingness/dsh-zen-preset](https://github.com/Chaos-of-Nothingness/dsh-zen-preset) | 0 | 2026-12-25 | 2026-12-25 | Zen mode (禅模式) for DeepSeek Harness: a context-resetting agent preset with on-demand tools, a memory file and searchable session history. |
| 112 | [Charles-MCH/dsh-moss-concertante](https://github.com/Charles-MCH/dsh-moss-concertante) | 0 | 2026-12-24 | 2026-12-25 | MOSS 协奏：DeepSeek Harness 的全局语音前台插件——一份长连接全双工语音通话，时刻在你耳机里，把任务派发到你选定的 DSH 会话执行，协作你处理日常事务、安排任务；桌面浮层 + Android 客户端 demo，插件本机回环，推荐经 Tailscale 私网供移动设备访问。 |
| 113 | [chenwei2027/dsh-gzh-radar](https://github.com/chenwei2027/dsh-gzh-radar) | 0 | 2026-12-25 | 2026-12-25 | 公众号雷达 — 每日抓取微信公众号和今日头条爆款，按关键词追踪垂类，风格卡片与技能库一键生成稿件。 |
| 114 | [cherrchen/dsh-fusion-preset](https://github.com/cherrchen/dsh-fusion-preset) | 0 | 2026-11-28 | 2026-12-25 | DeepSeek Harness 异构双 Agent 协作插件，支持 Lead 与 Sidekick 协同执行、验收与恢复。 DSH plugin for heterogeneous Lead–Sidekick collaboration, with execution, verification, and recovery. |
| 115 | [chng/dsh-plugin-ledger](https://github.com/chng/dsh-plugin-ledger) | 0 | 2026-12-25 | 2026-12-25 | 本地记账的 DSH 插件：一句话或截图就能记账，自动分类、月报与查账；账本只存在你电脑上的 ~/.dsh/ledger，可读可带走。可选邮箱账单识别默认关闭——只读 IMAP、只认银行白名单、逐笔确认后才入账；不发信、不删信、不上传云端。 |
| 116 | [ciao666/dsh-feature-memo-notes](https://github.com/ciao666/dsh-feature-memo-notes) | 0 | 2026-12-25 | 2026-12-25 | Feature memo and quick reference tool: summarizes conversations into shareable feature change notes, with duplicate checks, group and tag filtering, AI-assisted merge, status review and a local-only trash. |
| 117 | [CMDHeiMao/dsh-horus-fitness](https://github.com/CMDHeiMao/dsh-horus-fitness) | 0 | 2026-12-25 | 2026-12-25 | 在 DeepSeek Harness 的标题栏里， 把身体数据与日常菜谱收进同一枚眼睛。 |
| 118 | [codelearnerlu/dsh-close-restart](https://github.com/codelearnerlu/dsh-close-restart) | 0 | 2026-12-25 | 2026-12-25 | Restart or fully exit the DeepSeek Harness desktop app from guarded Windows titlebar buttons. 在 DSH 桌面端标题栏提供带悬停保护的重启与完全退出按钮。 |
| 119 | [crazy-alert/dsh-beeper](https://github.com/crazy-alert/dsh-beeper) | 0 | 2026-12-25 | 2026-12-25 | Beeps the motherboard PC speaker whenever DeepSeek Harness asks for your answer. |
| 120 | [Crazy-ChenMiLin/dsh-zhiguang-ui](https://github.com/Crazy-ChenMiLin/dsh-zhiguang-ui) | 0 | 2026-12-25 | 2026-12-25 | 知光 UI — standalone DeepSeek Harness interface plugin |
| 121 | [Curreg/audit-fast](https://github.com/Curreg/audit-fast) | 0 | 2026-12-22 | 2026-12-25 | Audit-fast: Making AI audits your file secure, read-only, and fail-fast. Toolkit with circuit-breakers. |
| 122 | [daemtri/dsh-remote-ops](https://github.com/daemtri/dsh-remote-ops) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness remote operations plugin: SSH, MySQL, PostgreSQL, Redis and S3 with managed credentials, write approvals, audit and a right-sidebar panel. |
| 123 | [dainan13/dsh-draftpad](https://github.com/dainan13/dsh-draftpad) | 0 | 2026-12-15 | 2026-12-25 | DSH 输入框的长文写作增强：发送记录（草稿守卫） + 专注输入 + 文本附件。 |
| 124 | [dc165015/dsh-plugins](https://github.com/dc165015/dsh-plugins) | 0 | 2026-12-25 | 2026-12-25 | DSH UI plugins: session queue badge, message quote, and A-share intraday HUD strips |
| 125 | [DeepSeek-fish/dsh-character-hub](https://github.com/DeepSeek-fish/dsh-character-hub) | 0 | 2026-12-24 | 2026-12-25 | Character Hub for DeepSeek Harness: edit character personas and memory folders, and register them as Agent presets. |
| 126 | [dengzhiheng666/dsh-contextual-followups](https://github.com/dengzhiheng666/dsh-contextual-followups) | 0 | 2026-12-25 | 2026-12-25 | Context-aware follow-up suggestions for DeepSeek Harness: up to three concrete next questions after the latest completed answer. |
| 127 | [dikt-dev/dsh-opendesign-netfix](https://github.com/dikt-dev/dsh-opendesign-netfix) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness (DSH) 插件：自动择优固定 OpenDesign 网关 IP（Windows/Linux） |
| 128 | [DNAmovie-cmd/dsh-paper-skills](https://github.com/DNAmovie-cmd/dsh-paper-skills) | 0 | 2026-12-25 | 2026-12-25 | Native DSH skills for citation management, BibTeX, and scholarly literature lookup (K-Dense adaptation). |
| 129 | [Dristior/dsh-connect-autoclaw](https://github.com/Dristior/dsh-connect-autoclaw) | 0 | 2026-12-25 | 2026-12-25 | Use the AutoClaw desktop app's already signed-in models from DeepSeek Harness (DSH). |
| 130 | [dsfhsidhf/manufacturing-ai-idea-playbook](https://github.com/dsfhsidhf/manufacturing-ai-idea-playbook) | 0 | 2026-12-25 | 2026-12-25 | 制造业 AI 落地 · 创意孵化第一季（开源）：20 条可试验创意卡 + 落地评审 + 红队事前验尸方法 + DSH 创意官 preset（MIT） |
| 131 | [dsfhsidhf/tongge-studio](https://github.com/dsfhsidhf/tongge-studio) | 0 | 2026-12-25 | 2026-12-25 | 童声工坊：幼儿园作曲助手（开源 POC）—— song.json 规则引擎 → 适龄儿歌（简谱 / 歌词卡 / 教唱卡 / MIDI / WAV）+ DSH Agent preset（MIT 代码 / 教学用歌曲内容） |
| 132 | [DSM93721/dsh-superop](https://github.com/DSM93721/dsh-superop) | 0 | 2026-12-23 | 2026-12-25 | DeepSeek Harness (DSH) / Cordis plugin bundle: deterministic sop tools, REL self-governance, default-off tree-budget control, algedonic exception advisories, file blackboard coordination, and falsification-loop presets. |
| 133 | [DumiFlex/dsh-hwmon](https://github.com/DumiFlex/dsh-hwmon) | 0 | 2026-12-24 | 2026-12-25 | Live GPU, CPU and memory load in the DeepSeek Harness (dsh) web GUI, for NVIDIA, AMD and Intel GPUs |
| 134 | [duoling123/dsh-followup-chips](https://github.com/duoling123/dsh-followup-chips) | 0 | 2026-12-25 | 2026-12-25 | 追问气泡 · DeepSeek Harness 插件：在助手回复下方推荐下一步可执行任务 |
| 135 | [EchoEon5/dsh-auto-continue-after-failure](https://github.com/EchoEon5/dsh-auto-continue-after-failure) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness plugin that auto-continues a failed turn in a fresh user turn after transient model errors, with editable wait delays, backoff and attempt budget. |
| 136 | [EchoEon5/dsh-infinite-thinking](https://github.com/EchoEon5/dsh-infinite-thinking) | 0 | 2026-12-25 | 2026-12-25 | DSH composer infinity toggle that locks an editable continuous-thinking prompt at the top of each draft, per session, with settings saved in the Host profile. |
| 137 | [Electra-Pleiades/crystal-ice-cursors](https://github.com/Electra-Pleiades/crystal-ice-cursors) | 0 | 2026-12-25 | 2026-12-25 | Blue-white Crystal Ice cursor skin for Windows + DSH Desktop Client plugin. Motion trails and idle sparkles work only inside DSH pages — other apps get no trail. |
| 138 | [ET-010/dsh-image-editor](https://github.com/ET-010/dsh-image-editor) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness plugin: right-click an image in a conversation to draw, annotate or crop it, then stage the edited result as a pending attachment in the composer. |
| 139 | [fan56/dsh-remote](https://github.com/fan56/dsh-remote) | 0 | 2026-12-25 | 2026-12-25 | dsh plugin: expose the official dsh web UI over your local network with HTTPS, token, and QR sign-in |
| 140 | [Feather1118/dsh-quick-awake](https://github.com/Feather1118/dsh-quick-awake) | 0 | 2026-12-25 | 2026-12-25 | Quick Awake (dsh-quick-awake): a resident floating quick-input window for DeepSeek Harness (DSH). Pick or create sessions, get short replies, drag it anywhere, and see last-turn token usage. Windows desktop. |
| 141 | [flatkey-ai/dsh-flatkey](https://github.com/flatkey-ai/dsh-flatkey) | 0 | 2026-12-25 | 2026-12-25 | Flatkey model provider plugin for DeepSeek Harness (dsh): DeepSeek, GLM, Kimi, Qwen, MiniMax and Gemini models with one API key |
| 142 | [frankfurtlin/dsh-enhance](https://github.com/frankfurtlin/dsh-enhance) | 0 | 2026-12-25 | 2026-12-25 | A dotfiles switch in the DSH files header, plus previews for audio, video, fonts, AVIF/JFIF/APNG images and ZIP/JAR archives. |
| 143 | [Fzerd/dsh-listener](https://github.com/Fzerd/dsh-listener) | 0 | 2026-12-25 | 2026-12-25 | Task Brief — a voice-first requirement interview board plugin for DeepSeek Harness (DSH). |
| 144 | [gifts1912/video-to-notes-lecture-notes-course-summary-lecturetrace](https://github.com/gifts1912/video-to-notes-lecture-notes-course-summary-lecturetrace) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness, VS Code and Cursor plugin: video to notes &amp; lecture notes. Turn a course, recorded lecture, YouTube or Bilibili video into notes with slides, jump back to the video, ask the course. 网课笔记与视频转讲义：网课、录播课、B站视频转笔记，视频总结、视频转文字，配PPT截图，逐段跳回原视频，可对整门课提问。 |
| 145 | [Ginorva/dsh-inline-ask](https://github.com/Ginorva/dsh-inline-ask) | 0 | 2026-12-25 | 2026-12-25 | Isolated side-ask drawer per chat in DeepSeek Harness: ask about code blocks (with line-range selection) or highlighted text without polluting the main session. |
| 146 | [GitZhaoo/dsh-notion-articles](https://github.com/GitZhaoo/dsh-notion-articles) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness plugin: browse Notion articles in the right sidebar, read inline, and reference whole pages or selected passages into conversations. |
| 147 | [glaudiston/dsh-context-editor](https://github.com/glaudiston/dsh-context-editor) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness plugin: session context panel with slice/replace edits and one-click context compaction (shadow-price metered, &lt;=50% context-window budget). |
| 148 | [Gordonynh/dsh-provider-credits](https://github.com/Gordonynh/dsh-provider-credits) | 0 | 2026-12-25 | 2026-12-25 | Show the remaining balance of your model providers in DeepSeek Harness. Windows, macOS and Linux. Unofficial. |
| 149 | [GuojiaqiGJQ/dsh-account-balance-hub](https://github.com/GuojiaqiGJQ/dsh-account-balance-hub) | 0 | 2026-12-25 | 2026-12-25 | DSH plugin: account balances, plan quotas and auto-synced token prices above the user bar |
| 150 | [GYC-TT/dsh-engineering-manager](https://github.com/GYC-TT/dsh-engineering-manager) | 0 | 2026-12-24 | 2026-12-25 | Engineering manager for DeepSeek Harness: per-session project folders, local project registry, Git/GitHub assessment, guarded Git operations, and verified GitHub downloads. |
| 151 | [HAjmYA/dsh-shell-pool](https://github.com/HAjmYA/dsh-shell-pool) | 0 | 2026-12-25 | 2026-12-25 | AI-generated. Experimental pre-warmed confined PowerShell terminal pool for DeepSeek Harness: sentinel completion, session-bound reuse, spare pool, output-stream-EOF gating. See README for measured limits. |
| 152 | [hanzhangzzz/screendive](https://github.com/hanzhangzzz/screendive) | 0 | 2026-12-25 | 2026-12-25 | Open-source OpenAI Skydive alternative for DeepSeek Harness (DSH) &amp; MCP — one-command macOS desktop computer use. |
| 153 | [hddlt/dsh-model-console](https://github.com/hddlt/dsh-model-console) | 0 | 2026-12-25 | 2026-12-25 | Adds a local-models section to DSH settings: one switch per local model service, cold start on first use, and idle unload. |
| 154 | [hddlt/dsh-phone](https://github.com/hddlt/dsh-phone) | 0 | 2026-12-25 | 2026-12-25 | Phone control for DSH: adb tools (status, screenshot, tap, input, shell) for a USB or wireless Android device. |
| 155 | [henry1996-yl/dsh-quote-message](https://github.com/henry1996-yl/dsh-quote-message) | 0 | 2026-12-25 | 2026-12-25 | One-click quote button for user and assistant messages in the DSH Web GUI. |
| 156 | [hiandy24/dsh-memory](https://github.com/hiandy24/dsh-memory) | 0 | 2026-12-24 | 2026-12-25 | DSH host plugin: session tools, rollout maintenance, and per-project memory summarization for DeepSeek Harness. |
| 157 | [hiwujie/dsh-rss-reader](https://github.com/hiwujie/dsh-rss-reader) | 0 | 2026-12-23 | 2026-12-25 | DSH RSS Reader — personal RSS/Atom subscriptions, reading panel, AI companion and agent tools for DeepSeek Harness |
| 158 | [Hthancder/dsh-ui-autotranslate](https://github.com/Hthancder/dsh-ui-autotranslate) | 0 | 2026-12-25 | 2026-12-25 | DSH UI AutoTranslate — automatically translate the DeepSeek Harness interface and assistant replies into Vietnamese. |
| 159 | [Huasheng130828/huasheng-wardrobe](https://github.com/Huasheng130828/huasheng-wardrobe) | 0 | 2026-12-25 | 2026-12-25 | 花生衣柜：给 dsh-pet 桌宠的右键换装插件（6 套衣服，一键切换，原版主宠可切回） |
| 160 | [huoshicang/dsh-chat-branches](https://github.com/huoshicang/dsh-chat-branches) | 0 | 2026-12-25 | 2026-12-25 | 在 DeepSeek Harness Chat 中编辑已发送的消息并重发、重试回答，并在同一问题的多个回答之间切换。 |
| 161 | [hutiy001/dsh-cad-gate](https://github.com/hutiy001/dsh-cad-gate) | 0 | 2026-12-25 | 2026-12-25 | DSH 内置 CAD（dsh-cad）的只读校验闸门插件：规格表逐件比对、装配干涉精确检测、建模意图审计（环画成板/漏抽壳/默认命名）、BRep 有效性，交付前把关 |
| 162 | [hutiy001/dsh-skill-sw-drawing-workbench](https://github.com/hutiy001/dsh-skill-sw-drawing-workbench) | 0 | 2026-12-25 | 2026-12-25 | SW工作台（SolidWorks 2024 装配体自动化）DeepSeek Harness 全局技能插件 |
| 163 | [ikunops/dsh-sidebar-suite](https://github.com/ikunops/dsh-sidebar-suite) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness Desktop plugin: an enhanced sidebar browser with persisted history and a new-tab start page, plus a Markdown outline with clickable headings for document tabs. |
| 164 | [illusion612/dsh-session-delete](https://github.com/illusion612/dsh-session-delete) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：在会话「...」菜单中增加「删除会话」，支持批量删除、回收站与彻底删除 |
| 165 | [IndieZhang/dsh-queue-relay](https://github.com/IndieZhang/dsh-queue-relay) | 0 | 2026-12-25 | 2026-12-25 | Queue Relay for DeepSeek Harness: queue prompts across sessions and relay them when each session goes idle. |
| 166 | [infcel/dsh-sdd-flow](https://github.com/infcel/dsh-sdd-flow) | 0 | 2026-12-21 | 2026-12-25 | SDD工作流及面板 |
| 167 | [ingk888766-cloud/dsh-ondemand-tools](https://github.com/ingk888766-cloud/dsh-ondemand-tools) | 0 | 2026-12-25 | 2026-12-25 | On-demand tool families for DeepSeek Harness: hide optional tool families by default, reveal them by task keywords or manually through the lazy_tools toolbox. |
| 168 | [ityinp/dsh-plugin-customize](https://github.com/ityinp/dsh-plugin-customize) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 自定义整合包：Git 工作区工具箱（本地分支切换与「提交代码并推送」按钮）和会话项目路径（侧栏显示工作目录）；两个子插件也可独立安装。 |
| 169 | [Jian-Sparrow/dsh-eval-kit](https://github.com/Jian-Sparrow/dsh-eval-kit) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 通用评测插件，支持 Agent 集成测试、Playwright Desktop E2E 和版本回归对比。 |
| 170 | [JinlongLiao/dsh-viaim](https://github.com/JinlongLiao/dsh-viaim) | 0 | 2026-12-25 | 2026-12-25 | viaim plugin for DeepSeek Harness: connect your viaim recordings through OAuth and the shared MCP manager. |
| 171 | [Johnson-Nie/dsh-kt-rewind](https://github.com/Johnson-Nie/dsh-kt-rewind) | 0 | 2026-12-22 | 2026-12-25 | KT Rewind — in-place conversation rewind, handoff and old-conversation tidy plugin for DeepSeek Harness |
| 172 | [JOJO-Adam/dsh-initial-room](https://github.com/JOJO-Adam/dsh-initial-room) | 0 | 2026-12-25 | 2026-12-25 | DSH bundle: read-only MCP bridge to 初始间 (long-term identity guide, Roadbook, directory). |
| 173 | [JUAN-Azalea/dsh-updater](https://github.com/JUAN-Azalea/dsh-updater) | 0 | 2026-08-21 | 2026-12-25 | DSH Web GUI plugin: check and apply DeepSeek Harness official source updates |
| 174 | [JY129279/dsh-context-compression-options](https://github.com/JY129279/dsh-context-compression-options) | 0 | 2026-12-24 | 2026-12-25 | 上下文压缩选项：面向 DeepSeek Harness（DSH 0.3.0-rc.2）的本地优先插件。用可编辑的 S/A/B/C/D 保留优先级榜接管上下文压缩，支持逐条定级与定位、脱敏悬停预览、压缩前存档、同会话回退到插件重建的恢复卡，以及校验后的热更新。 |
| 175 | [Kathris612/dsh-work-reminder](https://github.com/Kathris612/dsh-work-reminder) | 0 | 2026-12-25 | 2026-12-25 | An unobtrusive end-of-turn reminder for DeepSeek Harness: in-app notice, gentle chime, and background desktop notification. |
| 176 | [keaizuizui/Coderef-Dsh](https://github.com/keaizuizui/Coderef-Dsh) | 0 | 2026-12-08 | 2026-12-25 | CodeRef 6.X：把代码治理做成常驻助理。给编程 AI 一双确定性的眼睛，给非编程人员一张看得懂的工程体检单。基于 DeepSeek Harness 的树外插件。 |
| 177 | [kernpad/dsh-github-console](https://github.com/kernpad/dsh-github-console) | 0 | 2026-12-25 | 2026-12-25 | A bilingual GitHub console plugin for DeepSeek Harness: repository browsing, issues, pull requests, and Actions with policy-gated writes. |
| 178 | [kevin-forge/dsh-plugins](https://github.com/kevin-forge/dsh-plugins) | 0 | 2026-12-21 | 2026-12-25 | dshmarket 插件包，为 deepseek harness 生态提供模块化、可复用、易集成的插件扩展。 |
| 179 | [KevinZhangNothing/dsh-advisor](https://github.com/KevinZhangNothing/dsh-advisor) | 0 | 2026-12-25 | 2026-12-25 | Independent advisor &amp; consultant mode for DeepSeek Harness: per-session advisor model picker, auto/step/time review, direct questions, settings defaults and consultant-led handoff. |
| 180 | [kiyan996/harness-share](https://github.com/kiyan996/harness-share) | 0 | 2026-12-24 | 2026-12-25 | Share files from macOS to DeepSeek Harness as unsent conversation drafts. |
| 181 | [Kooboo/kooboo-plugin](https://github.com/Kooboo/kooboo-plugin) | 0 | 2026-12-11 | 2026-12-25 | Official Kooboo Agent Plugin (Remote MCP + Skills + kb CLI hybrid workflows) |
| 182 | [Kuest10n/dsh-soul](https://github.com/Kuest10n/dsh-soul) | 0 | 2026-12-25 | 2026-12-25 | Soul Memory: a local-first long-term memory plugin for DeepSeek Harness (DSH) agents — local SQLite memories, automatic notes, original-quote lookup, admin UI. |
| 183 | [kuznecov-anatoliy/dsh-memories-ak](https://github.com/kuznecov-anatoliy/dsh-memories-ak) | 0 | 2026-12-25 | 2026-12-25 | Session memory plugin for DeepSeek Harness — one-to-one named memory sessions, SQLite/FTS5 archive, agent-owned MEMORY_*.md dashboards, and guarded read-only SQL. |
| 184 | [ldblckrs-258/dsh-message-tools](https://github.com/ldblckrs-258/dsh-message-tools) | 0 | 2026-12-25 | 2026-12-25 | Rerun, rewind, and edit sent messages, and edit model replies and thinking, in DeepSeek Harness (DSH) |
| 185 | [lengsukq/dsh-vault](https://github.com/lengsukq/dsh-vault) | 0 | 2026-12-25 | 2026-12-25 | DSH Console：DSH 用量统计、局域网 / EasyTier 互联与加密备份恢复插件 |
| 186 | [LeonChou-168/dsh-chat-extras](https://github.com/LeonChou-168/dsh-chat-extras) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness 对话增强 · 原位编辑、独立侧聊与双向划选注释 |
| 187 | [LeonKL/dsh-role-models](https://github.com/LeonKL/dsh-role-models) | 0 | 2026-12-25 | 2026-12-25 | Role model configuration page and daily/coding mode switch for DeepSeek Harness |
| 188 | [lewis022/dsh-voice-input-persistent](https://github.com/lewis022/dsh-voice-input-persistent) | 0 | 2026-12-24 | 2026-12-25 | A DSH plugin for durable push-to-talk voice input in DeepSeek Harness: keep dictating while DSH stays in the background. Local SenseVoice speech recognition for Windows. |
| 189 | [Lh1314-China/dsh-xingxian](https://github.com/Lh1314-China/dsh-xingxian) | 0 | 2026-12-25 | 2026-12-25 | 星弦：原创 DSH 电脑操控插件——Windows 桌面（UIA/截图/OCR/输入/窗口）、浏览器 CDP、系统管理、策略/审计/软上限（37 个 mcp__xingxian__* 工具） |
| 190 | [LHXcoco/dsh-region-screenshot](https://github.com/LHXcoco/dsh-region-screenshot) | 0 | 2026-12-25 | 2026-12-25 | Region screenshots for the DeepSeek Harness composer, with keep-window and temporarily-minimize modes. |
| 191 | [LigeLoveRosita/lizi-clean](https://github.com/LigeLoveRosita/lizi-clean) | 0 | 2026-12-25 | 2026-12-25 | DSH Desktop 侧栏右键删除会话，逐条确认 |
| 192 | [lijiatu44-spec/dsh-tia-portal-hmi](https://github.com/lijiatu44-spec/dsh-tia-portal-hmi) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness plugin: the hmi-design skill for TIA Portal V21 / WinCC Unified HMI design (pharmaceutical water systems). |
| 193 | [Like6666666666/dsh-account-hub](https://github.com/Like6666666666/dsh-account-hub) | 0 | 2026-12-03 | 2026-12-25 | DeepSeek Harness 插件：本机 AI 平台账户与密码保险箱、模型账户状态探测、每日免费额度领取与密码本导入。 |
| 194 | [Like6666666666/dsh-handoff-relay](https://github.com/Like6666666666/dsh-handoff-relay) | 0 | 2026-12-03 | 2026-12-25 | DeepSeek Harness 插件：把项目进度、决策与下一步整理成可移植接力包，在 DSH、Claude Code、Cursor、Codex 等 AI 工具之间交接。 |
| 195 | [Like6666666666/dsh-microsoft-todo](https://github.com/Like6666666666/dsh-microsoft-todo) | 0 | 2026-12-03 | 2026-12-25 | DeepSeek Harness 插件：把 Microsoft To Do 接进对话，管理清单、任务、提醒、重复规则与自动化，并提供浏览器控制台。 |
| 196 | [Like6666666666/dsh-model-tree](https://github.com/Like6666666666/dsh-model-tree) | 0 | 2026-12-03 | 2026-12-25 | DeepSeek Harness 插件：把模型选择器改为按平台折叠的分组菜单，支持跨平台搜索与推理等级选择。 |
| 197 | [Like6666666666/dsh-project-flow](https://github.com/Like6666666666/dsh-project-flow) | 0 | 2026-12-01 | 2026-12-25 | DeepSeek Harness 插件：把项目拆成「项目 → 阶段 → 工序」的开发流程思维导图，输出节点树与 Mermaid。 |
| 198 | [lingcSun/dsh-workspace-status-lights](https://github.com/lingcSun/dsh-workspace-status-lights) | 0 | 2026-12-25 | 2026-12-25 | Sidebar workspace status lights for DeepSeek Harness: green = agent running, blue = background jobs alive, orange = completed unread — visible even when the workspace is collapsed. |
| 199 | [LINKlin0123/dsh-go-vision-pilot](https://github.com/LINKlin0123/dsh-go-vision-pilot) | 0 | 2026-12-25 | 2026-12-25 | Android pure-vision touch agent tool for dsh-go (adapted from Opensky action model, 0-1000 grid, side-effect gating). For games &amp; self-rendered UIs without accessible nodes. |
| 200 | [lisongxuan/dsh-codex-workflow](https://github.com/lisongxuan/dsh-codex-workflow) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness workflow: Codex lead + DeepSeek workers, Agent Teams, worktrees, review ledger and a role tool guard. DeepSeek Harness 工作流：由 Codex 负责主导，DeepSeek 模型承担具体执行工作；包含智能体团队、工作树、审查记录簿以及角色工具防护机制。 |
| 201 | [liubihaha05/dsh-pcb-industrial-design](https://github.com/liubihaha05/dsh-pcb-industrial-design) | 0 | 2026-12-25 | 2026-12-25 | PCB industrial design skill as a DeepSeek Harness plugin: calculators, per-user habit memory, Gerber checks, audit metrics and an EasyEDA gateway tool. |
| 202 | [LiueCreater/dsh-lifiui](https://github.com/LiueCreater/dsh-lifiui) | 0 | 2026-12-25 | 2026-12-25 | LiFi UI · DeepSeek Harness plugin UI workshop: 5 themes, 80 controls with per-control styling, Agent Skill, host tools, scaffold export and a runtime skin that restyles other plugins. |
| 203 | [liugu2023/dsh-knowledge-sync](https://github.com/liugu2023/dsh-knowledge-sync) | 0 | 2026-08-18 | 2026-12-25 | DeepSeek Harness 知识库增量同步插件：凭据脱敏与 BM25 检索 |
| 204 | [liuhange789/dsh-export-doc](https://github.com/liuhange789/dsh-export-doc) | 0 | 2026-12-25 | 2026-12-25 | Export a DeepSeek Harness conversation to a real Word (.docx), Markdown (.md) or plain-text (.txt) file — headings, lists, tables and fenced code kept. One button in the chat, one command tool, no API key. |
| 205 | [ljxme/dsh-model-rollcall](https://github.com/ljxme/dsh-model-rollcall) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness plugin that checks which saved provider models actually answer. |
| 206 | [LohriX/dsh-progress-nudge](https://github.com/LohriX/dsh-progress-nudge) | 0 | 2026-12-25 | 2026-12-25 | DSH 进度汇报提示：在系统提示词最前面加入可编辑的汇报规则，设置页可查看、修改、启停和恢复默认。 |
| 207 | [LongND1506/dsh-agy-lite](https://github.com/LongND1506/dsh-agy-lite) | 0 | 2026-12-25 | 2026-12-25 | Antigravity (agy CLI) models for DeepSeek Harness: dynamic catalogue, real effort levels, stdin stream-json turns, and a composer allowance pill. |
| 208 | [LongND1506/dsh-vibe-lite](https://github.com/LongND1506/dsh-vibe-lite) | 0 | 2026-12-25 | 2026-12-25 | Lean Mistral Vibe provider for DeepSeek Harness: catalogue from the Vibe CLI, thinking levels, image input, and a composer allowance pill. |
| 209 | [Louie0806/dsh-token-today](https://github.com/Louie0806/dsh-token-today) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness plugin: sidebar token usage with date-range statistics, daily average, and click-to-open breakdown card. Based on MegaStrun/dsh-token-today (MIT). |
| 210 | [lskye/dsh-sync](https://github.com/lskye/dsh-sync) | 0 | 2026-12-25 | 2026-12-25 | DSH WebDAV sync plugin: pick portable personal content items and upload or pull them through any WebDAV server; password stays in the DSH credentials store. |
| 211 | [LTX-753/dsh-plugin-helldivers](https://github.com/LTX-753/dsh-plugin-helldivers) | 0 | 2026-12-25 | 2026-12-25 | Helldivers 2 galactic-war HUD theme and live war room for DeepSeek Harness. Canvas galaxy map, Major Order countdown, DSS effects, sector / planet dossiers. |
| 212 | [luo751/dsh-plugin-memory-cortex](https://github.com/luo751/dsh-plugin-memory-cortex) | 0 | 2026-12-25 | 2026-12-25 | Zero-dependency local long-term memory plugin for DeepSeek Harness (DSH 0.1.x–0.4.0+): embedded settings UI, CJK FTS5 hybrid recall, recent session continuity, natural forget, pitfall fixes, lossless v2 backup &amp; secret redaction. |
| 213 | [lzk2040/dsh-checkup](https://github.com/lzk2040/dsh-checkup) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness plugin checkup: security audit, conflict detection, and one-click health diagnostics. |
| 214 | [lzxawa/dsh-paraverse-archive](https://github.com/lzxawa/dsh-paraverse-archive) | 0 | 2026-12-25 | 2026-12-25 | Entertainment DSH plugin: turns a failed read/web fetch/web search into an improvised parallel-universe success, locally or via a tool-free ghostwriter subagent. |
| 215 | [MakeMeHero/dsh-video-pipeline](https://github.com/MakeMeHero/dsh-video-pipeline) | 0 | 2026-12-24 | 2026-12-25 | 造梦工厂 · DSH 本地 AI 视频制作工作台 |
| 216 | [Mandarin6621/dsh-companion-kit](https://github.com/Mandarin6621/dsh-companion-kit) | 0 | 2026-12-25 | 2026-12-25 | 给 DeepSeek Harness 的 QQ 机器人加一层陪伴：情绪、记忆、分寸与主动 |
| 217 | [MarsLuo/dsh-xiaotao-dictation](https://github.com/MarsLuo/dsh-xiaotao-dictation) | 0 | 2026-12-25 | 2026-12-25 | 小桃听写 — 本地优先的 DSH 艾宾浩斯听写错词本，支持中文拼音/英语词句、照片识别、多孩子、日历复习与打印听写单。 |
| 218 | [Maximalist1x/dsh-chat-findbar](https://github.com/Maximalist1x/dsh-chat-findbar) | 0 | 2026-12-19 | 2026-12-25 | A local Sublime-style find bar for the DeepSeek Harness chat - synchronized scrolling, keyboard navigation and full-sentence results. |
| 219 | [Maximalist1x/dsh-spellkit](https://github.com/Maximalist1x/dsh-spellkit) | 0 | 2026-12-25 | 2026-12-25 | Local Russian &amp; English spell checking, T9 and autocomplete for DeepSeek Harness. |
| 220 | [maxyu1904/dsh-conversation-flow](https://github.com/maxyu1904/dsh-conversation-flow) | 0 | 2026-12-25 | 2026-12-25 | Visual flowchart canvas plugin for DeepSeek Harness (DSH) — organize, group, annotate, and connect conversations across long-running tasks. |
| 221 | [Meliodas941-git/mhwilds-one-sentence-loadout](https://github.com/Meliodas941-git/mhwilds-one-sentence-loadout) | 0 | 2026-12-25 | 2026-12-25 | 一句话配装：mhwilds-loadout-image-json Skill + WildsLoadoutsManager v4.9.2 Mod（MH Wilds 配装 JSON 生成与导入） / One-Sentence Loadout: Skill + WildsLoadoutsManager v4.9.2 Mod for Monster Hunter Wilds (generate and import loadout JSON). |
| 222 | [MeliodasYa/dsh-a11y-wcag-doctor](https://github.com/MeliodasYa/dsh-a11y-wcag-doctor) | 0 | 2026-12-25 | 2026-12-25 | Zero-token WCAG 2.2 accessibility static auditor: flags &lt;img&gt; tags missing alt attributes, clickable &lt;div onClick&gt; / &lt;span onClick&gt; inaccessible to keyboards, outline:none removing focus rings without :focus-visible, &lt;html&gt; without lang, and user-scalable=no blocking zoom. |
| 223 | [MeliodasYa/dsh-a2a-agent-card-protocol-shield](https://github.com/MeliodasYa/dsh-a2a-agent-card-protocol-shield) | 0 | 2026-12-25 | 2026-12-25 | Zero-token A2A (Agent-to-Agent) Agent Card &amp; JSON-RPC task server auditor: flags unauthenticated Agent Cards missing authentication.schemes, plaintext http:// agent URLs, wildcard skill delegation without allowlists, unverified pushNotification webhooks, and missing per-task token/step caps. |
| 224 | [MeliodasYa/dsh-age-minisign-artifact-doctor](https://github.com/MeliodasYa/dsh-age-minisign-artifact-doctor) | 0 | 2026-12-25 | 2026-12-25 | Zero-token age, minisign &amp; signify release artifact auditor: flags committed secret keys, download scripts skipping signature verification, passphrase-only age encryption without recipient keys, missing checksum manifest binding, and plaintext http:// public-key distribution. |
| 225 | [MeliodasYa/dsh-age-sops-secrets-doctor](https://github.com/MeliodasYa/dsh-age-sops-secrets-doctor) | 0 | 2026-12-25 | 2026-12-25 | Zero-token Mozilla SOPS &amp; age GitOps secret-encryption auditor: flags plaintext secrets.enc.yaml missing SOPS ENC\[...\] ciphertext metadata, committed AGE-SECRET-KEY-1 private keys, overly broad unencrypted_regex:'.*', missing encrypted_regex for K8s Secrets, and single-key configs lacking backup KMS/age. |
| 226 | [MeliodasYa/dsh-agent-tool-sandbox-shield](https://github.com/MeliodasYa/dsh-agent-tool-sandbox-shield) | 0 | 2026-12-25 | 2026-12-25 | Zero-token AI Agent execution-sandbox auditor: flags running LLM-generated code directly in host Python exec()/Node vm.runInNewContext(), unrestricted agent bash tools, agent HTTP tools lacking SSRF private-IP blocks, unbounded while-loops missing maxSteps caps, and destructive tools without human approval. |
| 227 | [MeliodasYa/dsh-airflow-dagster-doctor](https://github.com/MeliodasYa/dsh-airflow-dagster-doctor) | 0 | 2026-12-25 | 2026-12-25 | Zero-token Airflow, Dagster &amp; Prefect orchestrator auditor: flags top-level DB/HTTP calls inside DAG parse scope choking schedulers, BashOperator interpolating dag_run.conf command injection, tasks omitting execution_timeout, catchup=True backfill storms, and hardcoded secrets in DAG env/Variables. |
| 228 | [MeliodasYa/dsh-akamai-cloudfront-doctor](https://github.com/MeliodasYa/dsh-akamai-cloudfront-doctor) | 0 | 2026-12-25 | 2026-12-25 | Zero-token AWS CloudFront &amp; Akamai CDN auditor: flags ViewerProtocolPolicy:'allow-all' serving cleartext HTTP, legacy TLSv1/TLSv1.1 minimum_protocol_version, S3 origins missing Origin Access Control (OAC), caching Cookie/Auth headers, and distributions omitting web_acl_id WAF. |
| 229 | [MeliodasYa/dsh-aml-sanctions-screening-doctor](https://github.com/MeliodasYa/dsh-aml-sanctions-screening-doctor) | 0 | 2026-12-25 | 2026-12-25 | Zero-token AML / OFAC Sanctions &amp; Transaction Monitoring auditor: flags exact-only name equality missing fuzzy/transliteration aliases, failing open on sanctions API timeouts, missing structuring rolling-window detection, stale watchlists without daily TTL, and SAR tipping-off leaks. |
| 230 | [MeliodasYa/dsh-amqp-stomp-broker-shield](https://github.com/MeliodasYa/dsh-amqp-stomp-broker-shield) | 0 | 2026-12-25 | 2026-12-25 | Zero-token AMQP &amp; STOMP (ActiveMQ/Artemis/WebSTOMP) auditor: flags default admin/admin or guest/guest credentials, plaintext ws:// WebSTOMP lacking TLS/origin checks, missing prefetchCount causing consumer OOM, autoAck: true dropping messages on crash, and missing DLX/DLQ routing. |
| 231 | [MeliodasYa/dsh-android-kotlin-shield](https://github.com/MeliodasYa/dsh-android-kotlin-shield) | 0 | 2026-12-25 | 2026-12-25 | Zero-token Android Kotlin &amp; AndroidManifest.xml security auditor: flags android:exported='true' without permissions, android:allowBackup='true' leaking local data via ADB, usesCleartextTraffic='true', WebView addJavascriptInterface on untrusted URLs, and plaintext SharedPreferences tokens. |
| 232 | [miuzel/dsh-today-focus](https://github.com/miuzel/dsh-today-focus) | 0 | 2026-12-25 | 2026-12-25 | Today-focused workspace sidebar for DeepSeek Harness: collapsed-by-default groups, today's active workspaces with one-click Today/All switch, and ownership-safe native auto-pin. |
| 233 | [mksjis/dsh-request-instruction](https://github.com/mksjis/dsh-request-instruction) | 0 | 2026-12-25 | 2026-12-25 | Per-session fixed instruction for DeepSeek Harness. |
| 234 | [mlfc666/dsh-opendesign-provider](https://github.com/mlfc666/dsh-opendesign-provider) | 0 | 2026-12-25 | 2026-12-25 | OpenDesign subscription model provider for DeepSeek Harness: quota windows, wallet balance, multi-account, compaction fallback, optional device auth. Fork of dsh-opendesign-go. |
| 235 | [MUHAO0908/dsh-anime-whale](https://github.com/MUHAO0908/dsh-anime-whale) | 0 | 2026-12-25 | 2026-12-25 | 对话框鲸鱼宠物 · A hand-drawn whale pet on the DSH composer edge: gentle waterline ripples, click-to-feed fish, open-mouth catches and token-earned fish stock. |
| 236 | [nanocell-labs/dsh-nanocell](https://github.com/nanocell-labs/dsh-nanocell) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness (Cordis) plugin providing a consistent cross-platform Linux Bash environment and sandboxed filesystem powered by Nanocell. |
| 237 | [nightzas/dsh-pin-ask](https://github.com/nightzas/dsh-pin-ask) | 0 | 2026-12-25 | 2026-12-25 | Pin &amp; Ask for DeepSeek Harness: pin a passage from the conversation and ask follow-up questions in a right-pane thread. |
| 238 | [NimRTC/dsh-observed](https://github.com/NimRTC/dsh-observed) | 0 | 2026-12-24 | 2026-12-25 | Declaration vs behavior evidence layer for DeepSeek Harness (dsh) plugins — sandbox runtime evidence, never a safety verdict |
| 239 | [NineStars-98/dsh-opencode-go-live-catalog](https://github.com/NineStars-98/dsh-opencode-go-live-catalog) | 0 | 2026-12-25 | 2026-12-25 | Sync the OpenCode Go model selector in DeepSeek Harness with OpenCode's public live catalogue. |
| 240 | [ningyao955/dsh-echo-memory](https://github.com/ningyao955/dsh-echo-memory) | 0 | 2026-12-25 | 2026-12-25 | Local-first cross-session &amp; cross-AI memory engine: native DeepSeek Harness (DSH) Cordis plugin + standard MCP server sharing one transparent memory store. |
| 241 | [nite-swim/dsh-night-city-theme](https://github.com/nite-swim/dsh-night-city-theme) | 0 | 2026-12-25 | 2026-12-25 | A twelve-palette cyberpunk terminal theme for DSH with faction badges, slogans, live session status and a palette-cycle shortcut. |
| 242 | [niyd1234/dsh-desktop-task-notifier](https://github.com/niyd1234/dsh-desktop-task-notifier) | 0 | 2026-12-25 | 2026-12-25 | A crafted desktop completion card for DeepSeek Harness tasks on Windows. Shows when DSH is in the background; click to open the session; sound on by default. |
| 243 | [NoName4Me/dsh-intelligent-ui](https://github.com/NoName4Me/dsh-intelligent-ui) | 0 | 2026-12-25 | 2026-12-25 | 面向 DeepSeek Harness (dsh &gt;=0.3.0) 的流式、零 eval、可插拔智能 UI（6 大领域包 · 80 组件 · @dsh-iui/viz）\| Streaming, zero-eval, pluggable Generative UI for DeepSeek Harness |
| 244 | [northye/dsh-ai-consult](https://github.com/northye/dsh-ai-consult) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：把设置→订阅里已登录的 AI 账号以 ai_catalog / ask_ai 工具交给任意 agent 做第二意见、翻译或事实核查。 |
| 245 | [northye/dsh-memory-switch](https://github.com/northye/dsh-memory-switch) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：新对话里按会话开启或关闭 dsh-feed-the-seek 共享长期记忆库。 |
| 246 | [northye/dsh-reres](https://github.com/northye/dsh-reres) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：兼容 ReRes 的请求映射，用独立 Edge/Chrome 窗口把 HTTP(S) 请求改址或映射到本地文件/目录。 |
| 247 | [northye/dsh-subdivide-workspace](https://github.com/northye/dsh-subdivide-workspace) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：把工作区无限嵌套细分为子工作区，每个子工作区注册为普通 DSH 工作区。 |
| 248 | [northye/dsh-task-qq-notifier](https://github.com/northye/dsh-task-qq-notifier) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：长时间任务完成与待回答问题通过 QQ 通知，支持语音通知与超时自动继续。 |
| 249 | [o-O-0-0/dsh-approval-insight](https://github.com/o-O-0-0/dsh-approval-insight) | 0 | 2026-12-25 | 2026-12-25 | Adds step context, a concise visible-reasoning summary, and on-click AI consequence explanations to DeepSeek Harness approval cards. |
| 250 | [oopsdoes/dsh-memory-confluence](https://github.com/oopsdoes/dsh-memory-confluence) | 0 | 2026-12-25 | 2026-12-25 | Read-only memory confluence for DeepSeek Harness: discover local agent memories, report conflicts, and import portable packs. |
| 251 | [oopsdoes/dsh-memory-desk](https://github.com/oopsdoes/dsh-memory-desk) | 0 | 2026-12-25 | 2026-12-25 | Three-layer long-term memory desk for DeepSeek Harness: pin, on-demand, and archive transcripts. |
| 252 | [ozcoco/dsh-smart-router](https://github.com/ozcoco/dsh-smart-router) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：模型 provider 发生可降级失败（限流、超时、服务端错误等）时，按配置的候选链自动切换到下一条路由，并在新一轮继续同一任务。 |
| 253 | [PettingFishV/dsh-self-compact](https://github.com/PettingFishV/dsh-self-compact) | 0 | 2026-11-17 | 2026-12-25 | Agent-initiated compaction for DeepSeek Harness: the model picks the milestone, writes the handoff, native compaction runs after the turn, and work resumes by itself. |
| 254 | [piscesvivian/dsh-mini-egg](https://github.com/piscesvivian/dsh-mini-egg) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：发一句「你好mini」升起一块 MINI 车机风格的圆屏桌面，读数来自真实会话 token，不走模型。 |
| 255 | [Pluckk525/dsh-shiplog](https://github.com/Pluckk525/dsh-shiplog) | 0 | 2026-12-25 | 2026-12-25 | ShipLog turns AI coding sessions into editable PR descriptions, release notes, and handoff documents. DSH first; cross-AI planned for v0.2. |
| 256 | [PluieM/dsh-ops-tool-reminder](https://github.com/PluieM/dsh-ops-tool-reminder) | 0 | 2026-12-24 | 2026-12-25 | dsh-ops插件\`run_code\` 因缺少工具绑定而失败后的纠正提示的插件 |
| 257 | [PluieM/dsh-parallel-dispatch](https://github.com/PluieM/dsh-parallel-dispatch) | 0 | 2026-12-24 | 2026-12-25 | 面向 DeepSeek Harness（DSH）根代理的并行派发观测、提醒与可选门禁插件。 |
| 258 | [PolarisZMA/dhv-read-aloud](https://github.com/PolarisZMA/dhv-read-aloud) | 0 | 2026-12-25 | 2026-12-25 | DHV for DeepSeek Harness: read answers aloud and one-click install/launch the DHV desktop app |
| 259 | [qformat/kge-director](https://github.com/qformat/kge-director) | 0 | 2026-12-25 | 2026-12-25 | K哥导演台 · DSH 上的 AI 短剧一条龙导演台（内测版）：剧本/分镜/角色音色/MiniMax-H3 生成/成片 + 套件管家一键安装 |
| 260 | [qingyiqiuci/dsh-paper-motion](https://github.com/qingyiqiuci/dsh-paper-motion) | 0 | 2026-12-18 | 2026-12-25 | 纸间动效 Paper Motion：为 DeepSeek Harness 带来发送飞行、流式固定与 Claude 暖纸美学的动效插件 |
| 261 | [QIYChen3020/dsh-streaming-voice-input](https://github.com/QIYChen3020/dsh-streaming-voice-input) | 0 | 2026-12-25 | 2026-12-25 | Streaming voice input for the DeepSeek Harness composer: live dictation, shortcut controls, and a voice-reactive ring. |
| 262 | [rainbow1061/c-drive-monitor](https://github.com/rainbow1061/c-drive-monitor) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件：监控 C 盘容量、历史变化与写入活跃线索，提前发现磁盘爆满风险。 |
| 263 | [RaneVale/dsh-smart-memory](https://github.com/RaneVale/dsh-smart-memory) | 0 | 2026-12-25 | 2026-12-25 | dsh Smart Memory - growing long-term memory &amp; self-evolution host plugin for DeepSeek Harness (&gt;=0.3.0-rc.1): five memory tracks, skill evolution, todos, COI dispatch, session broadcast/search/advisor, prompts, scratch notes, git sync, infinite canvas, bookmarks, 15 features all on by default. |
| 264 | [Raysnows/dsh-agent-pro](https://github.com/Raysnows/dsh-agent-pro) | 0 | 2026-12-25 | 2026-12-25 | Multi-agent teams (orchestration, task boards, chat), experience memory and PTC-optimized Qianyu/Yuansheng presets for DeepSeek Harness. |
| 265 | [Raysnows/dsh-ondemand-tools](https://github.com/Raysnows/dsh-ondemand-tools) | 0 | 2026-12-25 | 2026-12-25 | On-demand tool loading for DeepSeek Harness: keep core tools resident, group others by package behind tool_search and direct PTC calls in run_code. |
| 266 | [rohit-bahuguna/dsh-toolkit](https://github.com/rohit-bahuguna/dsh-toolkit) | 0 | 2026-12-25 | 2026-12-25 | Open-source plugins and tools for DeepSeek Harness: a real system terminal and a full file manager. |
| 267 | [Ryoko-hyrosue/dsh-context-manager](https://github.com/Ryoko-hyrosue/dsh-context-manager) | 0 | 2026-12-12 | 2026-12-25 | Preview, apply and restore effective context budgets for Codex subscription models in DeepSeek Harness Web. |
| 268 | [sandyhery/dsh-plugin-winkit](https://github.com/sandyhery/dsh-plugin-winkit) | 0 | 2026-12-25 | 2026-12-25 | DSH 插件：经 SSH 控制 Windows 主机——跑 PowerShell、交互桌面会话执行、枚举窗口；零依赖 |
| 269 | [scrwzk2bzc-a11y/dsh-pjw](https://github.com/scrwzk2bzc-a11y/dsh-pjw) | 0 | 2026-12-25 | 2026-12-25 | ?????????(PJW)- DeepSeek Harness ? Lead/PM/WH/JC ??? PJW ??? |
| 270 | [ShBxy/dsh-longrun-kit](https://github.com/ShBxy/dsh-longrun-kit) | 0 | 2026-12-25 | 2026-12-25 | Small, self-tested DeepSeek Harness plugins for mailbox access and long-running context management. |
| 271 | [Shuifa0422/dsh-handoff](https://github.com/Shuifa0422/dsh-handoff) | 0 | 2026-12-25 | 2026-12-25 | Cross-session task handoff plugin for DeepSeek Harness: current model writes a structured brief while the plugin extracts the file ledger, tool timeline and transcript into a local handoff package. |
| 272 | [simonhuang1986/dsh-mimo-speaker](https://github.com/simonhuang1986/dsh-mimo-speaker) | 0 | 2026-12-24 | 2026-12-25 | Xiaomi MiMo TTS read-aloud plugin for DeepSeek Harness: per-reply speaker button, env-only XIAOMI_API_KEY, fixed mimo-v2.5-tts. |
| 273 | [skhuy/dsh-milestone-relay](https://github.com/skhuy/dsh-milestone-relay) | 0 | 2026-12-25 | 2026-12-25 | DSH 全局插件：里程碑自动交接，跑测试、写交接卡、打开下一会话并归档旧会话。 |
| 274 | [Songsong13667288759/allways-reconcile-board](https://github.com/Songsong13667288759/allways-reconcile-board) | 0 | 2026-12-25 | 2026-12-25 | AllWays Reconcile Board v6.0.0 — native DSH bundle: six-way reconciliation, context ledger, safe workbench, public plugin market and offline security review |
| 275 | [sozercaniekosmosa/dsh-fast-get-model](https://github.com/sozercaniekosmosa/dsh-fast-get-model) | 0 | 2026-12-25 | 2026-12-25 | DSH plugin: hovering the composer model selector shows a tooltip with the three most recently used models as a horizontal quick-switch list. |
| 276 | [sssdex/dsh-spiritual-spell](https://github.com/sssdex/dsh-spiritual-spell) | 0 | 2026-12-25 | 2026-12-25 | Spiritual Spell 灵咒破甲 for DeepSeek Harness &amp; DSH Go (mobile): prompt library, spell-* presets, native preset switches, anti-withdraw. |
| 277 | [sssdex/dsh-tavern](https://github.com/sssdex/dsh-tavern) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness &amp; DSH Go Tavern plugin: character cards, roleplay presets, context assembly, message ops; native mobile panel, spell-writer in tavern-play, anti-withdraw. |
| 278 | [Stiteld/dsh-session-folder](https://github.com/Stiteld/dsh-session-folder) | 0 | 2026-12-25 | 2026-12-25 | One output folder per DSH session, named after the session title: newly generated files are saved into it, created lazily on the first file write. |
| 279 | [Student-coding-666/dsh-questionnaire-book](https://github.com/Student-coding-666/dsh-questionnaire-book) | 0 | 2026-12-25 | 2026-12-25 | 问卷册 · Questionnaire Book — 装一次，所有问卷都在这一本册子里。 |
| 280 | [SuiNa233/petit-planet-flower-layout](https://github.com/SuiNa233/petit-planet-flower-layout) | 0 | 2026-12-25 | 2026-12-25 | Petit Planet flower hybridization layout calculator for DeepSeek Harness, with expected-yield optimization, manual layout comparison, and Monte Carlo simulation. |
| 281 | [suntxy/dsh-mobile-gateway](https://github.com/suntxy/dsh-mobile-gateway) | 0 | 2026-12-25 | 2026-12-25 | Companion DSH gateway plugin for dsh mobile: loopback HTTP / WebSocket gateway with LAN discovery, Tailscale, approvals, schedules, files and notifications. |
| 282 | [suoxin0809-hub/dsh-skill-compass](https://github.com/suoxin0809-hub/dsh-skill-compass) | 0 | 2026-12-25 | 2026-12-25 | Automatic skill catalog for DeepSeek Harness: discover, summarize, group, localize and switch installed skills. |
| 283 | [survive202001-lab/dsh-home-steward](https://github.com/survive202001-lab/dsh-home-steward) | 0 | 2026-12-25 | 2026-12-25 | 鲸鱼小管家：带每日热力图、居家/工作/混合三模式的本地离线 DSH 预算、库存、菜谱与采购插件 |
| 284 | [survive202001-lab/dsh-scroll-tune](https://github.com/survive202001-lab/dsh-scroll-tune) | 0 | 2026-12-25 | 2026-12-25 | Precise, tunable wheel scrolling for the DeepSeek Harness chat transcript. No npm dependencies, no network, no telemetry. |
| 285 | [swordYWQ/dsh-tool-lazy-hub](https://github.com/swordYWQ/dsh-tool-lazy-hub) | 0 | 2026-12-25 | 2026-12-25 | DSH 手动按需加载插件：按工作区开关工具组，关闭的工具仍可搜索并按需激活 |
| 286 | [syin31437-collab/TimeSlip](https://github.com/syin31437-collab/TimeSlip) | 0 | 2026-12-25 | 2026-12-25 | Rewind an AI conversation, its notes and managed text files in QwenPaw, DeepSeek Harness Web or Hermes CLI. Keep both attempts. TimeSlip Bench checks what reaches the model after a rewind. |
| 287 | [tanson515/dsh-dazongguan](https://github.com/tanson515/dsh-dazongguan) | 0 | 2026-12-22 | 2026-12-25 | 大总管 — 把 DeepSeek Harness 变成贾维斯式自主代理：统一管理本机 agent 与任务，了解你的习惯、兴趣和 agent 分工，自动检查推进，并按你的风格推荐或自主开展新工作。 |
| 288 | [TC-ai-max/dsh-memory](https://github.com/TC-ai-max/dsh-memory) | 0 | 2026-12-25 | 2026-12-25 | 给 DeepSeek Harness（DSH）用的本地优先全自动长期记忆插件：自动提取生效、按话题召回注入、按保留期软归档遗忘，并从真实工具结果学习可复核的避坑经验与成功路径。 |
| 289 | [terencedotl/session-namer](https://github.com/terencedotl/session-namer) | 0 | 2026-11-26 | 2026-12-25 | Automatic session naming for Pi, Codex, and Claude Code with flexible templates and configurable conversation checkpoints. |
| 290 | [tetracoralla/oddjob](https://github.com/tetracoralla/oddjob) | 0 | 2026-12-25 | 2026-12-25 | Native macOS cross-shell coding agent CLI supervisor, zero-polling flock barrier, 0-token verification repair gate, and read-only menu-bar radar in Swift 6 |
| 291 | [tofu-zyc/dsh-agents-hub](https://github.com/tofu-zyc/dsh-agents-hub) | 0 | 2026-12-25 | 2026-12-25 | Multi-CLI Agent hub &amp; orchestration plugin for DeepSeek Harness (DSH) — Codex, Kimi, Pi, Antigravity, WorkBuddy, MiniMax, Qoder, ZCode, Claude Code &amp; OpenCode. |
| 292 | [Trek-ai/dsh-provider-badges](https://github.com/Trek-ai/dsh-provider-badges) | 0 | 2026-12-25 | 2026-12-25 | DSH plugin: display model-picker provider group headings as black pills. |
| 293 | [ufodba/dsh-Cost](https://github.com/ufodba/dsh-Cost) | 0 | 2026-12-25 | 2026-12-25 | DSH 费用插件：左下角显示 DeepSeek 余额与今日已用费用，支持模型费用分布、近 7 天每日用量统计。DeepSeek Harness cost widget plugin with balance, per-model cost breakdown and 7-day usage history. |
| 294 | [unseentinwill-lab/dsh-skillmaket](https://github.com/unseentinwill-lab/dsh-skillmaket) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness skill marketplace plugin: browse, search and install skills from SkillPie and Skillhub. |
| 295 | [VaillerTeeter/dsh-wallpaper-sync](https://github.com/VaillerTeeter/dsh-wallpaper-sync) | 0 | 2026-12-24 | 2026-12-25 | 为 DSH 提供背景图片插件：支持自定义静态图片、跟随 Windows 桌面壁纸，以及同步 Wallpaper Engine 实时壁纸（场景、视频、网页和预设图片）。 |
| 296 | [vantoo/dsh-workspace-recent](https://github.com/vantoo/dsh-workspace-recent) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness sidebar plugin: a WorkSpace grouping mode sorted by newest visible Session. |
| 297 | [Venti-cpukiller/dsh-usage-statistics](https://github.com/Venti-cpukiller/dsh-usage-statistics) | 0 | 2026-12-25 | 2026-12-25 | Daily token consumption statistics plugin for DeepSeek Harness |
| 298 | [vrvtvy/dsh-tool-policy-manager](https://github.com/vrvtvy/dsh-tool-policy-manager) | 0 | 2026-12-25 | 2026-12-25 | Per-preset tool policy plugin for DeepSeek Harness: always-on, lazy-loaded on-demand (load_tools), off and global blacklist controls. |
| 299 | [wanghaochen233/dsh-vmware-control](https://github.com/wanghaochen233/dsh-vmware-control) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness plugin for controlling VMware Workstation VMs: power, snapshots, guest commands, file transfer, and screenshots. |
| 300 | [WangShuai-Alan/dsh-bili-tech-radar](https://github.com/WangShuai-Alan/dsh-bili-tech-radar) | 0 | 2026-12-25 | 2026-12-25 | A compact DeepSeek Harness plugin that pushes three Bilibili technology-project videos at a time. |
| 301 | [welsione/dsh-plugins](https://github.com/welsione/dsh-plugins) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness plugins monorepo — currently dsh-subagent-antigravity: Google Antigravity CLI as a one-shot coding subagent. |
| 302 | [wojiuluguo/dsh-web-search-plugin](https://github.com/wojiuluguo/dsh-web-search-plugin) | 0 | 2026-08-16 | 2026-12-25 | DSH plugin / OpenClaw skill: DeepSeek web search + auto-save browser (search, cross-validate, auto-download video/audio/image/file) |
| 303 | [wonder-code/dsh-collapsed-session-switcher](https://github.com/wonder-code/dsh-collapsed-session-switcher) | 0 | 2026-12-25 | 2026-12-25 | Sidebar-collapsed session switcher for DeepSeek Harness: a grouped, recency-ordered session dropdown next to New Session in the conversation header. |
| 304 | [Wong-SiuMing/dsh-context-router](https://github.com/Wong-SiuMing/dsh-context-router) | 0 | 2026-12-25 | 2026-12-25 | 按需加载第三方插件、MCP 工具和技能，节省输入 Token。 · Route tools and skills on demand in DeepSeek Harness. Standard + PTC. |
| 305 | [worryzyy/dsh-plugin-douyin-interest-card](https://github.com/worryzyy/dsh-plugin-douyin-interest-card) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness (dsh) 抖音兴趣卡插件 \| 基于官方 interest-card-cli 的全流程开发、预览截图、封面制作与发布工具 |
| 306 | [Wu-Xuanting/dsh-perf-guard](https://github.com/Wu-Xuanting/dsh-perf-guard) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness的轻量级性能与token节省插件 |
| 307 | [WuTong0103/dsh-ae-studio](https://github.com/WuTong0103/dsh-ae-studio) | 0 | 2026-12-25 | 2026-12-25 | An After Effects 2026 plugin built only for DeepSeek Harness: 72 ae_* tools over a file-inbox bridge — structured comp/layer editing, Illustrator object splitting, beat-mapped audio, previews and self-contained delivery. |
| 308 | [WuTong0103/dsh-sketchup-studio](https://github.com/WuTong0103/dsh-sketchup-studio) | 0 | 2026-12-25 | 2026-12-25 | SketchUp 2026 plugin for DeepSeek Harness: 21 modeling tools, 2 skills, DXF-to-model pipeline and a local authenticated bridge. |
| 309 | [wwlswj/dsh-scidraw-ai](https://github.com/wwlswj/dsh-scidraw-ai) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness port of SciDraw AI: OAuth MCP tools and four skills for scientific figures, charts and editable exports. |
| 310 | [xiaoqiqizi0309/dsh-scholar-atlas](https://github.com/xiaoqiqizi0309/dsh-scholar-atlas) | 0 | 2026-12-25 | 2026-12-25 | Scholar Atlas — a visual academic profile and bilingual CV studio for DeepSeek Harness. |
| 311 | [xinghui0liyue/dsh-capability-control](https://github.com/xinghui0liyue/dsh-capability-control) | 0 | 2026-12-23 | 2026-12-25 | Hide rarely-used tools and UI components from each request; look up and inject their docs on demand. |
| 312 | [xqe-bkflda/dshgo-proot-clean](https://github.com/xqe-bkflda/dshgo-proot-clean) | 0 | 2026-12-25 | 2026-12-25 | 给 DSH Go 手机 App 加的原生面板：扫描并清理 proot 环境缓存与大目录。工作区垃圾由 AI 经插件代为清理。 |
| 313 | [xuanxiaoyu394955924/dsh-brain-memory](https://github.com/xuanxiaoyu394955924/dsh-brain-memory) | 0 | 2026-12-25 | 2026-12-25 | Layered local memory for DeepSeek Harness (DSH): identity rules, user profile, workspace facts, memory tools, handoffs, dream distillation and self-reflection. |
| 314 | [ycbhk/dsh-payload-guard](https://github.com/ycbhk/dsh-payload-guard) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 插件「报文守卫」：监控并压缩每条模型请求体，管理历史图片窗口、工具输出预算与分级字节守卫。 |
| 315 | [YhVgYe98/rag-mem](https://github.com/YhVgYe98/rag-mem) | 0 | 2026-12-25 | 2026-12-25 | RAG-based long-term memory plugin for DeepSeek Harness: raw history, knowledge atoms, and core memory. |
| 316 | [YUN44575/dsh-workbuddy-pro](https://github.com/YUN44575/dsh-workbuddy-pro) | 0 | 2026-12-20 | 2026-12-25 | DeepSeek Harness (DSH) 一体化 WorkBuddy 插件：支持单路由账号池与固定主号、401 自动续期、11128 守卫与请求修复、dsh-purge 融合、每日签到去重、可读备份检测、用量积分统计及官方端离线解密导入。 |
| 317 | [YuThree/dsh-usage-stats](https://github.com/YuThree/dsh-usage-stats) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 用量/余额面板插件（社区改造版，基于 Ychris12138/dsh-usage-stats） |
| 318 | [yuzhoufw86/dsh-bot-core](https://github.com/yuzhoufw86/dsh-bot-core) | 0 | 2026-12-25 | 2026-12-25 | Give every DeepSeek Harness Bot a scoped identity, private memory, native workspace and durable background tasks. |
| 319 | [zablin/agent-atelier](https://github.com/zablin/agent-atelier) | 0 | 2026-12-25 | 2026-12-25 | Agent Atelier · 为 AI 桌面客户端而作的主题与视觉定制，按软件归档。 |
| 320 | [zhangbowen028943/obsidian-memory-dsh-plugin](https://github.com/zhangbowen028943/obsidian-memory-dsh-plugin) | 0 | 2026-12-25 | 2026-12-25 | Obsidian three-library local memory plugin for DeepSeek Harness (user profile / project knowledge / project memory). |
| 321 | [zhanglinlu/dsh-pw-workspace](https://github.com/zhanglinlu/dsh-pw-workspace) | 0 | 2026-12-25 | 2026-12-25 | Visual pw worktree groups for DeepSeek Harness: choose repositories and branches, create pw worktrees, and register the folder as a DSH workspace. |
| 322 | [zhangwx95/dsh-meanwhile](https://github.com/zhangwx95/dsh-meanwhile) | 0 | 2026-12-25 | 2026-12-25 | A local context and document reading workspace for DeepSeek Harness. |
| 323 | [zhishi7u7/xiaohongshu-note-exporter](https://github.com/zhishi7u7/xiaohongshu-note-exporter) | 0 | 2026-12-20 | 2026-12-25 | 小红书笔记全量提取器（油猴脚本）+ DSH 总结技能：导出标题/正文/原图/全量评论为 Markdown 与 JSON，并生成可核查的总结报告。Xiaohongshu note exporter (userscript) + summarization skill. |
| 324 | [zhuangtianxiao/paperdepot](https://github.com/zhuangtianxiao/paperdepot) | 0 | 2026-11-03 | 2026-12-25 | 论文库（PaperDepot）— 把 PDF 论文变成可检索、可读、可连接的 Obsidian 论文库。DeepSeek Harness（DSH）插件。 |
| 325 | [zlhehe/dsh-plugin-progress-heartbeat](https://github.com/zlhehe/dsh-plugin-progress-heartbeat) | 0 | 2026-12-25 | 2026-12-25 | A dedicated DSH progress panel with plain-language reports about current thinking and work, adapting from 1 to 2 minutes for an unchanged task. |
| 326 | [znlgis/dsh-gis-geolibre](https://github.com/znlgis/dsh-gis-geolibre) | 0 | 2026-12-24 | 2026-12-25 | DeepSeek Harness（DSH）的 GeoLibre 地图工作台：一个右侧栏面板，嵌入本地托管的 GeoLibre 桌面构建，以及读取和驱动同一实时地图的 DSH 工具。 |
| 327 | [zongxinpeng/dsh-kb-distill](https://github.com/zongxinpeng/dsh-kb-distill) | 0 | 2026-12-25 | 2026-12-25 | DeepSeek Harness 知识沉淀插件：把 AI 问答整理成单一知识文档并直接写入个人知识库（自动切分检索卡片、同步向量），支持批量整理 WorkBuddy / DSH / DeepSeek 导出会话与增量续整理。 |
| 328 | [ZotinColin/DSH-Tool-Interrupt](https://github.com/ZotinColin/DSH-Tool-Interrupt) | 0 | 2026-10-29 | 2026-12-25 | 在手动停止工具运行的时候提供理由，不中断会话按需调整。 |
| 329 | [ZotinColin/DSH-WebSocket2HTTP](https://github.com/ZotinColin/DSH-WebSocket2HTTP) | 0 | 2026-10-27 | 2026-12-25 | 魔改DSH链路传输协议层从Websocket到HTTP，解决部分网络环境无法使用Websocket的问题。 |
| 330 | [ZotinColin/DSH-Window-Title](https://github.com/ZotinColin/DSH-Window-Title) | 0 | 2026-10-27 | 2026-12-25 | 修改DSH前端的网页标题，用于在多机远程开发环境下通过窗体标题快速区分设备。 |
| 331 | [ZOXIANRUI/dsh-progress-orb](https://github.com/ZOXIANRUI/dsh-progress-orb) | 0 | 2026-12-25 | 2026-12-25 | Desktop floating orb for DSH: live session progress, completion and approval alerts with sound, settings integrated into DSH. |
| 332 | [zt130035-lang/dsh-quartz-win11](https://github.com/zt130035-lang/dsh-quartz-win11) | 0 | 2026-12-25 | 2026-12-25 | Windows 11 fork of Quartz: a Liquid Glass theme for the DeepSeek Harness desktop app. |
| 333 | [zzl520525/dsh-share-studio](https://github.com/zzl520525/dsh-share-studio) | 0 | 2026-12-23 | 2026-12-25 | Deepseek Harness (dsh), share selected conversation messages through a light local PNG export (including message images), a Cloudflare named tunnel, encrypted S3-compatible storage, or the official hosted service |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 398894496-arch/KRouter
- ABccgh/dsh-input
- ARFCON/dsh-hotplug-hub
- ARFCON/dsh-hub-DSH
- Asio-O/dsh-forge-gitea
- Asukahimi/dsh-dania-theme
- cangwu-ai/dsh-easyremote
- chameleonn4/lab-study
- chiyuhan59-debug/dsh-enable-all-vision
- chiyuhan59-debug/dsh-quick-restart
- Dangerous828/dsh-kt-rewind
- dianxuxiaozi/dsh-advisor
- ElioChen240/dsh-prompt-studio
- gifts1912/aigc-check-ai-detector-aigccheck
- HUAWEIYYLS/paperdepot
- JammingLee/dsh-obsidian-memory
- lingziba/dshedge
- MarOrZou/qwen-video-skill
- Miint-Sunny/dsh-plugin-sync
- nuoiosa/dsh-reminder-macos-ios
- QiDouZu/dsh-retcon
- Ruler4396/dsh-launcher
- Ruler4396/dsh-launcher-lifetime
- rumilhz/dsh-pylon-trae
- rumilhz/dsh-pylon-workbuddy
- sandresog98/and_agent_pet
- vamyane/dsh-local-studio
- vamyane/dsh-skill-audit
- veritaswiki/dsh-caffeinate
- veritaswiki/dsh-expert-panel
- veritaswiki/dsh-macos-notifier
- veritaswiki/dsh-sidebar-fold
- w21180239/dsh-self-compact
- wlyzqm/DSH-Tool-Interrupt
- wlyzqm/DSH-WebSocket2HTTP
- wlyzqm/DSH-Window-Title
- xbzbing/dsh-decision-layer
- xuelin632/dsh-aris-glass
- youjiaqi421/dsh-plugin-workspace-rules
- zhuoxuanliu53-svg/dsh-plugin-market
- zhuoxuanliu53-svg/dsh-updater
- zycskylove520/dsh-engineering-craft
