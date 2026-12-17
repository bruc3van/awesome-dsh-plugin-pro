# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-17**
- 快照日期 / Snapshot date: **2026-12-16 (UTC)**
- 待审核 / Pending: **64**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **17**
- Star 异常增长 / Star-growth alerts: **2** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **7**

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

对比上一份快照 **2026-12-16** / vs previous snapshot **2026-12-16**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **2**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [nexu-io/opendesign-tv](https://github.com/nexu-io/opendesign-tv) | 待审 / pending | 307 | +301 | 69 | 1d | 日增百星、待审高星 | 日增 +301★；核准即榜 #114；创建 1 天 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 99025 | +206 | 2867 | 82d | 日增百星 | 日增 +206★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `rocco623/dsh-codex-memory` → `rocca623/dsh-codex-memory` — owner changed — transfer needs review
- `zjj869849885/dsh-mold` → `baihui3311/dsh-mold` — owner changed — transfer needs review
- `jove-rina/rinova-dsh-subagent-model-badge` → `rinova-studio/rinova-dsh-subagent-model-badge` — owner changed — transfer needs review
- `yloong0116-png/dsh-constellation-picker` → `KaitoEcho/dsh-constellation-picker` — owner changed — transfer needs review
- `xiaobu573040026/dsh-memory-nexus` → `xiaobu573040026/dsh-toolbox` — target slug already exists with different data — needs review
- `nexu-io/opentv` → `nexu-io/opendesign-tv` — rename detected, but no stored reference found — check manually
- `sukirk/dsh-find-history` — identity change: repository id 1437492334 → 1499074501 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [Sunset-Bound/dsh-workbuddy-trae-hub](https://github.com/Sunset-Bound/dsh-workbuddy-trae-hub) | 6 | 2026-12-13 | 2026-12-16 | DeepSeek Harness 渠道中心 · WorkBuddy + Trae 多账号管理、流式性能监控与会话调度 |
| 2 | [luckyzhou666/dsh-voiceover](https://github.com/luckyzhou666/dsh-voiceover) | 3 | 2026-12-15 | 2026-12-16 | Codex-style process narration for DeepSeek Harness: enforced visible progress updates, compact execution-chain presentation, and a clean final report. |
| 3 | [caseclose/dsh-whip-supervisor](https://github.com/caseclose/dsh-whip-supervisor) | 1 | 2026-12-16 | 2026-12-16 | DeepSeek Harness host-only plugin: a separate supervisor model nudges the main model into writing user-visible text when it only thinks and calls tools. |
| 4 | [civen-cn/dsh-skydive](https://github.com/civen-cn/dsh-skydive) | 1 | 2026-12-16 | 2026-12-16 | DSH voice phone plugin: interruptible main agent + background worker subagents (Windows) |
| 5 | [DrizzleGig/agent-beat](https://github.com/DrizzleGig/agent-beat) | 1 | 2026-12-15 | 2026-12-16 | Local decision history, human review and risk-based checks for AI agents. |
| 6 | [Haozisa/dsh-body](https://github.com/Haozisa/dsh-body) | 1 | 2026-12-16 | 2026-12-16 | 为 DeepSeek Harness（DSH）打造的R18向 SLG 养成插件。支持身体模拟、自主生活、性格成长、轻量记忆、多主题立绘及 dsh-world、QQ-bridge 联动。 |
| 7 | [LinXueyuanStdio/dsh-invest](https://github.com/LinXueyuanStdio/dsh-invest) | 1 | 2026-10-05 | 2026-12-16 | 让 DeepSeek Harness 创造财富 |
| 8 | [liuwenjie74/dsh-codebuddy-cli](https://github.com/liuwenjie74/dsh-codebuddy-cli) | 1 | 2026-11-15 | 2026-12-16 | DSH（DeepSeek Harness）双区统一插件：一个入口接入官方 CodeBuddy CLI 国内版（codebuddy-cli-cn）与国际版（codebuddy-cli-intl），支持双区完全隔离、多账号管理与额度轮换、Token 用量看板及本地诊断日志；DSH 负责会话与工具执行。 |
| 9 | [ABI-ZTROS/Make-Big-Fish-Great-Again](https://github.com/ABI-ZTROS/Make-Big-Fish-Great-Again) | 0 | 2026-12-15 | 2026-12-16 | Make Big Fish Great Again - 7 token gears + real-time CoT brakes for DeepSeek Harness. Zero dependencies. |
| 10 | [ae-Karina-aespa/dsh-tool-optimizer](https://github.com/ae-Karina-aespa/dsh-tool-optimizer) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness 工具调用 Token 优化器 + 令牌审计分析报告 |
| 11 | [ajajdgsjajwf-wq/dsh-android-root-shell](https://github.com/ajajdgsjajwf-wq/dsh-android-root-shell) | 0 | 2026-12-15 | 2026-12-16 | DSH Cordis plugin: a persistent, reviewed Android root channel for AI, with A-channel auto-deploy, strict/loose/none review, brick and payment guards. |
| 12 | [Alexfoohao/dsh-silent-capture](https://github.com/Alexfoohao/dsh-silent-capture) | 0 | 2026-12-07 | 2026-12-16 | DSH plugin: real rendered screenshots without taking the foreground - headless browser for web pages, hidden Electron windows, off-screen Qt/native, each with a foreground self-check. |
| 13 | [AstraCompute/dsh-plugins](https://github.com/AstraCompute/dsh-plugins) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness (DSH) 插件合集：Agent 预设、输入框增强、团队模型；每个子目录都是可直接安装的自包含 bundle。Self-contained DSH plugin bundles under presets/ composer/ teams/, installable by subdirectory or per-plugin branch. |
| 14 | [chengshi0213-gif/dsh-context-governor](https://github.com/chengshi0213-gif/dsh-context-governor) | 0 | 2026-11-28 | 2026-12-16 | Zero-dep Node.js working-memory &amp; context governance kernel for DeepSeek Harness: Generational Freezing (89.5% prefix stability), Failed-Attempt Ledger, MVCC asOf, ACT-R, MDL diff &amp; 0.07ms BM25 recall. |
| 15 | [CyrusAurora/dsh-subscriptions-lite](https://github.com/CyrusAurora/dsh-subscriptions-lite) | 0 | 2026-12-16 | 2026-12-16 | Grok, Cursor and OpenCode subscriptions plus free API models as providers, in a plugin for DeepSeek Harness |
| 16 | [dabangui/dsh-connect-dumate-pro](https://github.com/dabangui/dsh-connect-dumate-pro) | 0 | 2026-12-15 | 2026-12-16 | 百度搭子 DuMate 接入 DeepSeek Harness：自动读取本机桌面端登录态、毛玻璃设置页、tools 转发与账号池。fork 自 danniod/dsh-connect-dumate（MIT），保留原作者署名。 |
| 17 | [dqgod/dsh-proxy-switch](https://github.com/dqgod/dsh-proxy-switch) | 0 | 2026-12-16 | 2026-12-16 | 为 DeepSeek Harness 设置自定义 HTTP(S) 代理、直连名单和模型分流，关闭后恢复宿主网络策略。 |
| 18 | [GADCA/dsh-speakdive](https://github.com/GADCA/dsh-speakdive) | 0 | 2026-12-15 | 2026-12-16 | dsh-speakdive — Windows always-on voice computer-use assistant: local wake word + DeepSeek Harness CUA + Edge-TTS replies. (community, MIT) |
| 19 | [Gauss-long/dsh-chat-cleaner](https://github.com/Gauss-long/dsh-chat-cleaner) | 0 | 2026-12-15 | 2026-12-16 | A conversation cleaner for deepseekharness(一个DSH的对话删除插件) |
| 20 | [gifts1912/ArchLens](https://github.com/gifts1912/ArchLens) | 0 | 2026-12-16 | 2026-12-16 | Codebase graph &amp; blast radius: map the dependency graph of TypeScript, JavaScript, Python, Go &amp; Rust repos, run impact analysis before a refactor (callers, routes, tests), find circular dependency cycles and layer violations. 100% local. |
| 21 | [gifts1912/citation-reference-checker-citeproof](https://github.com/gifts1912/citation-reference-checker-citeproof) | 0 | 2026-12-16 | 2026-12-16 | Citation and reference checker: look up every reference in Crossref, OpenAlex and Semantic Scholar, match DOI, title, authors and year, and flag retracted, missing or wrong references. Your manuscript is parsed locally. |
| 22 | [gifts1912/exam-paper-quiz-builder-exampress](https://github.com/gifts1912/exam-paper-quiz-builder-exampress) | 0 | 2026-12-16 | 2026-12-16 | Exam paper maker and quiz builder: pick questions from your own bank by topic and difficulty, lay them out as an A3 two-column Word paper with binding line and page numbers, plus answer page and blueprint table. Runs on your computer. |
| 23 | [gifts1912/grade-analysis-student-comments-gradenote](https://github.com/gifts1912/grade-analysis-student-comments-gradenote) | 0 | 2026-12-16 | 2026-12-16 | Grade analysis and student comments: import a class score sheet, get averages, pass rates, score bands and progress, and draft an end-of-term comment for each student from your keywords. Stats stay local; your model never sees names. |
| 24 | [gifts1912/invoice-duplicate-expense-report-invosift](https://github.com/gifts1912/invoice-duplicate-expense-report-invosift) | 0 | 2026-12-16 | 2026-12-16 | Duplicate invoice check and expense report: read Chinese e-invoices in PDF, OFD and XML from a folder, list number, date and amount, flag duplicate claims, and fill your company's expense Excel template. Parsed locally; no verification. |
| 25 | [gifts1912/PactPulse](https://github.com/gifts1912/PactPulse) | 0 | 2026-12-16 | 2026-12-16 | Local-first API client, 3-way OpenAPI 3.x contract drift detector (Backend ↔ OpenAPI ↔ Frontend), .http/SSE runner with secret masking, and deterministic 127.0.0.1 mock server for Cursor, Claude Code, Codex, VS Code &amp; dsh. |
| 26 | [gifts1912/payslip-payroll-split-payslice](https://github.com/gifts1912/payslip-payroll-split-payslice) | 0 | 2026-12-16 | 2026-12-16 | Payslip generator and payroll split: split a payroll sheet into one payslip per employee, protect each with its own password, draft one email per person, and check headcount and totals. Salary data stays local, never sent to the AI. |
| 27 | [gifts1912/SchemaDock](https://github.com/gifts1912/SchemaDock) | 0 | 2026-12-16 | 2026-12-16 | ER diagram &amp; SQL migration risk: draw a database ER diagram from SQL, Prisma or Drizzle schemas, score migrations 0-100 for dropped columns, table locks and missing FK indexes, dry-run SQL in a SQL sandbox, make seed data. 100% local. |
| 28 | [gifts1912/SheetForge](https://github.com/gifts1912/SheetForge) | 0 | 2026-12-16 | 2026-12-16 | Local data wrangler, &lt;800-token statistical profiler, N:M join invariant audit ledger, real .xlsx formula engine, and SVG BI studio for CSV, TSV, JSONL, Markdown &amp; Excel across Cursor, Claude Code, Codex, DSH &amp; VS Code. |
| 29 | [gifts1912/shenlun-essay-grading-scorelens](https://github.com/gifts1912/shenlun-essay-grading-scorelens) | 0 | 2026-12-16 | 2026-12-16 | Shenlun essay grading: extract scoring points from the given materials with sources, mark each hit, partial or missed, check word count and structure, comment in Word, and log lost points locally. Reference scoring for civil service exams. |
| 30 | [gifts1912/wechat-markdown-article-format-welayout](https://github.com/gifts1912/wechat-markdown-article-format-welayout) | 0 | 2026-12-16 | 2026-12-16 | WeChat markdown and article format: turn Markdown or Word into WeChat Official Account HTML with inline styles, lists and code the editor keeps, links as notes and a check for stripped markup. Preview, then copy in one click. |
| 31 | [Haoming0311/dsh-deferred-approvals](https://github.com/Haoming0311/dsh-deferred-approvals) | 0 | 2026-12-16 | 2026-12-16 | Non-blocking interactions for DeepSeek Harness: approval requests park as pending items while the model keeps working, and ask_user_question runs in timed mode so a question never blocks the turn. |
| 32 | [HometownVoyager/dsh-pdf](https://github.com/HometownVoyager/dsh-pdf) | 0 | 2026-12-16 | 2026-12-16 | PDF document suite for DeepSeek Harness: reader (inspect/read/find/render) + editor (pages/AcroForm/stamp &amp; watermark/metadata). DSH PDF 文档读写套件（由 dsh-pdf-reader + dsh-pdf-editor 合并） |
| 33 | [hpx502766238/dsh-read-image-plus](https://github.com/hpx502766238/dsh-read-image-plus) | 0 | 2026-11-27 | 2026-12-16 | Replace DSH's built-in read_image: read several images at once (local paths or http(s) URLs), and optionally answer a prompt about them in a separate model call. 替换内置 read_image：一次读多张图，支持在线 URL，可选 prompt 做 VQA。 |
| 34 | [huangyu8675-oss/dsh-chrome-bridge-extension](https://github.com/huangyu8675-oss/dsh-chrome-bridge-extension) | 0 | 2026-12-15 | 2026-12-16 | Chrome MV3 toolbar extension that toggles DSH browser take-control via a local bridge. |
| 35 | [iiins0mn1a/dsh-cr-tree](https://github.com/iiins0mn1a/dsh-cr-tree) | 0 | 2026-12-15 | 2026-12-16 | Checkpoint/Restore tree for DeepSeek Harness sessions: workspace + context snapshots as a branching tree |
| 36 | [Jackson-118/dsh-virtual-desktop](https://github.com/Jackson-118/dsh-virtual-desktop) | 0 | 2026-12-15 | 2026-12-16 | 在 DSH 里开一块真正的 Windows 第二桌面：同一台电脑、同一套软件，画面和键鼠都隔离在子会话里。 |
| 37 | [jipika/dsh-agy-skill-sync](https://github.com/jipika/dsh-agy-skill-sync) | 0 | 2026-12-13 | 2026-12-16 | Sync DSH per-preset filesystem skills into agy skill root and account pool |
| 38 | [kaifengssr/dsh-comfortable-ops](https://github.com/kaifengssr/dsh-comfortable-ops) | 0 | 2026-12-14 | 2026-12-16 | 基于0.2.2版本的对平时操作比较难用的点进行了优化，如删除会话、立刻重启、自动计划、防删等 |
| 39 | [Kirakila7/dsh-oceandive](https://github.com/Kirakila7/dsh-oceandive) | 0 | 2026-12-16 | 2026-12-16 | Open-source alternative to OpenAI Skydive for macOS &amp; Windows — Gemini Live voice + screen agent, 1-click Antigravity &amp; DSH plugin reusing your subscription (0 API key), MCP server, hard local safety gate. |
| 40 | [kw-96/dsh-pr-tower](https://github.com/kw-96/dsh-pr-tower) | 0 | 2026-12-15 | 2026-12-16 | PR 防护塔：自动监测合入 PR，在隔离工作区创建 DSH 会话完成审查、优化、修复与 50 轮接力 |
| 41 | [leoainc-ops/dsh-opencode-sdk](https://github.com/leoainc-ops/dsh-opencode-sdk) | 0 | 2026-12-15 | 2026-12-16 | Planning project for dsh-opencode-sdk: embedded OpenCode SDK subagent for DeepSeek Harness, with per-task model selection and quota-aware fallback. |
| 42 | [liu-ganghao/dsh-pet-next](https://github.com/liu-ganghao/dsh-pet-next) | 0 | 2026-12-16 | 2026-12-16 | DSH 桌宠（fork 维护版）：适配 DSH 0.3，托盘控制面板（显示/隐藏、语音朗读、音色、打开 DSH、重启、退出），修复 Windows 关机卡住；保留语音输出/闲聊/记忆库/人格/B站/QQ 人设。fork 自 flhy666/dsh-chatting-pet |
| 43 | [lx00924-lx/dsh-type-text](https://github.com/lx00924-lx/dsh-type-text) | 0 | 2026-12-15 | 2026-12-16 | DSH 用户插件：注册 type_text 工具，用 SendInput + KEYEVENTF_UNICODE 往当前前台窗口输入文字（中文/emoji 不依赖输入法、不碰剪贴板） |
| 44 | [markweioss/dsh-reveal-fix-local](https://github.com/markweioss/dsh-reveal-fix-local) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness 插件：让 Windows 上的「在文件管理器中显示」真正弹出可见的资源管理器窗口（无管道启动 explorer.exe、目录直接打开、工作区根目录条目同样生效） |
| 45 | [MeliodasYa/dsh-boundary-fuzzer](https://github.com/MeliodasYa/dsh-boundary-fuzzer) | 0 | 2026-12-16 | 2026-12-16 | Zero-token, worker-isolated adversarial boundary fuzzer, Object.prototype pollution detector, silent NaN/Infinity verifier, and 250ms infinite-loop watchdog for DeepSeek Harness. |
| 46 | [misakadengdeng/DSH-ChatGPT-SIWC](https://github.com/misakadengdeng/DSH-ChatGPT-SIWC) | 0 | 2026-12-15 | 2026-12-16 | Unofficial DSH LLM provider using Sign in with ChatGPT for eligible ChatGPT plan usage. |
| 47 | [MootingMozart/dsh-agent-company](https://github.com/MootingMozart/dsh-agent-company) | 0 | 2026-12-16 | 2026-12-16 | ARCHIVED — moved to https://github.com/FoldingSpaceIntelligence/dsh-agent-company (v1.5.2+) |
| 48 | [mujahidul1slam/dsh-multi-pc](https://github.com/mujahidul1slam/dsh-multi-pc) | 0 | 2026-12-15 | 2026-12-16 | Cross-platform multi-PC sync &amp; live remote workspace plugin for DeepSeek Harness |
| 49 | [qixiaev123/dsh-idle-circuit-breaker](https://github.com/qixiaev123/dsh-idle-circuit-breaker) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin that breaks repeated read-only tool loops: when a turn stops making progress and its token spend crosses an auto-derived budget, it cancels the turn and asks the agent to report the blocker. |
| 50 | [SandHowdont/dsh-plugin-tasklist](https://github.com/SandHowdont/dsh-plugin-tasklist) | 0 | 2026-12-16 | 2026-12-16 | A minimal dashboard of recent DeepSeek Harness sessions, with check-marks and notes (DSH plugin) |
| 51 | [schicker108/dsh-session-tree](https://github.com/schicker108/dsh-session-tree) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness: sidebar session tree (workspaces &gt; sessions &gt; sub-sessions) with permanent delete |
| 52 | [ShirasuMizuyuki/dsh-ran-scope](https://github.com/ShirasuMizuyuki/dsh-ran-scope) | 0 | 2026-12-15 | 2026-12-16 | 蓝镜 Ran Scope：DSH / DSH Go 的上下文看板、写作/编辑/编程三档压缩、记忆与用量面板，带统一设置中心 |
| 53 | [soapwong/dsh-connect-xiaohuanxiong](https://github.com/soapwong/dsh-connect-xiaohuanxiong) | 0 | 2026-12-16 | 2026-12-16 | SenseTime Xiaohuanxiong (Raccoon) model relay plugin for DeepSeek Harness (dsh) |
| 54 | [sxdeng-hepyrion/dsh-scratch](https://github.com/sxdeng-hepyrion/dsh-scratch) | 0 | 2026-12-15 | 2026-12-16 | Disposable scratch workspace for DeepSeek Harness: its session logs and files are removed at every Host start, so throwaway questions and one-off scripts never accumulate in real projects. |
| 55 | [temotee2103/dsh-swoop](https://github.com/temotee2103/dsh-swoop) | 0 | 2026-12-16 | 2026-12-16 | 🇲🇾 Made in Malaysia. Swoop — Siri-style voice-first computer-use agent for DeepSeek Harness: watches your screen, drives mouse and keyboard, speaks one summary when done. Windows / macOS / Linux. |
| 56 | [wyf0613/dsh-travel-tools](https://github.com/wyf0613/dsh-travel-tools) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin: real POI / weather / trip-plan tools bridged from travel-agent |
| 57 | [xiaocxiaohai666/dsh-prompt-board](https://github.com/xiaocxiaohai666/dsh-prompt-board) | 0 | 2026-12-13 | 2026-12-16 | DSH 插件：在页面里点选提示词词条填进正向/负向，把工作流交给本机 ComfyUI 跑，不离开应用。含 1440 条词库与解禁机制说明。 |
| 58 | [xutongxin1/dsh-enter-newline](https://github.com/xutongxin1/dsh-enter-newline) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin: Enter inserts a new line; Shift+Enter or Ctrl/Cmd+Enter sends. |
| 59 | [Yqghlx/dsh-acp-commands](https://github.com/Yqghlx/dsh-acp-commands) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness 的 ACP 面 slash 命令桥接插件：把 /compact 等内置命令通告给 Zed/Orca 等 ACP 客户端并拦截执行 |
| 60 | [yvaine2007/dsh-context-manager](https://github.com/yvaine2007/dsh-context-manager) | 0 | 2026-12-16 | 2026-12-16 | dsh-上下文管理器 · DeepSeek Harness context manager: auto-compaction control + SQLite tool-output offload with ctx_search/ctx_resume |
| 61 | [ZenithRo/dsh-wordmaster-test](https://github.com/ZenithRo/dsh-wordmaster-test) | 0 | 2026-12-15 | 2026-12-16 | PC 微信词达人测试自动答题 DSH 插件（Windows）。 |
| 62 | [ZHAOPENGqin/dsh-context-cleaner](https://github.com/ZHAOPENGqin/dsh-context-cleaner) | 0 | 2026-12-15 | 2026-12-16 | Context cleaner for DeepSeek Harness (DSH): clean a session's model context by turn and fork a clean session from a completed turn. |
| 63 | [zoglmk/dsh-session-deletion](https://github.com/zoglmk/dsh-session-deletion) | 0 | 2026-12-16 | 2026-12-16 | Session deletion plugin for DeepSeek Harness: confirmed single/batch deletion with attachment cleanup and hardening. |
| 64 | [ZPaqsdh/dsh-enhance-suite](https://github.com/ZPaqsdh/dsh-enhance-suite) | 0 | 2026-12-16 | 2026-12-16 | DSH 桌面板增强套件：提示词增强 / 撤回与编辑 / 快拍截图 / Agent 浏览器控制 / 人设+活人记忆 / 技能与 MCP 管理器 / 扩展中心，一个包一次装齐（DeepSeek Harness 桌面板插件合集） |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- alibaba/loongsuite-pilot
- curo22/dsh-wb400-guard
- flywalker68/dsh-memory-keeper
- Fqh22/workspace-memory
- hyhmrright/brooks-lint
- JAKE1266/dsh-doubao-ui
- JAKE1266/dsh-kimi-ui
- JAKE1266/dsh-nailong-ui
- jcaiagent7143-ui/linkdigest-mcp
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- QiuXu-Tech/memex
- Sakayorilove/dsh-laurel
- sluminositys/dsh-artifactloop
- wednesday-solutions/chime-scheduler
- zilliztech/memsearch
- zrk222/code-factory
