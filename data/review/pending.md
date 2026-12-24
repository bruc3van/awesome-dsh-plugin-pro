# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-24**
- 快照日期 / Snapshot date: **2026-12-24 (UTC)**
- 待审核 / Pending: **313**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **38**
- Star 异常增长 / Star-growth alerts: **10** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **10**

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

对比上一份快照 **2026-12-23** / vs previous snapshot **2026-12-23**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **10**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 101562 | +309 | 2982 | 90d | 日增百星 | 日增 +309★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 113426 | +191 | 12681 | 239d | 日增百星 | 日增 +191★；已不进榜单 |
| ⚠️ [modelgo/dsh-modelgo-provider](https://github.com/modelgo/dsh-modelgo-provider) | 已核准 / approved | 930 | +144 | 20 | 33d | 日增百星 | 日增 +144★ |
| ⚠️ [nexu-io/opentv](https://github.com/nexu-io/opentv) | 已核准 / approved | 2452 | +115 | 486 | 9d | 日增百星 | 日增 +115★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 10696 | +110 | 149 | 129d | 日增百星 | 日增 +110★ |
| ⚠️ [oceanbase/powercontext](https://github.com/oceanbase/powercontext) | 已核准 / approved | 2774 | +107 | 712 | 408d | 日增百星 | 日增 +107★；已不进榜单 |
| ⚠️ [ccch1mneyyy/dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | 已核准 / approved | 9436 | +104 | 449 | 132d | 日增百星 | 日增 +104★ |
| ⚠️ [Roland0511/dsh-marktext](https://github.com/Roland0511/dsh-marktext) | 已核准 / approved | 633 | -123 | 44 | 51d | 单日大幅掉星 | 单日 -123★，疑似批量清号回收（此前或为刷星）；已不进榜单 |
| ⚠️ [yjh051108/dsh-routing-suite](https://github.com/yjh051108/dsh-routing-suite) | 已核准 / approved | 6699 | -286 | 203 | 131d | 单日大幅掉星 | 单日 -286★，疑似批量清号回收（此前或为刷星）；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 19029 | -2075 | 678 | 132d | 单日大幅掉星 | 单日 -2075★，疑似批量清号回收（此前或为刷星）；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `jiayaoting/dsh-archive-confirm` → `neosqzz/dsh-archive-confirm` — owner changed — transfer needs review
- `xieyh2002/dsh-hark-bridge` → `AokoLab/dsh-hark-bridge` — owner changed — transfer needs review
- `xieyh2002/ego-liveview` → `AokoLab/ego-liveview` — owner changed — transfer needs review
- `mezenith/dsh-flow` → `RenNians/dsh-flow` — owner changed — transfer needs review
- `delures/dsh-wake-gate` → `DraftCodeLab/dsh-wake-gate` — owner changed — transfer needs review
- `zhiyi799/dsh-plugin-sentry` → `Cendre-0714/dsh-plugin-sentry` — owner changed — transfer needs review
- `chen256843-arch/dsh-crossover` → `Chenqiaofou/dsh-crossover` — owner changed — transfer needs review
- `wangpeiwen-2006/dsh-token-monitor` → `XiaoWang-2006/dsh-token-monitor` — owner changed — transfer needs review
- `WANG235-CELL/dsh-prompt-improver` — identity change: repository id 1503798360 → 1509529648 under the same slug — approval needs review
- `dawnmlxh/dsh-makeit` — identity change: repository id 1508256062 → 1509227098 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [cyanseek/OpenSkydive-Windows](https://github.com/cyanseek/OpenSkydive-Windows) | 7 | 2026-12-16 | 2026-12-24 | Zero-dependency Windows alternative to OpenAI Skydive. Run Codex, Gemini (Antigravity/CLI), DeepSeek Harness (DSH) &amp; Claude in zero-mouse background mode + split-screen AI lanes, with a flashing black AI cursor HUD, UIA, local OCR, QQ/WeChat preflight &amp; Office charts. |
| 2 | [y0unge2114514-bit/dsh-project-docs-and-discipline](https://github.com/y0unge2114514-bit/dsh-project-docs-and-discipline) | 4 | 2026-11-22 | 2026-12-24 | DeepSeek Harness 的多 Agent 协作文档中心：编程纪律由代码强制——先读文档、动手前认领、交付带证据。共享端口/磁盘/缓存只留一份带留痕的权威值。Docs hub for DeepSeek Harness with code-enforced discipline gates and a versioned source of truth for shared resources. MIT. |
| 3 | [baiwusanyu-c/feishu-bug-doctor](https://github.com/baiwusanyu-c/feishu-bug-doctor) | 3 | 2026-12-24 | 2026-12-24 | Overnight triage and next-morning acceptance for Feishu Project defects |
| 4 | [Cendre-0714/dsh-plugin-sentry](https://github.com/Cendre-0714/dsh-plugin-sentry) | 3 | 2026-12-21 | 2026-12-24 | Security audit for DeepSeek Harness plugins — scan before you install. A–F grade, evidence, HTML report. |
| 5 | [Chenqiaofou/dsh-crossover](https://github.com/Chenqiaofou/dsh-crossover) | 3 | 2026-12-22 | 2026-12-24 | I fixed AI breaking my files: a DeepSeek Harness plugin with an Undo button on every answer that changes files. Also auto-compact at your own limit and a ping when it's done. |
| 6 | [DanZai233/dsh-huaying](https://github.com/DanZai233/dsh-huaying) | 3 | 2026-12-24 | 2026-12-24 | 花影 · Animated blue blossoms and starlight for DeepSeek Harness. 本地实时绘制的动态花海壁纸插件。 |
| 7 | [ihuajiu/dsh-plugin-finder](https://github.com/ihuajiu/dsh-plugin-finder) | 3 | 2026-08-14 | 2026-12-24 | Natural-language plugin search for DeepSeek Harness — ask what you need, get matching dsh.so plugins with install commands. |
| 8 | [krotname/dsh-opencode-go-usage](https://github.com/krotname/dsh-opencode-go-usage) | 3 | 2026-12-23 | 2026-12-24 | Every AI limit in sight: bilingual provider usage monitor for DeepSeek Harness with live quotas, plan labels, balances, spend limits and local GPU health — OpenCode Go, Codex, Antigravity, OpenAI, NanoGPT, RouterAI and more. |
| 9 | [theGu218/dsh-align](https://github.com/theGu218/dsh-align) | 3 | 2026-11-19 | 2026-12-24 | DSH Align 是一款为 DeepSeek Harness 打造的需求对齐与执行规划插件。让 AI 在动手之前先理解你的真实意图，通过自然对话澄清需求、梳理优先级、制定计划，并在获得确认后逐步执行与验收。 |
| 10 | [zhouxiaoxu0521/dsh-plugin-dingtalk-zhida](https://github.com/zhouxiaoxu0521/dsh-plugin-dingtalk-zhida) | 3 | 2026-12-24 | 2026-12-24 | 钉钉智答：实时接收钉钉私信与群 @，由只读 agent 读绑定工作区起草回复，按置信度阈值与发送名单决定自动发送或等你确认。 |
| 11 | [DAIpotato252/dsh-dev-kickoff](https://github.com/DAIpotato252/dsh-dev-kickoff) | 2 | 2026-12-24 | 2026-12-24 | 面向开发小白和许愿式编程的 DSH 前置规划技能插件：复述对齐与场景例子澄清需求 → 开发计划与串行启动包，凭真实验证证据防假完成。 |
| 12 | [duduk233/BGMHub](https://github.com/duduk233/BGMHub) | 2 | 2026-12-24 | 2026-12-24 | 千星奇域 7.3 配乐检索 · 207 首、2,473 个标注段。支持接入AI用自然语言按剧情选曲、跨曲拼接，集成到 DeepSeek Harness、OpenCode MCP。 |
| 13 | [falcon0911/dsh-agy-pilot](https://github.com/falcon0911/dsh-agy-pilot) | 2 | 2026-12-24 | 2026-12-24 | Google Antigravity (agy) architect &amp; auditor plugin for DeepSeek Harness (DSH): /grill-me interview, read-only planning, concurrent DSH swarm, independent audit &amp; live model/effort/quota popover. |
| 14 | [ihuajiu/dsh-code-security](https://github.com/ihuajiu/dsh-code-security) | 2 | 2026-08-15 | 2026-12-24 | OpenAI Codex Security for DSH, zero-setup — 13 audit skills + 5 scan tools in a session preset, plus an auto-audit gate for new plugins, running on your local model with no API keys. |
| 15 | [RenNians/dsh-flow](https://github.com/RenNians/dsh-flow) | 2 | 2026-11-25 | 2026-12-24 | DeepSeek Harness (DSH) 多模式工作流、提示词管家与零服务器直连飞书指挥官 — Plan/Build/Review/Flow、手机飞书流式对话与一键审批、连续报错熔断 \| Multi-mode workflow &amp; direct Feishu commander for DSH |
| 16 | [sssjjy/dsh-agent-cockpit](https://github.com/sssjjy/dsh-agent-cockpit) | 2 | 2026-12-22 | 2026-12-24 | 一体化多智能体贾维斯控制工作台 |
| 17 | [166wang/dsh-codex-model-effort-selector-dsh03](https://github.com/166wang/dsh-codex-model-effort-selector-dsh03) | 1 | 2026-12-24 | 2026-12-24 | DSH 0.3.0 plugin: Codex-style model &amp; reasoning-effort selector with Auto corner button, Persistent max stop, animated slider. Fork of WanX609 v1.2.0. |
| 18 | [77qizexin777/dsh-interview-prompter](https://github.com/77qizexin777/dsh-interview-prompter) | 1 | 2026-12-24 | 2026-12-24 | 面试 AI 提词器 DSH 插件：系统音频回环 → 本机语音识别 → 题库匹配 → 置顶浮窗显示（防屏幕共享捕获） |
| 19 | [aazjzkskkw/dsh-egg-flower](https://github.com/aazjzkskkw/dsh-egg-flower) | 1 | 2026-12-24 | 2026-12-24 | DeepSeek Harness (DSH) plugin: a Three Kingdoms Kill-style egg/flower feedback tray under AI answers — throw an egg for AI follow-up questions and a rewrite, send a flower to praise, keep a per-session taste memory · DSH 砸蛋送花反馈插件 |
| 20 | [abbaababa/dsh-plugin-ask](https://github.com/abbaababa/dsh-plugin-ask) | 1 | 2026-12-24 | 2026-12-24 | AI asks first, then acts. Install: dsh plugin --profile web add dsh-plugin-ask |
| 21 | [aitanser/dsh-trash](https://github.com/aitanser/dsh-trash) | 1 | 2026-12-17 | 2026-12-24 | Delete DeepSeek Harness sessions with backup-first trash, batch cleanup and Markdown export. |
| 22 | [ArberChang/dsh-task-board](https://github.com/ArberChang/dsh-task-board) | 1 | 2026-12-24 | 2026-12-24 | Local-first daily task board for DeepSeek Harness with Kanban, Gantt timeline, permanent archive and keyword search. |
| 23 | [beyongnd/dsh-go-routine](https://github.com/beyongnd/dsh-go-routine) | 1 | 2026-12-23 | 2026-12-24 | Light reminders and a schedule dashboard for DeepSeek Harness / DSH Go: native status strip and panel, /remind command, routine_reminder tool, and optional ntfy / Bark / webhook alerts so reminders reach the phone notification bar. |
| 24 | [blmugknj/dsh-lazy-skills](https://github.com/blmugknj/dsh-lazy-skills) | 1 | 2026-12-17 | 2026-12-24 | Context-efficient skill catalogs for DeepSeek Harness: short catalog hint plus on-demand skill_search. |
| 25 | [bobjia/dsh-context-milvus](https://github.com/bobjia/dsh-context-milvus) | 1 | 2026-08-29 | 2026-12-24 | claude-context-milvus like plugin for Deepseek Harness (DSH)  and codex |
| 26 | [cn-kelaien/billion-context-cn](https://github.com/cn-kelaien/billion-context-cn) | 1 | 2026-12-24 | 2026-12-24 | 为billion-context的提示词打上中文补丁，可以有效避免使用该插件时，多轮对话大模型会越来越倾向于使用英文思考的问题 |
| 27 | [Crazyjosens/dsh-plugin-moxia](https://github.com/Crazyjosens/dsh-plugin-moxia) | 1 | 2026-12-24 | 2026-12-24 | 墨匣（Moxia）：为 DeepSeek Harness 打造的右侧边栏小说创作工作台——拆书积累素材卡，管理作品设定、大纲、正文版本与长篇记忆，并提供五角色创作工作台、审稿审计与 TXT / Markdown / DOCX / EPUB3 导出。 |
| 28 | [danerge-ray/workspace-recent-sort](https://github.com/danerge-ray/workspace-recent-sort) | 1 | 2026-11-05 | 2026-12-24 | DSH-工作区排序 |
| 29 | [EnFan4/dsh-token-ledger](https://github.com/EnFan4/dsh-token-ledger) | 1 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 的本地 Token 用量与费用账本插件：多页面仪表盘、会话搜索与详情、条形/圆环构成、可定制主题与首次引导。 |
| 30 | [feifandiv/dsh-video-preview](https://github.com/feifandiv/dsh-video-preview) | 1 | 2026-11-16 | 2026-12-24 | 在 DeepSeek Harness 的侧边栏直接播放视频和音频：本地流式读取、播放时内存占用低、切走自动暂停；浏览器不支持的格式可一键交给外部播放器。 |
| 31 | [haosizheng/dsh-gameartkit](https://github.com/haosizheng/dsh-gameartkit) | 1 | 2026-12-23 | 2026-12-24 | DeepSeek Harness plugin: turn mini-game screenshots and split art into a measured spec and implement it in place. |
| 32 | [kyumm-lucky/dsh-pixel-fish](https://github.com/kyumm-lucky/dsh-pixel-fish) | 1 | 2026-12-24 | 2026-12-24 | 深海鲸娘：DeepSeek Harness 的可配置全局像素桌宠，支持实时设置、互动陪伴、桌面捣蛋与自定义对白。 |
| 33 | [liaolupup/dsh-attention-light](https://github.com/liaolupup/dsh-attention-light) | 1 | 2026-12-24 | 2026-12-24 | 页面呼吸灯 (Attention Light) — a DeepSeek Harness (DSH) plugin: a breathing orb, notice pill and task list for pending approvals, questions, plan reviews, running sessions and unread completions. |
| 34 | [lijiawei255/four-step-workflow](https://github.com/lijiawei255/four-step-workflow) | 1 | 2026-12-21 | 2026-12-24 | Four-Step Workflow: a master/subagent-isolated AI R&amp;D workflow. Two editions: Qoder CN plugin and DeepSeek Harness bundle. |
| 35 | [liudongqiang857-creator/dsh-rd-bench](https://github.com/liudongqiang857-creator/dsh-rd-bench) | 1 | 2026-12-23 | 2026-12-24 | Local multi-AI R&amp;D bench for DeepSeek Harness: Claude or Gemini implements, Antigravity reviews, and Python tests produce evidence. |
| 36 | [loubaji083-rgb/ai-burn-audit](https://github.com/loubaji083-rgb/ai-burn-audit) | 1 | 2026-12-24 | 2026-12-24 | Zero-dependency local forensic auditor for Claude Code, Codex &amp; MCP token burn, Prompt Cache drops &amp; API relay billing. |
| 37 | [Mexicanrevolutionoilslick144/sidenote](https://github.com/Mexicanrevolutionoilslick144/sidenote) | 1 | 2026-07-13 | 2026-12-24 | Read your screen and write worked answers beside it, with a local GPU vision model filtering hard problems to your cloud agent. |
| 38 | [MUKAPP/dsh-thinking-enhancer](https://github.com/MUKAPP/dsh-thinking-enhancer) | 1 | 2026-12-24 | 2026-12-24 | DeepSeek Harness (DSH) 思考增强插件，支持原生思考标题整理与折叠预览、多引擎批量翻译及按模型流式 AI 阶段摘要。 |
| 39 | [newbeebird/dsh-theme-gruvbox](https://github.com/newbeebird/dsh-theme-gruvbox) | 1 | 2026-12-01 | 2026-12-24 | 类似gruvbox风格的dsh主题，欢迎品鉴。 |
| 40 | [Pedro11012/craft-anything](https://github.com/Pedro11012/craft-anything) | 1 | 2026-02-14 | 2026-12-24 | Reverse-engineer any website, app, or game to see how it works, then let AI rebuild or remix it. |
| 41 | [ScienceOE/dsh-recycle-bin](https://github.com/ScienceOE/dsh-recycle-bin) | 1 | 2026-12-23 | 2026-12-24 | DeepSeek Harness 归档回收站插件：还原归档项目，安全永久删除会话记录 |
| 42 | [sogeisetsu/dsh-openchamber-plugins](https://github.com/sogeisetsu/dsh-openchamber-plugins) | 1 | 2026-11-10 | 2026-12-24 | DeepSeek Harness plugins that port useful OpenChamber features |
| 43 | [STARsyx5/dsh-stepfun-quota](https://github.com/STARsyx5/dsh-stepfun-quota) | 1 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 的 StepFun Step Plan 额度 / 用量侧栏挂件：总剩余与 DeepSeek 10% 月度额度、峰谷时段、老套餐开关、本机账本与模型连接。 |
| 44 | [Sun-12138/dsh-chelaile-transit](https://github.com/Sun-12138/dsh-chelaile-transit) | 1 | 2026-12-23 | 2026-12-24 | DeepSeekRuntime (DSH) 插件：公交地铁查询 — 通过 15 个 MCP 工具查询国内公交、地铁的线路、站点、实时到站、首末班、时刻表和换乘方案。 |
| 45 | [TJY723/Anima](https://github.com/TJY723/Anima) | 1 | 2026-12-02 | 2026-12-24 | Anima — Local-first AI memory, relationships, and project handoffs across assistants via MCP. Different vessels, one soul. |
| 46 | [tonbiattack/dsh-whisper-voice](https://github.com/tonbiattack/dsh-whisper-voice) | 1 | 2026-12-24 | 2026-12-24 | Local Whisper large-v3-turbo speech-to-text provider for DeepSeek Harness, tuned for Japanese with English technical terms. |
| 47 | [unera/dsh-assistants](https://github.com/unera/dsh-assistants) | 1 | 2026-10-26 | 2026-12-24 | DSH plugin: assistants, virtual users and pair memory bound to sessions |
| 48 | [wagalicn/dsh-mcp-connector](https://github.com/wagalicn/dsh-mcp-connector) | 1 | 2026-12-24 | 2026-12-24 | MCP Connector for DeepSeek Harness (intranet fork): general-purpose MCP connections with probing, OAuth/PKCE, API keys and HTTP/stdio; search tools and troubleshoot connections; corporate intranet allowlist, private CA and HTTP proxy support. |
| 49 | [xbyter/dsh-workspace-companion](https://github.com/xbyter/dsh-workspace-companion) | 1 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin: temporary workspace fallback, clear-to-temporary in New Session, and editable Markdown composer preview with source/preview switch |
| 50 | [xydmax/dsh-gitlab-multi-repo](https://github.com/xydmax/dsh-gitlab-multi-repo) | 1 | 2026-12-21 | 2026-12-24 | DeepSeek Harness 的 Git 与 GitLab 侧栏面板，支持根仓库与 Git 子模块切换，以及分支、合并请求、议题、流水线和评审。 |
| 51 | [yogurt-42/ai-daily-digest](https://github.com/yogurt-42/ai-daily-digest) | 1 | 2026-10-21 | 2026-12-24 | 按你的关注点，把每天的 AI 新闻和 GitHub 项目整理成一份日报，投递到 DSH 对话，每条附上一句评价。 |
| 52 | [yuchangcq/dsh-model-fallback](https://github.com/yuchangcq/dsh-model-fallback) | 1 | 2026-12-24 | 2026-12-24 | DSH model fallback: per-model policy rules, default fallback, local simulation and session notices. 模型自动降级插件。 |
| 53 | [zeemood/dsh-coffice](https://github.com/zeemood/dsh-coffice) | 1 | 2026-12-23 | 2026-12-24 | Coffice (伴工室) — a companion video lounge for DeepSeek Harness |
| 54 | [zmc497992-svg/dsh-sites](https://github.com/zmc497992-svg/dsh-sites) | 1 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 插件：网页预览、实时刷新与批注修改 |
| 55 | [zoyare/dsh-chinese](https://github.com/zoyare/dsh-chinese) | 1 | 2026-08-16 | 2026-12-24 | 把 DeepSeek Harness 变成全中文体验：界面中文化、中文回复指令与工具描述翻译的非官方社区插件。 |
| 56 | [0degaard/dsh-balance-history](https://github.com/0degaard/dsh-balance-history) | 0 | 2026-12-24 | 2026-12-24 | 简洁明了的 DSH 余额与会话消费小窗：在输入框下方显示余额，点开后按金额着色展示每条提示词的 Token 与估算费用。 |
| 57 | [0disoft/dsh-wings-of-freedom](https://github.com/0disoft/dsh-wings-of-freedom) | 0 | 2026-12-23 | 2026-12-24 | Independent DeepSeek Harness plugin: request-boundary kernel, scope gate, web console, CLI/proxy, evaluation suite and AE-CoT tools |
| 58 | [1200073/dsh-thinking-language](https://github.com/1200073/dsh-thinking-language) | 0 | 2026-12-24 | 2026-12-24 | Switch the model's internal reasoning language in DeepSeek Harness: Free / 中文 / English. 一键切换思考语言。 |
| 59 | [1264362700/dsh-snapshot](https://github.com/1264362700/dsh-snapshot) | 0 | 2026-12-24 | 2026-12-24 | 一个插件 |
| 60 | [12lai12/dsh-bulk-session-delete](https://github.com/12lai12/dsh-bulk-session-delete) | 0 | 2026-12-17 | 2026-12-24 | True-delete plugin for DSH sessions: deletes to the Windows Recycle Bin (restorable), parent-child cascade, native-style UI. Desktop/Windows only. |
| 61 | [12lai12/dsh-doc-write-gate](https://github.com/12lai12/dsh-doc-write-gate) | 0 | 2026-12-24 | 2026-12-24 | 文档写入闸：给跨会话长期维护的文本上格式契约——写入即验收，写错即拒并给出改法。三种格式来源逐文档可选，自带面板、状态工具与回访协议。 |
| 62 | [2112179076/dsh-memory-optimizer](https://github.com/2112179076/dsh-memory-optimizer) | 0 | 2026-12-24 | 2026-12-24 | A DeepSeek Harness (DSH) host plugin that keeps loaded plugins and sessions as a compact in-memory index and reads bodies from disk on demand. |
| 63 | [21y625/dsh-zhipu-free-task](https://github.com/21y625/dsh-zhipu-free-task) | 0 | 2026-10-07 | 2026-12-24 | DeepSeek Harness plugin that saves main-model tokens by delegating simple text tasks to Zhipu's free GLM models. |
| 64 | [2996865401LDYC/dsh-session-delete-plugin](https://github.com/2996865401LDYC/dsh-session-delete-plugin) | 0 | 2026-12-24 | 2026-12-24 | Permanently delete DSH (DeepSeek Harness) sessions from the GUI context menu or the session_delete tool |
| 65 | [3281936355/dsh-session-eraser](https://github.com/3281936355/dsh-session-eraser) | 0 | 2026-12-24 | 2026-12-24 | Permanently delete a DeepSeek Harness session and its derived state. |
| 66 | [3542967095/dsh-account-usage-hud](https://github.com/3542967095/dsh-account-usage-hud) | 0 | 2026-12-22 | 2026-12-24 | DeepSeek Harness plugin: official account balance, peak/off-peak labels, and per-conversation token and estimated-cost HUD. |
| 67 | [439436269-ctrl/dsh-joplin-notes](https://github.com/439436269-ctrl/dsh-joplin-notes) | 0 | 2026-12-24 | 2026-12-24 | A Joplin workbench in the DSH sidebar with conflict-checked saves and human-gated AI edit/create proposals. |
| 68 | [439436269-ctrl/dsh-plugins-index](https://github.com/439436269-ctrl/dsh-plugins-index) | 0 | 2026-12-24 | 2026-12-24 | A format-1 DSH plugin index for the DSH plugins maintained by 439436269-ctrl and vfvrpq. |
| 69 | [54huang/novel-workbench-writers-station](https://github.com/54huang/novel-workbench-writers-station) | 0 | 2026-12-24 | 2026-12-24 | 小说工作台 · 给网文作者的写作工作站：资料库、设定集、模板、契约、可读性审读与 AI 协作约束。含通用 CLI 与可选 DSH 插件。 |
| 70 | [a958946359/dsh-wujie-canvas](https://github.com/a958946359/dsh-wujie-canvas) | 0 | 2026-12-23 | 2026-12-24 | Community adaptation for DSH 0.3.x of 1314521gjy/dsh-wujie-canvas, with thanks to the upstream author and contributors. Embedded Wujie Canvas, DSH-themed chat dock, voice input, and thin tool forwarding to canvas-agent. |
| 71 | [aazjzkskkw/dsh-msg-actions](https://github.com/aazjzkskkw/dsh-msg-actions) | 0 | 2026-12-24 | 2026-12-24 | Quote button for DeepSeek Harness Web chat: one click inserts any message into the composer as a quote reply · DSH 消息引用按钮 |
| 72 | [AchatesRay/dsh-workspace-auto-sort](https://github.com/AchatesRay/dsh-workspace-auto-sort) | 0 | 2026-12-24 | 2026-12-24 | Keeps the DSH workspace sidebar ordered by the newest activity under each workspace, pinning manually dragged workspaces until they receive fresh activity. |
| 73 | [AChildFromBUAA/dsh_in_lark](https://github.com/AChildFromBUAA/dsh_in_lark) | 0 | 2026-12-24 | 2026-12-24 | 比官方 DSH 实验包更进一步：会话优先的飞书 DSH 控制台，告别固定 dispatcher，直接操作真实 DSH 会话 / Beyond the official DSH experimental bundle: a session-first Feishu DSH console—say goodbye to the fixed dispatcher and work directly with real DSH sessions. |
| 74 | [adcdeff/dsh-wallpaper](https://github.com/adcdeff/dsh-wallpaper) | 0 | 2026-12-24 | 2026-12-24 | 只读连接本机 Wallpaper Engine 壁纸的 DeepSeek Harness 插件，默认中文文档，附带 5 张实机预览。 |
| 75 | [airsasiu/dsh-handoff-cn](https://github.com/airsasiu/dsh-handoff-cn) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 中文会话交接插件：/handoff 生成中文简报，支持模式选择、Sprint 编号、会话文件夹与全文搜索。 |
| 76 | [aitanser/dsh-patchkit](https://github.com/aitanser/dsh-patchkit) | 0 | 2026-12-17 | 2026-12-24 | Patch installed DSH plugins when upstream ships a prebuilt bundle with no locale seam: data-only patches, idempotent apply, refuses to guess when upstream changes. |
| 77 | [aiyinduiwoxiao/dsh-typography](https://github.com/aiyinduiwoxiao/dsh-typography) | 0 | 2026-12-22 | 2026-12-24 | DSH Web 轻量排版脚本：只改字号、行高和间距 |
| 78 | [AokoLab/dsh-hark-bridge](https://github.com/AokoLab/dsh-hark-bridge) | 0 | 2026-10-22 | 2026-12-24 | 让 DeepSeek Harness 把需求和代码交给 Hark：Hark 出方案 → DSH 派子代理实现 → 代码回 Hark 审查。通过 ego-browser 驱动你已登录的 ego 浏览器。 |
| 79 | [AokoLab/ego-liveview](https://github.com/AokoLab/ego-liveview) | 0 | 2026-10-23 | 2026-12-24 | Live view of the ego browser inside the DeepSeek Harness sidebar |
| 80 | [Ashcroft96283/dsh-library-local](https://github.com/Ashcroft96283/dsh-library-local) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 本地优先的资料库、记忆面板与中文检索插件；默认本地私密，可选 AI 问答/摘要与口令加密备份。 |
| 81 | [atencheung1986/dsh-plugin-christmas-tree](https://github.com/atencheung1986/dsh-plugin-christmas-tree) | 0 | 2026-12-24 | 2026-12-24 | A quiet, feathered snow-night fir tree Christmas ambient overlay for the DeepSeek Harness conversation view. |
| 82 | [B3DDD/dsh-hide-useless-conversations](https://github.com/B3DDD/dsh-hide-useless-conversations) | 0 | 2026-12-24 | 2026-12-24 | 手动或自动地给上下文剪枝——烧了50亿TOKEN之后发自灵魂深处的感触！ \| Hide useless conversations in DSH: collapse or hide messages, curate topics, batch prune branches. |
| 83 | [baihui3311/dsh-mrp](https://github.com/baihui3311/dsh-mrp) | 0 | 2026-12-14 | 2026-12-24 | AI MRP (personal edition) plugin for DeepSeek Harness — local-first MRP on node:sqlite, offline-ready, single-org. 本地物料需求计划（MRP），DSH 插件形态，断网可用。 |
| 84 | [BassYes/dsh-vercel-gateway](https://github.com/BassYes/dsh-vercel-gateway) | 0 | 2026-12-24 | 2026-12-24 | Vercel AI Gateway plugin for DeepSeek Harness: team model eligibility, Web settings, budgets and local usage ledger |
| 85 | [bbGJ-email/dsh-armor-breaker](https://github.com/bbGJ-email/dsh-armor-breaker) | 0 | 2026-12-24 | 2026-12-24 | Prompt-layer armor breaker for DeepSeek Harness: injects a high-priority directive into the system prompt, with light/standard/max strengths and a /pojia toggle. |
| 86 | [bennett-dsh/dsh-prompt-ghost](https://github.com/bennett-dsh/dsh-prompt-ghost) | 0 | 2026-12-24 | 2026-12-24 | Ghost-text prompt suggestions for DeepSeek Harness: after each reply, predict your next message in the composer and accept with Tab or Right Arrow. |
| 87 | [beyongnd/dsh-shift-planner](https://github.com/beyongnd/dsh-shift-planner) | 0 | 2026-12-24 | 2026-12-24 | Automatic staff scheduling for DeepSeek Harness: turn staff availability, skills, time-off and shift demand into a fair roster, explain every hard-constraint conflict, and export xlsx / csv / ics / html / markdown. |
| 88 | [bobbyshop-vui/computeruseocr](https://github.com/bobbyshop-vui/computeruseocr) | 0 | 2026-12-24 | 2026-12-24 | DSH plugin: read the text of a GUI with OCR and a headless Wayland screen, for when real computer use is blocked |
| 89 | [brightbear2026/no-ai-style-writing](https://github.com/brightbear2026/no-ai-style-writing) | 0 | 2026-12-15 | 2026-12-24 | 中文去 AI 味写作技能：18 条可执行红线、门禁脚本与人工核对清单，支持 DeepSeek Harness、Claude Code、Codex。 |
| 90 | [bsfc-tech/dsh-plugin-portainer](https://github.com/bsfc-tech/dsh-plugin-portainer) | 0 | 2026-12-24 | 2026-12-24 | 在 DeepSeek Harness（DSH）里管理 Portainer：通过 Portainer REST API 查看环境、容器、Stack、镜像、网络与卷，执行启停、日志、Stack 部署与镜像操作。 |
| 91 | [CECILIALOVE0616/dsh-temp-janitor](https://github.com/CECILIALOVE0616/dsh-temp-janitor) | 0 | 2026-12-23 | 2026-12-24 | DSH plugin to clean up dsh-workspace-changes temporary snapshot directories |
| 92 | [changfanovo/dsh-skin-equinox-astrolabe](https://github.com/changfanovo/dsh-skin-equinox-astrolabe) | 0 | 2026-12-24 | 2026-12-24 | 4K 日夜双生小鲸鱼星盘皮肤 for DeepSeek Harness |
| 93 | [chiyuhan59-debug/dsh-enable-all-vision](https://github.com/chiyuhan59-debug/dsh-enable-all-vision) | 0 | 2026-12-24 | 2026-12-24 | One-click enable image input for every model in DeepSeek Harness: a header button that adds image to every model input in the profile cordis.patch.yml. |
| 94 | [chiyuhan59-debug/dsh-quick-restart](https://github.com/chiyuhan59-debug/dsh-quick-restart) | 0 | 2026-12-24 | 2026-12-24 | One-click restart for DeepSeek Harness desktop: a header icon with two-step confirmation and a detached watchdog that survives the process tree. |
| 95 | [Cinima88/dsh-prompt-enhancer](https://github.com/Cinima88/dsh-prompt-enhancer) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin: adds a manual-only "enhance prompt" button to the chat input bar (never triggerable by models). |
| 96 | [CNunicorn6/dsh-plugin-phoenix-trace](https://github.com/CNunicorn6/dsh-plugin-phoenix-trace) | 0 | 2026-12-24 | 2026-12-24 | A DeepSeek Harness plugin bundle that streams turns, model calls and tool calls to Arize Phoenix as OpenInference OTLP spans. |
| 97 | [ColinCNC/dsh-ask-around](https://github.com/ColinCNC/dsh-ask-around) | 0 | 2026-12-24 | 2026-12-24 | 问一圈: ask Codex, Claude Code or Antigravity for a read-only second opinion from a DeepSeek Harness conversation |
| 98 | [crazzyHuang/dsh-wechat-voice](https://github.com/crazzyHuang/dsh-wechat-voice) | 0 | 2026-12-24 | 2026-12-24 | 按住说，松开发：给 DeepSeek Harness 加一条微信式语音消息 |
| 99 | [creekmoon/dsh-token-statistics](https://github.com/creekmoon/dsh-token-statistics) | 0 | 2026-12-24 | 2026-12-24 | DSH 插件：在侧栏汇总本机会话的 Token 用量、估算费用、趋势与模型排行，并支持 CSV 导出 |
| 100 | [cssop/dsh-theme-lumen](https://github.com/cssop/dsh-theme-lumen) | 0 | 2026-12-24 | 2026-12-24 | 浮光 Lumen — a light-first frosted-glass theme for DeepSeek Harness. |
| 101 | [cyy13045/dsh-skill-foundry](https://github.com/cyy13045/dsh-skill-foundry) | 0 | 2026-12-24 | 2026-12-24 | Local-first DSH workbench for authoring, explaining and shipping Agent Skills. |
| 102 | [Daniel7703/dsh-openspec](https://github.com/Daniel7703/dsh-openspec) | 0 | 2026-12-02 | 2026-12-24 | OpenSpec spec-driven development plugin for DeepSeek Harness: bundled workflow skills and the openspec CLI as a model tool. |
| 103 | [danniod/dsh-workspace-group](https://github.com/danniod/dsh-workspace-group) | 0 | 2026-12-23 | 2026-12-24 | Workgroup space plugin for DeepSeek Harness (DSH): grouped workspace creation, management panel and By Workgroup Space grouping. |
| 104 | [Dawn-zZ/dsh-pet-reminder](https://github.com/Dawn-zZ/dsh-pet-reminder) | 0 | 2026-12-24 | 2026-12-24 | 给 dsh-pet 加喝水提醒和久坐提醒的 DSH 插件：通过 dsh-pet 公开接口指挥动作、气泡与位置，设置页含今日小结与体检。 |
| 105 | [Dingchao-0616/local-zhihui-diagnosis-workbench](https://github.com/Dingchao-0616/local-zhihui-diagnosis-workbench) | 0 | 2026-12-24 | 2026-12-24 | 智诊断工作台皮肤 |
| 106 | [Dingchao-0616/nanjing-enterprise-assistant](https://github.com/Dingchao-0616/nanjing-enterprise-assistant) | 0 | 2026-12-24 | 2026-12-24 | 南京入企工作助手 |
| 107 | [DingZhen159/dsh-fatfish-tank](https://github.com/DingZhen159/dsh-fatfish-tank) | 0 | 2026-12-24 | 2026-12-24 | 在输入框下方养一条蓝发鲸鱼娘风格的 Q 版「大肥鱼」 · A blue-haired Q-style Fat Fish for the DeepSeek Harness composer dock |
| 108 | [dnmsrc/dsh-lead-gen](https://github.com/dnmsrc/dsh-lead-gen) | 0 | 2026-12-24 | 2026-12-24 | DSH 插件：多平台评论获客线索挖掘与分级筛选 |
| 109 | [donglingyu12/dsh-plugin-ai-office-wechat](https://github.com/donglingyu12/dsh-plugin-ai-office-wechat) | 0 | 2026-12-24 | 2026-12-24 | AI 办公公众号工作台（DSH 插件）：内置 ai-office-wechat 发刊技能，侧边栏状态面板，配置文件管理公众号凭据。 |
| 110 | [donglingyu12/dsh-wechat-relay](https://github.com/donglingyu12/dsh-wechat-relay) | 0 | 2026-12-24 | 2026-12-24 | Standalone WeChat ClawBot &lt;-&gt; DeepSeek Harness (DSH) bridge over ACP, with configurable model and reasoning effort. |
| 111 | [DraftCodeLab/dsh-wake-gate](https://github.com/DraftCodeLab/dsh-wake-gate) | 0 | 2026-12-18 | 2026-12-24 | Auto-backgrounds long shell commands and wakes an idle DeepSeek Harness session when a background job or subagent finishes — batched, rate-limited, compact notices, settings page in DSH. |
| 112 | [dumb-rookie/taste-curator-dsh](https://github.com/dumb-rookie/taste-curator-dsh) | 0 | 2026-12-24 | 2026-12-24 | Taste Curator（DSH plugin） |
| 113 | [Dvva/dsh-focus-input](https://github.com/Dvva/dsh-focus-input) | 0 | 2026-12-24 | 2026-12-24 | Press Ctrl+E to focus the DSH conversation composer. |
| 114 | [eason-zh/dsh-cross-review-loop](https://github.com/eason-zh/dsh-cross-review-loop) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin: Codex or Cursor plans and reviews, DSH implements, and loops until approval before the external reviewer publishes. |
| 115 | [EiffelBS/dsh-plugin-voice-cli](https://github.com/EiffelBS/dsh-plugin-voice-cli) | 0 | 2026-12-22 | 2026-12-24 | Local speech-to-text dictation and read-aloud for DeepSeek Harness, powered by audio.cpp — push-to-talk, silence-segmented dictation, and local TTS reading of drafts and replies. Audio never leaves your computer. |
| 116 | [Epochofdawnlight/dsh-plugin-dangerous-command-guard](https://github.com/Epochofdawnlight/dsh-plugin-dangerous-command-guard) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin: require human approval for rm -rf, shutdown, and reboot commands even in Full access mode. |
| 117 | [exlnr736/dsh-deepseek-usage-card](https://github.com/exlnr736/dsh-deepseek-usage-card) | 0 | 2026-12-24 | 2026-12-24 | DSH 的 DeepSeek 用量看板：顶部状态着色、报告、趋势图、峰谷统计与本地备份；零 LLM 请求。 |
| 118 | [fangqiuci/dsh-feiyu-call-tools](https://github.com/fangqiuci/dsh-feiyu-call-tools) | 0 | 2026-12-24 | 2026-12-24 | MCP tools to inspect and control a running Feiyu QQ video-call bridge in DeepSeek Harness. |
| 119 | [FaustDream/dsh-smart-model-router](https://github.com/FaustDream/dsh-smart-model-router) | 0 | 2026-12-24 | 2026-12-24 | Smart model router for DeepSeek Harness (DSH): scenario-based cheaper model routing, pure opt-in. |
| 120 | [feverZHONG/dsh-plugin-study-buddy](https://github.com/feverZHONG/dsh-plugin-study-buddy) | 0 | 2026-12-20 | 2026-12-24 | Study Buddy is a DSH WebUI learning companion: read, close the book, write your explanation, and get one source-grounded follow-up. You decide each gap. Text only. Chinese/English UI and READMEs; local role workshop roles change presentation, never grading or evidence. · v1.7.2 · Compatible with DSH 0.3.0-rc.5 |
| 121 | [Fleey/dsh-machine-manager](https://github.com/Fleey/dsh-machine-manager) | 0 | 2026-12-19 | 2026-12-24 | DSH SSH 机器管理插件：新增和编辑机器配置，自动备份与冲突检测。 |
| 122 | [fly-yan/dsh-memory-lancedb-pro](https://github.com/fly-yan/dsh-memory-lancedb-pro) | 0 | 2026-12-23 | 2026-12-24 | LanceDB-backed long-term memory plugin for DeepSeek Harness, ported from OpenClaw memory-lancedb-pro |
| 123 | [FMPEYore/dsh-edge-browser](https://github.com/FMPEYore/dsh-edge-browser) | 0 | 2026-12-24 | 2026-12-24 | Microsoft Edge-only agent browser plugin for DeepSeek Harness: 19 edge_* tools and an interactive sidebar watch panel. |
| 124 | [freelearner666/dsh-preset-switch](https://github.com/freelearner666/dsh-preset-switch) | 0 | 2026-12-24 | 2026-12-24 | Switch agent presets at any time, including after a session has started. The next turn runs under the chosen preset. |
| 125 | [Frog755/dsh-tether](https://github.com/Frog755/dsh-tether) | 0 | 2026-12-24 | 2026-12-24 | Tether — Open-source Android companion app and DSH Tether web bridge plugin for DeepSeek Harness (DSH). |
| 126 | [ganglier/dsh-brigade](https://github.com/ganglier/dsh-brigade) | 0 | 2026-12-10 | 2026-12-24 | DeepSeek Harness collaboration plugin (brigade v3): registry-driven DAG, per-agent git worktrees, write-domain guard, evidence-backed close, integration-verified fast-forward publish, and a right-sidebar approval panel. |
| 127 | [geesonwong/dsh-piline](https://github.com/geesonwong/dsh-piline) | 0 | 2026-12-12 | 2026-12-24 | PiLine 的 DSH 插件：任务编排、工作流与人工闸门 |
| 128 | [Generatorss/dsh-deepseek-api-balance](https://github.com/Generatorss/dsh-deepseek-api-balance) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek API balance, spending estimate and key controls for DeepSeek Harness. |
| 129 | [gengwg/dsh-auto-distill](https://github.com/gengwg/dsh-auto-distill) | 0 | 2026-12-24 | 2026-12-24 | Turns idle DeepSeek Harness and OpenCode sessions into quoted, reviewable notes, and can save them to Engram |
| 130 | [ggyqjm/dsh-pcb-layout-sandbox](https://github.com/ggyqjm/dsh-pcb-layout-sandbox) | 0 | 2026-12-23 | 2026-12-24 | DSH PCB 布局几何沙盘：EDA 改器件位置/角度前先只读推演焊盘、飞线交叉、ratsnest 与硬约束，选出合法更优排布再落位。1 个工具 / 1 个技能 / 纯 Python 标准库引擎。 |
| 131 | [gifts1912/image-photo-viewer-gif-player-psd-raw-pixpeek](https://github.com/gifts1912/image-photo-viewer-gif-player-psd-raw-pixpeek) | 0 | 2026-12-24 | 2026-12-24 | Image viewer and GIF player: image preview for PSD, TIFF, AVIF, JPEG XL, camera RAW, PNG, JPG and WebP in the sidebar. A photo viewer, PSD viewer and RAW viewer. Step GIF and APNG frame by frame. Zoom, rotate, EXIF. Free; decoded locally. |
| 132 | [gifts1912/pdf-translator-research-paper-translation-bilingual-paperlucid](https://github.com/gifts1912/pdf-translator-research-paper-translation-bilingual-paperlucid) | 0 | 2026-12-23 | 2026-12-24 | Research paper &amp; PDF translator plugin for DeepSeek Harness. DeepSeek Harness 英文论文翻译与PDF文献翻译插件：translate English papers into Chinese, keep layout, formulas, figures and tables, and get a bilingual PDF. Layout parsed locally; your DeepSeek model translates. |
| 133 | [gifts1912/pdf-word-excel-ppt-docx-wps-office-document-viewer-preview-docpeek](https://github.com/gifts1912/pdf-word-excel-ppt-docx-wps-office-document-viewer-preview-docpeek) | 0 | 2026-12-24 | 2026-12-24 | PDF, Word, Excel and PPT viewer: preview Office documents (docx, xlsx, pptx), PDF, WPS, Pages, Numbers, Keynote and OpenDocument files in the sidebar, with Excel charts shown. Converts Pages and WPS files to Office formats. Runs locally. |
| 134 | [gifts1912/video-audio-music-media-player-preview-playpeek](https://github.com/gifts1912/video-audio-music-media-player-preview-playpeek) | 0 | 2026-12-24 | 2026-12-24 | Video player and audio player for the sidebar: open and play MP4, MKV, AVI, WMV, FLV, MP3, FLAC and WMA files. A media player and music player with video preview, subtitles, speed and frame capture. ffmpeg included. Local only. |
| 135 | [Ginorva/memledger](https://github.com/Ginorva/memledger) | 0 | 2026-11-25 | 2026-12-24 | Get faster, more accurate AI coding answers with fewer regressions (DSH, Claude Code, Codex, Cursor, WorkBuddy). Complements any memory plugin with git autopsy, AST maps &amp; symbol-level ledgers. |
| 136 | [gjj2828/dsh-chat-gpt](https://github.com/gjj2828/dsh-chat-gpt) | 0 | 2026-12-24 | 2026-12-24 | A cross-platform chat preset for DeepSeek Harness with illustrated answers, web research, interactive visuals and document analysis. |
| 137 | [GoldenFish123321/dsh-steer-to-background](https://github.com/GoldenFish123321/dsh-steer-to-background) | 0 | 2026-12-24 | 2026-12-24 | 让我插话！/ Let me steer now! — Steer (force-send) while a foreground pwsh/bash command is running; the agent reads your message next and the command keeps running as the same native DeepSeek Harness background job. |
| 138 | [GuangyuZhu04/agent-world](https://github.com/GuangyuZhu04/agent-world) | 0 | 2026-12-23 | 2026-12-24 | 用一间像素办公室查看 Codex 与 DeepSeek Harness（dsh） 的工作进度。一个会话或子智能体占一个工位，每层六个工位。点击角色就能查看当前任务、工具活动、已报告的 token 用量和手动附加的快照。 |
| 139 | [HarperScotts/dsh-session-delete-dialog](https://github.com/HarperScotts/dsh-session-delete-dialog) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin: add Delete conversation… to the sidebar Session menu with a confirmation dialog, then permanently remove the stored session log. |
| 140 | [Hatingone/dsh-ascii-eye](https://github.com/Hatingone/dsh-ascii-eye) | 0 | 2026-12-24 | 2026-12-24 | Animated ASCII eye background plugin for DeepSeek Harness with live DOT, PETALS, PUPIL, SPIN and GREY settings. |
| 141 | [hluica/dsh-system-notification](https://github.com/hluica/dsh-system-notification) | 0 | 2026-12-24 | 2026-12-24 | Simple macOS system notifications for DeepSeek Harness plugins: built-in triggers, Host-plugin API, and a read-only caller registry. |
| 142 | [Hope-Phenom/dsh-plugin-snippet-pad](https://github.com/Hope-Phenom/dsh-plugin-snippet-pad) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness（DSH）插件：双击 Shift 打开可搜索、可拖动、可缩放的常用片段面板，将预设文本快速插入当前输入框（本地保存，不自动发送）。 ｜ A DeepSeek Harness (DSH) plugin: double-tap Shift to open a searchable, draggable, resizable snippet pad and insert reusable text into the current composer. Stored locally; never auto-sends. |
| 143 | [houzhihan627/dsh-carillon](https://github.com/houzhihan627/dsh-carillon) | 0 | 2026-12-24 | 2026-12-24 | Carillon: a multi-agent collaboration workbench for DeepSeek Harness with role profiles, DAG task runs, review loops, git worktree isolation, schedules and OpenAI-compatible models. |
| 144 | [hs-yuan/zaikan-deepseek-harness](https://github.com/hs-yuan/zaikan-deepseek-harness) | 0 | 2026-12-22 | 2026-12-24 | Image generation, editing, and interactive canvas plugin guide for DeepSeek Harness (powered by zaikan.design). |
| 145 | [Hshuai-IP/dsh-voice-hints](https://github.com/Hshuai-IP/dsh-voice-hints) | 0 | 2026-12-24 | 2026-12-24 | DSH plugin: DeepSeek voice hints for questions, approvals, errors and task completion |
| 146 | [huangwancheng720/dsh-plugin-dingtalk](https://github.com/huangwancheng720/dsh-plugin-dingtalk) | 0 | 2026-12-24 | 2026-12-24 | Send DeepSeek Harness (DSH) assistant replies to DingTalk — enterprise-app work notification or group-robot webhook, with a reply action button, /dingtalk command, dingtalk_send tool and optional auto-forward. |
| 147 | [huhu-awa/dsh-rtp](https://github.com/huhu-awa/dsh-rtp) | 0 | 2026-12-24 | 2026-12-24 | RTP random-coordinate generator for DeepSeek Harness (dsh): version-aware Minecraft world-border sampling, named history, editable presets and /tp command copy. |
| 148 | [Huziyang520/dsh-mission-control](https://github.com/Huziyang520/dsh-mission-control) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 任务指挥台：仅回答 / 仅Plan / 任务限时、提醒、定时结束、定时汇报 / 对话收件箱 |
| 149 | [ikunops/dsh-browser-snip](https://github.com/ikunops/dsh-browser-snip) | 0 | 2026-12-24 | 2026-12-24 | Screenshot and annotate the right-sidebar browser page, then insert the PNG into the chat composer. |
| 150 | [illusion612/dsh-phone-bridge](https://github.com/illusion612/dsh-phone-bridge) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 手机远程桥：标准 DSH 插件 + 自建中继服务器 + PWA/Android APK。扫码配对、端到端加密，在手机上使用电脑上的 DSH 会话、模式预设与模型选择。 |
| 151 | [Inuyashaosuwali/localmodel-service-restart](https://github.com/Inuyashaosuwali/localmodel-service-restart) | 0 | 2026-12-23 | 2026-12-24 | DSH plugin: take-effect-first restart protocol for local model2 service (E:\\Strata\\model2, port 8080) with config archive/rollback and --kv override |
| 152 | [Jeromekio/Hot-Daily-DSH](https://github.com/Jeromekio/Hot-Daily-DSH) | 0 | 2026-12-24 | 2026-12-24 | Hot Daily: a configurable trending-topics panel plugin for DeepSeek Harness (DSH). 支持侧栏、设置页和右上角入口，带长简介、搜索、刷新和拼音缩写分组。 |
| 153 | [JetRocket8/legion-of-one](https://github.com/JetRocket8/legion-of-one) | 0 | 2026-12-21 | 2026-12-24 | An AI squad behind one API, live on a 3D sand table. Watch Claude Code, Codex and other agents work. |
| 154 | [jianghenqiang/dsh-hidden-sessions](https://github.com/jianghenqiang/dsh-hidden-sessions) | 0 | 2026-12-24 | 2026-12-24 | A DeepSeek Harness Web plugin that hides conversations from the sidebar without archiving them. Hidden sessions keep running, still execute scheduled tasks, and open directly on click. |
| 155 | [jiangyu2233/dsh-archive-delete](https://github.com/jiangyu2233/dsh-archive-delete) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin: adds a sidebar delete button and /delete-archived for permanently deleting sessions. |
| 156 | [jiangzhouzimariner-bot/Index-Library-Context-Mechanism-For-DSH](https://github.com/jiangzhouzimariner-bot/Index-Library-Context-Mechanism-For-DSH) | 0 | 2026-12-24 | 2026-12-24 | DSH (DeepSeek Harness) plugin: two-tier lossless index library for context compaction, with immutable Tier-1 summaries and a named Tier-2 library. |
| 157 | [Jinleichuangshi/dsh-normalization](https://github.com/Jinleichuangshi/dsh-normalization) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 的发送前改写与需求澄清插件：让草稿更容易被理解，确认规范稿后再执行。 |
| 158 | [jliaon111-stack/dsh-start-with-windows](https://github.com/jliaon111-stack/dsh-start-with-windows) | 0 | 2026-12-24 | 2026-12-24 | Start with Windows switch for DeepSeek Harness |
| 159 | [JoJoMiDa/dsh-budget-controller](https://github.com/JoJoMiDa/dsh-budget-controller) | 0 | 2026-12-24 | 2026-12-24 | DSH 预算控制器：修复并增强会话级 Token 预算控制，支持持久化限额、无限额度与可见的校验错误提示。 |
| 160 | [jwitmann/dsh-model-picker](https://github.com/jwitmann/dsh-model-picker) | 0 | 2026-12-24 | 2026-12-24 | a DSH model picker |
| 161 | [jyz48prsbr-netizen/dsh-installed-zh-labels](https://github.com/jyz48prsbr-netizen/dsh-installed-zh-labels) | 0 | 2026-12-24 | 2026-12-24 | 在「插件 → 已安装」侧栏为已安装插件显示中文名称：沿用已有中文标题，无中文的显示内置中文译名，并在详情页补中文标签。 |
| 162 | [Katatsuki-dev/dsh-voice-orb](https://github.com/Katatsuki-dev/dsh-voice-orb) | 0 | 2026-12-24 | 2026-12-24 | 6个球，让你的DeepSeek更加智能，更加好用。 |
| 163 | [khex7/dsh-animate-kit](https://github.com/khex7/dsh-animate-kit) | 0 | 2026-12-24 | 2026-12-24 | 非官方 DeepSeek Harness 插件包：检查并旋转 Animate 2020 XFL 骨骼子树、生成带帧标签的抽帧总览，并逐像素对比参考帧与当前帧。 |
| 164 | [kkksssmmmm-nuoyier/dsh-token-flap](https://github.com/kkksssmmmm-nuoyier/dsh-token-flap) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 插件：会话页头的机械翻页 token 计数卡片——「本次对话」一问一答用量 +「全部对话」本页累计，生成中实时滚动，按中文单位 万/亿 显示。 |
| 165 | [KleinBlue60/dsh-workbench-foundation](https://github.com/KleinBlue60/dsh-workbench-foundation) | 0 | 2026-12-06 | 2026-12-24 | DSH Workbench Foundation monorepo |
| 166 | [Konata9/dsh-mode-cycle](https://github.com/Konata9/dsh-mode-cycle) | 0 | 2026-12-22 | 2026-12-24 | Switch the current DeepSeek Harness session between Action, Plan, Ask, and Goal with Shift+Tab, like the mode switch in Cursor or OpenCode.  |
| 167 | [kortix-ai/dsh-platinum](https://github.com/kortix-ai/dsh-platinum) | 0 | 2026-12-23 | 2026-12-24 | Platinum sandbox for DeepSeek Harness: run the agent's shell and file tools in a Platinum microVM |
| 168 | [Krishnna2725/dsh-tree](https://github.com/Krishnna2725/dsh-tree) | 0 | 2026-12-01 | 2026-12-24 | 一棵树（dsh-tree）：随实况天气、本地昼夜与界面主题变化的水彩树插件。 |
| 169 | [ksmord/khazix-skills-dsh-go](https://github.com/ksmord/khazix-skills-dsh-go) | 0 | 2026-12-24 | 2026-12-24 | 把 KKKKhazix 的 7 个 AI 技能做成 dsh-go 原生插件：技能注册、AI 日报、只读空间扫描、多模型协作面板；自动跟随上游技能与官方 plugin-kit SDK 更新。 |
| 170 | [KT2024/dsh-plugin-fenxiang-saving-assistant](https://github.com/KT2024/dsh-plugin-fenxiang-saving-assistant) | 0 | 2026-12-24 | 2026-12-24 | 粉象购物省钱管家 DeepSeek Harness (DSH) 插件（MCP + Skill + A2A） |
| 171 | [kyl126/dsh-opencode-go-switcher](https://github.com/kyl126/dsh-opencode-go-switcher) | 0 | 2026-12-24 | 2026-12-24 | DSH 对话页底部的 OpenCode Go 密钥管理器：切换当前生效的 API Key，一次添加或删除最多六个 Key、重命名显示标签，并同时查看所有 Key 的五小时滚动、每周和每月剩余额度。 |
| 172 | [L40404/dsh-win-ui](https://github.com/L40404/dsh-win-ui) | 0 | 2026-12-24 | 2026-12-24 | Windows UI automation plugin for DeepSeek Harness: UI Automation control tree + real Win32 input / window messages. 8 win_* tools. |
| 173 | [ldblckrs-258/dsh-vieneu-tts](https://github.com/ldblckrs-258/dsh-vieneu-tts) | 0 | 2026-12-24 | 2026-12-24 | Vietnamese read-aloud voices for DeepSeek Harness (DSH) through a local VieNeu-TTS server |
| 174 | [leyuezhida/dsh-next-steps](https://github.com/leyuezhida/dsh-next-steps) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 插件：回复末尾自动给出下一步建议，并在输入栏显示可按 Tab 填入的虚影提示。 |
| 175 | [lidaiyue/dsh-api](https://github.com/lidaiyue/dsh-api) | 0 | 2026-12-24 | 2026-12-24 | API testing panel for the DeepSeek Harness Web right column: Spring endpoint detection, request debugging, environments, cases and assertions. |
| 176 | [lidaiyue/dsh-run](https://github.com/lidaiyue/dsh-run) | 0 | 2026-12-24 | 2026-12-24 | Minimal app runner for DeepSeek Harness Web: detects app type and runs it in macOS Terminal.app. |
| 177 | [lihaoze13323-art/dsh-mission-control](https://github.com/lihaoze13323-art/dsh-mission-control) | 0 | 2026-12-24 | 2026-12-24 | Mission Control preset for DeepSeek Harness: supervisor-only orchestration, automatic subagent reuse, independent verification, and NUL guard. |
| 178 | [lihuacatnb/dsh-whale-pc-cleaner](https://github.com/lihuacatnb/dsh-whale-pc-cleaner) | 0 | 2026-12-24 | 2026-12-24 | Whole-PC disk cleanup plugin for DeepSeek Harness (鲸鱼娘深蓝小姐): read-only scan of all local fixed drives, video protection by default, confirmed-only cleanup. |
| 179 | [Lin-Liszt/dsh-lucia-theme](https://github.com/Lin-Liszt/dsh-lucia-theme) | 0 | 2026-12-24 | 2026-12-24 | Lucia: Pyroath (Punishing: Gray Raven) theme for DeepSeek Harness - crimson-black and rose-gold UI, bridal video backdrops, liquid glass composer/cards, avatar + wallpaper manager. |
| 180 | [LiNa514/dsh-local-qwen4](https://github.com/LiNa514/dsh-local-qwen4) | 0 | 2026-12-24 | 2026-12-24 | 一个用于使用本地部署的Qwen4作为Deepseek Harness的模型的Deepseek Harness插件。 |
| 181 | [liyiliuxingyu/dsh-auto-expand-thinking-plugin](https://github.com/liyiliuxingyu/dsh-auto-expand-thinking-plugin) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness Web 插件：自动逐个展开 Chat 里所有可折叠标签（思考、源代码、运行命令、读取/搜索/编辑结果、上下文等），兼容 DSH 0.4.0-alpha.1 |
| 182 | [lllirunze/dsh-notepad](https://github.com/lllirunze/dsh-notepad) | 0 | 2026-12-24 | 2026-12-24 | A temporary writing space beside your conversation in DeepSeek Harness. |
| 183 | [LoadRunner/dsh-pure-wallpaper-mode](https://github.com/LoadRunner/dsh-pure-wallpaper-mode) | 0 | 2026-12-24 | 2026-12-24 | Pure wallpaper mode for DeepSeek Harness: hide the interface and enjoy your wallpaper. |
| 184 | [LONGSASASASASA/dsh-model-pools](https://github.com/LONGSASASASASA/dsh-model-pools) | 0 | 2026-12-18 | 2026-12-24 | DeepSeek Harness 模型池：在模型调用失败后切换备用模型并续跑当前任务 |
| 185 | [Louishin/hackertube.tv](https://github.com/Louishin/hackertube.tv) | 0 | 2026-12-23 | 2026-12-24 | Play Hacker News-recommended videos on Android TV through YouTube with HackerTube's native TV app. |
| 186 | [lowjiahao727-star/dsh-hardened-prompt](https://github.com/lowjiahao727-star/dsh-hardened-prompt) | 0 | 2026-12-24 | 2026-12-24 | Unofficial dsh-go plugin based on dsh-purge (https://github.com/YuJunZhiXue/dsh-purge, MIT). Local security research only. |
| 187 | [lowjiahao727-star/dsh-purge-jiahao](https://github.com/lowjiahao727-star/dsh-purge-jiahao) | 0 | 2026-12-24 | 2026-12-24 | Unofficial dsh-go plugin forked from dsh-purge (https://github.com/YuJunZhiXue/dsh-purge, MIT). Multi-mode prompt injector with appreciation QR. Local security research only. |
| 188 | [Luqijian/dsh-subagent-manager](https://github.com/Luqijian/dsh-subagent-manager) | 0 | 2026-12-23 | 2026-12-24 | DeepSeek Harness的会话级子智能体管理插件，支持偏好预设 |
| 189 | [lyfZhixing/dsh-fast-sync](https://github.com/lyfZhixing/dsh-fast-sync) | 0 | 2026-12-24 | 2026-12-24 | DSH plugin that keeps a managed progress-reporting and todo-list discipline in the global ~/.dsh/AGENTS.md. \| DeepSeek Harness 插件：在全局 AGENTS.md 中维护阶段汇报与任务清单纪律，让多步任务持续同步进度。 |
| 190 | [Lzzdyyy/dsh-collab](https://github.com/Lzzdyyy/dsh-collab) | 0 | 2026-12-19 | 2026-12-24 | DSH Collab · DeepSeek Harness 多实例智能体协作插件：手动入队、角色权限、任务看板、讨论、共享工作区与建议锁。 |
| 191 | [mack-hx/dsh-team-pulse](https://github.com/mack-hx/dsh-team-pulse) | 0 | 2026-12-24 | 2026-12-24 | Multi-agent team console for DeepSeek Harness with visible native sessions, shared workspaces, and cost-aware model fallback. |
| 192 | [MapleAllen/Aura-Translation](https://github.com/MapleAllen/Aura-Translation) | 0 | 2026-12-12 | 2026-12-24 | Local-first desktop translation with selection, app rules and optional signed Windows updates. 本地优先的桌面划词翻译工具。 |
| 193 | [mashxn/dsh-siyuan-exporter](https://github.com/mashxn/dsh-siyuan-exporter) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin: archive current-conversation Q&amp;A pairs into local SiYuan notes with Markdown and LaTeX preserved. |
| 194 | [matthias221x-spec/DSH-Gushi-Riverbed](https://github.com/matthias221x-spec/DSH-Gushi-Riverbed) | 0 | 2026-12-24 | 2026-12-24 | Context rollover for DeepSeek Harness (DSH) instead of compaction: switch generations at ~680k tokens before information collapses, 200+50 two-tier window, hash-chain verified. 不用压缩防信息坍缩，长对话到约68万token换代。 |
| 195 | [maxmengchen/dsh-cost-saver](https://github.com/maxmengchen/dsh-cost-saver) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 省钱管家：峰谷时段提醒+余额查询+会话费用估算+省钱建议 |
| 196 | [MeliodasYa/dsh-electron-hardener](https://github.com/MeliodasYa/dsh-electron-hardener) | 0 | 2026-12-24 | 2026-12-24 | Zero-token Electron desktop security auditor: flags nodeIntegration: true RCE, contextIsolation: false preload prototype escape, webSecurity: false SOP bypass, sandbox: false disabling OS sandbox, and unvalidated shell.openExternal(url) allowing file:// execution, with hardened BrowserWindow prefs. |
| 197 | [MeliodasYa/dsh-elixir-phoenix-shield](https://github.com/MeliodasYa/dsh-elixir-phoenix-shield) | 0 | 2026-12-24 | 2026-12-24 | Zero-token Elixir &amp; Phoenix BEAM security auditor: flags String.to_atom(user_input) atom-table exhaustion DoS, Phoenix.HTML.raw/1 XSS, Ecto SQL.query string interpolation SQLi, :erlang.binary_to_term/1 without \[:safe\] RCE, and System.cmd('sh',\['-c',...\]) injection. |
| 198 | [MeliodasYa/dsh-envoy-proxy-doctor](https://github.com/MeliodasYa/dsh-envoy-proxy-doctor) | 0 | 2026-12-24 | 2026-12-24 | Zero-token Envoy / Istio proxy config auditor: flags admin interface bound to 0.0.0.0 exposing /quitquitquit &amp; /config_dump, use_remote_address:false XFF spoofing, merge_slashes:false path-ACL bypasses, missing per_connection_buffer_limit_bytes DoS, and untrusted upstream TLS. |
| 199 | [MeliodasYa/dsh-esm-doctor](https://github.com/MeliodasYa/dsh-esm-doctor) | 0 | 2026-12-24 | 2026-12-24 | Zero-token Node.js ESM/CJS dual-package auditor: flags 'types' placed after 'default'/'import'/'require' in package.json exports, dual-entry stateful singleton split hazards, __dirname/require() inside ESM, extensionless relative imports in .mjs, and early 'default' export branches. |
| 200 | [MeliodasYa/dsh-etag-doctor](https://github.com/MeliodasYa/dsh-etag-doctor) | 0 | 2026-12-24 | 2026-12-24 | Zero-token HTTP ETag &amp; conditional request (RFC 9110) auditor for JS/TS and Python: flags PUT/PATCH writes missing If-Match preconditions, weak W/ tags on byte ranges, coarse timestamp-only ETags, encoding-unaware strong ETags across gzip/br, and 304 responses sending non-empty bodies, with a precondition helper. |
| 201 | [MeliodasYa/dsh-eval-leak-doctor](https://github.com/MeliodasYa/dsh-eval-leak-doctor) | 0 | 2026-12-24 | 2026-12-24 | Zero-token ML &amp; LLM evaluation leakage auditor: flags fit_transform(X) before train_test_split (test leakage), random shuffling on time-series splits, missing random_state reproducibility, unsafe torch.load() without weights_only=True pickle RCE, and eval loops omitting torch.no_grad()/.eval(). |
| 202 | [MeliodasYa/dsh-eventstream-doctor](https://github.com/MeliodasYa/dsh-eventstream-doctor) | 0 | 2026-12-24 | 2026-12-24 | Zero-token SSE &amp; LLM streaming auditor for JS/TS and Python: flags missing X-Accel-Buffering/Cache-Control headers, leaked streams without close/AbortSignal cleanup, raw multi-line data frame injection, backpressure-ignoring res.write() loops, and missing heartbeats, plus an SSE frame writer. |
| 203 | [MeliodasYa/dsh-fastapi-hardener](https://github.com/MeliodasYa/dsh-fastapi-hardener) | 0 | 2026-12-24 | 2026-12-24 | Zero-token Python FastAPI production security auditor: flags CORSMiddleware allow_origins=\['*'\] with allow_credentials=True, HTMLResponse(f'...') XSS, routes returning ORM models without response_model over-fetching, blocking time.sleep/requests.get inside async def, and missing auth Depends on writes. |
| 204 | [MeliodasYa/dsh-fastify-hardener](https://github.com/MeliodasYa/dsh-fastify-hardener) | 0 | 2026-12-24 | 2026-12-24 | Zero-token Fastify production security auditor: flags blind trustProxy:true, POST/PUT routes missing JSON schema validation, oversized/omitted bodyLimit DoS, ignoreTrailingSlash auth-hook path mismatches, and raw error.stack responses in setErrorHandler, with a hardened Fastify bootstrap. |
| 205 | [MeliodasYa/dsh-fixation-guard](https://github.com/MeliodasYa/dsh-fixation-guard) | 0 | 2026-12-24 | 2026-12-24 | Zero-token session fixation &amp; lifecycle security auditor for JS/TS and Python: flags login handlers missing session.regenerate(), production MemoryStore, logout without session.destroy(), weak random session IDs, and missing max-lifetime checks, plus a rotating session manager generator. |
| 206 | [mengfanchun2017/dshwp-plugin](https://github.com/mengfanchun2017/dshwp-plugin) | 0 | 2026-11-11 | 2026-12-24 | manta's plugin for dsh |
| 207 | [minghah2-max/dsh-window-topmost](https://github.com/minghah2-max/dsh-window-topmost) | 0 | 2026-12-24 | 2026-12-24 | DSH plugin: an always-on-top title-bar pushpin for the Windows DeepSeek Harness desktop app. Distributed via GitHub Release; no npm required. |
| 208 | [mlw-a/dsh-session-broom](https://github.com/mlw-a/dsh-session-broom) | 0 | 2026-12-24 | 2026-12-24 | DSH 会话扫帚：真实删除会话（日志、缓存、工作区记账），另有工作区管理与残留会话清理。 |
| 209 | [Moo-YY/dsh-tokenplus-balance](https://github.com/Moo-YY/dsh-tokenplus-balance) | 0 | 2026-12-24 | 2026-12-24 | TokenPlus API Key 限额余量看板（DSH 插件） |
| 210 | [moonbeauty/dsh-simple-talk](https://github.com/moonbeauty/dsh-simple-talk) | 0 | 2026-12-24 | 2026-12-24 | DSH plugin: local HTTP bridge (127.0.0.1:3099) for Doubao Work sessions |
| 211 | [Mrcza/dsh-my-desktop](https://github.com/Mrcza/dsh-my-desktop) | 0 | 2026-12-17 | 2026-12-24 | iPadOS-style desktop launcher plugin for DeepSeek Harness |
| 212 | [mxchen-xyz/dsh-ym-mindmap](https://github.com/mxchen-xyz/dsh-ym-mindmap) | 0 | 2026-12-24 | 2026-12-24 | DSH 插件 dsh-ym-mindmap：工作区级思维导图（Markdown 唯一真相），文档 / 会话 / 子图节点 |
| 213 | [neosqzz/dsh-archive-confirm](https://github.com/neosqzz/dsh-archive-confirm) | 0 | 2026-11-09 | 2026-12-24 | 给 DSH Web 的「归档会话」加一道二次确认的客户端插件（AI 生成，可自由使用，再分发需注明来源） |
| 214 | [NgSiuKei/dsh-md-page](https://github.com/NgSiuKei/dsh-md-page) | 0 | 2026-12-24 | 2026-12-24 | 为 DeepSeek Harness 提供类似 Codex 页面体验的 Markdown 编辑器，支持实时渲染、所见即所得编辑、图片视频拖入、AI 辅助写作、评论及版本历史。 |
| 215 | [nikitakostyukweb/dsh-deepseek-cost-saver](https://github.com/nikitakostyukweb/dsh-deepseek-cost-saver) | 0 | 2026-12-23 | 2026-12-24 | Стоимость DeepSeek в рублях, баланс аккаунта и экономия токенов для DeepSeek Harness: тарифный график, сжатие чата, новый чат из саммари, режимы Ponytail / Grill Me / Brief. |
| 216 | [noa-l7/dsh-sidebar-keeper](https://github.com/noa-l7/dsh-sidebar-keeper) | 0 | 2026-12-24 | 2026-12-24 | Keep selected panels in the DeepSeek Harness sidebar, reorder them, and group the rest into expandable category folders. |
| 217 | [nuoiosa/dsh-reminder-macos-ios](https://github.com/nuoiosa/dsh-reminder-macos-ios) | 0 | 2026-12-24 | 2026-12-24 | Reminders ping for macOS and iOS: a DSH plugin that pings you through iCloud-synced Reminders when a session turn ends and you are away from DSH |
| 218 | [okmaybach/dsh-sidebar-memo](https://github.com/okmaybach/dsh-sidebar-memo) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 侧栏备忘录：按 DDL 自动排序的待办、随时记录创新点，并在侧栏底部显示最近一条待办。 |
| 219 | [orca-not-a-whale/dsh-brief-forge](https://github.com/orca-not-a-whale/dsh-brief-forge) | 0 | 2026-12-23 | 2026-12-24 | DSH 需求锻词坊：一句话需求 → 可用的提示词包（生图 / 表格规格） |
| 220 | [Pale-mist/dsh-carpool](https://github.com/Pale-mist/dsh-carpool) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 插件「顺风车」：零感知能力心跳注入——你开口时，把久未提及的本地插件能力递一句给模型，防「忘了有」，省 token；附带 AI记（AI 给自己记备忘的受控通道）。运行时零模型调用。 |
| 221 | [pilot1992/dsh-plane-annot](https://github.com/pilot1992/dsh-plane-annot) | 0 | 2026-12-24 | 2026-12-24 | AI-readable 2D plane annotation board for DeepSeek Harness: background image underlay, regions/lines/points, extensible schemas, timeline regions, per-annotation offsets, free-meaning arrow links, knowledge-graph page, and portable .zip bundles with a built-in agent reading guide. |
| 222 | [pinb9668/dsh-web](https://github.com/pinb9668/dsh-web) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness remote access plugin: expose DSH Web UI and local services via Cpolar, SSH, Cloudflare or self-hosted relay. |
| 223 | [princeheng778/dsh-hw-hud](https://github.com/princeheng778/dsh-hw-hud) | 0 | 2026-12-24 | 2026-12-24 | Windows-focused Hardware HUD for the DeepSeek Harness title bar: CPU, memory, GPU, power and system categories with live histograms. |
| 224 | [puyinmo/dsh-quick-translate](https://github.com/puyinmo/dsh-quick-translate) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 的划词翻译侧边栏：选中文字即可翻译，思考语言漂移时可一键翻译整段思考。支持自动翻译、智能翻译与推理等级。 |
| 225 | [radient-ml/dsh-radient](https://github.com/radient-ml/dsh-radient) | 0 | 2026-12-23 | 2026-12-24 | Radient plugin for DeepSeek Harness (DSH): account, plan, credits and usage; Team Bridge, Vault, Guard and Agent Hub through Hosted MCP; Voice Lock speech-to-text. |
| 226 | [ramwin/dsh-skill-fitness](https://github.com/ramwin/dsh-skill-fitness) | 0 | 2026-12-24 | 2026-12-24 | DSH skill bundle: fitness-coach — 48h muscle-window workout planner, exercise cues (Chinese/English/direction), double progression, CSV training analysis, consistency checker, muscle map. AI 健身私教排课与训练记录技能。 |
| 227 | [realmetalkk/dsh-quota-info](https://github.com/realmetalkk/dsh-quota-info) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin that keeps your DeepSeek account balance and bonus wallets visible in the sidebar. |
| 228 | [ReinHarDzs/dsh-goal-wake](https://github.com/ReinHarDzs/dsh-goal-wake) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 目标定时管理插件，支持通过自然语言定时管理目标，并通过 /goal-wake 显式调用定时管理目标。 |
| 229 | [renruhaocd/dsh-variable](https://github.com/renruhaocd/dsh-variable) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin: a settings page for persistent variables that are injected into the system prompt before each model request. |
| 230 | [robo7/dsh-livepage](https://github.com/robo7/dsh-livepage) | 0 | 2026-12-24 | 2026-12-24 | 把你的想法变成随时可用的工具。在对话中描述需求，即可创建专属活页。无论是项目看板、业绩日报、交互式图表，还是日常小工具，都能随时打开、按需调整、持续更新，还可以一键分享给同事。 |
| 231 | [SakuraNeko/dsh-context-prompt-enhancer](https://github.com/SakuraNeko/dsh-context-prompt-enhancer) | 0 | 2026-12-24 | 2026-12-24 | Context-aware prompt enhancement for DeepSeek Harness: clarify first, preview edits, preserve structured drafts, and never auto-send. |
| 232 | [Scienmicroit/Daily-Question](https://github.com/Scienmicroit/Daily-Question) | 0 | 2026-11-03 | 2026-12-24 | 为 DeepSeek Harness 桌面端开发的考研每日一题插件，可于左侧边栏打开。 |
| 233 | [shashanihumanth/shashani-factory](https://github.com/shashanihumanth/shashani-factory) | 0 | 2026-12-24 | 2026-12-24 | Turn DeepSeek Harness into a software factory. |
| 234 | [ShenZihaoLab/Qwen4-Memory](https://github.com/ShenZihaoLab/Qwen4-Memory) | 0 | 2026-12-20 | 2026-12-24 | Local long-term memory for Qwen4-35B-A3B with optional password protection and DSH session locking. |
| 235 | [shystab/gamevault-dsh](https://github.com/shystab/gamevault-dsh) | 0 | 2026-12-24 | 2026-12-24 | Keyless DeepSeek Harness (DSH) plugin for GameVault |
| 236 | [siodmu/dsh-cost-dock](https://github.com/siodmu/dsh-cost-dock) | 0 | 2026-12-24 | 2026-12-24 | A DeepSeek Harness plugin that shows per-session USD cost, token usage, quota windows and model breakdown under the composer, with a polished star-map hover popup. |
| 237 | [siodmu/dsh-forge-upstream-base](https://github.com/siodmu/dsh-forge-upstream-base) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin: pins Forge's local-changes baseline to the current branch HEAD and tracks branch, commit and dirty state. |
| 238 | [Siriuskangkang/DSH](https://github.com/Siriuskangkang/DSH) | 0 | 2026-11-09 | 2026-12-24 | DeepSeek Harness (DSH) 插件集合 · plugins/ 下维护 dsh-media-studio、dsh-herdr 等开源插件 |
| 239 | [skrvlt/dsh-plugins](https://github.com/skrvlt/dsh-plugins) | 0 | 2026-12-24 | 2026-12-24 | Plugins for DeepSeek Harness (DSH): per-turn context compression, thinking meter, agent CLI delegation, web search/fetch providers, research preset, and English learning. |
| 240 | [SOMK1337/dsh-rewind](https://github.com/SOMK1337/dsh-rewind) | 0 | 2026-12-24 | 2026-12-24 | Antigravity-style message rewind &amp; workspace file rollback plugin for DeepSeek Harness — native UI modal, 3-tier snapshots, 1-click Redo. |
| 241 | [sqmhnca/dsh-win-proxy-auto](https://github.com/sqmhnca/dsh-win-proxy-auto) | 0 | 2026-12-24 | 2026-12-24 | 【自用】Proxy Switch for DeepSeek Harness: switches the Windows system proxy, git/npm/pip proxy settings and the DSH outbound HTTP proxy on before network tools, starts the proxy client when its port is down, and switches them off afterwards. Based on Mowendao/dsh-win-proxy (MIT). |
| 242 | [Sqy24/dsh-usage-monitor](https://github.com/Sqy24/dsh-usage-monitor) | 0 | 2026-12-24 | 2026-12-24 | A local, read-only usage dashboard plugin for DeepSeek Harness. |
| 243 | [sth4me/dsh-provider-capabilities](https://github.com/sth4me/dsh-provider-capabilities) | 0 | 2026-12-24 | 2026-12-24 | Invisible DSH plugin: auto-fill missing reasoning levels, input modalities, context window and display names for custom model providers via the native UI. |
| 244 | [stjackin/dsh-task-bell](https://github.com/stjackin/dsh-task-bell) | 0 | 2026-12-24 | 2026-12-24 | Rings a bell when the main conversation's agent finishes a turn |
| 245 | [Sunset-Bound/dsh-sidebar-preferences](https://github.com/Sunset-Bound/dsh-sidebar-preferences) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 轻量侧边栏管理插件 · 自定义隐藏入口，零依赖，支持 Codex UI |
| 246 | [sxie19300-create/dsh-prompt-enhance](https://github.com/sxie19300-create/dsh-prompt-enhance) | 0 | 2026-12-24 | 2026-12-24 | Manual prompt enhancement plugin for DeepSeek Harness with a versioned model-understanding profile and user-approved result calibration. |
| 247 | [syfTOH/dsh-androidapp-workflow](https://github.com/syfTOH/dsh-androidapp-workflow) | 0 | 2026-12-23 | 2026-12-24 | Windows 上 Tauri 2 Android 的 DeepSeek Harness 工作流 skill，旨在让用户可以放开手脚给dsh开完全权限进行Android端应用的许愿式开发。 |
| 248 | [Tatsugai/dsh-packycode-usage](https://github.com/Tatsugai/dsh-packycode-usage) | 0 | 2026-12-21 | 2026-12-24 | PackyCode usage dashboard plugin for DeepSeek Harness (DSH): balance, spend, requests and model analytics. |
| 249 | [Tatsugai/dsh-session-delete](https://github.com/Tatsugai/dsh-session-delete) | 0 | 2026-12-21 | 2026-12-24 | DeepSeek Harness 会话删除插件，支持核对并清理会话独占的附件和临时文件。 |
| 250 | [tom143tc/dsh-conversation-mindmap](https://github.com/tom143tc/dsh-conversation-mindmap) | 0 | 2026-12-23 | 2026-12-24 | Conversation mind map for DeepSeek Harness: turn nodes, drag-to-link relationships, islands, collapsible thinking/tool process branches, and LLM-assisted grouping. |
| 251 | [tony92921/dsh-kmt-balance](https://github.com/tony92921/dsh-kmt-balance) | 0 | 2026-12-24 | 2026-12-24 | DSH 快米兔余额插件：余额条、API Key 管理、今日请求与近 30 天用量折线图 |
| 252 | [Twofruitsgrape/dsh-omnia](https://github.com/Twofruitsgrape/dsh-omnia) | 0 | 2026-12-24 | 2026-12-24 | Multi-agent collaboration hub for DeepSeek Harness (DSH): orchestrate 21 local coding agents (Claude Code, Codex, Pi, OpenCode, Gemini CLI, Antigravity, CodeBuddy, Cursor, Copilot, ACP) with parallel team workflows, native protocol persistence, isolated Git worktrees, delta handoff, one-click global updates, and a local token usage heatmap. |
| 253 | [UserUnavailable/dsh-bili](https://github.com/UserUnavailable/dsh-bili) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness plugin: Bilibili CLI + bilibili-notes skill (read-only, guest-first) |
| 254 | [Usey95/dsh-plugin-code-city](https://github.com/Usey95/dsh-plugin-code-city) | 0 | 2026-12-24 | 2026-12-24 | Explore Git repositories as interactive 3D cities in DeepSeek Harness. Replay history and export standalone HTML reports. |
| 255 | [vnpng/dsh-floatnote](https://github.com/vnpng/dsh-floatnote) | 0 | 2026-12-24 | 2026-12-24 | 浮笺FloatNote：DSH悬浮Markdown笔记与图片便签，支持拖动、缩放，按会话独立保存。 |
| 256 | [vtars/dsh-next-prompt](https://github.com/vtars/dsh-next-prompt) | 0 | 2026-12-24 | 2026-12-24 | Codex-style inline next-prompt prediction plugin for DeepSeek Harness (ghost text + Tab/→ accept, prompt-cache prefix reuse, optional custom model) |
| 257 | [WanderingEarth1/dsh-opendesign-usage](https://github.com/WanderingEarth1/dsh-opendesign-usage) | 0 | 2026-12-24 | 2026-12-24 | OpenDesign 用量与额度插件 for DeepSeek Harness：Coding Plan 5 小时 / 周 / 月剩余额度、本地 Token 统计、设备码授权与模型显示范围管理。 |
| 258 | [wangblem/dsh-progress-assistant](https://github.com/wangblem/dsh-progress-assistant) | 0 | 2026-12-24 | 2026-12-24 | Adds optional progress check-ins and a small participation inbox to DeepSeek Harness sessions. |
| 259 | [wangblem/session-output-display](https://github.com/wangblem/session-output-display) | 0 | 2026-12-24 | 2026-12-24 | A small DeepSeek Harness plugin that lists a session's tracked output files in a bottom-right tray. |
| 260 | [wannexus/maoxuan](https://github.com/wannexus/maoxuan) | 0 | 2026-12-24 | 2026-12-24 | DSH 原生插件：默认触发毛选方法论，辅助开发、工作与生活决策；内置七卷全文与392条索引。 |
| 261 | [Warm-winter/dsh-modelscope](https://github.com/Warm-winter/dsh-modelscope) | 0 | 2026-12-24 | 2026-12-24 | Import ModelScope MCP servers, skills and agents into DeepSeek Harness, with cloud MCP sync over Streamable HTTP and SSE. |
| 262 | [Weidows/dsh-ctrl-p](https://github.com/Weidows/dsh-ctrl-p) | 0 | 2026-12-23 | 2026-12-24 | Ctrl+P quick open for DeepSeek Harness Web: search projects and sessions by keyword and open the chosen one. |
| 263 | [Weidows/dsh-openin](https://github.com/Weidows/dsh-openin) | 0 | 2026-12-24 | 2026-12-24 | Open a session or project directory in your local file manager, terminal or editor from DeepSeek Harness Web, and open the remote repo in the browser. |
| 264 | [white-elephant-li/dsh-desktop-restart](https://github.com/white-elephant-li/dsh-desktop-restart) | 0 | 2026-12-24 | 2026-12-24 | DSH Desktop 插件：在账号弹窗中加入安全的重启入口 / Restart action for the DSH Desktop account popup. |
| 265 | [wind14159/dsh-waker](https://github.com/wind14159/dsh-waker) | 0 | 2026-12-24 | 2026-12-24 | A shared wake list for local web services and pages, usable from any DSH session through the dsh_waker tool. |
| 266 | [wish00520-alt/dsh-macos27-theme](https://github.com/wish00520-alt/dsh-macos27-theme) | 0 | 2026-12-24 | 2026-12-24 | macOS 27 Liquid Glass theme for DeepSeek Harness |
| 267 | [Wizard-Aox/dsh-infinite-canvas](https://github.com/Wizard-Aox/dsh-infinite-canvas) | 0 | 2026-12-24 | 2026-12-24 | Community-modified, canvas-first slim fork of dsh-imagegen for DeepSeek Harness: infinite canvas, node-based AI image generation and image management. |
| 268 | [WorldTooBig/dsh-qq-private-chat-bridge](https://github.com/WorldTooBig/dsh-qq-private-chat-bridge) | 0 | 2026-12-24 | 2026-12-24 | Windows DSH plugin: watches one configured QQ private chat and wakes one DSH session to reply. |
| 269 | [WU079/whalebridge](https://github.com/WU079/whalebridge) | 0 | 2026-12-24 | 2026-12-24 | WhaleBridge - local-first multi-agent workbench and DSH plugin for DeepSeek Harness, Codex and Antigravity: shared projects, tasks, channels, workflow runs, peer review, human gates, 15 MCP tools and optional @wake. |
| 270 | [WYIAD/dsh-sticky-notes-always-right](https://github.com/WYIAD/dsh-sticky-notes-always-right) | 0 | 2026-12-24 | 2026-12-24 | DSH sticky notes for DeepSeek Harness — an always-right multilingual board with sidebar, session panel, 8 UI languages, search, sorting, reminders, recoverable trash, pin/unpin, cross-chat drafts and DSH tools. |
| 271 | [x-pay-lab-limited/XPay-DeepSeek-Plugin](https://github.com/x-pay-lab-limited/XPay-DeepSeek-Plugin) | 0 | 2026-12-23 | 2026-12-24 | XPay Payments for DeepSeek Harness: six Base and BNB x402 tools, payment requirement checks and exact request budgets. |
| 272 | [xiaciyiding24/dsh-fin-marketing](https://github.com/xiaciyiding24/dsh-fin-marketing) | 0 | 2026-12-18 | 2026-12-24 | 金融营销素材采集与分析插件｜覆盖 95 家中国金融机构，采集、归档、分析并交付图文报告与 ZIP 素材包，15 个 MCP 工具，可同步知识库。Finance marketing materials pipeline for DeepSeek Harness: collect, archive, analyze and deliver collateral from 95 Chinese financial institutions — 15 MCP tools. DSH plugin · MIT. |
| 273 | [xiaciyiding24/dsh-job-hunter](https://github.com/xiaciyiding24/dsh-job-hunter) | 0 | 2026-12-18 | 2026-12-24 | 求职全流程插件｜建档、搜岗、JD 匹配、背调、ATS 简历、网申计划、投递跟踪、面试包与 Offer 比较，24 个离线 MCP 工具，纯 Python 标准库。Job-hunting copilot for DeepSeek Harness with 24 offline MCP tools: explainable JD matching, evidence-graded employer checks, ATS resumes, interview packs and offer comparison. DSH plugin · MIT. |
| 274 | [xiaciyiding24/dsh-wechat-analyzer](https://github.com/xiaciyiding24/dsh-wechat-analyzer) | 0 | 2026-12-18 | 2026-12-24 | 微信聊天深度分析插件｜完全本地运行：话题地图、MBTI 与大五人格、情感趋势、关系健康度、群聊结构、隐私扫描与回复预测，31 个 MCP 工具，数据不外传。Privacy-first local chat analysis for DeepSeek Harness with 31 MCP tools — your chats never leave your machine. DSH plugin · MIT. |
| 275 | [xiaobo1376592/dsh-solo-holdem](https://github.com/xiaobo1376592/dsh-solo-holdem) | 0 | 2026-12-24 | 2026-12-24 | 一人德州 · 牌桌 — DeepSeek Harness 单人德州扑克插件：五位 AI 同桌、三套质感操作台、DSH 原生右栏同屏。 |
| 276 | [xiaobu573040026/dsh-tri-re](https://github.com/xiaobu573040026/dsh-tri-re) | 0 | 2026-12-23 | 2026-12-24 | TriRE · 三极逆向中枢 — 统一编排 IG5 / REA / Zword 三大逆向后端的 DeepSeekRuntime 插件（启停、自检、策略路由、冲突清理与可视化控制台） |
| 277 | [XiaoleC05/dsh-notepaper](https://github.com/XiaoleC05/dsh-notepaper) | 0 | 2026-12-24 | 2026-12-24 | 侧边栏便签插件 for DeepSeek Harness (DSH)：Notion 风格桌面便签，自动保存到本机。 |
| 278 | [XiaoleC05/dsh-workbench](https://github.com/XiaoleC05/dsh-workbench) | 0 | 2026-12-16 | 2026-12-24 | Self-developed DSH plugin workbench: unified entry, versions, switches and GitHub Release updates. |
| 279 | [XiaoT1/dsh-reference-lens](https://github.com/XiaoT1/dsh-reference-lens) | 0 | 2026-12-24 | 2026-12-24 | Show the files, code, and documents cited or edited in each reply and thought step, with their source text, in a right-sidebar panel for DeepSeek Harness. |
| 280 | [XiaoWang-2006/dsh-token-monitor](https://github.com/XiaoWang-2006/dsh-token-monitor) | 0 | 2026-12-23 | 2026-12-24 | DSH Token Monitor — see every token clearly. Local-first, read-only dashboard for DeepSeek Harness: token usage, cache &amp; compaction, tool calls, cost estimates, API balance. Bilingual DSH sidebar plugin + standalone web app. No model calls. |
| 281 | [xiaozhuHunter/dsh-local-browser-web](https://github.com/xiaozhuHunter/dsh-local-browser-web) | 0 | 2026-10-19 | 2026-12-24 | 一个 DeepSeek Harness（DSH）插件：用本机浏览器（CDP，可选 Playwright）为 ctx.web 能力接缝提供 搜索web_search 与 抓取web_fetch provider，并补齐内置远程 API 之外的可扩展引擎注册表、四阶段清洗管线、质量过滤层与图形化设置页。 |
| 282 | [xiaxingtianxia2-glitch/dsh-audio-fingerprint](https://github.com/xiaxingtianxia2-glitch/dsh-audio-fingerprint) | 0 | 2026-12-24 | 2026-12-24 | DSH plugin: identify songs from local audio/video with FFmpeg + local Shazam fingerprint. Official bundle, install via dsh plugin --profile web add github:xiaxingtianxia2-glitch/dsh-audio-fingerprint#main |
| 283 | [xp-dls/dsh-team-craft](https://github.com/xp-dls/dsh-team-craft) | 0 | 2026-12-09 | 2026-12-24 | Turn DeepSeek Harness into your own AI company — assemble, direct, and scale a team of AI agents to handle coding and office work while you call the shots. |
| 284 | [xxg-z/dsh-lecture-script](https://github.com/xxg-z/dsh-lecture-script) | 0 | 2026-12-24 | 2026-12-24 | 🎓 DeepSeek Harness plugin: upload a PPT and get a complete, slide-by-slide lecture script in a university lecturer's voice. Reads every slide's text, tables, charts and speaker notes, then writes each page as a lecture. No prompt writing, no extra API key. 上传 PPT，逐页生成大学老师授课口吻的完整授课文稿。 |
| 285 | [xyx985/dsh-session-manager](https://github.com/xyx985/dsh-session-manager) | 0 | 2026-12-23 | 2026-12-24 | Permanently delete a DSH session from its session-row menu after previewing active work and internal child sessions. |
| 286 | [y17788905186-hub/dsh-usage-ruler](https://github.com/y17788905186-hub/dsh-usage-ruler) | 0 | 2026-12-24 | 2026-12-24 | Four-scope token and CNY usage panel for DeepSeek Harness, plus the DSH account balance. |
| 287 | [y5328190-art/dsh-plugin-tte-samplesize](https://github.com/y5328190-art/dsh-plugin-tte-samplesize) | 0 | 2026-12-24 | 2026-12-24 | TTE samplesize calculation based rpact with EAST horizon style |
| 288 | [yangstarkone/dsh-plugin-project-log](https://github.com/yangstarkone/dsh-plugin-project-log) | 0 | 2026-11-03 | 2026-12-24 | PROJECT_LOG.md project memory for DeepSeek Harness: inject the rules, then check/archive/scaffold logs with one tool. Zero dependencies. |
| 289 | [YaoQC-Ai/dsh-voice-broadcast](https://github.com/YaoQC-Ai/dsh-voice-broadcast) | 0 | 2026-12-24 | 2026-12-24 | DSH plugin: reads completed assistant replies aloud on the host's default audio device - optional LLM compression into a short spoken script, Bailian Qwen TTS / edge-tts / SAPI engines, voice preview. |
| 290 | [YaoqiangMa/dsh-agent-mode-switch](https://github.com/YaoqiangMa/dsh-agent-mode-switch) | 0 | 2026-12-24 | 2026-12-24 | Switch a DeepSeek Harness session's agent mode (preset) from the composer or with /mode, even after the conversation has started. |
| 291 | [yaziao/dsh-glassfall](https://github.com/yaziao/dsh-glassfall) | 0 | 2026-12-24 | 2026-12-24 | 窗玻璃 · Glassfall for DeepSeek Harness |
| 292 | [yezs1/dsh-deepseek-account-usage](https://github.com/yezs1/dsh-deepseek-account-usage) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek platform account usage, API Key filter, live session cost estimate and Chinese token units for DeepSeek Harness (DSH). |
| 293 | [Yidien/dsh-webdesk](https://github.com/Yidien/dsh-webdesk) | 0 | 2026-12-24 | 2026-12-24 | DSH 网页工作台 \| Shared web panes, adjustable split layouts and local Markdown export for DeepSeek Harness Desktop |
| 294 | [youmi16/ps-chat](https://github.com/youmi16/ps-chat) | 0 | 2026-12-24 | 2026-12-24 | Chat with Photoshop 2025 and edit the open document live: CEP panel + DSH host plugin + COM/ExtendScript bridge. |
| 295 | [Yuan-Zhii/xing4.1-preview-quota-badge](https://github.com/Yuan-Zhii/xing4.1-preview-quota-badge) | 0 | 2026-12-24 | 2026-12-24 | DSH plugin: Xing4.1-Preview resource-pack quota badge for the chat input model selector (polls Tianyi AI Open Platform every 60s) |
| 296 | [yuchangcq/dsh-quick-publish](https://github.com/yuchangcq/dsh-quick-publish) | 0 | 2026-12-24 | 2026-12-24 | A DSH skill for opt-in publishing of plugins, skills and MCP servers, with offline checks, archive comparison and catalog drafts. |
| 297 | [yuedaochangmendian/dsh-telegram-bot](https://github.com/yuedaochangmendian/dsh-telegram-bot) | 0 | 2026-12-24 | 2026-12-24 | Telegram message console and conversation bridge for DeepSeek Harness |
| 298 | [yuedediqizhang/dsh-tongtianxia](https://github.com/yuedediqizhang/dsh-tongtianxia) | 0 | 2026-12-24 | 2026-12-24 | 一统天下：DeepSeek Harness 插件，把多个 AI 桌面应用接入统一工人池（CDP 桥接 / 7 家适配器 / 任务队列 / 双审门禁 / 额度台账 / 自动签到面板） |
| 299 | [yuwang/dsh-share-image](https://github.com/yuwang/dsh-share-image) | 0 | 2026-12-24 | 2026-12-24 | Share selected messages or a whole conversation as PNG images in DeepSeek Harness. |
| 300 | [yuyuyu0721/dsh-agenda](https://github.com/yuyuyu0721/dsh-agenda) | 0 | 2026-12-24 | 2026-12-24 | DSH plugin: park non-blocking agent questions and defaulted decisions into an agenda band under the composer, then answer them all in one batch. |
| 301 | [zhangjingpei/dsh-workspace-expander](https://github.com/zhangjingpei/dsh-workspace-expander) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness sidebar workspace enhancer: expand/collapse all groups, time-sort menu, in-progress sessions |
| 302 | [zhangting0228/dsh-opencode-go-hud](https://github.com/zhangting0228/dsh-opencode-go-hud) | 0 | 2026-12-24 | 2026-12-24 | OpenCode Go HUD — OpenCode Go 配额、用量与花费悬浮仪表盘（DSH 插件，兼容 DSH 0.4 与新版 OpenCode Console） |
| 303 | [zhouzhaoming/dsh-omo](https://github.com/zhouzhaoming/dsh-omo) | 0 | 2026-12-24 | 2026-12-24 | 移植自 oh-my-openagent（OmO）的 DeepSeek Harness 插件。按角色或分类选择模型和提示词，用 ULW 并行委派 DSH 原生子代理，结合 Plan 审批和 Goal 跟进执行。 采用 Sustainable Use License 1.0（SUL-1.0）。 |
| 304 | [Zinn-Digital/zinnhub-mcp](https://github.com/Zinn-Digital/zinnhub-mcp) | 0 | 2026-12-18 | 2026-12-24 | Zinn Hub MCP connector: setup docs and registry metadata |
| 305 | [zixiaog/dsh-annual-review](https://github.com/zixiaog/dsh-annual-review) | 0 | 2026-12-24 | 2026-12-24 | DeepSeek Harness 2026 annual review plugin: local session insights, persona card and downloadable poster. |
| 306 | [ziyang-g/codex-reset-radar](https://github.com/ziyang-g/codex-reset-radar) | 0 | 2026-12-24 | 2026-12-24 | Codex 重置公开信号雷达 — DeepSeek Harness 本地插件：状态、概率与 Tibo 动态，以及对有意义信号变化的提醒 |
| 307 | [ziyans2022/dsh-univ-math-exam-grader](https://github.com/ziyans2022/dsh-univ-math-exam-grader) | 0 | 2026-12-24 | 2026-12-24 | 数学答卷自动阅卷 DeepSeek Harness 插件（适用于大学与中学数学） |
| 308 | [zl2860/dsh-sample-code-ocr](https://github.com/zl2860/dsh-sample-code-ocr) | 0 | 2026-12-24 | 2026-12-24 | DSH plugin for reading sample tube labels, persistent review library, and per-box CSV export. |
| 309 | [zl2860/sample-code-ocr-cloud](https://github.com/zl2860/sample-code-ocr-cloud) | 0 | 2026-12-24 | 2026-12-24 | Tencent COS backed sample intake and review web service for the CryoKeep mobile app. |
| 310 | [zqh-luanyue/dsh-chat-find-plus](https://github.com/zqh-luanyue/dsh-chat-find-plus) | 0 | 2026-12-24 | 2026-12-24 | A Ctrl+F find bar inside the current DeepSeek Harness conversation, with match counts, highlights, and next/previous navigation. |
| 311 | [zycskylove520/dsh-weave](https://github.com/zycskylove520/dsh-weave) | 0 | 2026-12-24 | 2026-12-24 | 一语织物（Weave）· DSH 插件：吩咐一声，八岗分工织成交付。两层八角色、阶段门拍板留痕、交接物与工程记忆、织造面板。 |
| 312 | [zycskylove520/weave](https://github.com/zycskylove520/weave) | 0 | 2026-12-24 | 2026-12-24 | 一语织物（Weave）· 分层代码工程规范与工程记忆（纯 Markdown、agent 无关的通用 skill）。 |
| 313 | [zyvrel/dsh-prompt-optimizer](https://github.com/zyvrel/dsh-prompt-optimizer) | 0 | 2026-12-23 | 2026-12-24 | Prompt Optimizer v2.19.2 for DeepSeek Harness: a native sidebar entry that runs the complete workspace on loopback and opens it in the built-in browser. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 12yierye/dsh-plusgins
- 810535323/dsh-agent-hub
- addxing/conservative-code-edits
- addxing/replicate-android-feature
- BruceVrex/dsh-yishiting
- bychance6600/dsh-fish-river
- chen256843-arch/dsh-crossover
- cksbsqw/dsh-browser-plugins
- Crazyjosens/dsh-plugin-novel-materials
- cui-stack/dsh-workspace-digest
- Delures/dsh-wake-gate
- huangyu8675-oss/sidebar-tidy
- Jackson-118/dsh-virtual-desktop
- jiayaoting/dsh-archive-confirm
- Joz739/dsh-workflow-map
- Justin-Mai/dsh-role-prompts
- Justin-Mai/dsh-stock-view
- kingcharleslzy-ai/dsh-breeze-voice
- lushiyu5945/dsh-turn-rail-right
- MacilyDots/dsh-wangchao
- MeZenith/dsh-flow
- momijijin/dsh-session-grove
- Raymond-Leung7/dsh-md2pdf
- shijunan126-creator/dsh-subagent-effort
- taichisect/dsh-remote-nodes
- TheCrazyLab/crazy-lab
- WangPeiwen-2006/dsh-token-monitor
- xiaobu573040026/dsh-autonomy
- xiaobu573040026/dsh-perf-doctor
- xiaobu573040026/dsh-zh-thinking
- xieyh2002/dsh-hark-bridge
- xieyh2002/ego-liveview
- xingyingg/dsh-plugin-pm-question-share
- xingyingg/dsh-plugin-workspace-jump
- xuejinwei97/tianji-ziwei-skill
- yaanlaan/dsh-colorful
- yaanlaan/dsh-gitui
- zhiyi799/dsh-plugin-sentry
