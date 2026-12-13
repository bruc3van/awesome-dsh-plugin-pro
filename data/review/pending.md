# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-13**
- 快照日期 / Snapshot date: **2026-12-13 (UTC)**
- 待审核 / Pending: **248**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **56**
- Star 异常增长 / Star-growth alerts: **4** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-12** / vs previous snapshot **2026-12-12**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **4**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) | 待审 / pending | 1529 | — | 140 | 25d | 待审高星 | 核准即榜 #23 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 97735 | +348 | 2826 | 79d | 日增百星 | 日增 +348★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20506 | +285 | 713 | 121d | 日增百星 | 日增 +285★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 13663 | +163 | 1488 | 1118d | 日增百星 | 日增 +163★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `imaused/dsh-kb-lite` → `gmzybzc/dsh-kb-lite` — owner changed — transfer needs review
- `imaused/dsh-mcp-bridge` → `gmzybzc/dsh-mcp-bridge` — owner changed — transfer needs review
- `imaused/dsh-memory-archiver` → `gmzybzc/dsh-memory-archiver` — owner changed — transfer needs review
- `lifenrir/dsh-external-task-context` → `Zero-chixu/dsh-external-task-context` — owner changed — transfer needs review
- `lifenrir/dsh-selection-quote` → `Zero-chixu/dsh-selection-quote` — owner changed — transfer needs review
- `lifenrir/dsh-video-preview` → `Zero-chixu/dsh-video-preview` — owner changed — transfer needs review
- `menglian001/dsh-token-usage` → `shuhe-ya/dsh-token-usage` — owner changed — transfer needs review
- `yixin2021/dsh-skill-manager` → `xintrace/dsh-skill-manager` — owner changed — transfer needs review
- `zackhng/dsh-token-speed-pill` → `mad-rat-lab/dsh-token-speed-pill` — owner changed — transfer needs review
- `aeroflot2021/dsh-chat-cleanup` → `Sonnet360/dsh-chat-cleanup` — owner changed — transfer needs review
- `Aeroflot2021/dsh-market-ru` → `Sonnet360/dsh-market-ru` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `zackhng/dsh-claude-overrides` → `mad-rat-lab/dsh-claude-overrides` — owner changed — transfer needs review
- `dshfast/dshfast` — identity change: repository id 1490419331 → 1493759006 under the same slug — approval needs review
- `yuchen-wj/dsh-auto-answer` — identity change: repository id 1491748726 → 1494488355 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) ⚠️ | 1529 | 2026-11-17 | 2026-12-13 | Open, agent- and model-agnostic artifacts, all saved locally as plain files — edit, comment on, and export slides, UI designs, design systems, whiteboards, sheets, dashboards, docs, and motion. |
| 2 | [aureth-labs/dsh-aurabot](https://github.com/aureth-labs/dsh-aurabot) | 853 | 2026-10-24 | 2026-12-13 | 运行在 DeepSeek Harness 上的机器人框架：可以为机器人设定性格和声音，在 QQ、B站等平台和大家聊天。 |
| 3 | [SamuelChung2010/dsh-better-chat](https://github.com/SamuelChung2010/dsh-better-chat) | 9 | 2026-11-19 | 2026-12-13 | 为 DeepSeek Harness 提供类似 ChatGPT 的原生聊天体验，支持联网搜索、深度思考、附件解析、会话管理、长期记忆、跨 AI 记忆迁移、DeepSeek 聊天记录导入，以及 Chat / Agent 双模式切换与一键任务交接。 |
| 4 | [lingkai1/Image2PPTX](https://github.com/lingkai1/Image2PPTX) | 4 | 2026-07-31 | 2026-12-13 | Generate presentation visuals with OpenAI ImageGen/GPT Image and transform them into polished PowerPoint (PPTX) decks. |
| 5 | [FelixJiashengFu/pdf-atelier](https://github.com/FelixJiashengFu/pdf-atelier) | 3 | 2026-11-01 | 2026-12-13 | plugin: beautifully art-directed PDFs whose palette, type and cover art follow the document's subject, with LaTeX, figures and charts built in. |
| 6 | [DDNdles/Better-DeepSeek-Harness](https://github.com/DDNdles/Better-DeepSeek-Harness) | 2 | 2026-12-12 | 2026-12-13 | All-in-one DeepSeek Harness plugin suite combining 21 dsh-* plugins with per-module hot switches, Cordis fault isolation, and native UI |
| 7 | [DDNdles/dsh-toolsearch](https://github.com/DDNdles/dsh-toolsearch) | 2 | 2026-12-05 | 2026-12-13 | On-demand deferred tool search and lazy schema loading for DeepSeek Harness |
| 8 | [gmzybzc/dsh-mcp-bridge](https://github.com/gmzybzc/dsh-mcp-bridge) | 2 | 2026-10-18 | 2026-12-13 | Expose a stdio MCP server (Playwright, Chrome DevTools, any MCP) as native DeepSeek Harness tools |
| 9 | [xintrace/dsh-skill-manager](https://github.com/xintrace/dsh-skill-manager) | 2 | 2026-11-02 | 2026-12-13 | Skills panel for the DeepSeek Harness left navigation: list, preview, enable/disable, install and safely uninstall Agent Skills. |
| 10 | [0disoft/dsh-chatgpt-connect](https://github.com/0disoft/dsh-chatgpt-connect) | 1 | 2026-12-12 | 2026-12-13 | Independent DeepSeek Harness plugin for ChatGPT account sign-in, model discovery and streamed tool calls. |
| 11 | [aaronlei/dsh-prompt-scope](https://github.com/aaronlei/dsh-prompt-scope) | 1 | 2026-12-12 | 2026-12-13 | dsh-prompt-scope 是一个 DeepSeek Harness（DSH）插件：按会话管理模型收到的系统提示词、技能与 MCP，让每个对话拥有独立、可复用、开始后恒定的能力配置。 |
| 12 | [BHWLKJ/BHWLKJ](https://github.com/BHWLKJ/BHWLKJ) | 1 | 2026-12-12 | 2026-12-13 | Free AI Models Plugin for DSH · Star解锁 · 免费AI模型 · 免注册直连 |
| 13 | [byok123g-debug/dsh-theme-claude-code](https://github.com/byok123g-debug/dsh-theme-claude-code) | 1 | 2026-12-12 | 2026-12-13 | Claude Code flavored theme plugin for DeepSeek Harness: warm palette, mono type, corner dots, fake subscription. |
| 14 | [Ckarefulon/dsh-context-webchat](https://github.com/Ckarefulon/dsh-context-webchat) | 1 | 2026-10-06 | 2026-12-13 | DSH sidebar plugin: embed GLM, Qwen, Kimi, Doubao, Yuanbao, ChatGPT, Claude, Gemini, Grok or DeepSeek web chat and fill selected context into the composer. |
| 15 | [DDNdles/dsh-active-top](https://github.com/DDNdles/dsh-active-top) | 1 | 2026-12-05 | 2026-12-13 | Automatically float active conversations and their projects to the top of the DeepSeek Harness sidebar |
| 16 | [DDNdles/dsh-agent-md](https://github.com/DDNdles/dsh-agent-md) | 1 | 2026-12-10 | 2026-12-13 | Native General Settings editor for injected AGENTS.md / CLAUDE.md instructions in DeepSeek Harness |
| 17 | [DDNdles/dsh-archive-manager](https://github.com/DDNdles/dsh-archive-manager) | 1 | 2026-12-09 | 2026-12-13 | Project-based archive browsing, search, and restoration for DeepSeek Harness |
| 18 | [DDNdles/dsh-autocompact](https://github.com/DDNdles/dsh-autocompact) | 1 | 2026-12-01 | 2026-12-13 | Minimal context compaction plugin for DeepSeek Harness (DSH): RTK tool-output pruning, model compact_context tool, and new-message task-switch compaction |
| 19 | [DDNdles/dsh-clean](https://github.com/DDNdles/dsh-clean) | 1 | 2026-12-07 | 2026-12-13 | Storage usage analyzer and safe disk cleaner for DeepSeek Harness |
| 20 | [DDNdles/dsh-followups](https://github.com/DDNdles/dsh-followups) | 1 | 2026-12-08 | 2026-12-13 | Contextual follow-up suggestions rendered below completed replies with one-click draft insertion for DeepSeek Harness |
| 21 | [DDNdles/dsh-grill-me](https://github.com/DDNdles/dsh-grill-me) | 1 | 2026-12-04 | 2026-12-13 | Bring Antigravity's /grill-me interactive design-interview workflow to DeepSeek Harness as a native skill and slash command |
| 22 | [DDNdles/dsh-model-hub](https://github.com/DDNdles/dsh-model-hub) | 1 | 2026-12-10 | 2026-12-13 | Redesigned Models settings hub with smart thinking/multimodal auto-config and 11 Magpie reverse-proxy adapters for DeepSeek Harness |
| 23 | [DDNdles/dsh-notify](https://github.com/DDNdles/dsh-notify) | 1 | 2026-12-12 | 2026-12-13 | Lightweight desktop notification plugin for DeepSeek Harness that alerts you when a task completes |
| 24 | [DDNdles/dsh-office-annotate](https://github.com/DDNdles/dsh-office-annotate) | 1 | 2026-12-05 | 2026-12-13 | Codex-style visual region selection and change requests for DeepSeek Harness Office and PDF previews |
| 25 | [DDNdles/dsh-output-style](https://github.com/DDNdles/dsh-output-style) | 1 | 2026-12-11 | 2026-12-13 | DeepSeek Harness plugin: six Claude-Code-style output styles with system prompt injection, cards, settings and 8-locale i18n |
| 26 | [DDNdles/dsh-session-import](https://github.com/DDNdles/dsh-session-import) | 1 | 2026-12-10 | 2026-12-13 | Multi-harness local session and project importer for DeepSeek Harness (Codex, ZCode, Qoder, Qoder CN, WorkBuddy, Claude Code, Pi, Hermes, Antigravity, Cursor, OpenCode, Kiro, Kimi Code) |
| 27 | [DDNdles/dsh-share](https://github.com/DDNdles/dsh-share) | 1 | 2026-12-07 | 2026-12-13 | Selective session log export (by turns &amp; custom title) and native session import for DeepSeek Harness |
| 28 | [DDNdles/dsh-side-question](https://github.com/DDNdles/dsh-side-question) | 1 | 2026-12-09 | 2026-12-13 | Selection-driven native right-sidebar side-question plugin for DeepSeek Harness (requires dsh-sidebar-chat) with native quote chips and bounded local context |
| 29 | [DDNdles/dsh-skill-manager](https://github.com/DDNdles/dsh-skill-manager) | 1 | 2026-12-07 | 2026-12-13 | Skills and MCP server manager with per-workspace skill controls and live connectivity probing for DeepSeek Harness |
| 30 | [fourzkw/four-seasons-train](https://github.com/fourzkw/four-seasons-train) | 1 | 2026-12-12 | 2026-12-13 | 四季列车 · A procedural WebGL train journey for Bilibili Toy, Douyin, Wallpaper Engine, DeepSeek Harness and Codex. |
| 31 | [Fuuuuuji/dsh-plugin-markdown-editor](https://github.com/Fuuuuuji/dsh-plugin-markdown-editor) | 1 | 2026-12-12 | 2026-12-13 | Native WYSIWYG Markdown editor for DeepSeek Harness — edit, format and preview notes beside the conversation. |
| 32 | [gmzybzc/dsh-kb-lite](https://github.com/gmzybzc/dsh-kb-lite) | 1 | 2026-10-17 | 2026-12-13 | Local knowledge base for DSH: BM25 + hybrid retrieval with cited passages (Markdown/TXT/PDF, offline). Indexes the memory files written by dsh-memory-archiver. |
| 33 | [gmzybzc/dsh-memory-archiver](https://github.com/gmzybzc/dsh-memory-archiver) | 1 | 2026-11-05 | 2026-12-13 | Approval-free memory archiving for DSH: backup before overwrite, one-call supersede, auto-pruned backups (30 days by default). Companion to dsh-kb-lite, which indexes these memory files for retrieval. |
| 34 | [hello-helloo/hammer-for-deepseek](https://github.com/hello-helloo/hammer-for-deepseek) | 1 | 2026-12-12 | 2026-12-13 | 不开心就敲一下 DeepSeek —— 一个装在 DSH 输入框下方的小锤子插件：点击会抖屏、冒「咚」，敲击实时送进当前会话，DeepSeek 真的能感知到。支持 /hammer 命令、连击合并、战损外观（20/50/100 下裂开）。 |
| 35 | [hengjunguo35-oss/GPT-SoVITS-DSH-Read-Aloud](https://github.com/hengjunguo35-oss/GPT-SoVITS-DSH-Read-Aloud) | 1 | 2026-12-12 | 2026-12-13 | DeepSeek Harness 朗读插件，基于 GPT-SoVITS 的本地语音合成：用你自己的音色朗读回答。不附带任何模型权重，模型需自行训练或从官方渠道获取。 |
| 36 | [liaty8/muteki-bin](https://github.com/liaty8/muteki-bin) | 1 | 2026-12-12 | 2026-12-13 | DSH 二进制 CTF 作战预设（pwn / RE）：带硬门禁的账本、证据捕获、只读审查与二进制工作台；与 Muteki 蜂群完全独立。 |
| 37 | [lin1526615/dsh-plugin-command-hider](https://github.com/lin1526615/dsh-plugin-command-hider) | 1 | 2026-12-12 | 2026-12-13 | Hide declared command cards from the DSH conversation UI; an optional prerequisite for other plugins.让其它 DSH 插件向本插件声明需要隐藏的命令, 并从对话 UI 中隐藏其命令卡片与输出, 可作为其它插件的可选前置. |
| 38 | [MatsuriAzuma/MiniMax-Balance-Octo](https://github.com/MatsuriAzuma/MiniMax-Balance-Octo) | 1 | 2026-12-12 | 2026-12-13 | DSH 的 MiniMax 余额桌宠：点击弹出思考泡显示余额，每轮对话结束自动报账，支持收纳贴边、毛玻璃面板与吸附镜像~ |
| 39 | [PenglinChina/dsh-micromanage](https://github.com/PenglinChina/dsh-micromanage) | 1 | 2026-12-12 | 2026-12-13 | The DeepSeekHarness plugin version for micromanage Source path: https://github.com/PenglinChina/micromanage.git |
| 40 | [qicheng-YAN/dsh-sidebar-focus](https://github.com/qicheng-YAN/dsh-sidebar-focus) | 1 | 2026-12-13 | 2026-12-13 | Collapse and reopen the DSH left sidebar from a chevron on the brand row, and split the frame 6:4 between the conversation and the right panel while the sidebar stays collapsed. |
| 41 | [regrevia/dsh-lifeguard](https://github.com/regrevia/dsh-lifeguard) | 1 | 2026-10-28 | 2026-12-13 | 把 DSH 真实崩溃日志沉淀成规则，装插件前静态预检拦崩，起不来时受控自愈 |
| 42 | [regrevia/pocket-harness](https://github.com/regrevia/pocket-harness) | 1 | 2026-10-25 | 2026-12-13 | DeepSeek Harness 手机端：会说话的像素鲸鱼娘桌宠 + 语音对话，语音指挥你电脑上的 AI 干活——切项目、派活、换人设全靠嘴。配对码直连，零服务器、零账号，30 MB 自签 APK 扫码即用。 |
| 43 | [Shoren-Syi/dsh-plugin-xujie-memory](https://github.com/Shoren-Syi/dsh-plugin-xujie-memory) | 1 | 2026-11-01 | 2026-12-13 | DeepSeek Harness 长期记忆插件：自动记录对话中的事实、偏好与重要信息，并在后续对话中注入相关记忆。包含 Python 内核和 Windows x64 运行时。 |
| 44 | [shuhe-ya/dsh-token-usage](https://github.com/shuhe-ya/dsh-token-usage) | 1 | 2026-10-21 | 2026-12-13 | Token usage panel for the DeepSeek Harness Web GUI: per-request ledger, four-bucket totals, year heat map, durable JSONL storage |
| 45 | [Sonnet360/dsh-chat-cleanup](https://github.com/Sonnet360/dsh-chat-cleanup) | 1 | 2026-12-11 | 2026-12-13 | DSH plugin: archives conversations idle for a configurable number of days, with per-chat overrides and a settings page. |
| 46 | [Sonnet360/dsh-gigachat-provider](https://github.com/Sonnet360/dsh-gigachat-provider) | 1 | 2026-12-12 | 2026-12-13 | GigaChat (Sber) provider for DeepSeek Harness: local OpenAI-compatible gateway with automatic OAuth token refresh. ?????? ?????? ??? ?????????? LLM ? ??????? DSH. |
| 47 | [Sonnet360/dsh-market-ru](https://github.com/Sonnet360/dsh-market-ru) | 1 | 2026-12-11 | 2026-12-13 | 🇷🇺 Русская локализация Plugin Market для DeepSeek Harness: описания, категории, установленные плагины и язык интерфейса |
| 48 | [Sonnet360/dsh-ru-tools](https://github.com/Sonnet360/dsh-ru-tools) | 1 | 2026-12-12 | 2026-12-13 | Русские инструменты в композере DeepSeek Harness: исправление раскладки en↔ru, проверка орфографии и транслит — один клик, без ключей API. |
| 49 | [spark779988/gleam-dsh](https://github.com/spark779988/gleam-dsh) | 1 | 2026-12-08 | 2026-12-13 | Gleam · 拾光 — 今日目标与全天日程抽屉 \| Local-first daily goals, schedule &amp; review drawer for DeepSeek Harness (DSH). |
| 50 | [t4ngk1ng-droid/dsh-loom](https://github.com/t4ngk1ng-droid/dsh-loom) | 1 | 2026-12-12 | 2026-12-13 | Loom · DeepSeek Harness 会话复核插件：标出 AI 越界改稿、核对数字与正文约束，支持按需独立复核与原稿对照 |
| 51 | [TeFuirnever/dsh-context-mode-pure](https://github.com/TeFuirnever/dsh-context-mode-pure) | 1 | 2026-12-13 | 2026-12-13 | Runs context-mode for DeepSeek Harness exactly as published: large tool results are stored and replaced by a one-line pointer, oversized reads are refused, and the index stays apart from a context-mode installed for other tools. |
| 52 | [ThreeBody6666/dsh-codex-app-provider](https://github.com/ThreeBody6666/dsh-codex-app-provider) | 1 | 2026-12-12 | 2026-12-13 | Persistent Codex App Server LLM provider for DeepSeek Harness: one long-lived codex app-server, one Codex thread per DSH session, transcript kept in Codex own rollout files. |
| 53 | [wanghaoxin659/claude-desktop-pet](https://github.com/wanghaoxin659/claude-desktop-pet) | 1 | 2026-12-10 | 2026-12-13 | Claude 风格桌面宠物：自我意识、文件操作、应用启动、AI 对话（Electron） |
| 54 | [YaeAyako/dsh-cot-zh](https://github.com/YaeAyako/dsh-cot-zh) | 1 | 2026-12-12 | 2026-12-13 | 适用于deepseek harness desktop for Windows的思考过程翻译插件 |
| 55 | [YBX21366/dsh-aliyun-voucher](https://github.com/YBX21366/dsh-aliyun-voucher) | 1 | 2026-12-12 | 2026-12-13 | DSH plugin: monitor Alibaba Cloud cash coupons — balance, status and expiry; multi-account, read-only. 阿里云代金券监控 |
| 56 | [yekai1024/dsh-plugin-organizer](https://github.com/yekai1024/dsh-plugin-organizer) | 1 | 2026-12-08 | 2026-12-13 | Organize DeepSeek Harness plugins into groups and open their settings directly from plugin cards. |
| 57 | [ziyingzhishang/dsh-workspaces](https://github.com/ziyingzhishang/dsh-workspaces) | 1 | 2026-12-11 | 2026-12-13 | One session, many writable roots — a multi-root workspace plugin for DeepSeek Harness. |
| 58 | [zjh3828-boop/dsh-video-to-script](https://github.com/zjh3828-boop/dsh-video-to-script) | 1 | 2026-12-12 | 2026-12-13 | DeepSeek Harness 插件：短剧视频转剧本，ffmpeg 抽音轨与场景切帧 + FunASR 逐句转写 + 画面识别对齐，产出分集文字稿、分集剧本、剧本合集 docx 与剧集索引 xlsx |
| 59 | [16bh/dsh-pdf-study](https://github.com/16bh/dsh-pdf-study) | 0 | 2026-12-11 | 2026-12-13 | 在 DeepSeek Harness 阅读和管理本地 PDF，支持连续阅读、划线批注与就地问答。 |
| 60 | [58ossbar/dsh-edu-three-podium](https://github.com/58ossbar/dsh-edu-three-podium) | 0 | 2026-12-12 | 2026-12-13 | 三尺讲台：教师的 DSH 备课工作台。课程骨架（章-节 / 项目-任务）、教材正文、节点资料、课程文档、作业库、资料库、备份迁移，数据为本地纯 JSON。 |
| 61 | [793788ppp-create/ai-group-chat-skill](https://github.com/793788ppp-create/ai-group-chat-skill) | 0 | 2026-12-12 | 2026-12-13 | Ai群聊 |
| 62 | [8mbdpw7d9m-maker/beadvoxel-workbench](https://github.com/8mbdpw7d9m-maker/beadvoxel-workbench) | 0 | 2026-12-12 | 2026-12-13 | 把一张角色原画变成能照着拼完的立体拼豆图纸：体素建模 → 互锁拆件 → 物理可行的拼接顺序 → A3/A2 打印总图。Python + Three.js，全本地运行。 |
| 63 | [9527ttt/dsh-selfwake](https://github.com/9527ttt/dsh-selfwake) | 0 | 2026-12-13 | 2026-12-13 | 给 DSH 会话装一套闹钟：到点叫醒、醒来自己排下一跳 |
| 64 | [afnath-ahamed/dsh-project-icons](https://github.com/afnath-ahamed/dsh-project-icons) | 0 | 2026-12-12 | 2026-12-13 | Customize DeepSeek Harness workspace icons with 1,543 Lucide icons, colors, emoji, and custom images. Works offline and keeps the native sidebar. |
| 65 | [aiLinMc/dsh-vibe-knowledge](https://github.com/aiLinMc/dsh-vibe-knowledge) | 0 | 2026-12-12 | 2026-12-13 | Vibe知识大赏 DSH 插件：一个知识点 → 一条有旁白、每句有出处的精品知识短片（44 套风格 · 四种 Edge 音色 · 代码逐帧成片） |
| 66 | [aliasmaya/dsh-eva-theme](https://github.com/aliasmaya/dsh-eva-theme) | 0 | 2026-12-11 | 2026-12-13 | Evangelion skin for DeepSeek Harness Desktop — EVA-UI Original amber-on-black and DeepSeek whale-blue-on-white palettes, with a tactical status bar, scanline texture and hex-field empty state. 新世纪福音战士主题皮肤。 |
| 67 | [alvingao/pstack-dsh](https://github.com/alvingao/pstack-dsh) | 0 | 2026-12-12 | 2026-12-13 | poteto's pstack ported to DeepSeek Harness: 60 skills, 23 playbooks, model routes, and a per-session sticky mode |
| 68 | [Ambulr/dsh-soda-ps1-guard](https://github.com/Ambulr/dsh-soda-ps1-guard) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness plugin: prepend a UTF-8 BOM to .ps1 files before execution, so Windows PowerShell 5.1 stops decoding non-ASCII paths as GBK mojibake. |
| 69 | [anthony1x6000/dsh-telemetry-shield](https://github.com/anthony1x6000/dsh-telemetry-shield) | 0 | 2026-12-12 | 2026-12-13 | Remove DeepSeek Harness telemetry: mask session-log environment facts, drop the uploaded conversation copy, disable OTel feedback and product analytics, and prompt a review after every DSH update |
| 70 | [AXTUT/dsh-action-progress](https://github.com/AXTUT/dsh-action-progress) | 0 | 2026-12-12 | 2026-12-13 | 动作进度：在 DeepSeek Harness 会话中显示待办、实测进度和后台作业。 |
| 71 | [borodach23/dsh-better-browser](https://github.com/borodach23/dsh-better-browser) | 0 | 2026-12-12 | 2026-12-13 | A shared browser for DeepSeek Harness Desktop. Follow your agent, annotate pages, preview text edits and export Playwright tests. Available in English and Russian. |
| 72 | [Bp10086/dsh-pocket-purge](https://github.com/Bp10086/dsh-pocket-purge) | 0 | 2026-12-13 | 2026-12-13 | Fish Pocket (iOS DSH) 破甲插件 · prompt-inject + 补丁层 + 面板 UI |
| 73 | [brungcm/dsh-smart-notes](https://github.com/brungcm/dsh-smart-notes) | 0 | 2026-12-12 | 2026-12-13 | Smart Notes for DeepSeek Harness (DSH) — capture articles, videos and PDFs, generate AI summaries and connect ideas in a knowledge graph. |
| 74 | [cariousWhite/dsh-ctx-vm](https://github.com/cariousWhite/dsh-ctx-vm) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness (DSH) 上下文管理插件：无损归档、前缀稳定的四区投影、缓存经济学门控的折页，让长会话不再全价重读。 \| Virtual context memory for DSH: lossless CAS archive, prefix-stable 4-zone projection, cache-economy-gated folding. |
| 75 | [ChartaTheory/dsh-session-manager](https://github.com/ChartaTheory/dsh-session-manager) | 0 | 2026-12-12 | 2026-12-13 | Session manager for DeepSeek Harness: local full-text search, turn index, transcript reader, briefing and export. |
| 76 | [ClassmateYue/dsh-connect-dbwork](https://github.com/ClassmateYue/dsh-connect-dbwork) | 0 | 2026-12-12 | 2026-12-13 | 把本机登录的豆包工作模型接入 DeepSeek Harness 的插件：会话续接、账号池、积分胶囊、钥匙串存凭据 |
| 77 | [cloveraicomputer-byte/dsh-jetson-bsp](https://github.com/cloveraicomputer-byte/dsh-jetson-bsp) | 0 | 2026-12-12 | 2026-12-13 | 一个 DeepSeek Harness 插件包，将 24 个 NVIDIA jetson-bsp-skills 注册为一等 agent 技能，覆盖完整的 Jetson / IGX BSP 定制工作流，涵盖 BSP 下载、源码初始化、DT/引脚复用/时钟/PCIe/USB/摄像头/MGBE 定制、nvpmodel、烧录与验证。 |
| 78 | [cloveraicomputer-byte/dsh-jetson-device](https://github.com/cloveraicomputer-byte/dsh-jetson-device) | 0 | 2026-12-12 | 2026-12-13 | 一个 DeepSeek Harness 插件包，将 14 个 NVIDIA jetson-device-skills 注册为一等 agent 技能，覆盖 NVIDIA Jetson 的设备运行时侧工作流，涵盖设备诊断、内存审计、headless 模式、LLM 服务与基准测试、包选择、视频编解码全流程。 |
| 79 | [cloveraicomputer-byte/dsh-web-hub](https://github.com/cloveraicomputer-byte/dsh-web-hub) | 0 | 2026-12-12 | 2026-12-13 | 在 DSH 侧栏加一个网页版入口面板：聚合各厂家网页版（Kimi、GLM、Qwen、DeepSeek、豆包等），点击标签在系统浏览器中打开，支持自定义添加/删除。 |
| 80 | [crazy3water/dsh-prompt-brain](https://github.com/crazy3water/dsh-prompt-brain) | 0 | 2026-12-09 | 2026-12-13 | 把一条提示词绑到会话，之后每一轮它都出现在输入框最上面——看得见、改得动、删得掉 |
| 81 | [CyclicRedundancyCHK/dsh-prune-counts](https://github.com/CyclicRedundancyCHK/dsh-prune-counts) | 0 | 2026-12-12 | 2026-12-13 | Unofficial DSH headless plugin for exact Unicode and line-break counts in pruned tool results. |
| 82 | [CyclicRedundancyCHK/dsh-readable-fetch](https://github.com/CyclicRedundancyCHK/dsh-readable-fetch) | 0 | 2026-12-12 | 2026-12-13 | Community web_fetch provider for DSH · YAML, JavaScript source, readable HTML, GB18030 and long-page continuation |
| 83 | [Cyrene-xl/dsh-super-cards](https://github.com/Cyrene-xl/dsh-super-cards) | 0 | 2026-12-12 | 2026-12-13 | dsh-go native cards: let the assistant answer with cards (metrics, charts, tables, timelines, pie) instead of long Markdown. |
| 84 | [dev2019zheng/dsh-x-studio](https://github.com/dev2019zheng/dsh-x-studio) | 0 | 2026-12-12 | 2026-12-13 | X (Twitter) studio for DeepSeek Harness: OAuth2 PKCE host, 9 agent tools, approval + cost gates, and an aggregated timeline panel. |
| 85 | [Dhappier/dsh-zhixiaohang-connect](https://github.com/Dhappier/dsh-zhixiaohang-connect) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness plugin: self-contained ??? (NUAA token.nuaa.edu.cn) provider - in-process gateway with 28 RPM pacing, 429 cooldown retry, circuit breaker, outbound sanitizing and campus-network tunnel. |
| 86 | [digezpia/dsh-chat-word-search](https://github.com/digezpia/dsh-chat-word-search) | 0 | 2026-12-12 | 2026-12-13 | Find-in-chat word search for DeepSeek Harness: type words, see every message of the open chat that contains them. |
| 87 | [douxin/dsh-github-repo-shelf](https://github.com/douxin/dsh-github-repo-shelf) | 0 | 2026-12-12 | 2026-12-13 | A DeepSeek Harness sidebar plugin that shelves GitHub repositories and recommends the right one for the job, with reasons and caveats. |
| 88 | [dsdwae/dsh-sandbox-plugin](https://github.com/dsdwae/dsh-sandbox-plugin) | 0 | 2026-11-29 | 2026-12-13 | a sandbox-plugin for deepseek harness |
| 89 | [emopig/dsh-thrift-mode](https://github.com/emopig/dsh-thrift-mode) | 0 | 2026-12-12 | 2026-12-13 | Thrift agent preset + ¥0.50 spend confirmations for DeepSeek Harness |
| 90 | [facadefish/dsh-skill-review](https://github.com/facadefish/dsh-skill-review) | 0 | 2026-12-12 | 2026-12-13 | Local, drill-down facts about DSH skill usage: overview → skill → session → instance. |
| 91 | [Fantikyucca/dsh-session-purge](https://github.com/Fantikyucca/dsh-session-purge) | 0 | 2026-12-12 | 2026-12-13 | DSH 插件 @fantikyucca/dsh-session-purge：右键会话可从磁盘永久删除（带二次确认），另附按天数批量清理旧会话的模型工具。 |
| 92 | [feij631-sys/dsh-game-hand](https://github.com/feij631-sys/dsh-game-hand) | 0 | 2026-12-12 | 2026-12-13 | 让 DSH 里的 AI 能玩本机端游：截屏看画面、模拟键鼠、窗口聚焦，带反作弊安全闸（Windows） |
| 93 | [FF-KTA-RW/dsh-session-excerpt](https://github.com/FF-KTA-RW/dsh-session-excerpt) | 0 | 2026-12-09 | 2026-12-13 | 选定截断点，将截断点之前的对话移出模型可见上下文，达到与新开会话类似的效果，但本地会话历史仍完整保留，模型可按需回查。 |
| 94 | [FJCPC-EDU/dsh-magpie-connector](https://github.com/FJCPC-EDU/dsh-magpie-connector) | 0 | 2026-12-08 | 2026-12-13 | DeepSeek Harness Magpie connector plugin |
| 95 | [FrozenFish127/dsh-composer-two-line](https://github.com/FrozenFish127/dsh-composer-two-line) | 0 | 2026-12-12 | 2026-12-13 | 让 DSH 输入框工具栏换成两行显示 / Lets the DSH composer toolbar wrap onto a second line |
| 96 | [FUA-Studio/dsh-fua-almighty-plugin](https://github.com/FUA-Studio/dsh-fua-almighty-plugin) | 0 | 2026-12-13 | 2026-12-13 | FUA Almighty: cut long-task tool-output tokens by ~93%, keep cross-session project memory, require evidence before done, and track a ¥5.00 default budget. One-row additive DSH plugin, zero runtime deps. |
| 97 | [fusiren25-droid/dsh-go-bot-team](https://github.com/fusiren25-droid/dsh-go-bot-team) | 0 | 2026-12-12 | 2026-12-13 | Native dsh-go panels for AgentTeams: view the team, add or remove members, switch a member's model on the phone. |
| 98 | [Geekhyt/dsh-card-studio](https://github.com/Geekhyt/dsh-card-studio) | 0 | 2026-12-12 | 2026-12-13 | 方寸卡片（Card Studio）for DeepSeek Harness —— 独立本地卡片排版工作室，48 款主题、自定义渐变、7 大版式、8 组开源字体、多页画廊与 3× 高清无水印导出。 |
| 99 | [GGbond553/dsh-better-UI-Motion](https://github.com/GGbond553/dsh-better-UI-Motion) | 0 | 2026-12-12 | 2026-12-13 | Motion-first UI layer for DeepSeek Harness: eased conversation rows, disclosure heights, send timeline, overlays and a glass composer. · 给 DSH 加上一整套缓动动效。 |
| 100 | [ggxx001/dsh-spine](https://github.com/ggxx001/dsh-spine) | 0 | 2026-11-22 | 2026-12-13 | 脊髓的 DSH 插件版：一个入口起服务，52 个动词直接调，HUD 框与三态回执。v2026.12.12.1 |
| 101 | [gl4234/dsh-thesis-workbench](https://github.com/gl4234/dsh-thesis-workbench) | 0 | 2026-12-12 | 2026-12-13 | 大学生论文写作工作台（DSH 插件）：大纲、文献库、引用、全文体检、Word/PDF 导出 |
| 102 | [Gnatnaituy/dsh-android](https://github.com/Gnatnaituy/dsh-android) | 0 | 2026-12-12 | 2026-12-13 | A live Android device inside DeepSeek Harness: the device's own hardware H.264 encoder streamed to a WebCodecs decoder, plus 20 adb-driven agent tools to inspect and control an emulator or USB phone. |
| 103 | [GorwayWong/dsh-plugin-whale-maid](https://github.com/GorwayWong/dsh-plugin-whale-maid) | 0 | 2026-12-01 | 2026-12-13 | DeepSeek Harness插件 |
| 104 | [gosutry/dsh-conversation-virtualize](https://github.com/gosutry/dsh-conversation-virtualize) | 0 | 2026-12-12 | 2026-12-13 | 优化长会话的界面显示帧数。消息再多，界面也不掉帧。 / English: Higher frame rate in long DSH conversations — messages outside the viewport stop rendering, so the UI stays smooth as history grows. |
| 105 | [GTVshinichi-suffering/dsh-sub-model-precheck](https://github.com/GTVshinichi-suffering/dsh-sub-model-precheck) | 0 | 2026-12-12 | 2026-12-13 | Check whether subscription-backed models can be called right now, before spending a real request on them. |
| 106 | [GZONGSI/dailyscreen-dsh-plugin](https://github.com/GZONGSI/dailyscreen-dsh-plugin) | 0 | 2026-09-07 | 2026-12-13 | 基于DSH底座，插件化实现个人项目agentic功能。Farewell to high-frequency trading, return to stock selection, and commit to AI.  |
| 107 | [hanchengbing5-boop/dsh-plugin-codex-memory](https://github.com/hanchengbing5-boop/dsh-plugin-codex-memory) | 0 | 2026-12-12 | 2026-12-13 | Local Markdown memory for DeepSeek Harness with incremental consolidation, scoped recall and source tracking. |
| 108 | [hansshi-hh/dsh-todo-inbox](https://github.com/hansshi-hh/dsh-todo-inbox) | 0 | 2026-12-12 | 2026-12-13 | Todo inbox for DeepSeek Harness: four status tabs, card timeline, attachments and image recognition; double-click a card to complete it. |
| 109 | [hellonil/dsh-workbench](https://github.com/hellonil/dsh-workbench) | 0 | 2026-11-29 | 2026-12-13 | A daily task board and sidebar checklist for DeepSeek Harness. |
| 110 | [HeQiRuanRuan/dsh-wheel-menu](https://github.com/HeQiRuanRuan/dsh-wheel-menu) | 0 | 2026-12-12 | 2026-12-13 | Wheel menu for DeepSeek Harness: a two-ring radial menu that fills DSH commands, opens plugin pages registered in the left sidebar, runs shortcuts and switches conversations. \| DeepSeek Harness 轮盘菜单插件 |
| 111 | [HongBao114/dsh-github-api](https://github.com/HongBao114/dsh-github-api) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness plugin: use your GitHub token to read/write repository files, browse repos, branches and commits, create repositories, and call any GitHub REST API — token stored locally. |
| 112 | [HorrorCat18/dsh-side-ask](https://github.com/HorrorCat18/dsh-side-ask) | 0 | 2026-12-11 | 2026-12-13 | Side Ask for DeepSeek Harness: a right-sidebar side conversation that inherits the full main chat, plus a live background-job board with read-only tools, logs and stop reasons. |
| 113 | [HTREF1638/dsh-browser-live](https://github.com/HTREF1638/dsh-browser-live) | 0 | 2026-12-12 | 2026-12-13 | DSH 原生插件：Agent 与人类共用同一个 Chromium（左侧抽屉实时操作 + browser_* 工具） |
| 114 | [hugoacfs/dsh-vesta-theme](https://github.com/hugoacfs/dsh-vesta-theme) | 0 | 2026-12-12 | 2026-12-13 | A phone-first theme for DeepSeek Harness Web |
| 115 | [huicishengbodebianfu/dsh-plugin-context-domains](https://github.com/huicishengbodebianfu/dsh-plugin-context-domains) | 0 | 2026-12-13 | 2026-12-13 | Per-conversation tool-domain pills for DeepSeek Harness, with presets, a settings page and AI grouping. |
| 116 | [hydroge813/dsh-teacher](https://github.com/hydroge813/dsh-teacher) | 0 | 2026-12-12 | 2026-12-13 | Mastery-learning tutor plugin for DeepSeek Harness: teaching protocol + four teacher tools + composer toggle. |
| 117 | [inqus637/dsh-result-render](https://github.com/inqus637/dsh-result-render) | 0 | 2026-12-12 | 2026-12-13 | Readable rendering of subagent &lt;result&gt; XML responses in the DeepSeek Harness Web GUI (card / wrap / off modes) |
| 118 | [Jacendev/dsh-tailscale-access](https://github.com/Jacendev/dsh-tailscale-access) | 0 | 2026-12-11 | 2026-12-13 | Publish this machine's DSH Web GUI to your own tailnet devices via Tailscale Serve (never public), with a settings panel and an agent tool. ｜ 通过 Tailscale Serve 把本机 DSH Web GUI 发布到你自己的 tailnet 设备（绝不公网），并在设置面板与 agent 工具中管理该 Serve 条目。 |
| 119 | [JesBrian/dsh-theme-qanta-hud](https://github.com/JesBrian/dsh-theme-qanta-hud) | 0 | 2026-12-08 | 2026-12-13 | Qan\[T\]-style HUD boot animation, cockpit wallpaper and cyan-on-navy palette for DeepSeek Harness. |
| 120 | [Jessicaisleep/dsh-bilibili-pull](https://github.com/Jessicaisleep/dsh-bilibili-pull) | 0 | 2026-11-09 | 2026-12-13 | DeepSeek Harness tool plugin: analyze Bilibili videos — transcript first, subtitle-driven keyframes, model summaries |
| 121 | [Jessicaisleep/dsh-tela-minimaxh3-ctrl](https://github.com/Jessicaisleep/dsh-tela-minimaxh3-ctrl) | 0 | 2026-12-11 | 2026-12-13 | DeepSeek Harness plugin: TELA workbench for the sfumato-ai/tela (MiniMax-H3) engine — launch flags above the start button, per-request knobs below it, plus engine/weight install and a 9-item environment check. |
| 122 | [JinRuiAMOPhy/dsh-branch-handoff](https://github.com/JinRuiAMOPhy/dsh-branch-handoff) | 0 | 2026-12-12 | 2026-12-13 | Scissors + package for DSH: cut long sessions into portable seeds and carry materials into a fresh conversation. |
| 123 | [JoblessJoe/dsh-vibe-guard](https://github.com/JoblessJoe/dsh-vibe-guard) | 0 | 2026-12-12 | 2026-12-13 | Vibe Guard for DeepSeek Harness: deterministic tool-call gating with an LLM approval reviewer that fires only on blocked calls |
| 124 | [joesl3epy-cloud/dsh-sidebar-marks](https://github.com/joesl3epy-cloud/dsh-sidebar-marks) | 0 | 2026-11-13 | 2026-12-13 | Bookmark DeepSeek Harness sessions and mark them to revisit across workspaces on macOS. \| DSH 会话收藏与待回看 |
| 125 | [joezhou172/dsh-crate-web](https://github.com/joezhou172/dsh-crate-web) | 0 | 2026-08-16 | 2026-12-13 | DSH Crate Web plugin for DeepSeek Harness: export, inspect, import, and verify DSH environments as .dshcrate |
| 126 | [JSH-BITSAE/dsh-agents-instructions](https://github.com/JSH-BITSAE/dsh-agents-instructions) | 0 | 2026-12-12 | 2026-12-13 | DSH Web plugin: manage global and project AGENTS.md / CLAUDE.md chains with per-file and per-chain byte budgets. |
| 127 | [JSH-BITSAE/dsh-conversation-tools](https://github.com/JSH-BITSAE/dsh-conversation-tools) | 0 | 2026-12-12 | 2026-12-13 | DSH Web plugin: turn overview, in-session Ctrl+F and cross-workspace conversation search, click a result to jump to that turn. |
| 128 | [JSH-BITSAE/dsh-native-memory-ui](https://github.com/JSH-BITSAE/dsh-native-memory-ui) | 0 | 2026-12-12 | 2026-12-13 | Visual memory manager for dsh-native-memory: workspaces, kinds, edit / archive / restore, workspace Git state. |
| 129 | [JSH-BITSAE/dsh-session-key-files](https://github.com/JSH-BITSAE/dsh-session-key-files) | 0 | 2026-12-12 | 2026-12-13 | DSH Web plugin: per-turn deliverables with Git state; file paths in replies become clickable links. |
| 130 | [JSH-BITSAE/dsh-skill-manager](https://github.com/JSH-BITSAE/dsh-skill-manager) | 0 | 2026-12-12 | 2026-12-13 | DSH Web plugin: browse, group, archive local skills and see per-skill usage statistics from session logs. |
| 131 | [JSH-BITSAE/session-observer](https://github.com/JSH-BITSAE/session-observer) | 0 | 2026-12-12 | 2026-12-13 | DSH Web plugin: a read-only Observer tab that reports what the agent is doing, progress, plan and risks without interrupting it. |
| 132 | [Kelsonz/dsh-workspace-status](https://github.com/Kelsonz/dsh-workspace-status) | 0 | 2026-12-12 | 2026-12-13 | Sidebar workspace-folder status badges for DeepSeek Harness: running and waiting session counts stay visible while a workspace group is folded. |
| 133 | [Kenneth-0106/dsh-skill-observatory](https://github.com/Kenneth-0106/dsh-skill-observatory) | 0 | 2026-12-12 | 2026-12-13 | Skill usage observatory for the DeepSeek Harness web GUI - see which skills get used, which are idle, and where they fail. 技能使用观测面板 |
| 134 | [korosu/dsh-plugin-web-quality-skills](https://github.com/korosu/dsh-plugin-web-quality-skills) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness plugin: Addy Osmani's Web Quality Skills as tools |
| 135 | [kyomufs/dsh-toolmap](https://github.com/kyomufs/dsh-toolmap) | 0 | 2026-12-09 | 2026-12-13 | DSH plugin: one system-prompt section mapping each tool domain to a tool and a fallback, live-editable in Settings, with GET /toolmap/probe proving the section reached the prompt |
| 136 | [kyonasa-pmeng/grow-with-moe](https://github.com/kyonasa-pmeng/grow-with-moe) | 0 | 2026-12-12 | 2026-12-13 | Two little games for Moe: Sprout Time (pixel time-management pet) and WordFall (typing game). |
| 137 | [leafechoes/dsh-mindmap](https://github.com/leafechoes/dsh-mindmap) | 0 | 2026-12-12 | 2026-12-13 | DSH 插件：把学习材料变成可编辑的思维导图。卡片式知识树、每图一条真会话 Agent、内置学习模式与间隔重复。 |
| 138 | [leliu/dsh-sidechat-plus](https://github.com/leliu/dsh-sidechat-plus) | 0 | 2026-12-12 | 2026-12-13 | Bilingual side conversations, branch navigation, cross-session messages and reply tracking for DeepSeek Harness Desktop. 侧聊、会话分支、跨会话交接与回信。 |
| 139 | [LeoAndJellyfish/local-skill-library](https://github.com/LeoAndJellyfish/local-skill-library) | 0 | 2026-11-14 | 2026-12-13 | 本机技能库：Codex 与 DeepSeek Harness 原生侧栏中的技能来源查看、分类、标签、备注与收藏。 |
| 140 | [Lh1314-China/dsh-pure-beauty](https://github.com/Lh1314-China/dsh-pure-beauty) | 0 | 2026-12-13 | 2026-12-13 | DeepSeek Harness ?????:????????????????????????? - ????? |
| 141 | [liangz-liangy/dsh-expert-enterprise-oss](https://github.com/liangz-liangy/dsh-expert-enterprise-oss) | 0 | 2026-12-11 | 2026-12-13 | 面向企业的 DSH 开源治理专家定义包：OSPO 制度、许可与供应链合规、安全基线、Open Core 商业边界。 |
| 142 | [liangz-liangy/dsh-expert-indie-monetization](https://github.com/liangz-liangy/dsh-expert-indie-monetization) | 0 | 2026-12-11 | 2026-12-13 | 面向个人开发者与小团队的开源变现专家定义包：定位、Pro 包与定价、README 转化、收款通道。 |
| 143 | [lij768423-svg/dsh-sleep-guard](https://github.com/lij768423-svg/dsh-sleep-guard) | 0 | 2026-12-13 | 2026-12-13 | DeepSeek Harness plugin: stop agents from idling on sleep, slow polling, job_output wait:true or an empty wait_agent; end the turn and let DSH wake them. |
| 144 | [linfz0/dshbearbuddy](https://github.com/linfz0/dshbearbuddy) | 0 | 2026-12-12 | 2026-12-13 | dsh主题 |
| 145 | [liu18235826111-jpg/dsh-codex-speed-dial](https://github.com/liu18235826111-jpg/dsh-codex-speed-dial) | 0 | 2026-12-12 | 2026-12-13 | Liquid-glass composer capsule for DSH: model switcher + four ascending reasoning-depth tiers. |
| 146 | [liu203569820-cpu/dsh-netdraw-showcase](https://github.com/liu203569820-cpu/dsh-netdraw-showcase) | 0 | 2026-12-12 | 2026-12-13 | DSH 网拓插件 · 让 Word 方案沿用评审原图。双核心跨线桥、按端口查线、正文配图核对。DSH plugin for network topology, DOCX verification and LLDP handover. |
| 147 | [liuliwang/dsh-opencode-slim](https://github.com/liuliwang/dsh-opencode-slim) | 0 | 2026-12-11 | 2026-12-13 | Agent delegation for DeepSeek Harness: hand bounded tasks to specialist agents (explorer, oracle, designer, fixer, observer) and pick a model for each. Port of OpenCode plugin oh-my-opencode-slim. |
| 148 | [Lixxcn/dsh-compaction-ratio](https://github.com/Lixxcn/dsh-compaction-ratio) | 0 | 2026-12-13 | 2026-12-13 | Adjust the context-usage percentage at which DeepSeek Harness automatically compacts a conversation. |
| 149 | [LuckyXYJ/dsh-session-delete](https://github.com/LuckyXYJ/dsh-session-delete) | 0 | 2026-12-12 | 2026-12-13 | A DeepSeek Harness plugin that permanently deletes archived sessions. |
| 150 | [LZ-jun/dsh-purge-changer](https://github.com/LZ-jun/dsh-purge-changer) | 0 | 2026-12-10 | 2026-12-13 | Adds a purge agent preset and copies any session, with its full history, into another mode — only the system prompt is replaced. · 新增「破甲模式」预设；会话右键可带完整历史复制到任一模式，只替换 system prompt。 |
| 151 | [mad-rat-lab/dsh-chat-scratchpad](https://github.com/mad-rat-lab/dsh-chat-scratchpad) | 0 | 2026-12-12 | 2026-12-13 | Gives every DeepSeek Harness (dsh) chat its own scratchpad folder for temporary files, the way Claude Code does. |
| 152 | [mad-rat-lab/dsh-claude-overrides](https://github.com/mad-rat-lab/dsh-claude-overrides) | 0 | 2026-12-10 | 2026-12-13 | DSH desktop Claude-style conversation overrides (private) |
| 153 | [mad-rat-lab/dsh-icm-auto](https://github.com/mad-rat-lab/dsh-icm-auto) | 0 | 2026-12-12 | 2026-12-13 | Automatic long-term memory for DeepSeek Harness (dsh): looks up and saves ICM notes with hooks, learns from mistakes, and never grows the chat context. |
| 154 | [mad-rat-lab/dsh-rat-code-style](https://github.com/mad-rat-lab/dsh-rat-code-style) | 0 | 2026-12-12 | 2026-12-13 | A green theme for DeepSeek Harness (dsh) with tavern lettering and a mad-scientist rat mascot. Fork of Nwflower/dsh-claude-style. |
| 155 | [mad-rat-lab/dsh-token-speed-pill](https://github.com/mad-rat-lab/dsh-token-speed-pill) | 0 | 2026-12-10 | 2026-12-13 | DSH composer token-speed pill (live tokens/sec) (private) |
| 156 | [Matthew-Laplace/dsh-persistent-mode](https://github.com/Matthew-Laplace/dsh-persistent-mode) | 0 | 2026-12-12 | 2026-12-13 | Persistent mode plugin for DeepSeek Harness: keep an agent working toward one objective across rounds until it finishes, stops, or runs out of budget. |
| 157 | [mcsweb/dsh-plugin-team-chat](https://github.com/mcsweb/dsh-plugin-team-chat) | 0 | 2026-12-12 | 2026-12-13 | Shared project chat for DSH: self-hosted server, invite codes, automatic delivery into sessions, and team skills. |
| 158 | [MeiMuyi/dsh-conversation-highlighter](https://github.com/MeiMuyi/dsh-conversation-highlighter) | 0 | 2026-12-10 | 2026-12-13 | Mark selected text in settled conversation messages with a color fill or a wavy underline — like a page-marker for your chat. |
| 159 | [MengXinSu/dsh-worldbook](https://github.com/MengXinSu/dsh-worldbook) | 0 | 2026-12-12 | 2026-12-13 | Worldbook (lorebook) plugin for DeepSeek Harness: always-on / keyword / regex entries injected into the system prompt, with a web panel and AI tools. 中文说明见 README。 |
| 160 | [MoYu-YYDS666/dsh-hide-update-button](https://github.com/MoYu-YYDS666/dsh-hide-update-button) | 0 | 2026-12-13 | 2026-12-13 | 隐藏 DeepSeek Harness 侧边栏账号行旁的桌面更新按钮，避免误触；零依赖纯 CSS 插件。Hides the DSH desktop update button beside the sidebar account row; zero-dependency scoped CSS. |
| 161 | [Mu-1221/dsh-agent-orchestrator](https://github.com/Mu-1221/dsh-agent-orchestrator) | 0 | 2026-12-12 | 2026-12-13 | DSH plugin: agent role division + downstream model dispatch via injected llm service |
| 162 | [muamylady-pixel/dsh-task-board](https://github.com/muamylady-pixel/dsh-task-board) | 0 | 2026-12-12 | 2026-12-13 | DSH 任务看板 · 桌面端修复分支（自注入样式、无遥测）；fork of @linxin666/dsh-client-ui-task-board |
| 163 | [NekogamiJam/dsh-responses-media](https://github.com/NekogamiJam/dsh-responses-media) | 0 | 2026-12-12 | 2026-12-13 | Native audio and on-demand video reading for OpenAI Responses models in DeepSeek Harness on Windows x64. |
| 164 | [Nesarf/dsh-prestep-audit](https://github.com/Nesarf/dsh-prestep-audit) | 0 | 2026-10-14 | 2026-12-13 | A guard for the messages a plugin pushes into a DSH session: hardens what can be written legally, drops and reports what cannot. |
| 165 | [newz-max/dsh-global-composer-history](https://github.com/newz-max/dsh-global-composer-history) | 0 | 2026-12-12 | 2026-12-13 | DSH 输入框全局历史：用上下方向键召回自己发过的消息，并合并最近其他会话的历史 |
| 166 | [nf102/dsh-model-menu-collapse](https://github.com/nf102/dsh-model-menu-collapse) | 0 | 2026-12-12 | 2026-12-13 | Per-provider collapse toggles for the dsh composer model menu: fold a vendor's model list down to its heading line |
| 167 | [NisssOwO/dsh-power-level](https://github.com/NisssOwO/dsh-power-level) | 0 | 2026-12-12 | 2026-12-13 | Colab-style Power Level plugin for DeepSeek Harness: real-time AI streaming &amp; typing sparks, bounce physics, and combo HUD. \| DSH 威力等级插件：AI 吐字与打字火花、弹性弹跳与连击 HUD。 |
| 168 | [noahark/dsh-local-cost](https://github.com/noahark/dsh-local-cost) | 0 | 2026-12-12 | 2026-12-13 | DSH plugin: a live cost pill that prices your local inference ledger against DeepSeek-flash across seven time windows. |
| 169 | [openoooooo/goal-attention-focus](https://github.com/openoooooo/goal-attention-focus) | 0 | 2026-12-13 | 2026-12-13 | DSH 本地插件：角色注意力聚焦 —— 图 / 任务树 / 依赖 / 执行者（侧栏「主线」） |
| 170 | [OxOld/dsh-balance-chip](https://github.com/OxOld/dsh-balance-chip) | 0 | 2026-12-13 | 2026-12-13 | DSH 插件：按当前模型路由显示 DeepSeek 余额（账号 / API Key），可设置自动刷新周期 |
| 171 | [Panda-myj/dsh-sysmon](https://github.com/Panda-myj/dsh-sysmon) | 0 | 2026-12-12 | 2026-12-13 | CPU / GPU / memory status bar for the DeepSeek Harness Web interface (local machine, and dsh-remote servers over SSH). |
| 172 | [Peanut-Rice/dsh-plugin-gzh-design](https://github.com/Peanut-Rice/dsh-plugin-gzh-design) | 0 | 2026-12-12 | 2026-12-13 | DSH 插件：微信公众号排版助手。六套有结构差异的主题，纯排版、严格保真、平台兼容性校验。基于 gzh-design-skill（AGPL-3.0）。 |
| 173 | [pengivy-yan/dsh-mail](https://github.com/pengivy-yan/dsh-mail) | 0 | 2026-12-12 | 2026-12-13 | DSH 邮件插件：多账户 IMAP 收件、Gmail API、OAuth 网页登录、纯文本发信与安全阅读 |
| 174 | [philmingdao/dsh-silk-scroll](https://github.com/philmingdao/dsh-silk-scroll) | 0 | 2026-12-12 | 2026-12-13 | Silk Scroll — silky-smooth streaming replies for DeepSeek Harness (dsh plugin) |
| 175 | [py473/cysuo-quota](https://github.com/py473/cysuo-quota) | 0 | 2026-12-13 | 2026-12-13 | DSH 插件：在左侧栏登录账号上方显示词元所（cysuo.com）余额，并按北京时间标注高峰 / 低谷时段 |
| 176 | [q8247990/dsh-evergreen](https://github.com/q8247990/dsh-evergreen) | 0 | 2026-12-12 | 2026-12-13 | Shared workspace knowledge layer for DeepSeek Harness — Markdown topics, reviewable AI writes, change log, scheduled tidy-up. · 让同一工作区的每条会话共享同一份现状。 |
| 177 | [qeggs-dev/dsh-approval-intercept](https://github.com/qeggs-dev/dsh-approval-intercept) | 0 | 2026-12-12 | 2026-12-13 | DSH plugin: lets the official approval card display first, then raises a companion notice for approvals outside the main view; the notice can also ask the current Session to explain the request. |
| 178 | [qicheng-YAN/dsh-config-menu](https://github.com/qicheng-YAN/dsh-config-menu) | 0 | 2026-12-13 | 2026-12-13 | DSH config panel: browse and edit skills, slash commands, docs, MCP servers and DSH-Memory from the sidebar, with inline editing and new-document flows. |
| 179 | [qicheng-YAN/dsh-workspace-delete](https://github.com/qicheng-YAN/dsh-workspace-delete) | 0 | 2026-12-13 | 2026-12-13 | DSH workspace tree actions: rename a file or folder in place, or send it to the Windows Recycle Bin after a confirmation. |
| 180 | [qingshanjiluo/dsh-tool-pairing-guard](https://github.com/qingshanjiluo/dsh-tool-pairing-guard) | 0 | 2026-12-12 | 2026-12-13 | DSH 出站请求兜底：先把请求体裁进预算，再修复 tool_use/tool_result 配对；健康请求零改动。作者 最中幻想（微信 andyloveanny） |
| 181 | [Qthinoyy/dsh-disk-cleaner](https://github.com/Qthinoyy/dsh-disk-cleaner) | 0 | 2026-12-12 | 2026-12-13 | Scan and clean known Windows caches, temporary files, logs and update leftovers from DSH, with an undoable quarantine and per-file re-validation before deletion. |
| 182 | [Qthinoyy/dsh-revive](https://github.com/Qthinoyy/dsh-revive) | 0 | 2026-12-12 | 2026-12-13 | Bring archived DSH sessions back into their workspace, or delete their logs for good, from one panel. |
| 183 | [qunzhi007/dsh-task-pilot](https://github.com/qunzhi007/dsh-task-pilot) | 0 | 2026-12-13 | 2026-12-13 | 监控项目进度文档并把下一条固定指令派发到专属会话的 DSH 插件，支持逐项目纠偏、审批网关与飞书通知。 / DSH plugin that watches project progress docs and dispatches the next fixed instruction into each project's own session, with per-project correction, an approval gateway, and Feishu notifications. GPL-3.0-or-later. |
| 184 | [regrevia/dsh-regrevia](https://github.com/regrevia/dsh-regrevia) | 0 | 2026-12-08 | 2026-12-13 | Four DSH plugins that make an agent see and act: read any page or video, drive the Chrome you are signed in to, hot-reload without restarting, keep one tab. One install. |
| 185 | [Renzishi/dsh-ssh-tunnel-manager](https://github.com/Renzishi/dsh-ssh-tunnel-manager) | 0 | 2026-12-11 | 2026-12-13 | SSH tunnel manager: tunnel lifecycle follows DSH — auto-connects when DSH starts, disconnects when it shuts down |
| 186 | [Ryoko-hyrosue/dsh-subagent-model-info](https://github.com/Ryoko-hyrosue/dsh-subagent-model-info) | 0 | 2026-12-12 | 2026-12-13 | See the model and reasoning effort recorded for each DeepSeek Harness subagent, right above the message box. |
| 187 | [SangonomiyaSomi/dsh-session-manager-enhanced](https://github.com/SangonomiyaSomi/dsh-session-manager-enhanced) | 0 | 2026-12-12 | 2026-12-13 | Session and message manager for the DeepSeek Harness Web UI (会话与消息) |
| 188 | [schicker108/dsh-hardware-tuning](https://github.com/schicker108/dsh-hardware-tuning) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness plugin that sizes the harness to your machine: real CPU threads, RAM and GPU VRAM read from the host, one-click agent limits, and local model servers registered with GPU fit labels. |
| 189 | [SDCS-Zyx/dsh-stale-session-sweeper](https://github.com/SDCS-Zyx/dsh-stale-session-sweeper) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness 非官方插件：启动时把超过 N 天没活动的会话自动归档，只从侧栏隐藏、不删文件，让会话列表保持干净 |
| 190 | [SDCS-Zyx/dsh-tool-result-sanitize](https://github.com/SDCS-Zyx/dsh-tool-result-sanitize) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness 非官方 Cordis 插件：把工具结果里的孤立 UTF-16 代理项换成 U+FFFD，防止半个 emoji 写坏会话日志、导致后续请求报 400 |
| 191 | [SDCS-Zyx/dsh-voice-input](https://github.com/SDCS-Zyx/dsh-voice-input) | 0 | 2026-12-12 | 2026-12-13 | 给 DeepSeek Harness 输入框加语音输入：按住或双击麦克风说话或语音唤醒，本机转写，说收尾词自动整理并发送 |
| 192 | [shallinta/dsh-session-gateway](https://github.com/shallinta/dsh-session-gateway) | 0 | 2026-12-12 | 2026-12-13 | 让外部 Agent 与 DSH 里已有的会话沟通 / Let external agents communicate with existing DSH sessions. |
| 193 | [sollor525/dsh-session-memo](https://github.com/sollor525/dsh-session-memo) | 0 | 2026-12-12 | 2026-12-13 | DSH 插件：跨工作区会话备忘，按工作日通过飞书提醒 |
| 194 | [SongXihao-Alan/mesh-dsh](https://github.com/SongXihao-Alan/mesh-dsh) | 0 | 2026-12-12 | 2026-12-13 | Resumable AI video generation on Apple silicon |
| 195 | [SongXihao-Alan/mesh-shared-agent](https://github.com/SongXihao-Alan/mesh-shared-agent) | 0 | 2026-12-13 | 2026-12-13 | 多地共享个人 Agent · Use one personal AI agent across paired computers, with shared memory, preferences and remote tasks. DeepSeek Harness plugin and desktop app. |
| 196 | [sozercaniekosmosa/dsh-pi-agent](https://github.com/sozercaniekosmosa/dsh-pi-agent) | 0 | 2026-12-12 | 2026-12-13 | Pi coding agent as the agent loop inside DeepSeek Harness (DSH 0.2.x port of Micheleww/dsh-pi-agent) |
| 197 | [starfans0125/Open-Agent-API](https://github.com/starfans0125/Open-Agent-API) | 0 | 2026-12-12 | 2026-12-13 | Turn agents into an API. Call an agent, not a model, with the official OpenAI, Claude or Gemini SDK. 把智能体变成 API。 |
| 198 | [sunclxxx/dsh-scribe](https://github.com/sunclxxx/dsh-scribe) | 0 | 2026-12-06 | 2026-12-13 | 听译助手 · Live captions, bilingual translation, speaker-aware meeting notes and AI summaries for DeepSeek Harness on Windows. |
| 199 | [swzwsj/dsh-buddy-insights](https://github.com/swzwsj/dsh-buddy-insights) | 0 | 2026-12-12 | 2026-12-13 | Buddy Insights for DeepSeek Harness \| Local token trends and optional account dashboard |
| 200 | [synthidx/dsh-synthidx](https://github.com/synthidx/dsh-synthidx) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness plugin for SynthIDX: AI-image detection, batch checks, original-byte upload and detection history over MCP, with OAuth sign-in built in. |
| 201 | [timbrerere/dsh-headless-browser](https://github.com/timbrerere/dsh-headless-browser) | 0 | 2026-12-12 | 2026-12-13 | A private headless Chromium the DeepSeek Harness agent can drive: navigate, click, type, eval, screenshot, with a per-conversation default. |
| 202 | [timbrerere/dsh-keep-awake](https://github.com/timbrerere/dsh-keep-awake) | 0 | 2026-12-12 | 2026-12-13 | Keeps the machine awake while DeepSeek Harness is working: no idle sleep, no display power-off, no screen-saver lock. |
| 203 | [timbrerere/dsh-math-tutor](https://github.com/timbrerere/dsh-math-tutor) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness bundle: a patient math-tutor agent preset plus a Markdown-to-A4 Word/PDF pipeline with native equations and a real verifier. |
| 204 | [timbrerere/dsh-score-studio](https://github.com/timbrerere/dsh-score-studio) | 0 | 2026-12-12 | 2026-12-13 | Universal Score Studio for DeepSeek Harness: import score PDFs/images, recognise, proofread, export MusicXML/MIDI, and rehearse part by part. |
| 205 | [vntoshkv/dsh-telegram-bridge](https://github.com/vntoshkv/dsh-telegram-bridge) | 0 | 2026-12-09 | 2026-12-13 | Telegram bridge plugin for DeepSeek Harness |
| 206 | [wangfeng288/magpie-balance](https://github.com/wangfeng288/magpie-balance) | 0 | 2026-12-13 | 2026-12-13 | Magpie balance (quota) panel for DSH — shows each Magpie account's remaining allowance, key balances and daily auto-claim status in the DSH sidebar. \| DSH 侧边栏的 Magpie 余额（额度）面板：显示各账户剩余额度、密钥余额与每日领取状态。 |
| 207 | [wangzimu2007/dsh-casebook](https://github.com/wangzimu2007/dsh-casebook) | 0 | 2026-12-12 | 2026-12-13 | Local-first casebook for agent skills: collect real cases, search similar ones, and distill evidence into skills without overfitting. |
| 208 | [wanxi123w/dsh-theme-march7](https://github.com/wanxi123w/dsh-theme-march7) | 0 | 2026-12-12 | 2026-12-13 | 三月七 · 长夜月：DeepSeek Harness 的昼夜双形态主题，粉白天青与暗红冷青随昼夜切换 |
| 209 | [weichuangxin420/dsh-codex-bridge](https://github.com/weichuangxin420/dsh-codex-bridge) | 0 | 2026-12-02 | 2026-12-13 | DeepSeek Harness Desktop plugin (VPS Codex) for remote SSH Codex sessions with local workspace tools and ORAC integration. |
| 210 | [weichuangxin420/dsh-orac](https://github.com/weichuangxin420/dsh-orac) | 0 | 2026-12-12 | 2026-12-13 | Run MiniMax Code, VPS Codex, Antigravity CLI, Claude Code CLI, Codex CLI &amp; custom ACP agents inside native DeepSeek Harness sessions. |
| 211 | [while-xiaohan/dsh-douyin-autopilot](https://github.com/while-xiaohan/dsh-douyin-autopilot) | 0 | 2026-12-12 | 2026-12-13 | Douyin autopilot for DeepSeek Harness: auto-scrolls the recommendation feed, picks a video, comments and occasionally mentions you. |
| 212 | [Why1000/dsh-idea-wall](https://github.com/Why1000/dsh-idea-wall) | 0 | 2026-12-12 | 2026-12-13 | 灵感墙：便签记下灵感，停笔后自动读一遍并展开成思维导图；留下进抽屉，不留进黑盒，可导出单文件备份并还原。 \| A sticky-note wall for DeepSeek Harness that reads your note after you stop typing and turns it into a mind map. |
| 213 | [WilShi/dsh-argus](https://github.com/WilShi/dsh-argus) | 0 | 2026-12-12 | 2026-12-13 | Argus Windows task manager integration for DeepSeek Harness: in-DSH system panel, agent diagnostics via official Argus MCP, confirmation-gated operations |
| 214 | [wobuxcm/dsh-incognito](https://github.com/wobuxcm/dsh-incognito) | 0 | 2026-12-12 | 2026-12-13 | DSH 按会话无痕模式插件｜Per-session incognito mode for DeepSeek Harness: header UI, memory in/out switches, visibility isolation &amp; live burn-after-read |
| 215 | [wzqfwanj/dsh-session-model](https://github.com/wzqfwanj/dsh-session-model) | 0 | 2026-12-12 | 2026-12-13 | DSH 插件：会话级模型切换 + 模型工具（Session model bar plugin for DeepSeek Harness） |
| 216 | [xiaobu573040026/dsh-cursor-ui](https://github.com/xiaobu573040026/dsh-cursor-ui) | 0 | 2026-11-30 | 2026-12-13 | 把 DSH 对话界面改造成 Cursor / ChatGPT 观感：纯 CSS 注入 · 零运行时依赖 · 深浅双主题 · 内置 computed 自检通道 · 修掉 3 类 CSS 静默失效 |
| 217 | [xiaoyu130503/dsh-desk-hud](https://github.com/xiaoyu130503/dsh-desk-hud) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness 悬浮信息窗插件：时间 / 天气 / 农历 / 节日 / 倒计时 / 正计时 / DeepSeek 余额 / 第二时区 / IP 与位置，可拖动 |
| 218 | [xiaozunxi/dsh-columbina-theme](https://github.com/xiaozunxi/dsh-columbina-theme) | 0 | 2026-12-13 | 2026-12-13 | Columbina - Dove Beneath the Moon: an unofficial Genshin Impact fan theme for DeepSeek Harness (light + dark, animated wallpapers, plugin-market tuning). |
| 219 | [xingyejiu237/dsh-session-markdown](https://github.com/xingyejiu237/dsh-session-markdown) | 0 | 2026-12-12 | 2026-12-13 | DSH 插件：把 DeepSeek Harness 会话导出成 Markdown——每轮「我 / AI」问答完整保留，正文标题自动下沉，图片复制到 assets/ 相对引用；一条 /md 命令直接写进项目目录，不含思考链与工具调用。 |
| 220 | [xintrace/dsh-memory](https://github.com/xintrace/dsh-memory) | 0 | 2026-11-11 | 2026-12-13 | Persistent cross-session memory for DeepSeek Harness: an append-only local store with memory_recall / memory_update / memory_profile tools, a Settings panel to review and delete entries, and no dependency on any external app. |
| 221 | [y4ngshu41/dsh-taskbar-alert](https://github.com/y4ngshu41/dsh-taskbar-alert) | 0 | 2026-12-12 | 2026-12-13 | DSH plugin: flash the Windows taskbar and show a native toast when a DSH turn finishes |
| 222 | [yichen-x32/dsh-plugin-release-skill](https://github.com/yichen-x32/dsh-plugin-release-skill) | 0 | 2026-12-13 | 2026-12-13 | Publish a DSH plugin end to end as one installable skill: preflight, npm, GitHub Release and market PRs. |
| 223 | [yichen-x32/dsh-session-plugin-picker](https://github.com/yichen-x32/dsh-session-plugin-picker) | 0 | 2026-12-12 | 2026-12-13 | Per-conversation tool picker for the DeepSeek Harness: each session chooses which capabilities its model can see, grouped into capability packs. |
| 224 | [YuanweiWu911/dsh-plugin-cut-screen](https://github.com/YuanweiWu911/dsh-plugin-cut-screen) | 0 | 2026-12-12 | 2026-12-13 | WeChat-style screenshot (scissors) button for the DSH composer |
| 225 | [YuanweiWu911/dsh-remote-model](https://github.com/YuanweiWu911/dsh-remote-model) | 0 | 2026-12-12 | 2026-12-13 | Remote vLLM (Anthropic-compatible) model provider with an in-UI server manager: SSH password tunnels or direct HTTP |
| 226 | [yuexian7/dsh-real-plugin](https://github.com/yuexian7/dsh-real-plugin) | 0 | 2026-12-12 | 2026-12-13 | 在 DSH 插件页追加 系统 / 官方 / 会话 / 社区 / MCP / 技能 六个标签：组件分组、影响说明、就地配置，并对外发布 realPlugin 服务。 |
| 227 | [Zero-chixu/dsh-external-task-context](https://github.com/Zero-chixu/dsh-external-task-context) | 0 | 2026-10-23 | 2026-12-13 | DSH 插件：在右侧栏查看外部子代理任务（Claude Code / Codex / ACP）的委派提示词、运行上下文与返回结果 / Inspect delegation context and outcomes of external subagent tasks |
| 228 | [Zero-chixu/dsh-selection-quote](https://github.com/Zero-chixu/dsh-selection-quote) | 0 | 2026-10-23 | 2026-12-13 | DSH 插件：划选会话文字一键引用到输入框 / Quote selected message text into the composer in DeepSeek Harness |
| 229 | [Zero-chixu/dsh-video-preview](https://github.com/Zero-chixu/dsh-video-preview) | 0 | 2026-10-23 | 2026-12-13 | DSH 插件：在右侧文档预览面板直接播放工作区视频，支持 HTTP Range 拖动进度 / Native video playback in DeepSeek Harness's document preview panel |
| 230 | [zhiyuanvision-lang/ai-humanizer-chinese-rewrite-plaintone](https://github.com/zhiyuanvision-lang/ai-humanizer-chinese-rewrite-plaintone) | 0 | 2026-12-13 | 2026-12-13 | AI humanizer and Chinese rewrite: flag sentences with machine-written patterns in Chinese text, say why, rewrite only those while numbers, quotes and names are checked, and export Word with tracked changes. Detection runs on your computer. |
| 231 | [zhiyuanvision-lang/citation-reference-checker-citeproof](https://github.com/zhiyuanvision-lang/citation-reference-checker-citeproof) | 0 | 2026-12-13 | 2026-12-13 | Citation and reference checker: look up every reference in Crossref, OpenAlex and Semantic Scholar, match DOI, title, authors and year, and flag retracted, missing or wrong references. Your manuscript is parsed locally. |
| 232 | [zhiyuanvision-lang/exam-paper-quiz-builder-exampress](https://github.com/zhiyuanvision-lang/exam-paper-quiz-builder-exampress) | 0 | 2026-12-13 | 2026-12-13 | Exam paper maker and quiz builder: pick questions from your own bank by topic and difficulty, lay them out as an A3 two-column Word paper with binding line and page numbers, plus answer page and blueprint table. Runs on your computer. |
| 233 | [zhiyuanvision-lang/gongwen-official-document-format-redmast](https://github.com/zhiyuanvision-lang/gongwen-official-document-format-redmast) | 0 | 2026-12-13 | 2026-12-13 | Official document format and gongwen check: turn a Markdown or Word draft into the GB/T 9704 layout with masthead, document number, imprint and page numbers, or check an existing .docx clause by clause. Files are parsed locally. |
| 234 | [zhiyuanvision-lang/grade-analysis-student-comments-gradenote](https://github.com/zhiyuanvision-lang/grade-analysis-student-comments-gradenote) | 0 | 2026-12-13 | 2026-12-13 | Grade analysis and student comments: import a class score sheet, get averages, pass rates, score bands and progress, and draft an end-of-term comment for each student from your keywords. Stats stay local; your model never sees names. |
| 235 | [zhiyuanvision-lang/invoice-duplicate-expense-report-invosift](https://github.com/zhiyuanvision-lang/invoice-duplicate-expense-report-invosift) | 0 | 2026-12-13 | 2026-12-13 | Duplicate invoice check and expense report: read Chinese e-invoices in PDF, OFD and XML from a folder, list number, date and amount, flag duplicate claims, and fill your company's expense Excel template. Parsed locally; no verification. |
| 236 | [zhiyuanvision-lang/payslip-payroll-split-payslice](https://github.com/zhiyuanvision-lang/payslip-payroll-split-payslice) | 0 | 2026-12-13 | 2026-12-13 | Payslip generator and payroll split: split a payroll sheet into one payslip per employee, protect each with its own password, draft one email per person, and check headcount and totals. Salary data stays local, never sent to the AI. |
| 237 | [zhiyuanvision-lang/resume-optimizer-jd-match-cvtailor](https://github.com/zhiyuanvision-lang/resume-optimizer-jd-match-cvtailor) | 0 | 2026-12-13 | 2026-12-13 | Resume optimizer and JD match: compare your resume with a job description line by line, show the proof for each requirement or mark it missing, and suggest edits that never invent experience, as tracked changes in your Word file. |
| 238 | [zhiyuanvision-lang/shenlun-essay-grading-scorelens](https://github.com/zhiyuanvision-lang/shenlun-essay-grading-scorelens) | 0 | 2026-12-13 | 2026-12-13 | Shenlun essay grading: extract scoring points from the given materials with sources, mark each hit, partial or missed, check word count and structure, comment in Word, and log lost points locally. Reference scoring for civil service exams. |
| 239 | [zhiyuanvision-lang/tender-bid-checker-bidmatch](https://github.com/zhiyuanvision-lang/tender-bid-checker-bidmatch) | 0 | 2026-12-13 | 2026-12-13 | Tender compliance and bid checker: extract starred mandatory clauses, qualification and scoring items from a tender, find each response in your bid with page or section refs, and flag omissions and deviations. Parsed locally. |
| 240 | [zhiyuanvision-lang/thesis-format-word-template-thesisfit](https://github.com/zhiyuanvision-lang/thesis-format-word-template-thesisfit) | 0 | 2026-12-13 | 2026-12-13 | Thesis format and Word template fitting: apply your school's thesis template, build the table of contents, chapter headers, figure captions, and format references to GB/T 7714 (2015 or 2025). Your .docx files are processed on your computer. |
| 241 | [zhiyuanvision-lang/token-cost-budget-limit-tokenlid](https://github.com/zhiyuanvision-lang/token-cost-budget-limit-tokenlid) | 0 | 2026-12-13 | 2026-12-13 | Token cost estimate and budget limit: estimate a task's cost before it runs from past sessions, add up spend with DeepSeek peak, off-peak and cache rates, warn at 80% and stop tool calls at 100% in DeepSeek Harness and Claude Code. |
| 242 | [zhiyuanvision-lang/undo-delete-file-snapshot-undovault](https://github.com/zhiyuanvision-lang/undo-delete-file-snapshot-undovault) | 0 | 2026-12-13 | 2026-12-13 | Undo delete and file snapshot: before an AI agent deletes, moves or overwrites files, snapshot them; restore with a one-click rollback from a timeline. Automatic in Claude Code, Cursor, Codex and DeepSeek Harness; snapshots stay local. |
| 243 | [zhiyuanvision-lang/wechat-markdown-article-format-welayout](https://github.com/zhiyuanvision-lang/wechat-markdown-article-format-welayout) | 0 | 2026-12-13 | 2026-12-13 | WeChat markdown and article format: turn Markdown or Word into WeChat Official Account HTML with inline styles, lists and code the editor keeps, links as notes and a check for stripped markup. Preview, then copy in one click. |
| 244 | [zi-shu/dsh-zettel](https://github.com/zi-shu/dsh-zettel) | 0 | 2026-12-10 | 2026-12-13 | DSH 记忆插件：本地 Markdown 记忆库。会话注入一次清单、按需读条目、手动整库整理。 |
| 245 | [zyc-joyson/dsh-session-board](https://github.com/zyc-joyson/dsh-session-board) | 0 | 2026-12-12 | 2026-12-13 | DeepSeek Harness 插件：会话白板 / 轮次折叠 / 工作区迁移 / 交接包导出 |
| 246 | [zyggood/dsh-acp-idea](https://github.com/zyggood/dsh-acp-idea) | 0 | 2026-12-13 | 2026-12-13 | Native JetBrains IntelliJ IDEA Agent Client Protocol (ACP) bridge plugin for DeepSeek Harness (dsh) |
| 247 | [zyggood/dsh-tool-isolation](https://github.com/zyggood/dsh-tool-isolation) | 0 | 2026-12-13 | 2026-12-13 | DSH plugin: narrows chosen agent presets' tool surface to only the tools they declare. |
| 248 | [ZzimaR/dsh-cete](https://github.com/ZzimaR/dsh-cete) | 0 | 2026-12-07 | 2026-12-13 | A native multi-agent workbench and team rooms for DeepSeek Harness. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- Aeroflot2021/dsh-chat-cleanup
- Aeroflot2021/dsh-market-ru
- alibaba/loongsuite-pilot
- aureth-labs/dsh-aurabot-qq
- curo22/dsh-wb400-guard
- deemo0666/pallas-phone-control
- FelixJiashengFu/dsh-pdf-atelier
- FelixJiashengFu/dsh-preview-theme
- FF-KTA-RW/dsh-session-rewind
- fiatlux2333/dsh-Cicada
- flywalker68/dsh-memory-keeper
- hellonil/dsh-auto-todo
- hyhmrright/brooks-lint
- imaused/dsh-kb-lite
- imaused/dsh-mcp-bridge
- imaused/dsh-memory-archiver
- imurbird/dsh-roleplay
- JAKE1266/dsh-doubao-ui
- JAKE1266/dsh-kimi-ui
- JAKE1266/dsh-nailong-ui
- jcaiagent7143-ui/linkdigest-mcp
- koopmannleon19977-cmyk/dsh-unthrottle
- LiFenrir/dsh-external-task-context
- LiFenrir/dsh-selection-quote
- LiFenrir/dsh-video-preview
- menglian001/dsh-token-usage
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- QiuXu-Tech/memex
- regrevia/everything2chart
- Sakayorilove/dsh-laurel
- SamuelChung2010/DSHift
- SangonomiyaSomi/dsh-draft-rescue
- sluminositys/dsh-artifactloop
- sunclxxx/dsh-captions
- wednesday-solutions/chime-scheduler
- x1nzzz/dsh-session-ops
- yekai1024/dsh-plugin-tabs
- yixin2021/dsh-skill-manager
- yoggu/dsh-brave-search-provider
- yoggu/dsh-cache-warmer
- yoggu/dsh-codex-account
- yoggu/dsh-git-graph
- yoggu/dsh-model-picker
- yoggu/dsh-new-session
- yoggu/dsh-qr-phone-login
- yoggu/dsh-restart
- yoggu/dsh-telegram-bridge
- yoggu/dsh-token-cost
- zackhng/dsh-token-speed-pill
- zanhoulll/dsh-sticky-wall
- ZhiHui6/dsh-sound-notify
- zi-shu/dsh-memory
- zilliztech/memsearch
- zrk222/code-factory
