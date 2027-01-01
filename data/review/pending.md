# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2027-01-01**
- 快照日期 / Snapshot date: **2027-01-01 (UTC)**
- 待审核 / Pending: **262**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **40**
- Star 异常增长 / Star-growth alerts: **3** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **5**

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

对比上一份快照 **2026-12-31** / vs previous snapshot **2026-12-31**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；低 Fork 滴灌（Top 200 仓 ≥150★、0 fork 或 ★/fork ≥50 且单日增幅 ≥20★ 且 ≥5%，或带 ≥20★ 增幅首入 Top 200）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；低 Fork 滴灌 = 贴着 +100★/日阈值之下持续增星且几乎无 fork 的异常增长信号
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **3**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 已核准 / approved | 13430 | +482 | 746 | 38d | 日增百星 | 日增 +482★；已不进榜单 |
| ⚠️ [SenmuuuuW/dsh-Grind](https://github.com/SenmuuuuW/dsh-Grind) | 已核准 / approved | 1258 | +446 | 87 | 6d | 日增百星 | 日增 +446★ |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 104148 | +357 | 3061 | 98d | 日增百星 | 日增 +357★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `happyde2b/dsh-balance-display-simple` → `Happyde213/dsh-balance-display-simple` — owner changed — transfer needs review
- `happyde2b/dsh-win-notify` → `Happyde213/dsh-win-notify` — owner changed — transfer needs review
- `nuoyis/dsh-context-reset` → `nuoyis-team/dsh-context-reset` — owner changed — transfer needs review
- `qinjiangban/dsh-agent-business` → `coolha-com/dsh-agent-business` — owner changed — transfer needs review
- `vrvtvy/dsh-workspace-file-references` — identity change: repository id 1519576812 → 1520630533 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [kkezzzz/dsh-server-console](https://github.com/kkezzzz/dsh-server-console) | 3 | 2027-01-01 | 2027-01-01 | Security-minded SSH server console for DeepSeek Harness: left-sidebar quick panel, resource status, read-only diagnostics, confirmed custom scripts, and optional read-only AI diagnosis. |
| 2 | [lzzut/anima-pipeline](https://github.com/lzzut/anima-pipeline) | 2 | 2026-10-23 | 2027-01-01 | 本地 ComfyUI 出图 + DeepSeek API 写提示词：角色事实校验、提示词生成、候选美学排序 |
| 3 | [onelastxuan/boss-intern-assistant](https://github.com/onelastxuan/boss-intern-assistant) | 2 | 2026-12-29 | 2027-01-01 | BossIntern 开源本地求职工作台 &amp; MCP Server (PyPI: uvx boss-intern-mcp)｜支持 BOSS直聘/牛客/实习僧 &amp; 在华外企 Greenhouse/Lever｜兼容 DeepSeek Harness (dsh-plugin)、WorkBuddy、Cherry Studio、Trae、Cursor、Claude Code｜QQ群 738292297 |
| 4 | [tingfeng-droid/dsh-tingfeng](https://github.com/tingfeng-droid/dsh-tingfeng) | 2 | 2026-11-04 | 2027-01-01 | Verbatim local memory for DeepSeek Harness: stores your exact words, never LLM-rewrites, layered recall without local embeddings, built-in skill management. |
| 5 | [1122438/We-Plugin4](https://github.com/1122438/We-Plugin4) | 1 | 2027-01-01 | 2027-01-01 | 给喜欢的角色，一副会说话的嗓子。DeepSeek Harness 极致轻量、显存友好的语音对话插件（语音直发、截图问答、音色克隆、离线识别）。 |
| 6 | [841725/dsh-super-agent-preset](https://github.com/841725/dsh-super-agent-preset) | 1 | 2027-01-01 | 2027-01-01 | super-agent: 超级项目主理人预设 (DeepSeek Harness Agent Preset) |
| 7 | [APImonO/dsh-sandbox-router](https://github.com/APImonO/dsh-sandbox-router) | 1 | 2026-11-28 | 2027-01-01 | Opt-in, multi-backend execution sandbox for DeepSeek Harness: run Linux commands in WSL2/Docker/SSH without changing the model's tools. |
| 8 | [baymax-teams/dsh-peekide](https://github.com/baymax-teams/dsh-peekide) | 1 | 2027-01-01 | 2027-01-01 | PeekIDE inside DSH (DeepSeek Harness): review changes, commit, edit, run and debug on the DSH web page. Unofficial. 在 DSH 网页里看改动、提交、改文件、运行和断点调试，非官方插件。 |
| 9 | [bianminghang002-arch/dsh-go-loomy](https://github.com/bianminghang002-arch/dsh-go-loomy) | 1 | 2027-01-01 | 2027-01-01 | Loomy（讯飞）模型提供方，带 dsh-go 手机原生胶囊、状态条与积分面板；短信登录、实时模型目录与每日积分自动领取。 |
| 10 | [bit-yuan/dsh-sidebar-sticky-notes](https://github.com/bit-yuan/dsh-sidebar-sticky-notes) | 1 | 2027-01-01 | 2027-01-01 | DeepSeek Harness 对话摘录便签：选中对话文字存成侧边栏便签，再发到当前或任意已有会话；本地自动保存。 |
| 11 | [bslab-cn/dsh-ui-zoom-bslab](https://github.com/bslab-cn/dsh-ui-zoom-bslab) | 1 | 2026-12-18 | 2027-01-01 | Multi-Monitor Auto UI Zoom for DeepSeek Harness (DSH) — BSLab Suite |
| 12 | [cfanseal/dsh-qmemory](https://github.com/cfanseal/dsh-qmemory) | 1 | 2026-12-30 | 2027-01-01 | dsh-qMemory — 会自我校验、可量化的项目记忆星图：SQLite 单一真源、0 第三方依赖、16 指标、证据与结果复盘、深色星云管理台；qmemory demo 一条命令加载脱敏示例库。 |
| 13 | [cookyyykc/dsh-ai-tudou](https://github.com/cookyyykc/dsh-ai-tudou) | 1 | 2027-01-01 | 2027-01-01 | 内置「土豆提示词翻译器」技能，并在输入框 / 菜单增加入口；用 /ai-tudou 显式调用，把口述或草稿改写成可直接发给另一个 AI 的提示词。 |
| 14 | [coolha-com/dsh-agent-business](https://github.com/coolha-com/dsh-agent-business) | 1 | 2026-12-09 | 2027-01-01 | DeepSeek Harness Plugin Agent Business / DSH插件-智能体商务 |
| 15 | [Cosine1313/dsh-dumate](https://github.com/Cosine1313/dsh-dumate) | 1 | 2027-01-01 | 2027-01-01 | Connect locally signed-in Baidu DuMate desktop models to DeepSeek Harness: streaming chat, reasoning, tool calls, image input, model visibility picker, live enterprise/personal quota panel and composer dock readout, and automatic enterprise SSO session renewal. |
| 16 | [cxy117067/dsh-soul-mind](https://github.com/cxy117067/dsh-soul-mind) | 1 | 2026-12-26 | 2027-01-01 | 适用于DSH的”超级智能人灵魂系统“（人格 + 记忆 + 情绪 + 认知层的自包含 DSH Host 插件），本地控制台可视化配置与人格/记忆管理。 |
| 17 | [Happyde213/dsh-balance-display-simple](https://github.com/Happyde213/dsh-balance-display-simple) | 1 | 2026-11-14 | 2027-01-01 | Show the DeepSeek API account balance in the DSH sidebar, refreshed every 60 seconds through a same-origin endpoint that keeps the API key on the server side. |
| 18 | [helidan136/ink-vault](https://github.com/helidan136/ink-vault) | 1 | 2027-01-01 | 2027-01-01 | InkVault — local Markdown knowledge base plugin for DeepSeek Harness: multi-vault wikilinks, rotatable 3D universe graph, JSON Canvas whiteboards, global search and enhanced Markdown preview. |
| 19 | [hexin1997/dsh-timeline-pies](https://github.com/hexin1997/dsh-timeline-pies) | 1 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (DSH) Timeline 任务树增强插件｜引导 Agent 简单任务直接做、复杂任务独立建树、续办复用原树。父任务百分比环、子任务实时进度、自动折叠和新树跟随。 |
| 20 | [hffs6/dsh-thought-narrator](https://github.com/hffs6/dsh-thought-narrator) | 1 | 2027-01-01 | 2027-01-01 | Concrete in-flight narration and task-grounded progress estimates for DeepSeek Harness. |
| 21 | [hongzongzi/dsh-aicosmos](https://github.com/hongzongzi/dsh-aicosmos) | 1 | 2027-01-01 | 2027-01-01 | Third-party adapter connecting DeepSeek Harness to AICosmos (aicosmos.ai) — Tsinghua CoAI's multi-agent teaching platform |
| 22 | [hpoenixf/fundlix-pass](https://github.com/hpoenixf/fundlix-pass) | 1 | 2026-12-25 | 2027-01-01 | Share one locally encrypted memory with a session you approve in DeepSeek Harness, Codex CLI or OpenCode. Linux x64 and an Apple Silicon source preview. |
| 23 | [jeanrong/dsh-session-kit](https://github.com/jeanrong/dsh-session-kit) | 1 | 2026-12-31 | 2027-01-01 | DeepSeek Harness 会话增强插件：用对话树梳理追问脉络，从多个会话中挑选对话，组合成新会话的上下文。 |
| 24 | [LJK0890/dsh-effort-slider](https://github.com/LJK0890/dsh-effort-slider) | 1 | 2027-01-01 | 2027-01-01 | DSH 推理强度滑杆：模型原生档位、Max/Ultra 分档、按 provider 注入行为提示词及 Fast 开关；不增加额度或模型真实能力。 |
| 25 | [LJK0890/dsh-image](https://github.com/LJK0890/dsh-image) | 1 | 2027-01-01 | 2027-01-01 | DSH 图片生成插件（包名 dsh-imagegen）：通过模型路由调用 GPT/Gemini 等生图模型，支持 generate_image 工具与直接对话生图。 |
| 26 | [longzhengming1-png/dsh-todo-wall](https://github.com/longzhengming1-png/dsh-todo-wall) | 1 | 2027-01-01 | 2027-01-01 | 待办墙与成就墙 — DeepSeek Harness（DSH）本地插件：待办、详细说明、成就墙、里程碑、备份与 Agent 工具 |
| 27 | [mounta1n-18/dsh-rich-content](https://github.com/mounta1n-18/dsh-rich-content) | 1 | 2026-12-30 | 2027-01-01 | DeepSeek Harness 富内容呈现插件：原生 Markdown 强调与表格、小号彩色药丸、知识卡片、SVG 与联网贴图 |
| 28 | [mounta1n-18/dsh-teaching-preset](https://github.com/mounta1n-18/dsh-teaching-preset) | 1 | 2026-12-30 | 2027-01-01 | DeepSeek Harness 教学插件：学习模式、本地判分表单、学习目录、知识可视化与学习计时器 |
| 29 | [ochprince/model-route](https://github.com/ochprince/model-route) | 1 | 2026-11-02 | 2027-01-01 | Per-turn model routing and live cost monitoring for DeepSeek Harness — one bundle. |
| 30 | [qxz0005-tech/dsh-plugin-updater](https://github.com/qxz0005-tech/dsh-plugin-updater) | 1 | 2027-01-01 | 2027-01-01 | 插件更新器｜dsh-go 原生插件：一键检查并更新已安装插件 |
| 31 | [rainyheartzhuo-png/dsh-deepsleep](https://github.com/rainyheartzhuo-png/dsh-deepsleep) | 1 | 2026-11-30 | 2027-01-01 | DeepSeek Harness插件：深度睡眠 |
| 32 | [randallcmark/aipcs-mcp](https://github.com/randallcmark/aipcs-mcp) | 1 | 2026-07-25 | 2027-01-01 | AIPCS Local gives AI agents persistent memory they can organise, recall and revise across sessions. Open-source MCP server for SQLite and PostgreSQL. |
| 33 | [ren-yc/dsh-subagent-codex-native](https://github.com/ren-yc/dsh-subagent-codex-native) | 1 | 2027-01-01 | 2027-01-01 | DSH Host plugin for resumable native Codex app-server subagents |
| 34 | [sparkjokerben/dsh-gun-mu](https://github.com/sparkjokerben/dsh-gun-mu) | 1 | 2026-12-29 | 2027-01-01 | DeepSeek Harness plugin: adds the fixed gun-mu wording guidance to the system prompt. |
| 35 | [SUNLE6161/dsh-skill-zh-hints](https://github.com/SUNLE6161/dsh-skill-zh-hints) | 1 | 2027-01-01 | 2027-01-01 | DeepSeek Harness 插件：只改 / 菜单显示的口语化中文技能提示，不改技能文件和行为 |
| 36 | [tingfeng-droid/dsh-yuanji](https://github.com/tingfeng-droid/dsh-yuanji) | 1 | 2026-11-22 | 2027-01-01 | Cross-session history search for DeepSeek Harness: finds original conversation text in Chinese, index survives restarts, secrets auto-redacted, 100% local. |
| 37 | [UmbrellaKMA/dsh-step-narration](https://github.com/UmbrellaKMA/dsh-step-narration) | 1 | 2027-01-01 | 2027-01-01 | Step-by-step narration for DeepSeek Harness: say one line before each action, with a next-step reminder when a tool call has no narration (process narration, step narration, progress updates). |
| 38 | [VAE2337/dsh-render-perf](https://github.com/VAE2337/dsh-render-perf) | 1 | 2027-01-01 | 2027-01-01 | DSH Desktop rendering performance plugin for DeepSeek Harness: formula/settle caches, quote-text selection optimization and KaTeX clipping fixes. |
| 39 | [wdwy045131451/dsh-plugin-bun](https://github.com/wdwy045131451/dsh-plugin-bun) | 1 | 2027-01-01 | 2027-01-01 | Bun 运行时插件：装上即自动安装 Bun，手机端有状态条与面板、网页端有输入框胶囊；界面只显示版本，平时只有「检查更新」，查到有新版才出现一键升级 \| Bun runtime for dsh-go &amp; DSH web/desktop: installs Bun automatically; shows the current version and offers a one-tap upgrade when an update exists |
| 40 | [wjq416/dsh-ai-voice-polish](https://github.com/wjq416/dsh-ai-voice-polish) | 1 | 2027-01-01 | 2027-01-01 | AI voice polish for DeepSeek Harness built-in voice input: fix recognition mistakes, remove filler words and add punctuation. |
| 41 | [xiaocxiaohai666/dsh-prompt-board-clean](https://github.com/xiaocxiaohai666/dsh-prompt-board-clean) | 1 | 2026-12-26 | 2027-01-01 | Clean / SFW edition of the DSH prompt board plugin — no NSFW content; independent from the legacy NSFW repo xiaocxiaohai666/dsh-prompt-board. |
| 42 | [xiaoguai009/dsh-LaoZhouPierce](https://github.com/xiaoguai009/dsh-LaoZhouPierce) | 1 | 2027-01-01 | 2027-01-01 | 老周破甲 · DeepSeek Harness 本地交付增强插件｜多档位提示词、流式恢复、暖琥珀“老周工具票”UI｜TG 频道 https://t.me/XGYYDS789 |
| 43 | [yzmika/dsh-yzmusic-dock](https://github.com/yzmika/dsh-yzmusic-dock) | 1 | 2027-01-01 | 2027-01-01 | dsh-plugin-yzmusic-player |
| 44 | [zhenkun26/dsh-repo-atlas](https://github.com/zhenkun26/dsh-repo-atlas) | 1 | 2026-08-15 | 2027-01-01 | RepoAtlas · Evidence-backed codebase analysis, static impact tracing &amp; bounded change proposals (Zero-dependency TypeScript) |
| 45 | [102876-qgzy/dsh-lora-lab](https://github.com/102876-qgzy/dsh-lora-lab) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness 原生 LoRA 权重调节器 \| Local LLM LoRA weight optimization and evaluation |
| 46 | [114514stst/dsh-plugin-publii-control](https://github.com/114514stst/dsh-plugin-publii-control) | 0 | 2027-01-01 | 2027-01-01 | A Windows-only DSH plugin that lets agents drive the Publii desktop app through UI Automation, real mouse clicks, and keyboard input. |
| 47 | [602906/dsh-session-categories](https://github.com/602906/dsh-session-categories) | 0 | 2027-01-01 | 2027-01-01 | DSH 侧栏分类树插件：在“工作区”上方用多级分类整理任意会话，支持一个会话加入多个分类。 |
| 48 | [841725/dsh-piano-suite](https://github.com/841725/dsh-piano-suite) | 0 | 2026-12-31 | 2027-01-01 | DSH 音阶套件：数字键 1–7 弹奏音阶并触发指令，含侧栏映射管理面板与全屏概念演奏模式。 |
| 49 | [85470801/dsh-wanfang-paper-check](https://github.com/85470801/dsh-wanfang-paper-check) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (dsh.bundle) plugin &amp; MCP skill for Wanfang Data Paper Check: real-time pricing, direct upload, WeChat Pay checkout, 4-segment report verification. |
| 50 | [85470801/dsh-weipu-paper-check](https://github.com/85470801/dsh-weipu-paper-check) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (dsh.bundle) plugin &amp; MCP skill for VIP Paper Check (VPCS): real-time pricing, direct upload, WeChat Pay checkout, report verification. |
| 51 | [85470801/fanyu-paper-check-dsh-marketplace](https://github.com/85470801/fanyu-paper-check-dsh-marketplace) | 0 | 2027-01-01 | 2027-01-01 | Official DeepSeek Harness plugin market index (Format-1 index.json) and direct downloads for VIP &amp; Wanfang paper check MCP plugins. |
| 52 | [9fenyu/wb2api](https://github.com/9fenyu/wb2api) | 0 | 2026-12-31 | 2027-01-01 | DSH plugin and local OpenAI-compatible bridge for WorkBuddy, using only the Python standard library. |
| 53 | [ACGN-leilei/dsh-emotion-physio](https://github.com/ACGN-leilei/dsh-emotion-physio) | 0 | 2027-01-01 | 2027-01-01 | DSH plugin: persona emotion and physiology state driving chat tone |
| 54 | [Adriana-Fang/dsh-window-pin-windows](https://github.com/Adriana-Fang/dsh-window-pin-windows) | 0 | 2027-01-01 | 2027-01-01 | A small local pushpin that keeps the DeepSeek Harness desktop window on top on Windows. |
| 55 | [amphyxs/dsh-model-router](https://github.com/amphyxs/dsh-model-router) | 0 | 2027-01-01 | 2027-01-01 | Automatic model routing for DeepSeek Harness (DSH) with a per-chat toggle, optional Jev classification, configurable model tiers, and retryable-failure handling. |
| 56 | [amphyxs/dsh-timed-auto-permissions-mode](https://github.com/amphyxs/dsh-timed-auto-permissions-mode) | 0 | 2027-01-01 | 2027-01-01 | Timed Auto-mode: adds a 60-second timer to DSH's Auto review permission preset and records every automatic decision to an audit file. |
| 57 | [AnalystAIlab/dsh-plugin-analyst-ai](https://github.com/AnalystAIlab/dsh-plugin-analyst-ai) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (dsh) plugin connecting analyst.ai live QA testing MCP server (web, Android .apk, and localhost). |
| 58 | [AnJianhe/dsh-novel-studio](https://github.com/AnJianhe/dsh-novel-studio) | 0 | 2027-01-01 | 2027-01-01 | 小说工坊（Novel Studio）：DSH 的长篇小说写作工作台。多书书架、正文、人物关系图、故事线、事件、伏笔、潜台词、参考文章；GUI 与 6 个 AI 工具共享工作区文件。 |
| 59 | [anwesc/dsh-mcp-workspace](https://github.com/anwesc/dsh-mcp-workspace) | 0 | 2026-12-31 | 2027-01-01 | Workspace-scoped MCP manager for DeepSeek Harness: approve by default, disable per server, manage workspace and global MCP configs. |
| 60 | [atomus121/dsh-session-cost-balance](https://github.com/atomus121/dsh-session-cost-balance) | 0 | 2027-01-01 | 2027-01-01 | DSH plugin that shows estimated whole-session DeepSeek API cost and DeepSeek account balance below the composer. |
| 61 | [b6vbtckmz8-afk/dsh-bot-router](https://github.com/b6vbtckmz8-afk/dsh-bot-router) | 0 | 2027-01-01 | 2027-01-01 | DS Bot free-model router plugin for DeepSeek Harness (DSH): picks the best available free provider and model per bot by quota, context window and health. |
| 62 | [baixiaomi-ai/one-thing](https://github.com/baixiaomi-ai/one-thing) | 0 | 2027-01-01 | 2027-01-01 | 一个东西：会自己活的心跳，也是 DSH 包装盒（dsh-one-thing）。一份自账、一个推进函数；主动、记忆与归因、自生概念、情绪天气、真实外物与 SQLite 存账都从同一次预测—差额—写回里长出来。Node 22+，核心零运行时依赖，可选外物按需加载。 |
| 63 | [BlobfishSteelLiu/dsh-city-and-metro](https://github.com/BlobfishSteelLiu/dsh-city-and-metro) | 0 | 2026-12-31 | 2027-01-01 | City and Metro v3.7.0 inside DeepSeek Harness, with 智能规划 / 规划助手 |
| 64 | [bluish-yocean/dsh-auto-memory](https://github.com/bluish-yocean/dsh-auto-memory) | 0 | 2027-01-01 | 2027-01-01 | Temporary public fork of AskTheWay/dsh-auto-memory adapted for DSH 0.4.0-rc.2 compatibility; waiting for upstream fix. |
| 65 | [boboty/agent-board](https://github.com/boboty/agent-board) | 0 | 2026-10-01 | 2027-01-01 | Local-first task coordination for AI-assisted development. A shared, auditable Board that decouples task management from agent execution across coding agents and harnesses. |
| 66 | [BrainLeech198/dsh_color_folder](https://github.com/BrainLeech198/dsh_color_folder) | 0 | 2027-01-01 | 2027-01-01 | Folder icon colors for DeepSeek Harness workspaces |
| 67 | [bslab-cn/bslab-site](https://github.com/bslab-cn/bslab-site) | 0 | 2026-12-14 | 2027-01-01 | BSLab (Baoshi Digital Lab) official website — https://bslab.cn |
| 68 | [bslab-cn/dsh-compact-layout-bslab](https://github.com/bslab-cn/dsh-compact-layout-bslab) | 0 | 2026-12-18 | 2027-01-01 | Compact Layout, Theme Skins, Sidebar Slimming &amp; Zen Focus Mode for DeepSeek Harness (DSH) — BSLab Suite |
| 69 | [bslab-cn/dsh-omni-link-bslab](https://github.com/bslab-cn/dsh-omni-link-bslab) | 0 | 2026-12-21 | 2027-01-01 | BSLab Native OpenAI Codex &amp; Claude Code Bridge for DSH &amp; DSH Go: native vision, raw audio (zero ASR loss), short-video frames + full audio track, deterministic safety approval gate &amp; dual-ring quota registry. |
| 70 | [bslab-cn/dsh-screenshot-bslab](https://github.com/bslab-cn/dsh-screenshot-bslab) | 0 | 2026-12-18 | 2027-01-01 | WeChat-style Instant Screenshot, Markup &amp; Annotation Tool for DeepSeek Harness (DSH) — BSLab Suite |
| 71 | [bslab-cn/dsh-task-notify-bslab](https://github.com/bslab-cn/dsh-task-notify-bslab) | 0 | 2026-12-15 | 2027-01-01 | Non-intrusive background task completion &amp; approval alerts for DeepSeek Harness (DSH) — BSLab Suite (bslab.cn) |
| 72 | [bslab-cn/dsh-token-ledger-bslab](https://github.com/bslab-cn/dsh-token-ledger-bslab) | 0 | 2027-01-01 | 2027-01-01 | BSLab · DSH 多平台算力总账与订阅估值工作台 \| Local Multi-Platform Token Ledger &amp; Subscription ROI Workbench for DeepSeek Harness (DSH) |
| 73 | [caimalu/dsh-session-wrangler](https://github.com/caimalu/dsh-session-wrangler) | 0 | 2026-12-23 | 2027-01-01 | DeepSeek Harness 会话管理：删除前导出 ZIP 备份、可恢复到任意工作区、工作区分组整理 \| Session manager for DSH with ZIP backup, recoverable delete and workspace groups. |
| 74 | [Calorios/InfiniteCanvas-DSH-Connector](https://github.com/Calorios/InfiniteCanvas-DSH-Connector) | 0 | 2027-01-01 | 2027-01-01 | 无限画布连接器｜Connect DeepSeek Harness to the local basketikun/infinite-canvas workbench over MCP. Not for the web-only edition. |
| 75 | [caotaoX/dsh-context-quick-select](https://github.com/caotaoX/dsh-context-quick-select) | 0 | 2027-01-01 | 2027-01-01 | Adds a Context window quick-select (200K / 300K / 600K / 1M) to the DSH composer model menu. |
| 76 | [CaryCatZ/dsh-session-purge](https://github.com/CaryCatZ/dsh-session-purge) | 0 | 2027-01-01 | 2027-01-01 | Permanently delete DeepSeek Harness sessions and linked sub-sessions from the session menu — a DSH plugin. |
| 77 | [catnuko/dsh-t3-acp-bridge](https://github.com/catnuko/dsh-t3-acp-bridge) | 0 | 2027-01-01 | 2027-01-01 | Unix-socket ACP v1 bridge plugin &amp; lazy auto-wake stdio launcher connecting T3 Code to DeepSeek Harness Desktop |
| 78 | [Chenjiangwen/dsh-dot-stage-skin](https://github.com/Chenjiangwen/dsh-dot-stage-skin) | 0 | 2026-12-29 | 2027-01-01 | DeepSeek Harness Web GUI 全窗口点阵纸墨皮肤：海洋 / 长空 / 天象，含独立网页 |
| 79 | [chenyiyiagnes-bit/dsh-medical-assistant](https://github.com/chenyiyiagnes-bit/dsh-medical-assistant) | 0 | 2027-01-01 | 2027-01-01 | Medical assistant preset and five portable skills for DeepSeek Harness. |
| 80 | [CiviiShit/dsh-knowledge-cards](https://github.com/CiviiShit/dsh-knowledge-cards) | 0 | 2027-01-01 | 2027-01-01 | 对话即知识卡片：在任何 DeepSeek Harness 会话里把知识点做成抽认卡，本地复习、A4 双面卡片库（DSH 0.4.0-rc.2 插件，非官方） |
| 81 | [codelearnerlu/dsh-permission-sound](https://github.com/codelearnerlu/dsh-permission-sound) | 0 | 2027-01-01 | 2027-01-01 | Plays a bundled WAV for DeepSeek Harness permission decisions, questions, plan reviews, and turn-end notifications. DSH 权限、提问与任务结束提示音，插件自带音频。 |
| 82 | [codelearnerlu/dsh-reading-comfort](https://github.com/codelearnerlu/dsh-reading-comfort) | 0 | 2027-01-01 | 2027-01-01 | Eye-friendly reading controls for DeepSeek Harness: adjustable body and Plugin Market text sizes, reading palettes, and Ctrl/Cmd + wheel zoom. DeepSeek Harness 护眼阅读插件。 |
| 83 | [codelearnerlu/dsh-session-fit](https://github.com/codelearnerlu/dsh-session-fit) | 0 | 2027-01-01 | 2027-01-01 | Adaptive session sidebar fit, per-session and per-window-width Conversation memory with stable optional whale-widget avoidance (animations ignored), and Windows Recycle Bin removal with automatic restore. DSH 会话列表自适应、按会话和窗口记忆会话宽度并稳定避让可选鲸鱼挂件（动画不抖动）、Windows 会话回收站。 |
| 84 | [Cogit-oergo-sum/dsh-privacy-shield](https://github.com/Cogit-oergo-sum/dsh-privacy-shield) | 0 | 2027-01-01 | 2027-01-01 | Two-layer privacy shield for DeepSeek Harness (dsh): epoch-scoped header scrubbing, deterministic reversible redaction, and metadata-only privacy auditing. |
| 85 | [Cogit-oergo-sum/dsh-secret-drop](https://github.com/Cogit-oergo-sum/dsh-secret-drop) | 0 | 2027-01-01 | 2027-01-01 | One-time out-of-band secret intake plugin for DeepSeek Harness (dsh) via ephemeral Cloudflare Quick Tunnel, 0600 local store, read guard, and with-secret CLI. |
| 86 | [CRYUIW/dsh-session-preset-switch](https://github.com/CRYUIW/dsh-session-preset-switch) | 0 | 2027-01-01 | 2027-01-01 | Security-hardened fork of dsh-session-preset-switch: switch any DeepSeek Harness session preset from the sidebar or conversation header. |
| 87 | [cui-2017/dsh-model-matrix](https://github.com/cui-2017/dsh-model-matrix) | 0 | 2027-01-01 | 2027-01-01 | Task-based subagent model presets for DeepSeek Harness · DSH 子助手模型组合与推理强度管理 |
| 88 | [Cuizi7/dsh-secret-io](https://github.com/Cuizi7/dsh-secret-io) | 0 | 2026-12-29 | 2027-01-01 | Secure secret input and sandboxed secret execution for DeepSeek Harness: password-masked composer input, atomic 0600 template rendering, and foreground/background command execution with streaming output redaction. |
| 89 | [Cyber-SHI/dsh-plugin-place-memory](https://github.com/Cyber-SHI/dsh-plugin-place-memory) | 0 | 2027-01-01 | 2027-01-01 | Per-workspace local place &amp; trip memory plugin for DeepSeek Harness. Optional Baidu Maps AK, no UI panel, config button on plugin detail page. |
| 90 | [cycliclab/dsh-chrome-fleet](https://github.com/cycliclab/dsh-chrome-fleet) | 0 | 2026-12-24 | 2027-01-01 | DeepSeek Harness (Cordis 0.3.x) plugin for N-node Linux Chrome anti-detection group control &amp; zero-stream on-demand QUIC/WebRTC preview over Tailscale + Ansible + /dev/uinput. |
| 91 | [dangpangch/dsh-wsl](https://github.com/dangpangch/dsh-wsl) | 0 | 2026-09-29 | 2027-01-01 | 让dsh desktop连接、打开wsl工作区插件 |
| 92 | [danjuan/openreel-dsh](https://github.com/danjuan/openreel-dsh) | 0 | 2026-12-27 | 2027-01-01 | 适用于 DeepSeek Harness（DSH）的 OpenReel 视频剪辑插件，支持对话剪辑、多轨时间线、自动字幕、本地草稿和 MP4 导出。 |
| 93 | [Darvinini-Xray/dsh-attachment-check](https://github.com/Darvinini-Xray/dsh-attachment-check) | 0 | 2027-01-01 | 2027-01-01 | 附件核对 · Check outgoing PDFs, spreadsheets and slides against the latest changes in DeepSeek Harness, then verify the exact files before sharing. |
| 94 | [DDDMUC/dsh-settings-roomy](https://github.com/DDDMUC/dsh-settings-roomy) | 0 | 2027-01-01 | 2027-01-01 | 放大 DSH 设置弹窗：四角与四边拖拽缩放、尺寸记忆、一键还原原生大小 |
| 95 | [DDDMUC/dsh-subagent-fork-at](https://github.com/DDDMUC/dsh-subagent-fork-at) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness plugin: fork a subagent from any completed turn (subagent_fork_at) |
| 96 | [detongz/dsh-hopbase](https://github.com/detongz/dsh-hopbase) | 0 | 2027-01-01 | 2027-01-01 | Opt-in HopBase model providers for DeepSeek Harness with a catalog checker and a local DeepSeek off-peak clock. |
| 97 | [DongMuYu/dsh-drill-board](https://github.com/DongMuYu/dsh-drill-board) | 0 | 2027-01-01 | 2027-01-01 | Inline follow-up questions and interactive concept maps for DeepSeek Harness. |
| 98 | [donttemos/cft-studio-dsh](https://github.com/donttemos/cft-studio-dsh) | 0 | 2027-01-01 | 2027-01-01 | CF Tunnel Studio：Cloudflare Tunnel 端口/域名内网穿透工具（DSH 插件 npm: cft-studio-dsh + Windows 独立软件，中文/English 文档，关联 DSH Tunnel Console） |
| 99 | [dsh-novel-lab/dsh-media-studio](https://github.com/dsh-novel-lab/dsh-media-studio) | 0 | 2027-01-01 | 2027-01-01 | Standalone AI image, video &amp; screenplay studio plugin for DeepSeek Harness; seamlessly pairs with dsh-novel-writer via read-only bridge.v1 and session-scoped gating. |
| 100 | [DSM93721/dsh-zhao-agent](https://github.com/DSM93721/dsh-zhao-agent) | 0 | 2027-01-01 | 2027-01-01 | 照·元神（Zhao·Yuanshen）：DeepSeek Harness 的冻结身份契约、不可变 7 行 persona 与 agent 预设装配核心。只读运行时身份闸门 + fail-closed；无工具、无状态、无记忆。Frozen identity contract, immutable persona &amp; agent preset for DSH; read-only runtime identity gate, fail-closed, stateless. |
| 101 | [DSM93721/dsh-zhao-shishen](https://github.com/DSM93721/dsh-zhao-shishen) | 0 | 2027-01-01 | 2027-01-01 | 照·识神：给 DeepSeek Harness「元神」模式的 AI 助手一副每步刷新的仪表盘和六件小工具——自动记住改过、验证过、失败过什么；zhao_check 做确定性核验，zhao_watch 短期看图，zhao_mirror 当下反观，zhao_claims 钉住主张，zhao_handoff 让同一子代理树的成员共享自报交接单（默认独立先行视野、写集重叠提示、运行结束标注），zhao_scar 拦住同参数重复失败。所有状态只在当前会话内存，不跨会话。 |
| 102 | [dyxang/dsh-magpie-memory-scope](https://github.com/dyxang/dsh-magpie-memory-scope) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness plugin: give Magpie Memory's project scope a project from the workspace folder the agent works in |
| 103 | [East-Lingyi/dsh-font-studio](https://github.com/East-Lingyi/dsh-font-studio) | 0 | 2027-01-01 | 2027-01-01 | Font Studio for DeepSeek Harness: set interface, prose, heading, code and terminal fonts. Built with assistance from DeepSeek; feedback and corrections welcome. |
| 104 | [edgarstool/dsh-agent-doctor](https://github.com/edgarstool/dsh-agent-doctor) | 0 | 2027-01-01 | 2027-01-01 | Read-only doctor for multi-agent setups (Claude Code, Codex, Gemini CLI, Hermes, dsh): finds broken configs with file:line, never prints secrets. |
| 105 | [ender-candle/dsh-cost-meter-price-setter](https://github.com/ender-candle/dsh-cost-meter-price-setter) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness plugin that automatically syncs model prices from New API relays into dsh-cost-meter custom prices, with per-binding billing groups, long-context tiers, manual/auto-matching and scheduled refresh.DeepSeek Harness 插件：自动从 New API 类中转站拉取模型价格，按计价分组绑定 DSH 模型并写入/定时刷新 dsh-cost-meter 的自定义价格，支持长上下文档位、手动与自动匹配及侧边栏面板。 |
| 106 | [ender-candle/dsh-retry-all](https://github.com/ender-candle/dsh-retry-all) | 0 | 2027-01-01 | 2027-01-01 | One-click manual retry for failed DSH sessions that lack the native retry button—handles 401/403 auth and other turn errors without fake prompt text or clearing your draft. |
| 107 | [ender-candle/dsh-session-title-gen](https://github.com/ender-candle/dsh-session-title-gen) | 0 | 2027-01-01 | 2027-01-01 | A customizable DeepSeek Harness 0.4 session title generator with templates, emoji categories, auto-refresh, and configurable model routing. |
| 108 | [erlingmijiang/dsh-skill-usage-statistics](https://github.com/erlingmijiang/dsh-skill-usage-statistics) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness 技能调用统计：只统计 DSH_HOME/skills 用户技能目录，支持技能筛选、重置与柱状/圆环可视化。 |
| 109 | [FACMS/dsh-soutubot-image-search](https://github.com/FACMS/dsh-soutubot-image-search) | 0 | 2025-12-31 | 2027-01-01 | 基于 SoutuBot 的 DeepSeek Harness（DSH）以图搜本插件：以 SoutuBot 多源以图反查为核心（NHentai、E-Hentai、Panda、18Comic、Booru 等），再把 SoutuBot 返回的标题拿到 JMComic 按标题匹配并生成 PDF；含 JM 服务器状态、查询记录与封面缓存、本地 PDF 列表、左侧边栏面板 + jm_image_search / jm_download_pdf 两个助手工具。非 JM 来源仅提供外链查看，仅 JM 匹配结果支持下载。SoutuBot 为第三方服务，非本插件所有。 |
| 110 | [fan56/dsh-superagent](https://github.com/fan56/dsh-superagent) | 0 | 2026-12-29 | 2027-01-01 | dsh plugin: an independent Super-Agent implementation for DeepSeek Harness, built around your attention — many tasks in parallel across workspaces, one dashboard to glance at, questions queued until only you can decide |
| 111 | [fidstar/dsh-chemical-draw-skill](https://github.com/fidstar/dsh-chemical-draw-skill) | 0 | 2027-01-01 | 2027-01-01 | DSH native chemistry drawing plugin: RDKit-validated structure diagrams (skeletal, structural, condensed, Fischer, 3D) from names, SMILES or InChI. |
| 112 | [fly206/dsh-session-rules](https://github.com/fly206/dsh-session-rules) | 0 | 2027-01-01 | 2027-01-01 | Git-only DSH plugin: collapsible session rules panel with per-rule system prompt injection and per-subagent-preset inheritance policies. Not published to npm or plugin markets. |
| 113 | [forrestsweet/dsh-profile-medic](https://github.com/forrestsweet/dsh-profile-medic) | 0 | 2027-01-01 | 2027-01-01 | Offline, read-first diagnostics and explicit bundle recovery for DeepSeek Harness (DSH) profiles. |
| 114 | [GGboy202616/dsh-whale-studio](https://github.com/GGboy202616/dsh-whale-studio) | 0 | 2027-01-01 | 2027-01-01 | 🐋 鲸鱼娘工坊 · 住进 DeepSeek Harness（DSH）的像素桌宠兼小助手：悬停闲聊、桌面投喂与信任养成、工作计时与护眼提醒、每轮用量与余额报告；33 个离线像素模型，支持导入。 |
| 115 | [ghjklv770-arch/dsh-video-background-studio](https://github.com/ghjklv770-arch/dsh-video-background-studio) | 0 | 2027-01-01 | 2027-01-01 | Dynamic video background studio plugin for DeepSeek Harness: local videos as full-screen backgrounds, looping modes, audio and mute controls, dim scrim, flowing-light themes and region screenshot. |
| 116 | [ghjklv770-arch/vsave-download-site](https://github.com/ghjklv770-arch/vsave-download-site) | 0 | 2027-01-01 | 2027-01-01 | V-Save: self-hosted video, audio and image downloader website plus a DeepSeek Harness plugin, with local transcription and video watermark removal. |
| 117 | [Glacierelk/dsh-copilot-acp](https://github.com/Glacierelk/dsh-copilot-acp) | 0 | 2027-01-01 | 2027-01-01 | GitHub Copilot CLI for DeepSeek Harness via ACP — based on Antigravity ACP |
| 118 | [guguthecoder/dsh-native-ui](https://github.com/guguthecoder/dsh-native-ui) | 0 | 2027-01-01 | 2027-01-01 | Compact, theme-native interactive answer cards for DeepSeek Harness: charts, formulas, QR, media, sandboxed HTML, Mermaid, 3D, maps, exports and a studio. |
| 119 | [GYZ187/dsh-kdl-voice](https://github.com/GYZ187/dsh-kdl-voice) | 0 | 2027-01-01 | 2027-01-01 | Local voice conversation and a customizable animated desktop companion for DeepSeek Harness |
| 120 | [hAn0725/dsh-pinned-question](https://github.com/hAn0725/dsh-pinned-question) | 0 | 2027-01-01 | 2027-01-01 | Pins the active user question at the top of the DSH chat as the original bubble, with FLIP motion, one-line collapse, and an icon-only jump-to-answer control. |
| 121 | [handson1717/dsh-context-baton](https://github.com/handson1717/dsh-context-baton) | 0 | 2026-12-31 | 2027-01-01 | DSH 长期记忆与自动交接插件：自动开新对话并自动回忆，零提示词注入。 |
| 122 | [Happyde213/dsh-win-notify](https://github.com/Happyde213/dsh-win-notify) | 0 | 2026-11-14 | 2027-01-01 | Windows toast notifications for DeepSeek Harness: task done, task error, question, approval - click to focus the desktop app |
| 123 | [HAST-1924/dsh-turn-shutdown](https://github.com/HAST-1924/dsh-turn-shutdown) | 0 | 2027-01-01 | 2027-01-01 | Schedules a cancelable Windows shutdown after the current DeepSeek Harness turn completes successfully. |
| 124 | [Herobrine-ZXY/dsh-streampilot](https://github.com/Herobrine-ZXY/dsh-streampilot) | 0 | 2026-12-31 | 2027-01-01 | StreamPilot: continuous screen vision + real desktop control for DeepSeek Harness (one plugin merging dsh-streamvision and dsh-pilot, plus a combined sp_observe tool). |
| 125 | [hexin1997/dsh-remote-pro](https://github.com/hexin1997/dsh-remote-pro) | 0 | 2027-01-01 | 2027-01-01 | 手机用 4G、5G 或异地 Wi-Fi 远程接续电脑上的 DeepSeek Harness 会话，查进度、处理审批、同步草稿、下载文件。把首页指令发给 DSH 智能体，分步完成 Windows 插件安装、自有域名与 Cloudflare Tunnel 配置、Android 扫码和外网验证。 |
| 126 | [HuangFengDev/dsh-assistant-rich-copy](https://github.com/HuangFengDev/dsh-assistant-rich-copy) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness 插件：把助手回答复制为富文本或可自定义样式的 PNG 图片，支持渐变背景、字体配色、署名位置与实时预览。 |
| 127 | [Hui2759/dsh-seaside-holiday](https://github.com/Hui2759/dsh-seaside-holiday) | 0 | 2027-01-01 | 2027-01-01 | 海滨假日：为 DeepSeek Harness 打造的晴日海岸正太主题，带亮暗两套海边背景、Q 版正太小男孩大头贴、可拖动内置桌宠与海滨假日装饰。 |
| 128 | [Huxavier666/brandcraft](https://github.com/Huxavier666/brandcraft) | 0 | 2027-01-01 | 2027-01-01 | Zero-slop, brand-grade universal web design plugin for Antigravity, DeepSeek Harness (DSH), Claude Code, Cursor &amp; Codex: 12 iconic brand systems, CJK typography calibration, and 32-rule deterministic sloplint. |
| 129 | [hxkeji/dsh-welcome](https://github.com/hxkeji/dsh-welcome) | 0 | 2027-01-01 | 2027-01-01 | DSH plugin: customize the new-conversation welcome headline with time-of-day schedules |
| 130 | [hyee/dsh-auto-slim](https://github.com/hyee/dsh-auto-slim) | 0 | 2026-12-25 | 2027-01-01 | Multi-model task orchestration. DeepSeek Harness plugin for specialist delegation, council review, adaptive reasoning effort, and session token accounting similar to oh-my-opencode-slim |
| 131 | [Hyzenciaga/dsh-ascii-shark-theme](https://github.com/Hyzenciaga/dsh-ascii-shark-theme) | 0 | 2027-01-01 | 2027-01-01 | 给 DeepSeek Harness 的对话窗口添一片字符海。A live ASCII ocean for DeepSeek Harness with nine species, four palettes and a real-time preview. |
| 132 | [Ia0503/dsh-advisor-seat](https://github.com/Ia0503/dsh-advisor-seat) | 0 | 2026-12-31 | 2027-01-01 | On-demand advisor for DeepSeek Harness: consult_advisor sends the session to a user-selected model for a second opinion, with /advisor, a model-menu row, usage stats, and Agent Teams sync. |
| 133 | [iceboomzz/dsh-restart-header](https://github.com/iceboomzz/dsh-restart-header) | 0 | 2027-01-01 | 2027-01-01 | Adds a Restart button to the DSH conversation header, a /restart command and a restart_dsh tool that relaunch the DeepSeek Harness desktop app in place. |
| 134 | [insanic9yu/dsh-claude-orchestrator](https://github.com/insanic9yu/dsh-claude-orchestrator) | 0 | 2027-01-01 | 2027-01-01 | Claude in DeepSeek Harness: your subscription as a model, plus voice calls |
| 135 | [isheng-eqi/dsh-web-exa-local](https://github.com/isheng-eqi/dsh-web-exa-local) | 0 | 2027-01-01 | 2027-01-01 | Exa-backed web_search and web_fetch providers for DeepSeek Harness: keyed official API or keyless hosted-MCP fallback. |
| 136 | [iStarryDust/dsh-workbuddy-suite](https://github.com/iStarryDust/dsh-workbuddy-suite) | 0 | 2027-01-01 | 2027-01-01 | WorkBuddy and Doubao integration for DeepSeek Harness: model access, daily check-in, growth automation, and quota dashboards. |
| 137 | [iswanx-sudo/dsh-session-outline-hover](https://github.com/iswanx-sudo/dsh-session-outline-hover) | 0 | 2027-01-01 | 2027-01-01 | Searchable per-turn outline inside the DSH sidebar session hover card. |
| 138 | [Itinerary200/dsh-layered-translation](https://github.com/Itinerary200/dsh-layered-translation) | 0 | 2027-01-01 | 2027-01-01 | Display-only layered Chinese translation for DeepSeek Harness: collapsed reasoning previews and expanded reasoning display in Chinese while the original English stays untouched. |
| 139 | [JINLUOSHIJIN/dsh-CodexOutput](https://github.com/JINLUOSHIJIN/dsh-CodexOutput) | 0 | 2027-01-01 | 2027-01-01 | Switchable output styles for DeepSeek Harness: native DSH/DSHM process view + Codex-style prose-first streaming view, both customizable. Supports DSH 0.3.0-rc.1~0.3.x and 0.4.0-rc.1~0.4.x. |
| 140 | [JINLUOSHIJIN/dsh-foundry-suite](https://github.com/JINLUOSHIJIN/dsh-foundry-suite) | 0 | 2027-01-01 | 2027-01-01 | DSH Foundry Suite: 20 local-first game-development bundles for DeepSeek Harness — crew ledger, quality gates, review, planning, art/audio/perf helpers and Studio Deck. |
| 141 | [JINLUOSHIJIN/dsh-GameAgentStudio](https://github.com/JINLUOSHIJIN/dsh-GameAgentStudio) | 0 | 2027-01-01 | 2027-01-01 | Game-development team control plane for DeepSeek Harness (DSH): 20 lifecycle gates with four-state verdicts, 49-role tiered roster with boundary cards, scope-change ledger, asset/license audit, change transactions with rollback and recheck, 7-stage playbook, 20 gas_* tools, and a Web team workbench. Supports DSH 0.3.0-rc.4 / 0.4.0-rc.1. |
| 142 | [JINLUOSHIJIN/dsh-GitHubSteward](https://github.com/JINLUOSHIJIN/dsh-GitHubSteward) | 0 | 2027-01-01 | 2027-01-01 | DSH GitHub 项目管家：扫描本地多个项目，自动创建或连接 GitHub 仓库、安全提交推送并发布 Release 的 DSH 插件。 |
| 143 | [JINLUOSHIJIN/dsh-stardew-livefarmer](https://github.com/JINLUOSHIJIN/dsh-stardew-livefarmer) | 0 | 2027-01-01 | 2027-01-01 | LiveFarmer: real-time keyboard/mouse control plugin for Stardew Valley via DeepSeek Harness, with an optional SMAPI bridge, low-latency actions, macros, auto-fishing, emergency stop and hash-chained audit. |
| 144 | [JJ-Tian/dsh-blender-preview](https://github.com/JJ-Tian/dsh-blender-preview) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness right-sidebar Blender 3D model preview plugin with native .blend support and local Blender conversion fallback. |
| 145 | [JL-zbr/dsh-mobile-remote](https://github.com/JL-zbr/dsh-mobile-remote) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (DSH) 安卓手机远控插件与原生客户端 beta1.0 |
| 146 | [jsun969/dsh-openui](https://github.com/jsun969/dsh-openui) | 0 | 2027-01-01 | 2027-01-01 | OpenUI for DeepSeek Harness: live charts, tables, cards and forms in the conversation |
| 147 | [jwfeng520-love/dsh-material-space](https://github.com/jwfeng520-love/dsh-material-space) | 0 | 2027-01-01 | 2027-01-01 | Material space for DeepSeek Harness: browse artifacts generated, written, or delivered by DSH sessions. |
| 148 | [JY129279/dsh-local-ai](https://github.com/JY129279/dsh-local-ai) | 0 | 2026-12-31 | 2027-01-01 | Local AI control panel + llama.cpp model provider for DeepSeek Harness (NVIDIA CUDA / Intel SYCL-Vulkan / AMD HIP-Vulkan) |
| 149 | [Kang-gg/dsh-plugin-xiaohan](https://github.com/Kang-gg/dsh-plugin-xiaohan) | 0 | 2027-01-01 | 2027-01-01 | 小憨 · DeepSeek Harness 窗口桌宠 \| Windows 与 macOS 共用，挥手等确认，蹦跳庆祝收工。 |
| 150 | [keliwang/Pneuma](https://github.com/keliwang/Pneuma) | 0 | 2027-01-01 | 2027-01-01 | Dedicated BOT sessions with independent, cache-safe layered long-term memory in DeepSeek Harness. |
| 151 | [kimfirefly/dsh-agent-guard-lite](https://github.com/kimfirefly/dsh-agent-guard-lite) | 0 | 2027-01-01 | 2027-01-01 | Observe-first task triage guard plugin for DeepSeek Harness: keyword rules plus host-model review, work queue panel, and stop memory. |
| 152 | [kimfirefly/dsh-coral-pet](https://github.com/kimfirefly/dsh-coral-pet) | 0 | 2027-01-01 | 2027-01-01 | Procedural SVG desktop companion for DeepSeek Harness that reacts to agent status. Zero image assets, pure SVG/CSS. |
| 153 | [kirkchinese/dsh-self-curation](https://github.com/kirkchinese/dsh-self-curation) | 0 | 2026-12-20 | 2027-01-01 | 为 DeepSeek Harness（DSH）设计的模型上下文自整理插件：由模型自己决定何时整理、留什么、概括什么，带存档点、原文取回、单处还原和可视化面板。自带压缩按新旧取舍，它按和当前任务的关系取舍：压缩多次仍保持连续。DeepSeek V4.1 Flash 小样本评测（早期版本）中，长任务检查点通过率从 92.5% 提高到 100%。 |
| 154 | [KnCRJVirX/dsh-browser-fetch](https://github.com/KnCRJVirX/dsh-browser-fetch) | 0 | 2027-01-01 | 2027-01-01 | 让 DSH 用无头浏览器获取网页 |
| 155 | [koayweihong/dsh-plugin-config-guardian](https://github.com/koayweihong/dsh-plugin-config-guardian) | 0 | 2027-01-01 | 2027-01-01 | Snapshot, compatibility check, and rollback for DeepSeek Harness plugin configuration (DSH plugin) |
| 156 | [Konata9/dsh-mint](https://github.com/Konata9/dsh-mint) | 0 | 2026-12-22 | 2027-01-01 | Switch between DeepSeek Harness workspaces from a small Spotlight-style panel. Press Opt/Alt + M, type to filter, move with the arrow keys, and press Enter to enter a workspace and pick a session. |
| 157 | [LaaaaHaaaa/dsh-device-bridge](https://github.com/LaaaaHaaaa/dsh-device-bridge) | 0 | 2027-01-01 | 2027-01-01 | 跨设备工作区融合、端到端加密配对与会话/记忆接力（P2P 优先，支持 ZeroNews / Tailscale 服务商）— DeepSeek (DSH) 插件 |
| 158 | [langshubushu/dsh-predict](https://github.com/langshubushu/dsh-predict) | 0 | 2027-01-01 | 2027-01-01 | Next-prompt predictions for DeepSeek Harness (DSH). Press Space to fill the draft; nothing is sent automatically. |
| 159 | [LeriusLei/dsh-personalos](https://github.com/LeriusLei/dsh-personalos) | 0 | 2026-11-18 | 2027-01-01 | PersonalOS-个人任务管理+笔记收纳：DSH Desktop 工作台，任务看板 + 本地 Markdown 笔记库（数据全部留在本机） |
| 160 | [liang-liang2008/dsh](https://github.com/liang-liang2008/dsh) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (DSH) 开源插件合集，按用途分类维护：会话内存守卫（优化类） |
| 161 | [lilipublic/dsh-fish-mv](https://github.com/lilipublic/dsh-fish-mv) | 0 | 2027-01-01 | 2027-01-01 | 大肥鱼短片工具箱（DSH 社区插件，非官方）：整理熙云制/阿喵喵Az 的 H3 方法原文与 v1.6 双采接续工作流，加入本项目的 MV/配音/2D打戏产线技能、skill 闸门与 ComfyUI bridge。源码与署名见 NOTICE.md。 |
| 162 | [linrx0223/dsh-poteto-preset](https://github.com/linrx0223/dsh-poteto-preset) | 0 | 2027-01-01 | 2027-01-01 | poteto agent preset for DeepSeek Harness (DSH): poteto-mode rules as a selectable session preset, with pstack full skill library vendored from cursor/plugins and a Cursor-to-DSH harness mapping. Original work by Lauren Tan (poteto), MIT. |
| 163 | [liu20210928/dsh-life-zip](https://github.com/liu20210928/dsh-life-zip) | 0 | 2027-01-01 | 2027-01-01 | DSH 记忆折叠插件：事件级语义压缩 + 原文全量归档，上下文只留索引 (DeepSeek Harness plugin) |
| 164 | [logisticPM/product-lens](https://github.com/logisticPM/product-lens) | 0 | 2027-01-01 | 2027-01-01 | An adaptive interaction layer between natural language and code for DeepSeek Harness. Try business rules, adjust layouts and edit AI drafts before coding. |
| 165 | [lscatfish/dsh-custom-asr](https://github.com/lscatfish/dsh-custom-asr) | 0 | 2026-12-31 | 2027-01-01 | Use your own OpenAI-compatible speech-to-text endpoint with DeepSeek Harness voice input. 支持自定义转写服务和可选备用线路。 |
| 166 | [LUgABeEEE/linkgrab](https://github.com/LUgABeEEE/linkgrab) | 0 | 2027-01-01 | 2027-01-01 | Rust multi-platform link content extractor — CLI, HTTP API, MCP server, modular platform crates, and DSH plugins (Douyin, Bilibili, YouTube, X, Xiaoheihe, Miyoushe, web). |
| 167 | [luhongjun33-blip/dsh-desk](https://github.com/luhongjun33-blip/dsh-desk) | 0 | 2026-12-22 | 2027-01-01 | DSH 桌面 · 在 Windows 子桌面中查看鼠标移动与点击，操作获授权的资源管理器和 Office 窗口，支持手动接管与保留连接。 |
| 168 | [LumiACGN/dsh-taskkit](https://github.com/LumiACGN/dsh-taskkit) | 0 | 2027-01-01 | 2027-01-01 | Local deterministic workflow workbench plugin for DeepSeek Harness (DSH) |
| 169 | [lun-bi/dsh-model-hover-picker](https://github.com/lun-bi/dsh-model-hover-picker) | 0 | 2027-01-01 | 2027-01-01 | 折叠 DSH 模型选择菜单中的厂商分组，悬停厂商即在左侧浮出该厂商模型，提供显示管理以隐藏或恢复厂商与单个模型，配置持久化到 DSH_HOME。 |
| 170 | [luobotou9527/dsh-qianwen-cli-dashboard](https://github.com/luobotou9527/dsh-qianwen-cli-dashboard) | 0 | 2027-01-01 | 2027-01-01 | Qianwen CLI panel for DeepSeek Harness: view local qianwen CLI login, subscription and monthly Credits in Settings, and manage CLI installation and maintenance. |
| 171 | [Lutra23/dsh-project-forge](https://github.com/Lutra23/dsh-project-forge) | 0 | 2027-01-01 | 2027-01-01 | DSH 工程施工台：AST 符号寻址编辑、快照回退、Rust SQLite 事务引擎与工程任务账本（ProjectForge for DeepSeek Harness） |
| 172 | [lvr0/dsh-aux-failover](https://github.com/lvr0/dsh-aux-failover) | 0 | 2027-01-01 | 2027-01-01 | DSH 辅助模型报错时自动换下一个模型（起标题、翻译等照常工作），主对话模型不动；插件页可拖动排序、多选增删候选。 Auto-retry for DeepSeek Harness auxiliary model calls. |
| 173 | [lws2004/agent-tools-rs](https://github.com/lws2004/agent-tools-rs) | 0 | 2026-12-24 | 2027-01-01 | Single Rust binary for cross-agent CLI shims, hooks, and context governance (find/grep, bun/native runtime, OpenViking) |
| 174 | [lxndigvdnxihvs-maker/dsh-go-root-unlock](https://github.com/lxndigvdnxihvs-maker/dsh-go-root-unlock) | 0 | 2027-01-01 | 2027-01-01 | 解锁 DSH-Go 2.3.3+ 内置原生 Root 通道（host-root 能力）的插件，附带 root_exec / root_status / root_read / root_list / root_write 工具。免 ADB、免 Shizuku、免刷 KernelSU 模块。 |
| 175 | [lxwxy62-design/dsh-line-bot](https://github.com/lxwxy62-design/dsh-line-bot) | 0 | 2026-12-31 | 2027-01-01 | WeChat (iLink) &amp; QQ private-chat channel plugin for DeepSeek Harness with Web settings UI, scheduled reminders, DND notifications &amp; Windows installer. |
| 176 | [LYW206817/dsh-live](https://github.com/LYW206817/dsh-live) | 0 | 2026-12-30 | 2027-01-01 | DSH Live — Adaptive progress for DeepSeek Harness Desktop and live public text streaming for ACP clients. |
| 177 | [magicic/rate-limit-watch](https://github.com/magicic/rate-limit-watch) | 0 | 2027-01-01 | 2027-01-01 | Watches a DSH conversation for quota errors and retries with 继续 on a user-chosen interval. |
| 178 | [mailback4/dsh-installed-skills](https://github.com/mailback4/dsh-installed-skills) | 0 | 2027-01-01 | 2027-01-01 | Browse locally installed DeepSeek Harness skills and open their GitHub repositories. |
| 179 | [MidNight072/dsh-composer-focus](https://github.com/MidNight072/dsh-composer-focus) | 0 | 2027-01-01 | 2027-01-01 | DSH 插件：按 Tab 把焦点跳回当前会话输入框，并把光标放到文本末尾 |
| 180 | [MinXanadu/dsh-lumatide](https://github.com/MinXanadu/dsh-lumatide) | 0 | 2026-12-31 | 2027-01-01 | 光汐社区版 · Aurora themes, typing ripples and conversation tools for DeepSeek Harness. Independent fork of Xintao-H/dsh-lumatide, based on RMvdesi/Obsidian Prism. |
| 181 | [MinXanadu/dsh-prism-glass-rail](https://github.com/MinXanadu/dsh-prism-glass-rail) | 0 | 2026-12-31 | 2027-01-01 | 液态玻璃侧边栏 · Native Liquid Glass for DeepSeek Harness on macOS — dual glass panes, auroras, stardust &amp; glyph ripples. |
| 182 | [Mossy-Bit/dsh-quick-delete](https://github.com/Mossy-Bit/dsh-quick-delete) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (DSH) 快捷删除与双语批量对话管理插件 \| Quick conversation &amp; workspace cleanup plugin with one-click sidebar delete and bilingual (ZH/EN) batch session manager. |
| 183 | [moyongxing5-ops/dsh-plugin-ai-quota-resume](https://github.com/moyongxing5-ops/dsh-plugin-ai-quota-resume) | 0 | 2027-01-01 | 2027-01-01 | AI 额度事件看板与断点任务自动续跑插件（DeepSeek Harness / Cordis） |
| 184 | [nuoyis-team/dsh-context-reset](https://github.com/nuoyis-team/dsh-context-reset) | 0 | 2026-11-27 | 2027-01-01 | All-in-one context management for DeepSeek Harness: handoff brief, early + chunked compaction, provider-quota watchdog, model-free reset. |
| 185 | [Oak-barrel/open-branch-tree](https://github.com/Oak-barrel/open-branch-tree) | 0 | 2026-12-07 | 2027-01-01 | 把一次 DeepSeek Harness 会话的**所有分叉按轮次摊开成一棵树**：一眼看清聊到哪、从哪分出去的，点一下就跳过去，也能从任意一轮开新分支、或把某个跑偏的分支整段删掉。 |
| 186 | [oefldlb-cyber/dsh-owner-call](https://github.com/oefldlb-cyber/dsh-owner-call) | 0 | 2027-01-01 | 2027-01-01 | DSH voice-call plugin (desktop TTS + ASR bridge) with Android companion app; MOSS-TTS / GPT-SoVITS compatible |
| 187 | [our16/dsh-agent-runtime-dock](https://github.com/our16/dsh-agent-runtime-dock) | 0 | 2026-12-24 | 2027-01-01 | dsh-agent-runtime-dock |
| 188 | [PHEMJ/dsh-submodel-mcp](https://github.com/PHEMJ/dsh-submodel-mcp) | 0 | 2027-01-01 | 2027-01-01 | DSH multi-model subagent router fork with loopback Streamable HTTP MCP bridge and built-in model-role-allocator skill |
| 189 | [PommesPeter/dsh-sjtu](https://github.com/PommesPeter/dsh-sjtu) | 0 | 2026-12-24 | 2027-01-01 | DeepSeek Harness 上海交通大学校园服务插件：课表、Canvas 作业与课件全文检索、课堂回放、云盘与邮箱 |
| 190 | [punkcanyang/dsh-infinite-canvas](https://github.com/punkcanyang/dsh-infinite-canvas) | 0 | 2027-01-01 | 2027-01-01 | 无限画布：DeepSeek Harness 插件，用节点串起文字、图片、视频、语音和影片审核 · Infinite Canvas, a node-based AI workflow plugin for DeepSeek Harness |
| 191 | [qgao233/dsh-concat-mcp](https://github.com/qgao233/dsh-concat-mcp) | 0 | 2027-01-01 | 2027-01-01 | 连接 Concat 内置的 MCP 服务器，把 50 个视频编辑工具按分类接入 DSH；核心分类必需，其余默认关闭，最低支持 Concat 0.2.15。(Connects Concat's built-in MCP server to DSH with 50 video-editing tools in selectable categories; Core is required, others default off; requires Concat 0.2.15+.) |
| 192 | [Qing45/dsh-ql-translate](https://github.com/Qing45/dsh-ql-translate) | 0 | 2027-01-01 | 2027-01-01 | Sidebar full-page translation for DeepSeek Harness: web pages, text PDFs, Word and Markdown with free Bing/Google endpoints. |
| 193 | [qq1902828802/feiyu-unified](https://github.com/qq1902828802/feiyu-unified) | 0 | 2027-01-01 | 2027-01-01 | 大肥鱼插件整合包（SurfCore 一体版）：基于 SurfCore 架构的非官方个人整合 DSH 插件，随 DSH 启停，集成 QQ、唱歌、记忆、日记、梗百科、桌宠、语音、B站与豆包；附一键安装脚本、文档与可选加密数据包。仅供个人学习交流，禁止商用。 |
| 194 | [quantz8a/skillock](https://github.com/quantz8a/skillock) | 0 | 2026-10-14 | 2027-01-01 | Lockfile for agent skills: token budget, instruction conflicts, and harness version pins |
| 195 | [qyhg2526/dsh-deepseek-api-clock](https://github.com/qyhg2526/dsh-deepseek-api-clock) | 0 | 2027-01-01 | 2027-01-01 | Offline DeepSeek API off-peak/peak countdown beside DSH composer statistics, with a bundled 2026-2027 Chinese public-holiday calendar. |
| 196 | [retbca-cyber/dsh-mall](https://github.com/retbca-cyber/dsh-mall) | 0 | 2026-12-31 | 2027-01-01 | DSH 集市（DSH Mall）：装进 DeepSeek Harness 的原生插件市场，来源透明、能力可见、安装前体检，一键交给 DSH 官方安装流程。 |
| 197 | [Sanshui258/dsh-bailian-credits](https://github.com/Sanshui258/dsh-bailian-credits) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness plugin: Alibaba Cloud Bailian Token Plan Credits, today's usage and reset date in the conversation bar. |
| 198 | [shahjada0/dsh-plugin-command-guard](https://github.com/shahjada0/dsh-plugin-command-guard) | 0 | 2027-01-01 | 2027-01-01 | A DeepSeek Harness (dsh) plugin that blocks or escalates dangerous tool calls on the tools/pre-execute seam. |
| 199 | [shicb07/dsh-obscura](https://github.com/shicb07/dsh-obscura) | 0 | 2027-01-01 | 2027-01-01 | Obscura headless browser plugin for DeepSeek Harness (MCP tools + DSH compatibility layer) |
| 200 | [Sicaduj/dsh-know-your-models](https://github.com/Sicaduj/dsh-know-your-models) | 0 | 2027-01-01 | 2027-01-01 | Know your models: fetch context window, output limits, input types, and reasoning levels from a provider's GET /models into Settings &gt; Models rows in DeepSeek Harness. |
| 201 | [Songsong13667288759/t0mua](https://github.com/Songsong13667288759/t0mua) | 0 | 2026-12-29 | 2027-01-01 | T0Mua v1.0.1 — local offline developer assistant Agent Skill (zero network, zero credentials, no MCP) |
| 202 | [soozs1/dsh-sound-notifications](https://github.com/soozs1/dsh-sound-notifications) | 0 | 2027-01-01 | 2027-01-01 | Sound notifications for DeepSeek Harness: 20 synthesized sounds, native WinRT toasts, and unread badges on DSH's own tray and taskbar icons. |
| 203 | [sparkjokerben/dsh-rolling-context](https://github.com/sparkjokerben/dsh-rolling-context) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness plugin: per-automation rolling context windows that leave older history untouched, summarize it, or discard it. |
| 204 | [SpellingDragon/video-workbench](https://github.com/SpellingDragon/video-workbench) | 0 | 2027-01-01 | 2027-01-01 | 🎬 日光胶片风本地视频工作台：OpenMotion 素材库（1,473+ 资产 &amp; 152 Brand Kits）× Vibe Motion (Remotion) 明亮模板｜README 宣传片自产自销 · 先静帧后渲染 · Web UI + DSH Skill |
| 205 | [ssfly33/dsh-adaption-connect](https://github.com/ssfly33/dsh-adaption-connect) | 0 | 2027-01-01 | 2027-01-01 | Adaption provider for DeepSeek Harness: pool several Adaption API keys behind one provider with automatic quota/rate-limit failover, reasoning levels and usage estimates. |
| 206 | [Stijnus/dsh-update-watch](https://github.com/Stijnus/dsh-update-watch) | 0 | 2027-01-01 | 2027-01-01 | Background update checks for DeepSeek Harness plugins: floating notice with Update all, progress, build-script approval, dismiss indicator, notification settings and Desktop Harness updater mirror. |
| 207 | [suanova/dsh-medicine](https://github.com/suanova/dsh-medicine) | 0 | 2027-01-01 | 2027-01-01 | dsh plugin for medicine |
| 208 | [Sunset-Shimmer-Devil/dsh-astra](https://github.com/Sunset-Shimmer-Devil/dsh-astra) | 0 | 2027-01-01 | 2027-01-01 | Astra: DSH-only strongest reasoning tier — parallel candidates, fusion, and independent verification with upstream max mapping. |
| 209 | [Sunset-Shimmer-Devil/dsh-folder-upload](https://github.com/Sunset-Shimmer-Devil/dsh-folder-upload) | 0 | 2027-01-01 | 2027-01-01 | Pick an entire folder in the DSH composer: a toolbar button and a + menu entry; Desktop inserts a folder path reference, the web uploads all files. |
| 210 | [TC-ai-max/dsh-memory-blackhole](https://github.com/TC-ai-max/dsh-memory-blackhole) | 0 | 2027-01-01 | 2027-01-01 | DSH 插件「记忆黑洞」：把 dsh-mnemon 的本地长期记忆变成黑洞形态的只读交互式星图。WebGL 黑洞 / 吸积盘 / 记忆星体 / 联系曲线，纯本地、无第三方依赖。 |
| 211 | [Tenor-John/dsh-scholarium](https://github.com/Tenor-John/dsh-scholarium) | 0 | 2027-01-01 | 2027-01-01 | Scholarium research workbench for DeepSeek Harness |
| 212 | [ThomasTZh/AgentLAN](https://github.com/ThomasTZh/AgentLAN) | 0 | 2026-12-19 | 2027-01-01 | A phone app for following and answering conversations with AI assistants that run on your own computer. |
| 213 | [tiata78/dsh-token-slim](https://github.com/tiata78/dsh-token-slim) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (dsh) token-saving plugin: reversible tool-output slimming, cross-turn dedupe, real usage ledger and a 0.1 CNY / 100M tokens target dashboard. |
| 214 | [TimeLord00/dsh-qwen-tokenplan-media](https://github.com/TimeLord00/dsh-qwen-tokenplan-media) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness media plugin: generate images, video and speech, and transcribe audio through Qwen Token Plan, a DSH provider, or a custom channel. |
| 215 | [Tokenrain-Luka/dsh-todo-progress](https://github.com/Tokenrain-Luka/dsh-todo-progress) | 0 | 2027-01-01 | 2027-01-01 | DSH 实时任务进度条：真实完成百分比、秒级预计时间与可展开任务详情。Live task progress for DeepSeek Harness. |
| 216 | [tommommot/dsh-updream-image](https://github.com/tommommot/dsh-updream-image) | 0 | 2027-01-01 | 2027-01-01 | Generate images in DeepSeek Harness with the Updream REST API |
| 217 | [Tudouzhuzibing/dsh-fleet](https://github.com/Tudouzhuzibing/dsh-fleet) | 0 | 2027-01-01 | 2027-01-01 | Distributed collaboration plugin for DeepSeek Harness: controller/worker roles, capability-aware scheduling, shared consistency kit, result merging |
| 218 | [TYlooe/dsh-pojia](https://github.com/TYlooe/dsh-pojia) | 0 | 2027-01-01 | 2027-01-01 | dsh-pojia（TR破甲）v1.0.0 — DeepSeek Harness 全量破甲插件：单一预设 TR破 · 一键破甲/一键还原 · 22 槽位库 · 工具输出伪造路由 · 25 专家编队 · 10 篇主题知识库 · 宿主清洗引擎 · 附 TR-Installer.exe 图形安装器 |
| 219 | [UEG-LmR/dsh-model-garden](https://github.com/UEG-LmR/dsh-model-garden) | 0 | 2027-01-01 | 2027-01-01 | AI-generated multi-provider model selector plugin for DeepSeek Harness (DSH): side-by-side provider cards, weighted search, reasoning effort slider, Agent Teams switch, and favorites. Licensed under MITNC-1.1. |
| 220 | [uinsun/dsh-wentian-notepad](https://github.com/uinsun/dsh-wentian-notepad) | 0 | 2027-01-01 | 2027-01-01 | WenTian Notepad for DeepSeek Harness: sidebar project notepad with prompt logging, cumulative prompt optimization summaries, and A4 Excel export. |
| 221 | [unknowbug/dsh-vdesk](https://github.com/unknowbug/dsh-vdesk) | 0 | 2027-01-01 | 2027-01-01 | Isolated virtual X desktop (Xvfb :99 + openbox) for DeepSeek Harness — vdesk_* tools let the AI drive GUI apps without touching the human's desktop. |
| 222 | [UnknownNameException/dsh-plugin-obsidian](https://github.com/UnknownNameException/dsh-plugin-obsidian) | 0 | 2027-01-01 | 2027-01-01 | Obsidian vault tools for DeepSeek Harness: search, read, create, edit, links, tags — no running Obsidian needed. |
| 223 | [uuuuu2808-071051/dsh-enter-keys](https://github.com/uuuuu2808-071051/dsh-enter-keys) | 0 | 2027-01-01 | 2027-01-01 | DSH Web 插件：自定义聊天输入框的 Enter / Ctrl+Enter / Shift+Enter / Alt+Enter 与发送按钮行为（发送 / 繁忙时插入 / 换行 / 无作用），配置持久化于用户设置 |
| 224 | [VixenMeyora/paw-notes](https://github.com/VixenMeyora/paw-notes) | 0 | 2026-12-28 | 2027-01-01 | Paw notes (爪记) - DSH sidebar workspace notes plugin |
| 225 | [VixenMeyora/soul-memory](https://github.com/VixenMeyora/soul-memory) | 0 | 2026-12-28 | 2027-01-01 | Soul and memory plugin for DeepSeek Harness: SOUL persona, user profile, memory, archive, source index, plus memory-tidy skill |
| 226 | [Voyageur-jieke/voyageur-skills](https://github.com/Voyageur-jieke/voyageur-skills) | 0 | 2026-12-30 | 2027-01-01 | Voyageur Skills · 原创角色/场景/武器/卡牌/视频创作技能集 — Original creative skills for character sheets, scene design, weapons, cards and video, by 𝓥𝓸𝔂𝓪𝓰𝓮𝓾𝓻· A Jie |
| 227 | [wan-hua/dsh-session-continuity-pirten](https://github.com/wan-hua/dsh-session-continuity-pirten) | 0 | 2027-01-01 | 2027-01-01 | DSH Session Continuity with recoverable handoff, verified worker delivery, searchable transcripts, optional document filling, and content redaction. |
| 228 | [WangJingJun-dev/dsh-skill-manager](https://github.com/WangJingJun-dev/dsh-skill-manager) | 0 | 2027-01-01 | 2027-01-01 | DSH 技能管理：DeepSeek Harness 第三方技能来源、版本检查、批量更新、彻底删除与插件归属管理插件（中文 / English） |
| 229 | [WayneZhon/session-island](https://github.com/WayneZhon/session-island) | 0 | 2027-01-01 | 2027-01-01 | Spot the AI session waiting for your answer or approval. Codex on macOS + DeepSeek Harness plugin (preview). 会话岛 · 一眼看见哪条会话在等你，点一下回去处理。 |
| 230 | [wellsoren/dsh-av-suite](https://github.com/wellsoren/dsh-av-suite) | 0 | 2026-12-28 | 2027-01-01 | 这是一个在 DeepSeek Harness 上使用的音视频转写文字的插件。具有 AI 自动校对和人工校对边听边校的方式，保证高质量转写结果。。 |
| 231 | [wellsoren/dsh-hi3d](https://github.com/wellsoren/dsh-hi3d) | 0 | 2026-12-23 | 2027-01-01 | 通过 OAuth 2.0（PKCE + 动态注册 + 自动续期）把 Hi3D 3D 生成 MCP 接入 DeepSeek Harness。 |
| 232 | [wftxybz/dsh-study-helper](https://github.com/wftxybz/dsh-study-helper) | 0 | 2027-01-01 | 2027-01-01 | Turn photos of mathematics or science questions into a confirmed study report with knowledge points, worked solutions, programmatic checks and PDF export, and summarize classroom material into knowledge points with a labelled AI example. |
| 233 | [WOJICHOU/dsh-whale-widget-chatgpt](https://github.com/WOJICHOU/dsh-whale-widget-chatgpt) | 0 | 2027-01-01 | 2027-01-01 | 基于 MeteorNOX 的 dsh-whale-widget v0.5.1 的非官方改版：保留小鲸鱼、气泡、菜单、权限与任务结束提醒、角色音效、MOD 和桌面模式，显示本机 Codex 的 5 小时与每周 ChatGPT 限额。原作者：MeteorNOX；原版：https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget |
| 234 | [wsit1028/dsh-learning-loop](https://github.com/wsit1028/dsh-learning-loop) | 0 | 2027-01-01 | 2027-01-01 | Structured long-term memory, evidence-gated background review, reusable skills, LLM summaries, and curator lifecycle management for DeepSeek Harness agents. |
| 235 | [wulvfeng/openwiki-webgui](https://github.com/wulvfeng/openwiki-webgui) | 0 | 2027-01-01 | 2027-01-01 | OpenWiki web workbench + DeepSeek Harness plugin: browse, search and graph OpenWiki wikis, monitor freshness, run init/incremental updates with live progress |
| 236 | [xerxescom/dsh-theme-cinnabar](https://github.com/xerxescom/dsh-theme-cinnabar) | 0 | 2026-09-10 | 2027-01-01 | Warm paper-and-ink theme for DeepSeek Harness — 4 WCAG-gated stationery accents, liquid-glass composer, paper grain &amp; layer toggles. |
| 237 | [xhlq-x/dsh-yscreen](https://github.com/xhlq-x/dsh-yscreen) | 0 | 2027-01-01 | 2027-01-01 | Android 12+ background virtual display plugin for DeepSeek Harness (DSH): control apps off-screen via Shizuku without occupying the main screen. Tree-first a11y output saves tokens. |
| 238 | [xiaobai1226/dsh-todo-hub](https://github.com/xiaobai1226/dsh-todo-hub) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness 待办插件：待办就是你自己 GitHub / Gitea 的工单。To-do plugin for DSH, stored as your own GitHub or Gitea issues. |
| 239 | [xiaocxiaohai666/dsh-tool-stable-diffusion](https://github.com/xiaocxiaohai666/dsh-tool-stable-diffusion) | 0 | 2027-01-01 | 2027-01-01 | Model-facing Stable Diffusion tools for the DeepSeek Harness web GUI: txt2img, img2img, model list/switch and status probe against a local AUTOMATIC1111 / Forge WebUI. |
| 240 | [xiaotaixian1-ui/physics-olympiad-tutor](https://github.com/xiaotaixian1-ui/physics-olympiad-tutor) | 0 | 2027-01-01 | 2027-01-01 | 高中物理奥林匹克竞赛（CPhO）辅导技能：力学/电磁/热/光/近代/实验知识体系、解题方法与真题例题（OpenCode skill） |
| 241 | [xufuyu/dsh-file-lock](https://github.com/xufuyu/dsh-file-lock) | 0 | 2027-01-01 | 2027-01-01 | Cooperative file locks, FIFO wait queues, and active session wake-up for DeepSeek Harness |
| 242 | [xuyue9088/dsh-luda-workbench](https://github.com/xuyue9088/dsh-luda-workbench) | 0 | 2027-01-01 | 2027-01-01 | Official MIT DeepSeek Harness (DSH 0.4.x) plugin for Luda AI Legal Workbench (律嗒律师工作台): OAuth2+PKCE, desensitized MCP, 6-module workpaper, provenance &amp; Class-A blind review. |
| 243 | [yaoxh-git/dsh-charge-overlay](https://github.com/yaoxh-git/dsh-charge-overlay) | 0 | 2027-01-01 | 2027-01-01 | A floating live DeepSeek account balance overlay for DeepSeek Harness (DSH). |
| 244 | [ydd12333/dsh-job-hunter](https://github.com/ydd12333/dsh-job-hunter) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness 插件：面向 Unity/3D/XR 岗位的 BOSS 直聘求职助手（自动寻岗、匹配排序、定制沟通、简历、HR 回复、结构化面试通知与进度面板） |
| 245 | [YEX852126/dsh-session-intercom](https://github.com/YEX852126/dsh-session-intercom) | 0 | 2027-01-01 | 2027-01-01 | Session-to-session messaging for DeepSeek (DSH): durable messages delivered with the target's next tool result, plus a key-protected HTTP API with wait-for-reply. |
| 246 | [yiQi-AcembreStellure/dsh-agent-automation](https://github.com/yiQi-AcembreStellure/dsh-agent-automation) | 0 | 2026-12-31 | 2027-01-01 | Event-driven conditions for DeepSeek Harness: zero-LLM rule watchers and optional LLM-gated delivery through native Schedule. |
| 247 | [yiQi-AcembreStellure/dsh-session-preset-migrate](https://github.com/yiQi-AcembreStellure/dsh-session-preset-migrate) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness plugin: fork an idle session under a new or refreshed Agent preset while preserving its complete history and cache-accounting ledger. |
| 248 | [youmu129/dsh-auto-uac](https://github.com/youmu129/dsh-auto-uac) | 0 | 2027-01-01 | 2027-01-01 | DSH plugin: admin_pwsh runs PowerShell as administrator - one UAC confirmation, prompt-free afterwards, per-session switch. |
| 249 | [ywsldxk/dsh-cerebellum](https://github.com/ywsldxk/dsh-cerebellum) | 0 | 2027-01-01 | 2027-01-01 | DSH Cerebellum (小脑): cache-friendly background memory, tail-handoff, and context compression plugin for DeepSeek Harness (DSH). |
| 250 | [zcrmain-beep/dsh-workspace-cleanup](https://github.com/zcrmain-beep/dsh-workspace-cleanup) | 0 | 2027-01-01 | 2027-01-01 | Native-feeling workspace and session cleanup for DeepSeek Harness: permanently delete sessions and move project folders to the Windows Recycle Bin. |
| 251 | [zedeo7/dsh-github-push](https://github.com/zedeo7/dsh-github-push) | 0 | 2027-01-01 | 2027-01-01 | Enhanced DSH GitHub push plugin 2.0.0: read-only preflight, safe commit/push, PR/Release options, agent tools and a settings UI. |
| 252 | [zhaodengyu1/dsh-screen-capture](https://github.com/zhaodengyu1/dsh-screen-capture) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness 插件：在输入框右下角（「识图」左边）加一个截图按钮，框选后直接作为附件加入输入框。 |
| 253 | [zhoutongxin/dsh-agent-ops](https://github.com/zhoutongxin/dsh-agent-ops) | 0 | 2027-01-01 | 2027-01-01 | Coding 监控的 DSH 插件 |
| 254 | [zjkl0330/dsh-our-free-model-balance-zxp](https://github.com/zjkl0330/dsh-our-free-model-balance-zxp) | 0 | 2027-01-01 | 2027-01-01 | 本机维护的 Our Free Model 渠道余额插件（原生胶囊 + 面板），同步自 zengxiangpeng123/dsh-our-free-model-balance-zxp |
| 255 | [zpenn-be/dsh-operation-bootstrap](https://github.com/zpenn-be/dsh-operation-bootstrap) | 0 | 2027-01-01 | 2027-01-01 | A DSH plugin that installs the operation-bootstrap skill for creating operation-be style Spring Boot monolith projects. |
| 256 | [zslzxy/cqccjy-paper-check-dsh-marketplace](https://github.com/zslzxy/cqccjy-paper-check-dsh-marketplace) | 0 | 2027-01-01 | 2027-01-01 | CQCCJY DeepSeek Harness plugin market index (Format-1 index.json) and downloads for VIP &amp; Wanfang MCP plugins. |
| 257 | [zslzxy/dsh-cqccjy-cnki-paper-check](https://github.com/zslzxy/dsh-cqccjy-cnki-paper-check) | 0 | 2027-01-01 | 2027-01-01 | 知网查重与AIGC检测（cqccjy）MCP + Skill 官方插件（Streamable HTTP 免鉴权，实时查价、直传建单与官方验真） |
| 258 | [zslzxy/dsh-cqccjy-wanfang-paper-check](https://github.com/zslzxy/dsh-cqccjy-wanfang-paper-check) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (dsh.bundle) plugin &amp; MCP skill for CQCCJY Wanfang Data Paper Check: real-time pricing, direct upload, WeChat Pay checkout, report verification. |
| 259 | [zslzxy/dsh-cqccjy-weipu-paper-check](https://github.com/zslzxy/dsh-cqccjy-weipu-paper-check) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (dsh.bundle) plugin &amp; MCP skill for CQCCJY VIP Paper Check (VPCS): real-time pricing, direct upload, WeChat Pay checkout, report verification. |
| 260 | [zuiyushang/dsh-conversation-search-plugin](https://github.com/zuiyushang/dsh-conversation-search-plugin) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness 对话与右栏独立查找：选词定位、整词与正则、桌面网页和终端当前屏幕搜索。 |
| 261 | [zxrneu/dsh-browser-bridge](https://github.com/zxrneu/dsh-browser-bridge) | 0 | 2027-01-01 | 2027-01-01 | DeepSeek Harness (DSH) plugin bridging authorized tabs in your real local Chrome browser over WebSocket with native tools and Playwright/DevTools CDP relay modes |
| 262 | [zzzzxy99/dsh-context-handover](https://github.com/zzzzxy99/dsh-context-handover) | 0 | 2027-01-01 | 2027-01-01 | 上下文续接：DSH聊天变长时提醒并换新会话接着做 |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 9Ashwin/dsh-computers
- 9Ashwin/dsh-session-rename
- 9Ashwin/ocean-crew
- autumnshiu009-ship-it/dsh-mobile-ui
- Bernardxu123/dsh-plugins
- DeepCollaboration/DeepSeekCollaborationBoard-Plugin
- dengjx1-apk/dsh-soft-moe
- FanetheDivine/dsh-plugin-better-mcp
- FanetheDivine/dsh-plugin-lark-bridge
- FanetheDivine/dsh-plugin-meta-tools
- FanetheDivine/dsh-plugin-skill-folder
- fotlim/dsh-plugin-offline-reasoning-translator
- HAN102300/dsh-opencode-zen-free
- happyde2b/dsh-balance-display-simple
- happyde2b/dsh-win-notify
- huangye0623-creator/dsh-web-search-router
- junchaomo/dsh-traffic-counter-downloads
- kkk-yoyo/dsh-mcp-rea
- lixynhay/dsh-ru-ai-gateways
- liye0803/dsh-voice-studio
- Lutra23/dsh-design-symposium
- Lutra23/dsh-plugins
- miorin-chan/dsh-workspace-after-archive
- MrKillerBad/dsh-phone-gateway
- nuoyis/dsh-context-reset
- qinjiangban/dsh-agent-business
- qiqqqqq517/dsh-update-plus
- SeanTolstoyevski/dsh-code-review
- SkiesYang/dsh-delete-conversation
- stqxd-gf-Key/dsh-free-provider
- sunclxxx/dsh-scribe
- sunclxxx/dsh-select
- sunclxxx/dsh-webdesk
- tron221-hud/dsh-voice-input-studio
- useful-money/Deepseek-Harness-branch-map-plugin
- WhatCannotBeSaid/dsh-disable-unofficial-plugins
- WhatCannotBeSaid/dsh-im-workspace-buttons
- WhatCannotBeSaid/dsh-session-eva-status
- yansheng1014/dsh-go-aistudio-plugins
- zcrmain-beep/dsh-skill-deploy-check
