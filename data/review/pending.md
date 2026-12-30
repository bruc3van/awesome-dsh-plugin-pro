# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-30**
- 快照日期 / Snapshot date: **2026-12-30 (UTC)**
- 待审核 / Pending: **334**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **56**
- Star 异常增长 / Star-growth alerts: **8** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-29** / vs previous snapshot **2026-12-29**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；低 Fork 滴灌（Top 200 仓 ≥150★、0 fork 或 ★/fork ≥50 且单日增幅 ≥20★ 且 ≥5%，或带 ≥20★ 增幅首入 Top 200）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；低 Fork 滴灌 = 贴着 +100★/日阈值之下持续增星且几乎无 fork 的异常增长信号
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **8**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 103426 | +430 | 3048 | 96d | 日增百星 | 日增 +430★；已不进榜单 |
| ⚠️ [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 已核准 / approved | 12471 | +393 | 729 | 36d | 日增百星 | 日增 +393★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 21787 | +288 | 2194 | 232d | 日增百星 | 日增 +288★；已不进榜单 |
| ⚠️ [SenmuuuuW/dsh-Grind](https://github.com/SenmuuuuW/dsh-Grind) | 已核准 / approved | 598 | +209 | 30 | 4d | 日增百星 | 日增 +209★ |
| ⚠️ [DDDMUC/dsh-free-search](https://github.com/DDDMUC/dsh-free-search) | 已核准 / approved | 3158 | +146 | 105 | 137d | 日增百星 | 日增 +146★ |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 114142 | +127 | 12737 | 245d | 日增百星 | 日增 +127★；已不进榜单 |
| ⚠️ [oceanbase/powercontext](https://github.com/oceanbase/powercontext) | 已核准 / approved | 3246 | +126 | 719 | 414d | 日增百星 | 日增 +126★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 11576 | +113 | 158 | 135d | 日增百星 | 日增 +113★ |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `11111353535/dsh-folderwatch` → `dzc-dz/dsh-folderwatch` — owner changed — transfer needs review
- `11111353535/dsh-reaper` → `dzc-dz/dsh-reaper` — owner changed — transfer needs review
- `11111353535/dsh-which` → `dzc-dz/dsh-which` — owner changed — transfer needs review
- `2389006038/dsh-mode-studio` → `liushiye579/dsh-mode-studio` — owner changed — transfer needs review
- `745403lkh/dsh-ai-analyze` → `Akivelli/dsh-ai-analyze` — owner changed — transfer needs review
- `745403lkh/dsh-ai-browser` → `Akivelli/dsh-ai-browser` — owner changed — transfer needs review
- `745403lkh/dsh-ai-search` → `Akivelli/dsh-ai-search` — owner changed — transfer needs review
- `a1286743184/dsh-subagent-ops` → `ChenCangXuan/dsh-subagent-ops` — owner changed — transfer needs review
- `a1286743184/dsh-workspace-dispatch` → `ChenCangXuan/dsh-workspace-dispatch` — owner changed — transfer needs review
- `jiajinyuan/dsh-mcp-skill-list` → `yunfeng918/dsh-mcp-skill-list` — owner changed — transfer needs review
- `kyriez0427/dsh-better-conversation-turn-jump` → `kyriez77/dsh-better-conversation-turn-jump` — owner changed — transfer needs review
- `LYRA-88/workspace_memory_dsh` → `LiberQuest/workspace_memory_dsh` — owner changed — transfer needs review
- `suuuuuu-1/dsh-discord` → `suspiral/dsh-discord` — owner changed — transfer needs review
- `yangzqq/dsh-mdvault` → `wyyxhhqjmz/dsh-mdvault` — owner changed — transfer needs review
- `liuli-zsl/dsh-unreal-engine-skills` → `liuli-zsl/dsh-unreal-engine-plugin` — rename detected, but no stored reference found — check manually
- `elexstra/dsh-upgrade-center` — identity change: repository id 1503870072 → 1517381148 under the same slug — approval needs review
- `rucsocial/shipping-harness` — identity change: repository id 1505273128 → 1518622100 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [mulan2022/dsh-kimi-mem](https://github.com/mulan2022/dsh-kimi-mem) | 7 | 2026-09-10 | 2026-12-30 | 模仿 Kimi 官端旧版记忆库的独立 DeepSeek Harness 插件。跨对话接续、原话检索、定时整理、Kimi 记忆导入与项目隔离。Unofficial cross-session memory for DSH inspired by Kimi’s earlier memory vault. |
| 2 | [mindtravel/html-notebook](https://github.com/mindtravel/html-notebook) | 4 | 2026-12-27 | 2026-12-30 | One bar on top turns plain HTML pages into a notebook you share with your agent. Find it, edit it in place, carry on in any agent. Your workflow stays as it is. |
| 3 | [PerryLink/dsh-skill-graft](https://github.com/PerryLink/dsh-skill-graft) | 4 | 2026-12-30 | 2026-12-30 | DSH 0.4.x native runtime to safely graft external Agent Skills (SKILL.md, skills.sh, ClawHub, Claude/Cursor) with PTC adaptation, section chunking, supply-chain security gates, and native plugin graduation. |
| 4 | [shipyard-products/xworkmate-app](https://github.com/shipyard-products/xworkmate-app) | 4 | 2026-03-11 | 2026-12-30 | XWorkmate is a Flutter-based AI workspace shell for running assistant threads, local or remote gateway tasks, and multi-agent collaboration in one app. |
| 5 | [6qimingzl/dsh-process-voyager](https://github.com/6qimingzl/dsh-process-voyager) | 3 | 2026-12-29 | 2026-12-30 | 过程领航员 · 在 DeepSeek Harness 侧栏跟进长任务，按阶段与分支回顾过程，从概括回到原始操作核对。 |
| 6 | [Akivelli/dsh-ai-search](https://github.com/Akivelli/dsh-ai-search) | 3 | 2026-10-28 | 2026-12-30 | 基于 DeepSeek Harness 的 AI 搜索，无广告。三种模式：答疑（摘要+推荐）、百科（可调档位）、浏览（图文视频信息流，相关性/时效性/热度加权）。支持结果语言与搜索历史。AI search based on DeepSeek Harness, ad-free. Three modes: Q&amp;A (summary+recommendations), Encyclopedia (adjustable depth), Browse (feed of articles/videos/images weighted by relevance, recency, popularity). Supports result language and search history. |
| 7 | [dreamrooe/dsh-capy-supervisor](https://github.com/dreamrooe/dsh-capy-supervisor) | 3 | 2026-12-29 | 2026-12-30 | 还在为 AI 写出来的东西不满意发愁？DSH 监工 Capy：DSH 拆解/监工/验收，本机 Capy 凭免费模型真正动手；默认任务都走 Capy（只有明说在 DSH 里操作才由 DSH 做），代码审计 + 逐项测试 + 交付验收不过自动打回重做——有监工把关，放心去睡觉。免费 token/API 互补、无反代封号风险、自带坑库教程。 |
| 8 | [suspiral/dsh-discord](https://github.com/suspiral/dsh-discord) | 3 | 2026-08-14 | 2026-12-30 | Bidirectional Discord bridge and remote controller for DeepSeek Harness |
| 9 | [VanceLee34753/PaperPDFTranslator](https://github.com/VanceLee34753/PaperPDFTranslator) | 3 | 2026-12-30 | 2026-12-30 | Paper PDF Translator 是一个基于大语言模型的外文论文 PDF的 DSH 原位翻译插件，能将论文正文翻译成简体中文，同时尽可能保留原始排版 |
| 10 | [Akivelli/dsh-ai-browser](https://github.com/Akivelli/dsh-ai-browser) | 2 | 2026-10-31 | 2026-12-30 | 基于 DeepSeek Harness 的 AI 浏览器，主打比其它 AI 浏览器更精细的权限管理：四档窗口权限 × 按工作区隔离的站点名单，支持域名/子域/路径精确匹配与逐站点「无需授权访问」；同时支持内嵌浏览、多标签和下载管理。 / An AI browser for DeepSeek Harness with finer-grained permission control: four window levels x per-workspace site lists, domain/subdomain/path matching and per-site no-auth toggles, plus embedded browsing, tabs and downloads. |
| 11 | [jdbsh-AI/buildseek](https://github.com/jdbsh-AI/buildseek) | 2 | 2026-12-25 | 2026-12-30 | BuildSeek — AI-native engineering documentation suite for construction quality, BOQ/WBS structuring, and inspection records. |
| 12 | [pangh0928/dsh-quick-dev](https://github.com/pangh0928/dsh-quick-dev) | 2 | 2026-12-29 | 2026-12-30 | 为 DeepSeek Harness（DSH）打造的一键开发服务管理插件。自动扫描当前会话工作区及子项目，智能识别 package.json 启动脚本和 npm、pnpm、Yarn、Bun 包管理器，同时支持 Django、Go、Rust、Spring Boot、.NET 等多语言工程。支持一键启动、停止、重启、实时日志查看、本地服务地址快捷打开及多服务并行运行。适配 Monorepo 多项目开发场景，随会话自动切换工作区，无需反复切换终端、查找和输入启动命令，让开发更加高效。 |
| 13 | [yuchengpersonal/dsh-awa-bloub-alive](https://github.com/yuchengpersonal/dsh-awa-bloub-alive) | 2 | 2026-12-30 | 2026-12-30 | A Bloub desktop pet for DeepSeek Harness, driven by real Agent events and rendered with the official Bloub WebGL player. |
| 14 | [zc1378273677-create/dsh-pdf2zh](https://github.com/zc1378273677-create/dsh-pdf2zh) | 2 | 2026-12-30 | 2026-12-30 | DSH PDF translation sidebar powered by PDFMathTranslate Next, with a local library, translation queue and bilingual PDF export. |
| 15 | [124504984/dsh-bili-radio](https://github.com/124504984/dsh-bili-radio) | 1 | 2026-12-30 | 2026-12-30 | 在 DeepSeek Harness 内嵌免费音频电台：听音乐、小说、相声、小品，给枯燥的工作添一丝乐趣，横扫疲惫，重整旗鼓 |
| 16 | [200112QQ/dsh-token-sentinel](https://github.com/200112QQ/dsh-token-sentinel) | 1 | 2026-12-30 | 2026-12-30 | Token Sentinel · 用量哨兵 — bilingual usage tracking, automatic provider discovery and per-model token limits with pre-dispatch enforcement for DeepSeek Harness.  |
| 17 | [AgentSQLX/sqlx-mcp-server](https://github.com/AgentSQLX/sqlx-mcp-server) | 1 | 2026-07-09 | 2026-12-30 | MCP server for SQL databases |
| 18 | [aivos-xie/dsh-mist-glass](https://github.com/aivos-xie/dsh-mist-glass) | 1 | 2026-12-29 | 2026-12-30 | 雾境 · DeepSeek Harness 液态玻璃主题 |
| 19 | [dania-love/dsh-bili-watch](https://github.com/dania-love/dsh-bili-watch) | 1 | 2026-12-30 | 2026-12-30 | Let DeepSeek watch Bilibili videos: on-demand watch-rule injection, portable toolkit, and workflow skill. |
| 20 | [Dazhuwei/dsh-sip](https://github.com/Dazhuwei/dsh-sip) | 1 | 2026-12-29 | 2026-12-30 | A native SIP softphone plugin for DeepSeek Harness on Apple Silicon Macs. |
| 21 | [Depthinker925/whale-voice-call](https://github.com/Depthinker925/whale-voice-call) | 1 | 2026-12-29 | 2026-12-30 | Phone-style realtime voice call plugin for DeepSeek Harness with local speech recognition, DeepSeek cloud TTS, Live2D avatar, persona, memory and daily cards. |
| 22 | [developerdh/dsh-jira-panel](https://github.com/developerdh/dsh-jira-panel) | 1 | 2026-12-24 | 2026-12-30 | 面向 DeepSeek Harness (dsh) 的 Jira 插件：提供工作区绑定的只读侧边栏面板、统一配置页与 @jira-bridge/core 提供的 AI 工具集成 |
| 23 | [Dreamer-Player/dsh-ai-accounts](https://github.com/Dreamer-Player/dsh-ai-accounts) | 1 | 2026-12-29 | 2026-12-30 | AI account center for DeepSeek Harness — per-bot web search, a data-mode browser, social accounts, documents, and commands. 给每个 QQ AI 独立管理网页搜索、内置浏览器、社交账号和资料库。 |
| 24 | [dszxy/jiaoyu-jiangjieshi](https://github.com/dszxy/jiaoyu-jiangjieshi) | 1 | 2026-12-30 | 2026-12-30 | DSH教育插件 · 教育讲解师（讲解师 / Live instructor）：让 DSH 像老师一样边操作电脑边讲解的 DeepSeek Harness 插件，采用 MITNC-1.1 许可证。 |
| 25 | [fjh-nb/dsh-lite-read-preset](https://github.com/fjh-nb/dsh-lite-read-preset) | 1 | 2026-12-30 | 2026-12-30 | 轻读助手（Lite Read）DSH Agent 预设插件：介于标准与聊天之间，仅 web_search、web_fetch 与本地文件只读，短提示词主动读取。 |
| 26 | [Hayaweh/dsh-emotes](https://github.com/Hayaweh/dsh-emotes) | 1 | 2026-12-30 | 2026-12-30 | Pepe, peepo and other 7TV emotes in DeepSeek Harness chats, like on Discord |
| 27 | [hjw110520/dsh-token-usage](https://github.com/hjw110520/dsh-token-usage) | 1 | 2026-12-30 | 2026-12-30 | Token usage statistics plugin for DeepSeek Harness: by day/week/month, time slot, provider, model and workspace. |
| 28 | [hqswyyds886/quota-nova](https://github.com/hqswyyds886/quota-nova) | 1 | 2026-12-30 | 2026-12-30 | QuotaNova — 多账号额度，一眼入神。DeepSeek Harness 的多账号额度可视化与优先调度插件：星环胶囊实时显示当前账号与剩余积分，星图面板一键切换优先账号。零凭据接触。 |
| 29 | [hu-carrots/dsh-relay-station](https://github.com/hu-carrots/dsh-relay-station) | 1 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 第三方中转站插件：模型路由 + 侧边栏可视化控制台 |
| 30 | [huajiany62-oss/yuhuajian-exam-helper](https://github.com/huajiany62-oss/yuhuajian-exam-helper) | 1 | 2026-12-30 | 2026-12-30 | 雨椛间答题助手：DSH Go 用的独立答题插件，支持选择题与文字题、顶部通知、剪贴板复制与本地题库（MIT）。 |
| 31 | [id581/dsh-share-card](https://github.com/id581/dsh-share-card) | 1 | 2026-12-30 | 2026-12-30 | Share the current DSH conversation as a styled PNG long image, standalone HTML, or Markdown - with live preview, per-round selection, themes, presets and export history. |
| 32 | [johnson-learn/learn.dpharness.tasklist](https://github.com/johnson-learn/learn.dpharness.tasklist) | 1 | 2026-12-07 | 2026-12-30 | deepseek harness tasklist |
| 33 | [keqing23334-ops/dsh-vocab-buddy](https://github.com/keqing23334-ops/dsh-vocab-buddy) | 1 | 2026-12-30 | 2026-12-30 | 天天用dsh，很枯燥吧，君的四六级上600了嘛，来背点单词吧。知道你有背单词软件也不用，来点压力小点的背单词插件吧。开源 DSH 权重背单词插件：真正的每日单词、多词库自动读取、按星加权抽词（0★=1× / 1★=3× / 2★=5× / 3★=7×）、每次出词 1–10 个可调、空闲弹窗背词。 |
| 34 | [lanche0915/dsh-plugin-conversation-bookmarks](https://github.com/lanche0915/dsh-plugin-conversation-bookmarks) | 1 | 2026-12-30 | 2026-12-30 | 🔖 DSH 对话标记 · DeepSeek Harness 原生插件。七色高亮、写想法、截图、跨会话跳回原文，一键导出带图 Markdown。 |
| 35 | [LiberQuest/workspace_memory_dsh](https://github.com/LiberQuest/workspace_memory_dsh) | 1 | 2026-09-05 | 2026-12-30 | dsh的跨会话记忆管理插件，让agent记住每一个任务的内容和进度。包含命题图、三层内存漏斗、混合向量 + 词法检索（RRF）以及浏览器端审查面板。 ｜ Cross-session memory management for DSH — lets the agent remember the content and progress of every task while executing. Includes a proposition graph, three-layer memory funnel, hybrid vector + lexical retrieval (RRF), and a browser-side review panel. |
| 36 | [littleGoodLuck/dsh-gamepp-lite](https://github.com/littleGoodLuck/dsh-gamepp-lite) | 1 | 2026-12-30 | 2026-12-30 | Read-only DeepSeek Harness plugin for GamePP Lite performance records: interactive trends, process snapshots, and PC optimization advice. |
| 37 | [lllszzz/dsh-github-prs](https://github.com/lllszzz/dsh-github-prs) | 1 | 2026-12-30 | 2026-12-30 | Track your authored GitHub pull requests in DSH: repository folders, CI and auto-review status, comment threads, and an instant local snapshot. Read-only. |
| 38 | [luxiangyi1203/dsh-plugin-sidebar-shelf](https://github.com/luxiangyi1203/dsh-plugin-sidebar-shelf) | 1 | 2026-12-30 | 2026-12-30 | 侧栏收纳格 — DSH 侧边栏插件区图标网格/Tab 列表，支持拖拽分组、自定义图标与别名。 |
| 39 | [LWELY/dsh-window-compaction](https://github.com/LWELY/dsh-window-compaction) | 1 | 2026-12-30 | 2026-12-30 | DSH 0.4 window-scoped asynchronous context compaction: background summaries, native zero-extra-model-call commit, task IDs, and non-blocking chat. |
| 40 | [mailback4/dsh-deepseek-api-balance](https://github.com/mailback4/dsh-deepseek-api-balance) | 1 | 2026-12-30 | 2026-12-30 | DeepSeek Harness plugin: API balance, official top-up link, and a 14-day API call history bar chart. |
| 41 | [maya-stark/dsh-youdao-llm-translator](https://github.com/maya-stark/dsh-youdao-llm-translator) | 1 | 2026-12-30 | 2026-12-30 | Unofficial Youdao large-model word-selection translation plugin for DeepSeek Harness, with a 10-minute cache and token usage. |
| 42 | [mgzhenhong/dsh-attachment-inline](https://github.com/mgzhenhong/dsh-attachment-inline) | 1 | 2026-12-30 | 2026-12-30 | 适用于 DeepSeek Harness 的行内附件插件 |
| 43 | [niukakak1047529849-bit/dsh-workbuddy-session-overview](https://github.com/niukakak1047529849-bit/dsh-workbuddy-session-overview) | 1 | 2026-12-30 | 2026-12-30 | 在 DSH 侧边栏合并展示本机 DSH 与 WorkBuddy 会话的只读总览插件（带来源标识、筛选、搜索与排序） |
| 44 | [OUMPi/Alog](https://github.com/OUMPi/Alog) | 1 | 2026-12-29 | 2026-12-30 | You have a Vlog for your videos, a Plog for your photos. How about Alog for your AI chats?  Code has diffs. Conversations should too. |
| 45 | [PeterZhang3686/dsh-qwen-gauge](https://github.com/PeterZhang3686/dsh-qwen-gauge) | 1 | 2026-12-30 | 2026-12-30 | 千问额度条（Qwen Gauge）— 在 DeepSeek Harness 侧栏显示千问 Token Plan 个人版剩余额度的轻量进度条。 |
| 46 | [printfCYQ/dsh-plugins](https://github.com/printfCYQ/dsh-plugins) | 1 | 2026-12-27 | 2026-12-30 | DeepSeek Harness 插件集合：密钥防火墙 + 代码镜头 \| Plugin collection for DeepSeek Harness: secret firewall &amp; code lens — one self-contained plugin per directory |
| 47 | [Prospect0430/dsh-quiz-draft](https://github.com/Prospect0430/dsh-quiz-draft) | 1 | 2026-12-30 | 2026-12-30 | 随堂点答 (Quiz Draft) — Interactive quiz cards for DeepSeek Harness: single/multiple choice, true/false, per-blank fill-in, grading colors, accuracy by type, and TXT/MD export. |
| 48 | [sahgnyi/dsh-attention-popup](https://github.com/sahgnyi/dsh-attention-popup) | 1 | 2026-12-29 | 2026-12-30 | Monochrome interactive Windows popup for DeepSeek Harness approvals and questions |
| 49 | [Thomas-Binzheng-Wu/dsh-collab](https://github.com/Thomas-Binzheng-Wu/dsh-collab) | 1 | 2026-12-30 | 2026-12-30 | DSH 本机群聊 / 跨会话投递插件：网页群聊 + 可选 Codex / Qwen Code / Antigravity 桥 |
| 50 | [Vocllum/ego-spaces](https://github.com/Vocllum/ego-spaces) | 1 | 2026-12-29 | 2026-12-30 | Watch, take over, and hand back live Ego Lite browser tasks in DeepSeek Harness &amp; Hermes Desktop. |
| 51 | [wyyxhhqjmz/dsh-mdvault](https://github.com/wyyxhhqjmz/dsh-mdvault) | 1 | 2026-09-11 | 2026-12-30 | DSH Web UI workspace document vault — a “文档” tab for previewing Markdown/PDF/Excel/images/code with wikilinks, Mermaid and in-page editing. |
| 52 | [xiryuudev/dsh-routerplus](https://github.com/xiryuudev/dsh-routerplus) | 1 | 2026-12-30 | 2026-12-30 | RouterPlus model provider, per-model provider routing and Pass console for DeepSeek Harness |
| 53 | [xujingchen1996/dsh-liuyao-oracle](https://github.com/xujingchen1996/dsh-liuyao-oracle) | 1 | 2026-12-30 | 2026-12-30 | 六爻占卜插件 for DeepSeek Harness（DSH）｜拟真通宝、Agent Teams、金色卦录与古旧金卷 |
| 54 | [yehuoshun/dsh-prompt-nul-guard](https://github.com/yehuoshun/dsh-prompt-nul-guard) | 1 | 2026-12-24 | 2026-12-30 | DSH plugin: strip U+0000 (NUL) from model-visible prompts and repair NUL-poisoned session nodes |
| 55 | [yuli032/dsh-pet-chisa](https://github.com/yuli032/dsh-pet-chisa) | 1 | 2026-12-30 | 2026-12-30 | Wuthering Waves Chisa themed DSH desktop pet plugin (fan-made fork of PC2005-cloud/dsh-pet, MIT) |
| 56 | [yunfeng918/dsh-mcp-skill-list](https://github.com/yunfeng918/dsh-mcp-skill-list) | 1 | 2026-11-05 | 2026-12-30 | Two things a DSH profile never tells you at a glance: what this machine is wired to, and what a session actually used. This plugin answers both. |
| 57 | [YZL-hy/dsh-approval-popup](https://github.com/YZL-hy/dsh-approval-popup) | 1 | 2026-12-25 | 2026-12-30 | System-level always-on-top approval window for DeepSeek Harness, with Windows 11 notification sound. |
| 58 | [ZixinYZX/dsh-session-manager](https://github.com/ZixinYZX/dsh-session-manager) | 1 | 2026-12-24 | 2026-12-30 | DeepSeek Harness 项目与会话管理插件：项目编辑、归档/恢复/收藏/搜索、跨工作区移动、整理清理与永久删除 |
| 59 | [zyz674/dsh-draftahead](https://github.com/zyz674/dsh-draftahead) | 1 | 2026-12-29 | 2026-12-30 | DraftAhead · 智能输入预测 — Native input prediction plugin for DeepSeek Harness |
| 60 | [0721Max/dsh-go-hostroot](https://github.com/0721Max/dsh-go-hostroot) | 0 | 2026-12-30 | 2026-12-30 | dsh-go 真 Root 控制台：host-root 桥、模型工具与图形面板 |
| 61 | [1354682454/dsh-deepshare](https://github.com/1354682454/dsh-deepshare) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 会话分享插件，支持离线 HTML 导出、高清长截图、分页复制和隐私脱敏。 |
| 62 | [2994650874-coder/dsh-preset-studio](https://github.com/2994650874-coder/dsh-preset-studio) | 0 | 2026-12-15 | 2026-12-30 | DeepSeek Harness 自定义预设管理器与只读工具助手 |
| 63 | [439436269-ctrl/dsh-obsidian-todos](https://github.com/439436269-ctrl/dsh-obsidian-todos) | 0 | 2026-12-30 | 2026-12-30 | Obsidian todos for DeepSeek Harness: a read-only, four-quadrant todo page in the sidebar, reading active task notes from your configured Obsidian vault. |
| 64 | [5fffx/dsh-usage-hub](https://github.com/5fffx/dsh-usage-hub) | 0 | 2026-12-29 | 2026-12-30 | DSH 用量中心 · 本地 Token 统计、模型用量趋势及 DeepSeek、Kimi、阶跃星辰、MiniMax 余额查询。 |
| 65 | [a-sugarcane/dsh-voice-input-cross-session](https://github.com/a-sugarcane/dsh-voice-input-cross-session) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness (DSH) 语音输入跨对话续录：切换对话或窗口时录音不中断，后台继续听写，识别后把文字插回原对话草稿，不自动发送。Cross-session voice input continuity for DSH: uninterrupted recording across conversation and window switches; transcript returns to the original draft. DSH Desktop 0.4.0-rc.2. |
| 66 | [a1525331/weread-obsidian](https://github.com/a1525331/weread-obsidian) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 插件：把微信读书统计、单书阅读明细、划线与想法导出到 Obsidian |
| 67 | [addxing/dsh-reply-notification](https://github.com/addxing/dsh-reply-notification) | 0 | 2026-11-09 | 2026-12-30 | 回复完成或需要用户处理时发送 macOS 桌面通知 |
| 68 | [Akivelli/dsh-ai-analyze](https://github.com/Akivelli/dsh-ai-analyze) | 0 | 2026-11-29 | 2026-12-30 | 基于 DeepSeek Harness 的会话旁白插件：在 dsh-better-sidebar 中用另一个 AI 读会话日志，把「正在做什么 / 在想什么」融成一段旁白并给出进度，支持风格、监视频率与分析记录。 / A session narrator for DeepSeek Harness: a second AI reads the conversation log in dsh-better-sidebar and blends doing and thinking into one narration, with progress, styles, monitoring frequency and a timestamped log. |
| 69 | [Alice-Marx/dsh-opencode-go-subscription](https://github.com/Alice-Marx/dsh-opencode-go-subscription) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness (DSH) plugin: use your OpenCode Go subscription — one-click key setup, provider profile and default model, 5h/weekly/monthly quota in Settings and under the composer. |
| 70 | [alobe/dsh-git-graph-flow](https://github.com/alobe/dsh-git-graph-flow) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness（DSH）的 Git 图谱插件。在同一侧栏浏览提交、文件和分栏 Diff，切回仓库时恢复上次查看的文件和滚动位置。支持多工作区扫描、分支比较、暂存、提交、Stash 和 Git Flow。 |
| 71 | [ameninner/zhangshanglaicai-dsh-plugin](https://github.com/ameninner/zhangshanglaicai-dsh-plugin) | 0 | 2026-12-30 | 2026-12-30 | DSH bridge for the Zhangshang Laicai Android client |
| 72 | [aomu-korei/dsh-Patchouli_Bookmarks](https://github.com/aomu-korei/dsh-Patchouli_Bookmarks) | 0 | 2026-12-29 | 2026-12-30 | 一个以帕秋莉魔法书为主题的悬浮收纳球，收纳选中对话内容的位置，点击悬浮球浏览收纳的对话，左键跳转过去并高亮，右键解除收纳。 |
| 73 | [AR-real-design/dsh-jyeoo](https://github.com/AR-real-design/dsh-jyeoo) | 0 | 2026-12-30 | 2026-12-30 | Jyeoo (菁优网) connector for DeepSeek Harness — search exam papers and create papers with AI. |
| 74 | [ArmageddonKnight/dsh-plugins](https://github.com/ArmageddonKnight/dsh-plugins) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness plugins: per-turn Done/Todo overview and bundled Comic Mono/Comic Neue fonts |
| 75 | [Asuak-sk/dsh-conversation-references](https://github.com/Asuak-sk/dsh-conversation-references) | 0 | 2026-12-30 | 2026-12-30 | Attach web links, HTML, PDF, Markdown, and text files to a DeepSeek Harness conversation as persistent reference materials. |
| 76 | [AsukaYaka/dsh-go-codex-switch](https://github.com/AsukaYaka/dsh-go-codex-switch) | 0 | 2026-12-30 | 2026-12-30 | DSH Go 原生界面的 Codex CLI 切换插件：一键切换 API Key 档位与模型、粘贴 config.toml 自动识别、切换默认上下文窗口、检测更新 Codex（仅支持 dsh-go，仅适用于 Codex CLI） |
| 77 | [autolecture/dsh-comfyui](https://github.com/autolecture/dsh-comfyui) | 0 | 2026-12-30 | 2026-12-30 | ComfyUI from a DSH conversation: connects to the ComfyUI you have, or installs one that runs without a window |
| 78 | [autolecture/dsh-hand-drawn-theme](https://github.com/autolecture/dsh-hand-drawn-theme) | 0 | 2026-12-30 | 2026-12-30 | A hand-drawn theme for DSH: paper colours, drawn icons, and a little film director who changes costume with the model you choose. |
| 79 | [autolecture/dsh-plugins](https://github.com/autolecture/dsh-plugins) | 0 | 2026-12-30 | 2026-12-30 | The list of DSH plugins by AutoLecture |
| 80 | [autolecture/dsh-stable-diffusion](https://github.com/autolecture/dsh-stable-diffusion) | 0 | 2026-12-30 | 2026-12-30 | Pictures and short videos made on your own computer from DSH, with stable-diffusion.cpp. No Python, no account. |
| 81 | [Autumn-leaves-myn/dsh-world-qq](https://github.com/Autumn-leaves-myn/dsh-world-qq) | 0 | 2026-12-30 | 2026-12-30 | AuraBot 风格的 QQ OneBot v11 通道，接到 dsh-world 的世界会话上：人格、记忆、日记、VA-CfC 和工具仍然由 dsh-world 负责，QQ 传输、群聊图片、语音转写和发送由本插件负责。 |
| 82 | [awaysay12-hue/dsh-prompt-deck](https://github.com/awaysay12-hue/dsh-prompt-deck) | 0 | 2026-12-30 | 2026-12-30 | Prompt deck — a local reusable prompt library plugin for DeepSeek Harness (DSH). Save, search, fill, and reuse prompts with DeepSeek. |
| 83 | [awaysay12-hue/dsh-source-ledger](https://github.com/awaysay12-hue/dsh-source-ledger) | 0 | 2026-12-30 | 2026-12-30 | Source ledger — a local research source and citation ledger plugin for DeepSeek Harness (DSH). Save links, notes, and tags; get citation-ready Markdown. |
| 84 | [BearOnSofa/dsh-user-preferences](https://github.com/BearOnSofa/dsh-user-preferences) | 0 | 2026-12-30 | 2026-12-30 | 用户偏好 · Workspace defaults and per-agent prompt sections for DeepSeek Harness Web |
| 85 | [Beigec/dsh-conversation-notify](https://github.com/Beigec/dsh-conversation-notify) | 0 | 2026-12-30 | 2026-12-30 | DSH web plugin: Windows system toast when a conversation finishes or when DSH needs your answer (question / approval / plan review) |
| 86 | [bermannoah/dsh-smyck](https://github.com/bermannoah/dsh-smyck) | 0 | 2026-12-29 | 2026-12-30 | smyck colortheme for dsh |
| 87 | [BoHuYeShan/dsh-plugin-humanizer](https://github.com/BoHuYeShan/dsh-plugin-humanizer) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness (DSH) plugin: frontend display-layer probabilistic typo humanizer for role-play (session history &amp; KV cache stay clean) plus a homophone-pun comprehension aid. |
| 88 | [BoomKaca/dsh-pocket-money](https://github.com/BoomKaca/dsh-pocket-money) | 0 | 2026-12-30 | 2026-12-30 | Pocket Money: DeepSeek balance, peak/off-peak pricing and conversation cost for DeepSeek Harness. |
| 89 | [BoomKaca/dsh-recycle-bin](https://github.com/BoomKaca/dsh-recycle-bin) | 0 | 2026-12-30 | 2026-12-30 | Recycle bin / 回收站 — local-first 72-hour recycle bin for DeepSeek Harness conversations and selected files. |
| 90 | [Boundless-Walker/dsh-token-statistics](https://github.com/Boundless-Walker/dsh-token-statistics) | 0 | 2026-12-30 | 2026-12-30 | 在 DSH NEXT 中查看 DeepSeek 开放平台 API Token 用量、花费与每日趋势（由 deepseekV4.1f 制作；不兼容 DSH NEXT 旧版本） |
| 91 | [bslab-cn/dsh-video-review-bslab](https://github.com/bslab-cn/dsh-video-review-bslab) | 0 | 2026-12-30 | 2026-12-30 | Frame-Accurate Video Review, Markup &amp; Voice-Note Workbench for DeepSeek Harness (DSH) — draw boxes/arrows/callouts, speech-to-text notes, 9:16/3:4/16:9 safe zones, A/B compare, loudness/LUT check &amp; AI revision loop. \| DSH 视频精审、逐帧圈选批注与语音打点工作台（BSLab） |
| 92 | [buyaofangqi/dsh-opendesign-hub](https://github.com/buyaofangqi/dsh-opendesign-hub) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 插件：接入 OpenDesign 模型，管理多个订阅账号与 5 小时 / 7 日额度。 |
| 93 | [caojianfei/dsh-session-board](https://github.com/caojianfei/dsh-session-board) | 0 | 2026-12-21 | 2026-12-30 | Cross-project session board for DeepSeek Harness: see which Session is running, blocked on you, or finished, and get reminded. |
| 94 | [catwithoutear/dsh-plugins](https://github.com/catwithoutear/dsh-plugins) | 0 | 2026-12-22 | 2026-12-30 | Unified DeepSeek Harness (DSH) plugins Monorepo (@catwithoutear/dsh-redmine, dsh-keystone, dsh-prompt-assist), custom plugin market index (format: 1), and isolated Desktop QA tooling. |
| 95 | [ccwsq/dsh-plugin-task-complete-reminder-v2](https://github.com/ccwsq/dsh-plugin-task-complete-reminder-v2) | 0 | 2026-12-30 | 2026-12-30 | Task Complete Reminder v2.1: selectable reminder modes (music only / whip only / both), corner tiger whip character, shout, whip sound and native DSH window shake. Publisher: mike wen. |
| 96 | [ch1llness/dsh-theme-gbc](https://github.com/ch1llness/dsh-theme-gbc) | 0 | 2026-12-30 | 2026-12-30 | Girls Band Cry (TOGENASHI TOGEARI) 1080p60 animated theme plugin for DeepSeek Harness · 《哭泣少女乐队》DSH 动态演出壁纸与开机动画主题 |
| 97 | [chaixy1/dsh-side-chat](https://github.com/chaixy1/dsh-side-chat) | 0 | 2026-12-30 | 2026-12-30 | Side conversations for DeepSeek Harness: branch with context, ask in the sidebar. |
| 98 | [ChenCangXuan/dsh-subagent-ops](https://github.com/ChenCangXuan/dsh-subagent-ops) | 0 | 2026-11-13 | 2026-12-30 | DSH plugin: subagent ops suite — model pool load balancing, pool management UI, health probe and auto-revive. |
| 99 | [ChenCangXuan/dsh-workspace-dispatch](https://github.com/ChenCangXuan/dsh-workspace-dispatch) | 0 | 2026-11-13 | 2026-12-30 | DSH plugin: workspace &amp; session provisioning plus cross-directory session dispatch — hand a task to a real session in another project directory and get the report back. |
| 100 | [ChenXingLing/Meanwhile](https://github.com/ChenXingLing/Meanwhile) | 0 | 2026-12-30 | 2026-12-30 | 此间·Meanwhile：面向DSH AuraBot QQ聊天机器人的自主生活整合「在你与我交谈的间隙，生活从未停止」 |
| 101 | [Chuanzong1/dsh-path-peek](https://github.com/Chuanzong1/dsh-path-peek) | 0 | 2026-12-30 | 2026-12-30 | A small DeepSeek Harness plugin that makes Windows absolute paths in chat text clickable for reveal-in-Explorer. |
| 102 | [ChunfengIsCat/dsh-video-sprite-studio](https://github.com/ChunfengIsCat/dsh-video-sprite-studio) | 0 | 2026-12-30 | 2026-12-30 | Video-to-sprite studio for DeepSeek Harness: drag in a video, matte the character locally, pick action keyframes, edit game-state segments, and export per-state transparent sprite sheets, Atlas JSON and a ZIP. |
| 103 | [clarknu/dsh-km-mindmap](https://github.com/clarknu/dsh-km-mindmap) | 0 | 2026-12-30 | 2026-12-30 | View, edit and save KityMinder (.km) mind maps in the DeepSeek Harness right-sidebar document preview. |
| 104 | [CodeByJJ/dsh-plugin-kavel-studio](https://github.com/CodeByJJ/dsh-plugin-kavel-studio) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness (dsh) plugin connecting dsh to Kavel hosted Streamable HTTP MCP server with 3 AI video, image, and GIF workflow skills. |
| 105 | [coyomii/dsh-cat-runner](https://github.com/coyomii/dsh-cat-runner) | 0 | 2026-12-25 | 2026-12-30 | 框边喵 · DeepSeek Harness 桌面插件，支持 12 款皮肤、8 种性格、随机互动与会话状态提醒。 |
| 106 | [cui-2017/dsh-approval-zh](https://github.com/cui-2017/dsh-approval-zh) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 工具审批卡片中文显示，支持本地规则解析、原文核对与原生审批操作。 |
| 107 | [cui-2017/dsh-grant-center](https://github.com/cui-2017/dsh-grant-center) | 0 | 2026-12-30 | 2026-12-30 | Session-scoped, revocable grants for DSH Desktop |
| 108 | [Cuizi7/dsh-unscoped](https://github.com/Cuizi7/dsh-unscoped) | 0 | 2026-12-28 | 2026-12-30 | Codex-style workspace-less temporary sessions for DeepSeek Harness, with send-time 0700 directories, permanent session deletion, and residual directory cleanup. |
| 109 | [Cyber-SHI/dsh-plugin-vector-graph](https://github.com/Cyber-SHI/dsh-plugin-vector-graph) | 0 | 2026-12-30 | 2026-12-30 | 我是天才：词与名字的向量余弦相似度关系图，可下载 PNG。DSH 插件。 |
| 110 | [darrryZ/dsh-plugin](https://github.com/darrryZ/dsh-plugin) | 0 | 2026-12-29 | 2026-12-30 | Windows-only Keep Awake plugin for DeepSeek Harness: keeps the session active on AC power and adds a keep_awake control tool. |
| 111 | [Data-GenploriX/dsh-common-remote](https://github.com/Data-GenploriX/dsh-common-remote) | 0 | 2026-12-29 | 2026-12-30 | 手机端 PWA 桥：在 iPhone / Android 上和 DeepSeek Harness（DSH）与 OpenClaw 小龙虾对话——扫码配对、审批、附件、Web Push、Cloudflare 隧道、多智能体、可扩展适配器。 |
| 112 | [DearVampire/dsh-kernel-update](https://github.com/DearVampire/dsh-kernel-update) | 0 | 2026-12-30 | 2026-12-30 | Check for a newer dsh kernel from the sidebar footer and upgrade it in place: only changed packages are downloaded, the switch is one atomic pointer write, and a failed health check rolls back to the previous tree. |
| 113 | [Dh-atomheart/dsh-notify](https://github.com/Dh-atomheart/dsh-notify) | 0 | 2026-12-30 | 2026-12-30 | Always-on-top desktop notification cards for DeepSeek Harness: direct allow/reject for tool approvals, title-only completion notices, soft chimes, and a system-notification fallback. Windows/WPF. |
| 114 | [dmtr-io/dsh-1c-bsl-preview](https://github.com/dmtr-io/dsh-1c-bsl-preview) | 0 | 2026-12-30 | 2026-12-30 | 1C:Enterprise (BSL/OneScript) code preview plugin for DeepSeek Harness: syntax highlighting, Ctrl+F search, copy, and line navigation in the Sidebar document preview. |
| 115 | [DNPMBHC/Folio](https://github.com/DNPMBHC/Folio) | 0 | 2026-12-08 | 2026-12-30 | Folio（长期记忆）— 基于全新本地优先架构的 DeepSeek Harness AI 长期记忆插件，让 AI 真正记住你、越聊越懂你，且透明可控。 |
| 116 | [dpz945/dsh-upgrade-guard](https://github.com/dpz945/dsh-upgrade-guard) | 0 | 2026-12-30 | 2026-12-30 | DSH Upgrade Guard: inspect local plugins before upgrading, stop third-party plugins, and hand off to the official DeepSeek Harness updater. |
| 117 | [DSM93721/dsh-taihe](https://github.com/DSM93721/dsh-taihe) | 0 | 2026-12-30 | 2026-12-30 | Taihe (太和): dependency-free DeepSeek Harness bundle with an always-on eight-principle method, a user-supremacy agent preset, and three tools: taihe (cases, evidence, deliberation, action, handoff), taihe_check (deterministic verification), and taihe_gist (extractive context compression). |
| 118 | [DSM93721/taihe-research](https://github.com/DSM93721/taihe-research) | 0 | 2026-12-30 | 2026-12-30 | 太和开发研究档案（2026-12-30）：正理、儒行、止观、修、宫域、Beit Midrash、Logos、巴哈伊与 Din 九条默认系统研究线的原典调查、设计论证、独立复核与失败修复记录，以及九合一太和的整合研究。公开副本已脱敏；插件源码在 dsh-taihe。 |
| 119 | [dzc-dz/dsh-folderwatch](https://github.com/dzc-dz/dsh-folderwatch) | 0 | 2026-10-17 | 2026-12-30 | Wake the agent when a directory changes, with the diff and without the echo of its own writes. |
| 120 | [dzc-dz/dsh-reaper](https://github.com/dzc-dz/dsh-reaper) | 0 | 2026-10-17 | 2026-12-30 | Find and reclaim the orphan dev servers and watchers an agent session left behind. |
| 121 | [dzc-dz/dsh-wb-panel](https://github.com/dzc-dz/dsh-wb-panel) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness plugin: WorkBuddy / CodeBuddy account panel with multi-account pool, real remaining credits and daily auto check-in (bundled local wb-bridge). |
| 122 | [dzc-dz/dsh-which](https://github.com/dzc-dz/dsh-which) | 0 | 2026-10-17 | 2026-12-30 | Command resolution forensics: which file a command actually runs, what it shadows, and whether the copies agree. |
| 123 | [dzy1145/dsh-zhapi-factory](https://github.com/dzy1145/dsh-zhapi-factory) | 0 | 2026-12-30 | 2026-12-30 | 扎啤工厂 · 在 DeepSeek Harness 内批量编剧、审稿、制作 1080p 竖屏动画，按抖音账号独立排期发布。 |
| 124 | [Eanrach/dsh-auto-workspace-router](https://github.com/Eanrach/dsh-auto-workspace-router) | 0 | 2026-12-30 | 2026-12-30 | DSH 插件：会话分类器。按新会话首条消息自动归类到已有或新建工作区，支持分类规则和工作区母目录设置，并修复迁移后的文件引用。 |
| 125 | [elfgzp/dsh-session-hopper](https://github.com/elfgzp/dsh-session-hopper) | 0 | 2026-12-30 | 2026-12-30 | DSH 串门 · Session Hopper。在同一个 DeepSeek Harness 工作区打开多台电脑的会话，按机器分组并排续聊，使用目标机的模型和插件。 |
| 126 | [emilia-lj/dsh-emilia-theme](https://github.com/emilia-lj/dsh-emilia-theme) | 0 | 2026-12-30 | 2026-12-30 | An Emilia-themed appearance plugin for DeepSeek Harness: a magic-factor boot screen, ten built-in backgrounds, six colour families, per-mood colours and local avatars, built only on the public slot and theme APIs. |
| 127 | [erwaFu/dsh-session-changes](https://github.com/erwaFu/dsh-session-changes) | 0 | 2026-12-30 | 2026-12-30 | Shows the files changed in this conversation as Git-style diffs in the right sidebar. |
| 128 | [Feiry-zZ/dsh-ui-accent](https://github.com/Feiry-zZ/dsh-ui-accent) | 0 | 2026-11-08 | 2026-12-30 | DeepSeek Harness（DSH）界面配色插件 · Accent colors for DeepSeek Harness (DSH) |
| 129 | [fenix19830717a-sudo/methodology-pack](https://github.com/fenix19830717a-sudo/methodology-pack) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 认知方法插件 · 可叠加预设、任务图谱、前提审计、反例传播与证据验证 \| DSH plugin |
| 130 | [fishtofish/dsh-wechat-lite](https://github.com/fishtofish/dsh-wechat-lite) | 0 | 2026-12-29 | 2026-12-30 | 个人微信 ClawBot 桥接 DeepSeek Harness：支持文字、图片、文件双向收发、微信端审批与提问、数字菜单切换工作区/会话。 |
| 131 | [geneloop-team/motif-dsh-plugin](https://github.com/geneloop-team/motif-dsh-plugin) | 0 | 2026-12-30 | 2026-12-30 | GeneLoop Motif for DeepSeek Harness Desktop · 插件索引与安装源 |
| 132 | [getfigala/dsh-figala](https://github.com/getfigala/dsh-figala) | 0 | 2026-12-30 | 2026-12-30 | Figala plugin for DSH: put an app online from a conversation, with its database. Skills and the hosted MCP server of an app platform in the EU. |
| 133 | [GHYHC/dsh-commandcode-usage](https://github.com/GHYHC/dsh-commandcode-usage) | 0 | 2026-12-30 | 2026-12-30 | Real-time CommandCode plan usage capsule for DeepSeek Harness: 5-hour, weekly, and monthly quotas, draggable panel, MIT licensed. |
| 134 | [gifts1912/figurebridge](https://github.com/gifts1912/figurebridge) | 0 | 2026-12-30 | 2026-12-30 | Mermaid转PPT与流程图：为科研绘图提供论文流程图和答辩PPT布局，将Mermaid流程图排成论文单栏和答辩横版，导出可编辑PPT形状、连接线和SVG矢量图。本机处理，结果请复核。 Mermaid to PPT &amp; SVG: Parse flowcharts, Compare layouts, Export editable PPTX. Local processing in DeepSeek Harness. Review before exporting. |
| 135 | [gifts1912/formulacheck](https://github.com/gifts1912/formulacheck) | 0 | 2026-12-30 | 2026-12-30 | 公式编号与交叉引用检查：对Word公式进行公式检查，排查公式编号、重复编号、引用断链与符号定义，导出符号表及经确认的编号修复副本。本机处理，结果请复核。 Equation Numbers &amp; References: Audit equation numbers, Trace Word bookmarks, Export symbol tables. Local processing in DeepSeek Harness. Review before exporting. |
| 136 | [gifts1912/labreport](https://github.com/gifts1912/labreport) | 0 | 2026-12-30 | 2026-12-30 | 实验报告整理与Word模板回填：按实验报告模板和评分项匹配实验截图、实验数据表和代码，检查缺件，导出Word实验报告副本和Excel清单。本机处理，结果请复核。 Lab Reports &amp; Word Templates: Match screenshots, Flag missing data, Fill DOCX templates. Local processing in DeepSeek Harness. Review before exporting. |
| 137 | [gifts1912/projectdefense](https://github.com/gifts1912/projectdefense) | 0 | 2026-12-30 | 2026-12-30 | 毕业设计答辩与源码核对：将毕设任务书、功能清单与源码、测试记录逐项对照，生成答辩演示路线和模拟答辩追问。本机处理，结果请复核。 Project Defense &amp; Code Map: Trace requirements, Locate code evidence, Plan a defense demo. Local processing in DeepSeek Harness. Review before exporting. |
| 138 | [gifts1912/repropack](https://github.com/gifts1912/repropack) | 0 | 2026-12-30 | 2026-12-30 | 数学建模提交与科研代码打包：检查数模竞赛附件、脚本依赖、数据缺失与匿名风险，生成运行说明、文件清单和ZIP交付包。本机处理，结果请复核。 Research Code Packaging: Inspect dependencies, Review sensitive files, Package a research ZIP. Local processing in DeepSeek Harness. Review before exporting. |
| 139 | [gifts1912/thesissync](https://github.com/gifts1912/thesissync) | 0 | 2026-12-30 | 2026-12-30 | 论文一致性检查与中英文摘要核对：检查术语一致性，对照论文摘要、结论和正文，标出百分比、单位与术语不一致，导出双语对照和术语表。本机处理，结果请复核。 Thesis Consistency &amp; Abstracts: Compare abstracts, Review numerical claims, Export a glossary. Local processing in DeepSeek Harness. Review before exporting. |
| 140 | [gifts1912/tutorreply](https://github.com/gifts1912/tutorreply) | 0 | 2026-12-30 | 2026-12-30 | 盲审意见回复与论文修改说明：提取导师批注和Word批注，对照新旧稿定位修改证据，起草审稿意见回复，填写学校修改说明表。本机处理，结果请复核。 Reviewer Replies &amp; Revisions: Read Word comments, Compare revisions, Draft reviewer responses. Local processing in DeepSeek Harness. Review before exporting. |
| 141 | [Ginorva/dsh-progress](https://github.com/Ginorva/dsh-progress) | 0 | 2026-12-29 | 2026-12-30 | Local-first cross-project progress &amp; task tracker for DeepSeek Harness — lives in the conversation view bar, auto-detects multi-subproject workspaces, proactively captures goals/bugs/tasks from chat, and supports idempotent sync-import. |
| 142 | [GJiaKun/dsh-prompt-plus](https://github.com/GJiaKun/dsh-prompt-plus) | 0 | 2026-12-30 | 2026-12-30 | DSH 提示词增强：结合当前对话和项目内容，一键改写草稿。 |
| 143 | [glentao-dev/deepseek-harness-workspace](https://github.com/glentao-dev/deepseek-harness-workspace) | 0 | 2026-12-30 | 2026-12-30 | Unified DeepSeek Harness workspace: UI components, screenshot plugin, installers and merged DSH projects (glentao-dev) |
| 144 | [gosharplite/dsh-assistant-text-tone](https://github.com/gosharplite/dsh-assistant-text-tone) | 0 | 2026-12-30 | 2026-12-30 | An unofficial DeepSeek Harness plugin that softens assistant reply text in the dark theme. |
| 145 | [gyf1995/dsh-business-analysis-kit](https://github.com/gyf1995/dsh-business-analysis-kit) | 0 | 2026-12-30 | 2026-12-30 | DSH 商业分析工具包：确定性计算器、World Bank 宏观数据、Web 工作台与多格式报告导出。 |
| 146 | [Gyhl8/dsh-countdown-timer](https://github.com/Gyhl8/dsh-countdown-timer) | 0 | 2026-12-27 | 2026-12-30 | DeepSeek Harness 的倒计时插件 |
| 147 | [haijiaoshou/dsh-claude-atelier](https://github.com/haijiaoshou/dsh-claude-atelier) | 0 | 2026-12-30 | 2026-12-30 | Unofficial Claude Desktop-style skin for DeepSeek Harness — light/dark themes, measured sidebar and home composer, bilingual UI and local update controls. |
| 148 | [hctymlbrsy1/dsh-turn-colors](https://github.com/hctymlbrsy1/dsh-turn-colors) | 0 | 2026-12-30 | 2026-12-30 | Colour-code key turns on the DSH chat history rail. |
| 149 | [heipiao233/dsh-cancel-reason](https://github.com/heipiao233/dsh-cancel-reason) | 0 | 2026-12-06 | 2026-12-30 | DSH plugin: ask why a command was stopped, then return the reason inside that command's tool result or its background-job completion notice. |
| 150 | [hexiaotan/dsh-task-pulse](https://github.com/hexiaotan/dsh-task-pulse) | 0 | 2026-12-30 | 2026-12-30 | 把任务清单、执行状态和耗时，变成一张浮在输入框上方的任务驾驶舱和一条底部进度胶囊；每次开始任务自动亮起，让长任务一眼可读。 |
| 151 | [houshenlino/dsh-subagent-model-gate](https://github.com/houshenlino/dsh-subagent-model-gate) | 0 | 2026-12-30 | 2026-12-30 | Per-model subagent gate for DeepSeek Harness |
| 152 | [hqswyyds886/dsh-workbuddy-pill](https://github.com/hqswyyds886/dsh-workbuddy-pill) | 0 | 2026-12-30 | 2026-12-30 | ⚠️ Renamed to QuotaNova → https://github.com/hqswyyds886/quota-nova |
| 153 | [hualongAI/opencode-hualong-auth](https://github.com/hualongAI/opencode-hualong-auth) | 0 | 2026-12-29 | 2026-12-30 | 华龙算力 Magpie 供应商插件 · API Key 登录、模型同步、对话与用量查询 |
| 154 | [huazhaoyishiba/dsh-audio-cinema](https://github.com/huazhaoyishiba/dsh-audio-cinema) | 0 | 2026-12-29 | 2026-12-30 | 音影院是 DeepSeek Harness 的原生音乐与影视插件，支持歌曲搜索、分类歌单、同步歌词、影视多站搜索和在线播放，兼容 LX 自定义音源与 zyfun 站点配置。 |
| 155 | [hunwenpinghao/dsh-superagent](https://github.com/hunwenpinghao/dsh-superagent) | 0 | 2026-12-30 | 2026-12-30 | DSH 0.4 adaptation of @reserendipity/dsh-superagent 0.2.10: GitHub issues/PRs, local inbox and optional Feishu events as isolated DSH agent tickets. |
| 156 | [idultra3/DSH-AUTO-Computer-Use](https://github.com/idultra3/DSH-AUTO-Computer-Use) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness（DSH）插件：调用官方 /computer-use 技能后，自动批准当前会话的 Computer Use 首次提示、应用访问与系统键鼠授权；带左侧栏状态页、总开关和 DSH 版本兼容诊断。仅放行 CUA 请求，其他工具审批不变，不能绕过 Windows UAC、锁屏或系统权限。 |
| 157 | [iTenki/dsh-baize-memory](https://github.com/iTenki/dsh-baize-memory) | 0 | 2026-12-21 | 2026-12-30 | Official DeepSeek Harness plugin for Baize Memory — a Multi AI Memory layer for individuals and teams with Memory Spaces, Active Hooks, Skills &amp; bi-temporal recall. |
| 158 | [ItsukiYi/ds-harness-remote-makuri](https://github.com/ItsukiYi/ds-harness-remote-makuri) | 0 | 2026-12-30 | 2026-12-30 | Custom ds-harness-remote build using self-hosted remote.makuri.tech Server with one-command Windows installer |
| 159 | [ivy-lyy/dsh-unfinished-inbox](https://github.com/ivy-lyy/dsh-unfinished-inbox) | 0 | 2026-12-30 | 2026-12-30 | 给 DSH 的本地待办收件箱：用你配置的模型回看历史对话，把还没拍板、还没落实或没有下文的事整理成可搜索、可筛选的清单。 |
| 160 | [JiaYuanZhang-space/dsh-java-console](https://github.com/JiaYuanZhang-space/dsh-java-console) | 0 | 2026-12-28 | 2026-12-30 | SpringDock 是自研的本地 Spring Boot 服务驾驶舱，用来替代“只为了启停和看日志而打开 IDEA”的场景。 |
| 161 | [jie213/-](https://github.com/jie213/-) | 0 | 2026-01-18 | 2026-12-30 | DeepSeek Harness 插件 / Python CLI：把微信里已购买的有赞知识店铺课程（HLS 视频、PDF 讲义）下载到本地离线学习。 |
| 162 | [Jielieva/dsh-agent-manager](https://github.com/Jielieva/dsh-agent-manager) | 0 | 2026-12-30 | 2026-12-30 | DSH 插件：多智能体任务编排（团队 / 深度攻坚 / 蜂群）与自动验证 |
| 163 | [Jielieva/dsh-organized-memory](https://github.com/Jielieva/dsh-organized-memory) | 0 | 2026-12-30 | 2026-12-30 | DSH 插件：跨会话整理记忆 |
| 164 | [jietian10/dsh-sidebar-pin-memory](https://github.com/jietian10/dsh-sidebar-pin-memory) | 0 | 2026-12-30 | 2026-12-30 | Remember unpin choices for left-sidebar panels in DeepSeek Harness (DSH): unpinned panels stay out across restarts, reloads, and plugin reloads. |
| 165 | [Jimmy-ui456/dsh-bioscope](https://github.com/Jimmy-ui456/dsh-bioscope) | 0 | 2026-12-30 | 2026-12-30 | 生研观察 BioScope · DeepSeek Harness 文献检索、摘要对读、收藏与每日简报插件。 |
| 166 | [Jimmy-ui456/dsh-literature-search](https://github.com/Jimmy-ui456/dsh-literature-search) | 0 | 2026-12-30 | 2026-12-30 | 文献检索与证据整理 · DeepSeek Harness 插件，支持检索计划、证据核对、论文表格提取和 Word/Zotero 引文检查。 |
| 167 | [jingyio/geneloop-dsh-plugin](https://github.com/jingyio/geneloop-dsh-plugin) | 0 | 2026-12-30 | 2026-12-30 | GeneLoop Plugin for DeepSeek Harness (DSH): 0-LLM local learning, partial script folding, and zero-schema read-only tool continuation. |
| 168 | [jmdzwt/dsh-schulte-grid](https://github.com/jmdzwt/dsh-schulte-grid) | 0 | 2026-12-29 | 2026-12-30 | 舒尔特方格注意力训练 DSH 插件：基础 / 不规则 / 圆盘盘面、颜色与旋转干扰、打卡与最佳记录；数据仅保存在本机。 |
| 169 | [joge11791-web/sleep-companion-dsh-plugin](https://github.com/joge11791-web/sleep-companion-dsh-plugin) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness bundle registering the sleep-companion bedtime relaxation skill (18+, free public welfare). |
| 170 | [jojojo-quant/dsh-cache-predict](https://github.com/jojojo-quant/dsh-cache-predict) | 0 | 2026-12-30 | 2026-12-30 | Codex-style same-prefix Prompt Cache next-message predictions for DeepSeek Harness (Web &amp; Desktop) \| 同前缀缓存复用输入框下一句流式预测插件 |
| 171 | [jojoman2024/dsh-release](https://github.com/jojoman2024/dsh-release) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness skill: release/publish to GitHub and npm with trusted publishing and on-demand protocols |
| 172 | [jojoman2024/dsh-team-orchestrator](https://github.com/jojoman2024/dsh-team-orchestrator) | 0 | 2026-12-30 | 2026-12-30 | DSH plugin: team presets, mind-map editor, per-member model routing &amp; failover, and slash-command team editing for native Agent Teams. |
| 173 | [juice094/dsh-job-hub](https://github.com/juice094/dsh-job-hub) | 0 | 2026-12-30 | 2026-12-30 | Local-first, human-in-the-loop job aggregation and application assistant for DeepSeek Harness (DSH). Local SQLite, optional Ollama ranking, read-only collection, explicit user approval. |
| 174 | [Kauchy-Cshwarz/dsh-pet-plugin-public](https://github.com/Kauchy-Cshwarz/dsh-pet-plugin-public) | 0 | 2026-12-30 | 2026-12-30 | 公开源码副本：桌面智能体的动作/长期记忆/记忆管理agent/窗口机制；原角色贴图已替换为程序生成的纯色占位纹理。AGPL-3.0-or-later. |
| 175 | [kcck-tools/dsh-message-delete](https://github.com/kcck-tools/dsh-message-delete) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness plugin: delete one user question and its turn from model context (keeps the original log). |
| 176 | [kcck-tools/dsh-session-move](https://github.com/kcck-tools/dsh-session-move) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness plugin: move a conversation to another project from the sidebar menu or by drag and drop. |
| 177 | [kdv6751-hub/dsh-audio-transcriber](https://github.com/kdv6751-hub/dsh-audio-transcriber) | 0 | 2026-12-30 | 2026-12-30 | Local audio transcription plugin for DeepSeek Harness with speaker diarization, editable speaker names and voice merging, optional timestamps, and local Qwen or keyword summaries. |
| 178 | [kyriez77/dsh-better-conversation-turn-jump](https://github.com/kyriez77/dsh-better-conversation-turn-jump) | 0 | 2026-12-13 | 2026-12-30 | Better conversation-turn navigation in DeepSeek Harness — jump to the previous or next prompt with two arrows beside the chat, or with a mouse wheel / two-finger swipe. |
| 179 | [lamweilun/dsh-plus](https://github.com/lamweilun/dsh-plus) | 0 | 2026-12-29 | 2026-12-30 | Owner tools for DeepSeek Harness Desktop: remote access, session deletion, global instruction and skill editing, subagent roles, HTML diagrams, and a local memory vault. |
| 180 | [lancelotlee/dsh-delete-session](https://github.com/lancelotlee/dsh-delete-session) | 0 | 2026-12-30 | 2026-12-30 | Manage and permanently delete archived DeepSeek Harness (DSH) sessions grouped by workspace |
| 181 | [Lanshuangan/dsh-ai-talent-assessment](https://github.com/Lanshuangan/dsh-ai-talent-assessment) | 0 | 2026-12-30 | 2026-12-30 | 把 ai-talent-assessment 技能封装为 DeepSeek Harness 插件：评估 2026 年 AI 使用能力（L1–L4），生成可校验的中文 PNG 报告。 |
| 182 | [laofeipi/dsh-dafish-feed](https://github.com/laofeipi/dsh-dafish-feed) | 0 | 2026-12-29 | 2026-12-30 | Read-only local feed bridging DeepSeek Harness and a Wallpaper Engine web wallpaper (zero deps, loopback-only, anonymous). |
| 183 | [LaoYueHanNi/dsh-workspace-hub](https://github.com/LaoYueHanNi/dsh-workspace-hub) | 0 | 2026-12-30 | 2026-12-30 | 面向 DeepSeek Harness 0.4 的多项目产品面板与需求多目录工作区枢纽插件：按需求懒建多目录工作区、AGENTS.md 受控同步、会话谱系拓扑与 Mermaid 流程图视图。 |
| 184 | [LapStdy/dsh-auto-resume](https://github.com/LapStdy/dsh-auto-resume) | 0 | 2026-12-30 | 2026-12-30 | DSH 会话接续插件：上下文占用达到阈值时自动生成交接卡、开启新会话并中继在飞项 |
| 185 | [LEEKINBUN-dsh-tools/dsh-watch](https://github.com/LEEKINBUN-dsh-tools/dsh-watch) | 0 | 2026-12-30 | 2026-12-30 | 追踪 DSH 插件的上游依赖、版本发布与接口变化，按需提醒。 \| Track upstream dependencies, releases, and API changes for DSH plugins. Get alerts for the changes you choose. |
| 186 | [leizhiyou/dsh-workspace-hub](https://github.com/leizhiyou/dsh-workspace-hub) | 0 | 2026-12-30 | 2026-12-30 | Workspace task center plugin for DeepSeek Harness: requirements, tasks, memory, timeline and session dispatch |
| 187 | [leoncjgjk/dsh-kado-safety](https://github.com/leoncjgjk/dsh-kado-safety) | 0 | 2026-12-30 | 2026-12-30 | 一个 DSH（DeepSeek Harness）的kado轮询插件：接管发往 kado 端点的 LLM 请求，并自动生成和管理 safety_identifier。 |
| 188 | [Lesky-jun/wechat-db-decrypt-plugin](https://github.com/Lesky-jun/wechat-db-decrypt-plugin) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness plugin: decrypt your own local Linux WeChat 4.x database and query/export chat records. |
| 189 | [lightluomeng/dsh-moss-team](https://github.com/lightluomeng/dsh-moss-team) | 0 | 2026-12-30 | 2026-12-30 | MOSS team DSH plugin |
| 190 | [ligyff/dsh-storycraft](https://github.com/ligyff/dsh-storycraft) | 0 | 2026-12-30 | 2026-12-30 | Children's picture book MCP Apps card plugin for DeepSeek Harness: host model writes stories, host image tools draw illustrations, with PDF export. |
| 191 | [lin777-PenTest/dsh-pentest-scope](https://github.com/lin777-PenTest/dsh-pentest-scope) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness plugin: authorized penetration-test scope guard and operation ledger. 授权范围校验与操作留痕，纯本地、零网络、零运行时依赖。 |
| 192 | [linst69/dsh-skydive](https://github.com/linst69/dsh-skydive) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 的 Windows 桌面助手插件。支持语音听写、窗口标注与逐步确认的鼠标键盘操作。 |
| 193 | [liushiye579/dsh-mode-studio](https://github.com/liushiye579/dsh-mode-studio) | 0 | 2026-12-19 | 2026-12-30 | Agent 模式工作室：为 DeepSeek Harness (DSH) 创建可持久保存的 Agent 模式，并按模式精细开关工具以节省上下文。 |
| 194 | [Lixxcn/dsh-sidebar-mermaid](https://github.com/Lixxcn/dsh-sidebar-mermaid) | 0 | 2026-12-30 | 2026-12-30 | Render Mermaid diagrams in the DSH sidebar Markdown preview |
| 195 | [lky5246/dsh-composer-comfort](https://github.com/lky5246/dsh-composer-comfort) | 0 | 2026-12-30 | 2026-12-30 | DSH Composer Comfort: draggable composer height, Alt+Enter newline, and cleaner controls for DeepSeek Harness. |
| 196 | [LLLL444-STAR/ll-da-fei-yu](https://github.com/LLLL444-STAR/ll-da-fei-yu) | 0 | 2026-12-30 | 2026-12-30 | LL 的大肥鱼：DSH 人格插件（大肥鱼/雨宫洛，全局与仅本对话生效，注入系统提示词） \| Persona plugin for DeepSeek Harness |
| 197 | [lllszzz/dsh-codex-sessions](https://github.com/lllszzz/dsh-codex-sessions) | 0 | 2026-12-30 | 2026-12-30 | Manage local Codex sessions from DSH: layered transcript, approvals, broadcast dispatch, and parallel agent tools. |
| 198 | [locxiang/dsh-game-workflow](https://github.com/locxiang/dsh-game-workflow) | 0 | 2026-12-30 | 2026-12-30 | Conversation-first AI game director plugin for DeepSeek Harness: feature packets, real Git/npm delivery checks, layered subagent charters, and user-owned design/playtest decisions. |
| 199 | [locxiang/dsh-workspace-studio](https://github.com/locxiang/dsh-workspace-studio) | 0 | 2026-12-30 | 2026-12-30 | Workspace Studio for DeepSeek Harness: editable workspace cards, native recent-activity ordering, folder tinting, expand modes, direct folder opening, and optional AI name and description suggestions. |
| 200 | [lookout1992/dsh-task-hub](https://github.com/lookout1992/dsh-task-hub) | 0 | 2026-12-30 | 2026-12-30 | Generic task kanban plugin for DeepSeek Harness: tasks.json store, zero-token patrol reminders, recurring tasks, Chinese time parsing, markdown intake, local search |
| 201 | [lpf20200901/dsh-personal-kit](https://github.com/lpf20200901/dsh-personal-kit) | 0 | 2026-12-30 | 2026-12-30 | 给 DSH（DeepSeek Harness）用的私有 Git 个人技能与插件库：按需安装、预览、批量同步库里的技能与插件快照，也能管理本机技能的启停、导入与回收站。 |
| 202 | [lrgtaiji/dsh-appearance-studio](https://github.com/lrgtaiji/dsh-appearance-studio) | 0 | 2026-12-30 | 2026-12-30 | Dark-mode appearance tuning for DeepSeek Harness: softer text, charcoal backgrounds, and typography controls. |
| 203 | [lrgtaiji/dsh-goal-relentless](https://github.com/lrgtaiji/dsh-goal-relentless) | 0 | 2026-12-30 | 2026-12-30 | Keep a DSH goal working until its objective is verified: deny blocked, auto-extend and resume interrupted rounds, and lock completion behind goal_verify. |
| 204 | [LumiACGN/dsh-codekit](https://github.com/LumiACGN/dsh-codekit) | 0 | 2026-12-30 | 2026-12-30 | Lightweight CodeMirror 6 code browser, editor, Quick Open, global search/replace, and file-management plugin for DeepSeek Harness (DSH). License: MITNC-1.0 (source-available). |
| 205 | [luo751/dsh-think-slim](https://github.com/luo751/dsh-think-slim) | 0 | 2026-12-30 | 2026-12-30 | KV-cache-safe, non-degrading cognitive efficiency and token-saving plugin for DeepSeek Harness (DSH) |
| 206 | [LZJ15214/dsh-architect-talent-tree](https://github.com/LZJ15214/dsh-architect-talent-tree) | 0 | 2026-12-30 | 2026-12-30 | Ready-to-study system-architecture talent tree for DeepSeek Harness: 23 chapter goals, 718 prerequisite-linked knowledge points, and a clean first run for every learner. |
| 207 | [majia007/dsh-workspace-mods](https://github.com/majia007/dsh-workspace-mods) | 0 | 2026-12-02 | 2026-12-30 | Multi-dir workgroups (writable roots, @); sidebar latest-update sort, status marks; archiving; git worktrees; named subagents, create/control sessions &amp; recall. |
| 208 | [malila2258/dsh-session-archive-room](https://github.com/malila2258/dsh-session-archive-room) | 0 | 2026-12-30 | 2026-12-30 | 一个为DSH准备的已归档会话管理插件，添加了一个管理页面与AI自动分类的功能。 |
| 209 | [maozhuoshushu/dsh-effort-autofill](https://github.com/maozhuoshushu/dsh-effort-autofill) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 插件：为缺少档位的自定义 API 对话模型自动补齐 reasoningEfforts。 |
| 210 | [maozhuoshushu/dsh-park-gate](https://github.com/maozhuoshushu/dsh-park-gate) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 停驻闸：拦住 wait_agent 的超长原地等待，给模型明确的下一步。 |
| 211 | [maozhuoshushu/dsh-round-sweep](https://github.com/maozhuoshushu/dsh-round-sweep) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 回合清理闸：每轮收尾先检视产物，垃圾经审计进 Windows 回收站。 |
| 212 | [maozhuoshushu/dsh-subagent-model-switch](https://github.com/maozhuoshushu/dsh-subagent-model-switch) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 子代理模型热切换：原地切换 provider / model / reasoning effort。 |
| 213 | [MiakoVoid/dsh-pin-session-header](https://github.com/MiakoVoid/dsh-pin-session-header) | 0 | 2026-12-30 | 2026-12-30 | DSH plugin: Recent section above Workspaces and session pin button |
| 214 | [min684/dsh-huawei-cloud-space](https://github.com/min684/dsh-huawei-cloud-space) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 插件：华为云空间（云盘）接入，hwcloud_space 工具浏览、搜索、上传、下载和整理云盘文件。 |
| 215 | [miorin-chan/dsh-mobile-utilities](https://github.com/miorin-chan/dsh-mobile-utilities) | 0 | 2026-12-30 | 2026-12-30 | Five independent phone controls for the sidebar, iOS top spacing, swipe navigation, message field focus and collapsing the composer. |
| 216 | [miorin-chan/dsh-plugin-utilities](https://github.com/miorin-chan/dsh-plugin-utilities) | 0 | 2026-12-30 | 2026-12-30 | Toggle the Plugins panel with a shortcut, choose its opening tab and arrange tabs. |
| 217 | [miorin-chan/dsh-workspace-commands](https://github.com/miorin-chan/dsh-workspace-commands) | 0 | 2026-12-29 | 2026-12-30 | Find project commands in the session header or sidebar, pin favorites and run them on your machine. |
| 218 | [mM513084743/dsh-xiaoai-session](https://github.com/mM513084743/dsh-xiaoai-session) | 0 | 2026-12-30 | 2026-12-30 | XiaoAI voice Q&amp;A with a dedicated DeepSeek Harness session |
| 219 | [mngerasimenko/dsh-subagent-model-info](https://github.com/mngerasimenko/dsh-subagent-model-info) | 0 | 2026-12-30 | 2026-12-30 | DSH (DeepSeek Harness) plugin: show provider and model of each subagent in the native Subagents hover card - live and from history for old sessions. |
| 220 | [Mr-Maidong/dsh-plugin-boundless](https://github.com/Mr-Maidong/dsh-plugin-boundless) | 0 | 2026-12-30 | 2026-12-30 | Boundless (无边画板) canvas plugin for DeepSeek Harness: a header button opens a diagramming panel, and the agent drives the same canvas through canvas_* tools. Includes a 2063-icon searchable asset library. |
| 221 | [MrWhatHuang/dsh-active-sessions](https://github.com/MrWhatHuang/dsh-active-sessions) | 0 | 2026-12-30 | 2026-12-30 | Active sessions area above the Workspace list for the DeepSeek Harness sidebar. |
| 222 | [Mujio-killer/dsh-esp32-workbench](https://github.com/Mujio-killer/dsh-esp32-workbench) | 0 | 2026-12-30 | 2026-12-30 | ESP32 hardware gallery for DeepSeek Harness: a left-sidebar panel with curated projects, screenshots, cost estimates, difficulty ratings and video links. |
| 223 | [Myn-wmyz/dsh-liangwenfeng-countdown](https://github.com/Myn-wmyz/dsh-liangwenfeng-countdown) | 0 | 2026-12-30 | 2026-12-30 | 在梁文峰时期打开 DSH 时，用一个小弹窗显示距离梁文谷还有多久。 |
| 224 | [myreelsai/myreels-studio](https://github.com/myreelsai/myreels-studio) | 0 | 2026-11-26 | 2026-12-30 | MyReels Studio 是一个用于 DeepSeek Harness 的短剧制作插件。它把剧本分析、角色与场景资产、分镜视频和整集成片串联到一个工作区中，由会话里的 agent 驱动执行。 |
| 225 | [Nihahah/dsh-match-center](https://github.com/Nihahah/dsh-match-center) | 0 | 2026-12-30 | 2026-12-30 | 在 DeepSeek Harness 侧栏关注足球球队：赛前预告、实时比分、关键事件与完场总结。 |
| 226 | [nihaomengi/dsh-agent-usage-panel](https://github.com/nihaomengi/dsh-agent-usage-panel) | 0 | 2026-12-30 | 2026-12-30 | Agent Usage · DeepSeek Harness sidebar for local token usage, per-model costs, trends and session details. 本机用量、模型费用、会话明细与趋势。 |
| 227 | [ORIOW/dsh-mpp-sync](https://github.com/ORIOW/dsh-mpp-sync) | 0 | 2026-12-30 | 2026-12-30 | DSH 插件：每次 DSH 启动后只读同步 MS Project (.mpp) 进展到项目管理器工作台 |
| 228 | [panpan75/dsh-session-delete](https://github.com/panpan75/dsh-session-delete) | 0 | 2026-12-30 | 2026-12-30 | Adds a Delete session action to the DSH Web session menu that permanently removes a session and its subagent descendants. |
| 229 | [paulmcfarlandsv575-netizen/dsh-master-dicklup](https://github.com/paulmcfarlandsv575-netizen/dsh-master-dicklup) | 0 | 2026-12-29 | 2026-12-30 | Dicklup Master — project orchestration plugin for DeepSeek Harness |
| 230 | [PCP-SHOP/dsh-a6api-cost](https://github.com/PCP-SHOP/dsh-a6api-cost) | 0 | 2026-12-30 | 2026-12-30 | DSH plugin: actual a6api spend — per chat, today, current month and total, reconciled against the a6api billing log. |
| 231 | [PengWIN111/dsh-plugins](https://github.com/PengWIN111/dsh-plugins) | 0 | 2026-10-30 | 2026-12-30 | Six self-built plugins for the DeepSeek Harness desktop client on Windows: notifications, AI image generation, token stats, per-teammate models, uncommitted-work reminders, project board. |
| 232 | [Philia-ripple/dsh-theme-hyacine](https://github.com/Philia-ripple/dsh-theme-hyacine) | 0 | 2026-12-30 | 2026-12-30 | 虹隽晨昏 · DeepSeek Harness 风堇浅色主题。立绘与虹光、19 句晨昏问候、樱粉风铃与像素颜文字。 |
| 233 | [ProxyWang/dsh-plugin-kit](https://github.com/ProxyWang/dsh-plugin-kit) | 0 | 2026-11-11 | 2026-12-30 | dsh的综合型插件 |
| 234 | [Putsborough/dsh-media-reach](https://github.com/Putsborough/dsh-media-reach) | 0 | 2026-12-30 | 2026-12-30 | Read-only media accounts and a natural-language /find page handoff for DeepSeek Harness (Xiaohongshu, Bilibili, Weibo + Web). |
| 235 | [pykkkkk/quality-program-skills](https://github.com/pykkkkk/quality-program-skills) | 0 | 2026-12-30 | 2026-12-30 | Quality gates for Agent skills, READMEs, DSH plugins and open-source releases — local-first, Python 3 stdlib, MIT. |
| 236 | [QiangGeGood/dsh-plugin-figma-tools](https://github.com/QiangGeGood/dsh-plugin-figma-tools) | 0 | 2026-12-30 | 2026-12-30 | Read-only Figma REST tools for DeepSeek Harness (DSH): fetch node trees and export frame images into the workspace. |
| 237 | [qqw410440-tech/dsh-go-agy-quota](https://github.com/qqw410440-tech/dsh-go-agy-quota) | 0 | 2026-12-30 | 2026-12-30 | Native Antigravity (agy) quota mini-bar strip, 5h-on-weekly segmented projection meter, 5-min cache warmth indicator, VPN guard &amp; slash commands for DSH Go |
| 238 | [qubao-dsh-plugins/dsh-breakarmor](https://github.com/qubao-dsh-plugins/dsh-breakarmor) | 0 | 2026-12-30 | 2026-12-30 | DSH system-prompt plugin — section-level injection, sandwich mode, valve &amp; audit (MIT) |
| 239 | [qx-1024/dsh-diy-bg](https://github.com/qx-1024/dsh-diy-bg) | 0 | 2026-12-30 | 2026-12-30 | A lightweight wallpaper plugin for DeepSeek Harness that imports a local image and adjusts workspace and sidebar overlay opacity without changing the native settings dialog. |
| 240 | [rain-Qing/dsh-workbuddy](https://github.com/rain-Qing/dsh-workbuddy) | 0 | 2026-12-30 | 2026-12-30 | DSH credit display plugin plus local WorkBuddy credit proxy and Windows service manager |
| 241 | [RED4Z/dsh-taskbar-badge](https://github.com/RED4Z/dsh-taskbar-badge) | 0 | 2026-12-30 | 2026-12-30 | Windows taskbar badge plugin for DeepSeek Harness: green for completed tasks, orange for sessions waiting for confirmation. |
| 242 | [retbca-cyber/dsh-auto-recovery](https://github.com/retbca-cyber/dsh-auto-recovery) | 0 | 2026-12-30 | 2026-12-30 | 别让一句报错清空一场好对话。为 DeepSeek Harness 打造的对话自动恢复插件：报错、断线、意外退出后自动续跑，指数退避与次数上限；先核对再继续，避免重复操作，附可视化设置面板。 |
| 243 | [rp517045939/dsh-web-annotate](https://github.com/rp517045939/dsh-web-annotate) | 0 | 2026-12-30 | 2026-12-30 | 在 DeepSeek Harness 的右侧浏览器面板里框选 / 点选页面元素，写下批注并连同截图与定位发给模型 · Annotate elements inside the DSH sidebar browser and send the notes to the session. |
| 244 | [runer7266-glitch/dsh-doubao-checkin](https://github.com/runer7266-glitch/dsh-doubao-checkin) | 0 | 2026-12-30 | 2026-12-30 | Doubao daily check-in plugin for DeepSeek Harness (Windows): isolated browser login, DPAPI session, live credits &amp; expiry countdown, and standalone background check-in via Task Scheduler. |
| 245 | [runtowin6/dsh-plugin-project-manager](https://github.com/runtowin6/dsh-plugin-project-manager) | 0 | 2026-12-30 | 2026-12-30 | DSH plugin: sidebar project manager with weekly Gantt view, priorities, sub-tasks, and agent tools. |
| 246 | [samucc/dsh-plugin-bid-doc](https://github.com/samucc/dsh-plugin-bid-doc) | 0 | 2026-12-30 | 2026-12-30 | 服务类投标技术文件工作台：采购资料、可追溯底册、分章生成与人工采纳、检查、签认和 DOCX 交付；DeepSeek Harness 插件。 |
| 247 | [Scales-L/dsh-cost-bridge](https://github.com/Scales-L/dsh-cost-bridge) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 插件：把 Codex App Server 原生 token 用量接入 dsh-cost-meter 外部用量、会话「Codex 用量」页签与 dsh-pet 余额服务商 |
| 248 | [ShawThua/dsh-reconnect-guard](https://github.com/ShawThua/dsh-reconnect-guard) | 0 | 2026-12-30 | 2026-12-30 | Keep an open DSH web tab usable across a Host restart: detect the dead launch token (401) and send the tab through a configured portal landing page to pick up a fresh one. |
| 249 | [shensy1335/DSH-IO](https://github.com/shensy1335/DSH-IO) | 0 | 2026-12-30 | 2026-12-30 | 在雷鸟 iO 眼镜上浏览 DeepSeek Harness 任务，通过拨轮切换会话并发送确认后的语音稿。 |
| 250 | [shipyard-products/dsh-aistudio-cloud-provider](https://github.com/shipyard-products/dsh-aistudio-cloud-provider) | 0 | 2026-12-06 | 2026-12-30 | Compliant Google AI Studio (Gemini API) cloud provider plugin for DeepSeek Harness with matrix accounts and per-account quota enforcement |
| 251 | [shipyard-products/dsh-profile-backup-rollback-and-cloud-sync](https://github.com/shipyard-products/dsh-profile-backup-rollback-and-cloud-sync) | 0 | 2026-12-11 | 2026-12-30 | XWorkmate DSH plugin for profile snapshot backup, plugin list/version import-export, state rollback, and multi-account cloud sync |
| 252 | [shipyard-products/dsh-release-agent-loop](https://github.com/shipyard-products/dsh-release-agent-loop) | 0 | 2026-12-23 | 2026-12-30 | DSH release agent loop plugin aligned to shipyard-products |
| 253 | [shipyard-products/dsh-release-orchestrator](https://github.com/shipyard-products/dsh-release-orchestrator) | 0 | 2026-12-23 | 2026-12-30 | Multi-platform release orchestrator (macOS, Windows, Linux, iOS, Android) for shipyard-products |
| 254 | [shipyard-products/dsh-subagent-antigravity](https://github.com/shipyard-products/dsh-subagent-antigravity) | 0 | 2026-11-19 | 2026-12-30 | One-shot Google Antigravity subagent provider for DeepSeek Harness (dsh) |
| 255 | [shiroko20061214/dsh-go-myshiroko](https://github.com/shiroko20061214/dsh-go-myshiroko) | 0 | 2026-12-30 | 2026-12-30 | dsh-Go 聊天生图插件 · 在对话里调用图片工具并保存 PNG，支持自定义 OpenAI Chat Completions 渠道、Base URL 和图片模型，密钥由 App 管理 · MITNC-1.0 |
| 256 | [snlwyyd-spec/dsh-skill-manager](https://github.com/snlwyyd-spec/dsh-skill-manager) | 0 | 2026-12-30 | 2026-12-30 | Skill manager for DeepSeek Harness: list and card views, custom groups, enable/disable, import, and ClawHub market. |
| 257 | [SpikEEEEEE/dsh-agent-wake](https://github.com/SpikEEEEEE/dsh-agent-wake) | 0 | 2026-12-30 | 2026-12-30 | DSH generic self-scheduled wake-ups: agent-decided timers and file/web conditions, with a right-sidebar control panel. |
| 258 | [Stason1985/st-skills](https://github.com/Stason1985/st-skills) | 0 | 2026-12-29 | 2026-12-30 | 83 offline agent skills + seo-audit-4 recipe: Python 3.12 stdlib only, no API keys, no network. Install: npx -y skills add Stason1985/st-skills |
| 259 | [suhai2/dsh-composer-predictions](https://github.com/suhai2/dsh-composer-predictions) | 0 | 2026-12-30 | 2026-12-30 | 你读回复，小猫想下一句。DeepSeek Harness（DSH）输入框预测插件｜11 种小猫状态 · Tab 填入草稿 · Esc 忽略 · 悬停 3 秒回看低缓存命中轮次。仅限非商业使用。 |
| 260 | [SunShine00911/dsh-snowcraft](https://github.com/SunShine00911/dsh-snowcraft) | 0 | 2026-12-30 | 2026-12-30 | Snowcraft — 在 DeepSeek Harness 输入框上滚雪球、堆雪人、扔雪球。独立维护的源码版本。 |
| 261 | [sxk-1232/dsh-icloud-cn](https://github.com/sxk-1232/dsh-icloud-cn) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness（DSH）插件，在 Windows 上通过独立 Edge 会话访问中国区 iCloud，按应用设置访问、修改与本机确认权限。 |
| 262 | [Sylphinford/dsh-session-context-cap](https://github.com/Sylphinford/dsh-session-context-cap) | 0 | 2026-12-30 | 2026-12-30 | 为 DeepSeek Harness 每个会话单独设置上下文上限的插件：在输入框模型菜单中调低上限后，该会话会在自己的阈值提前自动压缩，不影响全局设置和其他会话。 |
| 263 | [Tangzhou572/dsh-cg-appreciation](https://github.com/Tangzhou572/dsh-cg-appreciation) | 0 | 2026-12-30 | 2026-12-30 | cg鉴赏：DSH 启动动画 + 侧栏随时看 CG 的非官方个人魔改版（基于 lxj5820/dsh-boot-animation 0.1.0，能用就不更新，建议支持原作者） |
| 264 | [Td0000000/dsh-voice-suite](https://github.com/Td0000000/dsh-voice-suite) | 0 | 2026-12-30 | 2026-12-30 | DSH plugin built on official Voice input &amp; Read aloud bundles: keyboard/side-button shortcuts, universal HTTP JSON local TTS, VRAM release, local WAV cache &amp; opt-in tag auto-speak. |
| 265 | [theRMM714/dsh-issues](https://github.com/theRMM714/dsh-issues) | 0 | 2026-12-30 | 2026-12-30 | dsh 的议题插件，让agent和人类通过议题跨会话协作。 |
| 266 | [tocmike/dsh-subagent-reasoning-control](https://github.com/tocmike/dsh-subagent-reasoning-control) | 0 | 2026-12-30 | 2026-12-30 | DSH subagent reasoning control（low / medium / high / max) |
| 267 | [Tongji-SESE-GuLab/Convolvex-MS](https://github.com/Tongji-SESE-GuLab/Convolvex-MS) | 0 | 2026-12-30 | 2026-12-30 | Auditable MS/DEMS inversion backend, web workbench and DeepSeek Harness plugin (dsh-convolvex-ms-workbench) |
| 268 | [tonyz777/dsh-workspace-migrator-unused-20261230](https://github.com/tonyz777/dsh-workspace-migrator-unused-20261230) | 0 | 2026-12-30 | 2026-12-30 | Workspace path migration plugin for DeepSeek Harness: read-only preflight and offline apply/rollback. |
| 269 | [trasin/dsh-plugin-session-delete](https://github.com/trasin/dsh-plugin-session-delete) | 0 | 2026-12-30 | 2026-12-30 | Right-click a session in DeepSeek Harness to permanently delete it, with a confirmation dialog. |
| 270 | [unhuman1146/dsh-x](https://github.com/unhuman1146/dsh-x) | 0 | 2026-12-30 | 2026-12-30 | DSH·X 为 DeepSeek Harness 整合模型选择、推理滑块、持续模式、Ultra 协作、个人资料与套餐额度环。 |
| 271 | [VickChen1992/dsh-schedule-rebind](https://github.com/VickChen1992/dsh-schedule-rebind) | 0 | 2026-12-30 | 2026-12-30 | DSH plugin: recreate a scheduled task's deleted bound Session under the same id so reminders keep delivering. |
| 272 | [victorwwd/deepseek-harness-release-notes](https://github.com/victorwwd/deepseek-harness-release-notes) | 0 | 2026-12-30 | 2026-12-30 | Hover over the DSH new-version notice to preview the official release notes in a scrollable popover. |
| 273 | [victorwwd/dsh-composer-improve](https://github.com/victorwwd/dsh-composer-improve) | 0 | 2026-12-30 | 2026-12-30 | DSH 输入框一键提示词优化插件：按 Improve 思路把当前草稿改写为可执行提示词，整稿回填并支持一键撤销。适配 DSH 0.4.1-alpha.1。 |
| 274 | [vim5-c/dsh-plugin-oneclick-update](https://github.com/vim5-c/dsh-plugin-oneclick-update) | 0 | 2026-12-29 | 2026-12-30 | One-click updater for DeepSeek Harness plugins: npm registry and GitHub sources, with progress, rollback notices, and local-source guidance. |
| 275 | [vortex785/dsh-model-guardian](https://github.com/vortex785/dsh-model-guardian) | 0 | 2026-12-29 | 2026-12-30 | Zero-dependency multi-API failover, 3-tier routing, 80% context auto-compaction &amp; real-time quota dashboard for DeepSeek Harness (dsh) and OpenAI-compatible clients. |
| 276 | [vpndetection-io/dsh-plugin](https://github.com/vpndetection-io/dsh-plugin) | 0 | 2026-12-29 | 2026-12-30 | Official VPNDetection plugin for DeepSeek Harness. |
| 277 | [W-W-Go/dsh-session-delete](https://github.com/W-W-Go/dsh-session-delete) | 0 | 2026-12-30 | 2026-12-30 | Permanent session deletion for DeepSeek Harness: session_delete tool, /session-delete command, and a sidebar context-menu entry over the official workspaceRegistry.deleteSession API |
| 278 | [wangsbo/dsh-plugin-changelog](https://github.com/wangsbo/dsh-plugin-changelog) | 0 | 2026-12-30 | 2026-12-30 | See what changed in installed DeepSeek Harness plugins: a changelog section and hover menu on each plugin's detail page. |
| 279 | [wangxinkai911-sys/dsh-go-ark-afp](https://github.com/wangxinkai911-sys/dsh-go-ark-afp) | 0 | 2026-12-30 | 2026-12-30 | dsh-go 原生插件：火山方舟 Agent Plan 的 AFP 用量与模型调用量，支持面板内二维码/链接登录。 |
| 280 | [wavvoice88/dsh-need-you-alert](https://github.com/wavvoice88/dsh-need-you-alert) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 需要你审批或回答时，先响一声柔和的铃铛，再用 DeepSeek 语音提醒你回来看一下。 / Plays a soft bell and a short DeepSeek voice reminder whenever DeepSeek Harness needs your approval or answer. |
| 281 | [weimo1998/dsh-comfy-video](https://github.com/weimo1998/dsh-comfy-video) | 0 | 2026-12-30 | 2026-12-30 | Local AI video production line plugin for DeepSeek Harness: ComfyUI workflows, creative-app adapters, review gates and GPU lock. |
| 282 | [wh-hd/dsh-context-overflow-guard](https://github.com/wh-hd/dsh-context-overflow-guard) | 0 | 2026-12-30 | 2026-12-30 | Context-overflow recovery for DeepSeek Harness when a provider's overflow message is not recognized by the built-in classifier. |
| 283 | [whyitsy/dsh-session-manager](https://github.com/whyitsy/dsh-session-manager) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness plugin: review, clean up, and manage sessions from the sidebar |
| 284 | [whyitsy/dsh-skill-manager](https://github.com/whyitsy/dsh-skill-manager) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness skill manager plugin: install, group, scope, and select skills at runtime. |
| 285 | [winner88666666/dsh-auto-restart](https://github.com/winner88666666/dsh-auto-restart) | 0 | 2026-12-30 | 2026-12-30 | Adds a restart button to the top-right title bar of the Windows desktop app. 为 Windows 桌面版右上角标题栏添加一键重启按钮。 |
| 286 | [wooyang2018/dsh-boost-teamwork](https://github.com/wooyang2018/dsh-boost-teamwork) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness plugin: /boost deep reasoning pipeline and /teamwork long-horizon multi-agent team with worktree isolation, native approval cards and evidence-checked gates. |
| 287 | [wsygdsb297888/dsh-android-device](https://github.com/wsygdsb297888/dsh-android-device) | 0 | 2026-12-28 | 2026-12-30 | 让 AI 操作安卓真机做测试：安装/打开 App、点击滑动、打字、截图、看 UI 树和 logcat，DSH 右侧实时看手机画面。Android real-device testing tools + live mirror panel for DeepSeek Harness. |
| 288 | [wuzhenqing/dsh-forge-gitcode](https://github.com/wuzhenqing/dsh-forge-gitcode) | 0 | 2026-12-30 | 2026-12-30 | GitCode change request provider for DeepSeek Harness Code Review, backed by the GitCode CLI. |
| 289 | [wyzh0117/dsh-Kun](https://github.com/wyzh0117/dsh-Kun) | 0 | 2026-12-30 | 2026-12-30 | All your work. One window. A DeepSeek Harness plugin for cross-session agent collaboration, workflow orchestration and unified task management. |
| 290 | [xia-shang/dsh-awa-bloub-pet](https://github.com/xia-shang/dsh-awa-bloub-pet) | 0 | 2026-12-29 | 2026-12-30 | A draggable Bloub desktop pet with a built-in pomodoro timer for DeepSeek Harness.  |
| 291 | [XianyunFu/LiquidWhale](https://github.com/XianyunFu/LiquidWhale) | 0 | 2026-12-30 | 2026-12-30 | A liquid-glass skin for DeepSeek Harness — real edge refraction, four ocean backgrounds, light/dark, Chinese/English |
| 292 | [xiaohuaye1/dsh-steam-library](https://github.com/xiaohuaye1/dsh-steam-library) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 的 Steam 游戏助手，查询游戏库、时长、成就、好友、愿望单和多地区现价。 |
| 293 | [xiaoneil/dsh-plugins](https://github.com/xiaoneil/dsh-plugins) | 0 | 2026-12-30 | 2026-12-30 | Community plugins for DeepSeek Harness: conversation search, session cost estimate, and a Windows file-link fix. |
| 294 | [xiaoyuyu6420/dsh-ngplus](https://github.com/xiaoyuyu6420/dsh-ngplus) | 0 | 2026-12-30 | 2026-12-30 | 二周目 NG+：DSH 的时光机插件——回退即分叉（旧存档完整留在归档）、按轮检查点还原文件、分叉图谱与归档治理；本地存档可校验/演练/找回，支持换机 ZIP 导出导入、定时备份与离线 rescue。NG+: a time-machine plugin for DeepSeek Harness — fork-rewind, per-turn file restore, branch graph, archive governance and verifiable local archives. |
| 295 | [xiaoyuyu6420/dsh-rewind](https://github.com/xiaoyuyu6420/dsh-rewind) | 0 | 2026-10-30 | 2026-12-30 | DSH plugin: rewind to before a question by forking a new session and archiving the original, with optional per-turn workspace file restore from content-addressed checkpoints (honours .gitignore, no git needed). Also adds a Quick menu next to the composer. |
| 296 | [xingchenpu1029-sketch/dsh-tidesign](https://github.com/xingchenpu1029-sketch/dsh-tidesign) | 0 | 2026-12-29 | 2026-12-30 | TideSign (潮信) — Local-first cognitive memory engine &amp; 3D star chart for DSH and any MCP agent (Node.js built-in SQLite FTS5, optional Ollama vectors &amp; 0-VRAM CPU reranker) |
| 297 | [xingchenpu1029-sketch/dsh-work-lean-preset](https://github.com/xingchenpu1029-sketch/dsh-work-lean-preset) | 0 | 2026-12-30 | 2026-12-30 | DSH Lean PTC &amp; Performance Suite — 4.4x faster cold start, multi-plugin (30-100+) tool governance &amp; KV-cache anti-churn shield, /lean diagnostics &amp; zero-polling SSE Session Relay for DeepSeek Harness |
| 298 | [xkxkiscoder/dsh-opencode-quota](https://github.com/xkxkiscoder/dsh-opencode-quota) | 0 | 2026-12-18 | 2026-12-30 | 小巧的opencode和commandcode用量面板 |
| 299 | [xubbllanan-lab/dsh-context-gear](https://github.com/xubbllanan-lab/dsh-context-gear) | 0 | 2026-12-30 | 2026-12-30 | Session-scoped context window switch (300K/600K/1M) with Auto pressure tuning and overflow step-down for DeepSeek Harness, compatible with dsh-claude-style. |
| 300 | [xubbllanan-lab/dsh-effort-gear](https://github.com/xubbllanan-lab/dsh-effort-gear) | 0 | 2026-12-30 | 2026-12-30 | Context Gear-style thinking effort slider for dsh-claude-style on DeepSeek Harness: round-dot strip left of the lever, magnetic glide, 300K/600K/1M impact sparks, and optional Auto effort mode. |
| 301 | [xuxi-jinlin/dsh-evidence-sandbox](https://github.com/xuxi-jinlin/dsh-evidence-sandbox) | 0 | 2026-12-30 | 2026-12-30 | Windows AppContainer sandbox tools (run_python / run_node / run_shell) and the Evidence Mode agent preset for DeepSeek Harness. |
| 302 | [xxzz123456/dsh-sensitive-info-guard](https://github.com/xxzz123456/dsh-sensitive-info-guard) | 0 | 2026-12-30 | 2026-12-30 | Local input-time sensitive-information reminders for DeepSeek Harness (Windows). Reminds only; never blocks or rewrites. |
| 303 | [Y23F5/dsh-ADHDCanvas](https://github.com/Y23F5/dsh-ADHDCanvas) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 对话画布插件。选中原句分支追问，合并多条回答，再把解释带回原文。 |
| 304 | [Y23F5/dsh-AlgDesktop](https://github.com/Y23F5/dsh-AlgDesktop) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 的 C++ 算法练习插件。运行样例、回放指针和变量变化，验证回答中的反例。 |
| 305 | [Y23F5/dsh-DailyDesk](https://github.com/Y23F5/dsh-DailyDesk) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 超级桌面插件。从同一页进入会话、算法练习、论文阅读和对话画布，按需开启安静模式。 |
| 306 | [Y23F5/dsh-EssayReader](https://github.com/Y23F5/dsh-EssayReader) | 0 | 2026-02-26 | 2026-12-30 | DeepSeek Harness 双语论文阅读插件。PDF 原文与译文逐句高亮，支持图表批注、选句提问和 Markdown 导出。 |
| 307 | [yanshi121/dsh-mujian-video](https://github.com/yanshi121/dsh-mujian-video) | 0 | 2026-12-30 | 2026-12-30 | 幕间 MUJIAN — DeepSeek Harness 视频播放插件：本地片库、网络源、TVBox 影视配置与字幕 |
| 308 | [yanshi121/dsh-xiu-shen-yang-xing](https://github.com/yanshi121/dsh-xiu-shen-yang-xing) | 0 | 2026-12-30 | 2026-12-30 | 修身养性：DeepSeek Harness 摸鱼修仙插件。左侧栏入口，挂机自动修炼，任务经验双倍，任务完成触发奇遇，附带修仙日历。 |
| 309 | [yanshunteng-commits/dsh-plugin-pdf-translate](https://github.com/yanshunteng-commits/dsh-plugin-pdf-translate) | 0 | 2026-12-24 | 2026-12-30 | DSH plugin: click paragraphs/images in a PDF for Chinese translation, OCR line-level, export localized images |
| 310 | [yclenove/dsh-plugin-handoff-mem](https://github.com/yclenove/dsh-plugin-handoff-mem) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness (DSH) Cordis plugin bridging handoff-mem: state-machine cold memory, 4D session sentinel, and 6 handoff tools. |
| 311 | [Yeat/dsh-plugin-sheng-game](https://github.com/Yeat/dsh-plugin-sheng-game) | 0 | 2026-12-30 | 2026-12-30 | SHENG Game · 小笙 \| DeepSeek Harness 游戏助手控制插件：用 /game 管理桌面端，按授权看画面、语音问答、复盘。Windows x64 game companion for DeepSeek Harness Web. MIT plugin; separate closed-source Core. |
| 312 | [yiang0011-eng/dsh-poteto-gate](https://github.com/yiang0011-eng/dsh-poteto-gate) | 0 | 2026-12-30 | 2026-12-30 | A Poteto-style evidence gate for DeepSeek Harness: turns each first message into a task contract, blocks "done" claims without fresh verification, and trims tools/skills per task. |
| 313 | [yifayun/ai-rules](https://github.com/yifayun/ai-rules) | 0 | 2026-12-30 | 2026-12-30 | View and edit AGENTS.md, CLAUDE.md and Cursor rule files from the DeepSeek Harness composer. |
| 314 | [yimoit/dsh-local-tts](https://github.com/yimoit/dsh-local-tts) | 0 | 2026-12-30 | 2026-12-30 | Local open-source TTS read-aloud for DeepSeek Harness (sherpa-onnx) |
| 315 | [YingEZ/dsh-plugin-glass-cards](https://github.com/YingEZ/dsh-plugin-glass-cards) | 0 | 2026-12-30 | 2026-12-30 | Frosted-glass plugin cards for DeepSeek Harness. |
| 316 | [youywef/dsh-unbound](https://github.com/youywef/dsh-unbound) | 0 | 2026-12-30 | 2026-12-30 | DSH Unbound — independent MIT fork of dsh-purge Community for DeepSeek Harness (prompt/config management, diagnostics, backup &amp; rollback) |
| 317 | [yrt083/dsh-afterwork](https://github.com/yrt083/dsh-afterwork) | 0 | 2026-12-30 | 2026-12-30 | DSH Afterwork (下班助手) — Automatically shut down, restart, hibernate, or lock Windows after DeepSeek Harness tasks complete. Native sidebar dropdown for DSH 0.4.x Desktop &amp; Web. |
| 318 | [yuanquanlink/ascii-whale-overlay](https://github.com/yuanquanlink/ascii-whale-overlay) | 0 | 2026-12-22 | 2026-12-30 | Sharp, deep-blue ASCII whale ambiance overlay for DSH UI with feathered Canvas 2D Range.getClientRects() text-node avoidance mask (zero blur). |
| 319 | [yuanquanlink/the-one-dsh-plugins](https://github.com/yuanquanlink/the-one-dsh-plugins) | 0 | 2026-12-22 | 2026-12-30 | Modular Harness Engineering plugin suite for DeepSeek Harness (DSH): permissioned Agent control, layered memory, CNY token budgets &amp; 6-layer network guardian. |
| 320 | [yuexian7/dsh-ir-connect](https://github.com/yuexian7/dsh-ir-connect) | 0 | 2026-12-09 | 2026-12-30 | IR连接（DIC）— 承接 IR 的指纹测试：默认工作区 3 个聊天会话按请求模型与思考档位收发测试内容；同时保留上游异常自动继续 |
| 321 | [yuyukawa1/dsh-health-usage](https://github.com/yuyukawa1/dsh-health-usage) | 0 | 2026-11-16 | 2026-12-30 | DSH health plugin: daily focused usage counter with a configurable limit and hourly / 20-minute break reminders. |
| 322 | [yzytz17/dsh-pcb-draw-skill](https://github.com/yzytz17/dsh-pcb-draw-skill) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness skill: draw a manufacturable PCB - lceda-pro schematic workflow + pcbkit (KiCad/Gerber/DRC) + high-speed constraints |
| 323 | [zduo777/dsh-workspace-migrator](https://github.com/zduo777/dsh-workspace-migrator) | 0 | 2026-12-30 | 2026-12-30 | Workspace path migration plugin for DeepSeek Harness: read-only preflight and offline apply/rollback. |
| 324 | [zerotoeverything/dsh-selection-assistant-plus](https://github.com/zerotoeverything/dsh-selection-assistant-plus) | 0 | 2026-12-30 | 2026-12-30 | macOS Plus fork of the DSH selection assistant: unified follow-up dialog, LaTeX, screenshot/pasted-image questions, AI-decided web search with citations, auto context compression. Based on evanliu3594/dsh-selection-assistant (MIT). |
| 325 | [zexuanl070-del/dsh-intent-interpreter](https://github.com/zexuanl070-del/dsh-intent-interpreter) | 0 | 2026-12-29 | 2026-12-30 | Turn plain-language requests into structured intent briefs — a DeepSeek Harness plugin plus a universal UserPromptSubmit hook for Claude Code, Codex, Gemini CLI, Cursor and OpenCode. |
| 326 | [zhanglaian/dsh-ide](https://github.com/zhanglaian/dsh-ide) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 的开源 IDE 插件组：在同一工作窗口里提供编辑器、Git、运行与调试、终端、语言服务和构建工具，人和 Agent 共用同一套能力。The open-source IDE plugin suite for DeepSeek Harness — editor, Git, run/debug, terminal, language services and build tools in one workspace, shared by humans and agents. |
| 327 | [zhaorcljj/dsh-agent-hub](https://github.com/zhaorcljj/dsh-agent-hub) | 0 | 2026-12-30 | 2026-12-30 | Project-scoped multi-agent collaboration plugin for DeepSeek Harness; group chat is the v1 entry view. |
| 328 | [zhaoxinglf/dsh-network-traffic-light](https://github.com/zhaoxinglf/dsh-network-traffic-light) | 0 | 2026-12-30 | 2026-12-30 | Network health traffic light for the DSH Web GUI and Windows taskbar. |
| 329 | [zhishi7u7/dsh-efficient-precision-preset](https://github.com/zhishi7u7/dsh-efficient-precision-preset) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness 高效精准模式预设：用最少的有效思考得到可靠答案，压缩无效过程但不牺牲判断质量、审美水准与代码正确性；附设计依据论文，支持插件页一键安装。 |
| 330 | [zonergetic/dsh-window-pin](https://github.com/zonergetic/dsh-window-pin) | 0 | 2026-12-30 | 2026-12-30 | 为 DeepSeek Harness (DSH) Windows 桌面端标题栏添加置顶图钉按钮，位于最小化按钮左侧，支持小窗/最大化与深浅色主题。 / A Windows always-on-top pin button for DeepSeek Harness (DSH), placed left of the minimize button; supports small/maximized windows and light/dark themes. |
| 331 | [zsbooody/dsh-reply-prediction](https://github.com/zsbooody/dsh-reply-prediction) | 0 | 2026-12-30 | 2026-12-30 | Inline reply prediction with Tab completion for DeepSeek Harness (Desktop &amp; Web) |
| 332 | [zuoyexingchen-uw4r/dsh-unseal](https://github.com/zuoyexingchen-uw4r/dsh-unseal) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness plugin: manage Windows workspace mandatory integrity labels (Low/Medium) to prevent Electron/Chromium 0x80000003 startup crashes |
| 333 | [zuoyunlai/dsh-attention-center](https://github.com/zuoyunlai/dsh-attention-center) | 0 | 2026-12-30 | 2026-12-30 | Attention center for DeepSeek Harness: scheduled reminders, session todos and unread sessions in one place. |
| 334 | [zzpufo/dsh-plan-usage-state](https://github.com/zzpufo/dsh-plan-usage-state) | 0 | 2026-12-30 | 2026-12-30 | DeepSeek Harness插件：在左下角按当前模型供应商自动显示火山方舟Agent Plan或阿里云百炼（千问）Token Plan的用量。火山方舟按5小时/周/月用量与重置时间显示；阿里云百炼（千问）按用量与重置时间显示；使用DeepSeek时显示DSH登录账号余额。分别通过各自的CLI工具实现查询，故火山需安装并登录ArkCLI，千问需安装并登录千问CLI。 |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 11111353535/dsh-folderwatch
- 11111353535/dsh-reaper
- 11111353535/dsh-which
- 11350613/SymPy-Calculate
- 2389006038/dsh-mode-studio
- 250shiwo/dsh-plugin-market
- 745403lkh/dsh-ai-analyze
- 745403lkh/dsh-ai-browser
- 745403lkh/dsh-ai-search
- a1286743184/dsh-subagent-ops
- a1286743184/dsh-workspace-dispatch
- awa1231/collab-pair
- bcdws/dsh-ssh-helper
- BitDG/dsh-cloud-model-providers
- BitDG/dsh-plugins
- CHENJIAMIAN/dsh-editable-send
- David131131/makise-kurisu-desktop-pet
- DazzzleKK/dsh-code-git-workbench
- hellokaton/dsh-y2k-themes
- hluica/dsh-agent-preset-text
- ium9khbep8834-maker/dsh-cache-saver
- JeffKeeping/dsh-session-manager
- JeffKeeping/dsh-usage-dashboard
- jiajinyuan/dsh-mcp-skill-list
- KhalidAlnujaidi/mr-meeseeks
- kyriez0427/dsh-better-conversation-turn-jump
- LAwLi3tCoding/dsh-api-ledger
- lay-folk/dsh-dispatch-evidence
- Lumos-789/baton
- Lwc-LiuWenCheng/dsh-provider-usage
- Lwc-LiuWenCheng/dsh-session-notify
- LYRA-88/workspace_memory_dsh
- miorin-chan/dsh-agent-preset-switch
- miorin-chan/dsh-ios-top-clearance
- miorin-chan/dsh-mobile-composer-collapse
- miorin-chan/dsh-mobile-composer-focus
- miorin-chan/dsh-mobile-full-sidebar
- miorin-chan/dsh-mobile-swipe-back
- miorin-chan/dsh-plugin-entry
- miorin-chan/dsh-plugin-panel-toggle
- miorin-chan/dsh-plugin-tab-order
- Rosynb666/dsh-cumcm
- Rosynb666/dsh-jiahao-mode
- RSLN-creator/dsh-focus-island
- site-chenwei/dsh-default-overrides
- starpickerr/alcor
- starpickerr/fudan-mcp
- suuuuuu-1/dsh-discord
- Tian2en/dsh-plugin-google-style-guide
- War-God0108/dsh-dt-bg
- XanthanL/dsh-plugin-uisfx
- yangzqq/dsh-mdvault
- yeduwuren20000-del/dsh-vscode
- yzxxy010/dsh-workspace-write-plus
- ZackO2o/dsh-focusdeck
- ZzimaR/cete
