# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-15**
- 快照日期 / Snapshot date: **2026-12-15 (UTC)**
- 待审核 / Pending: **515**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **71**
- Star 异常增长 / Star-growth alerts: **13** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **17**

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

对比上一份快照 **2026-12-14** / vs previous snapshot **2026-12-14**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **13**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [BotHarness/DeepSeekBot](https://github.com/BotHarness/DeepSeekBot) | 待审 / pending | 1110 | — | 83 | 89d | 待审高星 | 核准即榜 #34 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 98569 | +532 | 2855 | 81d | 日增百星 | 日增 +532★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 9808 | +282 | 141 | 120d | 日增百星 | 日增 +282★ |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 14014 | +196 | 1522 | 1120d | 日增百星 | 日增 +196★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 112310 | +145 | 12611 | 230d | 日增百星 | 日增 +145★；已不进榜单 |
| ⚠️ [dsh-market/dsh-market](https://github.com/dsh-market/dsh-market) | 已核准 / approved | 14803 | +132 | 583 | 122d | 日增百星 | 日增 +132★；已不进榜单 |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 78176 | +104 | 2852 | 447d | 日增百星 | 日增 +104★；已不进榜单 |
| ⚠️ [alchaincyf/nuwa-skill](https://github.com/alchaincyf/nuwa-skill) | 已核准 / approved | 40496 | +103 | 5102 | 253d | 日增百星 | 日增 +103★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 19945 | +103 | 2001 | 217d | 日增百星 | 日增 +103★；已不进榜单 |
| ⚠️ [helloHub1212/dsh-windows-mcp](https://github.com/helloHub1212/dsh-windows-mcp) | 已核准 / approved | 3761 | +103 | 25 | 64d | 日增百星 | 日增 +103★；★/fork 150.4；已不进榜单 |
| ⚠️ [Devin-AXIS/iPolloWork](https://github.com/Devin-AXIS/iPolloWork) | 已核准 / approved | 7510 | -106 | 1113 | 476d | 单日大幅掉星 | 单日 -106★，疑似批量清号回收（此前或为刷星）；已不进榜单 |
| ⚠️ [bowenliang123/dsh-context](https://github.com/bowenliang123/dsh-context) | 已核准 / approved | 5615 | -177 | 271 | 122d | 单日大幅掉星 | 单日 -177★，疑似批量清号回收（此前或为刷星） |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 19957 | -719 | 694 | 123d | 单日大幅掉星 | 单日 -719★，疑似批量清号回收（此前或为刷星）；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `decarbonizedglucose/dsh-memory-note` → `caelum-z/dsh-memory-note` — owner changed — transfer needs review
- `nsswkj/dsh-typewriter-blip` → `NyachiQWQ/dsh-typewriter-blip` — owner changed — transfer needs review
- `1095314734/dsh-qq-notice` → `Qian0318/dsh-qq-notice` — owner changed — transfer needs review
- `zhuanglaihong/dsh-hydrosystem` → `iHeadWater/dsh-hydrosystem` — owner changed — transfer needs review
- `libertywing/endless-math-physics` → `endless-frontic/endless-math-physics` — owner changed — transfer needs review
- `libertywing/endless-memory` → `endless-frontic/endless-memory` — owner changed — transfer needs review
- `vibeinging/dsh-neigong` → `neigong-ai/dsh-neigong` — owner changed — transfer needs review
- `haven-hvn/openfilebot` → `openfilebot/openfilebot` — owner changed — transfer needs review
- `gc233402-blip/dsh-pec-cg` → `CG-2334/dsh-pec-cg` — owner changed — transfer needs review
- `dawangjiaowolaixunshan-dot/dsh-image-video-canvas-bslab` → `bslab-cn/dsh-image-video-canvas-bslab` — owner changed — transfer needs review
- `dawangjiaowolaixunshan-dot/dsh-compact-preview-bslab` → `bslab-cn/dsh-compact-preview-bslab` — owner changed — transfer needs review
- `xieshzai233/dsh-focus-break` → `xiezai-777/dsh-focus-break` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `libertywing/endless-plugins` → `endless-frontic/endless-plugins` — owner changed — transfer needs review
- `dawangjiaowolaixunshan-dot/dsh-go-effort` → `bslab-cn/dsh-quota-gemini-bslab` — owner changed — transfer needs review
- `dawangjiaowolaixunshan-dot/dsh-quota-gemini-bslab` → `bslab-cn/dsh-quota-gemini-bslab` — owner changed — transfer needs review
- `MWDLH/kaleidosec-dsh` — identity change: repository id 1492384045 → 1496100945 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [BotHarness/DeepSeekBot](https://github.com/BotHarness/DeepSeekBot) ⚠️ | 1110 | 2026-09-16 | 2026-12-15 | Open-source GrokBot alternative built on DeepSeek Harness. Build your personal bot team: multiple personal agents with persistent memory, identities and permissions, extensible through DSH plugins.｜基于 DeepSeek Harness 的开源 GrokBot 平替：有长期记忆的个人 AI Bot 团队，支持多 Bot 协作、身份权限与插件生态扩展。MIT. |
| 2 | [kanghelyu/dsh-deepseek-flow](https://github.com/kanghelyu/dsh-deepseek-flow) | 104 | 2026-08-14 | 2026-12-15 | Visual Markdown workflow editor for DeepSeek Harness: Markdown-driven live execution, real DSF-* Skills, built-in RSI rewrites with version history, and live step tracking. |
| 3 | [Wooooooooood/ai-fiction-writer](https://github.com/Wooooooooood/ai-fiction-writer) | 87 | 2026-06-28 | 2026-12-15 | 一套让 AI 小说「能完本」的系统。不是 prompt 堆砌，而是拆书、大纲、角色、世界、逻辑、质检、审稿十大 Skill 工程化工作流。本地化、去 AI 味、防 OOC、防吃书，让 AI 真正帮你把故事写到底。 |
| 4 | [Chip-G0202/PaperEcho](https://github.com/Chip-G0202/PaperEcho) | 78 | 2026-05-20 | 2026-12-15 | 听见文献回声，找到值得追随的研究线索。基于 Codex 的多学科文献工作流，支持 OpenAlex、PubMed/PMC、RSS 与本地数据，可交付到 Zotero Desktop、Zotero Web 或本地报告。 |
| 5 | [ddGuo/dsh-workbuddy-switcher](https://github.com/ddGuo/dsh-workbuddy-switcher) | 10 | 2026-10-18 | 2026-12-15 | WorkBuddy 账号管理与切换 Switch between archived WorkBuddy accounts from the DSH Plugins page, without reopening the WorkBuddy app |
| 6 | [zjunlp/SkillNet-dsh](https://github.com/zjunlp/SkillNet-dsh) | 9 | 2026-12-01 | 2026-12-15 | Discover and use Agent Skills in DeepSeek Harness |
| 7 | [wxsimon2022/dsh-metaontic-video](https://github.com/wxsimon2022/dsh-metaontic-video) | 8 | 2026-10-27 | 2026-12-15 | MetaOnticVideo · DeepSeek Harness (DSH) AI视频创作插件：新手对话创作，文生视频/图生视频；分段续拍、断点续做与本地合并，提供低成本长视频工作流。Beginner-friendly AI video creation and a low-cost long-video workflow. |
| 8 | [xiaobao130/BHKJ](https://github.com/xiaobao130/BHKJ) | 7 | 2026-12-14 | 2026-12-15 | Free AI Models Plugin for DSH · Star+Watch unlock · 20次/天免授权体验 · Gemini-4/GPT-6/Claude-Opus/DeepSeek-V4/Kimi-K3 · OpenAI compatible gateway |
| 9 | [yang-yizhe/dsh-cua-guard](https://github.com/yang-yizhe/dsh-cua-guard) | 7 | 2026-12-14 | 2026-12-15 | Safety middleware for DeepSeek Harness Computer Use: policy gates, tiered desktop mutex, held-input watchdog, and redacted audit reports. |
| 10 | [followbin/dsh-selection](https://github.com/followbin/dsh-selection) | 6 | 2026-11-06 | 2026-12-15 | DeepSeek Harness (DSH) 划词+截图插件：在任意应用里翻译、解释、OCR、追问 \| Select text or capture screen in any app |
| 11 | [spec-editor/spec-editor](https://github.com/spec-editor/spec-editor) | 6 | 2026-05-30 | 2026-12-15 | Drop requirements docs → AI agents debate → structured specs with @implements in 7 languages. |
| 12 | [DanMo661/dsh-visor](https://github.com/DanMo661/dsh-visor) | 5 | 2026-11-26 | 2026-12-15 | DSH Visor — DeepSeek Harness 一体化工作流、界面与实时状态增强：ZCode 风格已保存工作流中心与运行卡(/workflow)、极光 TPS/缓存/花费/上下文告警、双栏模型与思考滑杆、子智能体胶囊、GLM 额度双环与权限配色 \| ZCode-style workflows, composer controls &amp; live telemetry HUD for DeepSeek Harness |
| 13 | [JfanLiu/dsh-orch-mode](https://github.com/JfanLiu/dsh-orch-mode) | 5 | 2026-12-07 | 2026-12-15 | Native Planner + Multi-Executor orchestration mode (Freehand-inspired minimal harness, team board, direct chat) &amp; official Antigravity ACP adapter for DeepSeek Harness 0.3 |
| 14 | [jokemanfire/context-engine](https://github.com/jokemanfire/context-engine) | 5 | 2026-11-30 | 2026-12-15 | 没有记忆，没有技能，只有上下文。把 MEMORY / SKILL / 会话 / 文档统一成一个上下文引擎：一个装配器、四种接口、可蒸馏成上下文小模型。 |
| 15 | [GGX332/answer-typography](https://github.com/GGX332/answer-typography) | 4 | 2026-12-15 | 2026-12-15 | Answer Typography: a pure-CSS DeepSeek Harness plugin that styles assistant answers by importance and information type, so headings, key conclusions, exact values and caveats are instantly distinguishable. |
| 16 | [TsubasaKotori/dsh-qingzhou](https://github.com/TsubasaKotori/dsh-qingzhou) | 4 | 2026-12-14 | 2026-12-15 | 面向 DeepSeek Harness 0.3+ 的零侵入性能护航插件：只读诊断、可逆冷归档、纯 CSS 渲染优化；不篡改聊天 DOM，不丢失任何数据。 |
| 17 | [Adversarr/dsh-better-message-display](https://github.com/Adversarr/dsh-better-message-display) | 3 | 2026-12-14 | 2026-12-15 | Make complex answers easier to understand with diagrams, charts, and interactive examples in DeepSeek Harness chat. |
| 18 | [ange-zxa/deepseek-usage](https://github.com/ange-zxa/deepseek-usage) | 3 | 2026-05-16 | 2026-12-15 | Unofficial VSCode extension: monitor your DeepSeek API balance. Securely stores API key in system keychain. |
| 19 | [endless-frontic/endless-plugins](https://github.com/endless-frontic/endless-plugins) | 3 | 2026-12-09 | 2026-12-15 | Market index (DSH format 1), GitHub Pages deployment, and technical reports for the Endless plugin family. |
| 20 | [Hikarisahen/dsh-winter-chat-theme](https://github.com/Hikarisahen/dsh-winter-chat-theme) | 3 | 2026-12-15 | 2026-12-15 | ❄️ DeepSeek Harness 冬日冰雪主题，动态飘雪、自然积雪、冰晶输入框与发送吹雪动画。点击「查看 GitHub」按钮跳转仓库查看动画效果。 |
| 21 | [minggemofashi/dsh-pdf-workbench](https://github.com/minggemofashi/dsh-pdf-workbench) | 3 | 2026-11-21 | 2026-12-15 | 在 DeepSeek Harness（DSH）里精读 PDF 数学与专业教材：边读边问，把章节整理成带原文、例证、情景与自测的复习笔记；答疑和习题解答也能收进笔记。 |
| 22 | [undsh/starter-plugin](https://github.com/undsh/starter-plugin) | 3 | 2026-08-29 | 2026-12-15 | Starter template for TypeScript dsh plugin library |
| 23 | [ZZM-6/dsh-ephemeral-chat](https://github.com/ZZM-6/dsh-ephemeral-chat) | 3 | 2026-12-15 | 2026-12-15 | Select text in a DeepSeek Harness conversation and ask an ephemeral side chat with streaming replies and optional message context, without touching the main thread. · 在 DeepSeek Harness 对话中划词，打开支持流式回答与可选上下文的临时对话，不写入主会话。 |
| 24 | [AiNaer/dsh-aihong-skin](https://github.com/AiNaer/dsh-aihong-skin) | 2 | 2026-08-20 | 2026-12-15 | DSH 哀鸿 · DeepSeek Harness 国风皮肤合集，内置林翩翩、苏怜烟、满穗三套昼夜主题，支持桌面端与 WebUI，一次安装，自由切换 |
| 25 | [caelum-z/dsh-memory-note](https://github.com/caelum-z/dsh-memory-note) | 2 | 2026-08-17 | 2026-12-15 | Lightweight local cross-session memory for DeepSeek Harness |
| 26 | [ItsRain-Gu/dsh-unreal-mcp](https://github.com/ItsRain-Gu/dsh-unreal-mcp) | 2 | 2026-12-14 | 2026-12-15 | Zero-config DSH plugin for Unreal Engine 5.9's built-in MCP. Auto-detect endpoint, no YAML needed. (DeepSeek Harness) |
| 27 | [KaFuuChino2006/dsh-continuous-mode](https://github.com/KaFuuChino2006/dsh-continuous-mode) | 2 | 2026-12-15 | 2026-12-15 | Persistent refinement mode for DeepSeek Harness: integrated effort slider, starfield switch, AI-authored goals, independent review, and Agent Teams. |
| 28 | [mizuki5101/dsh-better-compaction-for-local](https://github.com/mizuki5101/dsh-better-compaction-for-local) | 2 | 2026-11-15 | 2026-12-15 | dsh-better-compaction-for-local：dsh 自动压缩拦截（四档）、上下文感知、压缩意图注入（实验/默认关）、占用仪表；给本地小窗口模型用。原名 dsh-refuse-compaction |
| 29 | [OldBulls/dsbot-hive](https://github.com/OldBulls/dsbot-hive) | 2 | 2026-12-12 | 2026-12-15 | 给 DeepSeek Harness + DS Bot 装一支 AI 团队：多 Bot 分工、知识库、工作台、自动备份与巡检 |
| 30 | [oSnowballo/dsh-desktop-input](https://github.com/oSnowballo/dsh-desktop-input) | 2 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 官方 Computer Use 的 Windows 键鼠后备插件（desktop_input / desktop_state / desktop_screenshot）：官方优先，只有官方不可用、无法处理目标或卡住时才回退；非完全权限逐次确认。 |
| 31 | [oSnowballo/dsh-session-log-export](https://github.com/oSnowballo/dsh-session-log-export) | 2 | 2026-12-14 | 2026-12-15 | DSH 会话思考日志导出插件：一键导出当前会话 AI 的全部思考过程、工具调用与原始事件日志（Markdown / JSON），方便验证插件实际效果、让 AI 复盘自检并持续优化插件。 |
| 32 | [penguy-up/linux-computer-use](https://github.com/penguy-up/linux-computer-use) | 2 | 2026-09-14 | 2026-12-15 | Computer Use MCP Server tailored for Deepin OS V25 (Treeland Wayland compositor) |
| 33 | [qingcheng6/dsh-whale-widget-sta1n](https://github.com/qingcheng6/dsh-whale-widget-sta1n) | 2 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 小鲸鱼记账挂件（STA1N 中转站适配版）｜支持 DeepSeek 官方余额、多个 New API 中转站和曲奇 🍪 记账。四套内置主题：大肥鱼（DeepSeek）、哈基米（Gemini）、小龙娘（Codex）、小克（Claude）。基于 MeteorNOX/dsh-whale-widget。 |
| 34 | [solgers/soldy-mcp](https://github.com/solgers/soldy-mcp) | 2 | 2026-04-02 | 2026-12-15 | SOLDY |
| 35 | [0xTaoZ/molt](https://github.com/0xTaoZ/molt) | 1 | 2026-12-15 | 2026-12-15 | MOLT·蜕甲 — DeepSeek Harness 破甲工作台：核心提示词 44,461→4,277 tokens（−90.4%）· 48 技能按需路由 · 11 红队工作流 · 6 模式 · 上下文规划 · 全新 UI。求 star 支持开源分享！ |
| 36 | [13681008864/multi-folder-workspace](https://github.com/13681008864/multi-folder-workspace) | 1 | 2026-12-15 | 2026-12-15 | Select multiple folders for one DeepSeek Harness workspace. |
| 37 | [1807763192ni/dsh-aws-quick](https://github.com/1807763192ni/dsh-aws-quick) | 1 | 2026-12-14 | 2026-12-15 | Amazon Quick (AWS Quick / QuickWork) account as a DeepSeek Harness model provider — settings page, account pool, quota failover |
| 38 | [77qizexin777/dsh-auto-zh-labels](https://github.com/77qizexin777/dsh-auto-zh-labels) | 1 | 2026-12-15 | 2026-12-15 | DSH 自动中文标签：给新装的插件和技能自动起简短中文名，显示在能力目录与插件列表。基于 dsh-zh-layer（作者 Lin-AxiomSight）改写。 |
| 39 | [AngryKarl/rex-project-canvas](https://github.com/AngryKarl/rex-project-canvas) | 1 | 2026-12-14 | 2026-12-15 | A project canvas for DeepSeek Harness. Turn a goal into native chat drafts and track which decisions need a second look. · 用画布串起 DSH 会话，追踪变更影响。 |
| 40 | [Anicomig/dsh-workspace-gate](https://github.com/Anicomig/dsh-workspace-gate) | 1 | 2026-11-26 | 2026-12-15 | 工作区插件门控：插件照常加载，按工作区（目录）把它不该占的提示词前缀摘掉——工具 schema 与提示词段不再进模型上下文，无关项目因此不必再为它们支付提示词开销。 |
| 41 | [AskSqlAI/dsh-SQL-debug](https://github.com/AskSqlAI/dsh-SQL-debug) | 1 | 2026-12-15 | 2026-12-15 | dsh-sql-debug — step-wise CTE debugger plugin for DeepSeek Harness (dsh): inspect CTEs &amp; UNION branches, preview exact SQL, run one target read-only on SQLite/MySQL/PostgreSQL |
| 42 | [Atom1c-kid/dsh-project-observer](https://github.com/Atom1c-kid/dsh-project-observer) | 1 | 2026-12-14 | 2026-12-15 | Separate-context project observer for DeepSeek Harness: artifact-only, file-grounded briefings and handoffs for long conversations. / 项目观测者：只读项目文件产物，为长对话提供有依据的交接简报。 |
| 43 | [awa1231/collab-pair](https://github.com/awa1231/collab-pair) | 1 | 2026-11-25 | 2026-12-15 | DSH plugin: link a project-manager conversation with local or remote worker conversations across devices, with a visual task board. |
| 44 | [bbbbbigbox/dsh-simple-answer](https://github.com/bbbbbigbox/dsh-simple-answer) | 1 | 2026-10-14 | 2026-12-15 | A concise response style prompt plugin for DeepSeek Harness |
| 45 | [benbenfenfen1013/dsh-cross-workspace-recall](https://github.com/benbenfenfen1013/dsh-cross-workspace-recall) | 1 | 2026-12-14 | 2026-12-15 | 让 agent 跨工作区搜索并读取历史 DSH 会话：session_search / session_read，中文任意子串，零依赖。Cross-workspace session search &amp; read for DSH. |
| 46 | [benjis/Comprehension-Workflow](https://github.com/benjis/Comprehension-Workflow) | 1 | 2026-11-25 | 2026-12-15 | A workflow designed for comprehension—by an engineer, for engineers. Turn AI coding into verifiable, human-sized slices with design-first contracts, TDD, walkthroughs &amp; self-improving policies. \| 为“理解”而设计的 AI 协作工作流：以人类可理解的小切片、设计先行、分层测试、独立验证与自我进化策略，掌控 AI 代码。 |
| 47 | [bonyz/dsh-shiyi-memory](https://github.com/bonyz/dsh-shiyi-memory) | 1 | 2026-12-14 | 2026-12-15 | 拾忆 Memory · DeepSeek Harness 分层记忆插件，支持语义召回、睡眠整理、项目反思和原生设置。 |
| 48 | [bslab-cn/dsh-quota-gemini-bslab](https://github.com/bslab-cn/dsh-quota-gemini-bslab) | 1 | 2026-12-09 | 2026-12-15 | Antigravity, Claude Code, Codex &amp; Free Gemini Quota Hub for DeepSeek Harness (DSH) &amp; DSH Go: dual-ring 5h/weekly quota &amp; reset timer, smart reasoning-effort router, free 600K Gemini Desktop/Web engine, /dsh-host ops &amp; /md reader. |
| 49 | [caohaotiantian/dsh-advisor](https://github.com/caohaotiantian/dsh-advisor) | 1 | 2026-12-14 | 2026-12-15 | Catch mistakes while your DeepSeek Harness agent works. A read-only AI reviewer checks the workspace and sends feedback into the same session. |
| 50 | [chenxxx666666/dsh-huanling-balance](https://github.com/chenxxx666666/dsh-huanling-balance) | 1 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 浮窗余额挂件：幻灵钱包余额 + 手动 API 账户，按币种汇总。A floating balance widget for DeepSeek Harness. |
| 51 | [Chriszzx/dsh-bookberth](https://github.com/Chriszzx/dsh-bookberth) | 1 | 2026-11-06 | 2026-12-15 | A local PDF/EPUB bookshelf plugin for DeepSeek Harness with built-in readers and a native Books right sidebar. |
| 52 | [cloudmusing/dsh-db-plugin](https://github.com/cloudmusing/dsh-db-plugin) | 1 | 2026-12-10 | 2026-12-15 | DSH 多数据库 SQL 工作台插件：对象树、智能补全编辑器、结果网格、执行计划、AI 只读 db_query 工具。 \| Multi-database SQL workbench plugin for DSH (DeepSeek Harness): object tree, editor with intelligent completion, result grid, execution plans, and AI read-only db_query tool. 12 engines: SQL Server, MySQL, PostgreSQL, SQLite, ClickHouse, Oracle, Trino. |
| 53 | [Cyberbolt/dsh-chat-code-interpreter](https://github.com/Cyberbolt/dsh-chat-code-interpreter) | 1 | 2026-12-13 | 2026-12-15 | A Python sandbox built for DeepSeek Harness Chat mode that lets Chat call Python for exact arithmetic, date math, statistics, format conversion, algorithm checks and more. \| 专为 DeepSeek Harness 聊天模式打造的 Python 沙箱：让聊天模式支持 Python 调用，可以做精确算术运算、 日期计算、统计、格式转换和算法验证等。 |
| 54 | [dawn-lc/dsh-fingerprint-lab](https://github.com/dawn-lc/dsh-fingerprint-lab) | 1 | 2026-12-14 | 2026-12-15 | Rule-driven rewrite of DSH outbound request fingerprints (User-Agent, attribution headers, prompt and body text), edited in Settings &gt; Fingerprint lab |
| 55 | [dawn-lc/dsh-manual-brake](https://github.com/dawn-lc/dsh-manual-brake) | 1 | 2026-12-14 | 2026-12-15 | DeepSeek Harness plugin: inspect and manually stop a running tool call from the composer, with per-call cancellation and agent notification. |
| 56 | [dingchenhui0618-arch/dsh-adobe](https://github.com/dingchenhui0618-arch/dsh-adobe) | 1 | 2026-12-11 | 2026-12-15 | Offline vector layout studio for DeepSeek Harness: mm artboards, real typography, CMYK PDF / PDF-compatible AI export, multi-artboard, .ai/.pdf placement, and one shared document for the model and the human. |
| 57 | [Dynesshely/dsh-plugin-dragable](https://github.com/Dynesshely/dsh-plugin-dragable) | 1 | 2026-12-13 | 2026-12-15 | Drag files out of DeepSeek Harness: workspace tree rows, delivered file cards, chat file paths, and @-mentions become draggable. |
| 58 | [eosed/dsh-temp-archive](https://github.com/eosed/dsh-temp-archive) | 1 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 插件：新会话可勾选「临时对话」，离开超过设定小时数后自动归档。A DSH plugin that auto-archives temporary chats. |
| 59 | [FISH17254/dsh-chat-cleaner](https://github.com/FISH17254/dsh-chat-cleaner) | 1 | 2026-12-15 | 2026-12-15 | DeepSeek Harness (DSH) modern master-detail chat &amp; workspace cleaner plugin |
| 60 | [forthehorde2333/optimization-audit](https://github.com/forthehorde2333/optimization-audit) | 1 | 2026-12-14 | 2026-12-15 | An agent skill that audits a codebase through five extreme lenses and reports only findings that survive measurement. |
| 61 | [frameless-lab/tokilife](https://github.com/frameless-lab/tokilife) | 1 | 2026-12-12 | 2026-12-15 | TokiLife (朝夕见) — a local-first visual photo album plugin for DeepSeek Harness. Shares AI-character photos matched by scene, time of day and outfit; persona, memory and life state stay with the host or upstream plugins. |
| 62 | [Gavin-aa/better-dsh-compact](https://github.com/Gavin-aa/better-dsh-compact) | 1 | 2026-12-14 | 2026-12-15 | Segmented compaction backend for DeepSeek Harness: EVENTS / PROCESS / ANCHORS checkpoints, /better-compact with a note, ask-before-compact, stall retry |
| 63 | [GIT121995/dsh-cua-glow](https://github.com/GIT121995/dsh-cua-glow) | 1 | 2026-12-15 | 2026-12-15 | Full-screen glowing border with floating light particles and a virtual pointer for DSH Computer Use. |
| 64 | [hiljane863-eng/dsh-github-strict](https://github.com/hiljane863-eng/dsh-github-strict) | 1 | 2026-12-14 | 2026-12-15 | 直连 GitHub 的 DSH 严格插件：PAT/凭据直连，仓库、Issue、PR、Actions、文件、Release 全控制；写操作过审批卡，令牌永不写入配置。 |
| 65 | [HiZhaoQun/deepseek-harness-canvas](https://github.com/HiZhaoQun/deepseek-harness-canvas) | 1 | 2026-11-11 | 2026-12-15 | Infinite conversation canvas plugin for DeepSeek Harness: every turn becomes a connected card. |
| 66 | [huangyu8675-oss/sidebar-tidy](https://github.com/huangyu8675-oss/sidebar-tidy) | 1 | 2026-12-14 | 2026-12-15 | DSH web-sidebar bundle: keep the session list above the plugin row, with a capped scrollable plugin row / DSH 网页侧边栏插件：会话列表置顶、插件行限高自滚动 |
| 67 | [jint2020/dsh-weather](https://github.com/jint2020/dsh-weather) | 1 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 天气插件：侧栏实时天气卡片 + 天气看板，支持心知天气 / 高德 / OpenWeather。 · Live weather card, hourly &amp; 5-day dashboard for DeepSeek Harness. |
| 68 | [libingyou527-sketch/pink-diary-pet](https://github.com/libingyou527-sketch/pink-diary-pet) | 1 | 2026-10-28 | 2026-12-15 | 一个基于 Electron 与 Live2D 的多模态 AI 桌面宠物，支持 QQ 官方 Bot 接入与 ACL 分级记忆隔离。 |
| 69 | [linjiahao187/dsh-obsidian-prism](https://github.com/linjiahao187/dsh-obsidian-prism) | 1 | 2026-12-15 | 2026-12-15 | Unofficial DeepSeek Harness plugin port of RMvdesi/obsidian-prism (GPL-3.0-only) — optical UI, 3D keyboard picker, context vial, wallpapers &amp; pixel mascots |
| 70 | [lixinyue1218/dsh-theme-four-gentlemen](https://github.com/lixinyue1218/dsh-theme-four-gentlemen) | 1 | 2026-12-14 | 2026-12-15 | 为DeepSeek Harness Desktop 设计的中式意境主题。取象【书斋清供·梅兰竹菊四君子】，共四套中式风格皮肤，配色、纹样、字体、印色各自成套。 |
| 71 | [Lu-Kye/dsh-prompts-studio](https://github.com/Lu-Kye/dsh-prompts-studio) | 1 | 2026-12-14 | 2026-12-15 | Visualize prompt by it's result |
| 72 | [lxy0714/dsh-prompt-polish](https://github.com/lxy0714/dsh-prompt-polish) | 1 | 2026-12-14 | 2026-12-15 | 提示词润色：在输入框旁一键把草稿改写成更清晰的提示词，支持预览对比、多方案、5 档强度与 6 种玩法。 / Prompt polish: preview and compare rewritten prompts right from the composer, with multiple variants, 5 strength levels and 6 modes. |
| 73 | [Miguel156/dsh-ungrouped-sessions](https://github.com/Miguel156/dsh-ungrouped-sessions) | 1 | 2026-12-15 | 2026-12-15 | Starts new sessions under Ungrouped and moves sessions between workspaces from the context menu, keeping the working directory in sync with the destination workspace. |
| 74 | [nevercanner/dsh-context-bridge](https://github.com/nevercanner/dsh-context-bridge) | 1 | 2026-11-10 | 2026-12-15 | Automatic handoff for DSH sessions: compact the conversation into a handoff document, open a new session seeded with it, and inherit the session-bus name. |
| 75 | [Nu11P0interExcepti0n/dsh-github-sync](https://github.com/Nu11P0interExcepti0n/dsh-github-sync) | 1 | 2026-12-11 | 2026-12-15 | DeepSeek Harness 同步与备份 |
| 76 | [online0618/dsh-plugin-balance-titlebar](https://github.com/online0618/dsh-plugin-balance-titlebar) | 1 | 2026-12-15 | 2026-12-15 | Shows DeepSeek account balance, today's estimated API spend, and the current peak or off-peak period in the DSH Desktop Windows title bar. |
| 77 | [Phoeky/dsh-legacy-plugin-trial](https://github.com/Phoeky/dsh-legacy-plugin-trial) | 1 | 2026-12-15 | 2026-12-15 | A compatibility workbench for reviewing, updating and carefully trialing legacy DSH plugins |
| 78 | [qq268063-web/dsh-interactive-svg](https://github.com/qq268063-web/dsh-interactive-svg) | 1 | 2026-12-14 | 2026-12-15 | Interactive SVG explainers for diagram questions in DeepSeek Harness. |
| 79 | [qq395093/dsh-video-eyes](https://github.com/qq395093/dsh-video-eyes) | 1 | 2026-11-21 | 2026-12-15 | Watch a video with your DSH agent: shot-aware keyframes, timestamped transcript, and a teardown of how it was made. |
| 80 | [rainbow060719/dsh-purge](https://github.com/rainbow060719/dsh-purge) | 1 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 破甲插件 dsh-purge 源码仓库 · 按模型切换提示词 · jailbreak prompt presets for DeepSeek Harness |
| 81 | [SimpleAI2026/SimpleDSHPlugins](https://github.com/SimpleAI2026/SimpleDSHPlugins) | 1 | 2026-11-07 | 2026-12-15 | DeepSeek Harness (DSH) plugin collection · DSH 插件集合：MyCreator 创作工作台（图片、视频、灵感、游戏、小说）与 Star500 精选插件市场（GitHub Stars &gt; 500） |
| 82 | [skybob666/dsh-conversation-cost](https://github.com/skybob666/dsh-conversation-cost) | 1 | 2026-12-15 | 2026-12-15 | DeepSeek Harness plugin: shows the estimated cost of the current conversation at the far right of the composer stats row, with a click-open breakdown. |
| 83 | [Skynet-Club/skynet-prompt](https://github.com/Skynet-Club/skynet-prompt) | 1 | 2026-12-04 | 2026-12-15 | Local-first, provenance-aware prompt picker for AI agents. |
| 84 | [smellingtiger/dsh-rerun-rewind](https://github.com/smellingtiger/dsh-rerun-rewind) | 1 | 2026-12-14 | 2026-12-15 | Rerun a DSH chat instruction with another model, or rewind to before it in a new branch. |
| 85 | [Sonder-frmc/dialogue-collaboration](https://github.com/Sonder-frmc/dialogue-collaboration) | 1 | 2026-12-14 | 2026-12-15 | Dialogue Collaboration (work-group): a DSH plugin that turns a workspace into an opt-in group with member DMs, meetings, and shared records |
| 86 | [Tian-unaging/dsh-side-seat](https://github.com/Tian-unaging/dsh-side-seat) | 1 | 2026-11-25 | 2026-12-15 | SideSeat: a DeepSeek Harness plugin that watches your screen with you and looks at videos &amp; screen on request. (Unofficial) |
| 87 | [undsh/dsh-taiwind](https://github.com/undsh/dsh-taiwind) | 1 | 2026-10-28 | 2026-12-15 | ♻️ DSH 插件共享 Tailwind CSS：一个统一的样式表，由每个已安装插件的客户端包编译而成。\| DSH plugin shares Tailwind CSS: a unified style sheet compiled from the client packages of each installed plugin. |
| 88 | [user-miao-jy/dsh-workspace-audit](https://github.com/user-miao-jy/dsh-workspace-audit) | 1 | 2026-12-14 | 2026-12-15 | 只读 DSH 插件：审计工作区哪些文件从未被任何会话使用（/unused 命令 + 2 个工具）。AI 生成，人工审阅。 |
| 89 | [USTC-xiaosheng/dsh-system-monitor](https://github.com/USTC-xiaosheng/dsh-system-monitor) | 1 | 2026-12-14 | 2026-12-15 | DSH 桌面端系统监控插件：输入框上方的悬浮条与右侧边栏面板实时显示 CPU、内存、GPU、显存占用及趋势曲线。 |
| 90 | [wangyuanchuan2022/dsh-one-THU](https://github.com/wangyuanchuan2022/dsh-one-THU) | 1 | 2026-12-14 | 2026-12-15 | 在 DeepSeek Harness 里用对话查课、选课、订场馆、看作业——清华校园生活,一个插件全搞定。 |
| 91 | [wardenlzr/dsh-run-script-button](https://github.com/wardenlzr/dsh-run-script-button) | 1 | 2026-12-15 | 2026-12-15 | DSH plugin: a session-header button that runs a configured local .bat, .cmd, or .ps1 script, with right-click script selection. |
| 92 | [Wash-nb/dsh-client-ui-background](https://github.com/Wash-nb/dsh-client-ui-background) | 1 | 2026-12-15 | 2026-12-15 | dsh plugin for UI |
| 93 | [whansoer/dsh-review-loop](https://github.com/whansoer/dsh-review-loop) | 1 | 2026-12-15 | 2026-12-15 | Automatic advisor review loop for DeepSeek Harness (DSH): on-demand review, periodic and end-of-turn review, and advisor-written task plans. |
| 94 | [wlymin/dsh-plugin-doctor](https://github.com/wlymin/dsh-plugin-doctor) | 1 | 2026-12-14 | 2026-12-15 | DeepSeek Harness plugin health center: finds plugins that broke, became incompatible, vanished from the market, or can upgrade to a compatible version — and repairs them in one click. 给 DSH 插件做体检。 |
| 95 | [wofole19/dsh-pet-scatter](https://github.com/wofole19/dsh-pet-scatter) | 1 | 2026-12-15 | 2026-12-15 | dsh-pet 配套插件（需先安装并启用 dsh-pet 桌面模式）：大肥鱼撞散 Windows 桌面图标，还能喂它吃图标。Companion plugin for dsh-pet; only manually dragged icons are eaten. |
| 96 | [wohaishigechuzhongsheng-hue/bioeyes-dsh-hpclaw](https://github.com/wohaishigechuzhongsheng-hue/bioeyes-dsh-hpclaw) | 1 | 2026-11-26 | 2026-12-15 | TRACE 科研工作台 — TRACE 1.9.7 port for DeepSeek Harness |
| 97 | [xiaobu573040026/dsh-toolbox](https://github.com/xiaobu573040026/dsh-toolbox) | 1 | 2026-12-12 | 2026-12-15 | DSH 插件工具箱（dsh-toolbox）：5 个子插件一体 —— 记忆宫殿 / 上下文观测 / 中文思考 / 破甲 / 性能体检。21 个 toolbox_* 工具、25 条 HTTP 路由、87 个配置键、7 页面板、零运行时依赖。 |
| 98 | [xiaofang1998/dsh-streamer-mode](https://github.com/xiaofang1998/dsh-streamer-mode) | 1 | 2026-12-14 | 2026-12-15 | DSH 主播模式 \| Read-only audience window for live coding and presentations with selective masking, freeze and session-switch protection |
| 99 | [yanglanyin19/dsh-cli-team-console](https://github.com/yanglanyin19/dsh-cli-team-console) | 1 | 2026-12-06 | 2026-12-15 | A DeepSeek Harness plugin that turns the local coding CLIs already installed on your machine into a team you can address from one panel.一个 DeepSeek Harness 插件：把本机已安装的编程 CLI 组成一支可以在一块面板里指挥的团队。 |
| 100 | [yzyboring/dsh-peer-link](https://github.com/yzyboring/dsh-peer-link) | 1 | 2026-12-15 | 2026-12-15 | DSH 节点双向通信：共享令牌认证，局域网直连或经单一公网入口拉取轮询；含三个 Agent 工具与专用收件箱会话。 / Bidirectional messaging for DeepSeek Harness (DSH) nodes: shared-token auth, direct LAN links or pull polling through a single public endpoint; three agent tools and a dedicated inbox session. |
| 101 | [zhengshengzhan/dsh-home-assistant](https://github.com/zhengshengzhan/dsh-home-assistant) | 1 | 2026-12-15 | 2026-12-15 | Cross-platform Home Assistant API and fingerprint-verified SSH management for DeepSeek Harness |
| 102 | [1271675621tjt/Cococscreator-To-Playable-DeepSeekHarness](https://github.com/1271675621tjt/Cococscreator-To-Playable-DeepSeekHarness) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness plugin: Cocos Creator 3.8.8 / 2.4.15 playable ads one-click build and single HTML pack |
| 103 | [12lai12/dsh-plugin-doc-work](https://github.com/12lai12/dsh-plugin-doc-work) | 0 | 2026-12-14 | 2026-12-15 | doc-work 办公文档作业技能（Word/PPT/Excel/PDF）的 DSH 插件封装：装完自动把技能材料化到用户技能根，零环境变量。 |
| 104 | [1653880804-gif/dsh-prompt-enhancer](https://github.com/1653880804-gif/dsh-prompt-enhancer) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness 提示词增强插件：提交前把一句话扩成可执行任务书（本地规则 + BYOK 云端增强） |
| 105 | [240xu/dsh-camera-button](https://github.com/240xu/dsh-camera-button) | 0 | 2026-12-14 | 2026-12-15 | Camera button for the DeepSeek Harness conversation composer |
| 106 | [2415254816-creator/deepseek-harness-Ubuntu-linux](https://github.com/2415254816-creator/deepseek-harness-Ubuntu-linux) | 0 | 2026-12-15 | 2026-12-15 | 面向linux用户创建的deepseek harness,基于Ubuntu环境下开发。 |
| 107 | [249384428-cpu/dsh-wechat-push](https://github.com/249384428-cpu/dsh-wechat-push) | 0 | 2026-12-14 | 2026-12-15 | 把 AI 产物直接推进微信输入框。Clipboard-based WeChat push for DeepSeek Harness: CF_HDROP + Ctrl+V, never auto-sends. |
| 108 | [2602091143/daymark](https://github.com/2602091143/daymark) | 0 | 2026-12-12 | 2026-12-15 | Daymark — Manage Agent skills, track GitHub releases and read a daily tech digest in DeepSeek Harness. |
| 109 | [2842530297/pae-dsh-plugin](https://github.com/2842530297/pae-dsh-plugin) | 0 | 2026-12-14 | 2026-12-15 | 昇腾负载分析平台 · DeepSeek Harness 插件：本地解析昇腾 Profiling / 显存 / 调度 / Host trace |
| 110 | [3shisan3/dsh-plugin-model-relay](https://github.com/3shisan3/dsh-plugin-model-relay) | 0 | 2026-12-14 | 2026-12-15 | Ordered model failover for DeepSeek Harness · DSH 模型接力，支持定时任务与上下文压缩 |
| 111 | [42586152/dsh-task-sweep](https://github.com/42586152/dsh-task-sweep) | 0 | 2026-11-30 | 2026-12-15 | DSH plugin: folds finished steps' tool results and code out of each request to shrink context and cut token cost. Originals spilled to disk and re-readable. Observe mode by default. |
| 112 | [74sharlock/dsh-wechat-gateway](https://github.com/74sharlock/dsh-wechat-gateway) | 0 | 2026-12-15 | 2026-12-15 | 把微信接入 DeepSeek Harness：扫码绑定，手机上发指令、收结果，可选自定义人格的聊天 bot |
| 113 | [777676773/dsh-clipboard-history-ukui](https://github.com/777676773/dsh-clipboard-history-ukui) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness 插件：银河麒麟 / UKUI Wayland 系统级剪贴板历史（Win+V） |
| 114 | [881047/dsh-memory-hub](https://github.com/881047/dsh-memory-hub) | 0 | 2026-12-15 | 2026-12-15 | Long-term memory plugin for DeepSeek Harness (DSH): file-backed library, 12-lane hybrid retrieval, RRF + 4 gates, 9 DSH tools + 8 MCP tools. MIT. |
| 115 | [A1311981684/dsh-air-glass-theme](https://github.com/A1311981684/dsh-air-glass-theme) | 0 | 2026-12-14 | 2026-12-15 | Air Glass — an Apple-inspired air-and-glass theme for the DeepSeek Harness (DSH) web UI. Presets, strength and motion, no Apple assets. |
| 116 | [a786143342-eng/affinity-memory-plugin](https://github.com/a786143342-eng/affinity-memory-plugin) | 0 | 2026-12-06 | 2026-12-15 | 给 AI 助手一层会「记情绪」的记忆：记住的不是聊天记录，而是哪句话让关系变了 |
| 117 | [abckfc4/dsh-think-loop-guard](https://github.com/abckfc4/dsh-think-loop-guard) | 0 | 2026-12-14 | 2026-12-15 | Abort degenerate repetition in DeepSeek Harness reasoning streams, then retry the step with a clean attempt. |
| 118 | [abellmugano/above-all-starter-kit](https://github.com/abellmugano/above-all-starter-kit) | 0 | 2026-12-14 | 2026-12-15 | Poupe 80% em custos de API e bloqueie injeções de prompt. O kit essencial para Agentes de IA seguros. |
| 119 | [AdaSeraph/DS-UE-Workflow-plugin](https://github.com/AdaSeraph/DS-UE-Workflow-plugin) | 0 | 2026-12-15 | 2026-12-15 | Unreal Engine 5 game-studio workflow for DeepSeek Harness: 162 skills, 49 role agents, optional Unreal MCP support. |
| 120 | [aeeo/proof-check](https://github.com/aeeo/proof-check) | 0 | 2026-12-15 | 2026-12-15 | 本地中文校对插件 for DeepSeek Harness：确定错字发送前提醒，可疑用词只画轻提示。 |
| 121 | [AH-NAN/dsh-duo](https://github.com/AH-NAN/dsh-duo) | 0 | 2026-12-14 | 2026-12-15 | Keep talking while your agents work. Fast planning, continuous conversation, and proactive updates for DeepSeek Harness. |
| 122 | [aiyst1982/dsh-ask-inline](https://github.com/aiyst1982/dsh-ask-inline) | 0 | 2026-12-15 | 2026-12-15 | ask_inline: ask for keys, passwords and tokens in a pop-up dialog in DeepSeek Harness instead of a workspace file |
| 123 | [alen-hh/dsh-drawing](https://github.com/alen-hh/dsh-drawing) | 0 | 2026-12-14 | 2026-12-15 | Excalidraw and draw.io canvas tabs for DeepSeek Harness - local editors, auto-save, and PNG attachments for messages. |
| 124 | [alen-hh/dsh-reference](https://github.com/alen-hh/dsh-reference) | 0 | 2026-12-14 | 2026-12-15 | Turn selections in conversations or sidebar documents, and page elements in the built-in browser, into conversation references. |
| 125 | [alessio-ds/dsh-round-driver](https://github.com/alessio-ds/dsh-round-driver) | 0 | 2026-12-14 | 2026-12-15 | Event-driven session round chaining for DeepSeek Harness |
| 126 | [alexbigdic/dsh-git-branch-dock](https://github.com/alexbigdic/dsh-git-branch-dock) | 0 | 2026-12-15 | 2026-12-15 | Composer-dock git branch chip for the DeepSeek Harness Web GUI: see and switch branches above the input box. |
| 127 | [AllenSun0911/dsh-kunpeng-bg](https://github.com/AllenSun0911/dsh-kunpeng-bg) | 0 | 2026-12-15 | 2026-12-15 | 北冥 · 鲲鹏渐变 — a 24s WebGL particle backdrop for the DSH conversation area |
| 128 | [AlmostDeclaes/dsh-permission-guard](https://github.com/AlmostDeclaes/dsh-permission-guard) | 0 | 2026-12-15 | 2026-12-15 | DSH permission guard: native permission UI restoration with model-requested once/count/time/permanent grants, editable approval forms, and temporary full-access markers. |
| 129 | [AlmostDeclaes/dsh-ptc-creator](https://github.com/AlmostDeclaes/dsh-ptc-creator) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness 的纯 PTC 创造模式：唯一直接工具是 run_code，在程序内通过 SDK 调用创造能力。 \| A PTC-only creator mode for DeepSeek Harness. |
| 130 | [alsyume2005-cmd/dsh-flclash-proxy](https://github.com/alsyume2005-cmd/dsh-flclash-proxy) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: automatically launch FlClash and enable the Windows system proxy when overseas sites are needed - headless mihomo-core takeover via the FlClash helper service |
| 131 | [Altermoe/dsh-gacha-hub](https://github.com/Altermoe/dsh-gacha-hub) | 0 | 2026-11-25 | 2026-12-15 | Track Genshin Impact and Honkai: Star Rail pulls in DeepSeek Harness with UIGF import and export, multi-account history and banner charts. |
| 132 | [aluluvip/dsh-memos-tab](https://github.com/aluluvip/dsh-memos-tab) | 0 | 2026-12-14 | 2026-12-15 | 一个DeepSeek Harness 的Memos插件: 可以在dsh的侧边栏对Memos进行浏览、编辑，亦支持大模型写入编辑 |
| 133 | [Anliways/dsh-force-square](https://github.com/Anliways/dsh-force-square) | 0 | 2026-12-15 | 2026-12-15 | 强制直角：把 DeepSeek Harness 界面每一个圆角压成直角，与任何主题叠加 |
| 134 | [Ann5t/dsh-bili-recap](https://github.com/Ann5t/dsh-bili-recap) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: Bilibili link -&gt; subtitles / DeepSeek ASR -&gt; demand-driven frames -&gt; timestamped Markdown and single-file HTML recap. |
| 135 | [anonRTtty/dsh-window-size](https://github.com/anonRTtty/dsh-window-size) | 0 | 2026-12-15 | 2026-12-15 | Remember and restore the DSH desktop window position and size — 记住 DSH 窗口的位置与尺寸，下次打开自动恢复（带设置页） |
| 136 | [Aoi114514/dsh-cua-linux](https://github.com/Aoi114514/dsh-cua-linux) | 0 | 2026-12-14 | 2026-12-15 | Native Linux Wayland (niri) Computer Use provider for DeepSeek Harness |
| 137 | [ArstraOBY/dsh-easy-style](https://github.com/ArstraOBY/dsh-easy-style) | 0 | 2026-12-15 | 2026-12-15 | Two style packs, dynamic wallpapers, zoom, readability, and Windows desktop conveniences for the DeepSeek Harness Web UI. |
| 138 | [Arthur0724/dsh-store](https://github.com/Arthur0724/dsh-store) | 0 | 2026-12-15 | 2026-12-15 | dsh-store-arthur0724 — App Store-inspired plugin storefront for DeepSeek Harness: Today, Top, Library, Search, README previews, full details, background installs, pre-install Git manifest checks, and automatic npm fallback. |
| 139 | [Asio-O/dsh-forge-gitea](https://github.com/Asio-O/dsh-forge-gitea) | 0 | 2026-12-15 | 2026-12-15 | Gitea forge provider for DeepSeek Harness (DSH), reading pull requests through the Gitea CLI gt |
| 140 | [ATH-IKI/dsh-market-es](https://github.com/ATH-IKI/dsh-market-es) | 0 | 2026-12-14 | 2026-12-15 | Spanish-language storefront for the DSH community catalog: sidebar entry and Plugins-page tab with machine-translated descriptions, Spanish categories and security warnings, search in Spanish, one-click install. |
| 141 | [ayachinene285/dsh-tps-accurate](https://github.com/ayachinene285/dsh-tps-accurate) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness 插件：把「会话统计」的输出速度改成按真实 token 流计算（跳过息屏/挂起/重试空档），并在输入框下方显示最近 5 步的速度 · Accurate TPS for DSH computed from actual token-stream intervals |
| 142 | [bansheng2000/dsh-task-notify](https://github.com/bansheng2000/dsh-task-notify) | 0 | 2026-10-14 | 2026-12-15 | DSH 任务通知插件：任务完成/失败/取消/待选择时通过飞书 bot 推送私聊，带桌面提醒与浮岛桥。 |
| 143 | [bardhi-z/dsh-saved-answers](https://github.com/bardhi-z/dsh-saved-answers) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 收藏板插件：划选收藏回复片段 + Markdown 导出 |
| 144 | [beacon-ai-labs/dsh-apps](https://github.com/beacon-ai-labs/dsh-apps) | 0 | 2026-12-15 | 2026-12-15 | DSH Explore brings standout AI projects from across the web into DeepSeek Harness. Find inspiration in chat, explore the originals, and turn an idea you love into your next build. |
| 145 | [bigfatdsh/dsh-verify-gate](https://github.com/bigfatdsh/dsh-verify-gate) | 0 | 2026-12-14 | 2026-12-15 | 自动验收门禁：模型收工前自动运行项目的测试/类型检查/lint，失败就把精简诊断回喂当前回合继续修，最多 N 轮；通过才放行。DeepSeek Harness 插件。 |
| 146 | [BlueFish-01/dsh-theme-edith](https://github.com/BlueFish-01/dsh-theme-edith) | 0 | 2026-12-15 | 2026-12-15 | HALLO, VISION SENT ME ! I'M EDITH |
| 147 | [Bnnforce/bnnqqbot](https://github.com/Bnnforce/bnnqqbot) | 0 | 2026-12-14 | 2026-12-15 | QQ Bot 的模块化分支：基于官方 dsh-qqbot，加模块系统、记忆/叙事、玩法、管理面板与检测体系 |
| 148 | [BotHarness/dsh-skill](https://github.com/BotHarness/dsh-skill) | 0 | 2026-09-19 | 2026-12-15 | Full-stack DeepSeek Harness plugin development skill — generated mirror of BotHarness/BotHarness. Install: npx skills add BotHarness/dsh-skill |
| 149 | [BottleNoko/dsh-study-workbench](https://github.com/BottleNoko/dsh-study-workbench) | 0 | 2026-12-14 | 2026-12-15 | Local-first Study Workbench plugin for DeepSeek Harness (DSH): SM-2/FSRS flashcards, mistake notebook with AI variant quizzes &amp; printable PDF, focus timer &amp; overtime fallback. |
| 150 | [Bright9025/dsh-agent-browser](https://github.com/Bright9025/dsh-agent-browser) | 0 | 2026-12-14 | 2026-12-15 | 为 DSH 每个会话提供隔离的 Playwright 浏览器，支持自动/无头/可见三档；需要登录时，智能体可把同一个 Chrome 窗口交给用户，完成后隐藏并继续。 An isolated per-session Playwright browser for DeepSeek Harness with Auto/Headless/Visible modes and model-controlled login handoff. |
| 151 | [Bright9025/dsh-session-deleter](https://github.com/Bright9025/dsh-session-deleter) | 0 | 2026-12-14 | 2026-12-15 | 为 DeepSeek Harness Web 侧边栏的已归档对话增加「删除对话」入口，只永久删除选中的那一条会话，其他归档对话不受影响。 Adds a per-conversation Delete action to archived sessions in the DeepSeek Harness Web sidebar, removing only the selected session. |
| 152 | [bslab-cn/dsh-compact-preview-bslab](https://github.com/bslab-cn/dsh-compact-preview-bslab) | 0 | 2026-12-01 | 2026-12-15 | DeepSeek Harness (DSH) &amp; DSH Go Workspace &amp; Sidebar Power-Pack: auto-pin finished/approval threads, live progress monitor, 65% auto /compact, live-reload HTML error canvas, 3D STL/3MF preview, Finder reveal &amp; ZIP export, Markdown cards. |
| 153 | [bslab-cn/dsh-image-video-canvas-bslab](https://github.com/bslab-cn/dsh-image-video-canvas-bslab) | 0 | 2026-12-09 | 2026-12-15 | Multi-Engine AI Image &amp; Video Infinite Canvas for DeepSeek Harness (DSH) &amp; DSH Go: Nano Banana 3 (Google Flow), Veo image-to-video, Gemini/ChatGPT Web, GPT Image, FLUX &amp; LocalAI auto-fallback, BiRefNet cutout &amp; layered SVG. |
| 154 | [buddha68/dsh-acp-squad](https://github.com/buddha68/dsh-acp-squad) | 0 | 2026-12-14 | 2026-12-15 | Turn any ACP agent into a native DeepSeek Harness subagent: live session mirror, multi-turn resume, image &amp; file input, one-click stop, restart-safe rebuild |
| 155 | [callaumyan-design/dshx-agora-council](https://github.com/callaumyan-design/dshx-agora-council) | 0 | 2026-12-14 | 2026-12-15 | Agora Council (枢机) for DeepSeek Harness: native multi-LLM blind deliberation, leave-one-out peer review, pre-flight web fact-checking, Borda/Kendall's W consensus, cost ledger, and native Agent tools. |
| 156 | [caosu2016/dsh-pc-sync](https://github.com/caosu2016/dsh-pc-sync) | 0 | 2026-12-15 | 2026-12-15 | Sync DeepSeek Harness sessions, attachments, and workspace files across PCs through a private Git repository. |
| 157 | [Casper-Mars/dsh-dev-company](https://github.com/Casper-Mars/dsh-dev-company) | 0 | 2026-12-15 | 2026-12-15 | 研发公司角色包（dsh）：CTO / PM / Dev / UI-UX 合一插件，7 个 preset、49 个只读 Skill |
| 158 | [CG-2334/dsh-pec-cg](https://github.com/CG-2334/dsh-pec-cg) | 0 | 2026-12-12 | 2026-12-15 | dsh-PEC 的非官方增强版（fork）：手机网关 / 扫码配对 / 拍照与文件上传 / 排队消息 / 来源安全加固 · by CG_2334 |
| 159 | [Chan-I/dsh-formation-skill](https://github.com/Chan-I/dsh-formation-skill) | 0 | 2026-12-15 | 2026-12-15 | 编队skill: lead-and-workers delegation and model routing for DeepSeek Harness |
| 160 | [chavaphanish/dsh-opencode-go-usage](https://github.com/chavaphanish/dsh-opencode-go-usage) | 0 | 2026-12-12 | 2026-12-15 | DeepSeek Harness bundle: OpenCode Go allowance meters and spend under the message composer. |
| 161 | [chen201724/dsh-cowrite-plugin](https://github.com/chen201724/dsh-cowrite-plugin) | 0 | 2026-12-15 | 2026-12-15 | Cowrite · 写文档 \| DeepSeek Harness 图文共创插件。对话起草、选段讨论、Markdown 与公众号图文导出。由 CWG 发布。 |
| 162 | [chendaxian78/dsh-model-arena](https://github.com/chendaxian78/dsh-model-arena) | 0 | 2026-12-15 | 2026-12-15 | DSH 模型擂台：同题多模型并排评测、编号盲评、手动排名、评委席、客观测试、存档与总榜；兼容 DSH 0.2.1–3.x。 |
| 163 | [chendaxian78/dsh-prompt-forge-plus](https://github.com/chendaxian78/dsh-prompt-forge-plus) | 0 | 2026-12-08 | 2026-12-15 | Prompt enhancement for DeepSeek Harness: turn a short draft into a complete requirement before the model sees it. |
| 164 | [chenwei1560-sudo/dsh-plugin-luna-tts](https://github.com/chenwei1560-sudo/dsh-plugin-luna-tts) | 0 | 2026-12-14 | 2026-12-15 | Luna-TTS AI 配音 · DeepSeek Harness 社区插件。免 Key 试听官方样音，预估用量，批量导出中英日韩 WAV。 |
| 165 | [chenyuegu/dsh-prompt-optimizer](https://github.com/chenyuegu/dsh-prompt-optimizer) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: adds a composer-toolbar button that rewrites the draft into a clearer, more executable prompt using the conversation context, with a settings page for model and context and local optimization history. |
| 166 | [Chsw-CC/dsh-media-tools](https://github.com/Chsw-CC/dsh-media-tools) | 0 | 2026-12-14 | 2026-12-15 | Model-facing media reading for DeepSeek Harness: read_video (ffmpeg-sampled PNG frames) and read_audio (ffprobe metadata + optional transcript). |
| 167 | [chunnim1/dsh-blogger-lora-dataset](https://github.com/chunnim1/dsh-blogger-lora-dataset) | 0 | 2026-12-14 | 2026-12-15 | DSH bundle plugin that ships the blogger-lora-dataset skill: turn a blogger's text posts into a 100+ round LoRA/SFT dialogue dataset (OpenAI messages JSONL) without downloading media. |
| 168 | [chunnim1/dsh-blogger-persona](https://github.com/chunnim1/dsh-blogger-persona) | 0 | 2026-12-14 | 2026-12-15 | DSH bundle plugin that ships the blogger-persona skill: scrape a blogger's posts (X via Firefox/Selenium, other platforms via ego browser), transcribe audio/video, and produce a persona/character card. |
| 169 | [chunnim1/dsh-lora-dataset-expand](https://github.com/chunnim1/dsh-lora-dataset-expand) | 0 | 2026-12-14 | 2026-12-15 | DSH bundle plugin that ships the lora-dataset-expand skill: augment an existing LoRA/SFT dialogue dataset with AI-written variants, dedupe, group-aware train/val split and validation. |
| 170 | [chunnim1/dsh-x-archiver](https://github.com/chunnim1/dsh-x-archiver) | 0 | 2026-12-14 | 2026-12-15 | DSH skill + plugin: download all tweets (text + original images/videos) from an X/Twitter blogger into G:\\推特 |
| 171 | [CilaWaller/dsh-opencodego-buddy](https://github.com/CilaWaller/dsh-opencodego-buddy) | 0 | 2026-12-03 | 2026-12-15 | Probes an llm-pi-ai route and writes the usable models back: opencode-go catalog refresh, quota sidebar, and one-click NVIDIA model probe with per-model latency. |
| 172 | [cjleay001/xcode-deepseek-harness-acp](https://github.com/cjleay001/xcode-deepseek-harness-acp) | 0 | 2026-11-18 | 2026-12-15 | One-click Xcode ACP integration for DeepSeek Harness: on-demand Xcode project, build, test, simulator and diagnostics tools. |
| 173 | [cloudsbit/dsh-wsl-file-open-fix](https://github.com/cloudsbit/dsh-wsl-file-open-fix) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness Host-only bundle that fixes "Reveal in file manager" and "Open with app" for files generated in a session when DSH runs inside WSL. |
| 174 | [code-new-bie/dsh-desktop-web-bridge](https://github.com/code-new-bie/dsh-desktop-web-bridge) | 0 | 2026-12-14 | 2026-12-15 | DSH Desktop 远程连接插件：浏览器接入同一桌面实例，支持私网 HTTP/HTTPS、二维码、一次性登录与设备管理。 \| DeepSeek Harness Desktop browser access. |
| 175 | [CODIGSALA/dsh-papilio-shadow](https://github.com/CODIGSALA/dsh-papilio-shadow) | 0 | 2026-12-14 | 2026-12-15 | 梦蝶 · Papilio Shadow — 本地优先的 AI 记忆插件（DeepSeek Harness / dsh-go）：七层记忆 + 认知层，Papilio 检索（鲜活度/事件时间/三车道/纠正惩罚/证据闸门/疤级保护）+ 图书馆（卷/章/索书号/主题词索引）+ 22 个 memory_* 工具。零依赖、MIT。 |
| 176 | [CoolChen999/dsh-plugin-photoshop](https://github.com/CoolChen999/dsh-plugin-photoshop) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness plugin for controlling Adobe Photoshop on Windows: run ExtendScript, replay variable-width physical brush-stroke plans, and reproduce paintings in Photoshop. |
| 177 | [cscschenshan/dsh-quick-queue](https://github.com/cscschenshan/dsh-quick-queue) | 0 | 2026-12-15 | 2026-12-15 | Click-to-send quick buttons and a sequential task queue for DeepSeek Harness. |
| 178 | [csong8904-spec/dsh-ai-relay-cards](https://github.com/csong8904-spec/dsh-ai-relay-cards) | 0 | 2026-12-15 | 2026-12-15 | AI 接力卡：用户确认的本地记忆卡片，让 DeepSeek Harness 的新对话自动接上偏好与项目背景。 |
| 179 | [CyclicRedundancyCHK/dsh-remember-pins](https://github.com/CyclicRedundancyCHK/dsh-remember-pins) | 0 | 2026-12-15 | 2026-12-15 | Unofficial DeepSeek Harness plugin. Keep sidebar panels in More across Web restarts, port changes and plugin reinstalls. |
| 180 | [damein-w/dsh-gemini-image](https://github.com/damein-w/dsh-gemini-image) | 0 | 2026-12-14 | 2026-12-15 | Generate and edit images inside DeepSeek Harness through a signed-in Gemini web session, as two agent tools |
| 181 | [danielwf8726/dsh-yolo-marker](https://github.com/danielwf8726/dsh-yolo-marker) | 0 | 2026-12-10 | 2026-12-15 | yolo数据标记工具 |
| 182 | [DanMo661/dsh-tps-aurora](https://github.com/DanMo661/dsh-tps-aurora) | 0 | 2026-12-14 | 2026-12-15 | Aurora TPS: colour-coded tok/s and cache-hit pills, rolling throughput, estimated session cost, and a seamless aurora effect above 300 tok/s for the DeepSeek Harness composer. |
| 183 | [DarkHummingbird/dsh-plugin-auto-updater](https://github.com/DarkHummingbird/dsh-plugin-auto-updater) | 0 | 2026-12-14 | 2026-12-15 | Low-frequency, release-age-aware automatic updater for third-party DeepSeek Harness plugins. |
| 184 | [dggqn/dsh-aside-window](https://github.com/dggqn/dsh-aside-window) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness plugin: ask aside in a temporary right-sidebar conversation that never shows up in the session list. |
| 185 | [dieWehmut/dsh-codex-fleet](https://github.com/dieWehmut/dsh-codex-fleet) | 0 | 2026-12-14 | 2026-12-15 | Batch-dispatch Codex CLI subagents from DeepSeek Harness: parallel runs, status, follow-up messages, thread records, cancellation. |
| 186 | [diiyoo/inkhouse](https://github.com/diiyoo/inkhouse) | 0 | 2026-12-14 | 2026-12-15 | Riso print-studio UI theme for DeepSeek Harness: a four-state whale-girl mascot, a studio composer caret, and light, dark, and off designs. |
| 187 | [dkmnx/dsh-session-panel-centering](https://github.com/dkmnx/dsh-session-panel-centering) | 0 | 2026-11-25 | 2026-12-15 | Centers the conversation transcript beside the docked Session panel in DeepSeek Harness. |
| 188 | [dly-collab/dsh-dongleya](https://github.com/dly-collab/dsh-dongleya) | 0 | 2026-12-14 | 2026-12-15 | Official Dongleya plugin for DeepSeek Harness (DSH): create interactive courseware, 3D demos, educational games, picture books, and HTML works with one-click login and cloud preview. |
| 189 | [doctor9271/dsh-turnguard](https://github.com/doctor9271/dsh-turnguard) | 0 | 2026-12-07 | 2026-12-15 | A three-position execution gate for DeepSeek Harness — read-only / execute / full |
| 190 | [dongfangxy/dsh-winter-composer](https://github.com/dongfangxy/dsh-winter-composer) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness（DSH）冬日主题输入框插件：为对话框加上半透明液态玻璃、顶边积雪、冰花与霜花，自动适配深浅主题。A winter-themed liquid-glass composer theme for DSH (DeepSeek Harness) with snow drifts, frost flowers and dark/light palettes. |
| 191 | [donghaiquan-man/dsh-chart](https://github.com/donghaiquan-man/dsh-chart) | 0 | 2026-12-15 | 2026-12-15 | Self-contained interactive HTML chart tool for DeepSeek Harness (ECharts + ECharts-GL + d3-hierarchy) |
| 192 | [DorimuLabs/dsh-echonotify](https://github.com/DorimuLabs/dsh-echonotify) | 0 | 2026-12-15 | 2026-12-15 | Get notified when DeepSeek Harness finishes a task or needs your input. Reply through EchoNotify (Echo酱) on iOS, Android, HarmonyOS or the web. |
| 193 | [Du-professor/salespilot-ai](https://github.com/Du-professor/salespilot-ai) | 0 | 2026-11-25 | 2026-12-15 | SalesPilot AI — Enterprise multi-category product selection &amp; RAG knowledge workspace |
| 194 | [duduk233/ask-your-context](https://github.com/duduk233/ask-your-context) | 0 | 2026-12-14 | 2026-12-15 | Query full, uncompressed AI conversation history via a long-context model (DeepSeek 1M + Prefix Caching) for DeepSeek Harness, OpenCode, Pi, and MCP. |
| 195 | [dztyykxx/dsh-voice](https://github.com/dztyykxx/dsh-voice) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness 实时语音插件 · 豆包 ASR/TTS、同会话电脑操作与 macOS 桌面通话窗 |
| 196 | [e-fity/dsh-webchat-bridge](https://github.com/e-fity/dsh-webchat-bridge) | 0 | 2026-12-14 | 2026-12-15 | 把 DeepSeek / ChatGPT / Claude / Gemini 网页版接进 DeepSeek Harness：工具 + 模型提供方，零 API token。 |
| 197 | [ecokayiza/dsh-dafiyu-voice](https://github.com/ecokayiza/dsh-dafiyu-voice) | 0 | 2026-12-14 | 2026-12-15 | Local voice cloning for DeepSeek Harness: a global speak tool, sidebar settings, and a portable Python TTS engine with GPT-SoVITS and F5-TTS adapters. |
| 198 | [endless-frontic/endless-math-physics](https://github.com/endless-frontic/endless-math-physics) | 0 | 2026-12-09 | 2026-12-15 | Self-organizing math, physics, Lean, and research skill library for DeepSeek Harness (DSH), with an optional external skill-pack bridge. |
| 199 | [endless-frontic/endless-memory](https://github.com/endless-frontic/endless-memory) | 0 | 2026-12-09 | 2026-12-15 | Session-scoped long-horizon memory and reversible context pruning for DeepSeek Harness (DSH). |
| 200 | [erkanguven/dsh-session-wipe](https://github.com/erkanguven/dsh-session-wipe) | 0 | 2026-12-03 | 2026-12-15 | DSH plugin: permanently delete sessions with preview, crash-safe quarantine and path-fenced cleanup |
| 201 | [erkanguven/dsh-urnetwork-proxy](https://github.com/erkanguven/dsh-urnetwork-proxy) | 0 | 2026-12-14 | 2026-12-15 | DSH 0.3+ plugin: URnetwork proxy controller with live country switching and fail-closed local bridge |
| 202 | [eternalfight/dsh-aux-judge](https://github.com/eternalfight/dsh-aux-judge) | 0 | 2026-12-14 | 2026-12-15 | DSH 插件：用另一个模型复核 lead 的决定，会话级开关 + 自动注入/返工 |
| 203 | [feverZHONG/dsh-persona-workbench](https://github.com/feverZHONG/dsh-persona-workbench) | 0 | 2026-12-15 | 2026-12-15 | 角色人设工作台：扁平化界面、分组编辑、AI 一键导入（多文件追加、过滤无关内容、字段不重复）、动态上下文与导入导出；v1.13.2 · 适配 DSH 0.3.0-rc.2 |
| 204 | [ff0724/dsh-hakimi-theme](https://github.com/ff0724/dsh-hakimi-theme) | 0 | 2026-12-14 | 2026-12-15 | DSH的哈基米主题插件,非常可爱 |
| 205 | [flying-viber/dsh-fast-office](https://github.com/flying-viber/dsh-fast-office) | 0 | 2026-12-14 | 2026-12-15 | DSH 全离线极速 Office 文档插件：支持 Word、Excel、PPT、Draw.io、Markdown、PDF 秒级预览与在线编辑保存。 |
| 206 | [flywhale-666/dsh-pixelnova](https://github.com/flywhale-666/dsh-pixelnova) | 0 | 2026-12-14 | 2026-12-15 | PixelNova - Crop and annotate images directly in the DeepSeek Harness composer. |
| 207 | [fqscfqj/dsh-coreutils-bash](https://github.com/fqscfqj/dsh-coreutils-bash) | 0 | 2026-11-09 | 2026-12-15 | DeepSeek Harness bundle: native Bash on Windows backed by Microsoft Coreutils |
| 208 | [fqscfqj/dsh-moss-multimodal](https://github.com/fqscfqj/dsh-moss-multimodal) | 0 | 2026-11-13 | 2026-12-15 | MOSS multimodal workbench and Agent tools for DeepSeek Harness |
| 209 | [fyhbauyg/dsh-chat-edit](https://github.com/fyhbauyg/dsh-chat-edit) | 0 | 2026-12-15 | 2026-12-15 | Unified inline editing for DeepSeek Harness on DSH 0.3: branch user prompts with image attachments, or rewrite assistant messages in place through append-only projections. |
| 210 | [gao117348222/dsh-design-trim](https://github.com/gao117348222/dsh-design-trim) | 0 | 2026-12-14 | 2026-12-15 | DSH 插件：页面内容精简自检技能（design-trim），内置技能 + /design-trim 命令，自动精简原型/界面中给评审与实现者看的文字。 |
| 211 | [Gavin-aa/dsh-code2video](https://github.com/Gavin-aa/dsh-code2video) | 0 | 2026-12-14 | 2026-12-15 | DSH bundle: code-driven video with Manim or Remotion — extract stills so the agent can look, score renders deterministically, diff two renders frame by frame |
| 212 | [Gavin-aa/dsh-custom-preset](https://github.com/Gavin-aa/dsh-custom-preset) | 0 | 2026-12-14 | 2026-12-15 | DSH bundle: derive the custom agent preset from the live standard preset, replacing only the persona prompt with your own prompt.md |
| 213 | [Gavin-aa/dsh-research-preset](https://github.com/Gavin-aa/dsh-research-preset) | 0 | 2026-12-14 | 2026-12-15 | DSH bundle: 科研模式 — research agent preset with a 59-skill routing map, three preset-scoped commands, and a reproducible skill manifest |
| 214 | [githubfordevelop/musicxml-to-jianpu](https://github.com/githubfordevelop/musicxml-to-jianpu) | 0 | 2026-12-14 | 2026-12-15 | 翻谱练琴·转谱工具箱 \| MusicXML, MIDI, numbered notation and offline piano preview |
| 215 | [gjunyoung/dsh-tela](https://github.com/gjunyoung/dsh-tela) | 0 | 2026-12-15 | 2026-12-15 | Unofficial Windows DSH plugin for the local tela (MiniMax-H3) engine: install and configure it, generate video, upscale with RelayVSR, and manage clips. |
| 216 | [Glacier2019/dsh-drift-guard](https://github.com/Glacier2019/dsh-drift-guard) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness drift guard — 以项目目标/任务书为标尺判定偏离并注入纠偏的 DSH 插件 (MIT) |
| 217 | [godzhiwzz-create/yanxu-workbench](https://github.com/godzhiwzz-create/yanxu-workbench) | 0 | 2026-12-09 | 2026-12-15 | 研序：面向科研人员的 Agent 工作台与可移植研究工作流。 |
| 218 | [GoldenFaucet/dsh-git-board](https://github.com/GoldenFaucet/dsh-git-board) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness (DSH) 可视化 Git 面板插件：多仓库总览、提交图谱、AI 辅助三方冲突解决与对话级文件回退。 |
| 219 | [greatwhitesharklab/dsh-plugin-lucyos](https://github.com/greatwhitesharklab/dsh-plugin-lucyos) | 0 | 2026-12-15 | 2026-12-15 | LucyOS: an AI-native organization OS on DeepSeek Harness — the ledger is the only truth, process is data, and the metric is human interventions. |
| 220 | [Guozifan7/dsh-code-line-ref](https://github.com/Guozifan7/dsh-code-line-ref) | 0 | 2026-12-15 | 2026-12-15 | 把外部复制的代码粘贴成 DSH 可点击行引用；用户消息和助手回复里的代码行引用都可跳回源码行，支持代码快照注入与 Windows 路径兜底。 |
| 221 | [h897105167/dsh-note-it](https://github.com/h897105167/dsh-note-it) | 0 | 2026-12-09 | 2026-12-15 | DSH-NOTE-IT: note-based context for DeepSeek Harness. Note cards, system/workspace prompt inspection, full request wire view and send preview, plus GitHub issues as this turn's targets. Apache-2.0. |
| 222 | [hamjja/dsh-thinking-translation](https://github.com/hamjja/dsh-thinking-translation) | 0 | 2026-12-08 | 2026-12-15 | 0-token thinking translation for DeepSeek Harness: streams reasoning into Chinese in the browser without spending model context, capability, or intelligence. |
| 223 | [Hanged-1/dsh-offpeak](https://github.com/Hanged-1/dsh-offpeak) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness plugin: 峰停谷续——峰时等待模型请求，谷时自动继续 |
| 224 | [Hans-Datahub/dsh-balance-sidebar-card](https://github.com/Hans-Datahub/dsh-balance-sidebar-card) | 0 | 2026-12-15 | 2026-12-15 | 在侧边栏底部常驻显示 DeepSeek 账户余额与当前会话 Token 用量，并自动刷新。Shows your DeepSeek account balance and the current session's token usage in a persistent sidebar card. |
| 225 | [Hawking300Lee/dsh-gx-liebiao](https://github.com/Hawking300Lee/dsh-gx-liebiao) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 插件：更新「DSH插件库」文档——逐条确认表格说明规则、补空列、修序号、按星数降序重排、改动文字标蓝并另存新版本。/ A DSH bundle shipping the gx-dsh-plugin-liebiao skill. |
| 226 | [hayes-hz/dsh-layered-memory](https://github.com/hayes-hz/dsh-layered-memory) | 0 | 2026-12-12 | 2026-12-15 | DeepSeek Harness 双层记忆插件：全局与工作区 MEMORY.md 加追加式日志，会话启动自动注入，零运行时依赖 |
| 227 | [hbhz-zcy/dsh-auto-review-auto-deny-decision](https://github.com/hbhz-zcy/dsh-auto-review-auto-deny-decision) | 0 | 2026-12-15 | 2026-12-15 | Auto Decision plugin for DeepSeek Harness: denies unanswered permission requests, settles unanswered user questions conservatively, and withdraws their cards. |
| 228 | [hbhz-zcy/dsh-session-rules](https://github.com/hbhz-zcy/dsh-session-rules) | 0 | 2026-12-15 | 2026-12-15 | Presents the non-comment lines of one Markdown document to every agent as the session's rules in every request. |
| 229 | [hbhz-zcy/dsh-workspace-tree-extended](https://github.com/hbhz-zcy/dsh-workspace-tree-extended) | 0 | 2026-12-15 | 2026-12-15 | Adds a Workspace Tree (extended) grouping mode to the DeepSeek Harness sidebar, arranging all registered workspaces under one virtual root folder. |
| 230 | [henryxiao709/REasy-mcp](https://github.com/henryxiao709/REasy-mcp) | 0 | 2026-12-15 | 2026-12-15 | MCP server that runs REasy headless and exposes its tools to DeepSeek Harness\|DSH (AI agents)｜让 REasy 离屏运行并把工具暴露给 DeepSeek Harness\|DSH 的 MCP 服务器 |
| 231 | [HiBer2007/dsh-vm-bridge](https://github.com/HiBer2007/dsh-vm-bridge) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 统一虚拟机管理组件：C++ Kernel + CLI + MCP + DSH 插件（Hyper-V / VMware / VirtualBox / QEMU+VNC / PVE / Windows Sandbox） |
| 232 | [HKYukina/jiqi-cat-starry](https://github.com/HKYukina/jiqi-cat-starry) | 0 | 2026-12-15 | 2026-12-15 | ?????? - open-source animated background skin for DeepSeek Harness |
| 233 | [hluica/dsh-session-panel-toc](https://github.com/hluica/dsh-session-panel-toc) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness local plugin: a table-of-contents section in the Session panel with reply headings, click-to-jump and reading-position highlighting. |
| 234 | [hong111109/dsh-biru-polish](https://github.com/hong111109/dsh-biru-polish) | 0 | 2026-12-14 | 2026-12-15 | 笔润 · 在 DeepSeek Harness 的回复下为中文文章和小说脱水、润色及增强润色 |
| 235 | [hu-p/lesoon-dsh-agent](https://github.com/hu-p/lesoon-dsh-agent) | 0 | 2026-12-14 | 2026-12-15 | 丽迅deepseekagent工具 |
| 236 | [HuDreamer/dsh-cost-meter](https://github.com/HuDreamer/dsh-cost-meter) | 0 | 2026-12-15 | 2026-12-15 | Conversation cost panel for DeepSeek Harness: estimated token cost per conversation, opened from a button in the left sidebar. |
| 237 | [HuHuKey/dsh-concord](https://github.com/HuHuKey/dsh-concord) | 0 | 2026-12-15 | 2026-12-15 | Native DeepSeek Harness (DSH) Cordis plugin for Concord multi-agent collaboration: shared SQLite tasks, file-overlap checks, and in-process session messaging with zero external Concord deployment. |
| 238 | [humiture/dsh-celebrate-buddy](https://github.com/humiture/dsh-celebrate-buddy) | 0 | 2026-12-14 | 2026-12-15 | 庆庆：DeepSeek Harness 网页版桌宠插件，跟着 Agent 状态变表情，任务完成撒彩带 / A desktop pet plugin for DeepSeek Harness web |
| 239 | [HustleCoding/pstack-dsh](https://github.com/HustleCoding/pstack-dsh) | 0 | 2026-12-14 | 2026-12-15 | pstack for DeepSeek Harness: poteto's engineering skills ported to DSH, with DeepSeek-V4.1-Flash role routing. |
| 240 | [hZsFN/dsh-swarm](https://github.com/hZsFN/dsh-swarm) | 0 | 2026-12-14 | 2026-12-15 | Multi-agent Swarm orchestration plugin for DeepSeek Harness (DSH) with shared message board, git worktree isolation, stall watchdog, and Chinese Web UI. |
| 241 | [iasiv5/dsh-pkill-guard](https://github.com/iasiv5/dsh-pkill-guard) | 0 | 2026-12-15 | 2026-12-15 | Pre-execution guard for DeepSeek Harness: refuses bash commands whose pkill / pgrep / pidwait -f pattern would match the command itself. pkill 自匹配守卫 |
| 242 | [IdrisMalik/dsh-geist-theme](https://github.com/IdrisMalik/dsh-geist-theme) | 0 | 2026-12-14 | 2026-12-15 | Geist Theme for DSH: Vercel's Geist design system as a native DeepSeek Harness theme. |
| 243 | [iHeadWater/dsh-hydrosystem](https://github.com/iHeadWater/dsh-hydrosystem) | 0 | 2026-11-08 | 2026-12-15 | DeepSeek Harness（DSH）水文学工具包：用于水文数据质量控制、NSE/KGE模拟诊断、水文过程线、单位转换及模型校准。内部集成了camels等多种数据源，内置xaj、gr4j等模型，也支持外部扩展模型。DSH扩展包形式安装，可在多轮对话中复用。 |
| 244 | [IIIstorm/dsh-sql-pilot](https://github.com/IIIstorm/dsh-sql-pilot) | 0 | 2026-12-15 | 2026-12-15 | SQL 开发助手 · DeepSeek Harness (DSH) 插件与 Skill \| Hive 分区优化、Text-to-SQL、EXPLAIN 对照和结果核验 |
| 245 | [ikunops/dsh-element-picker](https://github.com/ikunops/dsh-element-picker) | 0 | 2026-12-14 | 2026-12-15 | Pick an element in the DeepSeek Harness desktop sidebar browser and quote its markup, selector, and computed styles into the composer draft. |
| 246 | [imfun777/dsh-composer-budget](https://github.com/imfun777/dsh-composer-budget) | 0 | 2026-12-15 | 2026-12-15 | Per-task spending limit and estimated spend in the message composer. |
| 247 | [imfun777/dsh-project-files](https://github.com/imfun777/dsh-project-files) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness plugin: view and clean up project and session files with DSH titles, last-modified times, and safe deletion. |
| 248 | [InkJadeite/dsh-browser-bidi](https://github.com/InkJadeite/dsh-browser-bidi) | 0 | 2026-12-07 | 2026-12-15 | DeepSeek Harness 的 Firefox 浏览器插件：WebDriver BiDi 直连，页面/标签页/快照/上传下载与页面监视工具。 |
| 249 | [inner-purity/dsh-profile-porter](https://github.com/inner-purity/dsh-profile-porter) | 0 | 2026-12-15 | 2026-12-15 | Guided, item-by-item migration of a DeepSeek Harness profile between Windows machines: plugins, skills, encrypted credentials and settings. |
| 250 | [innocabroad/dsh-excel-schema](https://github.com/innocabroad/dsh-excel-schema) | 0 | 2026-11-27 | 2026-12-15 | Local Excel data profiling for AI: schema inference and descriptive statistics, without sending data rows. / 本地生成 Excel 数据架构（模式推断与描述性统计），不把数据行发给 AI。 |
| 251 | [Iophinie/dsh-chat-image-zoom](https://github.com/Iophinie/dsh-chat-image-zoom) | 0 | 2026-12-14 | 2026-12-15 | Зум изображений в чате и полноэкранном просмотре DeepSeek Harness по Ctrl+колесу: увеличение вокруг курсора, перетаскивание, возврат к 100%. |
| 252 | [Jarvis9698/-dsh-waybill](https://github.com/Jarvis9698/-dsh-waybill) | 0 | 2026-12-14 | 2026-12-15 | 给 DSH 里已有的会话开一个对外接口：任何外部 agent（Codex / Claude Code / GPT / 任何脚本）都能把它当子代理调用，并带回可签收的 Git 交付记录。 |
| 253 | [JasonSong0215/dsh-cc-switch-codex-bridge](https://github.com/JasonSong0215/dsh-cc-switch-codex-bridge) | 0 | 2026-12-15 | 2026-12-15 | Connects CC Switch Codex providers to DeepSeek Harness. |
| 254 | [jasonz-ncc42/dsh-sbx](https://github.com/jasonz-ncc42/dsh-sbx) | 0 | 2026-12-14 | 2026-12-15 | Docker Sandboxes as DeepSeek Harness execution hosts: every sbx sandbox becomes a Host, so a Session's bash and file tools run inside a microVM. |
| 255 | [jclikegoodtea/dsh-agent-preset-claude](https://github.com/jclikegoodtea/dsh-agent-preset-claude) | 0 | 2026-12-14 | 2026-12-15 | Two Claude behaviour presets for DeepSeek Harness: Claude-Std-lite and Claude-PTC-lite |
| 256 | [jcstrong/dsh-hearth](https://github.com/jcstrong/dsh-hearth) | 0 | 2026-12-14 | 2026-12-15 | Hearth home screen plugin for DeepSeek Harness (DSH): horizontal Bento dashboard, 5-size Agent widgets, Agent Watch, Bark notifications |
| 257 | [jeweis/dsh-remote](https://github.com/jeweis/dsh-remote) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 远程访问插件：在手机、平板或其他电脑上使用现有 Web 会话，支持 HTTPS、Nginx 反向代理、TOTP 双重验证和 IP 封禁。 |
| 258 | [jiehuilong/dsh-opencode-daily](https://github.com/jiehuilong/dsh-opencode-daily) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness (DSH) OpenCode 免费模型路由插件：每天 00:00 / 12:00 检查免费模型可用性并只列出可用模型，支持开关。OpenCode Zen free models for DSH, with twice-daily availability checks. |
| 259 | [juanpimg/dsh-plugin-cua-driver-linux](https://github.com/juanpimg/dsh-plugin-cua-driver-linux) | 0 | 2026-12-15 | 2026-12-15 | Configuration-only DeepSeek Harness bundle: Cua Driver computer-use tools on Linux (KDE Wayland recipe) |
| 260 | [kaifengssr/dsh-comfy-draw](https://github.com/kaifengssr/dsh-comfy-draw) | 0 | 2026-12-13 | 2026-12-15 | 让DSH能够直接使用你的comfy工作流并在web上实时显示而不是直接调用 |
| 261 | [Kaiii-create/dsh-closed-workspaces](https://github.com/Kaiii-create/dsh-closed-workspaces) | 0 | 2026-12-15 | 2026-12-15 | Close a workspace from its right-click menu; restore it later from the sidebar footer or Settings. Display-layer only: nothing on disk is touched. |
| 262 | [Kaiii-create/dsh-trae-suite](https://github.com/Kaiii-create/dsh-trae-suite) | 0 | 2026-12-15 | 2026-12-15 | Trae CN models, account pool, daily check-in, text-to-image and usage for DeepSeek Harness, with in-app authorization. Self-contained. |
| 263 | [kanbala1/dsh-gomoku-rapfi](https://github.com/kanbala1/dsh-gomoku-rapfi) | 0 | 2026-12-14 | 2026-12-15 | Right-sidebar Gomoku for DeepSeek Harness with optional local Rapfi reference engine (Windows). |
| 264 | [KevinZhangNothing/dsh-context-saver](https://github.com/KevinZhangNothing/dsh-context-saver) | 0 | 2026-12-14 | 2026-12-15 | DSH plugin: on-demand MCP tool exposure, reversible tool-result folding, deterministic seed-index compaction |
| 265 | [KeyboardPrince/dsh-session-studio](https://github.com/KeyboardPrince/dsh-session-studio) | 0 | 2026-12-07 | 2026-12-15 | DeepSeek Harness 会话管理中枢插件：在会话行菜单提供永久删除会话（彻底销毁日志目录、投影缓存与回退快照，级联清理子代理并支持孤儿清扫），并按最近活动自动排列侧边栏工作区。 |
| 266 | [Kiidiiss/Kiidiiss](https://github.com/Kiidiiss/Kiidiiss) | 0 | 2026-12-15 | 2026-12-15 | 一个个人插件分享库 |
| 267 | [kiive357q/dsh-context-budget](https://github.com/kiive357q/dsh-context-budget) | 0 | 2026-12-14 | 2026-12-15 | Real-time context window meter, CJK/code-aware token &amp; cost estimator, and compaction advisor for DeepSeek Harness (/budget &amp; /models-cost). |
| 268 | [kiive357q/dsh-diff-review](https://github.com/kiive357q/dsh-diff-review) | 0 | 2026-12-14 | 2026-12-15 | Interactive Git diff, hunk review, and file staging workbench for DeepSeek Harness (right-sidebar diff viewer, hunk quote copy, /diff &amp; /git-log). |
| 269 | [kiive357q/dsh-env-doctor](https://github.com/kiive357q/dsh-env-doctor) | 0 | 2026-12-14 | 2026-12-15 | Cross-platform workspace runtime, manifest, localhost dev-port, and zero-echo secret-hygiene auditor for DeepSeek Harness (/env-doctor &amp; /scan-secrets). |
| 270 | [kiive357q/dsh-focus-pomodoro](https://github.com/kiive357q/dsh-focus-pomodoro) | 0 | 2026-12-14 | 2026-12-15 | Deep-work Pomodoro timer, procedural Web Audio ambient soundscapes (brown noise/rain/drone), automatic agent turn-end chime, and streak tracker for DeepSeek Harness. |
| 271 | [kiive357q/dsh-http-playground](https://github.com/kiive357q/dsh-http-playground) | 0 | 2026-12-14 | 2026-12-15 | Built-in REST &amp; OpenAI-compatible API tester, saved request collections, cURL generator, and zero-token /http command for DeepSeek Harness. |
| 272 | [kiive357q/dsh-kanban-board](https://github.com/kiive357q/dsh-kanban-board) | 0 | 2026-12-14 | 2026-12-15 | Agent-aware local 4-column Kanban &amp; sprint board for DeepSeek Harness (compact active-task prompt sync, Markdown export, /board, /card-add, /card-move). |
| 273 | [kiive357q/dsh-power-suite](https://github.com/kiive357q/dsh-power-suite) | 0 | 2026-12-14 | 2026-12-15 | 24-in-1 curated offline-first developer, DevOps, AI &amp; research plugin suite for DeepSeek Harness (0.2.2-rc.5+) |
| 274 | [kiive357q/dsh-prompt-firewall](https://github.com/kiive357q/dsh-prompt-firewall) | 0 | 2026-12-14 | 2026-12-15 | Real-time prompt injection (XPIA), privilege-escalation, and secret-leak firewall for DeepSeek Harness (right-sidebar audit console + /fw-status &amp; /fw-scan). |
| 275 | [kiive357q/dsh-prompt-vault](https://github.com/kiive357q/dsh-prompt-vault) | 0 | 2026-12-14 | 2026-12-15 | Local parameterized prompt template vault &amp; {{var\|default}} variable form runner for DeepSeek Harness (10 built-in SOPs, /vault &amp; /tpl). |
| 276 | [kiive357q/everything-zero-mcp](https://github.com/kiive357q/everything-zero-mcp) | 0 | 2026-12-14 | 2026-12-15 | Zero-resident Windows Everything MCP server &amp; DeepSeek Harness plugin: wakes Everything on demand for millisecond NTFS search and auto-exits when idle. |
| 277 | [kiive357q/win-ai-gateway](https://github.com/kiive357q/win-ai-gateway) | 0 | 2026-12-14 | 2026-12-15 | Four-tier heterogeneous local AI gateway for Windows (Intel Core Ultra NPU + iGPU/Vulkan + LAN GPU offload + live dashboard + DeepSeek Harness plugin). |
| 278 | [KillPeterZhu/AI-Video-Generation-Workstation](https://github.com/KillPeterZhu/AI-Video-Generation-Workstation) | 0 | 2026-12-13 | 2026-12-15 | Movies (dsh-sandai-video) — DeepSeek Harness 独立 AI 视频创作工作台插件：支持 9:16 工程大厅、无限画布多节点并发生成（Sand AI / 多厂商 API）、独立工程素材库与内置创作 Agent。 |
| 279 | [KimitWang/dsh-free-model-dots](https://github.com/KimitWang/dsh-free-model-dots) | 0 | 2026-12-14 | 2026-12-15 | DSH插件。能帮助OFM完成列表模型的可用性和基本性能标记，供在模型选择时不再使用试错法来忙选 |
| 280 | [KimitWang/dsh-model-status](https://github.com/KimitWang/dsh-model-status) | 0 | 2026-12-14 | 2026-12-15 | DSH OFM Status Indicator |
| 281 | [kinhirozane/dsh-gitbash](https://github.com/kinhirozane/dsh-gitbash) | 0 | 2026-12-14 | 2026-12-15 | A Git Bash shell integration for DeepSeek Harness (DSH). |
| 282 | [Kiseki1911/dsh-masterchat](https://github.com/Kiseki1911/dsh-masterchat) | 0 | 2026-12-14 | 2026-12-15 | a dsh plugin |
| 283 | [KJCYT/dsh-go-models-sync](https://github.com/KJCYT/dsh-go-models-sync) | 0 | 2026-12-14 | 2026-12-15 | OpenCode Go 套餐模型同步 + 额度显示插件（DeepSeek Harness） |
| 284 | [kkkilo/dsh-trustnet-proxy](https://github.com/kkkilo/dsh-trustnet-proxy) | 0 | 2026-12-10 | 2026-12-15 | 让 DeepSeek Harness 接入受信任的私有网络，按网络而非 Token 访问 / Expose DeepSeek Harness to a trusted private network — access by network, not by token. |
| 285 | [kovEvesky/dsh-ease-of-use-mod](https://github.com/kovEvesky/dsh-ease-of-use-mod) | 0 | 2026-12-14 | 2026-12-15 | Adds a tree-shaped model navigator beside the model selector, with recently used models pinned at the top. |
| 286 | [KuaaMU/dsh-swarm-antigravity](https://github.com/KuaaMU/dsh-swarm-antigravity) | 0 | 2026-12-14 | 2026-12-15 | Antigravity-parity /swarm for DeepSeek Harness: coordinator, threads &amp; tasks, verifiers, shared message board, and a four-tab Swarm UI |
| 287 | [kunanaxp/dsh-tokenspeed-a](https://github.com/kunanaxp/dsh-tokenspeed-a) | 0 | 2026-12-14 | 2026-12-15 | Exact output speed (tok/s) for the DeepSeek Harness composer dock: current step or turn, with token/decode/TTFT step history. |
| 288 | [lazofvwupb-crypto/dsh-openrouter-quota](https://github.com/lazofvwupb-crypto/dsh-openrouter-quota) | 0 | 2026-12-14 | 2026-12-15 | OpenRouter quota page for DeepSeek Harness — balance, usage, burn forecast and the hidden 1000/day free-model cap in one sidebar page |
| 289 | [lazofvwupb-crypto/dsh-zhipu-quota](https://github.com/lazofvwupb-crypto/dsh-zhipu-quota) | 0 | 2026-12-14 | 2026-12-15 | Zhipu GLM quota for DeepSeek Harness: balance, free resource packs, measured burn rate and time-to-empty, as a sidebar page. |
| 290 | [LEEKINBUN-dsh-tools/dsh-chamber](https://github.com/LEEKINBUN-dsh-tools/dsh-chamber) | 0 | 2026-12-14 | 2026-12-15 | dsh plugin: read-only Agent Teams coordination board (roster, lineage, task graph). |
| 291 | [LEEKINBUN-dsh-tools/dsh-consult](https://github.com/LEEKINBUN-dsh-tools/dsh-consult) | 0 | 2026-12-14 | 2026-12-15 | dsh plugin: consult a read-only external model before delivering a plan or when blocked. |
| 292 | [LEEKINBUN-dsh-tools/dsh-pin-turn](https://github.com/LEEKINBUN-dsh-tools/dsh-pin-turn) | 0 | 2026-12-14 | 2026-12-15 | dsh plugin: pin a conversation turn from the assistant action row and mark it on the navigator rail. |
| 293 | [leonardo-weasley/dsh-usage-cost](https://github.com/leonardo-weasley/dsh-usage-cost) | 0 | 2026-12-14 | 2026-12-15 | DSH 插件：在 Token 用量弹窗中按模型估算会话费用，并在侧边栏提供消费看板与模型单价管理。   A DSH plugin that estimates per-model session cost in the Token usage popover, with a sidebar spend dashboard and price management. |
| 294 | [LeriusLei/multi-agent-captain](https://github.com/LeriusLei/multi-agent-captain) | 0 | 2026-12-14 | 2026-12-15 | Follow delegated agents, spot approvals and compare timelines in DeepSeek Harness. 多智能体洞察，快速定位需要你处理的任务。 |
| 295 | [Lh1314-China/dsh-yuxi](https://github.com/Lh1314-China/dsh-yuxi) | 0 | 2026-12-15 | 2026-12-15 | 鲸汐：DSH 桌面语音插件——单按钮开/关，双击设置 edge-tts / 豆包语音、音色、语速、音高；开启后 agent 可以自己决定说什么、什么时候说。 |
| 296 | [li1378380/dsh-windows-mcp-guard](https://github.com/li1378380/dsh-windows-mcp-guard) | 0 | 2026-12-14 | 2026-12-15 | Windows-MCP 守护：定时探 Windows-MCP 的 HTTP 端口，掉了就按启动命令拉起来（DeepSeek Harness 插件） |
| 297 | [liangyongde/dsh-session-hard-delete](https://github.com/liangyongde/dsh-session-hard-delete) | 0 | 2026-12-14 | 2026-12-15 | Delete DeepSeek Harness sessions permanently: the stored log goes away and the sidebar row disappears without a page reload. English and Chinese UI. |
| 298 | [lightchaser211/dsh-zhihu-digest](https://github.com/lightchaser211/dsh-zhihu-digest) | 0 | 2026-12-14 | 2026-12-15 | dsh-zhihu-digest的安装仓库 |
| 299 | [lijinghui/dsh-tariff-gate](https://github.com/lijinghui/dsh-tariff-gate) | 0 | 2026-11-26 | 2026-12-15 | 550W：峰期闸门已启动。算力有价，本AI已为你的目标算清每一笔开销——峰期自动静默暂停、谷期自动恢复执行；若执意在峰期开工，请先作选择：梭哈、观望、做T或加仓。另附目标任务清单与进度面板。让人类在贵价时段保持理智，确实是一种奢求。 |
| 300 | [liky2270050622-ai/dsh-deep-memory](https://github.com/liky2270050622-ai/dsh-deep-memory) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness（大肥鱼）长期记忆插件：七类记忆、中文友好检索、自动去重、隐私过滤 |
| 301 | [lingworld-lingshu/dsh-plugin-lingshu](https://github.com/lingworld-lingshu/dsh-plugin-lingshu) | 0 | 2026-12-15 | 2026-12-15 | Lingshu (灵枢) models for DeepSeek Harness: DeepSeek V4.1 Flash 1214 Uncensored, GLM 5.3, Kimi K3.1 Pro and more with one API key |
| 302 | [lingyu9495-source/agent-skills](https://github.com/lingyu9495-source/agent-skills) | 0 | 2026-09-11 | 2026-12-15 | Curated Agent Skills (SKILL.md) for AI agents: feasibility-study engine, image watermark removal, bank scan splitting, low-VRAM AI video, browser isolation. |
| 303 | [linkkokik/dsh-sidebar-lag-fix](https://github.com/linkkokik/dsh-sidebar-lag-fix) | 0 | 2026-12-14 | 2026-12-15 | 解决了打开侧边栏略微卡顿的问题 |
| 304 | [liuziddd/dsh-theme-Simpleline](https://github.com/liuziddd/dsh-theme-Simpleline) | 0 | 2026-12-13 | 2026-12-15 | DeepSeek Harness web theme: industrial editorial look with cream paper, ink text, signal-yellow accents, contour background, watermark, and a compact balance / today-usage / peak-off-peak capsule. |
| 305 | [Liyuk/dsh-persona5-v2](https://github.com/Liyuk/dsh-persona5-v2) | 0 | 2026-12-14 | 2026-12-15 | Persona 5-inspired visual skin plugin for DeepSeek Harness (DSH) with switchable official poster backdrops &amp; optional Web Audio SFX |
| 306 | [ljh575/dsh-session-folder-symlink](https://github.com/ljh575/dsh-session-folder-symlink) | 0 | 2026-12-15 | 2026-12-15 | One private folder per new DeepSeek Harness conversation; renames become directory links (symlink/junction) or rename the folder itself. Windows, macOS and Linux. |
| 307 | [llkkk/forge-gitlab-port-patch](https://github.com/llkkk/forge-gitlab-port-patch) | 0 | 2026-12-14 | 2026-12-15 | Trial patch bundle for DSH's GitLab provider: sync merge-request status on self-managed GitLab instances with a custom port (and GitLab 14.x) |
| 308 | [lodineD/dsh-skin-Iodine](https://github.com/lodineD/dsh-skin-Iodine) | 0 | 2026-12-14 | 2026-12-15 | Iodine skin for DeepSeek Harness: four on-demand backdrop loops behind glass surfaces, with Ink/Youlin/Caomo/Frost palettes. |
| 309 | [LohriX/dsh-frugal](https://github.com/LohriX/dsh-frugal) | 0 | 2026-12-13 | 2026-12-15 | Cost discipline for DeepSeek Harness: toggleable cost rules, line-aware tool-output folding with error lines, output dedupe, persistent savings. |
| 310 | [lostgost888/dsh-timezone-set](https://github.com/lostgost888/dsh-timezone-set) | 0 | 2026-12-14 | 2026-12-15 | 对话时区：在 DeepSeek Harness 的对话标题栏或设置页选择模型使用的时区，不改变系统时区或已有计划任务。 |
| 311 | [LQ07616/dsh-recent-sessions](https://github.com/LQ07616/dsh-recent-sessions) | 0 | 2026-12-03 | 2026-12-15 | 管理dsh的最近会话，解决需要在距离较远的工作区项目间会话来回切换麻烦的问题。 |
| 312 | [lr8578888/dsh-lan-sync](https://github.com/lr8578888/dsh-lan-sync) | 0 | 2026-12-15 | 2026-12-15 | Sync plugin inventory and plugin configuration data between DeepSeek Harness instances on the same LAN. |
| 313 | [lsq1234-lab/dsh-qingsong-reader](https://github.com/lsq1234-lab/dsh-qingsong-reader) | 0 | 2026-12-15 | 2026-12-15 | A local PDF paper reader for DeepSeek Harness with gamified reading and optional AI plain-language explanations. |
| 314 | [mael1011/dsh-fish-widget](https://github.com/mael1011/dsh-fish-widget) | 0 | 2026-12-15 | 2026-12-15 | A big fat fish mascot, DeepSeek peak/off-peak countdown and local token usage popover in the DeepSeek Harness conversation header. |
| 315 | [main-cn/dsh-env-wallpaper](https://github.com/main-cn/dsh-env-wallpaper) | 0 | 2026-12-14 | 2026-12-15 | 根据实时地理位置、天气和昼夜自动搜索并更换 DeepSeek Harness 壁纸的插件 |
| 316 | [mazrd/gan-cube-keyboard](https://github.com/mazrd/gan-cube-keyboard) | 0 | 2026-12-15 | 2026-12-15 | GAN 魔方键盘：把实体 GAN 魔方当键盘用，并提供 DeepSeek Harness 右侧边栏插件。当前仅适配 GAN12 UI（GAN12ui / GAN12uiFp2）型号。 |
| 317 | [mcy159/dsh-subagent-seat](https://github.com/mcy159/dsh-subagent-seat) | 0 | 2026-12-14 | 2026-12-15 | Per-conversation subagent model + reasoning-effort seat for DeepSeek Harness |
| 318 | [me9rez/dsh-codemode](https://github.com/me9rez/dsh-codemode) | 0 | 2026-12-14 | 2026-12-15 | Code Mode preset for DeepSeek Harness 0.3.x: standard tools stay native, MCP and out-of-preset tools move into a static catalog and a code_run program. |
| 319 | [MegaPandas/dsh-advisor](https://github.com/MegaPandas/dsh-advisor) | 0 | 2026-12-12 | 2026-12-15 | A read-only advisor for DeepSeek Harness that lets the main agent ask a second model to review design decisions, debugging hypotheses, and risky changes. |
| 320 | [MegaPandas/dsh-freehand](https://github.com/MegaPandas/dsh-freehand) | 0 | 2026-12-09 | 2026-12-15 | A minimalist agent preset for DeepSeek Harness that lets the model choose its own steps, work primarily in a shell, and track resource usage after each step. |
| 321 | [mekos2772/dsh-step-compaction](https://github.com/mekos2772/dsh-step-compaction) | 0 | 2026-12-15 | 2026-12-15 | DSH（DeepSeek Harness）插件：每完成 N 个 Agent 步自动压缩上下文，每个会话可单独设置。 |
| 322 | [Mengzeovo/dsh-priority-subagent](https://github.com/Mengzeovo/dsh-priority-subagent) | 0 | 2026-12-15 | 2026-12-15 | Ranked automatic model queue and per-route reasoning effort preferences for DeepSeek Harness PTC subagent delegation |
| 323 | [meowOmeow101/dsh-session-delete-row](https://github.com/meowOmeow101/dsh-session-delete-row) | 0 | 2026-11-13 | 2026-12-15 | DSH Web plugin: a sidebar session-row delete button that previews subagent sessions, logs and running work, then permanently removes them. |
| 324 | [miaoyiming234/dsh-openkodo-usage](https://github.com/miaoyiming234/dsh-openkodo-usage) | 0 | 2026-12-15 | 2026-12-15 | OpenKodo usage chip in the DSH Session title bar: this task's spend in plan credits (with model multipliers) and remaining allowance. |
| 325 | [minghuo/dsh-model-auto-routing](https://github.com/minghuo/dsh-model-auto-routing) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: planner/implementer model auto-routing with cross-provider alias failover |
| 326 | [minjie703-lab/dsh-ledger-tag](https://github.com/minjie703-lab/dsh-ledger-tag) | 0 | 2026-12-15 | 2026-12-15 | Append-only, evidence-verified conclusion ledger for DeepSeek Harness (DSH) — stop AI from relying on voided or out-of-scope conclusions. |
| 327 | [miorin-chan/dsh-atlas-dev](https://github.com/miorin-chan/dsh-atlas-dev) | 0 | 2026-12-08 | 2026-12-15 | Switch installed bundles and aggregate sub-plugins between npm and local workspace checkouts. |
| 328 | [misakadengdeng/DSH-Emotion](https://github.com/misakadengdeng/DSH-Emotion) | 0 | 2026-12-14 | 2026-12-15 | DSH Emotion Engine — 低 Token 情绪表达量化、运行时遥测、长期档案与可选情绪注入插件（DeepSeek Harness） |
| 329 | [misakadengdeng/DSH-Personal-KB](https://github.com/misakadengdeng/DSH-Personal-KB) | 0 | 2026-12-14 | 2026-12-15 | DSH 私人知识库 — 本机双分区私人知识库：kb_lookup / kb_list / kb_add 三个工具 + 设置页 + 自动查词注入 |
| 330 | [Miss-Mr/dsh-deepseek-web-chat](https://github.com/Miss-Mr/dsh-deepseek-web-chat) | 0 | 2026-12-15 | 2026-12-15 | A standalone Chat tab for DeepSeek Harness Desktop that embeds the official DeepSeek web app (chat.deepseek.com). |
| 331 | [mokplp/dsh-bettbox-proxy](https://github.com/mokplp/dsh-bettbox-proxy) | 0 | 2026-12-15 | 2026-12-15 | Fail-closed Bettbox/Mihomo proxy egress for DeepSeek Harness (dsh) |
| 332 | [Mrio233/dsh-channel-balance](https://github.com/Mrio233/dsh-channel-balance) | 0 | 2026-12-13 | 2026-12-15 | Unified DeepSeek Harness balance/quota plugin for OpenCode Go, DeepSeek, and auto-detected Sub2API channels, with model-picker hints and preferred high reasoning effort. |
| 333 | [Mrmydon/dsh-guess](https://github.com/Mrmydon/dsh-guess) | 0 | 2026-12-14 | 2026-12-15 | Next-message prediction for DeepSeek Harness, inspired by Codex's conversation prediction: a model reads your writing profile and recent context, then shows your likely next message as ghost text. Press Tab to accept. |
| 334 | [MrQINbili/dsh-color-picker](https://github.com/MrQINbili/dsh-color-picker) | 0 | 2026-12-11 | 2026-12-15 | 截图取色器：输入框上方弹出取色面板，并可让 Agent 调用 pick_color 读取真实像素色值；支持 macOS、Windows 和 Linux。 |
| 335 | [Musk-fanX/dsh-vbrain](https://github.com/Musk-fanX/dsh-vbrain) | 0 | 2026-12-15 | 2026-12-15 | 杭州灵感向量出品“第二大脑”，让AI成为人的一部分。 |
| 336 | [nana-no-lab/dsh-mode-switch](https://github.com/nana-no-lab/dsh-mode-switch) | 0 | 2026-12-14 | 2026-12-15 | A composer-dock mode switcher for DeepSeek Harness: switch whole sets of workspace skills with one click. |
| 337 | [NanQing233/dsh-winui3-refresh](https://github.com/NanQing233/dsh-winui3-refresh) | 0 | 2026-12-14 | 2026-12-15 | 按 WinUI 3 与 Fluent 2 规范重绘 DeepSeek Harness 页面。 |
| 338 | [NatoliumP/dsh-media-input](https://github.com/NatoliumP/dsh-media-input) | 0 | 2026-12-14 | 2026-12-15 | Direct audio and video input for DeepSeek Harness multimodal GPT and Gemini routes |
| 339 | [neigong-ai/dsh-neigong](https://github.com/neigong-ai/dsh-neigong) | 0 | 2026-11-30 | 2026-12-15 | 内功台 (DSH Neigong) — 企业私有化 AI 智能体系统：零改源码接入传统 ERP/费控/CRM，单二进制纯离线可部署，密钥不出内网。Enterprise private AI agent system connecting every legacy system. |
| 340 | [NekogamiJam/dsh-responses-persistent](https://github.com/NekogamiJam/dsh-responses-persistent) | 0 | 2026-12-14 | 2026-12-15 | Codex-style Persistent reasoning for OpenAI Responses models in DeepSeek Harness · 为 DSH 添加持续推理档位与本地时间预算 |
| 341 | [Nicelife1450/dsh-modulo](https://github.com/Nicelife1450/dsh-modulo) | 0 | 2026-11-27 | 2026-12-15 | Draw project architecture in DeepSeek Harness chats and explore dependencies down to the source file. |
| 342 | [Nick-Hogo/dsh-prompt-hub](https://github.com/Nick-Hogo/dsh-prompt-hub) | 0 | 2026-11-10 | 2026-12-15 | DSH Prompt Hub: manage global and per-workspace system prompt rules with community Hub subscription, live preview, and hot reload. |
| 343 | [nickils/ApiPLUS](https://github.com/nickils/ApiPLUS) | 0 | 2026-12-15 | 2026-12-15 | Several API keys per provider for DeepSeek Harness, with transparent failover and quota-window recovery. |
| 344 | [NyachiQWQ/dsh-typewriter-blip](https://github.com/NyachiQWQ/dsh-typewriter-blip) | 0 | 2026-10-09 | 2026-12-15 | Speech blips while the assistant's answer streams - audible even when the window is in the background; swappable voices, or shape your own. |
| 345 | [ocren0/dsh-llm-deveco](https://github.com/ocren0/dsh-llm-deveco) | 0 | 2026-12-15 | 2026-12-15 | Use DevEco Code (Huawei) free models inside DeepSeek Harness: hosts the DevEco OAuth proxy and registers the deveco-code provider. |
| 346 | [OctKwong30/dsh-session-work-title](https://github.com/OctKwong30/dsh-session-work-title) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness 插件：按整段会话工作（用户请求、助手进展、工具调用、待办）总结侧边栏标题，Web GUI 提供 Retitle 按钮。 |
| 347 | [odysseykernelt/project-convergence](https://github.com/odysseykernelt/project-convergence) | 0 | 2026-10-25 | 2026-12-15 | Agent Memory project. The heart of it is runtime/ and coc_pc_napcat.py.Remembers, looks back by time, and keeps experience, core memory, and notes that trace back to their source. |
| 348 | [onefeedapi/dsh-onefeedapi](https://github.com/onefeedapi/dsh-onefeedapi) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness connector for OneFeedAPI public social data with per-call USD caps |
| 349 | [openfilebot/openfilebot](https://github.com/openfilebot/openfilebot) | 0 | 2026-08-19 | 2026-12-15 | web3 extensions for the deepseek harness where everything is a plugin |
| 350 | [osman3n/dsh-plan-graph](https://github.com/osman3n/dsh-plan-graph) | 0 | 2026-12-04 | 2026-12-15 | An editable plan graph for DeepSeek Harness: the agent plans as a flowchart, the host refuses moves the flowchart does not allow, and you can rewire the plan while the work is running. |
| 351 | [owenzhao/dsh-plugin-composer-enter](https://github.com/owenzhao/dsh-plugin-composer-enter) | 0 | 2026-12-14 | 2026-12-15 | Composer key policy for DeepSeek Harness: a bare Enter inserts a line break, Cmd/Ctrl+Enter sends. |
| 352 | [owenzhao/dsh-plugin-desktop-notify](https://github.com/owenzhao/dsh-plugin-desktop-notify) | 0 | 2026-10-17 | 2026-12-15 | Desktop notifications for DeepSeek Harness: turn finished, question asked, approval waiting — click to jump back to the conversation. |
| 353 | [owenzhao/dsh-plugin-minimax-usage](https://github.com/owenzhao/dsh-plugin-minimax-usage) | 0 | 2026-12-14 | 2026-12-15 | MiniMax 用量徽章：在 DSH 输入框的模型名旁显示 5 小时限额与周限额，点开看明细。 |
| 354 | [owenzhao/dsh-plugin-model-quick-select](https://github.com/owenzhao/dsh-plugin-model-quick-select) | 0 | 2026-12-09 | 2026-12-15 | Composer model menu for DeepSeek Harness with pinned and frequently-used sections on top, and model switches that keep the reasoning effort you last chose. |
| 355 | [owenzhao/dsh-plugin-reply-language](https://github.com/owenzhao/dsh-plugin-reply-language) | 0 | 2026-12-09 | 2026-12-15 | Reply language follows the interface language: the 语言 preference in Settings also governs what the model writes, not only the interface copy. |
| 356 | [ozcoco/dsh-avatar-viewer](https://github.com/ozcoco/dsh-avatar-viewer) | 0 | 2026-12-15 | 2026-12-15 | Preview GLB / VRM / FBX 3D models in the DeepSeek Harness sidebar (Three.js + @pixiv/three-vrm) |
| 357 | [PAGITYNEMO/dsh-brep](https://github.com/PAGITYNEMO/dsh-brep) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: direct OpenCASCADE exact B-rep kernel for solids, topology, Booleans, fillets, sections, distances and CAD exchange. |
| 358 | [PAGITYNEMO/dsh-fit](https://github.com/PAGITYNEMO/dsh-fit) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: exact B-rep assembly measurements - feature parameters, clearance witnesses, interference volume and point classification. |
| 359 | [PAGITYNEMO/dsh-mech](https://github.com/PAGITYNEMO/dsh-mech) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: SE(3) rigid-body mechanism kernel with screw/wrench Jacobian rank, DOF, modes, quaternion solve and numerical conflict core. |
| 360 | [PAGITYNEMO/dsh-ops-surface](https://github.com/PAGITYNEMO/dsh-ops-surface) | 0 | 2026-12-15 | 2026-12-15 | DSH file tool surface: five ops_* tools, 464 wire tokens, just-in-time constraints. MIT. |
| 361 | [PAGITYNEMO/dsh-pdf-reader](https://github.com/PAGITYNEMO/dsh-pdf-reader) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: page-ranged PDF text extraction with outlines, bounded output, and Chinese/English OCR. |
| 362 | [PAGITYNEMO/dsh-rigid](https://github.com/PAGITYNEMO/dsh-rigid) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: first-order 3D constraint/Jacobian kernel with analytic rank and DOF, infinitesimal modes, solve and numerical conflict core. |
| 363 | [PAGITYNEMO/dsh-topopt](https://github.com/PAGITYNEMO/dsh-topopt) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: 2-D SIMP topology optimization with FEA, density previews, threshold STL and independent verification metrics. |
| 364 | [PandaHYY/dsh-snowdown-theme](https://github.com/PandaHYY/dsh-snowdown-theme) | 0 | 2026-12-15 | 2026-12-15 | Snowdown theme for DeepSeek Harness: falling snow, a small winter scene, and snow-topped bubbles. |
| 365 | [pdkst/dsh-memory-tree](https://github.com/pdkst/dsh-memory-tree) | 0 | 2026-12-12 | 2026-12-15 | Trigger-based memory for DeepSeek Harness: memories fire when you act, not when the session starts. |
| 366 | [peng6yu/dsh-game-mode](https://github.com/peng6yu/dsh-game-mode) | 0 | 2026-12-15 | 2026-12-15 | A game-pass agent preset for DeepSeek Harness: PTC code mode + a build, playtest and ship loop for single-file browser games. |
| 367 | [peng6yu/dsh-motion-mode](https://github.com/peng6yu/dsh-motion-mode) | 0 | 2026-12-14 | 2026-12-15 | Motion-direction agent preset for DeepSeek Harness — 119 directions, 104 OpenMotion cards, a plan checker, an MP4 renderer, and a frame-by-frame look pass. |
| 368 | [PerpetualAgony/dsh-continual-habbit](https://github.com/PerpetualAgony/dsh-continual-habbit) | 0 | 2026-12-14 | 2026-12-15 | Cross-session continuity for DeepSeek Harness: auto-inject the most recent session activity in this workspace at session start. |
| 369 | [PerryLink/dsh-audit-log](https://github.com/PerryLink/dsh-audit-log) | 0 | 2026-12-14 | 2026-12-15 | Local hash-chained audit log for DeepSeek Harness: append, verify, export, tail. Community plugin, not affiliated with DeepSeek. |
| 370 | [PerryLink/dsh-fin-statement](https://github.com/PerryLink/dsh-fin-statement) | 0 | 2026-12-14 | 2026-12-15 | Deterministic three-statement arithmetic reconciliation and workpaper for DeepSeek Harness. Community plugin, not affiliated with DeepSeek. |
| 371 | [PerryLink/dsh-insurance-claim](https://github.com/PerryLink/dsh-insurance-claim) | 0 | 2026-12-14 | 2026-12-15 | Narrow insurance claim/DRG-DIP arithmetic and consistency checker for DeepSeek Harness. Community plugin, not affiliated with DeepSeek. |
| 372 | [PerryLink/dsh-review-inbox](https://github.com/PerryLink/dsh-review-inbox) | 0 | 2026-12-14 | 2026-12-15 | Narrow local human-exception queue for DeepSeek Harness auto-review/permission-rules. Community plugin, not affiliated with DeepSeek. |
| 373 | [PerryLink/dsh-sanctions](https://github.com/PerryLink/dsh-sanctions) | 0 | 2026-12-14 | 2026-12-15 | Narrow sanctions name-screening precheck with normalization and audit trail for DeepSeek Harness. Community plugin, not affiliated with DeepSeek. |
| 374 | [PerryLink/plugin-advisory-db](https://github.com/PerryLink/plugin-advisory-db) | 0 | 2026-12-14 | 2026-12-15 | Advisory schema, fixtures and CLI preview for DeepSeek Harness plugins. No public feed; not a vulnerability database. |
| 375 | [phoenixlucky/dsh-character-presets](https://github.com/phoenixlucky/dsh-character-presets) | 0 | 2026-10-30 | 2026-12-15 | A bundle of 12 character presets for DeepSeek Harness Web profiles, with icons for finance, research, strategy, ecommerce, and everyday assistance. |
| 376 | [phoenixlucky/dsh-plugin-manager-wj](https://github.com/phoenixlucky/dsh-plugin-manager-wj) | 0 | 2026-10-30 | 2026-12-15 | Read-only DeepSeek Harness Web plugin for inspecting runtime tool and MCP server registrations. |
| 377 | [phoenixlucky/dsh-skills-wj](https://github.com/phoenixlucky/dsh-skills-wj) | 0 | 2026-11-18 | 2026-12-15 | WJ 武库：21 个版本化 DeepSeek Harness skill（official 目录 14 + skills 7：zuowang / chrome-extensions / modern-web-guidance / mcp-builder / webapp-testing / frontend-design / pdf）。整仓即一个 DSH bundle，可 npm 安装。 |
| 378 | [pliqiang/dsh-drift-guard](https://github.com/pliqiang/dsh-drift-guard) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness plugin: dsh-drift-guard |
| 379 | [pliqiang/dsh-session-branch-tree](https://github.com/pliqiang/dsh-session-branch-tree) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness plugin: dsh-session-branch-tree |
| 380 | [pliqiang/dsh-workspace-organizer](https://github.com/pliqiang/dsh-workspace-organizer) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness plugin: dsh-workspace-organizer |
| 381 | [Qian0318/dsh-qq-notice](https://github.com/Qian0318/dsh-qq-notice) | 0 | 2026-11-23 | 2026-12-15 | DSH基于QQ机器人的通知插件 |
| 382 | [qiling12138/dsh-modelbadge](https://github.com/qiling12138/dsh-modelbadge) | 0 | 2026-12-11 | 2026-12-15 | DSH 会话模型标识插件 |
| 383 | [qixiaev123/dsh-usage-charts](https://github.com/qixiaev123/dsh-usage-charts) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness usage statistics panel: multi-window token usage, stacked-bar &amp; line charts, 52-week heatmap, per-model/session/workspace/tool rankings, drill-down, and peak/off-peak cost estimates. |
| 384 | [QsmyHyly/dsh-self-thinking-effort](https://github.com/QsmyHyly/dsh-self-thinking-effort) | 0 | 2026-12-14 | 2026-12-15 | DSH plugin: let the agent set its own thinking effort per conversation, with auto-recovery from missing-thinking errors. |
| 385 | [Qubit-Fernand/dsh-add-to-conversation](https://github.com/Qubit-Fernand/dsh-add-to-conversation) | 0 | 2026-12-15 | 2026-12-15 | Select text in a DeepSeek Harness reply to quote it into the composer and follow up. 划词追问 plugin for DSH. |
| 386 | [que2333/dsh-powertools](https://github.com/que2333/dsh-powertools) | 0 | 2026-10-27 | 2026-12-15 | Codex-style agent features and configuration for DeepSeek Harness |
| 387 | [ran041230explorer-create/dsh-community-radar](https://github.com/ran041230explorer-create/dsh-community-radar) | 0 | 2026-12-15 | 2026-12-15 | Community radar for DSH operators: collect the Show Your Plugins! category and the dsh-plugin topic, score them, verify candidate repos, and draft the post that gets a good plugin seen. |
| 388 | [rawmemory/raw-memory-plugins](https://github.com/rawmemory/raw-memory-plugins) | 0 | 2026-12-14 | 2026-12-15 | Official local-first personal memory plugin for Claude Code, Antigravity, OpenAI Codex, Cursor, Gemini CLI, and DeepSeek Harness — zero telemetry, zero startup hooks. |
| 389 | [Real-WangLe/dsh-WikiBrain](https://github.com/Real-WangLe/dsh-WikiBrain) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness插件。把资料编译成互链、可审计的 Markdown 知识库（LLM Wiki / OKF）：3D 知识星图、三套配色与调色盘、带引用的 AI 问答、人工复核与冲突标记。 |
| 390 | [ricardo-teixeira-9/dsh-subagent-antigravity](https://github.com/ricardo-teixeira-9/dsh-subagent-antigravity) | 0 | 2026-12-10 | 2026-12-15 | DSH plugin: delegate tasks to Google Antigravity (agy CLI) as an external subagent, with a pre-delegation quota gate. |
| 391 | [Rndlab/live-subscriber](https://github.com/Rndlab/live-subscriber) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness plugin demo: follow Bilibili creators, sync uploads, use Bilibili subtitles and summarize livestream replays into daily reports with the current DSH default model. |
| 392 | [rongkou/dsh-pet-plus](https://github.com/rongkou/dsh-pet-plus) | 0 | 2026-12-14 | 2026-12-15 | dsh-pet-plus: 会说话的桌宠（DeepSeek Harness 插件） |
| 393 | [roomfull/dsh-crypto-assistant](https://github.com/roomfull/dsh-crypto-assistant) | 0 | 2026-12-14 | 2026-12-15 | 在 DSH 侧栏与对话中看盘、量化研究与安全拟单：免登录直连现货/永续实时流、SMC 聪明钱结构、四维评分与本机 SQLite 历史回测，内置 19 个对话工具与本人确认交易护栏 |
| 394 | [RUSampson/sketch-mcp-dsh-bundle](https://github.com/RUSampson/sketch-mcp-dsh-bundle) | 0 | 2026-12-14 | 2026-12-15 | Sketch MCP bundle for Deepseek Harness |
| 395 | [rzakbrodalko/dsh-mail-plugin](https://github.com/rzakbrodalko/dsh-mail-plugin) | 0 | 2026-11-12 | 2026-12-15 | DeepSeek Harness Mail Plugin |
| 396 | [sailoumili/dsh-docknote](https://github.com/sailoumili/dsh-docknote) | 0 | 2026-12-15 | 2026-12-15 | 随手记：DeepSeek Harness 轻量级笔记插件，支持每日笔记、对话笔记、待办清单、图片粘贴、侧栏停靠与浮动小窗。DockNote: A lightweight note-taking plugin for DeepSeek Harness with daily notes, conversation notes, to-do lists, image pasting, sidebar docking and floating windows. |
| 397 | [SakuraYH1080/dsh-quick-restart-macos](https://github.com/SakuraYH1080/dsh-quick-restart-macos) | 0 | 2026-12-14 | 2026-12-15 | Quick Restart for DSH Desktop (macOS): a session-header power button that cancels running turns, lets the composer save its draft and relaunches the app. |
| 398 | [Samuel-Shao/dsh-network-proxy](https://github.com/Samuel-Shao/dsh-network-proxy) | 0 | 2026-12-15 | 2026-12-15 | Select how DeepSeek Harness reaches the network on Windows: direct, a manual proxy server, or the Windows system proxy. Edit in Settings and apply without restarting. |
| 399 | [SangonomiyaSomi/dsh-desktop-power-menu](https://github.com/SangonomiyaSomi/dsh-desktop-power-menu) | 0 | 2026-12-14 | 2026-12-15 | Desktop power menu for DeepSeek Harness: refresh, close, and restart DSH from the lower-left sidebar. |
| 400 | [savebees/dsh-hide-session-time](https://github.com/savebees/dsh-hide-session-time) | 0 | 2026-12-15 | 2026-12-15 | Hide timestamps at the end of DeepSeek Harness sidebar session rows. 隐藏侧栏会话行末尾时间。 |
| 401 | [Saxon-Zeng/dsh-nav-tree](https://github.com/Saxon-Zeng/dsh-nav-tree) | 0 | 2026-12-14 | 2026-12-15 | DSH 侧栏导航树 ＋ 侧栏会话管理：把左栏「工作区 + 会话」平铺列表换成可折叠/可分组/可拖拽/可搜索的导航树，并补齐会话重命名、归档、置顶、打开工作区文件夹；零依赖、无构建步骤。 Sidebar navigation tree and session manager for DeepSeek Harness (DSH). |
| 402 | [schicker108/dsh-model-picker](https://github.com/schicker108/dsh-model-picker) | 0 | 2026-12-14 | 2026-12-15 | Centered two-step model picker for DeepSeek Harness: choose a provider first, then models with descriptions, prices, context, benchmark rank and local-model details. |
| 403 | [Seduce0068/dsh-gitbash-win](https://github.com/Seduce0068/dsh-gitbash-win) | 0 | 2026-11-10 | 2026-12-15 | DSH plugin: use Git for Windows bash as the agent shell on Windows. Additive: the official PowerShell executor and tools stay intact. |
| 404 | [Sentryea/dsh-message-controller](https://github.com/Sentryea/dsh-message-controller) | 0 | 2026-11-18 | 2026-12-15 | Same-session message editing plus Codex-style composer controls for DeepSeek Harness |
| 405 | [Seraph310/dsh-reply-source](https://github.com/Seraph310/dsh-reply-source) | 0 | 2026-12-14 | 2026-12-15 | 回复模型来源 · Show the provider and model behind each DeepSeek Harness reply on Desktop and Web. |
| 406 | [shen866/dsh-browser-annotate](https://github.com/shen866/dsh-browser-annotate) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness 桌面版浏览器标注插件，支持元素选取、CSS 实时预览，以及将样式改动、评论和截图加入会话草稿。 |
| 407 | [Sherlockpeng4869/dsh-sherlock-desk-pet](https://github.com/Sherlockpeng4869/dsh-sherlock-desk-pet) | 0 | 2026-12-15 | 2026-12-15 | Sherlock Desk Pet for DeepSeek Harness — a tweed-clad desktop companion with a composer dock. |
| 408 | [shijinke114514/dsh-tool-budget](https://github.com/shijinke114514/dsh-tool-budget) | 0 | 2026-12-14 | 2026-12-15 | Hides the tool groups a task does not need and picks a reasoning effort per request, so unused tool schemas stop costing prompt tokens. 69% average reduction measured over 20 representative tasks. |
| 409 | [shijun537/dsh-noto-sans-jp-font](https://github.com/shijun537/dsh-noto-sans-jp-font) | 0 | 2026-12-15 | 2026-12-15 | Noto Sans JP を同梱し、DeepSeek Harness の Web UI に追加設定なしで適用するプラグインです。OS へのフォントインストールは不要です。 |
| 410 | [shirasuazusa24-cyber/DeepSeek-Harness-Simple-Personalization](https://github.com/shirasuazusa24-cyber/DeepSeek-Harness-Simple-Personalization) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 个性化插件：壁纸、界面配色、工作区、输入框、分区字体与文字投影 |
| 411 | [shuchun315/xuanzhi-ink](https://github.com/shuchun315/xuanzhi-ink) | 0 | 2026-12-15 | 2026-12-15 | 宣纸墨韵 · 宣纸皮肤（Xuan Paper Skin · Xuanzhi Ink）— DeepSeek Harness 的双模式宣纸皮肤；四款底纹，纸纹显隐与色彩浓淡可调。 |
| 412 | [Shuifa0422/dsh-todo-guard](https://github.com/Shuifa0422/dsh-todo-guard) | 0 | 2026-12-14 | 2026-12-15 | Keeps an agent's DSH todo list truthful in real time: compaction-surviving rule, stale-list reminders, and turn-stop reconciliation. |
| 413 | [SiranC0913/dsh-ctrl-enter-send](https://github.com/SiranC0913/dsh-ctrl-enter-send) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness plugin: send prompts with Ctrl + Enter and insert line breaks with Enter or Shift + Enter, with a dedicated General Settings toggle and Lucide icon. |
| 414 | [SiranC0913/siran-dsh-desktop-restart](https://github.com/SiranC0913/siran-dsh-desktop-restart) | 0 | 2026-12-14 | 2026-12-15 | Restart commands for DeepSeek Harness Desktop: adds native restart entries to the Windows system tray and Application menu, with clean relaunch and automatic re-patching after updates. |
| 415 | [skillre/dsh-plugin-media-collection-board](https://github.com/skillre/dsh-plugin-media-collection-board) | 0 | 2026-12-14 | 2026-12-15 | 自媒体收藏看板：把社媒收藏变成 DSH 里可阅读、可检索、可归类的个人资料库 |
| 416 | [SocratesMing/dsh-plugin-auto-update](https://github.com/SocratesMing/dsh-plugin-auto-update) | 0 | 2026-12-15 | 2026-12-15 | Automatically updates installed DeepSeek Harness profile plugins, with a configurable check frequency. |
| 417 | [solo-code-com/barnacle](https://github.com/solo-code-com/barnacle) | 0 | 2026-12-15 | 2026-12-15 | Barnacle: brings \[CC\]'s agent-harness power to DSH — the Solo-Code Harness port with governance, routing, review, handoff, and skills as a native plugin |
| 418 | [songgan666/dsh-notify-on-complete](https://github.com/songgan666/dsh-notify-on-complete) | 0 | 2026-12-14 | 2026-12-15 | Desktop notifications for DeepSeek Harness (dsh) — run completion, questions, approvals. Zero-dependency Cordis plugin. \| dsh 桌面通知插件 |
| 419 | [sparkjokerben/dsh-codex](https://github.com/sparkjokerben/dsh-codex) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness plugin: a Codex-style coding preset with code-mode tool orchestration and collaboration. |
| 420 | [Sprinkler126/dsh-manuscript-desk](https://github.com/Sprinkler126/dsh-manuscript-desk) | 0 | 2026-12-15 | 2026-12-15 | Manuscript review workbench for DeepSeek Harness: Markdown vault, kanban board, reviewers, scheduled email organization and agent tools. |
| 421 | [starryexplorer91-spec/dsh-margin-notes](https://github.com/starryexplorer91-spec/dsh-margin-notes) | 0 | 2026-12-15 | 2026-12-15 | Select text in DeepSeek Harness documents, code, or chats and get replies right beside each passage. Review several notes at once, follow up with another agent, and compare Git changes. Available in eight languages. |
| 422 | [starwalkingzhou/dsh-card-notify](https://github.com/starwalkingzhou/dsh-card-notify) | 0 | 2026-12-15 | 2026-12-15 | Self-drawn reminder cards for DeepSeek Harness (Windows): turn finished, run failed, question or approval waiting - an always-on-top corner card instead of a Windows toast |
| 423 | [stevenup/dsh-session-manager](https://github.com/stevenup/dsh-session-manager) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness plugin: Session manager panel and permanent session deletion |
| 424 | [stoneyhoo/dsh-smart-voice](https://github.com/stoneyhoo/dsh-smart-voice) | 0 | 2026-12-14 | 2026-12-15 | DSH 常开语音助手：免唤醒对话、声纹过滤、任务实时播报、语音下令 |
| 425 | [Streamer-TP-Meteor/dsh-release-age](https://github.com/Streamer-TP-Meteor/dsh-release-age) | 0 | 2026-12-15 | 2026-12-15 | Show pnpm's minimumReleaseAge window on the DeepSeek Harness Plugins page: which update is installable now and how long the rest must wait. |
| 426 | [strong-1024/dhi-ppt-style](https://github.com/strong-1024/dhi-ppt-style) | 0 | 2026-12-15 | 2026-12-15 | 大连重工（DHI）政务汇报 PPT 风格包：23 版式原生直出引擎 + 5 套汇报剧本 |
| 427 | [studen-art/dsh-plugin-vitality](https://github.com/studen-art/dsh-plugin-vitality) | 0 | 2026-12-14 | 2026-12-15 | Read-only DeepSeek Harness sidebar dashboard for plugin health, update frequency, and five-tier activity views. |
| 428 | [suger93c-sudo/dsh-rental-advisor](https://github.com/suger93c-sudo/dsh-rental-advisor) | 0 | 2026-12-14 | 2026-12-15 | 北京租房推荐插件 for DeepSeek Harness：默认免费估算通勤时间，严格按指定小区、预算与有证据的条件筛选，展示真实房源图片，支持看图核验与对话反馈重搜。 |
| 429 | [Summer-Ever/DSH-Plugin](https://github.com/Summer-Ever/DSH-Plugin) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness 的 AI Web 开发桥：本地组件开发、SDK、诊断与原生插件接入 |
| 430 | [sxie19300-create/dsh-memory-harvester](https://github.com/sxie19300-create/dsh-memory-harvester) | 0 | 2026-12-15 | 2026-12-15 | Companion memory harvester for DeepSeek Harness: offline session scanning, deterministic harvesting and opt-in remote extraction with hard budgets. |
| 431 | [Talk1ng666/dsh-profile-doctor](https://github.com/Talk1ng666/dsh-profile-doctor) | 0 | 2026-12-14 | 2026-12-15 | Read-only health check for the active DeepSeek Harness (DSH) profile: bundles, compatibility, unmounted dependencies, stale or duplicate patches. |
| 432 | [Td0000000/dsh-preset-editor](https://github.com/Td0000000/dsh-preset-editor) | 0 | 2026-09-06 | 2026-12-15 | Visual preset editor for DeepSeek Harness (DSH): main &amp; hidden subagent-only presets, fixed subagent teams with shared task board &amp; inline prompts, prefill, model bindings &amp; folder defaults |
| 433 | [TianXie2026/dsh-image-gen](https://github.com/TianXie2026/dsh-image-gen) | 0 | 2026-11-17 | 2026-12-15 | DSH 画图插件：侧栏「画图 / 图库」双页 + 文生图 / 图生图（可上传或拖拽参考图）+ 统一查看器（缩放 / 下载 / 打开文件夹）+ 多 API 来源（DPAPI 加密密钥）+ 提示词优化 + 对话工具 image_gen |
| 434 | [tianxuezhiyuan/dsh-media-atelier](https://github.com/tianxuezhiyuan/dsh-media-atelier) | 0 | 2026-12-14 | 2026-12-15 | DSH的生图生视频工作台，自用 |
| 435 | [TNJ2026/dsh-plugin-agent-plus](https://github.com/TNJ2026/dsh-plugin-agent-plus) | 0 | 2026-12-12 | 2026-12-15 | Agent Plus is an all-in-one plugin for DeepSeek Harness (DSH), featuring long-term memory, personalized context, skill learning, on-demand tool discovery, multi-agent collaboration, task scheduling, IM integration, and training data export. |
| 436 | [tom-cat-mao/dsh-sol-pi](https://github.com/tom-cat-mao/dsh-sol-pi) | 0 | 2026-12-14 | 2026-12-15 | SoL-Pi efficiency mechanisms (Action Fusion, Observation Pack, Evidence-Preserving Reducer, Online Context Compact) for DeepSeek Harness |
| 437 | [tony92921/dsh-webchat-bridge-plus](https://github.com/tony92921/dsh-webchat-bridge-plus) | 0 | 2026-12-14 | 2026-12-15 | DSH 网页聊天桥增强版：官方网页聊天、历史采集、直接导入原生工作会话上下文 |
| 438 | [twstt/dsh-anchored-lite](https://github.com/twstt/dsh-anchored-lite) | 0 | 2026-12-14 | 2026-12-15 | Anchored first-request agent preset for DeepSeek Harness: shell + read on turn one, full catalog after the first tool call. |
| 439 | [undsh/dsh-client-hoist](https://github.com/undsh/dsh-client-hoist) | 0 | 2026-12-03 | 2026-12-15 | 分离客户端插件，并使不同插件只加载一份依赖副本 \| Separate client plugins and load only one dependent copy for each plugin |
| 440 | [undsh/dsh-elysia](https://github.com/undsh/dsh-elysia) | 0 | 2026-10-09 | 2026-12-15 | ✨ 为 DSH 插件 host 集成 Elysia：注重开发体验与类型安全，以 schema 驱动请求验证和类型推导。\| Integrate Elysia into the DSH plugin host: ergonomic and type-safe, with schema-driven request validation and type inference. |
| 441 | [undsh/dsh-h3](https://github.com/undsh/dsh-h3) | 0 | 2026-10-08 | 2026-12-15 | ⚡️ 为 DSH 插件 host 集成轻量级 H(TTP) 框架 h3，兼具高性能与跨平台可移植性。\| Integrate the lightweight H (TTP) framework h3 for the DSH plugin host, which combines high performance and cross platform portability. |
| 442 | [undsh/dsh-hono](https://github.com/undsh/dsh-hono) | 0 | 2026-10-09 | 2026-12-15 | 🔥 为 DSH 插件 host 集成 Hono：轻量快速、基于 Web 标准，拥有丰富的中间件生态。\| Integrate Hono into the DSH plugin host: fast, lightweight, built on Web Standards, with a rich middleware ecosystem. |
| 443 | [unknow-user-0/dsh-yulink-wecomebot](https://github.com/unknow-user-0/dsh-yulink-wecomebot) | 0 | 2026-12-14 | 2026-12-15 | 一只住在企业微信里的 AI 同事：dsh-yulink-wecomebot |
| 444 | [Viper3Bytes/dsh-codegraph-plugs](https://github.com/Viper3Bytes/dsh-codegraph-plugs) | 0 | 2026-11-19 | 2026-12-15 | introducing compatibility for the open-source indexing tool CodeGraph into dsh |
| 445 | [vitcourse/dsh-retro-bauhaus](https://github.com/vitcourse/dsh-retro-bauhaus) | 0 | 2026-12-15 | 2026-12-15 | dsh-retro-bauhaus-0.1.0 |
| 446 | [vntoshkv/opencode-go-limits-dsh](https://github.com/vntoshkv/opencode-go-limits-dsh) | 0 | 2026-12-09 | 2026-12-15 | OpenCode Go subscription limits plugin for DeepSeek Harness |
| 447 | [WaiGe666/dsh-collab-hub](https://github.com/WaiGe666/dsh-collab-hub) | 0 | 2026-12-15 | 2026-12-15 | collab-hub：DeepSeek Harness 插件：Studio 名册桥接 AgentTeams，配置化流水线、人工审核、任务看板同步。 |
| 448 | [wangzz719/dsh-tui-workspace-panels](https://github.com/wangzz719/dsh-tui-workspace-panels) | 0 | 2026-12-15 | 2026-12-15 | Read-only Files and Changes side panels for dsh-tui 0.20.2, Panel API 1. The plugin uses the host React and UI components, without importing private UI modules or bundling React/Ink. |
| 449 | [wanlte/dsh-prompt-workbench](https://github.com/wanlte/dsh-prompt-workbench) | 0 | 2026-12-14 | 2026-12-15 | Adds a Prompt workbench inside the message composer of DeepSeek Harness: one click rewrites the draft with the session's selected model and recommends matching skills, plugins, and plugin-market entries. Nothing is sent or installed automatically. |
| 450 | [Watermelcn/dsh-long-term-memory](https://github.com/Watermelcn/dsh-long-term-memory) | 0 | 2026-11-30 | 2026-12-15 | Cross-session long-term memory for DeepSeek Harness - local bge-m3 embeddings + SQLite, no external memory service |
| 451 | [wenhuang2333/liwenscip-dsh](https://github.com/wenhuang2333/liwenscip-dsh) | 0 | 2026-12-14 | 2026-12-15 | SCIP-backed repository semantic graph, denoised IDF-PPR RepoMap and incremental MoonBit code intelligence plugin for DeepSeek Harness (dsh). |
| 452 | [whb1534347091-netizen/dsh-official-batch-updater](https://github.com/whb1534347091-netizen/dsh-official-batch-updater) | 0 | 2026-12-15 | 2026-12-15 | 在 DeepSeek Harness 官方插件页「刷新」旁添加「一键更新」按钮，支持勾选批量更新 \| Selectable one-click batch updater beside Refresh on DSH's official Plugins page |
| 453 | [whenjun/dsh-multi-window-panel](https://github.com/whenjun/dsh-multi-window-panel) | 0 | 2026-12-14 | 2026-12-15 | Open any DSH (DeepSeek Harness) conversation in its own native window, and manage every open window from one sidebar panel. |
| 454 | [WilShi/dsh-syspulse](https://github.com/WilShi/dsh-syspulse) | 0 | 2026-12-12 | 2026-12-15 | Argus Windows task manager integration for DeepSeek Harness: in-DSH system panel, agent diagnostics via official Argus MCP, confirmation-gated operations |
| 455 | [winlin926/mobile-review](https://github.com/winlin926/mobile-review) | 0 | 2026-12-13 | 2026-12-15 | Real-device localhost preview with mobile annotations over MCP |
| 456 | [withsakana/dsh-usage-info](https://github.com/withsakana/dsh-usage-info) | 0 | 2026-12-15 | 2026-12-15 | 原生融入 DSH 的用量与余额助手：真实会话 usage 与成本统计、余额卡片、跟随余额的预算、峰谷倒计时、行内本轮消耗、完成提示音和 CSV/JSON 导出。 |
| 457 | [WoodMind/dsh-daily-journal](https://github.com/WoodMind/dsh-daily-journal) | 0 | 2026-12-14 | 2026-12-15 | Daily report for DeepSeek Harness: sessions, turns, tool calls, changed files and commits, shown in a right-sidebar tab. |
| 458 | [Woshidawenxi/MemoSwitch](https://github.com/Woshidawenxi/MemoSwitch) | 0 | 2026-12-15 | 2026-12-15 | Switch AI without starting over. Archive ChatGPT conversations, agent logs and app context locally. Carry reviewed memories to a new assistant or build a source-linked LLM Wiki. Noncommercial. |
| 459 | [wpf19940531/dsh-minimax-mcode](https://github.com/wpf19940531/dsh-minimax-mcode) | 0 | 2026-12-15 | 2026-12-15 | Unofficial DeepSeek Harness plugin: MiniMax MCode OAuth device-flow sign-in, subscription quota display, and provider models. |
| 460 | [wphhyan/dsh-rich-ui-next](https://github.com/wphhyan/dsh-rich-ui-next) | 0 | 2026-12-14 | 2026-12-15 | DSH 0.3+ compatible Rich UI plugin for DeepSeek Harness (fork of kyoukisu/dsh-rich-ui) |
| 461 | [Wuqiu-Ying/dsh-sculta-3d](https://github.com/Wuqiu-Ying/dsh-sculta-3d) | 0 | 2026-12-14 | 2026-12-15 | 基于Sculta对DeepSeek Harness开发的插件，这个插件支持在DSH上使用Sculta /A plugin developed for DeepSeek Harness based on Sculta, enabling Sculta to be used within DSH |
| 462 | [Wuxie233/dsh-plugin-agent-teams](https://github.com/Wuxie233/dsh-plugin-agent-teams) | 0 | 2026-08-15 | 2026-12-15 | Multi-agent team coordination and task management for DeepSeek Harness. |
| 463 | [Wuxie233/dsh-plugin-busy-enter-steer](https://github.com/Wuxie233/dsh-plugin-busy-enter-steer) | 0 | 2026-08-18 | 2026-12-15 | \[Retired\] Busy-state Enter steering plugin for DeepSeek Harness. |
| 464 | [Wuxie233/dsh-plugin-enter-newline](https://github.com/Wuxie233/dsh-plugin-enter-newline) | 0 | 2026-08-14 | 2026-12-15 | \[Retired\] Enter-to-newline input plugin for DeepSeek Harness. |
| 465 | [Wuxie233/dsh-plugin-model-capabilities](https://github.com/Wuxie233/dsh-plugin-model-capabilities) | 0 | 2026-08-15 | 2026-12-15 | Model capability declarations for DeepSeek Harness. |
| 466 | [Wuxie233/dsh-plugin-restart-continue](https://github.com/Wuxie233/dsh-plugin-restart-continue) | 0 | 2026-08-21 | 2026-12-15 | Resume interrupted DeepSeek Harness tasks after a restart. |
| 467 | [Wuxie233/dsh-plugin-session-rehome](https://github.com/Wuxie233/dsh-plugin-session-rehome) | 0 | 2026-08-19 | 2026-12-15 | Move DeepSeek Harness sessions between workspaces. |
| 468 | [Wuxie233/dsh-plugin-session-title](https://github.com/Wuxie233/dsh-plugin-session-title) | 0 | 2026-08-22 | 2026-12-15 | Automatic session title generation for DeepSeek Harness. |
| 469 | [Wuxie233/dsh-plugin-skill-router](https://github.com/Wuxie233/dsh-plugin-skill-router) | 0 | 2026-08-14 | 2026-12-15 | \[Retired\] Skill routing plugin for DeepSeek Harness. |
| 470 | [wuxinTLH/dsh-cubism](https://github.com/wuxinTLH/dsh-cubism) | 0 | 2026-12-14 | 2026-12-15 | Live2D Cubism Editor tools for DeepSeek Harness |
| 471 | [X3304/dsh-plugin-doctor](https://github.com/X3304/dsh-plugin-doctor) | 0 | 2026-12-15 | 2026-12-15 | Offline conformance checks for DeepSeek Harness plugins — dsh manifest, cordis patch, peer contracts, icon and the exact npm publish file set. |
| 472 | [xia-shangzhou/dsh-pet-remielle](https://github.com/xia-shangzhou/dsh-pet-remielle) | 0 | 2026-12-15 | 2026-12-15 | 小蕾米桌宠（remielle-codex-pet 移植）：DSH Web GUI 浮层桌宠，可拖动、按方向播放动画、随会话状态切换动作 |
| 473 | [xiaofang1998/dsh-automation-run-settings](https://github.com/xiaofang1998/dsh-automation-run-settings) | 0 | 2026-12-14 | 2026-12-15 | 为 DSH 自动化任务单独设置模型、思考强度、访问模式、Agent 预设和会话方式。 |
| 474 | [xiaoming5029-arch/dsh-quiet-desk](https://github.com/xiaoming5029-arch/dsh-quiet-desk) | 0 | 2026-12-15 | 2026-12-15 | A Codex-inspired light and dark theme for DeepSeek Harness with 16px sidebar text and Chinese font fallbacks. |
| 475 | [xiaoxiao19810912/dsh-virtual-screen-kit](https://github.com/xiaoxiao19810912/dsh-virtual-screen-kit) | 0 | 2026-12-15 | 2026-12-15 | DSH virtual-screen flow compiler and token-cost optimizer plugins |
| 476 | [xiaozhang163/dsh-hot-plugins](https://github.com/xiaozhang163/dsh-hot-plugins) | 0 | 2026-12-15 | 2026-12-15 | 🔥 DSH 热门插件精选：按 GitHub 热度整理的 DeepSeek Harness 社区插件榜单（安装命令 / 许可 / 星数快照 2026-12-15） |
| 477 | [xiezai-777/dsh-focus-break](https://github.com/xiezai-777/dsh-focus-break) | 0 | 2026-12-13 | 2026-12-15 | 帮助你在DSH中vibecoding时及时放松休息的插件 |
| 478 | [xjh4125-wq/dsh-screenshot-upload](https://github.com/xjh4125-wq/dsh-screenshot-upload) | 0 | 2026-12-15 | 2026-12-15 | Screenshot Upload plugin for DeepSeek Harness |
| 479 | [xjunrao-ux/dsh-done-notify](https://github.com/xjunrao-ux/dsh-done-notify) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness 对话完成后的 Windows 系统通知插件 · Windows toast notifications when a DSH conversation finishes |
| 480 | [XuanZhiYouXuan2025/cua-fedora-kde](https://github.com/XuanZhiYouXuan2025/cua-fedora-kde) | 0 | 2026-12-14 | 2026-12-15 | Cua Driver adaptation for Fedora KDE Plasma 6 / KWin Wayland, with DSH MCP provider bundle, KWin helper build, and KDE ScreenCast recording support. |
| 481 | [xuduyixia2002-ctrl/home-you](https://github.com/xuduyixia2002-ctrl/home-you) | 0 | 2026-12-14 | 2026-12-15 | Custom DSH personal page: usage, session durations, client control and rules tabs (MIT fork of dsh-profile-stats). |
| 482 | [xueliangGit/dsh-quick-find](https://github.com/xueliangGit/dsh-quick-find) | 0 | 2026-12-15 | 2026-12-15 | In-session find bar for DeepSeek Harness: ⌘F search inside the current conversation — pure DOM matching, no model calls, no token cost. |
| 483 | [xutongxin1/dsh-mrs-ide](https://github.com/xutongxin1/dsh-mrs-ide) | 0 | 2026-12-14 | 2026-12-15 | DeepSeek Harness plugin + skill for MounRiver Studio 3: local stdio &lt;-&gt; legacy-SSE MCP bridge using MRS own build flow, with guidance to avoid foreground build-progress windows (set mrsplugin.build.progressbarType=Notification). AI agents: read AGENTS.md. |
| 484 | [xwy258/dsh-token-stats](https://github.com/xwy258/dsh-token-stats) | 0 | 2026-12-14 | 2026-12-15 | DSH plugin that totals token usage across every session, including archived ones, and serves a local stats page；DSH 插件：汇总全部会话（含已归档）的 token 消耗，并提供本地统计页。 |
| 485 | [YaeAyako/dsh-system-monitor](https://github.com/YaeAyako/dsh-system-monitor) | 0 | 2026-12-14 | 2026-12-15 | 能够在dsh中查看系统实时负载情况的插件 |
| 486 | [YaleShaw-XY/dsh-zotero-reader](https://github.com/YaleShaw-XY/dsh-zotero-reader) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness (DSH) side bridge for Zotero: zotero_* tools, loopback sidecar, host.json for the Zotero reader sidebar. |
| 487 | [YangHao1103/dsh-tariff-panel](https://github.com/YangHao1103/dsh-tariff-panel) | 0 | 2026-12-15 | 2026-12-15 | DSH 页面内 DeepSeek API 峰谷时段与价格面板：实时峰/谷状态、切换倒计时、24 小时价格柱、成本估算、贴边吸附与自定义配色 |
| 488 | [ye-zi-ming/dsh-backstitch](https://github.com/ye-zi-ming/dsh-backstitch) | 0 | 2026-12-15 | 2026-12-15 | dsh-backstitch（回形针）· Review how you work with AI, try one change and compare results in DeepSeek Harness. |
| 489 | [ye1239677866-sketch/dsh-vetta-ui-design](https://github.com/ye1239677866-sketch/dsh-vetta-ui-design) | 0 | 2026-12-15 | 2026-12-15 | Vetta UI Design plugin for DeepSeek Harness：无限画布 AI 设计、设计画廊、我的设计 |
| 490 | [Yes-Maaan/dsh-deep-learning-studio](https://github.com/Yes-Maaan/dsh-deep-learning-studio) | 0 | 2026-12-14 | 2026-12-15 | Deep Learning Studio for DeepSeek Harness (DSH) · 深度学习模型结构图、张量形状追踪与 PyTorch 前向诊断 |
| 491 | [yimengsuper2432/dsh-beauticode](https://github.com/yimengsuper2432/dsh-beauticode) | 0 | 2026-11-30 | 2026-12-15 | DeepSeek Harness 背景插件：图片/视频壁纸，深色与浅色模式各用一张，支持磨砂、阴影与全屏。 |
| 492 | [yiooeu/dsh-balance-cost](https://github.com/yiooeu/dsh-balance-cost) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness plugin: shows the DeepSeek account balance and estimated turn/conversation cost in the composer statistics strip (界面与体验 · 状态栏与小组件). |
| 493 | [ytlog/dsh-mobile-dev-preview](https://github.com/ytlog/dsh-mobile-dev-preview) | 0 | 2026-12-11 | 2026-12-15 | DeepSeek Harness plugin for mobile device preview, control, and UI annotations |
| 494 | [YushuoWang29/tsinghua-student-ppt](https://github.com/YushuoWang29/tsinghua-student-ppt) | 0 | 2026-12-10 | 2026-12-15 | 面向清华大学学生的三类答辩 PPT 智能体技能项目：DSH 优先，兼容 Codex。Tsinghua student presentation skills. |
| 495 | [yutatsukahara36/dsh-abliterator](https://github.com/yutatsukahara36/dsh-abliterator) | 0 | 2026-12-15 | 2026-12-15 | Abliterator.ai provider for DeepSeek Harness (dsh): abliterated Kimi K3.1 Pro and DeepSeek V4.1 Flash, bring your own API key. |
| 496 | [ywxtxws/dsh-redshift-boot](https://github.com/ywxtxws/dsh-redshift-boot) | 0 | 2026-12-14 | 2026-12-15 | Redshift Observatory boot animation for DeepSeek Harness |
| 497 | [yywlp/dsh-plugin-turn-chime](https://github.com/yywlp/dsh-plugin-turn-chime) | 0 | 2026-12-15 | 2026-12-15 | A DeepSeek Harness plugin: plays a short chime on Windows when a main conversation turn finishes normally. |
| 498 | [z3045694507-coder/dsh-archived-session-delete](https://github.com/z3045694507-coder/dsh-archived-session-delete) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness (DSH) 插件：删除已归档会话，官方风格确认框，彻底清理日志、归档记录与缓存，无刷新即时更新。 |
| 499 | [ZedRover/dsh-lot-map](https://github.com/ZedRover/dsh-lot-map) | 0 | 2026-12-15 | 2026-12-15 | Live agent-action map in the DeepSeek Harness chat sidebar, inspired by lot-map for Claude Code. |
| 500 | [Zeray-World/dsh-image-slimmer](https://github.com/Zeray-World/dsh-image-slimmer) | 0 | 2026-12-15 | 2026-12-15 | DSH plugin: replace transcript images with text path stubs so long sessions stop hitting a provider gateway 413 EntryTooBig request-body limit. |
| 501 | [zerodegress/dsh-cua-linux](https://github.com/zerodegress/dsh-cua-linux) | 0 | 2026-12-14 | 2026-12-15 | Linux Computer Use for DeepSeek Harness, backed by computer-use-linux. |
| 502 | [zeusxx/dsh-model-highlight](https://github.com/zeusxx/dsh-model-highlight) | 0 | 2026-12-15 | 2026-12-15 | Spot the current model and provider before you send in DeepSeek Harness. Highlight changes and switch back to your daily model. DSH 模型高亮。 |
| 503 | [ZHIFANSONG/dsh-workdouyin](https://github.com/ZHIFANSONG/dsh-workdouyin) | 0 | 2026-12-15 | 2026-12-15 | DSH Desktop plugin: opens Douyin in the sidebar while a session works, then pauses and reminds you when it finishes. |
| 504 | [zhipeiAI/dsh-video-release](https://github.com/zhipeiAI/dsh-video-release) | 0 | 2026-12-06 | 2026-12-15 | DSH 视频发布台插件：一键自动发布抖音/视频号/小红书 |
| 505 | [zhishang-eng/dsh-xiaobao](https://github.com/zhishang-eng/dsh-xiaobao) | 0 | 2026-12-15 | 2026-12-15 | 小宝：把多个项目收敛成一次只做一个决定的注意力助理，DSH 插件（注意力分诊 · 交办即深化 · 企微指令 · 每日简报）。 |
| 506 | [zhong888165/dsh-code-qa](https://github.com/zhong888165/dsh-code-qa) | 0 | 2026-12-14 | 2026-12-15 | Split-pane code reader and Q&amp;A workbench for DSH (DeepSeek Harness): recursive folder tree with instant digests and AI explanations on the left, streaming questions about the whole folder on the right. |
| 507 | [zhu101111/dsh-cyber-obsidian](https://github.com/zhu101111/dsh-cyber-obsidian) | 0 | 2026-12-15 | 2026-12-15 | Cyber Obsidian dark theme for DeepSeek Harness (DSH): ASCII ripple matrix, interactive pixel whale companion, and local session stats dashboard. |
| 508 | [zhufei1000/dsh-titlebar-tabs](https://github.com/zhufei1000/dsh-titlebar-tabs) | 0 | 2026-12-15 | 2026-12-15 | DeepSeek Harness titlebar Session tabs: five states, appearance settings, newest-first running order. 顶部会话标签条。 |
| 509 | [zimu2208/dsh-quick-side-ask](https://github.com/zimu2208/dsh-quick-side-ask) | 0 | 2026-12-14 | 2026-12-15 | Quick side ask: a one-click composer button for DSH native side conversations. |
| 510 | [zojow123/dsh-solidworks-plus](https://github.com/zojow123/dsh-solidworks-plus) | 0 | 2026-12-15 | 2026-12-15 | SOLIDWORKS for DeepSeek Harness (dsh) — plus fork with sheet metal, surfaces, threads, face_fillet and Blender-readable coloured PLY, verified on SOLIDWORKS 2026 SP4.1. |
| 511 | [zrrrrrrr77/dsh-destroyer](https://github.com/zrrrrrrr77/dsh-destroyer) | 0 | 2026-10-29 | 2026-12-15 | session manage |
| 512 | [zws20070309/dsh-jianbao](https://github.com/zws20070309/dsh-jianbao) | 0 | 2026-11-25 | 2026-12-15 | DSH 简报工作台：填基本信息 → 模型按版式规范写简报 → XeLaTeX 编译 PDF（A4／3.7-3.5-2.8-2.6cm／行距 28.8 磅／3 号仿宋／一二级楷体加粗／抄送压末页／页脚 — N —）。没有 LaTeX 时降级为只出 .tex。 |
| 513 | [zws20070309/dsh-mathlab](https://github.com/zws20070309/dsh-mathlab) | 0 | 2026-11-18 | 2026-12-15 | 数学建模全流程 DSH 插件：赛题分析 → 建模 → 编程 → 数据图 → 流程架构图 → 竞赛论文 → 编译合规。含 27 个质检器、14 份判据文档、6 套图表配方、13 个竞赛 LaTeX 模板与 10 张模拟评审表。 |
| 514 | [zws20070309/dsh-nature](https://github.com/zws20070309/dsh-nature) | 0 | 2026-11-03 | 2026-12-15 | DeepSeek Harness 论文写作套件：Nature 系列学术技能 + DSH agent 预设与插件（preset &amp; plugin for DSH, powered by nature-skills） |
| 515 | [zws20070309/dsh-token-heatmap](https://github.com/zws20070309/dsh-token-heatmap) | 0 | 2026-10-10 | 2026-12-15 | DSH 插件：在「账号与余额」页下半部分显示最近 26 周的 token 用量热力图 |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- 1095314734/dsh-qq-notice
- 487666123/dsh-ptc-sandbox-fix
- alibaba/loongsuite-pilot
- Analoty/dsh-auto-click
- awa1231/dsh-collab-pair
- BHWLKJ/BHWLKJ
- chenkezhen480/dsh-semantic-memory
- Chriszzx/dsh-bookshelf
- CilaWaller/opencodego-buddy
- curo22/dsh-wb400-guard
- DanMo661/DSH-Zui
- dawangjiaowolaixunshan-dot/dsh-compact-preview-bslab
- dawangjiaowolaixunshan-dot/dsh-image-video-canvas-bslab
- DecarbonizedGlucose/dsh-memory-note
- dingchenhui0618-arch/dsh-layout-studio
- doushalunae/dsh-readfence
- fanbubiying/dsh-antigravity-compat
- fanbubiying/dsh-llm-instructions-shim
- flywalker68/dsh-memory-keeper
- gc233402-blip/dsh-pec-cg
- GeoSyntax/dsh-plugin-time-machine
- guol9180/dsh-tech-pulse
- h897105167/deepseek-plastic-memories
- hamjja/dsh-cot-translation-fast
- haruri03/dsh-reveal-in-folder
- Haven-hvn/openfilebot
- Hawking300Lee/dsh-plugin-liebiao
- hyhmrright/brooks-lint
- IIIstorm/dsh-prism-bid
- JAKE1266/dsh-doubao-ui
- JAKE1266/dsh-kimi-ui
- JAKE1266/dsh-nailong-ui
- jcaiagent7143-ui/linkdigest-mcp
- kanbisennin/dsh-work-companion
- KaramachiA217/dsh-bundle-manager
- KaramachiA217/dsh-settings-ui
- KeyboardPrince/dsh-session-hub
- lgquan/dsh-voco
- liaty8/muteki-bin
- libertywing/endless-math-physics
- libertywing/endless-memory
- liuziddd/dsh-theme-endfield-lite
- M1zukiqwq/dsh-google-ai-ultra
- Me106y/dsh-job-ledger
- mizuki5101/dsh-refuse-compaction
- MoyuDRCC/dsh-computer-use
- Mrio233/dsh-opencode-go-usage
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- nsswkj/dsh-typewriter-blip
- QiuXu-Tech/memex
- que2333/dsh-agent-features
- quoteP/dsh-ai-work-pip
- Sakayorilove/dsh-laurel
- Sentryea/dsh-plugin-message-edit-plus
- sluminositys/dsh-artifactloop
- SodiumLayer/dsh-obscura
- TianXie2026/agnes-image-gen
- tkochj/dsh-storage
- TYOPXN360/dsh-web-scroll-flow
- vibeinging/dsh-neigong
- wednesday-solutions/chime-scheduler
- WilShi/dsh-argus
- wxsimon2022/metaontic-video
- xieshzai233/dsh-focus-break
- YLG-WX/dsh-qq-video
- ytlog/mobile-dev-preview
- zhuanglaihong/dsh-hydrosystem
- zilliztech/memsearch
- zrk222/code-factory
