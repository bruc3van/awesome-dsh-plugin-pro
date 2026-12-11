# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-11**
- 快照日期 / Snapshot date: **2026-12-11 (UTC)**
- 待审核 / Pending: **204**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **53**
- Star 异常增长 / Star-growth alerts: **6** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-10** / vs previous snapshot **2026-12-10**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **6**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Dataojitori/horon](https://github.com/Dataojitori/horon) | 待审 / pending | 249 | — | 20 | 168d | 待审高星 | 核准即榜 #142 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 97000 | +472 | 2798 | 77d | 日增百星 | 日增 +472★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 13370 | +216 | 1463 | 1116d | 日增百星 | 日增 +216★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 111882 | +152 | 12583 | 226d | 日增百星 | 日增 +152★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 19568 | +138 | 1958 | 213d | 日增百星 | 日增 +138★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20430 | +128 | 716 | 119d | 日增百星 | 日增 +128★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `349840432m-dev/dsh-session-tidy` → `Dylanslin/dsh-session-tidy` — owner changed — transfer needs review
- `chen7712369/dsh-web-launcher` → `no-Lord/dsh-web-launcher` — owner changed — transfer needs review
- `sonettogu14/dsh-mcp-status` → `GakkiLov3/dsh-mcp-status` — owner changed — transfer needs review
- `sonettogu14/dsh-session-smart-rename` → `GakkiLov3/dsh-session-smart-rename` — owner changed — transfer needs review
- `SonettoGu14/dsh-tokeneconomizer` → `GakkiLov3/dsh-tokeneconomizer` — owner changed — transfer needs review
- `weiqiluo-ds/chemsmith` → `WeiQiLuo-HIAS/chemsmith` — owner changed — transfer needs review
- `weiqiluo-ds/dsh-luban` → `WeiQiLuo-HIAS/dsh-exoskeleton` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [Dataojitori/horon](https://github.com/Dataojitori/horon) ⚠️ | 249 | 2026-06-25 | 2026-12-11 | A self-evolving brain for your AI. Teach it how you work, and let it take over your job. |
| 2 | [JoeyTrribbiani/sip-protocol](https://github.com/JoeyTrribbiani/sip-protocol) | 9 | 2026-04-21 | 2026-12-11 | SIP (Secure Inter-agent Protocol) — Agent间端到端加密通道：三重DH/ChaCha20-Poly1305/Rekey/防重放 \| 与RFC 3261 VoIP SIP无关 |
| 3 | [ste1lifex/dsh-fam-pet](https://github.com/ste1lifex/dsh-fam-pet) | 6 | 2026-12-10 | 2026-12-11 | DeepSeek Harness 桌宠插件：梵·醺儿（《酒鬼女神的酒诡》非官方同人作品）— 随会话上下文变化的透明动画桌宠 |
| 4 | [ming1zhou88/minemap-skills](https://github.com/ming1zhou88/minemap-skills) | 5 | 2026-03-20 | 2026-12-11 | minemap 3d  skills--version 4.0 |
| 5 | [abaabashark/Git-Save-Point](https://github.com/abaabashark/Git-Save-Point) | 3 | 2026-12-08 | 2026-12-11 | 不会 Git 也能用的 Git 可视化插件：AI 改代码前自动备份，改乱了一键退回，存档/回档/开副本全是点按钮；想学时随时切到真实 git 命令。DeepSeek Harness 插件。 |
| 6 | [SmileXie/dsh-rt-translation](https://github.com/SmileXie/dsh-rt-translation) | 3 | 2026-11-21 | 2026-12-11 | Realtime system-audio translation subtitles for DeepSeek Harness: on-device speech recognition, streaming LLM translation, and a draggable always-on-top subtitle window |
| 7 | [tjyyy3/dsh-playground](https://github.com/tjyyy3/dsh-playground) | 3 | 2026-10-28 | 2026-12-11 | Bohrium Playground workbench plugin for DeepSeek Harness (DSH): browse challenges, dispatch tasks through a workspace controller or subagents, and track submissions and scores. |
| 8 | [CocoSgt/dsh-bigeye](https://github.com/CocoSgt/dsh-bigeye) | 2 | 2026-12-10 | 2026-12-11 | DSH plugin: describe what to look for; when it happens on a camera, live stream, OBS or in a video file, the minutes around it are saved. Runs on your own computer. 盯着画面，你说的事一发生就录下前后一段 |
| 9 | [CVPaul/mneme](https://github.com/CVPaul/mneme) | 2 | 2026-02-26 | 2026-12-11 | The decision ledger for AI coding agents - a guardrail, not a memory layer. Records what you rejected and why, then exits 2 when an agent proposes it again. |
| 10 | [dafeiyu1342/lianxi](https://github.com/dafeiyu1342/lianxi) | 2 | 2026-12-05 | 2026-12-11 | Experimental single-instance companion brain for DeepSeek Harness: inner loop, emotion &amp; neurochemistry, growing associative memory, governed long-term memory. Pre-release — tests only, never installed on a real host. Non-commercial. |
| 11 | [RicardoZengg/braid](https://github.com/RicardoZengg/braid) | 2 | 2026-12-05 | 2026-12-11 | Unified cross-harness coding agent orchestrator, Claude-style Workbench UI, MCP server &amp; native plugins (Antigravity, Codex, Claude Code, DSH, Grok) |
| 12 | [siyuan-note/siyuan-dsh-plugin](https://github.com/siyuan-note/siyuan-dsh-plugin) | 2 | 2026-12-10 | 2026-12-11 | SiYuan plugin for DeepSeek Harness |
| 13 | [TAsteroid/DSH-Email-Plugin](https://github.com/TAsteroid/DSH-Email-Plugin) | 2 | 2026-11-04 | 2026-12-11 | Embedded AI email workspace for Deepseek Harness |
| 14 | [257687572qq-dev/dsh-progress-board-pro](https://github.com/257687572qq-dev/dsh-progress-board-pro) | 1 | 2026-12-11 | 2026-12-11 | Live work progress workbench for DeepSeek Harness (DSH): smart step summarization, single-step adaptive mode, full right-sidebar console, and optional host progress guard. |
| 15 | [2768651338/dsh-api-limit](https://github.com/2768651338/dsh-api-limit) | 1 | 2026-12-10 | 2026-12-11 | 为 DeepSeek Harness 的每个模型服务商配置专属余额 / 额度查询，内置常用预设与沙箱自定义脚本。 |
| 16 | [acsxzz/dsh-selection-translate](https://github.com/acsxzz/dsh-selection-translate) | 1 | 2026-12-11 | 2026-12-11 | DSH划词翻译插件（DeepSeek Harness）：选中英文，点一下就地显示中文。两个文件 790 行、零依赖零构建、免密钥免账号，Win/mac/Linux/ARM64 通用。Select-to-translate plugin for DeepSeek Harness. |
| 17 | [ADkun/dsh-adg-compact](https://github.com/ADkun/dsh-adg-compact) | 1 | 2026-12-08 | 2026-12-11 | 一款DSH token节省插件（DSH + Rust 内核）：缓存友好，兼顾费用节省与工作效率 |
| 18 | [anxiaolei/dsh-review-panel](https://github.com/anxiaolei/dsh-review-panel) | 1 | 2026-12-11 | 2026-12-11 | A DeepSeek Harness sidebar work board that aggregates DSH, WorkBuddy, Codex/Claude/Cursor sessions by day/week/month and distills them into AI daily reports. |
| 19 | [Apple-TWININGS/DEEPSEEK-HARNESS-Boot-Animation-Male-Version](https://github.com/Apple-TWININGS/DEEPSEEK-HARNESS-Boot-Animation-Male-Version) | 1 | 2026-10-20 | 2026-12-11 | DeepSeek Harness Web 插件：8.6 秒蓝调开机动画（可跳过）+ 三张同主题壁纸，设置页可切换、可调遮罩。 |
| 20 | [Apple-TWININGS/DSH-Remote-Desktop](https://github.com/Apple-TWININGS/DSH-Remote-Desktop) | 1 | 2026-12-10 | 2026-12-11 | View and control the Windows desktop that runs DeepSeek Harness from the Web GUI, including from a phone. |
| 21 | [CdLoveWm/dsh-prompt-scope](https://github.com/CdLoveWm/dsh-prompt-scope) | 1 | 2026-12-10 | 2026-12-11 | 给 DeepSeek Harness 的每个工作区注入固定提示词（全局 + 工作区两级），支持 AI 优化与预览。Global and per-workspace prompts for DSH. |
| 22 | [fangfang19/dsh-weisheng-scrm](https://github.com/fangfang19/dsh-weisheng-scrm) | 1 | 2026-12-10 | 2026-12-11 | 查询或管理企业微信中的客户信息、客户标签、客户群、营销素材、活码、群发、跟进记录、联系人、商机、汇报、抽奖、客户日程、聊天记录等业务能力。 |
| 23 | [FGCGDroid/dsh-forge](https://github.com/FGCGDroid/dsh-forge) | 1 | 2026-12-10 | 2026-12-11 | 深锻（dsh-forge）：把 REA 逆向分析与 Craft 净室复刻放进同一个 DSH 会话的插件合集 |
| 24 | [Fqh22/workspace-memory](https://github.com/Fqh22/workspace-memory) | 1 | 2026-11-06 | 2026-12-11 | Local-first cross-session handoffs for DeepSeek Harness and MCP clients, with SQLite memory, session archiving, and an optional DSH panel. |
| 25 | [him-steve/dsh-rem](https://github.com/him-steve/dsh-rem) | 1 | 2026-11-27 | 2026-12-11 | 给 DSH 的分层记忆：L1 常驻约 1.4 KB 每轮注入，L2 存结论，L3 存原文按需检索。Layered memory for DeepSeek Harness. |
| 26 | [hucw999/dsh-image-format-fix](https://github.com/hucw999/dsh-image-format-fix) | 1 | 2026-12-08 | 2026-12-11 | Automatically fix mislabeled image attachments in DeepSeek Harness. |
| 27 | [JackLiKa/jacklika-agent-plugins-repo](https://github.com/JackLiKa/jacklika-agent-plugins-repo) | 1 | 2026-09-24 | 2026-12-11 | DeepSeek Harness memory plugin suite: an Obsidian-compatible Markdown vault with curated capture, tag-driven categories, grouped index, link graph, per-agent namespaces, and cross-process write safety. Verified on DSH 0.2.2-rc.5. |
| 28 | [lin1526615/dsh-plugin-gui-approval](https://github.com/lin1526615/dsh-plugin-gui-approval) | 1 | 2026-11-28 | 2026-12-11 | Let Deepseek Harness AI direct humans to complete interface operations. 在dsh中提供工具让AI在工作中向人类发起/指导界面操作请求 |
| 29 | [LirxK/dsh-process-management](https://github.com/LirxK/dsh-process-management) | 1 | 2026-12-10 | 2026-12-11 | DeepSeek Harness（DSH）右栏过程管理面板：目标进度追踪、计划模式状态、产出、来源、网页、后台任务与 Skill · MCP 一屏监控管理，桌面版与网页版通用。 |
| 30 | [liyanfeng2022-svg/dsh-rsi-memory](https://github.com/liyanfeng2022-svg/dsh-rsi-memory) | 1 | 2026-12-11 | 2026-12-11 | Self-evolving memory and guardrail plugin for DeepSeek Harness (dsh) |
| 31 | [mo2072487129/dsh-model-failover](https://github.com/mo2072487129/dsh-model-failover) | 1 | 2026-12-11 | 2026-12-11 | Keep a DeepSeek Harness session running when a model's quota runs out: switch to the next custom model and continue the same objective. |
| 32 | [no-Lord/dsh-web-launcher](https://github.com/no-Lord/dsh-web-launcher) | 1 | 2026-08-16 | 2026-12-11 | 基于浏览器的Deepseek Harness快速启动器。免去每次使用都要打开命令行手动敲命令行的麻烦。 |
| 33 | [PandaColour/dsh-im-bot-plugin](https://github.com/PandaColour/dsh-im-bot-plugin) | 1 | 2026-12-10 | 2026-12-11 | Deepseek Harness Plugin 直接接入IM机器人，多人同时回复，隔离工作空间不串上下文 |
| 34 | [Qujiaqing/dsh-turn-guard](https://github.com/Qujiaqing/dsh-turn-guard) | 1 | 2026-12-11 | 2026-12-11 | Keep a DeepSeek Harness session alive across a provider's model-turn cap: count model calls, compact pre-emptively, and recover a hit cap inside the same session window. |
| 35 | [quoteP/dsh-ai-work-pip](https://github.com/quoteP/dsh-ai-work-pip) | 1 | 2026-12-08 | 2026-12-11 | 把 AI 工作过程放进画中画小窗，随时盯着 Agent 在浏览器里的每一步。 |
| 36 | [SearSuite/searsuite-agent-plugins](https://github.com/SearSuite/searsuite-agent-plugins) | 1 | 2026-12-10 | 2026-12-11 | SearSuite plugins for editing spreadsheets with AI agents. Your agent is notified as soon as you edit a cell, and its changes appear directly in the same sheet. |
| 37 | [WeiQiLuo-HIAS/dsh-exoskeleton](https://github.com/WeiQiLuo-HIAS/dsh-exoskeleton) | 1 | 2026-12-07 | 2026-12-11 | DSH 外骨骼工作台 (dsh-exoskeleton) — 小模型的支撑骨架，大模型的外挂工具箱 \| Visual Multi-Agent Exoskeleton Workbench for DeepSeek Harness |
| 38 | [wtwang1998/dsh-handle-affordance](https://github.com/wtwang1998/dsh-handle-affordance) | 1 | 2026-12-11 | 2026-12-11 | Pointer-following resize handles for DeepSeek Harness: a 1px resting seam and a cursor-following segment make column dividers discoverable without visual noise. · DeepSeek Harness 拖拽手柄常显插件：1px 静息细缝 + 跟随指针的短段，列边界可察觉、不抢画面。 |
| 39 | [XianZiyu/dsh-dino-run](https://github.com/XianZiyu/dsh-dino-run) | 1 | 2026-12-10 | 2026-12-11 | 一个Deepseek Harness插件，模仿Chrome离线小恐龙游戏。深度思索时，点击输入框上方的恐龙开始跑酷，按空格跳过障碍。 |
| 40 | [yangkaimiaoyy/dsh-todo-transfer](https://github.com/yangkaimiaoyy/dsh-todo-transfer) | 1 | 2026-12-10 | 2026-12-11 | DSH sidebar plugin — todo management &amp; cross-device file transfer with your phone. iOS-style swipe gestures, iMessage-style bubbles, zero frontend dependencies. |
| 41 | [yuchen-wj/dsh-auto-answer](https://github.com/yuchen-wj/dsh-auto-answer) | 1 | 2026-12-10 | 2026-12-11 | DSH 的答题自动填充插件：Windows UI 自动化读题（不注入）、系统 OCR 认题干、按题号点选项、逐题回读，只填充不提交。 |
| 42 | [694185819/dsh-translate-tool](https://github.com/694185819/dsh-translate-tool) | 0 | 2026-12-10 | 2026-12-11 | DeepSeek Harness translation panel with Google Translate speech and source-language romanization. 译声翻译：带罗马音和 Google 翻译发音的翻译面板。 |
| 43 | [A-pei-lun/intelligent-ui](https://github.com/A-pei-lun/intelligent-ui) | 0 | 2026-12-05 | 2026-12-11 | Interactive declarative views (18 client-side components) for DeepSeek Harness (DSH) |
| 44 | [a1398394385/dsh-active-compression](https://github.com/a1398394385/dsh-active-compression) | 0 | 2026-12-09 | 2026-12-11 | Model-driven active context compression for DSH: prefix-stable summary nodes, tiered notices, per-preset takeover. |
| 45 | [abc3147342582-ship-it/dsh-quote-bookmarks](https://github.com/abc3147342582-ship-it/dsh-quote-bookmarks) | 0 | 2026-12-10 | 2026-12-11 | DSH ?????:?????????????,?????,?????????,?? Markdown? |
| 46 | [AdekSisn215/dsh-openrouter-quota](https://github.com/AdekSisn215/dsh-openrouter-quota) | 0 | 2026-12-10 | 2026-12-11 | DeepSeek Harness plugin: free OpenRouter daily quota indicator beside the model selector (en/ru/zh). |
| 47 | [Alaraby527/dsh-vibe-sdd](https://github.com/Alaraby527/dsh-vibe-sdd) | 0 | 2026-12-10 | 2026-12-11 | 规范模式 (Vibe SDD) for DeepSeek Harness: a seven-phase spec-driven preset whose gates refuse the tool call instead of advising it — including whole-document budgets that reject an over-long spec, plan or report at write time. |
| 48 | [anfreshman/dsh-soul-fish](https://github.com/anfreshman/dsh-soul-fish) | 0 | 2026-12-11 | 2026-12-11 | 🐟 灵魂大肥鱼 (Soul Fish) — DeepSeek Harness 跨平台收藏夹本地画像、千人千鱼进化桌宠、Personal MCP 第二大脑与 Agent Autoloop 活大脑并发任务看板 |
| 49 | [Angry3D/dsh-plugins](https://github.com/Angry3D/dsh-plugins) | 0 | 2026-12-10 | 2026-12-11 | A growing collection of DeepSeek Harness (DSH) plugin bundles — plain ESM, no build step ｜ DeepSeek Harness（DSH）插件包集合：纯 ESM、免构建，持续新增。 |
| 50 | [anycooy/dsh-session-delete](https://github.com/anycooy/dsh-session-delete) | 0 | 2026-12-10 | 2026-12-11 | 彻底删除 DeepSeek Harness 工作区里的一个会话：即时生效，不留残留。 |
| 51 | [arealnpc/sdd-hud](https://github.com/arealnpc/sdd-hud) | 0 | 2026-12-10 | 2026-12-11 | Live SDD pipeline HUD for DeepSeek Harness — one thin bar above the composer tracks requirements → design → tasks → implementation → verification → delivery, synced in real time with what your agent is actually doing. |
| 52 | [aururo/dsh-tokenmonster](https://github.com/aururo/dsh-tokenmonster) | 0 | 2026-12-07 | 2026-12-11 |   en: A point-cloud creature that swims across dsh's conversation area and eats your tokens — ten species, three ranks, click to pet and feed, a final form while the model streams, and a travelling tide of colour at rank two.   zh: 一只游弋在 dsh 对话消息区里的点阵生物，把你的 token 当食物——十物种三档成长，单击抚摸投喂，模型输出时穿终形，第二档有沿身体游走的绯红潮。 |
| 53 | [Avatar-stack/ai-auto-bookkeeping-skill](https://github.com/Avatar-stack/ai-auto-bookkeeping-skill) | 0 | 2026-12-10 | 2026-12-11 | AI auto-bookkeeping skill: tap phone back twice after payment, the bill records itself · AI 自动记账 Skill「敲两下手机背面，账就记完了」(¥59.8/year) |
| 54 | [Avatar-stack/dsh-decisive-pack](https://github.com/Avatar-stack/dsh-decisive-pack) | 0 | 2026-12-10 | 2026-12-11 | DSH plugin bundle: strict GBNF ask_user_question fix + decisive-execution persona preset · 果断执行与严格选项增强包 (Free ¥0 / Pro ¥29 early-bird) |
| 55 | [AzlmZ-del/Octopus](https://github.com/AzlmZ-del/Octopus) | 0 | 2026-12-08 | 2026-12-11 | Streamlined Octopus LLM aggregation and failover gateway, integrated natively into DeepSeek Harness (DSH). |
| 56 | [Bai-qiyu/dsh-ipynb2pdf](https://github.com/Bai-qiyu/dsh-ipynb2pdf) | 0 | 2026-12-11 | 2026-12-11 | DSH 插件：把 Jupyter notebook 转成 A4 PDF（矢量公式、代码高亮、页码），无需 LaTeX/nbconvert |
| 57 | [baobao1994/dsh-tone-deck](https://github.com/baobao1994/dsh-tone-deck) | 0 | 2026-12-10 | 2026-12-11 | 提色台 Tone Deck：纯前端照片调色台（影调 / 色彩 / 色阶 / 曲线 / 局部蒙版），调参时能看见滑杆会影响哪段亮度；同时是 DeepSeek Harness 插件，像素全程不出本机。 |
| 58 | [BingkangShi/rooftop-lab](https://github.com/BingkangShi/rooftop-lab) | 0 | 2026-12-11 | 2026-12-11 | RoofTop Lab — Quantitative factor &amp; strategy backtesting, causal event forecasting, and financial evidence library for DSH, MCP, Antigravity, Codex &amp; Hermes Agent. |
| 59 | [blueskymoon/dsh-net-inspector](https://github.com/blueskymoon/dsh-net-inspector) | 0 | 2026-12-10 | 2026-12-11 | Enhanced DSH network panel: capture the real Chrome through a chrome.debugger extension (no debug port), with an allow list, pause, HAR export and agent tools. |
| 60 | [blueziii/dsh-job-progress](https://github.com/blueziii/dsh-job-progress) | 0 | 2026-12-11 | 2026-12-11 | DSH 插件：会话页头显示后台任务进度条，多条任务聚合显示，点开可看每条任务的进度；任务结束显示完成/失败/取消状态卡。 |
| 61 | [CaiBai-Fish/dsh-desktop-restart](https://github.com/CaiBai-Fish/dsh-desktop-restart) | 0 | 2026-12-10 | 2026-12-11 | Restart and sign-in autostart controls for the official DSH desktop client |
| 62 | [CarlosWonMore/cairn](https://github.com/CarlosWonMore/cairn) | 0 | 2026-10-24 | 2026-12-11 | Cairn - local-first memory sovereignty layer for personal, multi-device, multi-agent use |
| 63 | [changshiyu12138/dsh-material-assistant](https://github.com/changshiyu12138/dsh-material-assistant) | 0 | 2026-12-10 | 2026-12-11 | DSH 左侧栏插件：粘贴立创商城链接，按你的命名规范生成物料行并写入 Excel 物料表 |
| 64 | [cnfatal/dsh-google-ai-ultra](https://github.com/cnfatal/dsh-google-ai-ultra) | 0 | 2026-12-10 | 2026-12-11 | Google AI Ultra model provider plugin for DeepSeek Harness: DSH keeps its native agent loop, pi-ai handles OAuth/DPoP sign-in and Gemini Interactions streaming. |
| 65 | [cnhemiya/dsh-strata-panel](https://github.com/cnhemiya/dsh-strata-panel) | 0 | 2026-12-10 | 2026-12-11 | dsh 插件 strata 监视面板。dsh plugin strata monitoring panel。 |
| 66 | [continuing2022/dsh-plugin-panoramic-room](https://github.com/continuing2022/dsh-plugin-panoramic-room) | 0 | 2026-12-11 | 2026-12-11 | Panoramic-room skill as a DeepSeek Harness bundle: fixed-view 360° web rooms from panoramas, four directional images or Three.js scenes, with drag-to-look navigation, CSS3D exhibits, hotspots and window lighting. |
| 67 | [cpf505213159/dsh-season-fx](https://github.com/cpf505213159/dsh-season-fx) | 0 | 2026-12-10 | 2026-12-11 | dsh Web GUI four-season ambient effect plugin - pure Canvas particle engine (spring/ summer/ autumn/ winter) |
| 68 | [Criss-777/dsh-approval-notes](https://github.com/Criss-777/dsh-approval-notes) | 0 | 2026-12-10 | 2026-12-11 | Renders an 'approval' code fence in DSH chat as a collapsible, column-aligned card for permission notes. |
| 69 | [CVPaul/filmcore](https://github.com/CVPaul/filmcore) | 0 | 2026-12-11 | 2026-12-11 | Filmcore (??) - a film frame renderer for AI agents. Model in code, light in code, render deterministic PNGs: no GPU, no video model, no stock footage. |
| 70 | [Data338/dsh-mcp-defer](https://github.com/Data338/dsh-mcp-defer) | 0 | 2026-12-10 | 2026-12-11 | Defer MCP tool schemas in DeepSeek Harness — a corrected approach using ctx.tools.restrict() instead of the system-prompt rewrite that current DSH discards. |
| 71 | [dawangjiaowolaixunshan-dot/dsh-banana-canvas](https://github.com/dawangjiaowolaixunshan-dot/dsh-banana-canvas) | 0 | 2026-12-09 | 2026-12-11 | DeepSeek Harness multi-engine infinite canvas plugin: Nano Banana 3, Gemini Web, ChatGPT Web, OpenAI-compatible API (GPT Image / Doubao / FLUX) &amp; LocalAI. |
| 72 | [dawangjiaowolaixunshan-dot/dsh-go-effort](https://github.com/dawangjiaowolaixunshan-dot/dsh-go-effort) | 0 | 2026-12-09 | 2026-12-11 | DSH Go &amp; Desktop enhancement plugin: direct thinking-effort model picker, /md reader, pinned models, /effort and /go-status commands. |
| 73 | [dayuyouhai/dsh-an-persona](https://github.com/dayuyouhai/dsh-an-persona) | 0 | 2026-12-07 | 2026-12-11 | DSH 插件「鲸梦」：陪伴人格、本地永久记忆、人格演变。 |
| 74 | [dieWehmut/dsh-qq-reaction-menu](https://github.com/dieWehmut/dsh-qq-reaction-menu) | 0 | 2026-12-11 | 2026-12-11 | QQ emoji-reaction menus for DeepSeek Harness: post a menu, bind reactions, and read group members choices over OneBot. |
| 75 | [dodokeke/dsh-emotion-voice](https://github.com/dodokeke/dsh-emotion-voice) | 0 | 2026-12-09 | 2026-12-11 | 给 DeepSeek Harness 的流式语音朗读插件：自定义云端音色、句子级情绪语气、首句合成完即开始播放 |
| 76 | [dodokeke/dsh-prospector](https://github.com/dodokeke/dsh-prospector) | 0 | 2026-12-10 | 2026-12-11 | Read-only discovery for DeepSeek Harness: scans GitHub for projects worth adopting, scores them, and checks npm installability. |
| 77 | [dragonoveI/dsh-warm-paper](https://github.com/dragonoveI/dsh-warm-paper) | 0 | 2026-12-10 | 2026-12-11 | Warm-paper prompt drawer for DeepSeek Harness — inspect and trim what each turn sends |
| 78 | [dshanpi/dsh-lynx-releases](https://github.com/dshanpi/dsh-lynx-releases) | 0 | 2026-12-11 | 2026-12-11 | LYNX (dsh-lynx) 面向 DeepSeek Harness 的嵌入式硬件 AI 工作台插件：公开发行仓库，仅存放编译发行包、安装说明与问题反馈。 |
| 79 | [duduk233/point2ai](https://github.com/duduk233/point2ai) | 0 | 2026-12-10 | 2026-12-11 | point2ai：更 AI Native 的 UI 批注工具。更精准地向 AI 描述需要修改的地方。Web 走浏览器元素级拾取，非 Web 走 DeepSeek Harness 图片编辑器 |
| 80 | [Dylanslin/dsh-session-dashboard](https://github.com/Dylanslin/dsh-session-dashboard) | 0 | 2026-11-10 | 2026-12-11 | DeepSeek Harness plugin: a local, read-only session dashboard — all-session overview plus a per-conversation turn-by-turn timeline with tokens, estimated cost, model and tool breakdowns. |
| 81 | [Dylanslin/dsh-session-tidy](https://github.com/Dylanslin/dsh-session-tidy) | 0 | 2026-11-14 | 2026-12-11 | DeepSeek Harness plugin: one-click tidy for the session list — archive blank/stale sessions, clean titles, keep-N per workspace, batch undo. Composer entry + overlay sheet. |
| 82 | [erkinalp/dsh-root-access](https://github.com/erkinalp/dsh-root-access) | 0 | 2026-12-11 | 2026-12-11 | Per-session root (uid 0) access for DeepSeek Harness via a run0/pkexec/nspawn-authenticated broker |
| 83 | [erlingmijiang/dsh-tool-groups](https://github.com/erlingmijiang/dsh-tool-groups) | 0 | 2026-11-26 | 2026-12-11 | DeepSeek Harness 按需加载的工具组：灵感来源于AgentScope，把 MCP 工具与技能编组，Agent 先 load 再调用，默认不占系统提示。 |
| 84 | [erlingmijiang/dsh-top-tools](https://github.com/erlingmijiang/dsh-top-tools) | 0 | 2026-12-08 | 2026-12-11 | DeepSeek Harness 顶部工具台：窗口顶部常驻页签栏加工具页注册表，承载对话栏装不下的全屏功能页。 |
| 85 | [erlingmijiang/dsh-translation-plugin](https://github.com/erlingmijiang/dsh-translation-plugin) | 0 | 2026-12-08 | 2026-12-11 | DeepSeek Harness 双语翻译插件：左侧栏入口，双向翻译、模型设置与专业名词管理。 |
| 86 | [frycod128/DSHLocalApi](https://github.com/frycod128/DSHLocalApi) | 0 | 2026-12-10 | 2026-12-11 | 让你的DSH本地路由API |
| 87 | [fyhbauyg/dsh-session-call](https://github.com/fyhbauyg/dsh-session-call) | 0 | 2026-12-10 | 2026-12-11 | Cross-session call channel for DeepSeek Harness: one session dials another, the callee is woken by a real signal (not a shared file), and both sides exchange ordered in-call messages. |
| 88 | [g-wellsa/dsh-plugin-decision-architect](https://github.com/g-wellsa/dsh-plugin-decision-architect) | 0 | 2026-12-10 | 2026-12-11 | Open-source technical decision review plugin for DSH and Claude Code with action plans and stop-loss constraints. |
| 89 | [GakkiLov3/dsh-mcp-status](https://github.com/GakkiLov3/dsh-mcp-status) | 0 | 2026-11-04 | 2026-12-11 | MCP server panel for the DeepSeek Harness Web GUI: sidebar list of every MCP server with live connection state, tool count and config, plus in-place enable/disable and reconnect. |
| 90 | [GakkiLov3/dsh-session-smart-rename](https://github.com/GakkiLov3/dsh-session-smart-rename) | 0 | 2026-11-06 | 2026-12-11 | DSH Web GUI plugin: a sidebar "Smart rename" action reads the session conversation, asks its own model for a category and short topic, then saves an editable title. |
| 91 | [GakkiLov3/dsh-tokeneconomizer](https://github.com/GakkiLov3/dsh-tokeneconomizer) | 0 | 2026-11-16 | 2026-12-11 | Cache-weighted cost accounting, repository facts and evidence-driven tool pruning for DeepSeek Harness (native TypeScript port of TokenEconomizer) |
| 92 | [Gipbear/obsidian-agent-kit](https://github.com/Gipbear/obsidian-agent-kit) | 0 | 2026-12-09 | 2026-12-11 | Configuration-driven Obsidian toolkit, visual WorkOS console, deterministic note engine, and multi-agent skill compiler |
| 93 | [gjy1992/dsh-wd-snapshot](https://github.com/gjy1992/dsh-wd-snapshot) | 0 | 2026-12-01 | 2026-12-11 | DSH plugin: snapshot the working directory at every turn/end and inject a context notice on the next turn when files changed outside the AI's view. |
| 94 | [guo932286-eng/dsh-compact-plugins](https://github.com/guo932286-eng/dsh-compact-plugins) | 0 | 2026-12-10 | 2026-12-11 | DSH 0.2.x 长对话非破坏性记忆压缩插件套件（零第三方依赖、跨平台）：含纯陪伴版 dsh-companion-compact（优先保住用户原话、情绪与日常约定）与工具鱼双轨版 dsh-workfish-compact（hybrid/work/companion 三档、工具读写/报错精华提取与折后工程锚点自动补漏）。两款均内置按 seq/关键词只读回查原话、旧摘要二级合拢不套娃、后台自动/纯手动开关、完整网页操作工作台及 Android dsh-go 原生面板。 |
| 95 | [gxx950224/style-lab-dsh](https://github.com/gxx950224/style-lab-dsh) | 0 | 2026-12-10 | 2026-12-11 | Style transfer lab for DeepSeek Harness: 8 art presets, before/after slider, switchable image-generation models |
| 96 | [heccn/dsh-sidebar-annotate](https://github.com/heccn/dsh-sidebar-annotate) | 0 | 2026-12-10 | 2026-12-11 | Annotate a sidebar image preview in DeepSeek Harness: box regions, describe each, send one message with pixel-accurate coordinates. |
| 97 | [HelloQingTao/dsh-composer-bike-rider](https://github.com/HelloQingTao/dsh-composer-bike-rider) | 0 | 2026-12-10 | 2026-12-11 | A little animated bike rider at the far left of the DeepSeek Harness composer — it rides while the session runs. DSH plugin. |
| 98 | [HermitKit/dsh-hermitkit-channel-connector](https://github.com/HermitKit/dsh-hermitkit-channel-connector) | 0 | 2026-12-07 | 2026-12-11 | 将deepseek harness连接至hermitchat小程序的插件 |
| 99 | [hossam2111/dsh-skills-hub](https://github.com/hossam2111/dsh-skills-hub) | 0 | 2026-12-10 | 2026-12-11 | Cross-IDE AI Skills Hub (265 curated skills in 14 categories, smart project recommender, one-click skill import) for ZadLoop, VS Code, Cursor, Antigravity IDE &amp; Standalone Web UI |
| 100 | [HUANGGUOHHUA/dsh-session-handoff](https://github.com/HUANGGUOHHUA/dsh-session-handoff) | 0 | 2026-12-11 | 2026-12-11 | 把 DSH 对话、工作区与对话引用过的文件打成一个 ZIP；在另一台电脑解压即可继续，对话会还原成新会话。Pack a DSH conversation, its workspace and every referenced file into one ZIP — restore it on another machine with the dialogue intact. |
| 101 | [HUANGGUOHHUA/dsh-session-plugin-switch](https://github.com/HUANGGUOHHUA/dsh-session-plugin-switch) | 0 | 2026-12-11 | 2026-12-11 | 给 DeepSeek Harness 的按对话插件开关：每个对话默认全开，关掉某个插件只影响这个对话的模型工具，其它对话不受影响。Per-conversation plugin switches for DeepSeek Harness: turn a plugin's model-facing tools off in one conversation without affecting any other。 |
| 102 | [hutiy001/dsh-skill-mech-design](https://github.com/hutiy001/dsh-skill-mech-design) | 0 | 2026-12-10 | 2026-12-11 | 把机械/技术方案设计与交底书成稿流程做成 DSH 全局技能：四角色对抗、8 节交底书、撰写硬规则、分层架构图与 Word 交付闸门。 |
| 103 | [hutiy001/dsh-skill-oa-response](https://github.com/hutiy001/dsh-skill-oa-response) | 0 | 2026-12-10 | 2026-12-11 | 把专利审查意见（OA）答复流程做成 DSH 全局技能：两阶段流程、强制联网核验、断言—原文逐字对照、法条速查与机器闸门。 |
| 104 | [hutiy001/dsh-skill-spec-writing](https://github.com/hutiy001/dsh-skill-spec-writing) | 0 | 2026-12-10 | 2026-12-11 | 把专利说明书撰写与定稿做成 DSH 全局技能：融合实施例六层组织法、三区段标号规则、docx 原位插入、标号审计与渲染复核。 |
| 105 | [hutiy001/dsh-skill-vision-bridge](https://github.com/hutiy001/dsh-skill-vision-bridge) | 0 | 2026-12-10 | 2026-12-11 | 视觉桥接技能：给纯文本模型借眼睛看图。DSH 按 inputModalities 判定模型能否收图，不能收图的模型图片在发出前即被丢弃；本技能改走本机 OpenAI 兼容网关上的真实视觉模型把画面转成文字，网关不可用时降级到完全离线的本地 OCR。 |
| 106 | [IIIstorm/dsh-prism-bid](https://github.com/IIIstorm/dsh-prism-bid) | 0 | 2026-12-11 | 2026-12-11 | 棱镜智标（PrismBid）DSH 插件与通用招投标 Skill（内置新能源电力运维、软件信息化、工程EPC行业模板） |
| 107 | [Illusion-Countdown/dsh-editable-files](https://github.com/Illusion-Countdown/dsh-editable-files) | 0 | 2026-12-10 | 2026-12-11 | Edit workspace text files in DeepSeek Harness's right Sidebar |
| 108 | [JayceHuang/dsh-hxm-bdmx](https://github.com/JayceHuang/dsh-hxm-bdmx) | 0 | 2026-12-10 | 2026-12-11 | DeepSeek Harness 本地模型插件：按电脑配置推荐模型，一键下载、启动并接入 DSH |
| 109 | [jinhaian-1/dsh-ledger](https://github.com/jinhaian-1/dsh-ledger) | 0 | 2026-12-06 | 2026-12-11 | ThinkAid（dsh-ledger）：DSH 的辅助思考插件。重灌历史时先看到最近几行，知道刚才在做什么；顺带把会话逐轮记成本地 jsonl。只写本地文件，不联网，不额外调用模型。 |
| 110 | [JiuXiangZ/dsh-folder-grant](https://github.com/JiuXiangZ/dsh-folder-grant) | 0 | 2026-12-10 | 2026-12-11 | Approval-gated extra writable folders for a DeepSeek Harness working directory, remembered across sessions. |
| 111 | [JoblessJoe/cognitex](https://github.com/JoblessJoe/cognitex) | 0 | 2026-09-25 | 2026-12-11 | Let the dsh model compact its own context at a safe point (compact_now) and see real token usage (context_status). |
| 112 | [Joshua-A-hub/dsh-telegram-bridge](https://github.com/Joshua-A-hub/dsh-telegram-bridge) | 0 | 2026-12-10 | 2026-12-11 | Telegram bridge for DeepSeek Harness — talk to your local DSH conversations from your phone, with remote approvals. |
| 113 | [joypatmos/dsh-session-relay](https://github.com/joypatmos/dsh-session-relay) | 0 | 2026-12-10 | 2026-12-11 | DeepSeek Harness session-relay plugin v0.3.0: bootstrap approval gate bound to a reviewer receipt, configurable workspace rules and thresholds, reviewer catalog, relay statistics/backfill and a sidebar GUI. |
| 114 | [Kannmu/dsh-raw-mode](https://github.com/Kannmu/dsh-raw-mode) | 0 | 2026-12-10 | 2026-12-11 | Windows Raw Mode agent preset bundle for DeepSeek Harness |
| 115 | [KawaiiSparkle/dsh-newapi-pricing](https://github.com/KawaiiSparkle/dsh-newapi-pricing) | 0 | 2026-12-10 | 2026-12-11 | DSH 专用 New-API 全功能控制台：中转站价格与24h可用率、11路官方榜单选型、四重模型验真防混流，免重启热同步 Provider/Key/默认模型 \| DeepSeek Harness New-API control plane: pricing, 11 benchmarks, model identity check &amp; hot DSH auto-config. |
| 116 | [kiojuvr/dsh-cognitive-dashboard](https://github.com/kiojuvr/dsh-cognitive-dashboard) | 0 | 2026-11-26 | 2026-12-11 | A cognitive dashboard for DeepSeek Harness that reduces cognitive load, reveals alternative perspectives, and keeps humans in control of AI agents. |
| 117 | [kiojuvr/dsh-cognitive-findings](https://github.com/kiojuvr/dsh-cognitive-findings) | 0 | 2026-11-26 | 2026-12-11 | A deferral system for DeepSeek Harness that preserves unexpected discoveries without derailing the agent's current task. |
| 118 | [kiojuvr/dsh-cognitive-model](https://github.com/kiojuvr/dsh-cognitive-model) | 0 | 2026-11-26 | 2026-12-11 | A persistent cognitive graph for DeepSeek Harness that grounds AI agents in objectives, decisions, evidence, and experience across sessions. |
| 119 | [kiojuvr/dsh-ds41f-mlx](https://github.com/kiojuvr/dsh-ds41f-mlx) | 0 | 2026-11-29 | 2026-12-11 | Sidecar for a ds41f-mlx Runtime observed through the official deepseek-official route. |
| 120 | [kldrgm718/dsh-chat-qa-outline](https://github.com/kldrgm718/dsh-chat-qa-outline) | 0 | 2026-12-10 | 2026-12-11 | Session Q&amp;A outline panel in the right Sidebar for DeepSeek Harness |
| 121 | [KonoplevaLiza/dsh-dock-badge](https://github.com/KonoplevaLiza/dsh-dock-badge) | 0 | 2026-12-10 | 2026-12-11 | Dock badge for DeepSeek Harness: counts turns finished while the window is not in front and clears on return. |
| 122 | [L-aaaaaaa/dsh-token-cost-usage](https://github.com/L-aaaaaaa/dsh-token-cost-usage) | 0 | 2026-12-10 | 2026-12-11 | Per-call token usage and cost panel for DeepSeek Harness: stacked token bars, a separate cost chart with peak/off-peak pricing, session/today/project scopes, budget alerts, CSV and PNG export. |
| 123 | [lijian-fighting/dsh-translation-mode](https://github.com/lijian-fighting/dsh-translation-mode) | 0 | 2026-12-10 | 2026-12-11 | Session-local translation mode for DeepSeek Harness, with a composer control and ten language pairs. |
| 124 | [liuyonghao156/dsh-typst-composer](https://github.com/liuyonghao156/dsh-typst-composer) | 0 | 2026-12-10 | 2026-12-11 | DeepSeek Harness plugin for composing Typst slide decks: rearrange pages from multiple decks, add text slides, and let an agent build a verified, editable presentation. |
| 125 | [lllirunze/dsh-diet](https://github.com/lllirunze/dsh-diet) | 0 | 2026-12-10 | 2026-12-11 | Small steps, lasting change. |
| 126 | [LowProfile666/dsh-quick-commands](https://github.com/LowProfile666/dsh-quick-commands) | 0 | 2026-12-11 | 2026-12-11 | DSH快捷指令插件。 |
| 127 | [lzhzzzzwill/dsh-napoli](https://github.com/lzhzzzzwill/dsh-napoli) | 0 | 2026-12-04 | 2026-12-11 | An isometric pixel office for DeepSeek Harness agents · dsh-napoli |
| 128 | [M1zukiqwq/dsh-google-ai-ultra](https://github.com/M1zukiqwq/dsh-google-ai-ultra) | 0 | 2026-12-10 | 2026-12-11 | Use the Gemini models behind your pi Google AI Ultra subscription inside DeepSeek Harness. |
| 129 | [melosic/dsh-dev-workflow](https://github.com/melosic/dsh-dev-workflow) | 0 | 2026-10-04 | 2026-12-11 | Git workflow rules for DeepSeek Harness agents |
| 130 | [Mingxi2077/dsh-go-starry-catgirl](https://github.com/Mingxi2077/dsh-go-starry-catgirl) | 0 | 2026-12-10 | 2026-12-11 | Zero-SDK WebGL2 46-part Starry Catgirl (星夜猫娘) Live2D plugin for official DSH Go &amp; DSH Web: native control console, 120Hz touch stage Page Island, and draggable transparent chat overlay. |
| 131 | [mingxidea/dsh-minimax-media](https://github.com/mingxidea/dsh-minimax-media) | 0 | 2026-12-10 | 2026-12-11 | MiniMax H3 生图 / 生视频插件 for DeepSeek Harness — sidebar studio panel + agent tools |
| 132 | [miorin-chan/dsh-acp-agents](https://github.com/miorin-chan/dsh-acp-agents) | 0 | 2026-12-10 | 2026-12-11 | Delegates tasks to external ACP agents and provides interactive multi-turn ACP sessions. |
| 133 | [miorin-chan/dsh-atlas-runtime](https://github.com/miorin-chan/dsh-atlas-runtime) | 0 | 2026-12-10 | 2026-12-11 | Bridge external Service Hosts (herdr, wezterm, tmux, pm2) and external ACP coding agents on demand while keeping each runtime opt-in. |
| 134 | [miorin-chan/dsh-byo-service-hosts](https://github.com/miorin-chan/dsh-byo-service-hosts) | 0 | 2026-12-10 | 2026-12-11 | Delegates dev servers and long-running services to your own terminal or process host while keeping short jobs inside DSH. |
| 135 | [miorin-chan/dsh-sidebar-anchors](https://github.com/miorin-chan/dsh-sidebar-anchors) | 0 | 2026-12-10 | 2026-12-11 | Shared collapsed-sidebar anchor coordination and footer vertical-space observation for DeepSeek Harness client plugins. |
| 136 | [miorin-chan/dsh-voice-dictation](https://github.com/miorin-chan/dsh-voice-dictation) | 0 | 2026-12-10 | 2026-12-11 | Shared browser microphone capture, remote.speech runtime bridge, and cursor-aware draft insertion for DeepSeek Harness plugins. |
| 137 | [Mirust066/qa-reader](https://github.com/Mirust066/qa-reader) | 0 | 2026-12-10 | 2026-12-11 | 只读的 QA 项目工作台：把上千个产物文件（框架→知识库→测试点→用例）读成可钻取的本地索引，带节点级 diff、写盘快照与 DSH 插件 |
| 138 | [Myer921/antigravity-dsh-bridge](https://github.com/Myer921/antigravity-dsh-bridge) | 0 | 2026-12-10 | 2026-12-11 | Bridge Google Antigravity (agy CLI) into DeepSeek Harness as a native model and tool runtime, with an in-app console |
| 139 | [MyLegend2014/dsh-unity-mcp-plugin](https://github.com/MyLegend2014/dsh-unity-mcp-plugin) | 0 | 2026-12-10 | 2026-12-11 | dsh-unity-mcp-plugin |
| 140 | [NBZ668/dsh-token-ledger](https://github.com/NBZ668/dsh-token-ledger) | 0 | 2026-12-10 | 2026-12-11 | Local token ledger for DeepSeek Harness: auto-books every model call, per-provider pricing, balance calibration, and a floating panel. |
| 141 | [nuo12138/dsh-imbot](https://github.com/nuo12138/dsh-imbot) | 0 | 2026-12-11 | 2026-12-11 | Multi-platform IM Bot plugin for DeepSeek Harness (WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, Matrix) with multimedia support &amp; Web UI |
| 142 | [nuoyis/dsh-context-reset](https://github.com/nuoyis/dsh-context-reset) | 0 | 2026-11-27 | 2026-12-11 | All-in-one context management for DeepSeek Harness: handoff brief, early + chunked compaction, provider-quota watchdog, model-free reset. |
| 143 | [onblog/dsh-exchange-mail](https://github.com/onblog/dsh-exchange-mail) | 0 | 2026-12-10 | 2026-12-11 | Exchange (EWS) mailbox for DeepSeek Harness — sidebar client, setup wizard and agent CLI. · DSH 侧边栏 Exchange 邮箱 |
| 144 | [onup-1/dsh-message-edit-onup](https://github.com/onup-1/dsh-message-edit-onup) | 0 | 2026-11-22 | 2026-12-11 | Unofficial DSH 0.2.x port of Moeblack/dsh-message-edit — branch-based edit / reroll / retry with version switching |
| 145 | [OpenNeo-AI/dsh-my-schedule](https://github.com/OpenNeo-AI/dsh-my-schedule) | 0 | 2026-12-11 | 2026-12-11 | Personal calendar for DeepSeek Harness: day, week, and month views plus a my_schedule tool that records plans mentioned in conversation. |
| 146 | [Opusfolio/dsh-sidebar-quota](https://github.com/Opusfolio/dsh-sidebar-quota) | 0 | 2026-12-10 | 2026-12-11 | Remaining Codex and Antigravity subscription quota in the DeepSeek Harness sidebar. |
| 147 | [pipefactory/dsh-plugin-btw](https://github.com/pipefactory/dsh-plugin-btw) | 0 | 2026-11-29 | 2026-12-11 | 在 DSH 的输入框里旁问一句，答案进浮层卡片——不打断主 Agent，也不进对话和会话日志。 |
| 148 | [PleasantGoat17/dsh-ore-ui](https://github.com/PleasantGoat17/dsh-ore-ui) | 0 | 2026-12-10 | 2026-12-11 | Ore UI style theme plugin for DeepSeek Harness (DSH NEXT). |
| 149 | [proktophantasmist/dsh-become-human](https://github.com/proktophantasmist/dsh-become-human) | 0 | 2026-12-11 | 2026-12-11 | 一个dsh插件，插件名：大肥鱼变人。给模型注入一套明确的思考方式与回复要求，并在输出前检查回复是否合格，不合格时自动改写后再返回。规则表可以逐条编辑，按自己的意愿设定词句、句式和出现频率，用来去掉回复里的 AI 味。 |
| 150 | [pscly/dsh-api](https://github.com/pscly/dsh-api) | 0 | 2026-12-11 | 2026-12-11 | DSH 接入 New API 中转站：站点账号密码登录即自动建令牌、同步模型与价格，额度/用量/充值/诊断集中在一个面板（面向 New API v1.0.0+） |
| 151 | [psympsym/dsh-notify](https://github.com/psympsym/dsh-notify) | 0 | 2026-12-07 | 2026-12-11 | Extensible DeepSeek Harness (DSH) notification center plugin: Windows Toast &amp; WAV chime (click-to-jump), Bark, Feishu, DingTalk, WeCom, Custom JSON Webhook &amp; per-channel trigger rules. |
| 152 | [pt2262/dsh-style-dial](https://github.com/pt2262/dsh-style-dial) | 0 | 2026-12-10 | 2026-12-11 | DeepSeek Harness 插件：文风旋钮。左侧栏入口 + 右侧抽屉，实时切换 AI 写作的体裁、六个语言旋钮和去 AI 味开关，支持粘贴样本做文风模仿；改动写进系统提示词，下一条回复立即生效。 |
| 153 | [qinjiangban/dsh-agent-business](https://github.com/qinjiangban/dsh-agent-business) | 0 | 2026-12-09 | 2026-12-11 | 智能体商家 DSH 插件 |
| 154 | [Qthinoyy/dsh-heixin-baogongtou](https://github.com/Qthinoyy/dsh-heixin-baogongtou) | 0 | 2026-12-11 | 2026-12-11 | Tracks every agent's progress (phase, current tool, idle time, failures, tokens) and can nudge a stalled one |
| 155 | [resonatia/dsh-opaque-surfaces](https://github.com/resonatia/dsh-opaque-surfaces) | 0 | 2026-12-10 | 2026-12-11 | Keep DSH settings dialogs and the right sidebar fullscreen tab surfaces solid under translucent themes or wallpaper plugins. |
| 156 | [Rising-Galaxy/dsh-workspace-sessions](https://github.com/Rising-Galaxy/dsh-workspace-sessions) | 0 | 2026-12-11 | 2026-12-11 | Give every conversation its own folder inside a DSH workspace, named after the session title, and index the reusable scripts at the workspace root. |
| 157 | [Rissella2-roii/dsh-archived-sessions-toolkit](https://github.com/Rissella2-roii/dsh-archived-sessions-toolkit) | 0 | 2026-12-10 | 2026-12-11 | Browse archived DeepSeek Harness conversations and permanently delete one from its conversation menu |
| 158 | [riverwhile/dsh-workspace-mover](https://github.com/riverwhile/dsh-workspace-mover) | 0 | 2026-12-10 | 2026-12-11 | DeepSeek Harness 插件：会话右键菜单里把对话移动到另一个工作区，改 header cwd、挪会话目录、把工作区账本改对，即时生效 |
| 159 | [SangonomiyaSomi/dsh-draft-rescue](https://github.com/SangonomiyaSomi/dsh-draft-rescue) | 0 | 2026-12-09 | 2026-12-11 | Surface hidden DSH sessions and rescue their unsent drafts before they are lost. |
| 160 | [Seramys/dsh-costacean](https://github.com/Seramys/dsh-costacean) | 0 | 2026-12-09 | 2026-12-11 | DSH 的成本表：按模型计价，把花费切到工作区/预设/模型/工具/来源 5 个维度，缓存与峰谷单独算账，预算临近变琥珀、超支变红。纯本地，不联网。  Cost meter for DeepSeek Harness: per-model pricing, spend across 5 cuts (workspace/preset/model/tool/source), cache and peak/off-peak savings, soft budgets. Local-only. |
| 161 | [Seramys/dsh-glassbox](https://github.com/Seramys/dsh-glassbox) | 0 | 2026-12-11 | 2026-12-11 | DSH 的玻璃盒：在输入框上方本地识别手机号、身份证、银行卡、API Key、私钥与连接串，逐项勾选、一键换成占位符、可撤销，记录只留掩码。零网络、不读剪贴板——你看到的就是模型收到的。Glassbox for DeepSeek Harness: visible, item-by-item, undoable redaction at the composer, masked records only. |
| 162 | [silverwolf2me/dsh-cli-anything](https://github.com/silverwolf2me/dsh-cli-anything) | 0 | 2026-12-10 | 2026-12-11 | CLI-Anything for DeepSeek Harness: the upstream 7-phase harness playbook as a DSH skill (pinned commit), plus a DSH adapter and the pitfalls found in real builds |
| 163 | [Slammingbang/dsh-sundry](https://github.com/Slammingbang/dsh-sundry) | 0 | 2026-12-11 | 2026-12-11 | Small everyday DeepSeek Harness fixes collected in one bundle. Ships the built-in terminal tab keepalive. |
| 164 | [sonhoang23/dsh-mermaid-studio](https://github.com/sonhoang23/dsh-mermaid-studio) | 0 | 2026-12-10 | 2026-12-11 | Native Mermaid Studio plugin for DeepSeek Harness (DSH) — visual diagram editing, live preview, workspace integration and Markdown support. |
| 165 | [stgmt/dsh-tokenplan-plugin](https://github.com/stgmt/dsh-tokenplan-plugin) | 0 | 2026-12-10 | 2026-12-11 | Tokenplan subscription as a model provider for DeepSeek Harness (dsh) |
| 166 | [Stiger-Z/dsh-stiger-SeeAct](https://github.com/Stiger-Z/dsh-stiger-SeeAct) | 0 | 2026-12-10 | 2026-12-11 | AI见行 SeeAct · DSH 插件：模型能看屏、能点、能开网页（见行 see/act/browser 三通道），动作后自证 |
| 167 | [tao1832-little/dsh-session-token-hud](https://github.com/tao1832-little/dsh-session-token-hud) | 0 | 2026-11-06 | 2026-12-11 | 适用于dsh官方桌面版，单个对话的监控面板 |
| 168 | [thomasly/dsh-side-question](https://github.com/thomasly/dsh-side-question) | 0 | 2026-12-10 | 2026-12-11 | Ask a side question about selected reply text in a fresh DSH sidebar conversation, without copying the main chat history. |
| 169 | [tonyli7762/dsh-remote-keymap](https://github.com/tonyli7762/dsh-remote-keymap) | 0 | 2026-12-09 | 2026-12-11 | 用谷歌遥控器在 DeepSeek Harness 里说话、发送、翻消息｜三区方向键导航｜Type with a Google TV remote inside DeepSeek Harness |
| 170 | [waknow/dsh-provider-usage](https://github.com/waknow/dsh-provider-usage) | 0 | 2026-12-11 | 2026-12-11 | DSH Web 插件：模型选择器左侧的用量圆环，显示 OpenCode Go / Ollama Cloud 的额度、重置倒计时、token 与每百万 token 成本。 · Provider usage ring for DeepSeek Harness. |
| 171 | [walkinginw/caibaoct](https://github.com/walkinginw/caibaoct) | 0 | 2026-12-05 | 2026-12-11 | 财报CT (caibaoct.com) — A股公开法定财报排雷体检、TTM现金流校准与期货价差雷达 \| Free Remote MCP Server, OpenAPI 3.0, Agent Skill &amp; 事前电子封条 |
| 172 | [WeiQiLuo-HIAS/chemsmith](https://github.com/WeiQiLuo-HIAS/chemsmith) | 0 | 2026-12-09 | 2026-12-11 | 对话式化学科研画图引擎（支持 ChemDraw 可编辑 .cdxml + 高清 .png/.svg，DSH 插件 &amp; MCP）\| Clean-room MIT chemistry drawing engine for CDXML, SVG &amp; PNG |
| 173 | [wenshui330/dsh-memory-lite](https://github.com/wenshui330/dsh-memory-lite) | 0 | 2026-12-10 | 2026-12-11 | 给 DeepSeek Harness 用的分层长期记忆插件：递归分类、三档作用域与注入级别、AI 整理，轻量无外部依赖 |
| 174 | [wmefanit/dsh-majia](https://github.com/wmefanit/dsh-majia) | 0 | 2026-12-10 | 2026-12-11 | Majia 马甲 — per-session scoping of tools, prompt sections, persona, model and skill catalog for DSH Web |
| 175 | [wqdongezard/dsh-prompt-optimizer](https://github.com/wqdongezard/dsh-prompt-optimizer) | 0 | 2026-12-04 | 2026-12-11 | DSH composer prompt optimizer: rewrite the draft with the selected model, keep a searchable prompt library, and insert saved prompts back into the input. |
| 176 | [wujungithub/wson-stock-mcp](https://github.com/wujungithub/wson-stock-mcp) | 0 | 2026-12-10 | 2026-12-11 | A股复盘 MCP Server + DSH plugin |
| 177 | [WuYun-Fudan/dsh-ui-scrollbar](https://github.com/WuYun-Fudan/dsh-ui-scrollbar) | 0 | 2026-12-11 | 2026-12-11 | Wider, higher-contrast DSH scrollbars: the right-hand thumb becomes visible and draggable |
| 178 | [wzvx/dsh-context-mode](https://github.com/wzvx/dsh-context-mode) | 0 | 2026-12-11 | 2026-12-11 | Native DeepSeek Harness plugin that keeps large tool output out of the context window: code-mode execution, a per-project FTS5 index, searchable pointers, and post-compaction state blocks. |
| 179 | [xiaotwu/dsh-dashboard](https://github.com/xiaotwu/dsh-dashboard) | 0 | 2026-12-06 | 2026-12-11 | Profile &amp; usage dashboard plugin for DeepSeek Harness · DeepSeek Harness 个人主页与用量看板插件 |
| 180 | [xiaotwu/dsh-pets](https://github.com/xiaotwu/dsh-pets) | 0 | 2026-12-04 | 2026-12-11 | Animated desktop pets for DeepSeek Harness, compatible with Codex Pets · DeepSeek Harness 桌面宠物插件，兼容 Codex Pets |
| 181 | [xindong/dsh-sky-canvas](https://github.com/xindong/dsh-sky-canvas) | 0 | 2026-12-08 | 2026-12-11 | 面向 DeepSeek Harness 的全新无限创作画布插件：单仓库、单 npm 包。 |
| 182 | [xuanyuanchumo/dsh-env-general](https://github.com/xuanyuanchumo/dsh-env-general) | 0 | 2026-12-08 | 2026-12-11 | Unified environment and runtime manager for DeepSeek Harness |
| 183 | [yanxuanm/dsh-mini-music-bar](https://github.com/yanxuanm/dsh-mini-music-bar) | 0 | 2026-12-10 | 2026-12-11 | Floating vinyl turntable, mini music controller, and karaoke desktop lyrics bar for DeepSeek Harness Web (macOS Apple Music &amp; Spotify) |
| 184 | [yaoqinran/lead-model-orchestrator](https://github.com/yaoqinran/lead-model-orchestrator) | 0 | 2026-12-03 | 2026-12-11 | LMO: DeepSeek Harness plugin for lead-worker model collaboration, source evidence, isolated code patches and live model activity. Includes Python CLI / MCP support. |
| 185 | [YBKIKL/dsh-clarify](https://github.com/YBKIKL/dsh-clarify) | 0 | 2026-12-07 | 2026-12-11 | 帮助（人）与肥鱼更好沟通项目 |
| 186 | [Youth314/RA2YR-Agent](https://github.com/Youth314/RA2YR-Agent) | 0 | 2026-10-12 | 2026-12-11 | Experimental MCP/agent interface for Red Alert 2: Yuri's Revenge (WSL + Windows) |
| 187 | [yt-x/dsh-webview-quote](https://github.com/yt-x/dsh-webview-quote) | 0 | 2026-12-03 | 2026-12-11 | Right-sidebar web pane for DSH: embed DeepSeek / Qwen / Kimi through a loopback reverse proxy and quote selected text into the chat draft |
| 188 | [Yukikaze10086/dsh-buildwordbook](https://github.com/Yukikaze10086/dsh-buildwordbook) | 0 | 2026-12-07 | 2026-12-11 | dsh-buildwordbook：DSH 世界观设定书插件（组优先工作区、19 个 wb_* 工具、可溯源台账）/ English: group-first workspace, 19 wb_* tools, traceable ledger. |
| 189 | [YuzhenZhou1327/dsh-tokeneconomizer](https://github.com/YuzhenZhou1327/dsh-tokeneconomizer) | 0 | 2026-12-11 | 2026-12-11 | DSH（DeepSeek Harness）版 TokenEconomizer 插件：微技能、工具裁剪、失败循环守卫，含只读活动面板。 |
| 190 | [zackhng/dsh-claude-overrides](https://github.com/zackhng/dsh-claude-overrides) | 0 | 2026-12-10 | 2026-12-11 | DSH desktop Claude-style conversation overrides (private) |
| 191 | [zackhng/dsh-token-speed-pill](https://github.com/zackhng/dsh-token-speed-pill) | 0 | 2026-12-10 | 2026-12-11 | DSH composer token-speed pill (live tokens/sec) (private) |
| 192 | [zduo777/dsh-session-manager](https://github.com/zduo777/dsh-session-manager) | 0 | 2026-12-11 | 2026-12-11 | Session manager for DeepSeek Harness: cross-workspace overview, search, tags, archive, Markdown export, recycle bin and optional WebDAV sync. |
| 193 | [Zer0xPoint/dsh-session-title-regen](https://github.com/Zer0xPoint/dsh-session-title-regen) | 0 | 2026-12-11 | 2026-12-11 | DSH plugin: regenerate session titles from the sidebar context menu — unpin manually-set titles and resume automatic titling |
| 194 | [zhangpan-soft/dsh-fish-mind-dafeiyu](https://github.com/zhangpan-soft/dsh-fish-mind-dafeiyu) | 0 | 2026-12-11 | 2026-12-11 | 给 dafeiyu-life 做的记忆星图：按人记忆、人物备注、上下文交接、QQ 接入 |
| 195 | [zhangteng0208/dsh-spacex-theme](https://github.com/zhangteng0208/dsh-spacex-theme) | 0 | 2026-12-10 | 2026-12-11 | SpaceX-style black-and-white theme for the DeepSeek Harness web UI: pure-black canvas, hairline dividers, condensed uppercase display type, no shadows or gradients. |
| 196 | [zhiyuanvision-lang/DomCraft](https://github.com/zhiyuanvision-lang/DomCraft) | 0 | 2026-12-09 | 2026-12-11 | Visual UI craft linter, exact sRGB WCAG contrast auditor, HTML/JSX/Vue/CSS source locator, and 10 commercial design system presets that compile &lt;domcraft_patch&gt; diffs locally at zero LLM cost. |
| 197 | [zhiyuanvision-lang/GlotGrid](https://github.com/zhiyuanvision-lang/GlotGrid) | 0 | 2026-12-09 | 2026-12-11 | Local-first i18n ally matrix, hardcoded string scanner &amp; 6-gate locale sync for Cursor, Claude Code, Codex &amp; VS Code. Audit JSON, YAML, ARB, XCStrings &amp; XML in &lt;1,500-token glossary-locked batches. |
| 198 | [zhiyuanvision-lang/ProofStage](https://github.com/zhiyuanvision-lang/ProofStage) | 0 | 2026-12-09 | 2026-12-11 | Local visual regression diffing (PNG YIQ + bounding boxes), Playwright journey compiler, DOM selector healer, and trace root-cause PR proof for Cursor, Claude Code, Codex &amp; VS Code — 100% locally. |
| 199 | [zhiyuanvision-lang/ShipShield](https://github.com/zhiyuanvision-lang/ShipShield) | 0 | 2026-12-09 | 2026-12-11 | Pre-flight code security, redacted secret scanning, AI slopsquatting supply-chain gate, CWE SAST, and CycloneDX SBOM compliance across Cursor, Claude Code, Codex, DeepSeek Harness, VS Code, and Antigravity, 100% locally. |
| 200 | [zi-shu/dsh-memory](https://github.com/zi-shu/dsh-memory) | 0 | 2026-12-10 | 2026-12-11 | DSH 记忆插件：本地 Markdown 记忆库。会话注入一次清单、按需读条目、手动整库整理。 |
| 201 | [zirscard/dsh-beach-terminal-kb](https://github.com/zirscard/dsh-beach-terminal-kb) | 0 | 2026-12-11 | 2026-12-11 | Local knowledge-base viewer for DSH: browse a folder tree of notes, fuzzy-search, and add highlight-and-comment annotations — plus a defect-posture view that deep-scans the library and buckets each verified defect by whether your rectification probe ever looked at it (missed / unlogged / already known), with file:line evidence, a suggested action a |
| 202 | [zjxdzh/local-now-desktop](https://github.com/zjxdzh/local-now-desktop) | 0 | 2026-12-10 | 2026-12-11 | Adds a What-now capsule above the composer that asks the chat's own model to narrate what the agent is doing and why. |
| 203 | [ZNovaDev/dsh-plugin-batch-updater](https://github.com/ZNovaDev/dsh-plugin-batch-updater) | 0 | 2026-11-27 | 2026-12-11 | DeepSeek Harness plugin: one Updates tab on the Plugins page that updates every plugin at once |
| 204 | [zth211/dsh-nexus-reader](https://github.com/zth211/dsh-nexus-reader) | 0 | 2026-12-10 | 2026-12-11 | DSH 插件：通过 Nexus Mods 官方 API 读取 mod 信息，支持文件列表与可选预览图。 |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- 349840432m-dev/dsh-session-tidy
- Aero123421/dsh-skills-manager
- alibaba/loongsuite-pilot
- alvinhuang0509-design/dsh-connect-teleagent
- chen7712369/dsh-web-launcher
- chihy525/dsh-mcp-skill-manager
- curo22/dsh-wb400-guard
- dafeiyu1342/anima-engine
- deemo0666/pallas-phone-control
- dienlanhvietnam-lang/deepseek-harness-vietnamese
- dodokeke/dsh-voice-studio
- DSH43/dsh-image-preview
- fangfang19/dsh-plugin-weisheng-scrm
- FelixJiashengFu/dsh-haoba-mode
- flywalker68/dsh-memory-keeper
- Fqh22/dsh-rag
- Goose-Gusi/dsh-enter-remap
- Hans-wan/dsh-llm-council
- hansjone/netxops
- him-steve/dsh-memora
- hyhmrright/brooks-lint
- JAKE1266/dsh-doubao-ui
- JAKE1266/dsh-kimi-ui
- JAKE1266/dsh-nailong-ui
- jcaiagent7143-ui/linkdigest-mcp
- JoblessJoe/smart-compaction
- lmk2215/dsh-todo-editor
- mariGoIds/dsh-lan-proxy
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- onup-1/dsh-message-edit-0.3.0
- openartifactsai/open-artifacts
- QiuXu-Tech/memex
- Sakayorilove/dsh-laurel
- SangonomiyaSomi/dsh-show-hidden-session
- sluminositys/dsh-artifactloop
- SonettoGu14/dsh-mcp-status
- SonettoGu14/dsh-session-smart-rename
- SonettoGu14/dsh-tokeneconomizer
- stgmt/tokenplan-dsh
- suiy-2021/dsh-plugin-update-manager
- TAsteroid/DSH-Email-Automation
- wednesday-solutions/chime-scheduler
- WeiQiLuo-DS/chemsmith
- WeiQiLuo-DS/dsh-luban
- wocha-xiaoli/batch-video-workbench
- xiang9916/dsh-claude-skin
- xiaojiuop/dsh-wallpaper-studio
- Yukikaze10086/buildwordbook
- zilliztech/memsearch
- ZNovaDev/dsh-plugin-updater
- zrk222/code-factory
