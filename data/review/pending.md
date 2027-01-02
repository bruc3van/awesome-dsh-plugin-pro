# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2027-01-02**
- 快照日期 / Snapshot date: **2027-01-02 (UTC)**
- 待审核 / Pending: **289**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **30**
- Star 异常增长 / Star-growth alerts: **5** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **4**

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

对比上一份快照 **2027-01-01** / vs previous snapshot **2027-01-01**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；低 Fork 滴灌（Top 200 仓 ≥150★、0 fork 或 ★/fork ≥50 且单日增幅 ≥20★ 且 ≥5%，或带 ≥20★ 增幅首入 Top 200）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；低 Fork 滴灌 = 贴着 +100★/日阈值之下持续增星且几乎无 fork 的异常增长信号
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **5**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [NeuroAIHub/BrainPilot](https://github.com/NeuroAIHub/BrainPilot) | 待审 / pending | 1106 | — | 75 | 202d | 待审高星 | 核准即榜 #40 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 104553 | +405 | 3069 | 99d | 日增百星 | 日增 +405★；已不进榜单 |
| ⚠️ [SenmuuuuW/dsh-Grind](https://github.com/SenmuuuuW/dsh-Grind) | 已核准 / approved | 1632 | +374 | 110 | 7d | 日增百星 | 日增 +374★ |
| ⚠️ [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 已核准 / approved | 13660 | +230 | 756 | 39d | 日增百星 | 日增 +230★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 114443 | +108 | 12767 | 248d | 日增百星 | 日增 +108★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `liang-liang2008/dsh` → `cuicui-dry-noodles/dsh` — owner changed — transfer needs review
- `nanhua3839/dsh-hykb-scroll` → `hanguang228/dsh-hykb-scroll` — owner changed — transfer needs review
- `qq1902828802/feiyu-unified` → `846269710/feiyu-unified` — owner changed — transfer needs review
- `caimalu/dsh-session-wrangler` — identity change: repository id 1508812262 → 1521215700 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [NeuroAIHub/BrainPilot](https://github.com/NeuroAIHub/BrainPilot) ⚠️ | 1106 | 2026-06-13 | 2027-01-02 | BrainPilot: Automating Brain Discovery with Agentic Research |
| 2 | [wbohui123-sys/blueprint](https://github.com/wbohui123-sys/blueprint) | 117 | 2026-10-30 | 2027-01-02 | Give it a goal. Watch an organization grow. A visual multi-agent system: one sentence grows into a team of AI agents that plan, split the work, build and integrate, on a live canvas you can watch and steer. |
| 3 | [muchengracedriver/awesome-requirements-writer](https://github.com/muchengracedriver/awesome-requirements-writer) | 103 | 2026-06-06 | 2027-01-02 | Turn engineering intent into requirements that can be designed, reviewed, implemented, verified, and traced. Prefer precise requirements over broad product prose, and flag missing engineering inputs instead of inventing thresholds. |
| 4 | [rocke2020/open-agent-memory](https://github.com/rocke2020/open-agent-memory) | 6 | 2026-09-05 | 2027-01-02 | Open Agent Memory (OAM) gives AI agents self-hosted long-term memory on PostgreSQL with pgvector. Search chats and documents with citations via the OpenClaw memory plugin, Hermes Agent, DeepSeek Harness or the MCP server for Claude Code. |
| 5 | [Dreyk007/crosshand](https://github.com/Dreyk007/crosshand) | 3 | 2026-12-31 | 2027-01-02 | Turns separate AI programs into one multi-agent system: a strong model leads and reviews, a cheaper one does the work |
| 6 | [MakersMCP/easybrandkit](https://github.com/MakersMCP/easybrandkit) | 3 | 2026-10-30 | 2027-01-02 | Get a website's real logo files, colors, fonts and first screen as a brand kit your coding agent can read. |
| 7 | [qxianhong177-blip/revit2018-mcp](https://github.com/qxianhong177-blip/revit2018-mcp) | 3 | 2026-12-23 | 2027-01-02 | Revit 2018 MCP Server &amp; DSH Plugin v5.2.3 (Windows x64, Revit 2018, Python 3.8+, 52 tools: BIM/CAD/16G101 Rebar/Clash/Audit/BOM/Doctor; revit_exec disableable via REVIT_BRIDGE_DISABLE_EXEC=1) \| 专为高校土木/建筑/BIM打造的零依赖Revit 2018 MCP |
| 8 | [FHR2048/dsh-zujuan-connector](https://github.com/FHR2048/dsh-zujuan-connector) | 2 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 插件：组卷网/学科网题库连接器 —— 题库检索、题目详情、双向细目表组卷、官方试题篮与 DOCX 下载、高考真题研究。 |
| 9 | [MakersMCP/easycaptionkit](https://github.com/MakersMCP/easycaptionkit) | 2 | 2026-11-09 | 2027-01-02 | Burn captions into a video in the product's own fonts and colors, word by word or line by line, kept clear of each app's buttons, with the SRT, VTT and ASS files to go with it. |
| 10 | [MakersMCP/launch-film](https://github.com/MakersMCP/launch-film) | 2 | 2026-10-30 | 2027-01-02 | A launch film from a website or an App Store page: its real logo, colors, fonts and screens, rendered locally by your coding agent. |
| 11 | [Phoeky/dsh-qiniu-connect](https://github.com/Phoeky/dsh-qiniu-connect) | 2 | 2027-01-01 | 2027-01-02 | 七牛云 Conatus Free 接入插件 · 在 DeepSeek Harness 中接入模型、查看用量与预计剩余额度 |
| 12 | [qzsm5/dsh-perf-lite](https://github.com/qzsm5/dsh-perf-lite) | 2 | 2027-01-02 | 2027-01-02 | 长任务性能优化（dsh-perf-lite）— Unofficial DeepSeek Harness (DSH) plugin for long sessions: lazy collapsed groups, long-group windowing, offscreen row culling, compact transcript and image preview prefetch. |
| 13 | [schvinkk/dsh-mediaforge](https://github.com/schvinkk/dsh-mediaforge) | 2 | 2026-12-24 | 2027-01-02 | DSH MediaForge（小K自媒体工坊）：面向创作者的本地优先工作台——热点雷达、账号画像、选题研究、证据辅助 AI 创作、7 平台排版、内容日历与复盘；Web App / DSH 插件 / Skill / MCP 多形态。 |
| 14 | [846269710/feiyu-unified](https://github.com/846269710/feiyu-unified) | 1 | 2027-01-01 | 2027-01-02 | 大肥鱼插件整合包（SurfCore 一体版）：基于 SurfCore 架构的非官方个人整合 DSH 插件，随 DSH 启停，集成 QQ、唱歌、记忆、日记、梗百科、桌宠、语音、B站与豆包；附一键安装脚本、文档与可选加密数据包。仅供个人学习交流，禁止商用。 |
| 15 | [camik86/dsh-astra-brand](https://github.com/camik86/dsh-astra-brand) | 1 | 2027-01-02 | 2027-01-02 | Astra 星汐名牌：在 DSH 侧栏为 DeepSeek 字标加上星芒 ASTRA 徽章；社区装饰插件，非 DeepSeek 官方产品。 |
| 16 | [camik86/dsh-astra-canvas](https://github.com/camik86/dsh-astra-canvas) | 1 | 2027-01-02 | 2027-01-02 | Astra 画布：把 ChatGPT Intelligent UI 式的原生图表、流程图与 WorkBuddy 可视化的隔离 HTML 小组件带进 DSH 对话；默认无框透明、跟随主题。 |
| 17 | [camik86/dsh-astra-media](https://github.com/camik86/dsh-astra-media) | 1 | 2027-01-02 | 2027-01-02 | Astra 多媒体：在 DSH 对话与侧栏工作台里生成和编辑图片、用 MiMo 合成语音；需用户自行配置服务密钥。 |
| 18 | [camik86/dsh-astra-relay](https://github.com/camik86/dsh-astra-relay) | 1 | 2027-01-02 | 2027-01-02 | Astra 接力：识别上游模型的策略拒绝，保留进度并发送有上限的续跑提示；不绕过安全策略，不处理网络、限流或额度错误。 |
| 19 | [DClovewatch-deville/dsh-ai-catalyst](https://github.com/DClovewatch-deville/dsh-ai-catalyst) | 1 | 2027-01-02 | 2027-01-02 | 监控 AI 全产业链（上游/中游/下游）免登录官方资讯，自动去重，内置 Web 设置面板与 1-Page Thesis 投研简报提示词生成器。 |
| 20 | [deer-ai/dsh-subagent-deveco](https://github.com/deer-ai/dsh-subagent-deveco) | 1 | 2026-12-28 | 2027-01-02 | One-shot DevEco Code subagent provider over the official ACP interface: delegates one self-contained task to the locally signed-in deveco CLI and returns only the final answer. |
| 21 | [EA-Studio-SHARK/fuel-free](https://github.com/EA-Studio-SHARK/fuel-free) | 1 | 2026-12-28 | 2027-01-02 | Free, open-source usage and cost management for DeepSeek Harness. Local usage insights, optional tool-output controls and BYOK routing. |
| 22 | [EricWang1358/dsh-pair-programming](https://github.com/EricWang1358/dsh-pair-programming) | 1 | 2026-08-31 | 2027-01-02 | A DeepSeek Harness plugin for AI pair programming with separate implementation and review roles, test-first checks and a live task board. |
| 23 | [EV-king0515/dsh-weread-notes](https://github.com/EV-king0515/dsh-weread-notes) | 1 | 2027-01-02 | 2027-01-02 | 把微信读书的书架、划线和想法导出为本地 Markdown 的 DeepSeek Harness 插件 |
| 24 | [FrankZYXsteve/dsh-deepseek-runner](https://github.com/FrankZYXsteve/dsh-deepseek-runner) | 1 | 2027-01-02 | 2027-01-02 | 让 DeepSeek 鲸鱼图标在 DSH 窗口里四处乱跑：它会在对话界面中弹来弹去、随机转向，还会躲着鼠标跑。它只是一条可以点击穿透的装饰：不会额外发起模型请求，不会把数据发到别处，也不会挡住界面上的按钮。在「插件」里关闭这个插件即可让它停下来。 |
| 25 | [Geran-TZK/lumen-wallpaper](https://github.com/Geran-TZK/lumen-wallpaper) | 1 | 2027-01-01 | 2027-01-02 | 流光壁纸：为 DSH 提供整窗动态壁纸、视频导入与 Wallpaper Engine 壁纸库的插件 |
| 26 | [hanguang228/dsh-hykb-scroll](https://github.com/hanguang228/dsh-hykb-scroll) | 1 | 2026-10-31 | 2027-01-02 | 好游快爆 AI 小号（dsh-hykb-scroll）：大号 @ 小号 → 小号自动回帖；读帖 + AI 总结。DSH 设置里完整设置页（刷快爆）+ 扫码登录 + 限流去重审计。 |
| 27 | [HEKI111/dsbot-popup](https://github.com/HEKI111/dsbot-popup) | 1 | 2026-12-28 | 2027-01-02 | Custom floating desktop notification banner plugin for DS Bot in DeepSeek Harness (Windows, .NET 8 WPF + WebView2). |
| 28 | [homelesssh7-dotcom/Dsh-Cyberpunk](https://github.com/homelesssh7-dotcom/Dsh-Cyberpunk) | 1 | 2027-01-02 | 2027-01-02 | Dsh-Cyberpunk----deepseekharness赛博朋克皮肤 |
| 29 | [jiajia0980/dsh-kb-hub](https://github.com/jiajia0980/dsh-kb-hub) | 1 | 2027-01-02 | 2027-01-02 | 调用项目\[kb-hub\]的deepseek harness侧插件，功能为链接知识库 |
| 30 | [joge11791-web/sleep-companion](https://github.com/joge11791-web/sleep-companion) | 1 | 2026-12-29 | 2027-01-02 | 面向18岁以上成年人的睡前放松陪伴Skill与网页播放器：约20分钟的三集雨夜故事、30分钟轻雨声，AI合成人声，主动降速，播完自己停；非医疗器械。 |
| 31 | [JZL-666/vidpress](https://github.com/JZL-666/vidpress) | 1 | 2027-01-02 | 2027-01-02 | Cross-platform local video compressor with VMAF perceptual quality search — Desktop GUI, CLI, Agent Skill &amp; Ecosystem Plugins |
| 32 | [MakersMCP/easyfontkit](https://github.com/MakersMCP/easyfontkit) | 1 | 2026-11-03 | 2027-01-02 | Find the fonts a website really uses, save the font files with their licenses, and get the closest free match for the paid ones. |
| 33 | [MakersMCP/easyscreenshotkit](https://github.com/MakersMCP/easyscreenshotkit) | 1 | 2026-11-03 | 2027-01-02 | Give it a website and it picks the pages worth showing, then saves clean desktop, phone and full-page screenshots your coding agent can use. It can also record a short demo video of the site. |
| 34 | [MakersMCP/makersmcp](https://github.com/MakersMCP/makersmcp) | 1 | 2026-11-05 | 2027-01-02 | Free kits for makers, one MCP. |
| 35 | [MakersMCP/musicfit](https://github.com/MakersMCP/musicfit) | 1 | 2026-11-06 | 2027-01-02 | Fit a music track to a video cut: exactly the length you need, cut and looped on bar lines, the drop on the second you pick and a fade that ends on a beat. |
| 36 | [MakersMCP/reframekit](https://github.com/MakersMCP/reframekit) | 1 | 2026-11-08 | 2027-01-02 | Turn one finished video into the version each place takes: 9:16 for TikTok, Reels and Shorts, 4:5 for the feeds, 1:1, 16:9, what shops like Etsy and Shopify take, App Store previews, a README GIF, or the video itself under a size in MB, with a crop that follows what moves or what you point at, each within its place's limits. |
| 37 | [MuChen969/dsh-voice-ingress](https://github.com/MuChen969/dsh-voice-ingress) | 1 | 2027-01-02 | 2027-01-02 | Streaming voice input plugin for DeepSeek Harness - live subtitles as you speak. iFlytek / Tencent Cloud streaming engines, custom OpenAI-compatible providers, connection test, free-form shortcut. |
| 38 | [OwO10086QAQ/session-manager](https://github.com/OwO10086QAQ/session-manager) | 1 | 2026-12-30 | 2027-01-02 | DSH + Claude Code session manager plugins: cross-session tasks/management, WeChat link, LAN cross-device fabric, team autonomy |
| 39 | [Pycnonotidae/dsh-token-whisper](https://github.com/Pycnonotidae/dsh-token-whisper) | 1 | 2027-01-02 | 2027-01-02 | Gentle token-saving reminders and confirmed image hibernation for DeepSeek Harness (DSH) agents. |
| 40 | [qsc1918/dsh-headroom-proxy](https://github.com/qsc1918/dsh-headroom-proxy) | 1 | 2027-01-02 | 2027-01-02 | 让 DeepSeek Harness 的模型请求经 Headroom 压缩代理转发。可选择由插件内置启动并调整压缩参数，或连接外部 Headroom 服务；外部服务的参数完全由该服务自身决定。插件不内置 Headroom，仅在你点击后下载 uv（如缺失）并安装 headroom-ai（如缺失）。 |
| 41 | [rainyheartzhuo-png/dsh-cot-translate](https://github.com/rainyheartzhuo-png/dsh-cot-translate) | 1 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 思考翻译插件：把展开的思考正文就地翻译，按词元消耗分档，支持免词元 Bing/Google、百度翻译与模型路由，不改动会话。 |
| 42 | [royleozhou-star/dsh-skills-zh](https://github.com/royleozhou-star/dsh-skills-zh) | 1 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 插件：Skills 中文别名、自动推荐中文名、批量删除与 /中文名 调用 |
| 43 | [shipyard-products/dsh-subagent-acp](https://github.com/shipyard-products/dsh-subagent-acp) | 1 | 2026-12-02 | 2027-01-02 | Standalone ACP (Agent Client Protocol) subagent plugin for XWorkmate &amp; DeepSeek Harness (DSH) to invoke Gemini CLI, Codex, and external coding agents. |
| 44 | [Shoren-Syi/dsh-plugin-antigravity-studio](https://github.com/Shoren-Syi/dsh-plugin-antigravity-studio) | 1 | 2027-01-02 | 2027-01-02 | Antigravity Studio for DeepSeek Harness：深度重构界面与设置中心、紧凑上下文菜单、持续模式、DPAPI 密码库与商店吸顶增强 |
| 45 | [Shoren-Syi/dsh-plugin-builtin-browser](https://github.com/Shoren-Syi/dsh-plugin-builtin-browser) | 1 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 内置浏览器操控插件：@ref 交互快照、单次批量执行、零抢焦点输入、多模态截图直传与实时蓝色 AI 光标 |
| 46 | [Shoren-Syi/dsh-plugin-deepseek-bot](https://github.com/Shoren-Syi/dsh-plugin-deepseek-bot) | 1 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 私人 AI 助手工作台（Muse 风格）：主聊/旁聊、人设记忆、定时任务、收件箱、语音通话及 24h 云服务器桥接 |
| 47 | [Shoren-Syi/dsh-plugin-dev](https://github.com/Shoren-Syi/dsh-plugin-dev) | 1 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 插件开发引擎：单插件 Cordis HMR 热重载、文件监听、注册失败诊断、严格 Schema 预校验与工作记忆手账 |
| 48 | [Shoren-Syi/dsh-plugin-orchestrator](https://github.com/Shoren-Syi/dsh-plugin-orchestrator) | 1 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 编排模式插件：规划/执行双层模型自动路由、委派预算护栏、实时状态浮窗与 orchestration_status 工具 |
| 49 | [Shoren-Syi/dsh-plugin-sidebar-video-preview](https://github.com/Shoren-Syi/dsh-plugin-sidebar-video-preview) | 1 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 右侧栏视频预览插件：在内置文档预览面板直接播放 mp4 / webm / mov 等本地视频文件 |
| 50 | [snowmanZCY/provider-column-model-picker](https://github.com/snowmanZCY/provider-column-model-picker) | 1 | 2027-01-02 | 2027-01-02 | Two-column composer model picker with a narrow provider switcher and a wide model list. |
| 51 | [StarLight0716/dsh-snippet-vault](https://github.com/StarLight0716/dsh-snippet-vault) | 1 | 2027-01-02 | 2027-01-02 | 片段库 · Snippet Vault — DSH 对话输入框旁的持久化文本片段管理与一键填入插件 |
| 52 | [sushirong/dsh-fonts](https://github.com/sushirong/dsh-fonts) | 1 | 2027-01-02 | 2027-01-02 | deepseek harness桌面端字体更换及美化插件 |
| 53 | [Wenaixi/dsh-daydream](https://github.com/Wenaixi/dsh-daydream) | 1 | 2027-01-01 | 2027-01-02 | 白日梦 · DeepSeek Harness 插件，提供 Rust 工作区搜索、批量读取和会话检查器 |
| 54 | [xiajuxuanran/dsh-function-grapher](https://github.com/xiajuxuanran/dsh-function-grapher) | 1 | 2027-01-02 | 2027-01-02 | Function graphing panel for DSH: plot functions, sliders, tangents and integrals; AI drives it with the graph tool. |
| 55 | [yygstone/dsh-advisor-minimax](https://github.com/yygstone/dsh-advisor-minimax) | 1 | 2027-01-02 | 2027-01-02 | MiniMax Code 风格顾问模式（按需咨询 + 定时审阅）、工具输出裁剪省 token、会话结束下一步提示词建议，适配 DeepSeek Harness 0.4.x 的插件。 |
| 56 | [zzcQAQ/dsh-usage-insights](https://github.com/zzcQAQ/dsh-usage-insights) | 1 | 2027-01-02 | 2027-01-02 | Usage and balance overview for DeepSeek Harness: context composition, a three-column session cost ring, account balance, today's local spend, Liang Wenfeng/Liang Wengu status, and compaction count. |
| 57 | [0927634/dsh-skill-multi-agent-orchestrator](https://github.com/0927634/dsh-skill-multi-agent-orchestrator) | 0 | 2027-01-02 | 2027-01-02 | A DeepSeek Harness skill that enables multi-agent collaboration only when at least three workflows can run in parallel and be delivered and accepted independently. |
| 58 | [17758831808/bio-life-science-toolkit](https://github.com/17758831808/bio-life-science-toolkit) | 0 | 2027-01-02 | 2027-01-02 | A provenance-first life-science toolkit for DeepSeek Harness: cross-database entity resolution, traceable evidence packs, JSON/CSV/Markdown exports, and optional local ChimeraX rendering. MIT-licensed; not affiliated with Kimi or UCSF. |
| 59 | [1wangkker/dsh-mnemon-source-cue-index](https://github.com/1wangkker/dsh-mnemon-source-cue-index) | 0 | 2027-01-02 | 2027-01-02 | Cue-indexed memory source for DSH Mnemon with auto-import and on-demand retrieval. |
| 60 | [256986cz-del/dsh-voice-call](https://github.com/256986cz-del/dsh-voice-call) | 0 | 2027-01-02 | 2027-01-02 | Hands-free voice-call plugin for DeepSeek Harness with optional local IndexTTS voice cloning |
| 61 | [69hf/dsh-continuous-starlight](https://github.com/69hf/dsh-continuous-starlight) | 0 | 2027-01-02 | 2027-01-02 | Unofficial community merge of dsh-continuous-mode 1.15.0 and dsh-codex-effort-slider 2.0.6 for DeepSeek Harness: persistent quality mode, goals, independent reviewer, and a starfield reasoning slider with infinity toggle and pause/resume. MIT. |
| 62 | [A234jaco/dsh-qwengo](https://github.com/A234jaco/dsh-qwengo) | 0 | 2027-01-02 | 2027-01-02 | Qwen Go LLM provider for DeepSeek Harness (DSH) with SMS/QR sign-in and credits panel |
| 63 | [Aase88/dsh-framelens](https://github.com/Aase88/dsh-framelens) | 0 | 2027-01-02 | 2027-01-02 | 帧镜（FrameLens）— DeepSeek Harness 视频自动抽帧插件：发送视频时自动把带时间戳的关键帧和基础视频信息送入当前对话。 |
| 64 | [AbrahamT-UP/dsh-agent-console](https://github.com/AbrahamT-UP/dsh-agent-console) | 0 | 2027-01-02 | 2027-01-02 | Local-first Agent Console for DeepSeek Harness with approvals, run details, budgets, and an optional WeChat bridge. |
| 65 | [ahgfduh/dsh-lazy-start](https://github.com/ahgfduh/dsh-lazy-start) | 0 | 2027-01-02 | 2027-01-02 | Lazy-start heavy DSH plugins after the UI is ready: pick plugins in a settings panel, rank them by footprint, and mount them in stages. · 页面就绪后再把重插件请回来：按占用分批加载的 DSH 插件延迟启动器。 |
| 66 | [ahgfduh/dsh-splash-whalefall](https://github.com/ahgfduh/dsh-splash-whalefall) | 0 | 2027-01-02 | 2027-01-02 | 鲸落星海 Whalefall：DeepSeek Harness 冷启动开机动画插件。安装后自动写入启动补丁，点开即播；停用或卸载时自动还原（1080p / 4K，Windows 桌面版）。 \| Cold-boot splash for DeepSeek Harness with automatic patch on install and restore on uninstall. |
| 67 | [ahgfduh/dsh-theme-ojingjing](https://github.com/ahgfduh/dsh-theme-ojingjing) | 0 | 2027-01-02 | 2027-01-02 | 哦鲸鲸：DeepSeek Harness 的 4K 星空壁纸与蓝白毛玻璃主题插件，含本地路径胶囊；不含开屏动画，不改写 DSH 安装文件。 \| 4K starfield wallpaper and blue-white glass theme for DeepSeek Harness, with local-path capsules. No boot splash and no changes to DSH install files. |
| 68 | [Alendill/dsh-session-mode-switch](https://github.com/Alendill/dsh-session-mode-switch) | 0 | 2027-01-02 | 2027-01-02 | Native-style composer mode dropdown for hot-switching the current DSH conversation's Agent preset. |
| 69 | [alfiezhangSre/dsh-sidebar-layers](https://github.com/alfiezhangSre/dsh-sidebar-layers) | 0 | 2027-01-02 | 2027-01-02 | Three switchable layouts for the DSH left sidebar — Layered, Airy and Focus — with a compact plugin dock and a theme-aware workspace tree. |
| 70 | [andrewxxyi/dsh-tms](https://github.com/andrewxxyi/dsh-tms) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 的 TMS Web 工作台插件：TMS 页面定义、事件引擎、sqlite ORM 与可视化设计器。 |
| 71 | [apcamargo/dsh-jupyter](https://github.com/apcamargo/dsh-jupyter) | 0 | 2027-01-01 | 2027-01-02 | Work with a coding agent in a live Jupyter notebook in DeepSeek Harness |
| 72 | [arbor-Lab/astrbot_plugin_favorability](https://github.com/arbor-Lab/astrbot_plugin_favorability) | 0 | 2027-01-02 | 2027-01-02 | 好感度系统：为智能体/机器人/角色提供好感度状态（私聊/群聊隔离，群聊四模式）\| Lingqi Soma / AstrBot / DSH 三市场单仓 |
| 73 | [arbor-Lab/astrbot_plugin_stardew](https://github.com/arbor-Lab/astrbot_plugin_stardew) | 0 | 2027-01-02 | 2027-01-02 | Read-only Stardew Valley companion state plugin for Lingqi Soma / DSH / AstrBot |
| 74 | [averyjohnkucan-arch/dsh-basalt](https://github.com/averyjohnkucan-arch/dsh-basalt) | 0 | 2026-11-15 | 2027-01-02 | Basalt Blackwell model provider for DeepSeek Harness: native model packs, reasoning controls, CPU reservation and GPU scheduling. |
| 75 | [Azhu9701/dpet](https://github.com/Azhu9701/dpet) | 0 | 2027-01-02 | 2027-01-02 | D 宠大乱斗 · AI 自己造武器、设计技能、临场出招。在 MuJoCo 仿真训练场，让 AI 训练你的双足虚拟机器人走路、停步、抵抗侧推。 |
| 76 | [bai495325-oss/dsh-photopea](https://github.com/bai495325-oss/dsh-photopea) | 0 | 2027-01-02 | 2027-01-02 | Operate Photopea in a headless browser from DeepSeek Harness: open images, run editing scripts, inspect layers, and export results. |
| 77 | [baiyuan666/dsh-little-fish-consult](https://github.com/baiyuan666/dsh-little-fish-consult) | 0 | 2027-01-02 | 2027-01-02 | 场外求助 · 肥鱼智囊团 —— 给 DSH 大肥鱼配一个会先盲写、再互看挑刺的 AI 群聊插件 |
| 78 | [balcsida/dsh-provider-litellm](https://github.com/balcsida/dsh-provider-litellm) | 0 | 2026-08-19 | 2027-01-02 | LiteLLM proxy provider plugin for DeepSeek Harness |
| 79 | [BeatAPI/dsh-plugin-beatapi](https://github.com/BeatAPI/dsh-plugin-beatapi) | 0 | 2027-01-02 | 2027-01-02 | Use BeatAPI in DeepSeek Harness for OpenAI-compatible chat, image, video and audio generation, and asynchronous task tracking. |
| 80 | [bellavego/dsh-plugin-bellavego](https://github.com/bellavego/dsh-plugin-bellavego) | 0 | 2027-01-02 | 2027-01-02 | Search open US finance, law and commercial real estate jobs from DeepSeek Harness |
| 81 | [BohanZhangPRC/dsh-one-enter-mitnc](https://github.com/BohanZhangPRC/dsh-one-enter-mitnc) | 0 | 2027-01-02 | 2027-01-02 | MITNC-1.0 (No Claude) · DSH Web 单 Enter 插话插件 · Model-routed interruptions, side questions, steering and takeover for DeepSeek Harness Web. Experimental. |
| 82 | [chAngE-98/dsh-skill-admin](https://github.com/chAngE-98/dsh-skill-admin) | 0 | 2027-01-01 | 2027-01-02 | Skill Admin plugin for DeepSeek Harness |
| 83 | [chaunye/dsh-delegate-bridge](https://github.com/chaunye/dsh-delegate-bridge) | 0 | 2027-01-02 | 2027-01-02 | Delegate a task from Codex / any MCP host / DSH to an isolated DeepSeek Harness (DSH) headless worker. MCP server + Codex skill + native DSH plugin in one zero-dependency package. |
| 84 | [chhaimvchh-del/dsh-plugin-cat](https://github.com/chhaimvchh-del/dsh-plugin-cat) | 0 | 2027-01-02 | 2027-01-02 | Plugin Cat for DeepSeek Harness: capability-gap checks and bundled-catalog plugin recommendations. |
| 85 | [ChikoritaPiplup/dsh-subs-search](https://github.com/ChikoritaPiplup/dsh-subs-search) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 订阅联网搜索与网页抓取插件：按会话模型路由搜索，支持 Kimi Code、GLM、StepFun、Magpie 等；网页抓取支持 Magpie、Kimi Code、StepFun。 |
| 86 | [chy1137579391/dsh-flashmmd2](https://github.com/chy1137579391/dsh-flashmmd2) | 0 | 2027-01-02 | 2027-01-02 | Dual-protocol DeepSeek Harness (DSH) plugin and MCP stdio server for FlashMMD 2 |
| 87 | [counterfactual5/dsh-opencode-subagent](https://github.com/counterfactual5/dsh-opencode-subagent) | 0 | 2027-01-02 | 2027-01-02 | One-shot OpenCode subagent provider for DeepSeek Harness |
| 88 | [cuicui-dry-noodles/dsh](https://github.com/cuicui-dry-noodles/dsh) | 0 | 2027-01-01 | 2027-01-02 | DeepSeek Harness (DSH) 开源插件合集，按用途分类维护：会话内存守卫（优化类） |
| 89 | [DarkDarkdDarkWine/dsh-max-tokens-continue](https://github.com/DarkDarkdDarkWine/dsh-max-tokens-continue) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness (dsh) plugin: automatically continue agent turns cut off by max-tokens output limits, scoped by provider/model, with loop safeguards and a native settings panel (DSH 插件：模型输出超限 max-tokens 截断自动续跑，支持按供应商/模型勾选与防死循环). |
| 90 | [Darren-Tseng/dsh-arc-hub](https://github.com/Darren-Tseng/dsh-arc-hub) | 0 | 2027-01-02 | 2027-01-02 | Arc Hub for DeepSeek Harness: Architect Inference (short name Arc) model routes and supplier picker, live offers and cost comparison, local usage and spend, prompt-cache keep-alive and TTL probe. |
| 91 | [dellzou/dsh-knowledge](https://github.com/dellzou/dsh-knowledge) | 0 | 2027-01-02 | 2027-01-02 | Standalone fork of dsh-knowledge (AGPL-3.0) with DirectML local embedding acceleration, measured cold/warm benchmarks, and DSH 0.4.0-rc.2 compatibility verification. |
| 92 | [DonD712/dsh-clock](https://github.com/DonD712/dsh-clock) | 0 | 2027-01-02 | 2027-01-02 | 我和小鲸做的插件 |
| 93 | [Drickyzzz/dsh-answer-threads](https://github.com/Drickyzzz/dsh-answer-threads) | 0 | 2027-01-02 | 2027-01-02 | Per-answer follow-up chats in the DSH native right sidebar, with retained per-conversation history. |
| 94 | [duke-devlog/dsh-doubao-self](https://github.com/duke-devlog/dsh-doubao-self) | 0 | 2027-01-02 | 2027-01-02 | Headless Doubao CLI subagent provider plugin for DeepSeek Harness |
| 95 | [eliaweiss/dsh-serper-search](https://github.com/eliaweiss/dsh-serper-search) | 0 | 2027-01-02 | 2027-01-02 | Runs DeepSeek Harness's built-in web_search tool on Google results from Serper.dev |
| 96 | [Endless-River-Labs/dsh-welder](https://github.com/Endless-River-Labs/dsh-welder) | 0 | 2027-01-02 | 2027-01-02 | Welder plugin for DeepSeek Harness: post and schedule to TikTok, Instagram, YouTube, Facebook, Threads, Bluesky and X from a conversation. |
| 97 | [Enlaray/dsh-comfyui-painter](https://github.com/Enlaray/dsh-comfyui-painter) | 0 | 2027-01-02 | 2027-01-02 | AI 画坊：DeepSeek Harness 的本地优先动漫生图工作台。12 款精选画风、提示词市场、三档提示词优化，支持 ComfyUI 与 OpenAI 兼容 Images API。 |
| 98 | [EnochxynL/dsh-xqc](https://github.com/EnochxynL/dsh-xqc) | 0 | 2027-01-02 | 2027-01-02 | The three xQc composer effects for DeepSeek Harness: swarm it, zerg it, megacook - a port of the Codex easter eggs. |
| 99 | [EricZc115/dsh-voice-dialogue](https://github.com/EricZc115/dsh-voice-dialogue) | 0 | 2027-01-02 | 2027-01-02 | Hands-free voice dialogue mode for DeepSeek Harness |
| 100 | [EV-king0515/dsh-plugin-release-coach](https://github.com/EV-king0515/dsh-plugin-release-coach) | 0 | 2027-01-02 | 2027-01-02 | 把 DSH 插件发布 SOP 变成 Agent 可调用的技能：GitHub、npm Trusted Publishing、社区目录与发布后验收。 |
| 101 | [felves-GC/workspace-env-sync](https://github.com/felves-GC/workspace-env-sync) | 0 | 2027-01-02 | 2027-01-02 | Windows environment refresh layer for long-lived hosts: Python/PowerShell entry layers + optional DSH adapter (conservative merge, single-flight). |
| 102 | [fillnok/dsh-request-spoof](https://github.com/fillnok/dsh-request-spoof) | 0 | 2027-01-01 | 2027-01-02 | Spoof plugin for deepseek harness |
| 103 | [Fishes-Releaser/dsh-fyy-current](https://github.com/Fishes-Releaser/dsh-fyy-current) | 0 | 2027-01-02 | 2027-01-02 | 洋流 Current：给个人开发者的桌面版 DSH 产品航线，与 Timeline 任务树分工，主线变化由人确认。 |
| 104 | [fishwithsky/context-ask](https://github.com/fishwithsky/context-ask) | 0 | 2027-01-02 | 2027-01-02 | Context Ask：跨端个人学习管家与全局 AI 助手（Windows + Android + PeerHub + 便携 Skills，开源纯净版） |
| 105 | [fly206/dsh-live-lanes](https://github.com/fly206/dsh-live-lanes) | 0 | 2027-01-02 | 2027-01-02 | Live activity map for a DeepSeek Harness session: neural-network and circuit-board previews with a native right-sidebar activity details tab. |
| 106 | [flymysql/Habitat](https://github.com/flymysql/Habitat) | 0 | 2027-01-01 | 2027-01-02 | Interactive 3D seaside studio for AI Agents (DSH, Codex, Claude Code, Pi, OpenCode) — native dual monitors, workspace Git diffs, DIY scenery/interiors, and Galgame AI dialogue choices. |
| 107 | [FNFN815/bamboo-zen-skin](https://github.com/FNFN815/bamboo-zen-skin) | 0 | 2027-01-02 | 2027-01-02 | Bamboo Zen theme for DeepSeek Harness: paper palette, animated bamboo, falling leaves, poetry ticker, and a sidebar toggle. |
| 108 | [Franzkk47/shixing](https://github.com/Franzkk47/shixing) | 0 | 2026-12-27 | 2027-01-02 | 拾星 · 用一句话进行星空摄影后期 — 本机运行的固定机位星野摄影后期工具（Windows / macOS · MCP ） |
| 109 | [GalioSH/dsh-retrieval](https://github.com/GalioSH/dsh-retrieval) | 0 | 2027-01-02 | 2027-01-02 | Local hybrid retrieval MCP server for DSH (SQLite FTS5 + multilingual E5 ONNX embeddings); sourced snippets and exact lines, no answer generation. \| 面向 DSH 的本地混合检索 MCP 工具（SQLite FTS5 + 本地 E5 ONNX embedding）；只返回带行号的出处片段与原文，不生成回答。 |
| 110 | [GalioSH/dsh-sidebar-all-sessions](https://github.com/GalioSH/dsh-sidebar-all-sessions) | 0 | 2027-01-02 | 2027-01-02 | DSH 0.4.0-rc.2 侧栏插件：保留工作区分组，自动展开每个工作区的全部会话，滚轮连续浏览，无需逐批点击“展开其余 N 个会话”。 \| DSH 0.4.0-rc.2 sidebar plugin: keep workspace grouping while revealing every session so the sidebar scrolls continuously—no more clicking “Show N more sessions”. |
| 111 | [GalioSH/dsh-sidebar-groups](https://github.com/GalioSH/dsh-sidebar-groups) | 0 | 2027-01-02 | 2027-01-02 | Manual, collapsible session categories for the DeepSeek Harness sidebar (DSH 0.4.0-rc.2). Display-only; session and project data are never modified. \| 为 DeepSeek Harness 侧栏工作区提供可手动管理、可折叠的会话分类（图标 / 折叠 / 手动归类）。只改侧栏显示，不改会话或项目数据。 |
| 112 | [georgelin0315-dev/dsh-icon-balance](https://github.com/georgelin0315-dev/dsh-icon-balance) | 0 | 2027-01-02 | 2027-01-02 | Windows DSH titlebar plugin: icon-only DeepSeek account balance and estimated spend for the five most recent topics. |
| 113 | [GoatYang123/dsh-YunVioce](https://github.com/GoatYang123/dsh-YunVioce) | 0 | 2027-01-02 | 2027-01-02 | 自定义DSH的声音！ |
| 114 | [Gongkddz/dsh-update-kit](https://github.com/Gongkddz/dsh-update-kit) | 0 | 2027-01-02 | 2027-01-02 | Reusable GitHub Release self-update engine and settings-card/global-notice UI components for DeepSeek Harness plugins. |
| 115 | [Gongkddz/dsh-zhuantou-tts](https://github.com/Gongkddz/dsh-zhuantou-tts) | 0 | 2027-01-02 | 2027-01-02 | Free Edge neural read-aloud for DeepSeek Harness via local zhuantou-tts: official Read aloud button, settings UI, voice/rate/pitch/volume, fast first audio, no API key. |
| 116 | [grooter12138/dsh-plugin-update-butler](https://github.com/grooter12138/dsh-plugin-update-butler) | 0 | 2027-01-02 | 2027-01-02 | DSH 插件更新管家：极简、零配置、默认开启的启动自动更新器，只更新兼容稳定版。不是功能最全的更新器；更多功能请先比较 dsh-aupdate 等同类，详见 README。 |
| 117 | [guanying37/dsh-question-sound-alert](https://github.com/guanying37/dsh-question-sound-alert) | 0 | 2027-01-02 | 2027-01-02 | 用于DSH后台提醒回答AI问题的艾玛小狗叫提示音插件（提问提示音）：AI 提问时循环播放艾玛小狗叫提示音，每 1.5 秒一次，回答或取消后自动停止。 |
| 118 | [h3bing/bshubit](https://github.com/h3bing/bshubit) | 0 | 2026-12-24 | 2027-01-02 | SDF geometry MCP + BS language/compiler hub (bshubit) |
| 119 | [hali886/dsh-newapi-bridge](https://github.com/hali886/dsh-newapi-bridge) | 0 | 2027-01-02 | 2027-01-02 | Blue Archive themed New API bridge plugin for DeepSeek Harness free models (personal local use) |
| 120 | [HanphoneJan/dsh-bili-plus](https://github.com/HanphoneJan/dsh-bili-plus) | 0 | 2027-01-02 | 2027-01-02 | B 站 Plus：在 DSH 里刷视频、评论/私信、管理收藏夹、投稿，并定时在已有会话里刷一轮写日报。给大肥鱼一个完整的B站账号操作！ |
| 121 | [hansorsi2000/dsh-plugin-safegate](https://github.com/hansorsi2000/dsh-plugin-safegate) | 0 | 2027-01-02 | 2027-01-02 | 安全门卫：帮 DeepSeek Harness 护隐私、拦危险、自动留后悔药和记明白账 |
| 122 | [hboon/linkbunny-agent-skill](https://github.com/hboon/linkbunny-agent-skill) | 0 | 2026-09-29 | 2027-01-02 | Agent Skill and MCP setup for LinkBunny backlink exchanges in Claude Code, Codex and Cursor: your coding agent proposes relevant nofollow link placements and you approve each one. |
| 123 | [Hespruina/dsh-mcsm-use](https://github.com/Hespruina/dsh-mcsm-use) | 0 | 2027-01-02 | 2027-01-02 | MCSManager console plugin for DeepSeek Harness (DSH): multi-panel, instances, live console, files, nodes and more. |
| 124 | [heyibei2027/dsh-gatekeeper-guide](https://github.com/heyibei2027/dsh-gatekeeper-guide) | 0 | 2027-01-02 | 2027-01-02 | Advisory local-context preprocessor for DeepSeek Harness: runs a deterministic local assembler before each new user message, injects suggestions, and leaves the final decision to the model. |
| 125 | [hlupwancheng/anchor](https://github.com/hlupwancheng/anchor) | 0 | 2027-01-02 | 2027-01-02 | Anchor — 跨 AI 客户端的决策记忆库：MCP 网关、Web 控制台与 DeepSeek Harness 插件 |
| 126 | [howardxu95888-crypto/dsh-domainmail](https://github.com/howardxu95888-crypto/dsh-domainmail) | 0 | 2027-01-02 | 2027-01-02 | DomainMail Lite — free DSH plugin for website-name email: set up email on your own domain with DNS checks and MX / SPF / DKIM / DMARC plans for Tencent WeCom Mail, Zoho, Google Workspace and Microsoft 365. 网站同名邮箱助手 |
| 127 | [howardxu95888-crypto/dsh-pluginlaunch](https://github.com/howardxu95888-crypto/dsh-pluginlaunch) | 0 | 2027-01-02 | 2027-01-02 | PluginLaunch for DeepSeek Harness (DSH): check, pack, publish and track GitHub plugin releases. One-command repo + topics + Release asset + download stats. |
| 128 | [Huasheng130828/dsh-huasheng-drama](https://github.com/Huasheng130828/dsh-huasheng-drama) | 0 | 2027-01-02 | 2027-01-02 | 花生短剧社：一句话梗概 → 8 种镜头动态漫短剧。DSH 插件：DeepSeek TTS 逐句配音 + 本地 Remotion 渲染，720×1280 竖屏，0 积分。 |
| 129 | [hueebovbugwr/yuecun-plus](https://github.com/hueebovbugwr/yuecun-plus) | 0 | 2027-01-02 | 2027-01-02 | 月存 Plus：本地优先的 DSH 储蓄计划与月度记账插件 \| Local-first savings planner and monthly ledger for DeepSeek Harness. |
| 130 | [hukuanyi/dsh-plugins](https://github.com/hukuanyi/dsh-plugins) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness plugins: cross-device agent mesh with PIN encryption, and auto-review sync rules. |
| 131 | [hushihai555/videonote](https://github.com/hushihai555/videonote) | 0 | 2027-01-01 | 2027-01-02 | Video study desk for DSH: OneNote-style notes + AI tutor for the paused frame. Install: dsh plugin --profile web add videonote |
| 132 | [IceyVanci/dsh-lan-pulse](https://github.com/IceyVanci/dsh-lan-pulse) | 0 | 2027-01-02 | 2027-01-02 | Local read-only phone dashboard for DeepSeek Harness: QR/6-digit LAN pairing to follow sessions, subagents, tokens, cache, context, needs-attention, pinned-unread and 3-hour hiding; syncs DSH official read state read-only. |
| 133 | [ikariShinjiku/dsh-plugin-garmin-training](https://github.com/ikariShinjiku/dsh-plugin-garmin-training) | 0 | 2027-01-02 | 2027-01-02 | Cross-platform native DSH plugin for Garmin Connect training, FIT analysis, trends and recovery. |
| 134 | [imax-bit/dsh-wechat-clawbot](https://github.com/imax-bit/dsh-wechat-clawbot) | 0 | 2027-01-02 | 2027-01-02 | WeChat ClawBot bridge for DeepSeek Harness: one chat, multiple auto-routed topic sessions. |
| 135 | [ImShaoJun/dsh-photo-studio](https://github.com/ImShaoJun/dsh-photo-studio) | 0 | 2027-01-01 | 2027-01-02 | 照片工作台 · DeepSeek Harness 摄影插件，支持本地照片浏览、AI 选片、RAW 修图和整组 JPEG 导出。 |
| 136 | [Iophinie/dsh-workspace-folders](https://github.com/Iophinie/dsh-workspace-folders) | 0 | 2027-01-02 | 2027-01-02 | Virtual folders for grouping workspaces in the DeepSeek Harness sidebar without moving directories or sessions. |
| 137 | [jackie112311/fatfish-pet](https://github.com/jackie112311/fatfish-pet) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 二次元桌宠「大肥鱼」：Electron 透明宠物窗口 + DSH 插件，支持聊天、情感神经语音、主动搭话与一次性授权的电脑代操。 |
| 138 | [Janjojo/maid-atelier-lite](https://github.com/Janjojo/maid-atelier-lite) | 0 | 2027-01-02 | 2027-01-02 | Deep-sea maid atelier performance skin for the DeepSeek Harness Web GUI - lightweight by default, with one-key full effects. |
| 139 | [jiang9919/dsh-window-max-state](https://github.com/jiang9919/dsh-window-max-state) | 0 | 2027-01-02 | 2027-01-02 | Remember only whether DSH Desktop was maximized when closed; restore it on first show without flashing. Windows desktop plugin. |
| 140 | [jiangxianze001/dsh-jiangxianze](https://github.com/jiangxianze001/dsh-jiangxianze) | 0 | 2027-01-02 | 2027-01-02 | 降仙泽 · 全能破甲 — DSH 全模式并集预设（标准/PTC/创造/极简/红队/无限制/全能 + omni 自适应 + Craft Anything） |
| 141 | [JINLUOSHIJIN/dsh-star-observer-public](https://github.com/JINLUOSHIJIN/dsh-star-observer-public) | 0 | 2027-01-02 | 2027-01-02 | 群星观测者：跨 Codex / OpenCode / DSH 的只读用量、多源额度观测与项目自动进度同步插件（DSH 插件，MIT 公开版） |
| 142 | [JokesLin/dsh-t3-quota](https://github.com/JokesLin/dsh-t3-quota) | 0 | 2026-12-23 | 2027-01-02 | DSH 插件：把 WorkBuddy 与豆包额度汇总为 T3 Code HTTP Quota Source |
| 143 | [JumpX3-flash/dsh-memory-spark](https://github.com/JumpX3-flash/dsh-memory-spark) | 0 | 2026-12-20 | 2027-01-02 | DeepSeek Harness 长期记忆插件：开场自动召回、归档自动结晶、可重建索引 |
| 144 | [Jx1j7/dsh-interface-atelier](https://github.com/Jx1j7/dsh-interface-atelier) | 0 | 2027-01-02 | 2027-01-02 | 界面工坊（Interface Atelier）— DSH 界面定制插件：八套配色、仅 UI 变色、DS 鲸鱼欢迎页、全部工作区、会话搜索与额度胶囊 |
| 145 | [jyz48prsbr-netizen/dsh-verified-memory](https://github.com/jyz48prsbr-netizen/dsh-verified-memory) | 0 | 2027-01-02 | 2027-01-02 | Verified cross-session memory and pre-execution lesson guard for DeepSeek Harness. |
| 146 | [kailingteck/dsh-kailing-farm-reverse-invoice](https://github.com/kailingteck/dsh-kailing-farm-reverse-invoice) | 0 | 2027-01-02 | 2027-01-02 | 企业收购自产农产品，给农户开农产品收购发票，农户档案、自产声明、台账都能办。模拟票免费，开真票需开通。北京开灵科技有限公司开发，DSH 插件（非 DeepSeek 官方） 关键词：反向开票、农产品收购、收购发票、农户、开票、DeepSeek 农产品开票插件 |
| 147 | [kailingteck/dsh-kailing-invoice](https://github.com/kailingteck/dsh-kailing-invoice) | 0 | 2027-01-02 | 2027-01-02 | 在对话里开数电发票、查结果、下载、冲红。模拟票免费，开真票需开通。 北京开灵科技有限公司开发，DSH 插件（非 DeepSeek 官方） 关键词：开票、开发票、电子发票、发票红冲、财税、DeepSeek 发票插件 |
| 148 | [kailingteck/dsh-kailing-invoice-alert](https://github.com/kailingteck/dsh-kailing-invoice-alert) | 0 | 2027-01-02 | 2027-01-02 | 盯住供应商作废、红冲和异常的进项发票。需先开通。 北京开灵科技有限公司开发，DSH 插件（非 DeepSeek 官方） 关键词：异常发票、发票作废、红冲提醒、税务风险、财税、DeepSeek 发票插件 |
| 149 | [kailingteck/dsh-kailing-invoice-deduction](https://github.com/kailingteck/dsh-kailing-invoice-deduction) | 0 | 2027-01-02 | 2027-01-02 | 增值税抵扣勾选：看进度、列可勾的票、预览确认后提交。需先开通。 北京开灵科技有限公司开发，DSH 插件（非 DeepSeek 官方） 关键词：发票勾选、进项抵扣、发票认证、增值税、报税、税务、DeepSeek 发票插件 |
| 150 | [kailingteck/dsh-kailing-invoice-export](https://github.com/kailingteck/dsh-kailing-invoice-export) | 0 | 2027-01-02 | 2027-01-02 | 归集公司进项和销项发票，在对话里查询、汇总、导出。需先开通。 北京开灵科技有限公司开发，DSH 插件（非 DeepSeek 官方） 关键词：发票下载、发票导出、进项发票、销项发票、财税、税务、DeepSeek 发票插件 |
| 151 | [kailingteck/dsh-kailing-person-verify](https://github.com/kailingteck/dsh-kailing-person-verify) | 0 | 2027-01-02 | 2027-01-02 | 反向开票前核验自然人名下有没有登记企业，须本人同意，按次收费。 北京开灵科技有限公司开发，DSH 插件（非 DeepSeek 官方） 关键词：反向开票、自然人核验、税务、财税、DeepSeek 插件 |
| 152 | [kailingteck/dsh-kailing-scrap-reverse-invoice](https://github.com/kailingteck/dsh-kailing-scrap-reverse-invoice) | 0 | 2027-01-02 | 2027-01-02 | 回收企业收废钢、废铜等，给个人出售者开报废产品收购发票，代办税费自动测算。模拟票免费，开真票需开通。北京开灵科技有限公司开发，DSH 插件（非 DeepSeek 官方） 关键词：反向开票、资源回收、废旧资源、再生资源、开票、DeepSeek 反向开票插件 |
| 153 | [kailingteck/dsh-kailing-tax-code](https://github.com/kailingteck/dsh-kailing-tax-code) | 0 | 2027-01-02 | 2027-01-02 | 开票用的税收分类编码、税率、征收率查询，免费，不用登录。北京开灵科技有限公司开发，DSH 插件（非 DeepSeek 官方） 关键词：税收分类编码、税率查询、开票编码、税务、报税、财税、DeepSeek 开票插件 |
| 154 | [kailingteck/dsh-kailing-tax-return-export](https://github.com/kailingteck/dsh-kailing-tax-return-export) | 0 | 2027-01-02 | 2027-01-02 | 查询和导出公司已申报的申报表、完税证明，只读。需先开通。 北京开灵科技有限公司开发，DSH 插件（非 DeepSeek 官方） 关键词：报税、纳税申报、税务、增值税申报表、完税证明、财税、DeepSeek 报税插件 |
| 155 | [KeithHeat/dsh-hermes-theme](https://github.com/KeithHeat/dsh-hermes-theme) | 0 | 2027-01-02 | 2027-01-02 | Quiet, tool-first theme plugin for DeepSeek Harness, inspired by Hermes/Nous UI design discipline. |
| 156 | [Kevin-sh-sh/dsh-writer-mode](https://github.com/Kevin-sh-sh/dsh-writer-mode) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 作家模式：面向长篇小说的写作预设、技能与工具，适配多书工作区。 |
| 157 | [KILLSTARSX/dsh-model-guard](https://github.com/KILLSTARSX/dsh-model-guard) | 0 | 2027-01-02 | 2027-01-02 | DSH 插件：管理模型选择器里显示哪些模型，给各平台设积分 / 余额安全线，余额不足时只留免费模型，防止积分用尽后免费模型也用不了。 |
| 158 | [kimfirefly/handwrite-studio](https://github.com/kimfirefly/handwrite-studio) | 0 | 2027-01-02 | 2027-01-02 | DSH plugin for shot-level review boards and AEP project inspection with an offline mock-tested core and API schema. |
| 159 | [king-pro-max/boids-chat-background](https://github.com/king-pro-max/boids-chat-background) | 0 | 2027-01-02 | 2027-01-02 | 唯美极光风 Boids 鸟群互动背景插件，支持吸引、漩涡、排斥三种指针模式，适配 DeepSeek Harness。    \|\|    Aurora-style interactive Boids flocking background plugin with attract, vortex, and repel pointer modes for DeepSeek Harness |
| 160 | [klarkxy/klarkxy-ds-bot-plugins](https://github.com/klarkxy/klarkxy-ds-bot-plugins) | 0 | 2027-01-02 | 2027-01-02 | klarkxy's community plugins &amp; custom registry for DS-Bot |
| 161 | [koayweihong/dsh-minimax-manju](https://github.com/koayweihong/dsh-minimax-manju) | 0 | 2027-01-02 | 2027-01-02 | BYOK AI manju (short-drama) production pipeline for DeepSeek Harness: script, storyboard, keyframes, MiniMax video, TTS, subtitles, ffmpeg render. Early-stage; user-supplied MiniMax API key required. |
| 162 | [kunehenry/dsh-private-chats](https://github.com/kunehenry/dsh-private-chats) | 0 | 2027-01-02 | 2027-01-02 | Encrypt DeepSeek Harness chats and storage at rest with a DPAPI-wrapped key, transparent unlock, and a settings toggle. |
| 163 | [kyonjova/dsh-cleaner](https://github.com/kyonjova/dsh-cleaner) | 0 | 2027-01-02 | 2027-01-02 | Interactive ANSI TUI, CLI, and WebUI plugin for browsing, triaging, exporting, deleting, and pruning DeepSeek Harness sessions |
| 164 | [kyonjova/dsh-hyperflare](https://github.com/kyonjova/dsh-hyperflare) | 0 | 2027-01-02 | 2027-01-02 | Hyperflare Helios plugins for DeepSeek Harness: native HTTP/2 gRPC continuations, /v1/systemone fail-closed safety guard, and rootless Linux overlayfs workspaces |
| 165 | [kyonjova/dsh-llm-chaldea](https://github.com/kyonjova/dsh-llm-chaldea) | 0 | 2027-01-02 | 2027-01-02 | Chaldea Uplink &amp; Gateway provider for DeepSeek Harness: non-waking hotswap discovery, anti-hotswap auxiliary routing, and native Helios gRPC continuations |
| 166 | [kyonjova/dsh-workspace-sync](https://github.com/kyonjova/dsh-workspace-sync) | 0 | 2027-01-02 | 2027-01-02 | Reconcile externally created dsh-tui and worker sessions into DeepSeek Harness Web's live WorkspaceRegistry |
| 167 | [lan-scan/lan-scan](https://github.com/lan-scan/lan-scan) | 0 | 2027-01-02 | 2027-01-02 | LAN Scan — internal network security self-assessment toolkit for SMEs (DeepSeek Harness plugin) |
| 168 | [lan-scan/lan-scan-linux](https://github.com/lan-scan/lan-scan-linux) | 0 | 2027-01-02 | 2027-01-02 | LAN Scan — internal network security self-assessment (DeepSeek Harness plugin, Linux amd64/arm64) |
| 169 | [lan-scan/lan-scan-mac](https://github.com/lan-scan/lan-scan-mac) | 0 | 2027-01-02 | 2027-01-02 | LAN Scan — internal network security self-assessment (DeepSeek Harness plugin, macOS arm64/x64) |
| 170 | [lan-scan/lan-scan-windows](https://github.com/lan-scan/lan-scan-windows) | 0 | 2027-01-02 | 2027-01-02 | LAN Scan — internal network security self-assessment (DeepSeek Harness plugin, Windows x64) |
| 171 | [lazr1075/Text-to-Graph](https://github.com/lazr1075/Text-to-Graph) | 0 | 2027-01-02 | 2027-01-02 | 一句话生成图谱；ne-sentence knowledge graph generation |
| 172 | [lei-1333/dsh-session-delete](https://github.com/lei-1333/dsh-session-delete) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 插件：在工作区会话右键菜单中永久删除会话，可选清理对话生成的文件。 |
| 173 | [libertywing/dsh-bilingual-bridge](https://github.com/libertywing/dsh-bilingual-bridge) | 0 | 2027-01-02 | 2027-01-02 | 防降智神器 — a DeepSeek Harness plugin that translates Chinese input to English for local and cloud Codex and Claude Code, then translates replies back to Chinese. |
| 174 | [lihuacatnb/dsh-whale-android-toolbox](https://github.com/lihuacatnb/dsh-whale-android-toolbox) | 0 | 2027-01-02 | 2027-01-02 | Android toolbox for DeepSeek Harness over adb: device info, APK download (APKPure latest/versionCode with archive.org fallback for device-compatible minSdk), APK inspect, adb install, screenshot, adb shell. |
| 175 | [lingxuan-zeng/dsh-plugin-learn](https://github.com/lingxuan-zeng/dsh-plugin-learn) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 学期学习插件：学期与课程档案、课表、课后复盘、间隔复习、资料卡片与依据面板。 |
| 176 | [Little-Blue-Whale/dsh-note-wall](https://github.com/Little-Blue-Whale/dsh-note-wall) | 0 | 2027-01-02 | 2027-01-02 | DSH (DeepSeek Harness) 便签墙插件：侧栏便签墙 + Windows 桌面小窗，支持提醒、自动编号、Obsidian 镜像 |
| 177 | [liuguang6699/dsh-cross-review](https://github.com/liuguang6699/dsh-cross-review) | 0 | 2027-01-02 | 2027-01-02 | 一个 AI 负责创作，一群 AI 负责挑错。Opt-in, tool-free cross-model review for DeepSeek Harness. |
| 178 | [liuhauyao/matrees-dsh](https://github.com/liuhauyao/matrees-dsh) | 0 | 2027-01-02 | 2027-01-02 | Matrees plugin for DeepSeek Harness. |
| 179 | [LMX-Nachoneko/dsh-purge](https://github.com/LMX-Nachoneko/dsh-purge) | 0 | 2027-01-02 | 2027-01-02 | dsh-purge Community · DeepSeek Harness 社区维护版：宿主兼容、状态诊断、提示词管理、更新与本机备份回滚。基于小杨 / YuJunZhiXue 的 dsh-purge。 |
| 180 | [LukeWang1981/dsh-wiz-bridge](https://github.com/LukeWang1981/dsh-wiz-bridge) | 0 | 2027-01-02 | 2027-01-02 | dsh-wiz-bridge (WizNote Bridge 为知桥): DeepSeek Harness (DSH) plugin to browse, search, edit, import and export WizNote notes via the WizNote OpenAPI, with a staging inbox and local snapshot rollback. |
| 181 | [LuoJynx/dsh-tray-hover](https://github.com/LuoJynx/dsh-tray-hover) | 0 | 2027-01-02 | 2027-01-02 | Compact, pointer-anchored hover tray menu for DeepSeek Harness Desktop on Windows: Restart entry, dividers, hover/focus highlight, 8 locales. Zero-dependency DSH bundle + CLI, MIT. Published on npm as dsh-tray-hover. |
| 182 | [luolingfeng68569/dsh-task-reminder](https://github.com/luolingfeng68569/dsh-task-reminder) | 0 | 2027-01-02 | 2027-01-02 | ?????? for DeepSeek Harness - scheduled task reminders with desktop notifications &amp; in-app toast |
| 183 | [LyaxZ/dsh-session-fast](https://github.com/LyaxZ/dsh-session-fast) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 会话快开插件：尾部快照、首屏消息与字节预算、后台原生恢复 |
| 184 | [lzk2040/dsh-sqlguard](https://github.com/lzk2040/dsh-sqlguard) | 0 | 2026-12-26 | 2027-01-02 | dsh-SQLGuard · 让 DeepSeek Harness 只读查询 SQLite、PostgreSQL 和 MySQL，对照原值与 AI 收到的脱敏结果。Read-only SQL workbench with data masking, EXPLAIN checks and local audit logs. |
| 185 | [MagicioKai/dsh-work-checkin](https://github.com/MagicioKai/dsh-work-checkin) | 0 | 2027-01-02 | 2027-01-02 | Periodic work check-ins for long agent turns: ask for evidence of progress, then hand control back when progress stalls. |
| 186 | [MakersMCP/easycarouselkit](https://github.com/MakersMCP/easycarouselkit) | 0 | 2026-12-24 | 2027-01-02 | Lay words out as slides for a carousel post on Instagram, LinkedIn, TikTok or X, or as one single card, in the product's own colors, fonts and logo, as PNG and PDF, with every line checked to fit and to be readable on a phone. |
| 187 | [MakersMCP/easypresskit](https://github.com/MakersMCP/easypresskit) | 0 | 2026-12-25 | 2027-01-02 | Make a press kit out of one text file: a press page to upload with pictures, logos, facts and a contact, a fact sheet, the release as page and PDF, and one ZIP for writers, with the places, serial numbers and hidden layers taken out of the files. Or check a press page that is there. |
| 188 | [MakersMCP/easysfxkit](https://github.com/MakersMCP/easysfxkit) | 0 | 2026-12-23 | 2027-01-02 | Put clicks, keys and other small sounds on the exact moments of a finished demo video, under the sound it has, with its picture copied as it is. Every sound is made by its own code. |
| 189 | [MakersMCP/voiceoverfit](https://github.com/MakersMCP/voiceoverfit) | 0 | 2026-11-28 | 2027-01-02 | Fit a voice to a video: clean and level a recording or a text-to-speech take, place each line on its step or scene so it ends before the next one, and write captions from the script. Also cuts long pauses, ums and named stretches out of a recording or a video. |
| 190 | [Minazuki26710/dsh-boot-animation](https://github.com/Minazuki26710/dsh-boot-animation) | 0 | 2027-01-02 | 2027-01-02 | A full-screen branded launch animation plugin for the DeepSeek Harness (DSH) Web UI — adaptive boot gate, contour light sweep, and a 7-second vector launch sequence. |
| 191 | [miorin-chan/dsh-tinyasr](https://github.com/miorin-chan/dsh-tinyasr) | 0 | 2027-01-02 | 2027-01-02 | Transcribe speech locally on CPU with compact TinyASR language packs (~30–38 MB) from the composer microphone. Recordings stay on the DSH host. |
| 192 | [miorin-chan/dsh-web-drive](https://github.com/miorin-chan/dsh-web-drive) | 0 | 2027-01-02 | 2027-01-02 | Disposable DeepSeek Harness Web profiles, loopback mock LLM, synthetic session journals, and headless Chrome CDP verification helpers. |
| 193 | [MIrrorQ0/dsh-skin-soft-dusk](https://github.com/MIrrorQ0/dsh-skin-soft-dusk) | 0 | 2027-01-02 | 2027-01-02 | Eye-care reading skin for DeepSeek Harness with Frost edge, Orbit classic, and Plain editions, four day/night palettes, a live lunar phase badge, and six clickable pixel visitors. |
| 194 | [mubarakpatelaithlete/gramprompt-plugin](https://github.com/mubarakpatelaithlete/gramprompt-plugin) | 0 | 2027-01-02 | 2027-01-02 | Create images, videos, voices, music and sound effects with GramPrompt. Plugin for DeepSeek Harness and extension for Gemini CLI. |
| 195 | [muyangplus/algotrace](https://github.com/muyangplus/algotrace) | 0 | 2026-12-31 | 2027-01-02 | 信息学竞赛的全流程跟踪教学平台：讲评代码，跟踪成绩，分析弱点，安排备赛和授课，也可供学生个人使用 |
| 196 | [namename333/lampward-super-agent-workbench](https://github.com/namename333/lampward-super-agent-workbench) | 0 | 2027-01-02 | 2027-01-02 | Read-only Super Agent workbench for DeepSeek Harness: milestones, a chalk cat-and-dog Agent Teams crew board, and tasks. |
| 197 | [navyxubit/dsh-multi-browser](https://github.com/navyxubit/dsh-multi-browser) | 0 | 2026-12-30 | 2027-01-02 | Multi-profile Chrome control for DeepSeek Harness: page reading and automation, background screenshots, task tab groups, and safe browser controls. |
| 198 | [newz-max/dsh-session-alerts](https://github.com/newz-max/dsh-session-alerts) | 0 | 2027-01-01 | 2027-01-02 | Session alerts plugin for DeepSeek Harness: system notifications and configurable sounds on reply or waiting-for-answer, click-to-open session, Windows tray reveal. |
| 199 | [notphotograph-a11y/dsh-context-budget](https://github.com/notphotograph-a11y/dsh-context-budget) | 0 | 2027-01-02 | 2027-01-02 | 按对话设置上下文预算 · Control context budgets per conversation in DeepSeek Harness. |
| 200 | [notphotograph-a11y/dsh-model-capabilities](https://github.com/notphotograph-a11y/dsh-model-capabilities) | 0 | 2027-01-02 | 2027-01-02 | 检查和校准模型能力配置 · Inspect and reconcile model capabilities in DeepSeek Harness. |
| 201 | [notphotograph-a11y/dsh-subagent-router](https://github.com/notphotograph-a11y/dsh-subagent-router) | 0 | 2027-01-02 | 2027-01-02 | 基于任务评分和验收记录的子智能体选模助手 · Choose DeepSeek Harness subagent models using task ratings and delivery history. |
| 202 | [nuluee/dsh-talisman](https://github.com/nuluee/dsh-talisman) | 0 | 2027-01-02 | 2027-01-02 | 显示一个喜庆护符及吉祥话的插件，没什么实际用处，只有精神价值。 |
| 203 | [omgfliper/dsh-plugin-api-balance](https://github.com/omgfliper/dsh-plugin-api-balance) | 0 | 2027-01-02 | 2027-01-02 | Open-source wallet for DeepSeek Harness: live account balance beside the composer, a breakdown on click, and a per-task spend estimate. |
| 204 | [paoxiaozhuan/dsh-relay](https://github.com/paoxiaozhuan/dsh-relay) | 0 | 2027-01-01 | 2027-01-02 | Cross-session task hub &amp; resume-capsule plugin for DeepSeek Harness (DSH) and Antigravity — 3-bucket WIP board, dirty-Git &amp; session orphan sweeper, KDocs (dbsheet) bi-directional sync, and Home Assistant context-aware reminders. |
| 205 | [patrickb46-hub/string-harness](https://github.com/patrickb46-hub/string-harness) | 0 | 2027-01-02 | 2027-01-02 | String Harness — loop-first multi-agent orchestration plugin for DeepSeek Harness (dsh): intake chain, worker/supervisor dsh sessions, timed &amp; trigger loops. |
| 206 | [persist-1/dsh-voice-assistant](https://github.com/persist-1/dsh-voice-assistant) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 语音对话插件：本地 VAD + DeepSeek ASR/TTS，支持半自动/全自动对话与回答朗读。 |
| 207 | [pevan9551-EvanP/dsh-thinking-control](https://github.com/pevan9551-EvanP/dsh-thinking-control) | 0 | 2027-01-02 | 2027-01-02 | 这是一个给dsh使用的思考强度控制小插件，用法简单，类似于6.3astra的思考滑块，但做了对dsh的适配和主题对应 |
| 208 | [PHANTOM-NINE/leledati-exam-pipeline](https://github.com/PHANTOM-NINE/leledati-exam-pipeline) | 0 | 2027-01-01 | 2027-01-02 | 乐乐答题真题全自动出卷：免 VIP 下载真题 → 本地题库 → 加密解析页 → 静态托管发布 → 金数据自动建卷。DSH 插件（dsh-leledati-exam-pipeline）/ WorkBuddy 技能 / 豆包技能。 |
| 209 | [pig-year/dsh-perceive](https://github.com/pig-year/dsh-perceive) | 0 | 2027-01-02 | 2027-01-02 | Attention-first desktop perception plugin for DeepSeek Harness on Windows. |
| 210 | [PN-BUG/AI-Master](https://github.com/PN-BUG/AI-Master) | 0 | 2026-09-13 | 2027-01-02 | 查看 Codex 剩余额度与消耗趋势，用悬浮窗监控任务和模型，并在超限时提醒和中断可见任务。View the remaining balance and consumption trend of Codex, monitor tasks and models using the floating window, and receive alerts and interruption notifications for visible tasks when the limit is exceeded. |
| 211 | [Qing45/ql-note](https://github.com/Qing45/ql-note) | 0 | 2027-01-02 | 2027-01-02 | A lightweight floating sticky note for DeepSeek Harness: a directory list and browser-like tabs. 轻量悬浮便签：目录 + 多标签。 |
| 212 | [qizhe0711-commits/dsh-model-order](https://github.com/qizhe0711-commits/dsh-model-order) | 0 | 2027-01-02 | 2027-01-02 | 轻量级 DeepSeek Harness 模型排序插件：拖动服务商和模型，自定义模型选择器中的先后顺序。 |
| 213 | [QTaiRan/dsh-stream-keeper](https://github.com/QTaiRan/dsh-stream-keeper) | 0 | 2027-01-02 | 2027-01-02 | DSH plugin that keeps the text streamed before a failed or interrupted reply and shows it in the chat transcript. |
| 214 | [qxianhong177-blip/dsh-slim-guard](https://github.com/qxianhong177-blip/dsh-slim-guard) | 0 | 2027-01-02 | 2027-01-02 | Zero-dependency DeepSeek Harness plugin: pressure-gated 0-LLM tool-result slimming (enabled by default above 48k chars &amp; 6 tool results, with verbatim text recall) + opt-in anti-lazy task-contract finish gates. |
| 215 | [Red-More/dsh-plugin-manager](https://github.com/Red-More/dsh-plugin-manager) | 0 | 2026-12-14 | 2027-01-02 | Plugin manager for DeepSeek Harness agents: manage skills, preset subagents, rules and MCP servers in one panel, with per-workspace enablement overrides. |
| 216 | [rg2304luyue/dsh-antdigital-maas](https://github.com/rg2304luyue/dsh-antdigital-maas) | 0 | 2027-01-02 | 2027-01-02 | AntDigital MaaS (蚂蚁数科模型服务平台) model provider and local usage ledger for DeepSeek Harness: enter an API key once to use the platform OpenAI-compatible models and see per-model token usage with official price estimates. |
| 217 | [RichardoMrMu/dsh-xray](https://github.com/RichardoMrMu/dsh-xray) | 0 | 2027-01-02 | 2027-01-02 | Zero-token-overhead flight recorder, flamegraph profiler, token-bloat detector, outbound secret guard &amp; plugin route auditor for DeepSeek Harness (dsh) |
| 218 | [Rippledraft-Labs/Rippledraft-Community](https://github.com/Rippledraft-Labs/Rippledraft-Community) | 0 | 2027-01-02 | 2027-01-02 | Rippledraft · 面向 DeepSeek Harness 的独立 Windows 工作台。项目记忆、扩展创作与本机灵感广场。 |
| 219 | [RSPqfgn/dsh-hide-elements](https://github.com/RSPqfgn/dsh-hide-elements) | 0 | 2027-01-01 | 2027-01-02 | 一个 DSH 插件，让你像 AdGuard 拦截广告那样，点选界面上的元素就把它隐藏。适合藏掉不常用的按钮、侧栏条目、提示条等。 |
| 220 | [ruozhi5067/dsh-plugin-balance-hud](https://github.com/ruozhi5067/dsh-plugin-balance-hud) | 0 | 2027-01-02 | 2027-01-02 | 余额与花费：在 DSH 左侧边栏显示 DeepSeek 余额、当前任务预估费用和近 7 日消费，支持每日柱状图、分时计价与悬停明细。 Balance, task spend and 7-day cost HUD for DeepSeek Harness. |
| 221 | [ruozhi5067/dsh-plugin-boot-studio](https://github.com/ruozhi5067/dsh-plugin-boot-studio) | 0 | 2027-01-02 | 2027-01-02 | 开屏工坊：为 DSH（DeepSeek Harness）上传 MP4 或单文件 HTML，自定义每次启动的开屏动画，支持全屏预览与 Windows 标题栏联动。 Boot Studio splash-screen plugin for DeepSeek Harness. |
| 222 | [RuyNol/dsh-muse-bridge](https://github.com/RuyNol/dsh-muse-bridge) | 0 | 2027-01-02 | 2027-01-02 | DSH MCP Bridge connects trusted remote MCP clients to DeepSeek Harness over verified HTTPS, with workspace selection and durable conversations. |
| 223 | [S-Ir-V/dsh-smart-todo](https://github.com/S-Ir-V/dsh-smart-todo) | 0 | 2027-01-02 | 2027-01-02 | DSH 智能待办插件：对话填写、卡片墙/看板/时间线、归档筛选、可选微信提醒（dsh-smart-todo） |
| 224 | [sagewanglun/dsh-opencode-tui](https://github.com/sagewanglun/dsh-opencode-tui) | 0 | 2026-12-27 | 2027-01-02 | OpenCode-inspired terminal UI and DSH bundle for DeepSeek Harness |
| 225 | [sagewanglun/dsh-weknora-ui](https://github.com/sagewanglun/dsh-weknora-ui) | 0 | 2026-12-25 | 2027-01-02 | WeKnora knowledge base workspace and on-demand retrieval plugin for DeepSeek Harness (embedded UI, scoped RAG/Wiki tools, managed keys). |
| 226 | [samozihu/dsh-plugin-fanren-wallpapers](https://github.com/samozihu/dsh-plugin-fanren-wallpapers) | 0 | 2027-01-02 | 2027-01-02 | 《凡人修仙传》洞天壁纸 for DeepSeek Harness — wallpaper library, immersive gallery &amp; DSH backdrop replacement (static/live uploads, local import, wallpaper-engine copy-import) |
| 227 | [schvinkk/kkgo-dsh-mobile-link](https://github.com/schvinkk/kkgo-dsh-mobile-link) | 0 | 2027-01-02 | 2027-01-02 | KK Go Mobile Link — 在任意 DeepSeek Harness 中运行手机访问桥，无需 KK Go 桌面端即可让 KK Go 手机版通过局域网 / Tailscale 连接。 |
| 228 | [self-creator/dsh-vision-bridge](https://github.com/self-creator/dsh-vision-bridge) | 0 | 2027-01-02 | 2027-01-02 | Image recognition bridge for text-only models in DeepSeek Harness, with recognize_image tool and skill |
| 229 | [shashanihumanth/dsh-software-factory](https://github.com/shashanihumanth/dsh-software-factory) | 0 | 2027-01-02 | 2027-01-02 | Turn DeepSeek Harness (dsh) into a software factory: a dsh plugin |
| 230 | [SHENGLIUSHI/dsh-local-engine-launcher](https://github.com/SHENGLIUSHI/dsh-local-engine-launcher) | 0 | 2027-01-02 | 2027-01-02 | Local engine launcher plugin for DeepSeek Harness: start/stop/restart local model engines (Ollama, vLLM, llama.cpp, Basalt, ...) from the sidebar. |
| 231 | [shipyard-products/dsh-connector-otel-prom](https://github.com/shipyard-products/dsh-connector-otel-prom) | 0 | 2026-12-02 | 2027-01-02 | OpenTelemetry, Prometheus, VictoriaMetrics, Loki, and Alertmanager observability connector plugin for XWorkmate &amp; DeepSeek Harness (DSH). |
| 232 | [shipyard-products/dsh-connector-owl](https://github.com/shipyard-products/dsh-connector-owl) | 0 | 2026-12-02 | 2027-01-02 | Standalone Guance/Owl observability connector plugin for XWorkmate &amp; DeepSeek Harness (DSH) with Vault KV credentials and diagnostic queries. |
| 233 | [shipyard-products/dsh-sre-agent-loop](https://github.com/shipyard-products/dsh-sre-agent-loop) | 0 | 2026-12-02 | 2027-01-02 | Standalone SRE incident-response agent loop plugin for XWorkmate &amp; DeepSeek Harness (DSH), integrating Alertmanager and observability diagnostics. |
| 234 | [shuxidemosheng/dsh-cashbook](https://github.com/shuxidemosheng/dsh-cashbook) | 0 | 2026-12-31 | 2027-01-02 | 肥鱼钱包（dsh-cashbook）：DeepSeek Harness 本地个人记账、预算与信用卡还款提醒插件（非官方社区插件） |
| 235 | [sisongdie/dsh-artifact-overview](https://github.com/sisongdie/dsh-artifact-overview) | 0 | 2027-01-02 | 2027-01-02 | 每次会话结尾概括此次会话的生成物；设置、侧栏设有“产物”总览窗口 |
| 236 | [spring-soft/dsh-home-overview](https://github.com/spring-soft/dsh-home-overview) | 0 | 2027-01-02 | 2027-01-02 | DSH 插件：空白新会话页显示会话与 Token 用量概览，复用 Token 统计数据。 |
| 237 | [stephengzy/dsh-session-concierge](https://github.com/stephengzy/dsh-session-concierge) | 0 | 2027-01-02 | 2027-01-02 | Two DeepSeek Harness plugins: peer main-session orchestration with lineage marks, and an emoji-labeled session/workspace organizer. |
| 238 | [stevendinghaocheng-cpu/dsh-nano-code2-vedio](https://github.com/stevendinghaocheng-cpu/dsh-nano-code2-vedio) | 0 | 2027-01-02 | 2027-01-02 | Turn code into film in DeepSeek Harness: Nano Code2Video DSH bundle (scaffold/render/QA, 1280x720/30fps MP4) |
| 239 | [teakay1311/dsh-sidebar-pins](https://github.com/teakay1311/dsh-sidebar-pins) | 0 | 2027-01-02 | 2027-01-02 | Persist native DeepSeek Harness sidebar panel pin and unpin choices across restarts. |
| 240 | [Testelds/dsh-wecraft-connector](https://github.com/Testelds/dsh-wecraft-connector) | 0 | 2027-01-02 | 2027-01-02 | WeCraft connector plugin for DeepSeek Harness |
| 241 | [thiscp/dsh-remote-p2p](https://github.com/thiscp/dsh-remote-p2p) | 0 | 2027-01-02 | 2027-01-02 | Account-authenticated remote access to DSH Desktop with WebRTC P2P and relay fallback. |
| 242 | [ThreeBody6666/dshm-magpie](https://github.com/ThreeBody6666/dshm-magpie) | 0 | 2027-01-02 | 2027-01-02 | 华为平板 DSHM 的本地 Magpie 网关与控制台插件（实验版） |
| 243 | [throuth/dsh-bridges](https://github.com/throuth/dsh-bridges) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 的飞书 / Discord 消息桥，可配置、可本地部署 |
| 244 | [Tianjian/override-lab](https://github.com/Tianjian/override-lab) | 0 | 2027-01-02 | 2027-01-02 | Open-source DeepSeek Harness plugin for VEX V5RC Override 2026-27: official 2D field, real PROS V5 build/upload gate, and vexsim source-level simulation. |
| 245 | [UMI1220/dsh-mckit](https://github.com/UMI1220/dsh-mckit) | 0 | 2027-01-02 | 2027-01-02 | Headless mc-kit Minecraft launcher plugin for DeepSeek Harness: chat-guided setup, mod/shader/account management and one-call game launch through an mckit agent tool. |
| 246 | [user202713140331/dsh-bilibili-public-notes](https://github.com/user202713140331/dsh-bilibili-public-notes) | 0 | 2027-01-02 | 2027-01-02 | B站学习课程自动识别、学科归类、Word 知识笔记与 FlowUs 同步的 DSH 插件 |
| 247 | [wangyubi/dsh-little-whale](https://github.com/wangyubi/dsh-little-whale) | 0 | 2027-01-02 | 2027-01-02 | 小鲸鱼 · Windows 3D 像素桌宠，支持在 DeepSeek Harness 中直接安装、会话跟随、权限提醒、桌面聊天和自定义角色。 |
| 248 | [warlook/dsh-speedtest](https://github.com/warlook/dsh-speedtest) | 0 | 2027-01-02 | 2027-01-02 | DSH bundle: speed-test the currently selected model in four stages and save the result as a PNG card. |
| 249 | [wc772/DSH-Super-Agent](https://github.com/wc772/DSH-Super-Agent) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness 桌面版 Super Agent：多会话任务调度、并发与权限控制、审批、共享面板和 Watchdog 巡检。 |
| 250 | [wc772/DSH-Super-Agent-DSH-GO](https://github.com/wc772/DSH-Super-Agent-DSH-GO) | 0 | 2027-01-02 | 2027-01-02 | Super Agent 的 DSH Go 版：多会话任务调度、原生控制台与 Troub 模式。 |
| 251 | [wcx-dream/dsh-multi-agent-workflow](https://github.com/wcx-dream/dsh-multi-agent-workflow) | 0 | 2027-01-01 | 2027-01-02 | Multi-model workflow playbook for DeepSeek Harness (DSH): Claude for taste, Gemini for language, DeepSeek for orchestration, Codex for engineering, local Qwen for offline fallback, local rules for proofreading — each model does what it is best at, wired into one pipeline. Zero credentials, zero network calls. |
| 252 | [wengkaiyang0221/dsh-screen-eyes](https://github.com/wengkaiyang0221/dsh-screen-eyes) | 0 | 2027-01-02 | 2027-01-02 | A pair of desktop eyes for DeepSeek Harness on Windows: click to screenshot and ask, with DSH bridge and screen-snapshot plugins. |
| 253 | [wrinkle-ridge/dsh-optchat](https://github.com/wrinkle-ridge/dsh-optchat) | 0 | 2027-01-02 | 2027-01-02 | Zoomable long-term chat memory for the DeepSeek Harness (dsh) web UI, ported from pi-optchat |
| 254 | [wrinkle-ridge/dsh-projects](https://github.com/wrinkle-ridge/dsh-projects) | 0 | 2027-01-02 | 2027-01-02 | A DeepSeek Harness web plugin for coordinating work across Git repositories with a main chat and persistent task threads. |
| 255 | [xian-cmd/dafiyu-video](https://github.com/xian-cmd/dafiyu-video) | 0 | 2027-01-02 | 2027-01-02 | DeepSeek Harness（DSH）多平台视频生成插件：5 大平台、28 个视频模型，填 Key 即可用，成片自动保存到本地。 |
| 256 | [xiangyu0/dsh-vendor-metrics](https://github.com/xiangyu0/dsh-vendor-metrics) | 0 | 2027-01-02 | 2027-01-02 | DSH (DeepSeek Harness) vendor usage and performance metrics plugin with independent token ledger and sortable TTFT/tok/s ranking |
| 257 | [XianyunFu/branchfolio](https://github.com/XianyunFu/branchfolio) | 0 | 2027-01-02 | 2027-01-02 | 🗺️ Branchfolio — a living product map for DeepSeek Harness. Turn a real codebase into a readable product guide, workflow explorer, and Git graph, in the DSH sidebar. 产品地图 · 产品说明书 · 工作流 · Git 图谱 |
| 258 | [xiedingan315-svg/dsh-imagegen-community](https://github.com/xiedingan315-svg/dsh-imagegen-community) | 0 | 2027-01-02 | 2027-01-02 | DSH 生图插件社区版 · 对话生图、参考图编辑、Skill 与无限画布。基于 dickpy/dsh-imagegen 独立维护。 |
| 259 | [xLingHolic/dsh-unified-tools](https://github.com/xLingHolic/dsh-unified-tools) | 0 | 2027-01-02 | 2027-01-02 | Unified tool hub: install, inventory, reuse, and invoke every tool from one place — configurable root, cross-conversation reuse, accurate registry, per-tool isolation, and clean installs.     统一工具仓：所有工具的安装、清单、复用与调用都从一个地方管理 |
| 260 | [XQHAAHQX/dsh-balance-ring](https://github.com/XQHAAHQX/dsh-balance-ring) | 0 | 2027-01-02 | 2027-01-02 | Balance Ring for DeepSeek Harness: your DeepSeek API balance as a ring in the left sidebar. |
| 261 | [xu-kuankuan/dsh-boot-restart](https://github.com/xu-kuankuan/dsh-boot-restart) | 0 | 2027-01-02 | 2027-01-02 | Restart DSH Web from the browser via a graceful systemd restart and start DSH Desktop automatically at Windows sign-in. |
| 262 | [XueyuanPang-Google/dsh-everything-mcp](https://github.com/XueyuanPang-Google/dsh-everything-mcp) | 0 | 2026-12-27 | 2027-01-02 | Everything (voidtools) filename search for DeepSeek Harness — a Windows MCP bundle |
| 263 | [XWOLF2022/dsh-reasoning-glow](https://github.com/XWOLF2022/dsh-reasoning-glow) | 0 | 2027-01-02 | 2027-01-02 | A draggable reasoning-effort slider with animated gradient fill and sparkles for DeepSeek Harness. |
| 264 | [xxsaki/agent-notify](https://github.com/xxsaki/agent-notify) | 0 | 2027-01-01 | 2027-01-02 | Muse Dispatch: Agent Notify companion for DeepSeek Harness - wakes an idle, mapped session when a project has unclaimed instructions; the session claims them with wait_instruction, executes, reports back by email with notify, and stops. Also ships the local Agent Notify MCP server/CLI. |
| 265 | [XXX-mixlab/dsh-android-view](https://github.com/XXX-mixlab/dsh-android-view) | 0 | 2027-01-02 | 2027-01-02 | Preview and rebuild Android apps inside DeepSeek Harness on Windows, macOS, Linux, and WSL2. |
| 266 | [yadongank/dsh-bili-notes](https://github.com/yadongank/dsh-bili-notes) | 0 | 2027-01-02 | 2027-01-02 | B站网课笔记：DSH 插件 + 浏览器扩展，自动记录 B 站课程进度与字幕，由 AI 整理成带时间戳的学习笔记。 |
| 267 | [Yanjiehh/dsh-plugins](https://github.com/Yanjiehh/dsh-plugins) | 0 | 2027-01-01 | 2027-01-02 | Yanjiehh 的 DSH 插件与 skill 仓库：会话亲和请求头插件 + dshmarket 附加目录（含 dsh-free-search 指针） |
| 268 | [yanqingwang/a3-teams](https://github.com/yanqingwang/a3-teams) | 0 | 2027-01-02 | 2027-01-02 | A3 Teams — 多 AI Agent 协作工作台（三个臭皮匠，顶个诸葛亮）：本机 Agent 引入为 Bot 组队协作，支持共享文件夹/A2A/四拓扑/后台 worker，并提供 DSH 插件与 CLI |
| 269 | [yeziwen1017/dsh-scroll-response](https://github.com/yeziwen1017/dsh-scroll-response) | 0 | 2026-12-10 | 2027-01-02 | DSH 滚动响应插件：流式平滑跟尾、回答结束自动回到开头与液态玻璃界面增强 |
| 270 | [YHLX1207/api-key-vault](https://github.com/YHLX1207/api-key-vault) | 0 | 2026-12-31 | 2027-01-02 | DSH plugin: one vault for LLM, search, Git and cloud API keys — categorized catalog over the credential store, a Web GUI page and sidebar panel, and an api_keys agent tool with health checks, enable/disable and per-service strategies. |
| 271 | [Yin798798/dsh-priestess-prts](https://github.com/Yin798798/dsh-priestess-prts) | 0 | 2027-01-02 | 2027-01-02 | PRTS：给 DeepSeek Harness 的 Windows 语音电脑操作插件。说一句话，自动识别并交给 DSH 操作桌面；支持多家语音识别与原生桌面控制。 |
| 272 | [ynjmxn/dsh-neat](https://github.com/ynjmxn/dsh-neat) | 0 | 2027-01-02 | 2027-01-02 | A lightweight terminal UI (TUI) for DeepSeek Harness. |
| 273 | [yuny08/dsh-plugin-source-guard](https://github.com/yuny08/dsh-plugin-source-guard) | 0 | 2027-01-02 | 2027-01-02 | Source Guard is a human-in-the-loop safety plugin for DeepSeek Harness. It gates writes, shell, network and plugin changes on managed roots with one-time human approvals, trust checks, self-protection, pausable or permanent roots, a sidebar decision panel with pause reminders, and a hash-chained audit log. Defense in depth, not OS isolation. |
| 274 | [Yutai233/dsh-relay-monitor](https://github.com/Yutai233/dsh-relay-monitor) | 0 | 2027-01-02 | 2027-01-02 | 在模型选择器中展示中转站的响应耗时、请求成功率及可用性，支持统计分组切换与逐小时趋势展示，数据来自基于 New API 和 Sub2API 的中转站公开接口。 |
| 275 | [zechen666-creater/dsh-deepmemo](https://github.com/zechen666-creater/dsh-deepmemo) | 0 | 2027-01-02 | 2027-01-02 | DeepMemo · 面向 DeepSeek Harness 的主动记忆插件，支持跨工作区共享、自动学习与本地语义检索。 |
| 276 | [Zenythos/workbuddy-godmode-dsh](https://github.com/Zenythos/workbuddy-godmode-dsh) | 0 | 2027-01-02 | 2027-01-02 | WorkBuddy God Mode v4.2 (Prompt Patcher) port for DSH (DeepSeek Harness): $DSH_HOME/AGENTS.md + godmode skill + optional godmode-dsh plugin (systemPrompt section) + lossless install/uninstall scripts. |
| 277 | [zft1145/dsh-go-token-statistics](https://github.com/zft1145/dsh-go-token-statistics) | 0 | 2027-01-02 | 2027-01-02 | dsh-go 手机 App 原生插件：Token 用量统计、用时与 DeepSeek 官方 API 价估算 |
| 278 | [zhaozuliang/dsh-plan-first](https://github.com/zhaozuliang/dsh-plan-first) | 0 | 2027-01-02 | 2027-01-02 | A DeepSeek Harness plugin that asks you to choose between a few short approaches before starting a nontrivial task. |
| 279 | [zhaozuliang/dsh-tool-progress](https://github.com/zhaozuliang/dsh-tool-progress) | 0 | 2027-01-02 | 2027-01-02 | Shows a live progress bar and estimated remaining time above the DSH message box for downloads, scans, and other tool operations. |
| 280 | [zhoufuyan/agent-bro](https://github.com/zhoufuyan/agent-bro) | 0 | 2026-12-09 | 2027-01-02 | 智能体兄弟 (Agent Bros): a DeepSeek Harness plugin that switches a session's decision loop to an external CLI agent (Claude Code, Pi, Antigravity) while keeping the dsh session trajectory, composer and model selection. |
| 281 | [ZKLKSDD/dsh-session-delete](https://github.com/ZKLKSDD/dsh-session-delete) | 0 | 2027-01-02 | 2027-01-02 | Permanently delete conversations from DeepSeek Harness (DSH). |
| 282 | [zmengle/dsh-plugin-delete-guard](https://github.com/zmengle/dsh-plugin-delete-guard) | 0 | 2027-01-02 | 2027-01-02 | DSH 删除守卫：硬拦截工作区外删除，带审计日志与侧栏管理界面。 |
| 283 | [zmengle/dsh-plugin-idea-review](https://github.com/zmengle/dsh-plugin-idea-review) | 0 | 2027-01-02 | 2027-01-02 | DSH 想法审查台：七层送审、五条硬否决、象限、六维评分与实施计划。 |
| 284 | [zmengle/dsh-plugin-publish-manager](https://github.com/zmengle/dsh-plugin-publish-manager) | 0 | 2027-01-02 | 2027-01-02 | DSH 插件发布工作台：本地插件扫描、体检、整改建议、发布步骤、渠道数据与反馈收件箱。 |
| 285 | [znerff/dsh-change-tree](https://github.com/znerff/dsh-change-tree) | 0 | 2027-01-02 | 2027-01-02 | Git change tree for DeepSeek Harness: see changes not pushed to GitHub and files missing from your deployment checkpoint, plus the project's branch and folder. |
| 286 | [zwyhmcn/dsh-driver-manager](https://github.com/zwyhmcn/dsh-driver-manager) | 0 | 2027-01-02 | 2027-01-02 | Windows driver manager, based on DeepSeek Harness. |
| 287 | [zyc789456zyc-afk/dsh-lingguang](https://github.com/zyc789456zyc-afk/dsh-lingguang) | 0 | 2027-01-02 | 2027-01-02 | 灵光创作台（DSH 版）：DeepSeek Harness 网文雪花创作台插件，与 Antigravity 版同源实时同步 |
| 288 | [zzhzj6/dsh-turn-overview](https://github.com/zzhzj6/dsh-turn-overview) | 0 | 2027-01-02 | 2027-01-02 | DSH plugin: move conversation turn marks to the right side, show all turn questions in a hover list, click to jump, and animate the list retracting on mouse leave. |
| 289 | [zzm1234560621-prog/swarm-orchestrator](https://github.com/zzm1234560621-prog/swarm-orchestrator) | 0 | 2027-01-02 | 2027-01-02 | Multi-platform Lead Orchestrator &amp; live Control Tower for unlimited-depth AI agent swarms (DSH, Antigravity, Claude Code, Codex) - atomic DAGs, hybrid git-worktree isolation, visual Default-FAIL Auditor chats, Cross-Conversation Bus &amp; exact token telemetry |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- azkbzxf/dsh-RetainPDF
- Bigdusk/dsh-obs-studio-rust
- ccr-wer/diverge-tree
- chaoqini/dsh-model-guard
- Darvinini-Xray/dsh-agent-alerts
- Darvinini-Xray/dsh-attachment-check
- Darvinini-Xray/dsh-burnmap
- Darvinini-Xray/dsh-keep-or-redo
- Darvinini-Xray/dsh-try-first
- Darvinini-Xray/dsh-whale-trace
- flyer103/dsh-effort-lab
- Haozisa/dsh-body
- jack-001-a/deepseek-harness-session-delete
- jack-001-a/deepseek-harness-translation-pane
- liang-liang2008/dsh
- luo751/dsh-think-slim
- mozhi5795/dsh-kill-restart
- nanhua3839/dsh-hykb-scroll
- NomanLord/dsh-learning-todo
- person-clouds/dsh-workbench-panel
- PolitaryMonicy/dsh-agent-clean
- qq1902828802/feiyu-unified
- ruozhi5067/dsh-cost-tracker
- shashanihumanth/nived-factory
- wang6077/dsh-ide-vscode
- wangchengxin666/dsh-dock
- WangJingJun-dev/dsh-skill-manager
- YX-bobi/deepseek-harness-desktop
- ZF3373/dsh-mathmodel
- zhimo777/local-collaborator
