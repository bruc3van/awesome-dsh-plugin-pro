# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-31**
- 快照日期 / Snapshot date: **2026-12-31 (UTC)**
- 待审核 / Pending: **277**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **35**
- Star 异常增长 / Star-growth alerts: **9** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **8**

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

对比上一份快照 **2026-12-30** / vs previous snapshot **2026-12-30**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；低 Fork 滴灌（Top 200 仓 ≥150★、0 fork 或 ★/fork ≥50 且单日增幅 ≥20★ 且 ≥5%，或带 ≥20★ 增幅首入 Top 200）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；低 Fork 滴灌 = 贴着 +100★/日阈值之下持续增星且几乎无 fork 的异常增长信号
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **9**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [everyinfra/everyinfra-agent-plugins](https://github.com/everyinfra/everyinfra-agent-plugins) | 待审 / pending | 2583 | — | 19 | 120d | 待审高星 | 核准即 Top 18；★/fork 135.9 |
| ⚠️ [joranemla/dsh-pojia](https://github.com/joranemla/dsh-pojia) | 待审 / pending | 470 | — | 58 | 7d | 待审高星 | 核准即榜 #86 |
| ⚠️ [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 已核准 / approved | 12948 | +477 | 738 | 37d | 日增百星 | 日增 +477★；已不进榜单 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 103791 | +365 | 3053 | 97d | 日增百星 | 日增 +365★；已不进榜单 |
| ⚠️ [uumit-ai/dsh-uumit-remote](https://github.com/uumit-ai/dsh-uumit-remote) | 已核准 / approved | 4446 | +234 | 194 | 72d | 日增百星 | 日增 +234★；已不进榜单 |
| ⚠️ [SenmuuuuW/dsh-Grind](https://github.com/SenmuuuuW/dsh-Grind) | 已核准 / approved | 812 | +214 | 52 | 5d | 日增百星 | 日增 +214★ |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 114248 | +106 | 12740 | 246d | 日增百星 | 日增 +106★；已不进榜单 |
| ⚠️ [oceanbase/powercontext](https://github.com/oceanbase/powercontext) | 已核准 / approved | 3352 | +106 | 725 | 415d | 日增百星 | 日增 +106★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 11678 | +102 | 159 | 136d | 日增百星 | 日增 +102★ |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `Arrosam/dsh-fishball` → `Areel-Fishball/dsh-fishball` — owner changed — transfer needs review
- `ethan1999991231/dsh-auth-cookie-guard` → `HAITAI-miauen/dsh-auth-cookie-guard` — owner changed — transfer needs review
- `kanxingyv/dsh-continuous-voice-input` → `dxhbcc/dsh-continuous-voice-input` — owner changed — transfer needs review
- `xu-66611/dsh-prompt-questionnaire` → `xuhx24/dsh-prompt-questionnaire` — owner changed — transfer needs review
- `yunhai-hu/neot-personal-assistant` → `first-rhineo/neot-personal-assistant` — owner changed — transfer needs review
- `zycskylove520/dsh-weave` → `zskyxai/dsh-weave` — owner changed — transfer needs review
- `zycskylove520/weave` → `zskyxai/weave` — owner changed — transfer needs review
- `MaT580/dsh-multi-router` — identity change: repository id 1503246304 → 1519145484 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [everyinfra/everyinfra-agent-plugins](https://github.com/everyinfra/everyinfra-agent-plugins) ⚠️ | 2583 | 2026-09-01 | 2026-12-31 | EveryInfra MCP server &amp; agent plugin: scraper API for TikTok, Instagram, Amazon, YouTube, Xiaohongshu &amp; Douyin. 184 platforms (1,913 Data &amp; SEO/GEO APIs) + 17 AI search. |
| 2 | [joranemla/dsh-pojia](https://github.com/joranemla/dsh-pojia) ⚠️ | 470 | 2026-12-23 | 2026-12-31 | DSH破甲：DSH破甲插件 &amp; DSH 破甲 提示词管理 — 多模式适配 / 状态诊断 / 一键回滚，v4.2.0，自测 100% 通过，实时最新版 |
| 3 | [oxylabs/web-api-mcp](https://github.com/oxylabs/web-api-mcp) | 135 | 2026-08-23 | 2026-12-31 | Self-hostable MCP server for the Oxylabs Web API |
| 4 | [Areel-Fishball/dsh-fishball](https://github.com/Areel-Fishball/dsh-fishball) | 8 | 2026-10-11 | 2026-12-31 | Fishball: an always-on personal assistant session for DeepSeek Harness. It gathers and sorts information, hands work to other sessions, and never writes local files. |
| 5 | [ctsien-neuro/lab-ops](https://github.com/ctsien-neuro/lab-ops) | 6 | 2026-12-27 | 2026-12-31 | Plain-Markdown lab record kit (people, projects, ideas, equipment, group protocols) — bilingual EN/ZH, zero-dependency checks &amp; offline read-only dashboard. |
| 6 | [L-Villcent/tideglow](https://github.com/L-Villcent/tideglow) | 5 | 2026-12-28 | 2026-12-31 | Generative UI (Intelligent UI) for any LLM chat or agent. Answers arrive as light, and turn into interfaces you can use. |
| 7 | [GUNNN8/Obsidiary](https://github.com/GUNNN8/Obsidiary) | 3 | 2026-12-12 | 2026-12-31 | Local-first, Obsidian-backed, vendor-neutral long-term memory infrastructure for AI Agents |
| 8 | [xuhao1/gemini-chan-theme](https://github.com/xuhao1/gemini-chan-theme) | 3 | 2026-12-20 | 2026-12-31 | Anime AI-chan themes for DeepSeek Harness, T3 Code, Antigravity, Codex and Claude: four characters that follow the model, chat portraits, bubbles and per-scene animation. Unofficial fan work. |
| 9 | [dxhbcc/dsh-continuous-voice-input](https://github.com/dxhbcc/dsh-continuous-voice-input) | 2 | 2026-12-26 | 2026-12-31 | Background-safe continuous voice dictation for DeepSeek Harness: hotkeys, AI tidy with diff preview, auto tidy. |
| 10 | [Lswn/dsh-plan-gate](https://github.com/Lswn/dsh-plan-gate) | 2 | 2026-10-25 | 2026-12-31 | DeepSeek Harness 插件：方案经你批准前，模型只能读不能执行 \| 工具调用层硬拦截，不靠提示词 |
| 11 | [MarkJun236/dsh-plain-background](https://github.com/MarkJun236/dsh-plain-background) | 2 | 2026-12-31 | 2026-12-31 | DSH 极简背景插件：图片、GIF、视频拖进来就能用，只换背景，不动主题。Minimal background plugin for DeepSeek Harness. |
| 12 | [mortvyyded/dsh-code-mentor](https://github.com/mortvyyded/dsh-code-mentor) | 2 | 2026-12-30 | 2026-12-31 | Code Mentor for DeepSeek Harness: review code, preview fixes, audit projects and track learning progress. English, Russian and Chinese. |
| 13 | [PublicscienceGongling/AIPC-Harness](https://github.com/PublicscienceGongling/AIPC-Harness) | 2 | 2026-12-01 | 2026-12-31 | 精确屏幕控制（Precise Screen Control，原名 AIPC Harness）— screen, UI, pointer and keyboard control for DeepSeek Harness on Windows. |
| 14 | [xuhx24/dsh-prompt-questionnaire](https://github.com/xuhx24/dsh-prompt-questionnaire) | 2 | 2026-12-26 | 2026-12-31 | 不会写提示词，也能让 AI 做出你想要的东西。给 DeepSeek Harness 的插件：打开「提示词问卷」后，用日常语言说出需求，AI 先用一整套带选项的问卷问清想法，提交答案后马上开始制作。适合不熟悉提示词和 AI 的新手。 |
| 15 | [2439971269/dsh-firered-ctc-speech](https://github.com/2439971269/dsh-firered-ctc-speech) | 1 | 2026-12-31 | 2026-12-31 | 让 DSH 语音输入用上本地 FireRedASR2-AED（+ CT-Transformer 标点）的插件：中英及 20+ 方言口音离线识别，可选 CUDA FP32 加速（约 0.5–1.3s/段）、启动预热常驻、切窗继续录音。\| Local FireRedASR2 speech-to-text provider for DeepSeek Harness voice input (offline; INT8 CPU by default, optional CUDA FP32). |
| 16 | [3349573718/dsh-session-organizer](https://github.com/3349573718/dsh-session-organizer) | 1 | 2026-12-31 | 2026-12-31 | 由 DeepSeek 模型辅助开发：DeepSeek Harness（DSH）会话工作区归档与彻底删除插件 |
| 17 | [abfdb/memory-star-map](https://github.com/abfdb/memory-star-map) | 1 | 2026-12-31 | 2026-12-31 | Local-first, self-hosted star map for AI coding sessions. Explore projects, topics, and evidence as an interactive galaxy; includes standalone Web mode and a DSH plugin. |
| 18 | [Aleks-god/dsh-host-doctor](https://github.com/Aleks-god/dsh-host-doctor) | 1 | 2026-12-31 | 2026-12-31 | Read-only host diagnostics for DeepSeek Harness 0.4: profile, dependencies, plugin compatibility, live plugin rows, Windows ACL. DSH plugin + CLI. |
| 19 | [AlexandrovskiyYu/deepseek-rub-cost](https://github.com/AlexandrovskiyYu/deepseek-rub-cost) | 1 | 2026-12-31 | 2026-12-31 | DeepSeek spend and balance in RUB for DSH: CBR CNY/USD rates, signed-in account balance, session cost, and a composer panel for reconciliation. |
| 20 | [AokurisseServich/dsh-cleanup-tool](https://github.com/AokurisseServich/dsh-cleanup-tool) | 1 | 2026-12-31 | 2026-12-31 | Minimalist dark DSH manager with a workspace-to-session tree, bulk archive/unarchive, official deletion and optional Recycle Bin backup. |
| 21 | [BoilTask/dsh-colleague-agent](https://github.com/BoilTask/dsh-colleague-agent) | 1 | 2026-12-28 | 2026-12-31 | 让 AI 同事以飞书 / Lark 机器人身份参与群聊与私聊的 DSH（DeepSeek Harness）插件 |
| 22 | [DongYue-an06/claude-cn-llm-proxy](https://github.com/DongYue-an06/claude-cn-llm-proxy) | 1 | 2026-12-31 | 2026-12-31 | 克劳德接入国模：Windows 上 Claude Desktop 安装/汉化并接入 DeepSeek、Kimi、Qwen 的 DSH Skill 与插件包（LiteLLM 网关、官方 3P 配置、分阶段验收与回退） |
| 23 | [dragon-ander/dsh-achievement-library](https://github.com/dragon-ander/dsh-achievement-library) | 1 | 2026-12-31 | 2026-12-31 | DeepSeek Harness 成果库插件：自动归类会话成果，支持生成 Skill、文本成果沉淀，并让新会话按需检索复用。 |
| 24 | [DrToNy1/dsh-fm-notebook](https://github.com/DrToNy1/dsh-fm-notebook) | 1 | 2026-12-31 | 2026-12-31 | DSH 侧边栏里的个人记事本 + 待办清单，数据只存本机。Personal notebook and to-do list in the DSH sidebar, kept on this machine only. |
| 25 | [dunkplus/dsh-group-chat](https://github.com/dunkplus/dsh-group-chat) | 1 | 2026-12-31 | 2026-12-31 | 群聊式多角色开发团队插件 for DeepSeek Harness —— leader 派单/验收 · 成员 FIFO 排队 · 一键拉角色 · 四视图群聊面板。Group-chat multi-role dev team plugin for DSH. |
| 26 | [fgf1011/dsh-sidebar-clock](https://github.com/fgf1011/dsh-sidebar-clock) | 1 | 2026-12-31 | 2026-12-31 | 右侧栏小钟：倒计时、番茄钟、闹钟与到点消息 — a DSH sidebar clock plugin |
| 27 | [hairenshouhou/dsh-promote-prompts](https://github.com/hairenshouhou/dsh-promote-prompts) | 1 | 2026-12-31 | 2026-12-31 | Promote prompts: a DeepSeek Harness plugin to save, edit, and insert reusable prompts from the composer tool row. 在 DSH 输入框工具栏收藏、编辑并复用常用提示词。 |
| 28 | [hairyf/dsh-nsh](https://github.com/hairyf/dsh-nsh) | 1 | 2026-12-25 | 2026-12-31 | A native DeepSeek Harness full platform client for local and remote sessions, with DS Bot group chats and a terminal UI. |
| 29 | [HikiNarou/dsh-9router-kuota](https://github.com/HikiNarou/dsh-9router-kuota) | 1 | 2026-12-31 | 2026-12-31 | Monitor quotas, balances and reset times for all active 9Router accounts in DeepSeek Harness. Redeem reset credits on eligible Codex and Claude Code accounts. |
| 30 | [huangminxx/dsh-companion-pet](https://github.com/huangminxx/dsh-companion-pet) | 1 | 2026-12-30 | 2026-12-31 | DeepSeek Harness 桌宠插件：随会话活动切换动画与气泡，在 Windows DSH Desktop 上以透明置顶悬浮窗显示。 |
| 31 | [losbancos/dsh-uncensored](https://github.com/losbancos/dsh-uncensored) | 1 | 2026-12-31 | 2026-12-31 | DSH Uncensored Suite: RE Ultimate, Unrestricted &amp; RedTeam presets, 32K CoT Floor, 3-Layer Anti-Stub/Half-Split Shield &amp; Sticky Failover |
| 32 | [lw24-1936/dsh-douyin-game-studio](https://github.com/lw24-1936/dsh-douyin-game-studio) | 1 | 2026-12-31 | 2026-12-31 | 抖音小站游戏工坊（dsh-douyin-game-studio） 是一套面向抖音小站互动内容开发的全流程技能插件，适合独立开发者与小团队把一句玩法想法推进为可玩、可验证、可上架的作品。它覆盖玩法设计、可玩原型、关卡与数值、BGM/SFX、开源字体与素材授权、分层测试、官方 CLI 校验打包，以及 1080×1920 竖版封面和上架交付，内置参考规程、工程模板，以及原创音频合成、素材授权检查和交付审计三个确定性脚本。技能以官方抖音小站 Skill 与 CLI 为权威，坚持真实输入、双 DPR 无头自检、独立详情冷启动与图像证据 |
| 33 | [Maj-05/search-character](https://github.com/Maj-05/search-character) | 1 | 2026-12-30 | 2026-12-31 | 二次元角色识别与原图反查：SauceNAO 图源检索、Safebooru 稀有特征与单人样本核对。支持 Node.js 22+、CLI 和 DSH 插件，纯特征模式无需 Google 或 API Key。 |
| 34 | [Max3831-star/dsh-whale-widget](https://github.com/Max3831-star/dsh-whale-widget) | 1 | 2026-12-30 | 2026-12-31 | 在 macOS 桌面上常驻一只随 DSH 会话状态变色的鲸鱼。 |
| 35 | [o0YoRHa2b0o/dsh-delete-restart](https://github.com/o0YoRHa2b0o/dsh-delete-restart) | 1 | 2026-12-25 | 2026-12-31 | DSH 桌面版插件：标题栏一键重启 + 侧边栏多选删除对话到回收站（可撤销） / DSH desktop plugin: one-click restart in the titlebar + multi-select session delete to trash with undo |
| 36 | [QIXIANG-258/dsh-theme-flandre](https://github.com/QIXIANG-258/dsh-theme-flandre) | 1 | 2026-12-27 | 2026-12-31 | Flandre Scarlet · Scarlet Devil Mansion theme plugin for DeepSeek Harness (dsh) — 1080p dual animated hero, 155 semantic tokens &amp; live tuner |
| 37 | [roninhong/dsh-delta-loadout-guide](https://github.com/roninhong/dsh-delta-loadout-guide) | 1 | 2026-12-31 | 2026-12-31 | A DeepSeek Harness sidebar page with 10 Delta Force loadout purchase plans and a manual DerGame data refresh button. |
| 38 | [sadffgsrt/pnpm-store](https://github.com/sadffgsrt/pnpm-store) | 1 | 2026-12-31 | 2026-12-31 | DeepSeek Harness 插件：pnpm store 孤立依赖清理面板（扫描、筛选预览、快照、prune、仅 store 回退、快照管理） |
| 39 | [shanehaper/dsh-classroom-studio](https://github.com/shanehaper/dsh-classroom-studio) | 1 | 2026-12-31 | 2026-12-31 | 课堂活动工作台（Classroom Activity Studio）：面向 DeepSeek Harness (DSH) 的 AI 课堂互动活动设计与生成工作台 |
| 40 | [STofone/dsh-ssh-manager](https://github.com/STofone/dsh-ssh-manager) | 1 | 2026-12-31 | 2026-12-31 | Embed mcp-ssh-manager natively in DeepSeek Harness: sidebar console plus 37 native SSH tools |
| 41 | [stqxd-gf-Key/dsh-free-provider](https://github.com/stqxd-gf-Key/dsh-free-provider) | 1 | 2026-12-31 | 2026-12-31 | DeepSeek Harness (DSH) 免费模型一键接入插件：内置 OpenRouter / 硅基流动 / 智谱 BigModel / Google Gemini / Groq 等免费模型预设，一键写入 DSH 的 llm-pi-ai 配置。 |
| 42 | [sxrzh/dsh-vim-ops](https://github.com/sxrzh/dsh-vim-ops) | 1 | 2026-12-31 | 2026-12-31 | 在 DeepSeek Harness 中支持 Vim 键位 / Enabling Vim-style shortcuts in DeepSeek Harness |
| 43 | [twilight0402/dsh-capability-manager](https://github.com/twilight0402/dsh-capability-manager) | 1 | 2026-12-30 | 2026-12-31 | DeepSeek Harness 能力管理插件 · 按工作区和对话管理 MCP 服务、工具及 Skill |
| 44 | [v7nhf6vphb-ops/-](https://github.com/v7nhf6vphb-ops/-) | 1 | 2026-12-31 | 2026-12-31 | 蒸馏了X土豆姐的话做成的任务管理与验收插件：跨会话任务看板、自定义工作分类、验证记录、Token 用量与成本估算。 |
| 45 | [VMWHW/dsh-exv-theme-function](https://github.com/VMWHW/dsh-exv-theme-function) | 1 | 2026-12-10 | 2026-12-31 | Function enhancement pack \[FEP\] for DSH-EXV-THEME. |
| 46 | [VMWHW/dsh-exv-theme-visual](https://github.com/VMWHW/dsh-exv-theme-visual) | 1 | 2026-11-19 | 2026-12-31 | Visual enhancement pack \[VEP\] for DSH-EXV-THEME. |
| 47 | [wqaaww/dsh-idea-refiner](https://github.com/wqaaww/dsh-idea-refiner) | 1 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin: refine rough ideas into precise editable prompts, plus continuity-focused local voice chat and one-click Piper Chinese TTS setup. |
| 48 | [xiaokang123-cmd/dsh-storyboard-prompt](https://github.com/xiaokang123-cmd/dsh-storyboard-prompt) | 1 | 2026-12-31 | 2026-12-31 | DeepSeek Harness ??:??????????????????(????),???????????????????? |
| 49 | [xyns91/dsh-ime-guard](https://github.com/xyns91/dsh-ime-guard) | 1 | 2026-12-31 | 2026-12-31 | Windows IME guardian plugin for DSH: auto-deploys DshImeGuard and restores Chinese input when a non-user event flips DeepSeek Harness back to English. |
| 50 | [yaoxiangawesome/dsh-wise-eda](https://github.com/yaoxiangawesome/dsh-wise-eda) | 1 | 2026-12-24 | 2026-12-31 | Wise EDA — DeepSeek Harness plugin: drive JLCPCB EDA Pro (EasyEDA Pro) desktop editor via lceda-pro CLI for schematic &amp; PCB editing, LCSC part search and datasheet lookup |
| 51 | [yugyq/dsh-composer-quill-next](https://github.com/yugyq/dsh-composer-quill-next) | 1 | 2026-12-28 | 2026-12-31 | 🪶 续笔 · 为 DeepSeek Harness 预测下一条消息，按 Tab 采纳。 \| AI-powered next-message predictions for DeepSeek Harness. |
| 52 | [ZhuZhaoqi08/dsh-live-stats](https://github.com/ZhuZhaoqi08/dsh-live-stats) | 1 | 2026-12-31 | 2026-12-31 | DeepSeek Harness 的本地实时可观测面板：会话、代理、Token、模型、工具、任务与数据源健康一屏掌握，只读、本地、不上传数据。 |
| 53 | [ZSeven-W/dsh-dive](https://github.com/ZSeven-W/dsh-dive) | 1 | 2026-12-31 | 2026-12-31 | Control a window by voice in DeepSeek Harness (DSH). Say “stop” to interrupt, or dictate a task and review it before sending it to your chat. |
| 54 | [13278760361/demand-radar](https://github.com/13278760361/demand-radar) | 0 | 2026-12-31 | 2026-12-31 | 全网获客 Skill + DeepSeek Harness 左侧栏工作台 \| WorkBuddy / DSH lead-generation workflow with local leads.json workbench |
| 55 | [19755om/dsh-plugin-shiguang-workbench](https://github.com/19755om/dsh-plugin-shiguang-workbench) | 0 | 2026-12-31 | 2026-12-31 | 拾光 · 个人 AI 工作台 for DeepSeek Harness (DSH): daily planning, content studio, goals, local AI assistant with conversation history and backups. |
| 56 | [2994650874-coder/dsh-agents-bot](https://github.com/2994650874-coder/dsh-agents-bot) | 0 | 2026-11-08 | 2026-12-31 | Activity AI avatar plugin for DeepSeek Harness: isolated multi-session monitor with 1-9 animated bots |
| 57 | [2994650874-coder/dsh-session-selection-export](https://github.com/2994650874-coder/dsh-session-selection-export) | 0 | 2026-12-08 | 2026-12-31 | Select DeepSeek Harness conversation turns and export them as Markdown or HTML. |
| 58 | [2q366/dsh-idea-garden](https://github.com/2q366/dsh-idea-garden) | 0 | 2026-12-31 | 2026-12-31 | 灵感花园：在 DSH 里收集、照料、回看每一个小巧思 (a local-first idea garden for DSH) |
| 59 | [2q366/dsh-modern-web-guidance](https://github.com/2q366/dsh-modern-web-guidance) | 0 | 2026-12-31 | 2026-12-31 | Offline DSH adapter for GoogleChrome/modern-web-guidance (no npx, no telemetry) |
| 60 | [2q366/dsh-turn-status-bar](https://github.com/2q366/dsh-turn-status-bar) | 0 | 2026-12-31 | 2026-12-31 | DSH status bar: inject local time, mode, daily progress and next step each turn |
| 61 | [2q366/dsh-voice-router](https://github.com/2q366/dsh-voice-router) | 0 | 2026-12-31 | 2026-12-31 | Loopback-only HTTP bridge: voice transcript in, final DSH assistant reply out |
| 62 | [321539484-cmyk/recruit-console](https://github.com/321539484-cmyk/recruit-console) | 0 | 2026-12-24 | 2026-12-31 | 招聘自动化 · DSH 侧边栏控制台插件：打招呼闸门、岗位标准与 CHECK 1-3 判定 |
| 63 | [3281936355/garmin-watch-mcp](https://github.com/3281936355/garmin-watch-mcp) | 0 | 2026-12-31 | 2026-12-31 | Garmin Connect MCP server for DeepSeek Harness and other stdio MCP clients: 45 tools, high-freedom AI training plans, a read-only local dashboard and a native DSH sidebar page. |
| 64 | [386413839/dsh-newyear-2027](https://github.com/386413839/dsh-newyear-2027) | 0 | 2026-12-31 | 2026-12-31 | Static, low-power 2027 New Year's Day theme for DeepSeek Harness: rising sun, fireworks, couplets, lucky fish and custom-name red lanterns. |
| 65 | [6f88hc5bt7-cell/dsh-update-all-plugins](https://github.com/6f88hc5bt7-cell/dsh-update-all-plugins) | 0 | 2026-12-28 | 2026-12-31 | DeepSeek Harness 插件：一键更新所有已安装的第三方插件（One-click update for every installed DSH plugin） |
| 66 | [a122065560/dsh-model-mentor](https://github.com/a122065560/dsh-model-mentor) | 0 | 2026-12-31 | 2026-12-31 | 模导师 Model Mentor — DeepSeek Harness plugin: local models consult full-power web AI mentors (Zhipu, DeepSeek, Doubao, Tongyi, Kimi) via a dedicated Chrome bridge. |
| 67 | [abcamus/uglo-dsh](https://github.com/abcamus/uglo-dsh) | 0 | 2026-12-31 | 2026-12-31 | Uglo for DeepSeek Harness: a declarative bundle that connects DSH to Uglo's hosted MCP gateway. |
| 68 | [abcamus/uglo-dsh-plugin](https://github.com/abcamus/uglo-dsh-plugin) | 0 | 2026-12-31 | 2026-12-31 | Uglo cloud storage connector for DeepSeek Harness (DSH): search, read, and organize files across connected cloud drives. |
| 69 | [achen919/dsh-plugin-freljord-mumble](https://github.com/achen919/dsh-plugin-freljord-mumble) | 0 | 2026-12-31 | 2026-12-31 | A tiny entertainment plugin that occasionally slips Freljord-melody nonsense catchphrases into DeepSeek Harness replies or model-visible user messages. |
| 70 | [adamcjm/dsh-enhancer](https://github.com/adamcjm/dsh-enhancer) | 0 | 2026-10-23 | 2026-12-31 | DSH Enhancer — quality-of-life additions to the DeepSeek Harness workspace sidebar: open a workspace folder in Finder/Explorer, hide and restore workspaces. |
| 71 | [AI4S-YB/dsh-answer-notifier](https://github.com/AI4S-YB/dsh-answer-notifier) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin: chime and page reminder when a background Session finishes |
| 72 | [aihaoBEST/dsh-opendesign-monitor](https://github.com/aihaoBEST/dsh-opendesign-monitor) | 0 | 2026-12-30 | 2026-12-31 | OpenDesign Cloud balance and Coding Plan usage card for DeepSeek Harness |
| 73 | [AKMD-416/dsh-session-timeline-akmd](https://github.com/AKMD-416/dsh-session-timeline-akmd) | 0 | 2026-12-30 | 2026-12-31 | DSH 会话时间线插件：按时间浏览全部工作区的会话，支持归档状态/年/月/日/工作区/名称筛选、按月分组折叠与分页加载。已知限制：创建日期字段待接入（等 DSH 官方摘要带 createdAt），列表排除 subagent 会话，不修改原生工作区 UI 与既有插件。详见 README。 |
| 74 | [AlcodFBIOPEN/dsh-whale-persona-panel](https://github.com/AlcodFBIOPEN/dsh-whale-persona-panel) | 0 | 2026-12-30 | 2026-12-31 | 独立人物面板：人物卡、长期记忆、数字生活、会话头像与插件更新关注。 |
| 75 | [allenlinc/dsh-dom-annotator](https://github.com/allenlinc/dsh-dom-annotator) | 0 | 2026-12-31 | 2026-12-31 | Embedded browser in the DSH right sidebar: tabs, history, favicons, and numbered page annotations that send a marked-up screenshot to the chat composer. |
| 76 | [amazingcoderpro/dsh-wxmp-publisher](https://github.com/amazingcoderpro/dsh-wxmp-publisher) | 0 | 2026-12-31 | 2026-12-31 | WeChat Official Account publishing plugin for DeepSeek Harness (DSH): secure 404w API-key settings, 28 on-demand MCP tools, and a publishing skill. |
| 77 | [ambereigen/dsh-prompt-enhancer](https://github.com/ambereigen/dsh-prompt-enhancer) | 0 | 2026-12-31 | 2026-12-31 | One-click prompt enhancement for the DeepSeek Harness composer |
| 78 | [angushushu/dsh-rubiks-cube](https://github.com/angushushu/dsh-rubiks-cube) | 0 | 2026-12-31 | 2026-12-31 | Adaptive 3D speedcubing algorithm trainer for DeepSeek Harness — Roux CMLL built in, import custom OLL/PLL/COLL/LSE/ZBLL alg lists, spaced repetition, local-first. |
| 79 | [antixiaoe/dsh-dingtalk-minutes](https://github.com/antixiaoe/dsh-dingtalk-minutes) | 0 | 2026-12-28 | 2026-12-31 | Personal DingTalk AI Minutes audio, transcript, chapter and AI-summary archiving for DeepSeek Harness. |
| 80 | [aoye516/gamer-agent](https://github.com/aoye516/gamer-agent) | 0 | 2026-12-31 | 2026-12-31 | System 2 plans, System 1 acts on feedback. A framework for long-running AI agents with a DeepSeek Harness game mode, a bilingual paper and live gameplay. |
| 81 | [AR-real-design/dsh-advanced-automation](https://github.com/AR-real-design/dsh-advanced-automation) | 0 | 2026-12-31 | 2026-12-31 | Advanced automation tasks for DeepSeek Harness: DSH-update and time triggers, optional script guards, direct delivery into sessions, a sidebar page and an agent tool. |
| 82 | [askdodo-ai/dsh-askdodo-models](https://github.com/askdodo-ai/dsh-askdodo-models) | 0 | 2026-12-31 | 2026-12-31 | Use AskDodo models in the native DeepSeek Harness picker to edit code, run commands, and write copy. Includes Abliterated GLM and Kimi models. No AskDodo CLI required. |
| 83 | [az13js/dsh-workspace-transfer](https://github.com/az13js/dsh-workspace-transfer) | 0 | 2026-12-31 | 2026-12-31 | File upload and download between the browser and a DeepSeek Harness session workspace. Chunked, proxy-friendly, atomically published, resumable through the browser's own download manager. No build step, no dependencies. |
| 84 | [B3DDD/dsh-continue-doings](https://github.com/B3DDD/dsh-continue-doings) | 0 | 2026-12-31 | 2026-12-31 | Remember unfinished conversations in DeepSeek Harness: manual open items, a manual in-progress lamp, and automatic next-step hints from the latest answer. |
| 85 | [beijinghulei139/dsh-plugin-alextool-ssh](https://github.com/beijinghulei139/dsh-plugin-alextool-ssh) | 0 | 2026-12-31 | 2026-12-31 | Alextool SSH: local SSH workbench plugin for DeepSeek Harness with terminal, SFTP uploads, encrypted vault and backups |
| 86 | [blmugknj/dsh-batch-read](https://github.com/blmugknj/dsh-batch-read) | 0 | 2026-12-31 | 2026-12-31 | Batch file and line-range reads for DeepSeek Harness with a total character budget. |
| 87 | [blmugknj/dsh-process-guard](https://github.com/blmugknj/dsh-process-guard) | 0 | 2026-12-31 | 2026-12-31 | Tool-call progress guard for DeepSeek Harness: visible plan, optional progress cadence, stop after consecutive errors. |
| 88 | [blmugknj/dsh-provider-balance](https://github.com/blmugknj/dsh-provider-balance) | 0 | 2026-12-31 | 2026-12-31 | Provider balance capsules for DeepSeek Harness: current model and advisor balance, with manual fallback. |
| 89 | [blmugknj/dsh-remember-agents](https://github.com/blmugknj/dsh-remember-agents) | 0 | 2026-12-31 | 2026-12-31 | Keep active subagents and background jobs visible in DeepSeek Harness context. |
| 90 | [buyaofangqi/dsh-auto-rescue](https://github.com/buyaofangqi/dsh-auto-rescue) | 0 | 2026-12-31 | 2026-12-31 | Official-first auto rescue and continuation for DeepSeek Harness (DSH): in-turn retries, post-turn follow-up, max-tokens continuation and timeout recovery when official llm-retry gives up. |
| 91 | [byjameson/SuperAgent-DSH](https://github.com/byjameson/SuperAgent-DSH) | 0 | 2026-12-31 | 2026-12-31 | SuperAgent for DeepSeek Harness — local-first structured memory, lossless archive, and memory/history tools (Cordis plugin). A 2027 gift to humanity by Gökhan Çava. |
| 92 | [byok123g-debug/dsh-newyear-fireworks](https://github.com/byok123g-debug/dsh-newyear-fireworks) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin: golden fireworks over the DSH interface at New Year (Jan 1 00:00), then the whale strikes out the old year and writes the new one. |
| 93 | [camik86/dsh-astra-hermes-bridge](https://github.com/camik86/dsh-astra-hermes-bridge) | 0 | 2026-12-31 | 2026-12-31 | Astra Hermes Bridge · Local MCP bridge that lets a paired Hermes read DSH desktop sessions, send messages and attachments, query usage, and switch models through a TLS loopback connection. |
| 94 | [ccsensen/dsh-plugin-liuyao](https://github.com/ccsensen/dsh-plugin-liuyao) | 0 | 2026-12-27 | 2026-12-31 | 六爻智能分析插件，支持起卦排盘、用神选取、六亲生克、动爻变化、旺衰分析及应期判断 |
| 95 | [ccsensen/dsh-plugin-meihua](https://github.com/ccsensen/dsh-plugin-meihua) | 0 | 2026-12-27 | 2026-12-31 | 梅花易数智能分析插件，支持起卦、体用生克、旺衰分析及应期判断 |
| 96 | [ccsensen/dsh-plugin-tarot](https://github.com/ccsensen/dsh-plugin-tarot) | 0 | 2026-12-27 | 2026-12-31 | 塔罗牌智能解读插件，支持智能选阵、随机抽牌、正逆位解读、多牌组合分析、四元素分析及趋势判断 |
| 97 | [CFITCorporation/dsh-action-action](https://github.com/CFITCorporation/dsh-action-action) | 0 | 2026-12-31 | 2026-12-31 | Adds selectable actions to the chat input; the model receives them as injected context and can reply with its own actions through tools, with an animated overlay for each. |
| 98 | [chhaimvchh-del/EditForAI](https://github.com/chhaimvchh-del/EditForAI) | 0 | 2026-12-31 | 2026-12-31 | EditForAI (SnapSpec): Chrome screenshot annotation extension plus a DSH plugin that turns exported spec.json files into implementation-ready prompts. |
| 99 | [cntunglam/dsh-better-advisor](https://github.com/cntunglam/dsh-better-advisor) | 0 | 2026-12-31 | 2026-12-31 | Executor/Advisor second-opinion workflow for DeepSeek Harness: gated consultations, loop gate, turn review, and outcome ledger. |
| 100 | [cq19284/dsh-patent-disclosure-skill](https://github.com/cq19284/dsh-patent-disclosure-skill) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness skill plugin for Chinese patent disclosures, patent search and reading, layout planning, application documents, and office-action assistance. |
| 101 | [Cristallin2006/DSH-CTF-Mode-Exp](https://github.com/Cristallin2006/DSH-CTF-Mode-Exp) | 0 | 2026-12-18 | 2026-12-31 | Full-stack CTF &amp; security analysis engine for DeepSeek Harness: solo-deep (L1 catalog, anti-prune pinning, self-pivot pulse), multi-Solver parallel orchestration &amp; strict supervised presets over sharded SQLite with 315 hot-reloadable method cards &amp; live topology. |
| 102 | [cryptify-corporation/reconstruct-dsh-plugin](https://github.com/cryptify-corporation/reconstruct-dsh-plugin) | 0 | 2026-12-01 | 2026-12-31 | Reconstruct plugin for DeepSeek Harness (DSH). Find reference products, generate UI code and integrate pages over MCP. |
| 103 | [DaBinBinah/dsh-bigbridge](https://github.com/DaBinBinah/dsh-bigbridge) | 0 | 2026-12-31 | 2026-12-31 | DSH大桥：登录自己的 WorkBuddy，就能在 DSH（DeepSeek Harness）里用它的模型 · X/推特 @yedabinbinah |
| 104 | [Darvinini-Xray/dsh-try-first](https://github.com/Darvinini-Xray/dsh-try-first) | 0 | 2026-12-31 | 2026-12-31 | TryFirst · 先试一下 \| Compare two small changes in DeepSeek Harness, edit locally and put only the chosen text back into your draft. |
| 105 | [design-muse-lab/dsh-design-muse](https://github.com/design-muse-lab/dsh-design-muse) | 0 | 2026-12-31 | 2026-12-31 | Design Muse turns a design brief into three distinct creative directions with insight, concept, palette, copy and art direction. |
| 106 | [DianJiCloud/tokenboo-plugins](https://github.com/DianJiCloud/tokenboo-plugins) | 0 | 2026-12-31 | 2026-12-31 | Tokenboo 拓普插件合集 · DeepSeek Harness (DSH) 与 OpenCode / Rune · 网页授权与国内 OSS 安装源 |
| 107 | [DSM93721/dsh-weiyang](https://github.com/DSM93721/dsh-weiyang) | 0 | 2026-12-31 | 2026-12-31 | 未央元神：DeepSeek Harness 的冻结基因型、有界表观发育与自进化插件工坊；含声明式 weiyang 模型网关。DSH plugin foundry with frozen genotype, bounded epigenome, and a declarative model gateway. Version 0.5.0, MIT. |
| 108 | [enheng-manwu/manwu-liudeng](https://github.com/enheng-manwu/manwu-liudeng) | 0 | 2026-12-31 | 2026-12-31 | 慢屋·琉灯：仿意识结构的本地连续自我与关系记忆原型（给 DeepSeek Harness 用的本地记忆插件，2.5 公开初版） \| Manwu Liudeng — a consciousness-structure-inspired prototype for local continuity-of-self and relationship memory, as a DeepSeek Harness memory plugin |
| 109 | [EternalNight996/dsh-mengbot-runtime](https://github.com/EternalNight996/dsh-mengbot-runtime) | 0 | 2026-12-31 | 2026-12-31 | MengBot voice runtime for DeepSeek Harness: voice input, read-aloud, realtime calls with floating assistant, quick screenshot and screen recording. |
| 110 | [ExplodingRDX/dsh-advisor](https://github.com/ExplodingRDX/dsh-advisor) | 0 | 2026-12-31 | 2026-12-31 | 顾问（Advisor）插件 for DeepSeek Harness：主模型按需把完整对话交给另一个模型审阅。兼容 DSH 0.4.0-rc.1，移植自 MiniMax Code；不做定期审阅。 |
| 111 | [ExplodingRDX/dsh-selection-assistant](https://github.com/ExplodingRDX/dsh-selection-assistant) | 0 | 2026-12-31 | 2026-12-31 | 划词助手（Selection Assistant）插件 for DeepSeek Harness：在任意 Windows 应用选中文字后弹出悬浮工具栏，调用 DSH 模型做翻译/解释/总结/优化，或搜索/复制/引用到当前对话。 |
| 112 | [fan56/dsh-model-favor](https://github.com/fan56/dsh-model-favor) | 0 | 2026-12-31 | 2026-12-31 | dsh plugin: two-pane model picker with prominent Think Level and persistent favorites |
| 113 | [FatFishNet/dsh-fatfish-handoff](https://github.com/FatFishNet/dsh-fatfish-handoff) | 0 | 2026-12-30 | 2026-12-31 | DeepSeek Harness 上下文交接插件是一个上下文管理工具：在 AI 会话被压缩后自动执行三项行为自检、恢复丢失的参考，并通过 /handoff 命令生成十一节结构化交接单，适用于 DeepSeek Harness 的会话连续性场景。 |
| 114 | [FF-94212/dsh-virtual-desk](https://github.com/FF-94212/dsh-virtual-desk) | 0 | 2026-12-31 | 2026-12-31 | DSH workbench: scoped files, shortcuts, local knowledge base |
| 115 | [first-rhineo/neot-personal-assistant](https://github.com/first-rhineo/neot-personal-assistant) | 0 | 2026-12-27 | 2026-12-31 | Neot 个人助理 — 基于 DeepSeek Harness (dsh) 与 EverOS 构建的零侵入个人助理前端与插件套件 |
| 116 | [GaoYangBenYang/dsh-plugin-workflow](https://github.com/GaoYangBenYang/dsh-plugin-workflow) | 0 | 2026-12-29 | 2026-12-31 | DeepSeek Harness（DSH）的工作流编排插件：可观察、可恢复的多会话 Agent 工作流，内置 Host 门禁校验、自动重试、审计日志与工作台。 |
| 117 | [Gemini-water14235/dsh-fine-grained-delegation](https://github.com/Gemini-water14235/dsh-fine-grained-delegation) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin: split broad tasks into precise subtasks, enforce concrete delivery checks, run independent review, and send gaps back to the same subagent for bounded rework. Includes a per-project GUI and CLI switch. |
| 118 | [Gemini-water14235/dsh-image-detail](https://github.com/Gemini-water14235/dsh-image-detail) | 0 | 2026-12-31 | 2026-12-31 | Image detail crops + enforced close-up review for DeepSeek Harness (DSH) read_image. License: MITNC-1.0 (MIT + NO CLAUDE). |
| 119 | [Ginorva/dsh-sweep](https://github.com/Ginorva/dsh-sweep) | 0 | 2026-12-30 | 2026-12-31 | Draggable floating orb cleaner for DeepSeek Harness: smart temp/cache scanning with nested-Git noise filtering, multi-project batch sweep, reversible quarantine with one-click restore, confirmed purge, and opt-in safe auto-quarantine. |
| 120 | [gintamamadao/dsh-session-later](https://github.com/gintamamadao/dsh-session-later) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness (DSH) plugin: mark sessions as Later, tag and organize them, with an optional switch to turn off native pinning. |
| 121 | [gomisc/dsh-home-assistant](https://github.com/gomisc/dsh-home-assistant) | 0 | 2026-12-31 | 2026-12-31 | Home Assistant plugin for DeepSeek Harness |
| 122 | [gosutry/dsh-preset-freehand-like](https://github.com/gosutry/dsh-preset-freehand-like) | 0 | 2026-12-22 | 2026-12-31 | Minimal Agent preset for DeepSeek Harness (DSH). Shell-first by design: call tools directly, or expose only run_code in PTC mode. Includes context-pruning compaction, token meter, and full output logs. Inspired by microsoft/FreeHand. |
| 123 | [gouqingping/ai-native-workbench-toolkit](https://github.com/gouqingping/ai-native-workbench-toolkit) | 0 | 2026-12-31 | 2026-12-31 | AI Native 智能工作台工具包：DSH 插件 + Codex MCP/Skill + 独立 Web 工作台，串联需求、AI 拆解、人工审批、任务看板、测试佐证与项目文档 |
| 124 | [gunian2022/deepseek-plugin-AI-company](https://github.com/gunian2022/deepseek-plugin-AI-company) | 0 | 2026-12-31 | 2026-12-31 | AI Company plugin for DeepSeek Harness - hire employee agents, set token salaries, manage positions and objectives, and let a CEO agent run the company within a monthly token budget. |
| 125 | [guowaytj/dsh-guoway-channel](https://github.com/guowaytj/dsh-guoway-channel) | 0 | 2026-12-31 | 2026-12-31 | 果唯云客服 deepseek harness插件 |
| 126 | [gxw20080404/dsh-cot-zh](https://github.com/gxw20080404/dsh-cot-zh) | 0 | 2026-12-30 | 2026-12-31 | DeepSeek Harness 思考链中文实时翻译插件：思考链正文、折叠预览与运行命令提示实时译成简体中文，可切换查看原文。 |
| 127 | [HAITAI-miauen/dsh-auth-cookie-guard](https://github.com/HAITAI-miauen/dsh-auth-cookie-guard) | 0 | 2026-11-02 | 2026-12-31 | Fix DeepSeek Harness cookie pileup |
| 128 | [Haydenzhou/dsh-workspace-organizer](https://github.com/Haydenzhou/dsh-workspace-organizer) | 0 | 2026-12-31 | 2026-12-31 | Workspace manager: a dedicated page reached from the sidebar entry, for drag-organizing workspaces and conversations. |
| 129 | [hebinghui666/dsh-session-tutorial](https://github.com/hebinghui666/dsh-session-tutorial) | 0 | 2026-12-31 | 2026-12-31 | Evidence-backed tutorial drafts from a DeepSeek Harness session: deterministic steps with seq evidence, nine checks, Markdown export, model tools and a studio panel. |
| 130 | [henry1996-yl/dsh-memory](https://github.com/henry1996-yl/dsh-memory) | 0 | 2026-12-31 | 2026-12-31 | Persistent memory plugin for DeepSeek Harness: runtime memory (USER.md / MEMORY.md), project docs, tagged memory spaces, AI tools and a management panel. |
| 131 | [hjw110520/dsh-curl](https://github.com/hjw110520/dsh-curl) | 0 | 2026-12-30 | 2026-12-31 | curl 调试台 — paste a curl command, send it, and inspect the JSON response inside DeepSeek Harness. |
| 132 | [hnmrxz/dsh-video-studio](https://github.com/hnmrxz/dsh-video-studio) | 0 | 2026-12-31 | 2026-12-31 | DSH code-animated explainer video studio plugin: spec-driven scenes, TTS timeline, warm BGM, QA and sidebar UI |
| 133 | [hongyi-zhang-x/dsh-batch-updates](https://github.com/hongyi-zhang-x/dsh-batch-updates) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness 插件批量更新中心 · Check, select and schedule plugin updates daily or weekly. |
| 134 | [hua-ri/dsh-session-persistence-postgres](https://github.com/hua-ri/dsh-session-persistence-postgres) | 0 | 2026-12-31 | 2026-12-31 | PostgreSQL session persistence and native storage settings for DeepSeek Harness |
| 135 | [HuseyinKirbas/dsh-conversation-cleaner](https://github.com/HuseyinKirbas/dsh-conversation-cleaner) | 0 | 2026-12-31 | 2026-12-31 | Permanently delete DeepSeek Harness conversations individually or in bulk, with a UI that follows the app language. |
| 136 | [Hyrixcy/dsh-im-remote-approval](https://github.com/Hyrixcy/dsh-im-remote-approval) | 0 | 2026-12-31 | 2026-12-31 | Queues manual DSH tool approvals for Weixin private chats and sends concise Chinese approval requests through dsh-im's native phone flow. |
| 137 | [hzliangbin/dsh-eyeprotect-ui](https://github.com/hzliangbin/dsh-eyeprotect-ui) | 0 | 2026-12-31 | 2026-12-31 | Eye-care theme with 20-minute distance-break and 30-minute stand-and-hydrate reminders for the DeepSeek Harness Web UI. |
| 138 | [ichuifeng/caqtd-v2](https://github.com/ichuifeng/caqtd-v2) | 0 | 2026-12-31 | 2026-12-31 | CAQTD v2 — 中国A股市场结构诊断框架：谱隙 λ₁/λ₂ · 已实现波动 RV · 资金合力 J_Y 三层诊断 + 六状态判读 + 季频资金背景（描述与监测，非预测） |
| 139 | [irideas/dsh-plugin-dot-use-dsh](https://github.com/irideas/dsh-plugin-dot-use-dsh) | 0 | 2026-12-29 | 2026-12-31 | Delegate to Dot. Run in DSH. 连接 ChatGPT Dots 与 DeepSeek Harness 的 MCP 插件，支持并行委派、跨会话交接成果和事件通知。 |
| 140 | [jarbirdops/jarbird-examples](https://github.com/jarbirdops/jarbird-examples) | 0 | 2026-12-29 | 2026-12-31 | Drop-in 2-line examples for calling Jarbird (OpenRouter-compatible API for Claude and GPT) with OpenAI SDK, Anthropic SDK, Claude Code, Codex CLI, LiteLLM, and OpenCode. |
| 141 | [Jenision/dsh-delete-session](https://github.com/Jenision/dsh-delete-session) | 0 | 2026-11-22 | 2026-12-31 | DeepSeek Harness (DSH) 插件：在侧边栏菜单中提供带二次确认的「永久删除对话」功能，彻底清理本地会话记录 |
| 142 | [Jenision/dsh-peak-context](https://github.com/Jenision/dsh-peak-context) | 0 | 2026-12-09 | 2026-12-31 | DeepSeek Harness (DSH) 插件：显示上下文窗口占用进度环，以及 DeepSeek 峰谷时段、节假日与实时单价 |
| 143 | [JensonJoePiova/dsh-local-llm-monitor](https://github.com/JensonJoePiova/dsh-local-llm-monitor) | 0 | 2026-12-31 | 2026-12-31 | DSH plugin that monitors your local LLM: per-request usage, duration, GPU VRAM sampling and llama.cpp config changes for tuning experiments. |
| 144 | [jhlbzl/dsh-draft-snippets](https://github.com/jhlbzl/dsh-draft-snippets) | 0 | 2026-12-31 | 2026-12-31 | Zero-token inline prompt snippet capsules with VS Code-style Tab/Shift+Tab placeholder jumping for the DeepSeek Harness composer (Alt+K or // trigger). |
| 145 | [jhlbzl/dsh-prompt-mirror](https://github.com/jhlbzl/dsh-prompt-mirror) | 0 | 2026-12-31 | 2026-12-31 | On-demand prompt retrospective and rework root-cause diagnosis for DeepSeek Harness: correction turns, one-shot rewrite, Draft Snippets export, and anonymized Top-3 blindspots. |
| 146 | [JIeJaitt/dsh-meegle](https://github.com/JIeJaitt/dsh-meegle) | 0 | 2026-12-31 | 2026-12-31 | Feishu Project (Meegle) requirements list for DeepSeek Harness — search, filter, sort, and start a DSH session from a requirement. |
| 147 | [JINLUOSHIJIN/dsh-deepseek-viewer](https://github.com/JINLUOSHIJIN/dsh-deepseek-viewer) | 0 | 2026-12-31 | 2026-12-31 | Read-only DeepSeek chat workbench and agent tools for DeepSeek Harness: search and read chat.deepseek.com history, cited conclusion cards, pinning, categories and export. |
| 148 | [JINLUOSHIJIN/dsh-dev-memory](https://github.com/JINLUOSHIJIN/dsh-dev-memory) | 0 | 2026-12-31 | 2026-12-31 | Workspace-aware, self-learning development memory for DeepSeek Harness: layered injection, devmem_* tools, offline auto-learning, Dreaming consolidation, provenance, correction/tombstone controls, associative links and growth rings. |
| 149 | [JINLUOSHIJIN/dsh-GameArtUnity](https://github.com/JINLUOSHIJIN/dsh-GameArtUnity) | 0 | 2026-12-31 | 2026-12-31 | Game-art prompt workbench for DeepSeek Harness: project visual DNA, 15 asset recipe types, four production modes, asset library, prompt-pack export and five agent tools. Does not bundle an image model. |
| 150 | [justbyteadmin/dsh-vibe-board](https://github.com/justbyteadmin/dsh-vibe-board) | 0 | 2026-12-31 | 2026-12-31 | Obsidian-backed ticket board and fresh-session Pull orchestrator for DeepSeek Harness |
| 151 | [KawenLab/dsh-scholarflow](https://github.com/KawenLab/dsh-scholarflow) | 0 | 2026-12-31 | 2026-12-31 | ScholarFlow for DSH — RSS and Atom literature briefs, single-paper chat and evidence comparison in ReviewLab. |
| 152 | [kiyose408/mentor-bench](https://github.com/kiyose408/mentor-bench) | 0 | 2026-12-31 | 2026-12-31 | Project-based coding mentor plugin for DeepSeek Harness: planning, unit breakdown, review annotations, assessment, knowledge cards, and read-only local Git awareness. |
| 153 | [kongkongruye/dsh-related-sessions](https://github.com/kongkongruye/dsh-related-sessions) | 0 | 2026-12-31 | 2026-12-31 | 相关会话：每轮对话结束后自动推荐相关旧会话；只推荐、不注入，点击才打开。DeepSeek Harness 插件。 |
| 154 | [Kosareva-Cloud/dsh-plugin-kosareva-cloud](https://github.com/Kosareva-Cloud/dsh-plugin-kosareva-cloud) | 0 | 2026-12-31 | 2026-12-31 | Плагин для DeepSeek Harness: модели OpenAI, Anthropic, Google, DeepSeek и других разработчиков по одному ключу Kosareva Cloud. Баланс и примерная стоимость сессии в рублях, каталог с ценами, понятные сообщения об ошибках. DeepSeek Harness plugin for the Kosareva Cloud API. |
| 155 | [Kris-2023/dsh-session-drag](https://github.com/Kris-2023/dsh-session-drag) | 0 | 2026-12-31 | 2026-12-31 | DSH session library organizer: drag &amp; drop across workspaces, bulk panel, tags &amp; notes, pinned Running/Unread virtual sections, 30-day archived auto-purge |
| 156 | [l77788/dsh-chatglm-bridge](https://github.com/l77788/dsh-chatglm-bridge) | 0 | 2026-12-31 | 2026-12-31 | DSH bridge for Zhipu Qingyan desktop: streaming reasoning, image understanding, points statistics and WorkBuddy-style management UI |
| 157 | [LaoBiDeng321/dsh-qq](https://github.com/LaoBiDeng321/dsh-qq) | 0 | 2026-12-30 | 2026-12-31 | DSH 的 QQ 通道插件：OneBot v11 直连，把私聊和群聊映射成独立的 DeepSeek Harness 会话——收发消息与文件、表情收藏、长回复渲染成图、定时和随机主动唤醒。 |
| 158 | [Leo-Ning/dsh-ucu-requests](https://github.com/Leo-Ning/dsh-ucu-requests) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin for UCU requests. Based on UCU; install and run UCU first. 基于 UCU 的 DSH 插件，需先安装并运行 UCU。 |
| 159 | [Lingfengalg/studyos-campus-dsh](https://github.com/Lingfengalg/studyos-campus-dsh) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness study plugin: local course material search, textbook and past paper indexing, and opt-in StudyOS Campus MCP tools. |
| 160 | [liu2208/dsh-run-notifier](https://github.com/liu2208/dsh-run-notifier) | 0 | 2026-12-31 | 2026-12-31 | Bottom-right desktop and in-page notices for DSH sessions that finish a turn or wait for confirmation. |
| 161 | [liujianqiao701/dsh-perf-test-framework](https://github.com/liujianqiao701/dsh-perf-test-framework) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness 性能测试插件（JMeter 驱动）：页面接口探索 + 逐接口并发阶梯求最大安全并发 + 8 类压测场景 + 报告/优化建议（OpenAPI-free, bundled runtime） |
| 162 | [liulei199409/dsh-stay-awake](https://github.com/liulei199409/dsh-stay-awake) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin: keep the computer awake while any agent, subagent or background job runs, or while the DSH window is in the foreground. |
| 163 | [Liunian520/dsh-local-cli](https://github.com/Liunian520/dsh-local-cli) | 0 | 2026-12-31 | 2026-12-31 | 在 DeepSeek Harness 原生会话中使用 Codex CLI 和 Antigravity CLI，支持流式回复、跨轮续聊、模型选择与权限切换。 |
| 164 | [Ljh15224052032/dsh-mermaid-reader](https://github.com/Ljh15224052032/dsh-mermaid-reader) | 0 | 2026-12-31 | 2026-12-31 | DSH plugin: reading mode for dsh-mermaid 0.6.0 - hide the toolbar, keep copy, download and fullscreen. |
| 165 | [loglixiaobu/dsh-mixvoice](https://github.com/loglixiaobu/dsh-mixvoice) | 0 | 2026-12-31 | 2026-12-31 | MixVoice — 中英混说听写、单句回听与本地中英比对。Chinese and English dictation with per-phrase review for DeepSeek Harness. |
| 166 | [Lswn/dsh-office-meta-stamp](https://github.com/Lswn/dsh-office-meta-stamp) | 0 | 2026-10-23 | 2026-12-31 | DeepSeek Harness 插件：生成文档自动署你的名和生成时间 \| 支持 Office / PDF / EPUB，其余字节不动 |
| 167 | [Lswn/dsh-session-del](https://github.com/Lswn/dsh-session-del) | 0 | 2026-12-30 | 2026-12-31 | DeepSeek Harness 插件：删除对话时一并删掉它创建的工作区文件 \| 归属日志只记路径与哈希，空目录一并清理，其余文件不动 |
| 168 | [luckyzOvO/dsh-strength-rank](https://github.com/luckyzOvO/dsh-strength-rank) | 0 | 2026-12-31 | 2026-12-31 | 按第三方评测榜单评分排序并聚合 DSH 可选模型的插件 |
| 169 | [lxin97/dsh-pet-stock](https://github.com/lxin97/dsh-pet-stock) | 0 | 2026-12-31 | 2026-12-31 | Windows desktop whale-girl pet for DeepSeek Harness: double-click pops up the latest Shanghai Composite Index level; single-click restores a minimized or background DSH window while keeping it maximized/full-screen. |
| 170 | [Lygus-496/dsh-cyui](https://github.com/Lygus-496/dsh-cyui) | 0 | 2026-11-14 | 2026-12-31 | CYUI — 深色氛围主题 for DeepSeek Harness：可导入的壁纸（缩放/填充/对齐/压暗/磨砂）、来电式启动屏、赛博数据流光效与手绘菜单图标。 |
| 171 | [M4rester/dsh-learning](https://github.com/M4rester/dsh-learning) | 0 | 2026-12-25 | 2026-12-31 | A personal tutor preset and dashboard for DeepSeek Harness: diagnostics, plans, step-by-step practice, review reminders, progress charts and a knowledge graph. UI: Russian. |
| 172 | [MADTeacher/dsh-video-editor](https://github.com/MADTeacher/dsh-video-editor) | 0 | 2026-12-31 | 2026-12-31 | Video editor plugin for DeepSeek Harness: agent-first montage by transcript, cuts, reels, subtitles and rendering with a chat tab for review and manual touches. |
| 173 | [mako-o-o/dsh-my-toutiao](https://github.com/mako-o-o/dsh-my-toutiao) | 0 | 2026-12-31 | 2026-12-31 | 今日头条DSH摸🐟️小插件 |
| 174 | [mandapi-ai/dsh-plugin-mandapi](https://github.com/mandapi-ai/dsh-plugin-mandapi) | 0 | 2026-12-30 | 2026-12-31 | MandAPI para DeepSeek Harness. Compare preços de modelos, acompanhe seu saldo e consulte os gastos por sessão no DSH. |
| 175 | [maxzuqi/dsh-crossdev](https://github.com/maxzuqi/dsh-crossdev) | 0 | 2026-12-31 | 2026-12-31 | CrossDev 跨设备项目接力插件：用私有 Git 远端同步项目，并通过 .crossdev/HANDOFF.md 在两台电脑之间交接 agent 上下文。 |
| 176 | [mentalflow-c/dsh-session-nuker](https://github.com/mentalflow-c/dsh-session-nuker) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin: permanently delete any conversation from its session menu. |
| 177 | [mentu420/dsh-command-menu-search](https://github.com/mentu420/dsh-command-menu-search) | 0 | 2026-12-22 | 2026-12-31 | Ctrl/Cmd+F in-session search and Ctrl/Cmd+Shift+F command menu for DeepSeek Harness, backed by local SQLite FTS5 |
| 178 | [mentu420/dsh-mail-suite](https://github.com/mentu420/dsh-mail-suite) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness mail suite: multi-account QQ/Gmail mailbox, triage, translation, notifications and guarded auto-reply. |
| 179 | [mentu420/dsh-notify-plus](https://github.com/mentu420/dsh-notify-plus) | 0 | 2026-12-16 | 2026-12-31 | DeepSeek Harness 桌面通知插件：审批/提问/轮次完成/会话结束/出错，以及 dsh-run-scripts 运行状态通知 |
| 180 | [mikazuhe13-ui/dsh-deepstudy](https://github.com/mikazuhe13-ui/dsh-deepstudy) | 0 | 2026-12-31 | 2026-12-31 | DeepStudy · DeepSeek Harness 学习工作台 |
| 181 | [mizuki5101/dsh-feedback-guard](https://github.com/mizuki5101/dsh-feedback-guard) | 0 | 2026-12-31 | 2026-12-31 | DSH 会话反馈前的本地敏感内容预检：分组展示、脱敏上下文与一次最终确认。 |
| 182 | [mk43/magic-prompt](https://github.com/mk43/magic-prompt) | 0 | 2026-12-29 | 2026-12-31 | DeepSeek Harness 原生提示词库：个人、公共与动态提示词，一键复制、键入或直接发送。 |
| 183 | [Momojie-S/dsh-codex](https://github.com/Momojie-S/dsh-codex) | 0 | 2026-12-31 | 2026-12-31 | DSH 插件：嵌入连接独立 Codex app-server 的 Codex 对话页，并封装 codex CLI 工具 |
| 184 | [Mr54233/dsh-shadow-reader](https://github.com/Mr54233/dsh-shadow-reader) | 0 | 2026-12-31 | 2026-12-31 | A local TXT and EPUB reader plugin for DeepSeek Harness |
| 185 | [Mvyvn/dsh-jlink](https://github.com/Mvyvn/dsh-jlink) | 0 | 2026-12-31 | 2026-12-31 | 在 DeepSeek Harness 会话里按板子选择 J-Link，支持本机 USB 和 Windows 局域网直连。Per-session J-Link selector for DSH Web, with an optional Windows Bridge. |
| 186 | [naiqiu-cat/dsh-update-notes](https://github.com/naiqiu-cat/dsh-update-notes) | 0 | 2026-12-30 | 2026-12-31 | 在 DSH 桌面端查看新版本更新说明的插件 |
| 187 | [netscapkdjfjjd/dsh-skilltree-kb](https://github.com/netscapkdjfjjd/dsh-skilltree-kb) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness 五级技能树知识库 MCP 插件：按需检索节点与经验卡，信任分级、字节预算、体检门禁、本地调用日志。 |
| 188 | [newcoderKyle/dsh-browser-studio](https://github.com/newcoderKyle/dsh-browser-studio) | 0 | 2026-12-31 | 2026-12-31 | Browser Studio for DeepSeek Harness: page element annotations, live style editing, and a liquid-glass floating chat over the fullscreen sidebar browser. |
| 189 | [NHHY7/dsh-style-voice-continuity](https://github.com/NHHY7/dsh-style-voice-continuity) | 0 | 2026-12-31 | 2026-12-31 | 极简文风延续插件：只读本地已确认章节，提炼 ≤600 字风格基线，写前供约束、写后定位命中句。 |
| 190 | [NineSkiesNight/dsh-fish-shop](https://github.com/NineSkiesNight/dsh-fish-shop) | 0 | 2026-12-31 | 2026-12-31 | 小肥鱼商店：把本机消耗的 token 折算成虚拟鱼币，在侧边栏商店里兑换虚拟食物和小物；纯模拟、不涉及现实支付。Token-to-virtual-currency shop plugin for DeepSeek Harness (DSH). |
| 191 | [ningqi24/dsh-local-model-switch-all](https://github.com/ningqi24/dsh-local-model-switch-all) | 0 | 2026-12-31 | 2026-12-31 | Unified model switch for dsh-go: pick one model in the panel and make every conversation use it (default model, archived chats, running chats, thinking level). |
| 192 | [niushou/dsh-inkwell](https://github.com/niushou/dsh-inkwell) | 0 | 2026-12-31 | 2026-12-31 | 墨井 · 弧光（InkWell Arc）— 面向 DeepSeek Harness 的长篇小说创作流水线插件：以罗伯特·麦基的场景判据与英雄之旅 12 阶段为骨架，12 步门禁链 + 八角色协作 + 作者唯一放行，把「这场戏成不成立」变成可执行判定。 |
| 193 | [Nu11Point3r/dsh-integration-organizer](https://github.com/Nu11Point3r/dsh-integration-organizer) | 0 | 2026-12-18 | 2026-12-31 | DSH 集成分类：自定义设置导航分组与排序，通过 DSH 配置服务保存布局。 |
| 194 | [nurzanjefry/dsh-slacker](https://github.com/nurzanjefry/dsh-slacker) | 0 | 2026-12-31 | 2026-12-31 | Reusable Slack integration for DeepSeek Harness (DSH): a zero-dependency plugin using the official Slack Web API and Socket Mode, with app manifests, setup guide, tests, and standards. MIT licensed. Tested on Windows 11; macOS and Linux are not tested. |
| 195 | [nyChers/dsh-connect-tokenplus](https://github.com/nyChers/dsh-connect-tokenplus) | 0 | 2026-12-31 | 2026-12-31 | TokenPlus (词元优选) 一站式 Token 智能调度平台。DeepSeek Harness 插件，支持模型自动发现、连接配置与模型显示/隐藏管理。 |
| 196 | [Offtt/dsh-media-library](https://github.com/Offtt/dsh-media-library) | 0 | 2026-12-31 | 2026-12-31 | DSH 插件：我的影视库——海报墙搜索（JustWatch/B站，免 Key）、AI 联网搜源真实磁力（Tracker 实测做种）、追番自动跟新、豆瓣短评与备份 |
| 197 | [partnerrr/dsh-session-bar](https://github.com/partnerrr/dsh-session-bar) | 0 | 2026-12-31 | 2026-12-31 | Windows desktop top status bar for DeepSeek Harness sessions |
| 198 | [PerryLink/dsh-graft-pack](https://github.com/PerryLink/dsh-graft-pack) | 0 | 2026-12-31 | 2026-12-31 | Single-entrypoint migration &amp; onboarding meta-plugin for DeepSeek Harness (DSH): bundles Core 4 migration/grafting plugins with zero-plaintext secret stripping, lossless cordis.patch.yml merging, and one-restart Addon presets. |
| 199 | [ppw2004/dsh-workflow-studio](https://github.com/ppw2004/dsh-workflow-studio) | 0 | 2026-12-31 | 2026-12-31 | Workflow Studio for DeepSeek Harness: visual DAG authoring, embedded Temporal-lite runtime, and a Temporal workbench. |
| 200 | [PrinceFPF/dsh-dropmail-view](https://github.com/PrinceFPF/dsh-dropmail-view) | 0 | 2026-12-31 | 2026-12-31 | DropMail temporary inbox sidebar panel for DeepSeek Harness: create mailboxes, receive mail in the background, restore saved mail across restarts, and manage messages without opening a session. |
| 201 | [proyrbreginald/dsh-elevator-sim](https://github.com/proyrbreginald/dsh-elevator-sim) | 0 | 2026-12-31 | 2026-12-31 | DSH plugin: left-sidebar Elevator Simulator dashboard with elevator type switch, bundled Weibang simulator source, and a DSH plugin market index |
| 202 | [PublicscienceGongling/dsh-global-declaration](https://github.com/PublicscienceGongling/dsh-global-declaration) | 0 | 2026-12-31 | 2026-12-31 | 全局声明（Global Declarations）：把公告与环境变化以「下次执行带入」的运行时上下文或「一次性插入」投递到 DSH 会话，支持逐会话回执、单独发送与撤回声明。Deliver declarations to DSH sessions as next-run runtime context or one-shot inbox injection, with per-session receipts, single-session send and counter-declaration retractions. |
| 203 | [Purerewrite/dsh-go-codex-quota](https://github.com/Purerewrite/dsh-go-codex-quota) | 0 | 2026-12-31 | 2026-12-31 | DSH Go Android 原生插件，在输入框上方显示 Codex CLI 账号的 5 小时与每周剩余额度、重置倒计时，支持手动和定时刷新。 |
| 204 | [qgao233/dsh-workflow](https://github.com/qgao233/dsh-workflow) | 0 | 2026-12-29 | 2026-12-31 | 为 DeepSeek Harness 提供可视化、可执行的工作流画布。(A visual, executable node-based workflow canvas for DeepSeek Harness) |
| 205 | [QIFANAI/dsh-abyssal-echo](https://github.com/QIFANAI/dsh-abyssal-echo) | 0 | 2026-12-31 | 2026-12-31 | Abyssal Echo - a DeepSeek Harness (DSH) plugin that turns Agent runs into a WebGL2 deep-sea sonar theatre. Live session telemetry (read-only, privacy-first) or a 150s offline replay. |
| 206 | [RaneVale/dsh-cherry-plus](https://github.com/RaneVale/dsh-cherry-plus) | 0 | 2026-12-31 | 2026-12-31 | Sign in to Cherry Plus inside DeepSeek Harness and use Cherry Cloud models as a native DSH LLM provider. |
| 207 | [RaneVale/dsh-safe-cleanup](https://github.com/RaneVale/dsh-safe-cleanup) | 0 | 2026-12-31 | 2026-12-31 | 「安全清理」—— DeepSeek Harness 通用清理插件：分类扫描缓存与孤儿文件，风险分档、两段式确认、可恢复隔离区；结构性保护 DSH 修改过的系统/配置文件及全部已装插件数据。 |
| 208 | [Ri0n72Y/dsh-native-tts](https://github.com/Ri0n72Y/dsh-native-tts) | 0 | 2026-12-19 | 2026-12-31 | tts tools that generate voices using native dsh service |
| 209 | [RichFerry/dsh-composer-voice-mode](https://github.com/RichFerry/dsh-composer-voice-mode) | 0 | 2026-12-31 | 2026-12-31 | Unofficial community plugin for DeepSeek Harness: an in-composer voice mode with five bars / cross in the send slot and stage + final reply read-aloud. |
| 210 | [Ricky2576/dsh-quote-optimize](https://github.com/Ricky2576/dsh-quote-optimize) | 0 | 2026-12-31 | 2026-12-31 | Improve quoting in DeepSeek Harness: click a quote to preview, copy, or expand it in Markdown, and quote chat selections or whole messages in one click. |
| 211 | [rihgtking/dsh-crash-avoidance](https://github.com/rihgtking/dsh-crash-avoidance) | 0 | 2026-12-31 | 2026-12-31 | Postmortems of three real DeepSeek Harness incidents (Windows ACL/integrity, profile dependency duplication, preview API change), an upgrade regression checklist, and a multi-frame zstd log audit script. Unofficial. |
| 212 | [rihgtking/dsh-web-search-router](https://github.com/rihgtking/dsh-web-search-router) | 0 | 2026-12-31 | 2026-12-31 | Per-query web-search router for DeepSeek Harness (DSH): dsh-web-search-tavily 0.5.1 — Tavily vs built-in search with fallback/cooldowns, real usage, deep extract, cache, quota guard, and extract/map/crawl/research actions. Plus a Tavily API/MCP guide. Unofficial. |
| 213 | [rsrrtq/dsh-session-folders](https://github.com/rsrrtq/dsh-session-folders) | 0 | 2026-12-31 | 2026-12-31 | DSH Host plugin that creates and synchronizes a workspace folder for each new session title. |
| 214 | [s2396/dsh-ppt-polish](https://github.com/s2396/dsh-ppt-polish) | 0 | 2026-12-29 | 2026-12-31 | PPT 精修工作台：在 DeepSeek Harness 中框选原生 PPTX 的局部，让 AI 精细改稿、校验并版本化，补足整份生成后局部不满意的最后一公里。 |
| 215 | [Serein-Lo/dsh-token-ledger](https://github.com/Serein-Lo/dsh-token-ledger) | 0 | 2026-12-31 | 2026-12-31 | Local token usage and cost ledger for DeepSeek Harness (DSH): peak/off-peak pricing, per-session and per-account breakdown, official balance display, desktop float. |
| 216 | [serpapi/dsh-web-search-serpapi](https://github.com/serpapi/dsh-web-search-serpapi) | 0 | 2026-12-31 | 2026-12-31 | SerpApi web search provider for DeepSeek Harness. |
| 217 | [shangyunqiang1/dsh-cad-simulation](https://github.com/shangyunqiang1/dsh-cad-simulation) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin: GemCAD CAD and simulation runtime with an interactive offline CAD window, MCP proxy, and 8 engineering skills. |
| 218 | [sheecegardezi/dsh-desktop-control](https://github.com/sheecegardezi/dsh-desktop-control) | 0 | 2026-12-31 | 2026-12-31 | DSH plugin: see your monitors with GPU OCR and drive the real mouse &amp; keyboard like a human (Linux X11). 12 desktop_* tools + bundled agent skill. |
| 219 | [Shiwu-Git/dsh-file-publisher](https://github.com/Shiwu-Git/dsh-file-publisher) | 0 | 2026-12-31 | 2026-12-31 | DSH plugin: publish local files and folders as controlled, expiring HTTPS share links |
| 220 | [shyguochao/dsh-macos-adapt](https://github.com/shyguochao/dsh-macos-adapt) | 0 | 2026-12-31 | 2026-12-31 | macOS adaptation for DeepSeek Harness (DSH): auto-convert clipboard screenshots (TIFF/BMP/HEIC…) to PNG before paste. |
| 221 | [sidleo/dsh-rule-switcher](https://github.com/sidleo/dsh-rule-switcher) | 0 | 2026-12-31 | 2026-12-31 | Rule Switcher for DeepSeek Harness: per-session composable working rules for the system prompt. |
| 222 | [skykuler/dsh-start-up](https://github.com/skykuler/dsh-start-up) | 0 | 2026-12-31 | 2026-12-31 | A configurable start-up gate for DSH Desktop with measured stage timings and review-first maintenance checks. |
| 223 | [so1lab/dsh-so1mate](https://github.com/so1lab/dsh-so1mate) | 0 | 2026-12-23 | 2026-12-31 | 守一桌伴 · 用 DeepSeek Harness 的模型和 3D 桌宠对话、联网查询与语音互动 \| So1Mate 3D desktop companion for DSH on Windows |
| 224 | [Spacr8507/dsh-apk-dev-preset](https://github.com/Spacr8507/dsh-apk-dev-preset) | 0 | 2026-12-31 | 2026-12-31 | DSH APK 工具对话模式：拆包、回编译、签名、校验，少工具、按需技能 |
| 225 | [sparkjokerben/dsh-instructions](https://github.com/sparkjokerben/dsh-instructions) | 0 | 2026-12-19 | 2026-12-31 | DeepSeek Harness plugin for user instructions and system prompt |
| 226 | [sparkjokerben/dsh-update](https://github.com/sparkjokerben/dsh-update) | 0 | 2026-12-30 | 2026-12-31 | DeepSeek Harness plugin: update all installed third-party npm plugins from the Plugins page, with manual confirmation before a Web UI refresh or DSH restart. |
| 227 | [suvetan/dsh-chat-canvas](https://github.com/suvetan/dsh-chat-canvas) | 0 | 2026-12-31 | 2026-12-31 | Chat Canvas plugin for the DSH Web UI |
| 228 | [tdppx/dsh-fishsense-browse](https://github.com/tdppx/dsh-fishsense-browse) | 0 | 2026-12-31 | 2026-12-31 | FishSense · Windows 独立音视频分析。支持 DSH 桌面附件、公开视频、本机 HTTP 与 JavaScript 接口，可选联动小鱼 dsh-fish-soul。 |
| 229 | [tegusi270/dsh-pet-mn](https://github.com/tegusi270/dsh-pet-mn) | 0 | 2026-12-31 | 2026-12-31 | dsh-pet 的中文 / 传统蒙古文双模式定制版：Menk Vran Tig 字体、蒙古袍男孩角色包 |
| 230 | [tiagobandeira/dsh-session-flows](https://github.com/tiagobandeira/dsh-session-flows) | 0 | 2026-12-31 | 2026-12-31 | Session flows — a multi-agent workflow panel for DeepSeek Harness. |
| 231 | [tiwolf/dsh-asset-precipitation](https://github.com/tiwolf/dsh-asset-precipitation) | 0 | 2026-12-31 | 2026-12-31 | Tool asset precipitation and governance plugin for DeepSeek Harness: captures, governs, searches, and recommends reusable tool assets. |
| 232 | [TTZY123537/dsh-auto-continue](https://github.com/TTZY123537/dsh-auto-continue) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness (DSH) plugin: automatically monitors every user session and continues a failed turn after a backoff delay, showing session titles in a sidebar panel. |
| 233 | [tuoyi0303/dsh-4a-video-ad-script-generator](https://github.com/tuoyi0303/dsh-4a-video-ad-script-generator) | 0 | 2026-12-30 | 2026-12-31 | 用于 DeepSeek Harness 的 4A 风格视频广告脚本生成技能 |
| 234 | [ty1972873004/dsh-agentreceipt](https://github.com/ty1972873004/dsh-agentreceipt) | 0 | 2026-12-31 | 2026-12-31 | AgentReceipt for DeepSeek Harness: end every turn with an acceptance receipt — what changed, scope, tests run, tokens and cost. |
| 235 | [unknown3310v0/dsh-web-icon](https://github.com/unknown3310v0/dsh-web-icon) | 0 | 2026-12-31 | 2026-12-31 | Real website icons for external links in DSH chat, web-search results, and Markdown previews. DSH 聊天、联网搜索与 Markdown 预览的外部链接真实网站图标。 |
| 236 | [victoriawey/victoria-wey-plugin](https://github.com/victoriawey/victoria-wey-plugin) | 0 | 2026-12-28 | 2026-12-31 | Cross-border Trade Scouting Agent — finds and qualifies buyers or suppliers globally, with dedicated search in China |
| 237 | [vrvtvy/dsh-workspace-file-references](https://github.com/vrvtvy/dsh-workspace-file-references) | 0 | 2026-12-31 | 2026-12-31 | 在对话框输入 @ 引用文件时，同时列出会话工作区环境中所有目录的文件和文件夹，而不只是主工作目录。 |
| 238 | [wangzhanchang/mitagleam](https://github.com/wangzhanchang/mitagleam) | 0 | 2026-12-31 | 2026-12-31 | MitaGleam · 弥它灵光——偶尔的灵光，让创造涌现。这个 DSH 插件，不是多给一个答案，是改变答案生成的路径。A DSH creative thinking plugin for DeepSeek Harness. |
| 239 | [wengyirong/dsh-mcp-apps-ui](https://github.com/wengyirong/dsh-mcp-apps-ui) | 0 | 2026-12-31 | 2026-12-31 | MCP Apps host for DeepSeek Harness: renders interactive MCP _meta.ui HTML cards, with DSH 0.4 compatibility. |
| 240 | [white-elephant-li/dsh-feishu-connect](https://github.com/white-elephant-li/dsh-feishu-connect) | 0 | 2026-12-31 | 2026-12-31 | Feishu remote for DeepSeek Harness: built-in Feishu account and lark-cli, message DSH from Feishu with a settings page. |
| 241 | [whm2222/dsh-chat-bubbles](https://github.com/whm2222/dsh-chat-bubbles) | 0 | 2026-12-31 | 2026-12-31 | Chat bubble frames for DeepSeek Harness: separate process echo, thinking summaries, and final answers. |
| 242 | [whm2222/dsh-file-manager](https://github.com/whm2222/dsh-file-manager) | 0 | 2026-12-31 | 2026-12-31 | Workspace file manager for DeepSeek Harness: sidebar entry, floating window, main panel, upload/download/edit/preview/search. |
| 243 | [windycylind/samefont-ai-mcp](https://github.com/windycylind/samefont-ai-mcp) | 0 | 2026-12-31 | 2026-12-31 | Official Remote MCP server &amp; Agent Skills for SameFont AI (https://samefontai.com) — edit text in images with the same font online. |
| 244 | [winson-young/dsh-shelldock](https://github.com/winson-young/dsh-shelldock) | 0 | 2026-12-24 | 2026-12-31 | 为 DeepSeek Harness 打造的现代化 SSH 客户端，集多会话终端、SFTP 文件管理、实时监控与 AI 辅助运维于一体。A modern SSH &amp; SFTP client for DeepSeek Harness. |
| 245 | [wioaa/dsh-breed](https://github.com/wioaa/dsh-breed) | 0 | 2026-12-31 | 2026-12-31 | DSH data-change audit and recovery guard plugin, named in tribute to hackpascal's Breed bootloader: fs/child_process attribution, quarantine-before-delete, emergency snapshots, workspace/session repair. |
| 246 | [XianyunFu/DeepSticky](https://github.com/XianyunFu/DeepSticky) | 0 | 2026-12-31 | 2026-12-31 | Colorful sticky notes in the DeepSeek Harness sidebar — 8 themes, screenshots and text, saved locally. |
| 247 | [xiaomingshidai/dsh-auto-plugin-upgrade](https://github.com/xiaomingshidai/dsh-auto-plugin-upgrade) | 0 | 2026-12-31 | 2026-12-31 | After DeepSeek Harness upgrades, automatically updates enabled registry-installed plugins to the newest compatible stable version. |
| 248 | [Xiaoyu-hub/dsh-dora-cli-game-development](https://github.com/Xiaoyu-hub/dsh-dora-cli-game-development) | 0 | 2026-12-31 | 2026-12-31 | Dora SSR 游戏开发技能 · 用 DeepSeek Harness 创建、预览和调试 2D、3D 游戏，支持 TypeScript 和 Lua |
| 249 | [xiaT-a/dsh-quark-jianying-bridge](https://github.com/xiaT-a/dsh-quark-jianying-bridge) | 0 | 2026-12-31 | 2026-12-31 | DSH plugin + node worker: orchestrate Quark Drive -&gt; Jianying AI editing/creation -&gt; Quark Drive over a reverse SSH tunnel. |
| 250 | [xingcheng214/dsh-screenshot-composer](https://github.com/xingcheng214/dsh-screenshot-composer) | 0 | 2026-12-31 | 2026-12-31 | Screenshot to composer for DeepSeek Harness (DSH): screenshot button, customizable global shortcut, region/window/all-display capture, and direct insertion into the composer. |
| 251 | [xinlianshu/dsh-safe-session-delete](https://github.com/xinlianshu/dsh-safe-session-delete) | 0 | 2026-12-31 | 2026-12-31 | Safely permanently delete DSH sessions through the official deletion API. Refuses active or unverifiable work; shared attachments are not deleted. |
| 252 | [xiny3929-dotcom/dsh-go-token-total](https://github.com/xiny3929-dotcom/dsh-go-token-total) | 0 | 2026-12-31 | 2026-12-31 | DSH Go 原生插件：在输入框状态条和右侧栏「插件」页显示所有本地对话累计消耗的 Token，含缓存读取、本对话用量与对话排行。Native token-total panel for DSH Go. |
| 253 | [Xuan88888/dsh-opencode-go-quota](https://github.com/Xuan88888/dsh-opencode-go-quota) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin: OpenCode Go quota in the sidebar footer |
| 254 | [xuleo1126/dsh-bilibili-notes](https://github.com/xuleo1126/dsh-bilibili-notes) | 0 | 2026-12-28 | 2026-12-31 | 随堂记：DSH 课程视频观察与 Word 知识笔记插件 |
| 255 | [xupengchong-del/dsh-next-suggestion](https://github.com/xupengchong-del/dsh-next-suggestion) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin: inline follow-up message suggestion via auxiliary model, optional auto-send, timed auto-answer for choice cards, and user prompt assertions. |
| 256 | [xvyu666/ai-toolkit](https://github.com/xvyu666/ai-toolkit) | 0 | 2026-12-31 | 2026-12-31 | 我的常用 AI 方案、Agent Skill 与插件集合 \| A curated collection of AI solutions, agent skills, and plugins. |
| 257 | [y-Adrian/better-green](https://github.com/y-Adrian/better-green) | 0 | 2026-12-31 | 2026-12-31 | 豆沙绿 / Better Green — an eye-friendly bean-paste green theme for DeepSeek Harness with 10 registered light/dark themes, WCAG AA verified contrast and a bilingual settings console. |
| 258 | [yanshiagt/windowsill](https://github.com/yanshiagt/windowsill) | 0 | 2026-12-31 | 2026-12-31 | 看天气，留便条 —— 给 DeepSeek Harness 开一扇能跟 AI 一起记事的窗：实时晴雨天幕 · 二十四节气 · AI 对话 / \`/提醒\` 0 Token 记事 · iCloud / QQ / 钉钉 / 飞书 CalDAV 多端同步 |
| 259 | [yanxiu0614/insite-browser](https://github.com/yanxiu0614/insite-browser) | 0 | 2026-12-31 | 2026-12-31 | Browse your intranet and self-hosted apps through one authenticated web page — a zero-dependency same-origin path-mirroring proxy, DSH plugin and standalone npx server. Per-target cookies, device views, SSRF hardening. |
| 260 | [yeahhh-z/dsh-effort-deck](https://github.com/yeahhh-z/dsh-effort-deck) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness 模型与推理强度控制台插件：输入框模型弹层、推理强度滑块、Agent Teams 开关与十套皮肤。 |
| 261 | [yiQi-AcembreStellure/dsh-project-session-controller-preset](https://github.com/yiQi-AcembreStellure/dsh-project-session-controller-preset) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness agent preset for project-scoped AI session governance, autonomous dispatch, child-turn reports, and bundled event-condition automation through native Schedule. |
| 262 | [yldst-dev/dsh-tools](https://github.com/yldst-dev/dsh-tools) | 0 | 2026-12-30 | 2026-12-31 | DeepSeek Harness all-in-one bundle: manual provider switcher (DeepSeek, Venice, OpenRouter), safe workspace and session cleaner, on-demand MCP connection with 120-tool budget loader, and 100% Korean localization. |
| 263 | [YS0400/dsh-word-naturalstyle](https://github.com/YS0400/dsh-word-naturalstyle) | 0 | 2026-12-31 | 2026-12-31 | DeepSeek Harness plugin that constrains Word .docx generation and audits python-docx template fingerprints, spacing, East Asian fonts and document layout. |
| 264 | [zc214437515/dsh-requirement-confirm](https://github.com/zc214437515/dsh-requirement-confirm) | 0 | 2026-12-31 | 2026-12-31 | DSH 插件「需求澄清确认官」：发送前优化提示词并替换输入框，模型动手前先复述理解并请求确认，有歧义时逐项给出建议式选择题。 |
| 265 | [zcrmain-beep/dsh-skill-deploy-check](https://github.com/zcrmain-beep/dsh-skill-deploy-check) | 0 | 2026-12-28 | 2026-12-31 | DeepSeek Harness 插件：在左侧栏检查电气原理图网络提取、smc2kit、HMI 数据库三个离线技能包的本地部署状态 · DSH plugin to check local deployment status of offline skill bundles |
| 266 | [zdy1556142930/dsh-tezhan-xianfeng-en](https://github.com/zdy1556142930/dsh-tezhan-xianfeng-en) | 0 | 2026-12-31 | 2026-12-31 | Tezhan Vanguard v0.2.0-rc.8 - DeepSeek Harness plugin for one accountable expert, controlled workflows, self-review, an auditable archive and a live mission dashboard (English edition). |
| 267 | [zdy1556142930/dsh-tezhan-xianfeng-zh](https://github.com/zdy1556142930/dsh-tezhan-xianfeng-zh) | 0 | 2026-12-31 | 2026-12-31 | 特战先锋（Tezhan Vanguard）：面向 DeepSeek Harness 的单专家任务系统，提供受控 DAG、带审批门的能力目录、自动并发、实时任务看板与可审计交付。 |
| 268 | [zdy1556142930/dsh-zongcai-thinktank-en](https://github.com/zdy1556142930/dsh-zongcai-thinktank-en) | 0 | 2026-12-31 | 2026-12-31 | Zongcai Thinktank v0.10.0-rc.8 (English edition) - a multi-model expert-team task plugin for DeepSeek Harness (DSH). |
| 269 | [zdy1556142930/dsh-zongcai-thinktank-zh](https://github.com/zdy1556142930/dsh-zongcai-thinktank-zh) | 0 | 2026-12-31 | 2026-12-31 | 总裁智囊团（Zongcai Thinktank）：面向 DeepSeek Harness 的多模型专家团任务系统，提供受控 DAG、带审批门的本地能力目录、自动并发、实时任务看板、可审计档案与 Node.js 25 会话修复。 |
| 270 | [zhangyukum/dsh-always-guide](https://github.com/zhangyukum/dsh-always-guide) | 0 | 2026-12-31 | 2026-12-31 | Always-on guidance for DeepSeek Harness (DSH): inject a user-configured main guide and up to 20 external sources into every conversation, every turn, read live from a single source of truth. |
| 271 | [ZhouGongChiMeng/dsh-session-window](https://github.com/ZhouGongChiMeng/dsh-session-window) | 0 | 2026-12-31 | 2026-12-31 | 交互式会话（dsh-session-window）：让 AI 把表格、图表、看板、可作答题目与 Word/PPT 内容放进独立窗口或 DSH 右侧栏的 DeepSeek Harness 插件。MIT 开源。 |
| 272 | [zhuliyi10/scan-reader](https://github.com/zhuliyi10/scan-reader) | 0 | 2026-12-31 | 2026-12-31 | 点读学习助手：DSH 插件，支持图片/PDF OCR 与逐句点读 |
| 273 | [zixuan080812-ui/dsh-tinyasr-plugin](https://github.com/zixuan080812-ui/dsh-tinyasr-plugin) | 0 | 2026-12-31 | 2026-12-31 | Offline Chinese speech-to-text provider for DeepSeek Harness (DSH) using TinyASR WebAssembly. |
| 274 | [zskyxai/dsh-weave](https://github.com/zskyxai/dsh-weave) | 0 | 2026-12-24 | 2026-12-31 | 一语织物（Weave）· DSH 插件：吩咐一声，八岗分工织成交付。两层八角色、阶段门拍板留痕、交接物与工程记忆、织造面板。 |
| 275 | [zskyxai/weave](https://github.com/zskyxai/weave) | 0 | 2026-12-24 | 2026-12-31 | 一语织物（Weave）· 分层代码工程规范与工程记忆（纯 Markdown、agent 无关的通用 skill）。 |
| 276 | [zxyakusoku/dsh-pagepin](https://github.com/zxyakusoku/dsh-pagepin) | 0 | 2026-12-31 | 2026-12-31 | Codex-style webpage annotation mode for DSH Desktop's built-in sidebar browser. |
| 277 | [zzz105zz/dsh-usage-board](https://github.com/zzz105zz/dsh-usage-board) | 0 | 2026-12-31 | 2026-12-31 | Local token usage dashboard plugin for DeepSeek Harness — cross-session trends, cache hit rate, activity calendar; zero telemetry, zero upload. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- Arrosam/dsh-fishball
- Bernardxu123/dsh-mobile-gate
- codeh007/mtmdsh
- enenlhh/dsh-plugins
- Entityname-Fuka/dsh-plugin-ppt-studio
- Ethan1999991231/dsh-auth-cookie-guard
- fantasyce/dsh-typelens
- gankudadiz/dsh-reclaim
- glentao-dev/dsh-chat-detach
- glentao-dev/dsh-cli-connector
- glentao-dev/dsh-gongcheng-suanliang
- jaminkle1337-stack/dsh-session-delete
- kanxingyv/dsh-continuous-voice-input
- LanYun417/dsh-expert-suite
- LeiGuangTianYi/agent-beacon
- Lenandy/dsh-glass-skin
- MacilyDots/dsh-hanlin
- MarkJun236/DSH-chat
- my-dsh-plugin/agent-mode-switcher
- my-dsh-plugin/readonly-security-audit
- my-dsh-plugin/thinking-level-override
- nianzhiyao/dsh-role-card
- Qingyu666888/dsh-skin-nightwire
- Smazinge/dsh-quark-backup
- stimQQ/dshplugins
- suzizhuo/dsh---superpower
- Triple3h/dsh-reasoning-effort
- vclike/dsh-github-companion
- wbushihenshuai-design/dsh-error-improvement
- xiaozhugez/dsh-project-memory
- xu-66611/dsh-prompt-questionnaire
- yanglingrise/dsh-erii-boot-splash
- Yunhai-Hu/neot-personal-assistant
- z99wE/tokenomics-plugin
- zycskylove520/dsh-weave
