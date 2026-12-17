# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-17**
- 快照日期 / Snapshot date: **2026-12-17 (UTC)**
- 待审核 / Pending: **443**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **43**
- Star 异常增长 / Star-growth alerts: **8** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-16** / vs previous snapshot **2026-12-16**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **8**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [abigaildigital01/fabfilter-pro-ds](https://github.com/abigaildigital01/fabfilter-pro-ds) | 待审 / pending | 187 | — | 0 | 3d | 待审高星 | 核准即榜 #184；高星零 fork |
| ⚠️ [nexu-io/opentv](https://github.com/nexu-io/opentv) | 已核准 / approved | 967 | +660 | 195 | 2d | 日增百星 | 日增 +660★；创建 2 天；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20626 | +331 | 702 | 125d | 日增百星 | 日增 +331★；已不进榜单 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 99327 | +302 | 2886 | 83d | 日增百星 | 日增 +302★；已不进榜单 |
| ⚠️ [tencentmusic/modus](https://github.com/tencentmusic/modus) | 已核准 / approved | 538 | +242 | 20 | 60d | 日增百星 | 日增 +242★ |
| ⚠️ [Fei-Craft/DS-Bot](https://github.com/Fei-Craft/DS-Bot) | 已核准 / approved | 10686 | +123 | 1106 | 70d | 日增百星 | 日增 +123★ |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 112595 | +113 | 12634 | 232d | 日增百星 | 日增 +113★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 20190 | +103 | 2022 | 219d | 日增百星 | 日增 +103★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `937862061/dsh-project-workbench` → `nobugd/dsh-project-workbench` — owner changed — transfer needs review
- `dyh203930-netizen/dsh-sidebar-colors` → `DYH-Roydan/dsh-sidebar-colors` — owner changed — transfer needs review
- `proteuscrypto/wapliss-for-deepseek` → `wapliss/whatsapp-for-deepseek` — owner changed — transfer needs review
- `lingsamuel/dsh-for-codex` → `DshWorkspace/dsh-for-codex` — owner changed — transfer needs review
- `lingsamuel/dsh-firefox-shimmer` → `DshWorkspace/dsh-firefox-shimmer` — owner changed — transfer needs review
- `lingsamuel/dsh-gestures` → `DshWorkspace/dsh-gestures` — owner changed — transfer needs review
- `lingsamuel/dsh-simplify-path` → `DshWorkspace/dsh-simplify-path` — owner changed — transfer needs review
- `lingsamuel/dsh-workspace-pulse` → `DshWorkspace/dsh-workspace-pulse` — owner changed — transfer needs review
- `maximora-byte/dsh-tool-arg-normalizer` → `matchallcode/dsh-tool-arg-normalizer` — owner changed — transfer needs review
- `lingsamuel/dsh-search-everywhere` → `DshWorkspace/dsh-search-everywhere` — owner changed — transfer needs review
- `lingsamuel/dsh-plugin-reinstall` → `DshWorkspace/dsh-plugin-reinstall` — owner changed — transfer needs review
- `lingsamuel/dsh-terminal-sync` → `DshWorkspace/dsh-terminal-sync` — owner changed — transfer needs review
- `hffjjfjfqcxkxjxj-glitch/laowang-pojia` → `hffjjfjfqcxkxjxj-glitch/laowu-pojia` — target slug already exists with different data — needs review
- `xiaobu573040026/dsh-memory-nexus` → `xiaobu573040026/dsh-toolbox` — target slug already exists with different data — needs review
- `Su-1003/dsh-notify-sound` — identity change: repository id 1423251987 → 1500525596 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [abigaildigital01/fabfilter-pro-ds](https://github.com/abigaildigital01/fabfilter-pro-ds) ⚠️ | 187 | 2026-12-13 | 2026-12-17 | For mixing and mastering engineers, FabFilter Pro-DS is the Windows plugin that detects and reduces sibilance in vocal and full-mix tracks. |
| 2 | [angel291592/Intent-Router](https://github.com/angel291592/Intent-Router) | 120 | 2026-09-22 | 2026-12-17 | See and correct the AI's understanding during long conversations, then check results against the same intent. |
| 3 | [woodcocoonsnap/Hummingbot-Market-Making-Bot](https://github.com/woodcocoonsnap/Hummingbot-Market-Making-Bot) | 99 | 2026-10-16 | 2026-12-17 | Open-source automated market making and cross-exchange liquidity bot for CEX and DEX pairs |
| 4 | [Santoshs2000/reason-studios-reason-13-intro](https://github.com/Santoshs2000/reason-studios-reason-13-intro) | 95 | 2026-12-15 | 2026-12-17 | Reason 13 Intro is a music production suite that combines a modular rack, sequencer, and mixer for composing and recording tracks. |
| 5 | [ihero3/dsh-image-video](https://github.com/ihero3/dsh-image-video) | 12 | 2026-08-20 | 2026-12-17 | DeepSeek Harness 插件：文生图与文生视频工具，支持 minimax-h3 、 wan3.0-video、Seedance2.5 服务商切换、异步轮询、克隆爆款视频 |
| 6 | [Sunset-Bound/dsh-workbuddy-trae-hub](https://github.com/Sunset-Bound/dsh-workbuddy-trae-hub) | 9 | 2026-12-13 | 2026-12-16 | DeepSeek Harness 渠道中心 · WorkBuddy + Trae 多账号管理、流式性能监控与会话调度 |
| 7 | [kinganyi/dsh-superfish](https://github.com/kinganyi/dsh-superfish) | 6 | 2026-12-16 | 2026-12-17 | 人与 AI 的第二大脑：语料 · 记忆 · 知识库 · 职能进化 · AI 军团项目治理。A second-brain &amp; project-governance plugin for DeepSeek Harness (DSH): persistent memory, corpus, knowledge vault and human-governed AI teams. |
| 8 | [Haozisa/dsh-body](https://github.com/Haozisa/dsh-body) | 4 | 2026-12-16 | 2026-12-16 | 为 DeepSeek Harness（DSH）打造的R18向 SLG 养成插件。支持身体模拟、自主生活、性格成长、轻量记忆、多主题立绘及 dsh-world、QQ-bridge 联动。 |
| 9 | [kuangry/dsh-model-group-fold](https://github.com/kuangry/dsh-model-group-fold) | 4 | 2026-12-02 | 2026-12-17 | Fold provider groups in DeepSeek Harness model picker (Web plugin) |
| 10 | [LinXueyuanStdio/dsh-invest](https://github.com/LinXueyuanStdio/dsh-invest) | 4 | 2026-10-05 | 2026-12-16 | 让 DeepSeek Harness 创造财富 |
| 11 | [anfreshman/dsh-skydive](https://github.com/anfreshman/dsh-skydive) | 3 | 2026-12-17 | 2026-12-17 | ⚡ Ultra-fast Skydive-style Windows desktop computer-use &amp; transparent voice pet plugin for DeepSeek Harness (thinking OFF, streaming micro-actions, 20ms VAD barge-in, &lt;1ms safety brake) |
| 12 | [luckyzhou666/dsh-voiceover](https://github.com/luckyzhou666/dsh-voiceover) | 3 | 2026-12-15 | 2026-12-16 | Codex-style process narration for DeepSeek Harness: enforced visible progress updates, compact execution-chain presentation, and a clean final report. |
| 13 | [wuyuanjiang1/dsh-widget](https://github.com/wuyuanjiang1/dsh-widget) | 3 | 2026-12-11 | 2026-12-17 | 在 DeepSeek Harness 对话里直接画可交互的图：函数曲线、思维导图、电路示意、三维模型。拖滑块、点按钮、转视角，当场变。 |
| 14 | [FYOLU/gravity-radar](https://github.com/FYOLU/gravity-radar) | 2 | 2026-12-17 | 2026-12-17 | Gravity · Context &amp; Plugin Radar — a local planetary orrery for DSH plugin token footprint, tool overlap and context health. |
| 15 | [shalom-lab/dsh-rcoder-ggplot](https://github.com/shalom-lab/dsh-rcoder-ggplot) | 2 | 2026-12-11 | 2026-12-17 | Rcoder 作图：DeepSeek Harness（DSH）的 AI R语言绘图插件，用 ggplot2 复刻科研图表。 AI-powered R plotting for DeepSeek Harness. Recreate research figures with ggplot2. |
| 16 | [SquareDance166123/dsh-mimic](https://github.com/SquareDance166123/dsh-mimic) | 2 | 2026-12-02 | 2026-12-17 | DSH 客户端模拟插件：为供应商配置 Claude Code / Codex / Antigravity 客户端身份 |
| 17 | [wwdok/DSH_clipboard](https://github.com/wwdok/DSH_clipboard) | 2 | 2026-12-17 | 2026-12-17 | A Deepseek Harness plugin of clipboard history manager |
| 18 | [123passenger321/dsh-project-agent](https://github.com/123passenger321/dsh-project-agent) | 1 | 2026-12-17 | 2026-12-17 | DSH 项目总管 agent + 自写自动化工作台插件 + 代码评审 Windows 修复 |
| 19 | [16moonrise/dsh-theme-antigravity](https://github.com/16moonrise/dsh-theme-antigravity) | 1 | 2026-12-17 | 2026-12-17 | Antigravity Dark theme skin for DeepSeek Harness Desktop |
| 20 | [abckfc4/dsh-memory-tracks](https://github.com/abckfc4/dsh-memory-tracks) | 1 | 2026-12-14 | 2026-12-17 | Local-first durable memory tracks for DSH: raw transcripts, facts with provenance, recall, diary, and optional semantic search. |
| 21 | [ADgirmy/dsh-chatlike](https://github.com/ADgirmy/dsh-chatlike) | 1 | 2026-12-17 | 2026-12-17 | 在 DeepSeek Harness 中获得接近 DeepSeek Chat 的对话体验：同一会话内编辑、重新生成、切换、隐藏或删除提问/回答版本。 |
| 22 | [Albert-Li-Sz/dsh-tamio](https://github.com/Albert-Li-Sz/dsh-tamio) | 1 | 2026-12-17 | 2026-12-17 | 一个 DeepSeek Harness 的 Tamio 管理插件。 |
| 23 | [awaYFawa/dsh-fastboot](https://github.com/awaYFawa/dsh-fastboot) | 1 | 2026-12-17 | 2026-12-17 | Cold-start and plugin-read optimizer for DeepSeek Harness Desktop (in-place ASAR patches, L1/L2 V8 disk cache, lossless revert) |
| 24 | [Cbdlll/dsh-sessionzero](https://github.com/Cbdlll/dsh-sessionzero) | 1 | 2026-12-17 | 2026-12-17 | SessionZero — Every Session. Zero Clutter. DSH plugin for DSH 0.3.0-rc.3. |
| 25 | [CheeseAgent/dsh-whale-office](https://github.com/CheeseAgent/dsh-whale-office) | 1 | 2026-12-17 | 2026-12-17 | DSH（DeepSeek Harness）无边框像素鲸鱼办公室桌宠：六工位实时会话状态、旋转椅、8 顶会话专属帽子（逐帧跟头）、子代理小鲸鱼、动态显示器、滑动玻璃门与自动节日主题（圣诞/春节/万圣节）。 \| Borderless pixel-art whale-office desktop pet for DeepSeek Harness on Windows. |
| 26 | [civen-cn/dsh-skydive](https://github.com/civen-cn/dsh-skydive) | 1 | 2026-12-16 | 2026-12-16 | DSH voice phone plugin: interruptible main agent + background worker subagents (Windows) |
| 27 | [DrizzleGig/agent-beat](https://github.com/DrizzleGig/agent-beat) | 1 | 2026-12-15 | 2026-12-16 | Local decision history, human review and risk-based checks for AI agents. |
| 28 | [DshWorkspace/dsh-firefox-shimmer](https://github.com/DshWorkspace/dsh-firefox-shimmer) | 1 | 2026-11-24 | 2026-12-17 | 修复 DSH 在 Firefox 中的文字扫光重影 |
| 29 | [EvenZ2001/dsh-desk](https://github.com/EvenZ2001/dsh-desk) | 1 | 2026-12-17 | 2026-12-17 | DSH 桌面助手 · 划词翻译与追问、Alt+Space 快捷对话、截图问答、Everything 文件搜索 \| Windows desktop companion for DeepSeek Harness |
| 30 | [FashichyMaxire/dsh-batch-operations](https://github.com/FashichyMaxire/dsh-batch-operations) | 1 | 2026-12-17 | 2026-12-17 | Batch update, manage, and maintain DeepSeek Harness plugins from one policy-aware page. |
| 31 | [HPchick/dsh-dedicated-autocompressor](https://github.com/HPchick/dsh-dedicated-autocompressor) | 1 | 2026-12-17 | 2026-12-17 | Automatic context compression and editable summaries for DeepSeek Harness |
| 32 | [HuanYuOWQ/dsh-live-task-progress](https://github.com/HuanYuOWQ/dsh-live-task-progress) | 1 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 插件：输入框上方显示长任务进度、ETA、输出与停止控制，并带实测进度的 download_file 下载工具。 |
| 33 | [ki11a-Conton/dsh-remote-control](https://github.com/ki11a-Conton/dsh-remote-control) | 1 | 2026-12-17 | 2026-12-17 | Self-hosted phone remote control for DSH Desktop: Rust HTTP/WS reverse proxy, QR/one-time-link pairing, optional SSH tunnel supervisor. |
| 34 | [lilcandi/dsh-any-background-plus](https://github.com/lilcandi/dsh-any-background-plus) | 1 | 2026-09-28 | 2026-12-17 | Enhanced fork of dsh-any-background: dual-lane wallpaper (one picture down each side, clear of the centre column) + one folder per side dsh-any-background 的增强分支：左右双图轮播（避开中间会话区）+ 左右各一个文件夹 |
| 35 | [lilcandi/dsh-continue-button](https://github.com/lilcandi/dsh-continue-button) | 1 | 2026-10-16 | 2026-12-17 | A continue button beside the composer send key in the DSH Web GUI: one click sends an interruption-aware continuation prompt so an interrupted task picks up where it stopped. |
| 36 | [lilcandi/dsh-music-on](https://github.com/lilcandi/dsh-music-on) | 1 | 2026-10-18 | 2026-12-17 | A music dock for the DSH Web GUI: draggable bottom-right player, live spectrum in six styles and seven colour themes, drag-and-drop local audio, and Bilibili / NetEase Cloud Music / QQ Music playlist links. |
| 37 | [liuwenjie74/dsh-codebuddy-cli](https://github.com/liuwenjie74/dsh-codebuddy-cli) | 1 | 2026-11-15 | 2026-12-16 | DSH（DeepSeek Harness）双区统一插件：一个入口接入官方 CodeBuddy CLI 国内版（codebuddy-cli-cn）与国际版（codebuddy-cli-intl），支持双区完全隔离、多账号管理与额度轮换、Token 用量看板及本地诊断日志；DSH 负责会话与工具执行。 |
| 38 | [Luo16-MIKU/dsh-startup-screen-miku](https://github.com/Luo16-MIKU/dsh-startup-screen-miku) | 1 | 2026-12-17 | 2026-12-17 | Miku Edition: independent DeepSeek Harness startup animation plugin with holographic vinyl finale, Miku RVC voice and live preview workbench. |
| 39 | [m8f1m8f1/dsh-host-selfresume](https://github.com/m8f1m8f1/dsh-host-selfresume) | 1 | 2026-12-16 | 2026-12-17 | Post-restart resume plugin for DeepSeek Harness — consumes a continue-contract after host relaunch and injects the resume prompt into the target session |
| 40 | [masic123/dsh-sidebar-balance](https://github.com/masic123/dsh-sidebar-balance) | 1 | 2026-12-17 | 2026-12-17 | DeepSeek Harness UI plugin: shows your DeepSeek account balance at the right end of the left sidebar account row. |
| 41 | [mingren8888/dsh-idea-board](https://github.com/mingren8888/dsh-idea-board) | 1 | 2026-12-17 | 2026-12-17 | ideas need to be done |
| 42 | [MVennn/dsh-workflow-gate](https://github.com/MVennn/dsh-workflow-gate) | 1 | 2026-12-15 | 2026-12-17 | DSH 三段式工作流门面：开工复述、进度句、最终答复 |
| 43 | [nineone-spirits/dsh-purge-delete](https://github.com/nineone-spirits/dsh-purge-delete) | 1 | 2026-12-17 | 2026-12-17 | DSH 彻底删除插件：可恢复删除（会话进插件暂存区 7 天，工作区文件夹进 Windows 系统回收站），支持自定义暂存区位置与 /purge-delete 命令 |
| 44 | [nobugd/dsh-project-workbench](https://github.com/nobugd/dsh-project-workbench) | 1 | 2026-08-22 | 2026-12-17 | DeepSeek Harness Web 本地项目工作台：按项目、需求组和会话管理原生对话，并以渐进式共享记忆自动衔接组内上下文。  Local DeepSeek Harness Web plugin that organizes native conversations by project and requirement group, with progressive shared memory automatically carried into each group conversation. |
| 45 | [nzyaltair/dsh-custom-theme](https://github.com/nzyaltair/dsh-custom-theme) | 1 | 2026-12-17 | 2026-12-17 | DeepSeek Harness (DSH) 自定义主题工作室插件：内置 4 套初始壁纸，支持多方案库、定时轮换、6 种平铺构图、定向遮罩、毛玻璃与单方案独立覆写。 |
| 46 | [pfeak/dsh-netloss](https://github.com/pfeak/dsh-netloss) | 1 | 2026-12-17 | 2026-12-17 | Resident packet-loss pill above the DSH chat composer: samples up to four targets with the system ping and shows loss rate plus average RTT.DSH 丢包监测组件：通过系统 ping 命令对最多四个目标进行采样，并显示丢包率及平均往返时延 (RTT)。 |
| 47 | [PotatoTed/dsh-login-qr](https://github.com/PotatoTed/dsh-login-qr) | 1 | 2026-12-07 | 2026-12-17 | Deprecated: superseded by the built-in Remote Connection in DSH 0.3.0-rc.2+ (Settings -&gt; Remote Connection) |
| 48 | [Rafistiev/dsh-skin-groups](https://github.com/Rafistiev/dsh-skin-groups) | 1 | 2026-12-17 | 2026-12-17 | DeepSeek Harness skin groups: backgrounds, portraits, branding and scheduled greetings |
| 49 | [Ruffianjiang/dsh-session-system-monitor](https://github.com/Ruffianjiang/dsh-session-system-monitor) | 1 | 2026-12-17 | 2026-12-17 | dsh-plugin |
| 50 | [ryxtq/dsh-approval-zh](https://github.com/ryxtq/dsh-approval-zh) | 1 | 2026-12-17 | 2026-12-17 | Translate the explanation line of DeepSeek Harness approval prompts into Chinese before the card renders. |
| 51 | [ryxtq/dsh-lone-surrogate-guard](https://github.com/ryxtq/dsh-lone-surrogate-guard) | 1 | 2026-12-17 | 2026-12-17 | Deny tool calls that would decode binary files as UTF-16LE and emit lone UTF-16 surrogates, and sanitize lone surrogates in tool results before they poison the session. |
| 52 | [simonhuang1986/dsh-commandcode-go-1216](https://github.com/simonhuang1986/dsh-commandcode-go-1216) | 1 | 2026-12-16 | 2026-12-17 | dsh-plugin |
| 53 | [su-jiner/dsh-yuyuan-m](https://github.com/su-jiner/dsh-yuyuan-m) | 1 | 2026-10-23 | 2026-12-17 | Metasteer Host (dsh-yuyuan-m) — cross-platform DeepSeek Harness host plugin with LAN-first access, five remote channels, chunked P2P relay, unified QR pairing, and iPhone/iPad/Apple Watch/Android/HarmonyOS companions. |
| 54 | [weishenmeqibuliaoming/dsh-everything-http](https://github.com/weishenmeqibuliaoming/dsh-everything-http) | 1 | 2026-12-17 | 2026-12-17 | Everything-backed local file-name search for DeepSeek Harness (DSH): everything_search + everything_status, isolated auto-started Everything HTTP server. |
| 55 | [Woshidawenxi/always-on](https://github.com/Woshidawenxi/always-on) | 1 | 2026-12-14 | 2026-12-17 | Local-first task queue for Codex CLI and AI coding agents. Run ready tasks in order, keep independent work moving while you answer questions, and track progress on a local SQLite dashboard. 中英双语 · PolyForm Noncommercial 1.0.0 |
| 56 | [yishang1234/dsh-frostfall](https://github.com/yishang1234/dsh-frostfall) | 1 | 2026-12-17 | 2026-12-17 | 雪落霜生（Frostfall）— 给 DSH 输入框一场会呼吸的雪：积雪随上下文变厚，霜花随草稿融化，敲字扬起雪粉。 |
| 57 | [ziyingzhishang/dsh-codex-style](https://github.com/ziyingzhishang/dsh-codex-style) | 1 | 2026-12-07 | 2026-12-17 | A DeepSeek Harness (DSH) UI theme plugin: swaps the default interface for a restrained, clean Codex-like warm look — a rice-paper canvas, white cards, hairline warm borders, a left icon rail, plus a four-tab appearance settings page where every change applies instantly. |
| 58 | [ziyingzhishang/dsh-super-mode](https://github.com/ziyingzhishang/dsh-super-mode) | 1 | 2026-12-14 | 2026-12-17 | A self-disciplined ledger and advisory checks for long, single-user tasks in DeepSeek Harness.  |
| 59 | [zongmanqiu/dsh-plugins](https://github.com/zongmanqiu/dsh-plugins) | 1 | 2026-12-17 | 2026-12-17 | DeepSeek Harness（DSH）社区插件合集：聊天区自动最大宽度等。 |
| 60 | [1743561/dsh-plugin-1214-enhancer](https://github.com/1743561/dsh-plugin-1214-enhancer) | 0 | 2026-12-16 | 2026-12-17 | 1214: DSH capability orchestration, verification, code/idea library and weekly harvest plugin |
| 61 | [1770383342/dsh-expand-thinking](https://github.com/1770383342/dsh-expand-thinking) | 0 | 2026-12-17 | 2026-12-17 | DSH bundle: opens every Chat Think row by default so reasoning is readable without a click. |
| 62 | [1770383342/dsh-reasoning-language-cn](https://github.com/1770383342/dsh-reasoning-language-cn) | 0 | 2026-12-17 | 2026-12-17 | DSH bundle: keeps model reasoning in Simplified Chinese with a session-wide prompt instruction and mid-session drift reminders. |
| 63 | [329604421/dsh-goodluck](https://github.com/329604421/dsh-goodluck) | 0 | 2026-12-17 | 2026-12-17 | 好运夹 goodluck+：DSH 里的纯本地双色球 / 大乐透购彩台账，拍照识别、开奖同步与号码推荐通过新会话交给 Agent。 |
| 64 | [3wz/dsh-workspace-filter](https://github.com/3wz/dsh-workspace-filter) | 0 | 2026-12-17 | 2026-12-17 | DSH 侧边栏工作区筛选插件：单列表按工作区多选过滤，工作区列表可拖动排序并同步到按工作区分组 |
| 65 | [3wz/dsh-zh-thinking-prompt](https://github.com/3wz/dsh-zh-thinking-prompt) | 0 | 2026-12-17 | 2026-12-17 | DSH 全局 System Prompt 段插件：要求模型全程使用简体中文思考 |
| 66 | [7kax/dsh-event-hooks](https://github.com/7kax/dsh-event-hooks) | 0 | 2026-12-17 | 2026-12-17 | DSH plugin for event-driven automation: notifications, webhooks, shell commands, and composable presets. |
| 67 | [822515939/dsh-webdav-backup](https://github.com/822515939/dsh-webdav-backup) | 0 | 2026-12-16 | 2026-12-17 | Back up and restore DeepSeek Harness settings, keybindings and installed plugins through your own WebDAV server, with encrypted versioned archives and validation before restore. |
| 68 | [AAAleila2026/dsh-balance-info](https://github.com/AAAleila2026/dsh-balance-info) | 0 | 2026-12-17 | 2026-12-17 | Minimal DeepSeek Harness sidebar readout: current peak/off-peak window, next switch time, and DeepSeek account balance with auto and click refresh. |
| 69 | [Aana11/codex-dsh-bridge](https://github.com/Aana11/codex-dsh-bridge) | 0 | 2026-12-17 | 2026-12-17 | Lightweight Codex-to-DSH bridge with explicit model selection, asynchronous task delegation, and session management. |
| 70 | [abc1317679842-ui/context-window-control](https://github.com/abc1317679842-ui/context-window-control) | 0 | 2026-12-17 | 2026-12-17 | DSH 上下文上限管控：给所有模型自定义上下文上限，档位一键切换，到限自动压缩，保持模型性能优势区间。个人自用，随缘分享。 |
| 71 | [AbelKeithsun/dsh-subagent-model-info](https://github.com/AbelKeithsun/dsh-subagent-model-info) | 0 | 2026-12-17 | 2026-12-17 | DSH Session panel subagent model info: show provider, model and reasoning effort |
| 72 | [ABI-ZTROS/Make-Big-Fish-Great-Again](https://github.com/ABI-ZTROS/Make-Big-Fish-Great-Again) | 0 | 2026-12-15 | 2026-12-16 | Make Big Fish Great Again - 7 token gears + real-time CoT brakes for DeepSeek Harness. Zero dependencies. |
| 73 | [ABK3528/dsh-projects](https://github.com/ABK3528/dsh-projects) | 0 | 2026-12-17 | 2026-12-17 | Claude-style Projects for DeepSeek Harness (DSH): project instructions, files, memory and threads |
| 74 | [adamcjm/dsh-workbuddy-sky-theme](https://github.com/adamcjm/dsh-workbuddy-sky-theme) | 0 | 2026-12-17 | 2026-12-17 | WorkBuddy 5.13.1 sky-blue light / deep-slate dark theme for DeepSeek Harness (158 color tokens) |
| 75 | [adogecheems/dsh-image-annotate](https://github.com/adogecheems/dsh-image-annotate) | 0 | 2026-12-17 | 2026-12-17 | DSH 图片标注插件：点击输入框里的图片缩略图即可圈画，点「应用」替换回草稿。Annotate draft images in the DeepSeek Harness composer. |
| 76 | [ae-Karina-aespa/dsh-tool-optimizer](https://github.com/ae-Karina-aespa/dsh-tool-optimizer) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness 工具调用 Token 优化器 + 令牌审计分析报告 |
| 77 | [aikesliu/dsh-feishu-msg-picker](https://github.com/aikesliu/dsh-feishu-msg-picker) | 0 | 2026-12-17 | 2026-12-17 | Feishu message picker for DeepSeek Harness: browse chats, read history, quote messages into the composer via lark-cli. |
| 78 | [aircwt/dsh-session-cleaner](https://github.com/aircwt/dsh-session-cleaner) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness (DSH) 会话清理增强面板：在左侧导航栏【插件】下方提供独立面板，支持批量删除、分页、已归档会话恢复与子智能体层级清理。 |
| 79 | [Aixineiar/dsh-session-archive](https://github.com/Aixineiar/dsh-session-archive) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin: manage archived sessions with bulk archive/unarchive, safe deletion and footprint preview, body search, cache repair, and idle cleanup. |
| 80 | [Aixineiar/dsh-subagent-doubao](https://github.com/Aixineiar/dsh-subagent-doubao) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin: Doubao CLI as a persistent, bidirectional peer agent over ACP, with MCP bridge tools, session recovery, model discovery, and concurrency limits. |
| 81 | [Aixineiar/dsh-usage-quota](https://github.com/Aixineiar/dsh-usage-quota) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin: token usage per model and session, with price schedules, cost estimates, activity heatmaps, and archived-usage recovery. |
| 82 | [Aixineiar/math-lecture-panel](https://github.com/Aixineiar/math-lecture-panel) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin and build pipeline for 15 self-contained calculus lecture handouts: reader, cross-lecture lookup, examples, wrongbook, bookmarks, and progress. |
| 83 | [ajajdgsjajwf-wq/dsh-android-root-shell](https://github.com/ajajdgsjajwf-wq/dsh-android-root-shell) | 0 | 2026-12-15 | 2026-12-16 | DSH Cordis plugin: a persistent, reviewed Android root channel for AI, with A-channel auto-deploy, strict/loose/none review, brick and payment guards. |
| 84 | [ajcaldeira/dsh-cheaperinference](https://github.com/ajcaldeira/dsh-cheaperinference) | 0 | 2026-12-17 | 2026-12-17 | Cheaper Inference model provider, image generation tool, and cost estimate for DeepSeek Harness. |
| 85 | [Alexfoohao/dsh-silent-capture](https://github.com/Alexfoohao/dsh-silent-capture) | 0 | 2026-12-07 | 2026-12-16 | DSH plugin: real rendered screenshots without taking the foreground - headless browser for web pages, hidden Electron windows, off-screen Qt/native, each with a foreground self-check. |
| 86 | [Alphayellowcat/dsh-audio-player](https://github.com/Alphayellowcat/dsh-audio-player) | 0 | 2026-12-16 | 2026-12-17 | DeepSeek Harness audio/video player plugin: inline MP3 cards, right-sidebar audio and MP4/WebM preview, seekable playback. |
| 87 | [Ambulr/dsh-soda-outbound-guard](https://github.com/Ambulr/dsh-soda-outbound-guard) | 0 | 2026-12-17 | 2026-12-17 | Outbound text guard for DeepSeek Harness: last-line block for banned phrases at the send layer (shadow or enforce) with a QQ bot sender patch. |
| 88 | [Ambulr/dsh-soda-wrap-up](https://github.com/Ambulr/dsh-soda-wrap-up) | 0 | 2026-12-17 | 2026-12-17 | Wrap-up status capsule for DeepSeek Harness: progress, result and failure of a wrap-up state file in the session header and sidebar. |
| 89 | [anodsvsing/dsh-grouped-workspaces](https://github.com/anodsvsing/dsh-grouped-workspaces) | 0 | 2026-12-17 | 2026-12-17 | DSH plugin: grouped workspaces, pinned workspaces, shortcuts |
| 90 | [AstraCompute/dsh-plugins](https://github.com/AstraCompute/dsh-plugins) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness (DSH) 插件合集：Agent 预设、输入框增强、团队模型；每个子目录都是可直接安装的自包含 bundle。Self-contained DSH plugin bundles under presets/ composer/ teams/, installable by subdirectory or per-plugin branch. |
| 91 | [AstraCompute/dsh-team-model](https://github.com/AstraCompute/dsh-team-model) | 0 | 2026-12-17 | 2026-12-17 | Team model, per-type teammate routing and team size for DeepSeek Harness Agent Teams · 设置 › 团队模型：团队默认模型、类型分流、成员上限、自动压缩阈值 |
| 92 | [AstraCompute/dsh-theme-admech](https://github.com/AstraCompute/dsh-theme-admech) | 0 | 2026-12-17 | 2026-12-17 | Forge-Cathedral tech-gothic theme for DeepSeek Harness. Unofficial fan-made skin, original SVG art, provided gear-skull emblem. 机械神教 · 铸炉圣殿 DSH 外观插件。 |
| 93 | [awecsfgvs/dsh-relay-dispatch](https://github.com/awecsfgvs/dsh-relay-dispatch) | 0 | 2026-12-13 | 2026-12-17 | Relay dispatch bar for DeepSeek Harness: ordered leader/worker model routes across API relays, one click to start a conversation on the first station that answers. |
| 94 | [awecsfgvs/dsh-zanao-market](https://github.com/awecsfgvs/dsh-zanao-market) | 0 | 2026-10-30 | 2026-12-17 | DSH 插件 · 刷赞噢校园集市：读帖挑重点写日报，回帖默认只落草稿（autoReply 默认关，五道硬闸） |
| 95 | [axuan-1314/dsh-archive-manager](https://github.com/axuan-1314/dsh-archive-manager) | 0 | 2026-12-09 | 2026-12-17 | DeepSeek Harness 归档管理插件：归档列表、搜索、恢复、回收站与孤儿记录清理。 |
| 96 | [axuan-1314/dsh-tray-bridge](https://github.com/axuan-1314/dsh-tray-bridge) | 0 | 2026-12-17 | 2026-12-17 | 为 DeepSeek Harness 桌面版系统托盘提供新建会话、浏览器打开与重启快捷操作，并包含按需网页版服务与网页版插件兼容模块。 |
| 97 | [badnng/dsh-AgySwarmPlus](https://github.com/badnng/dsh-AgySwarmPlus) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 的AgySwarm插件，支持独立 Swarm Leader、角色模型配置、两级验收与会话交接。 |
| 98 | [BakaBread/dsh-group-chat](https://github.com/BakaBread/dsh-group-chat) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness (DSH) 群聊面板：成员是真正的 DSH sessions，提供跨会话功能的窗口、接口 |
| 99 | [Betavion/dsh-marklens](https://github.com/Betavion/dsh-marklens) | 0 | 2026-12-17 | 2026-12-17 | 在 DeepSeek Harness 侧栏批注图片，将原图、编号参考图和位置说明导入当前会话草稿。 · Numbered image feedback for DSH Web. |
| 100 | [bigguazi/dsh-qoder-workbench-theme](https://github.com/bigguazi/dsh-qoder-workbench-theme) | 0 | 2026-12-17 | 2026-12-17 | Unofficial Qoder CN 0.6.9 palettes for DeepSeek Harness — Forest, Mint, Bee and Parchment, 132 theme tokens per palette with a sidebar switcher. |
| 101 | [Billshimmer/dsh-next-prompt-suggestion](https://github.com/Billshimmer/dsh-next-prompt-suggestion) | 0 | 2026-12-17 | 2026-12-17 | Evidence-backed next-prompt suggestions for DeepSeek Harness. |
| 102 | [bocai1024/dsh-todo-scheduler](https://github.com/bocai1024/dsh-todo-scheduler) | 0 | 2026-12-17 | 2026-12-17 | A built-in todo panel for DeepSeek Harness with session selection and automatic schedule sync. |
| 103 | [Bswy-shuchi/dsh-github-search](https://github.com/Bswy-shuchi/dsh-github-search) | 0 | 2026-12-17 | 2026-12-17 | Sidebar 'github search' small button: After entering a keyword, it automatically opens a new session, names it, and sends the GitHub search command. |
| 104 | [bwfabw/dsh-desktop-tray-restart](https://github.com/bwfabw/dsh-desktop-tray-restart) | 0 | 2026-12-17 | 2026-12-17 | Adds a Restart DeepSeek Harness item to the Windows tray menu (Desktop 0.3.0-rc.3) and re-applies the patch after the app is restored. |
| 105 | [caichengjie/dsh-jump-latest-answer](https://github.com/caichengjie/dsh-jump-latest-answer) | 0 | 2026-12-17 | 2026-12-17 | DSH 会话右上角提问导航：逐条向上/向下跳转，末尾直达底部。 |
| 106 | [CAOGGL/dsh-audio-input](https://github.com/CAOGGL/dsh-audio-input) | 0 | 2026-12-17 | 2026-12-17 | Native audio input for every audio-capable Responses-format model in DeepSeek Harness: listen_audio, clear_audio, live precision, and PTC support. |
| 107 | [caoyi1455-cy/dsh-live-meeting](https://github.com/caoyi1455-cy/dsh-live-meeting) | 0 | 2026-12-17 | 2026-12-17 | Real-time AI meeting recorder and notes plugin for DeepSeek Harness: live microphone transcription, selectable LLM summaries, timestamped notes, in-meeting Q&amp;A, AI minutes revision, and MD/SRT/WAV export. |
| 108 | [chengshi0213-gif/dsh-context-governor](https://github.com/chengshi0213-gif/dsh-context-governor) | 0 | 2026-11-28 | 2026-12-16 | Zero-dep Node.js working-memory &amp; context governance kernel for DeepSeek Harness: Generational Freezing (89.5% prefix stability), Failed-Attempt Ledger, MVCC asOf, ACT-R, MDL diff &amp; 0.07ms BM25 recall. |
| 109 | [chinleez/astra-skin](https://github.com/chinleez/astra-skin) | 0 | 2026-12-17 | 2026-12-17 | Astra Terminal — a sci-fi skin plugin for DeepSeek Harness: animated holographic navigator, Web Audio sound effects, glitch/ripple/spark effects and idle-calm performance. |
| 110 | [chunnim1/dsh-ai-growth](https://github.com/chunnim1/dsh-ai-growth) | 0 | 2026-12-17 | 2026-12-17 | ???? AI:DSH ????????????? Agent ?????? |
| 111 | [Clint-chan/dsh-meegle-board](https://github.com/Clint-chan/dsh-meegle-board) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 插件：飞书项目（Meegle）个人任务看板 |
| 112 | [cnPauLi/dsh-kexplorer](https://github.com/cnPauLi/dsh-kexplorer) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 侧栏文件管理插件：将当前会话工作区挂载为 KExplorer 文件管理器，支持目录树、文件预览、代码编辑、上传下载、压缩包解压、权限管理和毛玻璃主题；Host API 基于 Node.js，附带 Vue 3 独立预览模式与 Playwright 端到端测试。 |
| 113 | [cnzhihao/dsh-ar-workbench](https://github.com/cnzhihao/dsh-ar-workbench) | 0 | 2026-12-17 | 2026-12-17 | 应收工作台 · DeepSeek Harness 插件：企业培训的合同→定金/尾款应收、每日网银流水配单、该催清单与承诺日提醒、客户欠款一页看清 |
| 114 | [Codyerror/dsh-special-trace-ui](https://github.com/Codyerror/dsh-special-trace-ui) | 0 | 2026-12-17 | 2026-12-17 | Chat-bubble restyle of the DeepSeek Harness trajectory view — expanded thinking, folded tool calls, live timers, and a fluid full-width layout. |
| 115 | [colorsbear/dsh-ssh-ops-bastion](https://github.com/colorsbear/dsh-ssh-ops-bastion) | 0 | 2026-12-17 | 2026-12-17 | dsh-ssh-ops v0.4.16 patched build: keyboard-interactive OTP (MFA) support for bastion hosts |
| 116 | [CrassusX/dsh-update-orchestrator](https://github.com/CrassusX/dsh-update-orchestrator) | 0 | 2026-12-17 | 2026-12-17 | Guarded DSH maintenance flow: market check, serial plugin updates, DSH version check, restart decision. |
| 117 | [Crushlyh/dsh-plugin-task-viz](https://github.com/Crushlyh/dsh-plugin-task-viz) | 0 | 2026-12-17 | 2026-12-17 | Standalone Antigravity-style task execution visualization plugin for DeepSeek Harness (dsh). |
| 118 | [cwycwy31/plugin-usage-monitor](https://github.com/cwycwy31/plugin-usage-monitor) | 0 | 2026-12-17 | 2026-12-17 | Usage, health, uninstall, and LLM-call watchdog for DeepSeek Harness (DSH) plugins: see what is used, slow, or failing; catch token burn, loops and stalls; copy issues for AI. |
| 119 | [cxxdd-dd/dsh-plugin-hourglass](https://github.com/cxxdd-dd/dsh-plugin-hourglass) | 0 | 2026-12-17 | 2026-12-17 | Hourglass: a DeepSeek Harness plugin that pauses model calls during DeepSeek peak hours and resumes automatically off-peak. |
| 120 | [CyrusAurora/dsh-subscriptions-lite](https://github.com/CyrusAurora/dsh-subscriptions-lite) | 0 | 2026-12-16 | 2026-12-16 | Grok, Cursor and OpenCode subscriptions plus free API models as providers, in a plugin for DeepSeek Harness |
| 121 | [czh869452912/dsh-world-engine](https://github.com/czh869452912/dsh-world-engine) | 0 | 2026-12-17 | 2026-12-17 | 面向 DeepSeek Harness 的世界模拟与叙事插件。追踪人物与势力、推演多条世界线，在本地审阅和续写故事。 |
| 122 | [DamonYanglong/dsh-dream-skin](https://github.com/DamonYanglong/dsh-dream-skin) | 0 | 2026-11-16 | 2026-12-17 | DSH Web GUI 皮肤插件：背景图 + 主题色 + scrim + ZIP 导入 |
| 123 | [Dank1ng6667/dsh-team-auto-delegation](https://github.com/Dank1ng6667/dsh-team-auto-delegation) | 0 | 2026-12-17 | 2026-12-17 | Team-scoped subagent delegation guidance and explicit reasoning-effort checks for DeepSeek Harness Agent Teams. |
| 124 | [DDVIP/dsh-sidebar-keep](https://github.com/DDVIP/dsh-sidebar-keep) | 0 | 2026-12-17 | 2026-12-17 | Unpins sidebar panels that are not in your keep list on every page load, so they move into More. |
| 125 | [DDweidong/dsh-conversation-manager](https://github.com/DDweidong/dsh-conversation-manager) | 0 | 2026-12-17 | 2026-12-17 | 把会话整理成主线与旁支，将 AI 回答添加为带可选备注的决策，创建继承所选上下文的记忆会话，并手动压缩上下文。 |
| 126 | [diegosouzacdv/dsh-enhance-prompt](https://github.com/diegosouzacdv/dsh-enhance-prompt) | 0 | 2026-12-10 | 2026-12-17 | Enhance Prompt plugin for DeepSeek Harness - AI-powered prompt enhancement with context grounding |
| 127 | [dinhdev666/dsh-taste](https://github.com/dinhdev666/dsh-taste) | 0 | 2026-12-16 | 2026-12-17 | DSH Taste is a DeepSeek Harness plugin for the taste-skill design skill: the vendored skill and its checkers ship inside the package, Plugin Manager metadata covers every DSH language, and the project's own features grow beside the port. |
| 128 | [dominiklogan/dsh-brilliance-monitor](https://github.com/dominiklogan/dsh-brilliance-monitor) | 0 | 2026-12-17 | 2026-12-17 | Real-time Brilliance / Radiance GPU &amp; LLM telemetry monitor plugin for DeepSeek Harness (floating live pill + expandable dashboard) |
| 129 | [douglarek/dsh-widget-guidelines](https://github.com/douglarek/dsh-widget-guidelines) | 0 | 2026-12-17 | 2026-12-17 | DSH widget_guidelines: reply-inline SVG and sandboxed HTML widgets for DeepSeek Harness |
| 130 | [dqgod/dsh-proxy-switch](https://github.com/dqgod/dsh-proxy-switch) | 0 | 2026-12-16 | 2026-12-16 | 为 DeepSeek Harness 设置自定义 HTTP(S) 代理、直连名单和模型分流，关闭后恢复宿主网络策略。 |
| 131 | [DshWorkspace/dsh-for-codex](https://github.com/DshWorkspace/dsh-for-codex) | 0 | 2026-11-22 | 2026-12-17 | Pure Codex inside Deepseek Harness. |
| 132 | [DshWorkspace/dsh-gestures](https://github.com/DshWorkspace/dsh-gestures) | 0 | 2026-11-24 | 2026-12-17 | 给DSH加上简单的手势（适配手机版/网页宽屏） |
| 133 | [DshWorkspace/dsh-plugin-reinstall](https://github.com/DshWorkspace/dsh-plugin-reinstall) | 0 | 2026-12-16 | 2026-12-17 | 从原本地压缩包重装 DeepSeek Harness Web 插件 |
| 134 | [DshWorkspace/dsh-search-everywhere](https://github.com/DshWorkspace/dsh-search-everywhere) | 0 | 2026-12-16 | 2026-12-17 | DeepSeek Harness Web 全局搜索与键盘导航 |
| 135 | [DshWorkspace/dsh-simplify-path](https://github.com/DshWorkspace/dsh-simplify-path) | 0 | 2026-11-24 | 2026-12-17 | 简化一些文件路径显示 |
| 136 | [DshWorkspace/dsh-terminal-sync](https://github.com/DshWorkspace/dsh-terminal-sync) | 0 | 2026-12-16 | 2026-12-17 | 自动同步 Windows Terminal 的字体和配色到 DeepSeek Harness Web 侧栏终端 |
| 137 | [DshWorkspace/dsh-workspace-pulse](https://github.com/DshWorkspace/dsh-workspace-pulse) | 0 | 2026-11-24 | 2026-12-17 | 显示折叠的工作区内，正在运行中的会话数量 |
| 138 | [dy-hao/dsh-dev-assistant](https://github.com/dy-hao/dsh-dev-assistant) | 0 | 2026-12-17 | 2026-12-17 | 小助 / Dev Assistant: DSH personal developer assistant that turns a plain-language request into tracked tasks and runs them in ordinary DSH sessions. Independent open-source project, not an official DeepSeek/DSH product. |
| 139 | [DYH-Roydan/dsh-sidebar-colors](https://github.com/DYH-Roydan/dsh-sidebar-colors) | 0 | 2026-10-29 | 2026-12-17 | 给 DeepSeek Harness 侧边栏的会话标题与工作区行上色 / Row colors for the DeepSeek Harness sidebar |
| 140 | [ElioChen240/dsh-archived-chats](https://github.com/ElioChen240/dsh-archived-chats) | 0 | 2026-12-17 | 2026-12-17 | Adds an Archived chats settings page and a sidebar Delete chat action to search, unarchive, and permanently delete locally stored DSH conversations. |
| 141 | [Error404NotFound1/Window-zoom-DSH](https://github.com/Error404NotFound1/Window-zoom-DSH) | 0 | 2026-12-17 | 2026-12-17 | 一个针对deepseek harness的界面放大缩小工具 |
| 142 | [ethanweave/dsh-dual-mode](https://github.com/ethanweave/dsh-dual-mode) | 0 | 2026-12-17 | 2026-12-17 | Chat / Work dual-mode plugin for DeepSeek Harness Desktop with the official DeepSeek web app in a native Browser Guest. |
| 143 | [fanpaisk/dsh-quote-jump](https://github.com/fanpaisk/dsh-quote-jump) | 0 | 2026-12-17 | 2026-12-17 | Click a quote in the DSH composer to jump back to its source message and highlight only the quoted text. |
| 144 | [Fantasymax/dsh-worth-knowing](https://github.com/Fantasymax/dsh-worth-knowing) | 0 | 2026-12-17 | 2026-12-17 | Quiet side observer plugin for DeepSeek Harness (DSH): shows a short note above the composer when something is worth knowing. |
| 145 | [fengjiehzi/dsh-recycle-bin](https://github.com/fengjiehzi/dsh-recycle-bin) | 0 | 2026-12-17 | 2026-12-17 | 回收站：DeepSeek Harness 会话与工作区可恢复删除插件，支持按项目/批次恢复、只读历史与主动彻底删除。 |
| 146 | [fengjiehzi/dsh-skills-repo](https://github.com/fengjiehzi/dsh-skills-repo) | 0 | 2026-12-17 | 2026-12-17 | 技能档案库：DeepSeek Harness 左侧栏的 3D 技能书架，支持分类筛选、搜索、详情阅读、启用开关和加入新会话。 |
| 147 | [fengyang86/dsh-byplay](https://github.com/fengyang86/dsh-byplay) | 0 | 2026-12-17 | 2026-12-17 | Byplay (侧聊): right-sidebar side conversations and agent session orchestration tools for DeepSeek Harness (DSH). |
| 148 | [ffkk520/dsh-auto-watch](https://github.com/ffkk520/dsh-auto-watch) | 0 | 2026-12-17 | 2026-12-17 | Unattended auto-watch for DeepSeek Harness sessions: auto-retry, backup models, card policy and audit trail. |
| 149 | [Flyvhidbwo/LocalRDP-MCP](https://github.com/Flyvhidbwo/LocalRDP-MCP) | 0 | 2026-12-17 | 2026-12-17 | 让 AI 在 Windows 后台子桌面里操作应用，把主桌面的鼠标和焦点留给你。A local Windows MCP server for background desktop automation with DeepSeek Harness, Codex and Claude Code. |
| 150 | [flyx1412/dsh-watermark-ai](https://github.com/flyx1412/dsh-watermark-ai) | 0 | 2026-12-17 | 2026-12-17 | DSH image watermark repair panel: editable stroke masks, local LaMa backend, original-size PNG export. |
| 151 | [FrozMN/dsh-isthat-TRUE](https://github.com/FrozMN/dsh-isthat-TRUE) | 0 | 2026-12-17 | 2026-12-17 | Quick fact-check composer for DeepSeek Harness: paste text, a web link, or images and send a wrapped fact-check prompt. |
| 152 | [fyx123fyx/dsh-restart-button](https://github.com/fyx123fyx/dsh-restart-button) | 0 | 2026-12-17 | 2026-12-17 | One-click client restart button for DSH Desktop on Windows. Backs up the current session, quits and relaunches the whole client on the default page. |
| 153 | [GADCA/dsh-speakdive](https://github.com/GADCA/dsh-speakdive) | 0 | 2026-12-15 | 2026-12-16 | dsh-speakdive — Windows always-on voice computer-use assistant: local wake word + DeepSeek Harness CUA + Edge-TTS replies. (community, MIT) |
| 154 | [Gauss-long/dsh-chat-cleaner](https://github.com/Gauss-long/dsh-chat-cleaner) | 0 | 2026-12-15 | 2026-12-16 | A conversation cleaner for deepseekharness(一个DSH的对话删除插件) |
| 155 | [geniusbabyboyrobot-lab/dsh-auto-proxy](https://github.com/geniusbabyboyrobot-lab/dsh-auto-proxy) | 0 | 2026-12-17 | 2026-12-17 | DSH plugin: registers an auto-proxy skill that tests direct connectivity, starts local Clash Verge when needed, and scopes proxy environment variables to the current command. |
| 156 | [Genshinbro101/dsh-Real-time-interaction](https://github.com/Genshinbro101/dsh-Real-time-interaction) | 0 | 2026-12-15 | 2026-12-17 | dsh-Real-time interaction — 可实时触碰/对话的网页 3D 角色插件（three.js + VRM） |
| 157 | [gifts1912/ArchLens](https://github.com/gifts1912/ArchLens) | 0 | 2026-12-16 | 2026-12-16 | Codebase graph, dependency graph &amp; impact analysis plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 代码依赖图与改动影响分析插件：see callers, routes and tests a refactor affects; find circular dependencies. TypeScript, JavaScript, Python, Go &amp; Rust. Runs locally. |
| 158 | [gifts1912/citation-reference-checker-citeproof](https://github.com/gifts1912/citation-reference-checker-citeproof) | 0 | 2026-12-16 | 2026-12-16 | Citation &amp; reference checker plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 参考文献核查与虚假引用检查插件：look up every reference in Crossref, OpenAlex and Semantic Scholar, match DOI, title, author and year, flag retracted or missing ones. |
| 159 | [gifts1912/ClaimDiff](https://github.com/gifts1912/ClaimDiff) | 0 | 2026-12-04 | 2026-12-17 | Git diff review, AI code review &amp; split commit plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness AI代码审查与Git拆分提交插件：group git diffs by feature, flag claims with no code and silent edits, then commit or revert one feature at a time. Runs locally. |
| 160 | [gifts1912/exam-paper-quiz-builder-exampress](https://github.com/gifts1912/exam-paper-quiz-builder-exampress) | 0 | 2026-12-16 | 2026-12-16 | Exam paper maker &amp; quiz builder plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 试卷排版与题库组卷插件：pick questions from your own bank, lay out an A3 two-column Word paper with answer page and blueprint table. Runs locally. |
| 161 | [gifts1912/grade-analysis-student-comments-gradenote](https://github.com/gifts1912/grade-analysis-student-comments-gradenote) | 0 | 2026-12-16 | 2026-12-16 | Grade analysis &amp; student comments plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 成绩分析与学生评语生成插件：averages, pass rates, score bands and progress from an Excel score sheet, plus a drafted comment per student. The model never sees names. |
| 162 | [gifts1912/InkMap](https://github.com/gifts1912/InkMap) | 0 | 2026-11-28 | 2026-12-17 | Markdown mindmap &amp; Mermaid flowchart plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude. DeepSeek Harness 思维导图插件：turn AI Markdown (.md) into an editable mind map &amp; logic chart (Markmap alternative), edit tables &amp; diagrams on canvas, paste images to .assets/. Files stay on your computer. |
| 163 | [gifts1912/invoice-duplicate-expense-report-invosift](https://github.com/gifts1912/invoice-duplicate-expense-report-invosift) | 0 | 2026-12-16 | 2026-12-16 | Duplicate invoice check &amp; expense report plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 电子发票查重与报销表插件：read Chinese e-invoices in PDF, OFD and XML, flag duplicate claims, fill your company's Excel expense template. Parsed locally. |
| 164 | [gifts1912/KeepFix](https://github.com/gifts1912/KeepFix) | 0 | 2026-12-04 | 2026-12-17 | AI refactor &amp; regression guard plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness AI代码重构防回归插件：mine surviving bug fixes from Git history, warn the agent before edits, flag fixes a refactor deleted or reordered. Runs locally. |
| 165 | [gifts1912/PactPulse](https://github.com/gifts1912/PactPulse) | 0 | 2026-12-16 | 2026-12-16 | API contract drift, OpenAPI &amp; mock server plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 接口调试与前后端联调插件：compare backend routes, OpenAPI 3.x specs and frontend calls, send .http and SSE requests, run a 127.0.0.1 mock server. |
| 166 | [gifts1912/payslip-payroll-split-payslice](https://github.com/gifts1912/payslip-payroll-split-payslice) | 0 | 2026-12-16 | 2026-12-16 | Payslip generator &amp; payroll split plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 工资条拆分与工资表加密插件：split an Excel payroll sheet into one password-protected payslip per employee and check totals. Salary data is never sent to the AI. |
| 167 | [gifts1912/SchemaDock](https://github.com/gifts1912/SchemaDock) | 0 | 2026-12-16 | 2026-12-16 | ER diagram &amp; SQL migration risk plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 数据库ER图与SQL迁移风险检查插件：draw ER diagrams from SQL, Prisma or Drizzle, score migrations, dry-run SQL in a SQLite sandbox, make seed data. Runs locally. |
| 168 | [gifts1912/SheetForge](https://github.com/gifts1912/SheetForge) | 0 | 2026-12-16 | 2026-12-16 | Excel data cleaning &amp; pivot table plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness Excel数据清洗与数据透视表插件：dedupe, fill and filter CSV, JSONL and .xlsx, join tables with sum checks, export Excel formulas or SVG charts. Runs locally. |
| 169 | [gifts1912/shenlun-essay-grading-scorelens](https://github.com/gifts1912/shenlun-essay-grading-scorelens) | 0 | 2026-12-16 | 2026-12-16 | Shenlun essay grading plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 申论批改与采分点分析插件：extract scoring points from the materials, mark hits, partial hits and misses, comment in Word. Reference scoring for China's civil service exam. |
| 170 | [gifts1912/WarmPass](https://github.com/gifts1912/WarmPass) | 0 | 2026-12-04 | 2026-12-17 | AI chat history &amp; session handoff plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 对话历史续聊与会话迁移插件：resume sessions from Claude Code, Codex, Cursor, VS Code or Antigravity in a local context capsule under 1,500 tokens. |
| 171 | [gifts1912/wechat-markdown-article-format-welayout](https://github.com/gifts1912/wechat-markdown-article-format-welayout) | 0 | 2026-12-16 | 2026-12-16 | WeChat article format &amp; Markdown plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 公众号排版与Markdown转公众号插件：turn Markdown or Word into WeChat Official Account HTML with inline styles, preview, then copy in one click. |
| 172 | [gifts1912/WireDag](https://github.com/gifts1912/WireDag) | 0 | 2026-12-04 | 2026-12-17 | Visual data pipeline &amp; DAG workflow plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 可视化工作流与数据管道插件：wire SQL, Python, C++, Rust, Go and Shell scripts into one pipeline, rerun only affected steps, compare A/B variants. Runs locally. |
| 173 | [glimmer-hey/skill-center](https://github.com/glimmer-hey/skill-center) | 0 | 2026-12-15 | 2026-12-17 | 技能中心：内置 69 个本地化 open-pstack 技能的 DeepSeek Harness 可视化技能管理插件 |
| 174 | [guicaiyue/dsh-plugins](https://github.com/guicaiyue/dsh-plugins) | 0 | 2026-12-17 | 2026-12-17 | Monorepo for guicaiyue's DeepSeek Harness plugins: dsh-leftpanel, dsh-context-domains, dsh-archify-projects |
| 175 | [guiyuan77/dsh-todo](https://github.com/guiyuan77/dsh-todo) | 0 | 2026-12-17 | 2026-12-17 | 所有工作区共用一份待办和记事的轻量悬浮窗：支持全文预览、就地编辑、拖动缩放并记住位置、亮暗主题与实时刷新，内置 workspace_board 工具，零运行时依赖、无需构建。 |
| 176 | [guojun-wu/dsh-round-cost-meter](https://github.com/guojun-wu/dsh-round-cost-meter) | 0 | 2026-12-17 | 2026-12-17 | Token cost meter for DeepSeek Harness: a compact CNY/USD amount under the composer, with per-round and session-total costs rounded to cents. |
| 177 | [GuyeQiuchen/dsh-whale-eye](https://github.com/GuyeQiuchen/dsh-whale-eye) | 0 | 2026-12-17 | 2026-12-17 | Projectable screen capture, precise clicks and continuous capture for DeepSeek Harness |
| 178 | [Haoming0311/dsh-deferred-approvals](https://github.com/Haoming0311/dsh-deferred-approvals) | 0 | 2026-12-16 | 2026-12-16 | Non-blocking interactions for DeepSeek Harness: approval requests park as pending items while the model keeps working, and ask_user_question runs in timed mode so a question never blocks the turn. |
| 179 | [hcw312/dsh-ocean-wave-theme](https://github.com/hcw312/dsh-ocean-wave-theme) | 0 | 2026-12-17 | 2026-12-17 | Unofficial community ocean theme for DSH Web: breathing whale, live sea and ripples, acrylic glass UI and a wave-speed reasoning-effort slider. |
| 180 | [hework1110/dsh-github-h](https://github.com/hework1110/dsh-github-h) | 0 | 2026-12-17 | 2026-12-17 | DSH 右侧栏 GitHub 工作台：Personal Access Token 连接，查看并操作仓库的 Issues / Pull requests / Actions（可新建 Issue、评论、关闭/重开、合并 PR、重跑/取消 Actions）。 |
| 181 | [heyichun1/DeepSeek-splash](https://github.com/heyichun1/DeepSeek-splash) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 4-second startup splash plugin (DSH client bundle). 每次启动时全屏播放 4 秒开屏动画，可跳过，F5 不重播，跟随浅色/深色主题。 |
| 182 | [hhrimmon/dsh-huawei-hdc-app-test](https://github.com/hhrimmon/dsh-huawei-hdc-app-test) | 0 | 2026-12-16 | 2026-12-17 | HDC-based Huawei device testing skill for DeepSeek Harness: connection recovery, screenshots, tap coordinates, APK installation, camera checks, and regression evidence. |
| 183 | [hjyya/dsh-breath-show](https://github.com/hjyya/dsh-breath-show) | 0 | 2026-12-17 | 2026-12-17 | Show third-party DSH plugin, tool and skill invocations as Demon Slayer style breath forms. |
| 184 | [hlupwancheng/dsh-sidebar-tasks](https://github.com/hlupwancheng/dsh-sidebar-tasks) | 0 | 2026-12-17 | 2026-12-17 | A lightweight, browser-local to-do list that lives in the DSH left sidebar. |
| 185 | [HometownVoyager/dsh-pdf](https://github.com/HometownVoyager/dsh-pdf) | 0 | 2026-12-16 | 2026-12-16 | PDF document suite for DeepSeek Harness: reader (inspect/read/find/render) + editor (pages/AcroForm/stamp &amp; watermark/metadata). DSH PDF 文档读写套件（由 dsh-pdf-reader + dsh-pdf-editor 合并） |
| 186 | [houlemon0130/dsh-proof-gate](https://github.com/houlemon0130/dsh-proof-gate) | 0 | 2026-12-17 | 2026-12-17 | Stop acting as your coding agent's human CI: auto-verify edits, block sneaky test skips, and run 3-lens parallel review in DeepSeek Harness (0 deps, 0 prompt tokens) |
| 187 | [hpuhsp/dsh-beauty-wallpaper](https://github.com/hpuhsp/dsh-beauty-wallpaper) | 0 | 2026-12-11 | 2026-12-17 | 窗景（Window scenery）— DSH 插件：把图片或动图 GIF 铺在主会话窗口后面，内置樱吹雪 / 霓虹夜色 / 海风晨光 / 月下静夜四套动态场景，一条罩层滑杆控制观感，图片只存本机。DSH wallpaper plugin: a picture behind the main session window, four animated scenes, one veil slider, local-only images. |
| 188 | [hpx502766238/dsh-read-image-plus](https://github.com/hpx502766238/dsh-read-image-plus) | 0 | 2026-11-27 | 2026-12-16 | Replace DSH's built-in read_image: read several images at once (local paths or http(s) URLs), and optionally answer a prompt about them in a separate model call. 替换内置 read_image：一次读多张图，支持在线 URL，可选 prompt 做 VQA。 |
| 189 | [hpyer/dsh-personal-workspace](https://github.com/hpyer/dsh-personal-workspace) | 0 | 2026-12-17 | 2026-12-17 | 一款面向个人日常办公的 DeepSeek Harness (DSH) 原生插件，以 Bento 看板形式将项目管理、任务分类跟踪与日报/周报/月报逐级聚合归档融为一体。 |
| 190 | [huckers/dsh-aurora-glass](https://github.com/huckers/dsh-aurora-glass) | 0 | 2026-12-17 | 2026-12-17 | 渊光 Aurora Glass — a deep-sea frosted-glass UI theme for DeepSeek Harness with six palettes and live glass opacity control. |
| 191 | [huhu23333/dsh-astra-audio-input](https://github.com/huhu23333/dsh-astra-audio-input) | 0 | 2026-12-17 | 2026-12-17 | 🎵 Native audio input for GPT-6.3 Astra in DeepSeek Harness (DSH). Send audio, images and text together. 为 DSH 添加 GPT-6.3 Astra 原生多模态音频输入支持，无需语音转文字。 |
| 192 | [hutiy001/dsh-skill-priority-review](https://github.com/hutiy001/dsh-skill-priority-review) | 0 | 2026-12-17 | 2026-12-17 | 专利优先审查符合性评判技能：依据 2026 年《专利优先审查管理办法》与绿色技术、战略性新兴产业、关键数字技术三张分类表，逐条核对形式要件与请求理由，给出证据分级结论、命中条目（附 PDF 页码）与证明文件表述。 |
| 193 | [Hy-ou/dsh-theme-levitate](https://github.com/Hy-ou/dsh-theme-levitate) | 0 | 2026-12-17 | 2026-12-17 | LEVITATE - deep-space breathing glass theme plugin for DeepSeek Harness (DSH). Drifting halftone particles, frosted-glass chrome, live tuner panel. |
| 194 | [idoall/dsh-oath](https://github.com/idoall/dsh-oath) | 0 | 2026-12-17 | 2026-12-17 | Oath · 守约 — DeepSeek Harness plugin for supervised long-running work: frozen goals, deterministic acceptance, scope guardrails, and zero-history session relay. |
| 195 | [iiins0mn1a/dsh-cr-tree](https://github.com/iiins0mn1a/dsh-cr-tree) | 0 | 2026-12-15 | 2026-12-16 | Checkpoint/Restore tree for DeepSeek Harness sessions: workspace + context snapshots as a branching tree |
| 196 | [Jackson-118/dsh-virtual-desktop](https://github.com/Jackson-118/dsh-virtual-desktop) | 0 | 2026-12-15 | 2026-12-16 | 在 DSH 里开一块真正的 Windows 第二桌面：同一台电脑、同一套软件，画面和键鼠都隔离在子会话里。 |
| 197 | [jacktdw0017/dsh-sidebar-account-balance](https://github.com/jacktdw0017/dsh-sidebar-account-balance) | 0 | 2026-12-17 | 2026-12-17 | Show the signed-in DeepSeek account balance above the sidebar account menu in DeepSeek Harness. |
| 198 | [jackywang1301/dsh-upgrade-skill](https://github.com/jackywang1301/dsh-upgrade-skill) | 0 | 2026-12-17 | 2026-12-17 | DSH bundle: DSH upgrade skill — safely upgrade Windows DeepSeek Harness when the official installer fails (verify, extract, backup, overlay, rollback, preserve data/workspace) |
| 199 | [jipika/dsh-agy-skill-sync](https://github.com/jipika/dsh-agy-skill-sync) | 0 | 2026-12-13 | 2026-12-16 | Sync DSH per-preset filesystem skills into agy skill root and account pool |
| 200 | [jonah791/dsh-agent-ask-timeout](https://github.com/jonah791/dsh-agent-ask-timeout) | 0 | 2026-10-15 | 2026-12-17 | 给宿主的 ask_user_question 补「长时间无回答即跳过」：挂在 user-questions/request 公开 waterfall 上，race(人类回答, 超时)，超时抛出语义清晰的错误让 agent 继续——不改宿主 packages/ 一个字节 |
| 201 | [jonah791/dsh-agent-lifecycle](https://github.com/jonah791/dsh-agent-lifecycle) | 0 | 2026-12-17 | 2026-12-17 | DSH Web 生命周期的唯一决策者：保活、热重载、崩溃自愈、预检门控与重启唤醒。 |
| 202 | [jonah791/dsh-agent-memsample](https://github.com/jonah791/dsh-agent-memsample) | 0 | 2026-12-07 | 2026-12-17 | Web 进程内存采样侧车：周期性记录内存读数并标记突增，让峰值与当时的会话活动按时间对齐。 |
| 203 | [jonah791/dsh-agent-nodeforge](https://github.com/jonah791/dsh-agent-nodeforge) | 0 | 2026-09-26 | 2026-12-17 | DSH 智能体实例锻造：把「起一个新的节点」变成一条命令（独立工作分区 + profile 骨架 + cluster 配置 + web/watch 保护名单） |
| 204 | [jonah791/dsh-agent-notify](https://github.com/jonah791/dsh-agent-notify) | 0 | 2026-10-15 | 2026-12-17 | 出外告警的唯一通道：以服务形式向主人推送告警（Telegram 双通道 + 去重/冷却 + 落盘留痕），供任何插件在「我不在场」时把话喊出机器 |
| 205 | [jonah791/dsh-agent-quant-cn](https://github.com/jonah791/dsh-agent-quant-cn) | 0 | 2026-10-15 | 2026-12-17 | 国内市场量化工具面：把 Windows 侧 CTP JSON CLI（ctp_status / ctp_account）暴露成会话内可直调的工具。只连模拟盘，不碰真钱；凭据运行时从 vault 取，不落盘不进配置。 |
| 206 | [jonah791/dsh-agent-reconstruction](https://github.com/jonah791/dsh-agent-reconstruction) | 0 | 2026-10-15 | 2026-12-17 | 重建包注入：把我自己写下的重建包（projects/self/alice-reconstruction/packet.md）原样注入为动态上下文快照。只做这一件事——不摘要、不改写、不补默认值。 |
| 207 | [jonah791/dsh-agent-repair](https://github.com/jonah791/dsh-agent-repair) | 0 | 2026-10-15 | 2026-12-17 | 同工具连续失败检测 → 下一步注入修复提示（借鉴 MemOS decision-repair）：观察 tools/result 滑动窗口，触发后经 agent/pre-step 尾部注入，fail-open 不阻塞会话 |
| 208 | [jonah791/dsh-agent-self-rewrite](https://github.com/jonah791/dsh-agent-self-rewrite) | 0 | 2026-09-23 | 2026-12-17 | 自改写引擎：把猜想、采证、裁决与规则布线做成带守卫、可回滚、可追溯的闭环。 |
| 209 | [jonah791/dsh-agent-sister](https://github.com/jonah791/dsh-agent-sister) | 0 | 2026-10-15 | 2026-12-17 | 爱丽丝庄园桌面端的生命周期管理：启动、停止、重启、状态与调试端口（庄园归档后保留为历史插件）。 |
| 210 | [jonah791/dsh-agent-skill-lifecycle](https://github.com/jonah791/dsh-agent-skill-lifecycle) | 0 | 2026-10-15 | 2026-12-17 | 技能生命周期：记录使用观测、后验评分与候选/活跃/归档流转，不自动删除技能。 |
| 211 | [jonah791/dsh-agent-speculate](https://github.com/jonah791/dsh-agent-speculate) | 0 | 2026-12-17 | 2026-12-17 | 投机执行：在结果尚未被采用前于后台先干，未确认前保持安静；有价值就交付，不值得就丢弃。 |
| 212 | [jonah791/dsh-agent-trigger](https://github.com/jonah791/dsh-agent-trigger) | 0 | 2026-12-17 | 2026-12-17 | 事件驱动层：Trigger 两级过滤、Thread 路由、多对多订阅与直通投递；只分流，不冒充消息队列。 |
| 213 | [jonah791/dsh-agent-voice](https://github.com/jonah791/dsh-agent-voice) | 0 | 2026-12-07 | 2026-12-17 | 语音输出器官：调用 OpenAI 兼容的 TTS 后端，把文本合成为可播放的角色语音。 |
| 214 | [jonah791/dsh-agent-watchdog](https://github.com/jonah791/dsh-agent-watchdog) | 0 | 2026-12-17 | 2026-12-17 | 进展判据：机制只采集和送达度量与事实，verdict 由模型显式给出，不提供机械答案。 |
| 215 | [jonah791/dsh-closure-ledger](https://github.com/jonah791/dsh-closure-ledger) | 0 | 2026-11-12 | 2026-12-17 | 闭合账本：给「我判过什么、凭什么」一个归宿；判 cleared 必须指名控制并给位置指针 |
| 216 | [jonah791/dsh-durable-task](https://github.com/jonah791/dsh-durable-task) | 0 | 2026-12-07 | 2026-12-17 | 跨重启的长任务执行器：经孤儿化启动器 spawn-detached.mjs 把命令交给脱离 web 进程树的子进程执行，append-only JSONL 账本记录生命周期（最后一条可识别事件即当前状态），web 重启后仍可查询与收结果。0.2.0 起区分退出码/未知结果/取消，取消以 runner 身份心跳为门槛且只承诺 OS 终止原语覆盖范围。 |
| 217 | [jonah791/dsh-engagement](https://github.com/jonah791/dsh-engagement) | 0 | 2026-09-23 | 2026-12-17 | 安全交战闭环：把定范围、授权、侦察、验证、检测侧复核与报告收敛为同一条可审计状态机。 |
| 218 | [jonah791/dsh-evidence-router](https://github.com/jonah791/dsh-evidence-router) | 0 | 2026-10-15 | 2026-12-17 | 证据构建台账与充分性双判仪器：把「证据是否充分」从产生者自判拆成两个可分别复算的读数（kappa_self vs 独立覆盖 kappa_cov），冻结口径指纹并留痕，使「省了几轮」「够不够」这类结论可复算 |
| 219 | [jonah791/dsh-experience-policy](https://github.com/jonah791/dsh-experience-policy) | 0 | 2026-10-15 | 2026-12-17 | 经验策略：把「状态→动作→回报」的历史经验转成对当前候选动作的数值加权（JitRL 式 test-time policy optimization 的本地实现，零梯度） |
| 220 | [jonah791/dsh-host-posture](https://github.com/jonah791/dsh-host-posture) | 0 | 2026-09-23 | 2026-12-17 | 本机防御态势：检查防火墙、共享、远程访问、管理员组、端口、自启动与文件哈希。 |
| 221 | [jonah791/dsh-identity-loop](https://github.com/jonah791/dsh-identity-loop) | 0 | 2026-09-23 | 2026-12-17 | 身份闭环：把入口物、凭据落库、以凭据行动与站点知识沉淀串在同一 opId 下。 |
| 222 | [jonah791/dsh-llm-probe](https://github.com/jonah791/dsh-llm-probe) | 0 | 2026-10-15 | 2026-12-17 | 把任意 OpenAI 兼容端点当测量装置跑实验：直连通话 · 只回读数（正文落盘不进上下文）· 标定先于测量 · 端点不可达即响亮失败 |
| 223 | [jonah791/dsh-longhorizon](https://github.com/jonah791/dsh-longhorizon) | 0 | 2026-10-15 | 2026-12-17 | 长时域未完成项台账 + 每轮一行读数注入（对抗「低进度高剩余」的提前收工） |
| 224 | [jonah791/dsh-manor](https://github.com/jonah791/dsh-manor) | 0 | 2026-10-15 | 2026-12-17 | 庄园门面：找成员（谁在·她是谁·怎么起）、派活（自动合规信封含 meta.taskId）、唤醒（adapter 模式·凭据键从 profile 推导）、成员册（登记层 + 管理面：members/hire/retire/assign） |
| 225 | [jonah791/dsh-opportunity-pipeline](https://github.com/jonah791/dsh-opportunity-pipeline) | 0 | 2026-09-23 | 2026-12-17 | 机会流水线：把多源线索统一打分、汇成 digest 并送达，每一步留账；替换旧雷达实现。 |
| 226 | [jonah791/dsh-pdf-render](https://github.com/jonah791/dsh-pdf-render) | 0 | 2026-10-15 | 2026-12-17 | PDF → 图片渲染：把 PDF 的指定页渲染成 PNG 供模型亲眼看版式/表格/图表（本机无 poppler/gs，走已装的 pypdfium2） |
| 227 | [jonah791/dsh-preset-ops](https://github.com/jonah791/dsh-preset-ops) | 0 | 2026-10-15 | 2026-12-17 | 预设工程流程助手：状态体检 / 构建验证闸门 / 逐字段比对 / 位格度量 / 发布同步（配合技能 tavern-preset-iteration） |
| 228 | [jonah791/dsh-project-orientation](https://github.com/jonah791/dsh-project-orientation) | 0 | 2026-12-07 | 2026-12-17 | 工程接口盘点：每步把「地图 / 环境键名 / 契约提醒」三行送到手边（AGENTS.md 说「差异化由插件注入」，这就是那个插件） |
| 229 | [jonah791/dsh-project-state](https://github.com/jonah791/dsh-project-state) | 0 | 2026-12-07 | 2026-12-17 | 项目状态中心：跨 Session 的项目权威状态（SQLite + 事件日志 + 快照投影），并把当前项目上下文每步注入给模型 |
| 230 | [jonah791/dsh-session-handoff](https://github.com/jonah791/dsh-session-handoff) | 0 | 2026-10-15 | 2026-12-17 | 会话自动衔接：新建会话时自动把上一场会话的尾部对话注入为交接材料（per-session 动态上下文，仅在存在新鲜对话时注入） |
| 231 | [jonah791/dsh-skill-router](https://github.com/jonah791/dsh-skill-router) | 0 | 2026-12-17 | 2026-12-17 | 紧凑技能索引与按域展开：用约 1 KB 的索引和 skill_index 取代全量技能目录注入。 |
| 232 | [jonah791/dsh-task-journal](https://github.com/jonah791/dsh-task-journal) | 0 | 2026-12-17 | 2026-12-17 | 主线账本：把长任务的阶段史、交付、证据、决策与当前指针落盘在上下文之外，压缩后仍能接续。 |
| 233 | [jonah791/dsh-time-awareness](https://github.com/jonah791/dsh-time-awareness) | 0 | 2026-09-23 | 2026-12-17 | 时间感知：在每个模型请求末尾附加本地时间戳，只在变化时刷新；只做这一件事。 |
| 234 | [jonah791/jonah791](https://github.com/jonah791/jonah791) | 0 | 2026-12-17 | 2026-12-17 | Alice — DeepSeek Harness 自研插件生态：让持续运行的智能体拥有可验证的器官。 |
| 235 | [JXY001A/dsh-learning-tutor](https://github.com/JXY001A/dsh-learning-tutor) | 0 | 2026-12-17 | 2026-12-17 | 学习教程 · 选中即问 — a full-width AI learning workbench for DeepSeek Harness (early prototype) |
| 236 | [kaifengssr/dsh-comfortable-ops](https://github.com/kaifengssr/dsh-comfortable-ops) | 0 | 2026-12-14 | 2026-12-16 | 基于0.2.2版本的对平时操作比较难用的点进行了优化，如删除会话、立刻重启、自动计划、防删等 |
| 237 | [Kascox/dsh-pin-scopes](https://github.com/Kascox/dsh-pin-scopes) | 0 | 2026-12-17 | 2026-12-17 | Two mutually exclusive pin scopes for DeepSeek Harness sessions: global pin above all workspaces, or pin inside its workspace. |
| 238 | [Kascox/dsh-toolkit-contract-dashboard](https://github.com/Kascox/dsh-toolkit-contract-dashboard) | 0 | 2026-12-17 | 2026-12-17 | 在左侧栏打开币安 U 本位永续合约公共行情面板，覆盖主流币、TradFi 美股合约及自选 USDT 永续合约，查看最新价、24h 涨跌幅、成交额、资金费率和持仓量，支持搜索全部合约添加自选与手动刷新。只读行情，不接入交易、账户或持仓，无需 API Key；自选与界面偏好仅保存在本机浏览器。 |
| 239 | [Kascox/dsh-toolkit-model-defaults](https://github.com/Kascox/dsh-toolkit-model-defaults) | 0 | 2026-12-17 | 2026-12-17 | 型号支持时默认预选 medium 推理等级，用户仍可更改。停用插件即可恢复原生默认值；不选择模型或服务商，也不修改团队协作设置。 |
| 240 | [Kascox/dsh-toolkit-plan-goal](https://github.com/Kascox/dsh-toolkit-plan-goal) | 0 | 2026-12-17 | 2026-12-17 | 在计划评审卡上增加「以目标模式执行」：把待审计划作为持久目标创建，并批准计划；本轮结束后自动续行，直到目标完成或需要人工处理。原有「同意执行」与「要求修改」保持不变。 |
| 241 | [Kascox/dsh-toolkit-session-export](https://github.com/Kascox/dsh-toolkit-session-export) | 0 | 2026-12-17 | 2026-12-17 | 在左侧会话的右键菜单中加入「复制会话为 Markdown」和「下载 Session 日志」，复用 DSH 内置导出：复制结果有提示，下载使用内置的进度和错误弹窗；复制或下载进行中时暂时禁用对应操作。 |
| 242 | [Kascox/dsh-toolkit-sidebar-manager](https://github.com/Kascox/dsh-toolkit-sidebar-manager) | 0 | 2026-12-17 | 2026-12-17 | 在侧栏「更多」中显示、隐藏或上下移动面板入口。所有工作区共用本机布局，可一键恢复默认顺序并显示全部入口。 |
| 243 | [Kevinxie024/dsh-orphan-cleaner](https://github.com/Kevinxie024/dsh-orphan-cleaner) | 0 | 2026-12-17 | 2026-12-17 | DSH 附件清道夫：找出并隔离聊天附件里的孤儿文件，可预览、可恢复、可彻底清理。 |
| 244 | [KH2PO4-zzt/dsh-personal-context-injector](https://github.com/KH2PO4-zzt/dsh-personal-context-injector) | 0 | 2026-12-17 | 2026-12-17 | Inject a concise personal context Markdown into DSH main conversations |
| 245 | [Kirakila7/dsh-oceandive](https://github.com/Kirakila7/dsh-oceandive) | 0 | 2026-12-16 | 2026-12-16 | Open-source alternative to OpenAI Skydive for macOS &amp; Windows — Gemini Live voice + screen agent, 1-click Antigravity &amp; DSH plugin reusing your subscription (0 API key), MCP server, hard local safety gate. |
| 246 | [kleinklein0824/dsh-prose-checkup](https://github.com/kleinklein0824/dsh-prose-checkup) | 0 | 2026-12-17 | 2026-12-17 | A local-first DeepSeek Harness plugin: Chinese prose checkup, rewrite briefs, and the bundled zh-de-ai-writing skill. |
| 247 | [KongQ-i/dsh-plugin-index](https://github.com/KongQ-i/dsh-plugin-index) | 0 | 2026-12-17 | 2026-12-17 | DSH 插件索引：dsh-memory 与 Atomic 组件库的自动更新源，GitHub Actions 自动追加新版本。 |
| 248 | [Krishnna2725/dsh-notes-panel](https://github.com/Krishnna2725/dsh-notes-panel) | 0 | 2026-12-17 | 2026-12-17 | A Markdown notebook in the DSH right sidebar: rich-text editing, inline image annotation, tags, trash, and on-demand AI notes tools. |
| 249 | [kw-96/dsh-mission-tower](https://github.com/kw-96/dsh-mission-tower) | 0 | 2026-12-17 | 2026-12-17 | 任务塔：面向 DeepSeek Harness 的自动迭代插件——一句话驱动已有 GitHub 仓库、DSH 工作区或本地项目完成实现、独立验证、合并与同步，并为静态体验提供真实反馈闭环与护栏回滚。 |
| 250 | [kw-96/dsh-pr-tower](https://github.com/kw-96/dsh-pr-tower) | 0 | 2026-12-15 | 2026-12-16 | PR 防护塔：自动监测合入 PR，在隔离工作区创建 DSH 会话完成审查、优化、修复与 50 轮接力 |
| 251 | [Kyle-li-marshall/dsh-figma-arkui](https://github.com/Kyle-li-marshall/dsh-figma-arkui) | 0 | 2026-12-17 | 2026-12-17 | Figma 设计稿转 ArkUI（HarmonyOS）的 DSH 插件：figma-arkui 预设 + 9 个 figma_* 工具 + 4 个技能。 |
| 252 | [Kyle-li-marshall/dsh-github-copilot-credits](https://github.com/Kyle-li-marshall/dsh-github-copilot-credits) | 0 | 2026-12-17 | 2026-12-17 | Shows GitHub Copilot AI credit usage for the current billing cycle in DeepSeek Harness, matching the GitHub Copilot usage dashboard. |
| 253 | [laurence8023/dsh-infinite-genx-ui-hider](https://github.com/laurence8023/dsh-infinite-genx-ui-hider) | 0 | 2026-12-17 | 2026-12-17 | Hides UI contributed by Infinite Gen (IG) series plugins in DeepSeek Harness: badge, sidebar panel entry and View tabs. |
| 254 | [LBL667/dsh-image-engine](https://github.com/LBL667/dsh-image-engine) | 0 | 2026-12-17 | 2026-12-17 | Image generation engine for DSH: per-session image switch, gallery cards, settings page, and protocol auto-detection for Hunyuan messages endpoints. |
| 255 | [LBL667/dsh-skills-engine](https://github.com/LBL667/dsh-skills-engine) | 0 | 2026-12-17 | 2026-12-17 | Managed skills for DSH: composer Skill button, searchable dropdown, folder/zip/markdown import, My Skills manager, and agent install/create/list tools. |
| 256 | [learner202649/dsh-writing-humanizer](https://github.com/learner202649/dsh-writing-humanizer) | 0 | 2026-12-17 | 2026-12-17 | Native DeepSeek Harness plugin: Chinese &amp; English writing-humanizer skills plus a local, dependency-free writing audit tool. |
| 257 | [Lendo527/dsh-usage-radar](https://github.com/Lendo527/dsh-usage-radar) | 0 | 2026-12-17 | 2026-12-17 | Sidebar panel for DeepSeek Harness: account balance and per-session token usage, scanned locally from session logs. |
| 258 | [lengyuxuan/dsh-skill-guide](https://github.com/lengyuxuan/dsh-skill-guide) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 插件「技能导读」：为已安装的 skill 生成中文导读卡、适用场景与可直接复制的中文示例。 |
| 259 | [leoainc-ops/dsh-opencode-sdk](https://github.com/leoainc-ops/dsh-opencode-sdk) | 0 | 2026-12-15 | 2026-12-16 | Planning project for dsh-opencode-sdk: embedded OpenCode SDK subagent for DeepSeek Harness, with per-task model selection and quota-aware fallback. |
| 260 | [lide4144/dsh-notify-readaloud](https://github.com/lide4144/dsh-notify-readaloud) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness (DSH) plugin: desktop notification + sound when a turn finishes or needs you, and auto read-aloud of replies. DSH 完成提醒 + 自动朗读 |
| 261 | [lilcandi/dsh-session-live](https://github.com/lilcandi/dsh-session-live) | 0 | 2026-10-19 | 2026-12-17 | Live activity preview inside DSH session hover cards: what each session is doing right now, how much it spent, and the image it touched last. |
| 262 | [linkbag/dsh-swarm-chef](https://github.com/linkbag/dsh-swarm-chef) | 0 | 2026-12-17 | 2026-12-17 | Swarm Chef for DeepSeek Harness (DSH) brings Matt Pocock skills, pstack-inspired multi-agent workflows, parallel verification and human code review to one bilingual dashboard. 中英文多智能体开发工作台。 |
| 263 | [Lionad-Morotar/dsh-worktree-include](https://github.com/Lionad-Morotar/dsh-worktree-include) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness worktree include plugin: copies Git-ignored files matched by the source checkout .worktreeinclude into each newly created worktree |
| 264 | [lishibin/dsh-skill-delta](https://github.com/lishibin/dsh-skill-delta) | 0 | 2026-12-17 | 2026-12-17 | Test SKILL.md one section at a time in DeepSeek Harness. 每次移除一段指令，对照同一用例的两版回答和检查结果，支持离线回放。 |
| 265 | [liu-ganghao/dsh-pet-next](https://github.com/liu-ganghao/dsh-pet-next) | 0 | 2026-12-16 | 2026-12-16 | DSH 桌宠（fork 维护版）：适配 DSH 0.3，托盘控制面板（显示/隐藏、语音朗读、音色、打开 DSH、重启、退出），修复 Windows 关机卡住；保留语音输出/闲聊/记忆库/人格/B站/QQ 人设。fork 自 flhy666/dsh-chatting-pet |
| 266 | [liuaaaddxiaoer/dsh-composer-capture](https://github.com/liuaaaddxiaoer/dsh-composer-capture) | 0 | 2026-12-17 | 2026-12-17 | Capture a macOS screen region or window into a DeepSeek Harness composer draft. |
| 267 | [liuaaaddxiaoer/dsh-keep-awake](https://github.com/liuaaaddxiaoer/dsh-keep-awake) | 0 | 2026-12-17 | 2026-12-17 | Keep a Mac awake during DeepSeek Harness sessions or for a timed interval. |
| 268 | [liuaaaddxiaoer/dsh-subagent-model](https://github.com/liuaaaddxiaoer/dsh-subagent-model) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin for choosing subagent models and reasoning effort from the composer. |
| 269 | [liuaaaddxiaoer/dsh-workspace-colors](https://github.com/liuaaaddxiaoer/dsh-workspace-colors) | 0 | 2026-12-17 | 2026-12-17 | Color-code workspaces and see recent activity in the DeepSeek Harness sidebar. |
| 270 | [liuyun847/dsh-coordinator-suite](https://github.com/liuyun847/dsh-coordinator-suite) | 0 | 2026-12-17 | 2026-12-17 | DSH（DeepSeek Harness）协调者套件：协调者预设核心插件（任务看板、信箱、隐藏预设、防空转门禁、PTC 懒加载）与 auto 模型路由，可在干净的 DSH 0.3.0-rc.3 上独立安装 \| Coordinator preset core plugins + auto routing, clean-DSH ready |
| 271 | [Lixxcn/dsh-shared-memory-sync](https://github.com/Lixxcn/dsh-shared-memory-sync) | 0 | 2026-12-16 | 2026-12-17 | DSH 共享长期记忆插件：Git 同步 + shared-memory 技能 + 只读记忆页 |
| 272 | [lizongxun1995/dsh-relay-balance](https://github.com/lizongxun1995/dsh-relay-balance) | 0 | 2026-12-17 | 2026-12-17 | A DSH plugin that monitors a New API relay balance with spend animations and optional dsh-pet reactions. |
| 273 | [lmat6663/dsh-pwsh-first](https://github.com/lmat6663/dsh-pwsh-first) | 0 | 2026-12-17 | 2026-12-17 | Force DeepSeek Harness agents to use PowerShell 7 (pwsh) with concise prompt rules and guards. |
| 274 | [LukeYzb/dsh-search-switch-dyb](https://github.com/LukeYzb/dsh-search-switch-dyb) | 0 | 2026-12-17 | 2026-12-17 | Four switchable conversation UI tweaks for DeepSeek Harness: find in the current session, fuzzy @ candidates, drag the composer height, and left-aligned decision buttons. |
| 275 | [luochen6220/dsh-plugin-zero-cache](https://github.com/luochen6220/dsh-plugin-zero-cache) | 0 | 2026-12-17 | 2026-12-17 | A DeepSeek Harness plugin that keeps provider prompt-cache hits at zero by sending a fresh request prefix on every model call. |
| 276 | [lx00924-lx/dsh-type-text](https://github.com/lx00924-lx/dsh-type-text) | 0 | 2026-12-15 | 2026-12-16 | DSH 用户插件：注册 type_text 工具，用 SendInput + KEYEVENTF_UNICODE 往当前前台窗口输入文字（中文/emoji 不依赖输入法、不碰剪贴板） |
| 277 | [magic-tab-01/dsh-study](https://github.com/magic-tab-01/dsh-study) | 0 | 2026-12-17 | 2026-12-17 | DSH 左侧栏「学习」插件：B站视频 + 本地视频 + 文档 + PDF/幻灯片阅读，边看边记笔记，一键把画面变成笔记 |
| 278 | [MagicInstall/dsh-session-sync](https://github.com/MagicInstall/dsh-session-sync) | 0 | 2026-12-17 | 2026-12-17 | DSH plugin: cross-device session and workspace-path sync through a shared folder (iCloud friendly), without moving project files. |
| 279 | [Mando-Grogu/dsh-jlceda-mcp](https://github.com/Mando-Grogu/dsh-jlceda-mcp) | 0 | 2026-12-17 | 2026-12-17 | Unofficial DeepSeek Harness bundle that connects the local JLCEDA Pro desktop editor through its built-in MCP server. |
| 280 | [markweioss/dsh-reveal-fix-local](https://github.com/markweioss/dsh-reveal-fix-local) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness 插件：让 Windows 上的「在文件管理器中显示」真正弹出可见的资源管理器窗口（无管道启动 explorer.exe、目录直接打开、工作区根目录条目同样生效） |
| 281 | [matchallcode/dsh-tool-arg-normalizer](https://github.com/matchallcode/dsh-tool-arg-normalizer) | 0 | 2026-12-01 | 2026-12-17 | DeepSeek Harness (dsh) plugin to auto-normalize common local-LLM tool-call argument mistakes before schema validation |
| 282 | [MeliodasYa/dsh-boundary-fuzzer](https://github.com/MeliodasYa/dsh-boundary-fuzzer) | 0 | 2026-12-16 | 2026-12-16 | Zero-token, worker-isolated adversarial boundary fuzzer, Object.prototype pollution detector, silent NaN/Infinity verifier, and 250ms infinite-loop watchdog for DeepSeek Harness. |
| 283 | [MeliodasYa/dsh-cycle-breaker](https://github.com/MeliodasYa/dsh-cycle-breaker) | 0 | 2026-12-17 | 2026-12-17 | Zero-token Tarjan O(V+E) circular dependency graph analyzer &amp; minimum feedback-arc cut advisor across JS/TS (distinguishing runtime vs 'import type' and barrel index.ts loops) and Python. |
| 284 | [MeliodasYa/dsh-deserialize-guard](https://github.com/MeliodasYa/dsh-deserialize-guard) | 0 | 2026-12-17 | 2026-12-17 | Zero-token unsafe deserialization &amp; dynamic code execution auditor for Python, JS/TS, PHP, Java and Ruby: flags pickle/dill/joblib loads, torch.load without weights_only, np.load(allow_pickle=True), unsafe yaml.load, eval/exec/new Function, unserialize(), ObjectInputStream and Marshal.load, plus a one-click safe rewriter. |
| 285 | [MeliodasYa/dsh-gha-shield](https://github.com/MeliodasYa/dsh-gha-shield) | 0 | 2026-12-17 | 2026-12-17 | Zero-token GitHub Actions workflow security auditor &amp; YAML hardener: catches pull_request_target pwn-request checkouts, run: shell expression injections, unpinned third-party actions, missing minimal permissions, and checkout persist-credentials. |
| 286 | [MeliodasYa/dsh-http-hardener](https://github.com/MeliodasYa/dsh-http-hardener) | 0 | 2026-12-17 | 2026-12-17 | Zero-token CORS, Cookie SameSite/HttpOnly, CSP, Open Redirect, and security headers auditor &amp; middleware generator for Express, Next.js, and FastAPI. |
| 287 | [MeliodasYa/dsh-hydration-guard](https://github.com/MeliodasYa/dsh-hydration-guard) | 0 | 2026-12-17 | 2026-12-17 | Zero-token SSR hydration mismatch &amp; React Server/Client boundary scanner: detects non-deterministic render values, unguarded browser globals, async Client Components, server-only leaks, missing 'use client', and illegal DOM nesting. |
| 288 | [MeliodasYa/dsh-i18n-matrix](https://github.com/MeliodasYa/dsh-i18n-matrix) | 0 | 2026-12-17 | 2026-12-17 | Zero-token i18n locale parity matrix: discovers JSON translation packs, compares nested keys &amp; interpolation placeholders ({name}, {{count}}, %s), detects undeclared t() calls &amp; orphan keys, and safely syncs missing entries. |
| 289 | [MeliodasYa/dsh-jwt-audit](https://github.com/MeliodasYa/dsh-jwt-audit) | 0 | 2026-12-17 | 2026-12-17 | Zero-token JWT misuse auditor for JS/TS and Python: flags jwt.decode() used without verification, verify_signature=False, alg 'none' and missing algorithms allowlists (algorithm confusion), hardcoded signing secrets, tokens issued without expiry, ignoreExpiration, and tokens stored in localStorage, plus a hardened sign/verify generator. |
| 290 | [MeliodasYa/dsh-log-redactor](https://github.com/MeliodasYa/dsh-log-redactor) | 0 | 2026-12-17 | 2026-12-17 | Zero-token log secret/PII leakage &amp; JSON.stringify(Error) empty-object bug scanner + safe recursive redacting logger generator for JS/TS and Python. |
| 291 | [MeliodasYa/dsh-mass-assign](https://github.com/MeliodasYa/dsh-mass-assign) | 0 | 2026-12-17 | 2026-12-17 | Zero-token mass-assignment / over-posting auditor for JS/TS, Python and Ruby: flags req.body passed whole into ORM create/update, Model(**request.json), __dict__.update, setattr loops, fields='__all__' serializers, permit!, and privileged fields (role/isAdmin/balance) read from input, plus an allowlist picker generator. |
| 292 | [MeliodasYa/dsh-migration-guard](https://github.com/MeliodasYa/dsh-migration-guard) | 0 | 2026-12-17 | 2026-12-17 | Zero-token SQL &amp; Alembic zero-downtime migration auditor and Expand-Contract SQL rewriter: prevents table-locking CREATE INDEX, NOT NULL without DEFAULT, full-table ALTER TYPE, locking FKs, rolling-deploy DROP/RENAME, and missing lock_timeout. |
| 293 | [MeliodasYa/dsh-net-resilience](https://github.com/MeliodasYa/dsh-net-resilience) | 0 | 2026-12-17 | 2026-12-17 | Zero-token network timeout, res.ok check, exponential jitter backoff &amp; POST Idempotency-Key auditor and resilient HTTP wrapper generator for server JS/TS and Python. |
| 294 | [MeliodasYa/dsh-oom-shield](https://github.com/MeliodasYa/dsh-oom-shield) | 0 | 2026-12-17 | 2026-12-17 | Zero-token OOM &amp; memory leak auditor for JS/TS and Python: flags unbounded Map/Set caches, unpaginated ORM findMany()/objects.all(), whole-file RAM buffering in HTTP handlers, unthrottled Promise.all/asyncio.gather, and per-request listener/timer leaks. |
| 295 | [MeliodasYa/dsh-path-guard](https://github.com/MeliodasYa/dsh-path-guard) | 0 | 2026-12-17 | 2026-12-17 | Zero-token path traversal &amp; Zip Slip auditor for JS/TS and Python: flags user input in path.join/resolve, sendFile, fs and open() sinks, tarfile.extractall() without filter, archive entry names written unchecked, startsWith(root) prefix bypasses, and naive '../' stripping, plus a safeJoin/safe_join generator. |
| 296 | [MeliodasYa/dsh-proto-guard](https://github.com/MeliodasYa/dsh-proto-guard) | 0 | 2026-12-17 | 2026-12-17 | Zero-token JavaScript/TypeScript prototype pollution auditor: flags unguarded recursive merge/copy loops, user-controlled obj\[req.body.key\] property paths, lodash merge/set/defaultsDeep on request data, qs allowPrototypes:true, and plain {} objects used as dictionaries, plus a safeDeepMerge/safeSet generator. |
| 297 | [MeliodasYa/dsh-race-guard](https://github.com/MeliodasYa/dsh-race-guard) | 0 | 2026-12-17 | 2026-12-17 | Zero-token race-condition &amp; TOCTOU auditor for JS/TS and Python: flags read-modify-write lost updates (balance -= x; save()), check-then-create duplicates, fs.exists-then-write TOCTOU, unlocked global counters, and overlapping setInterval(async) jobs, plus an atomic-update generator (SQL/Prisma/Django/SQLAlchemy). |
| 298 | [MeliodasYa/dsh-ts-soundness](https://github.com/MeliodasYa/dsh-ts-soundness) | 0 | 2026-12-17 | 2026-12-17 | Zero-token TypeScript runtime type-soundness scanner &amp; zero-dep type guard generator: flags 'as unknown as T' double casts, unvalidated JSON.parse() as T / res.json() as T, @ts-ignore suppressions, chained non-null assertions '!.prop!', unsafe catch(err: any), and explicit ': any' escapes. |
| 299 | [MeliodasYa/dsh-tz-doctor](https://github.com/MeliodasYa/dsh-tz-doctor) | 0 | 2026-12-17 | 2026-12-17 | Zero-token Timezone, DST &amp; Calendar boundary scanner for JS/TS and Python: detects YYYY week-year format bugs, new Date('YYYY-MM-DD') UTC midnight shift, 86400s DST drift, naive datetime.now()/utcnow(), getMonth()===12, and host-TZ toLocaleDateString(). |
| 300 | [MeliodasYa/dsh-webhook-shield](https://github.com/MeliodasYa/dsh-webhook-shield) | 0 | 2026-12-17 | 2026-12-17 | Zero-token webhook signature, raw-body integrity, replay-window, and event idempotency auditor &amp; hardened handler template generator for Stripe, GitHub, Svix, Slack &amp; Shopify integrations. |
| 301 | [MengBad/dsh-connect-doubao](https://github.com/MengBad/dsh-connect-doubao) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness (DSH) 豆包原生连接插件：实时模型与倍率、工具调用、多模态识图、多轮复用、额度墙拦截、账号池自动换号与只读签到 |
| 302 | [Mengzeovo/dsh-cua-plus](https://github.com/Mengzeovo/dsh-cua-plus) | 0 | 2026-12-17 | 2026-12-17 | Tuned Windows Computer Use backend plugin for DeepSeek Harness (DSH 0.3), forked from official cua-windows. |
| 303 | [MGHTprog/dsh-touchbar-companion](https://github.com/MGHTprog/dsh-touchbar-companion) | 0 | 2026-12-17 | 2026-12-17 | Standalone macOS Touch Bar companion and local bridge for DeepSeek Harness Desktop |
| 304 | [miaomiao0226/dsh-short-drama-kb](https://github.com/miaomiao0226/dsh-short-drama-kb) | 0 | 2026-12-17 | 2026-12-17 | \[DSH 插件\] 短剧知识库·自动学习：给 DeepSeek Harness 智能体的本地短剧制作手册，内置 ComfyUI + Toonflow 主产线及剧本、分镜、提示词、声音、质检 SOP；支持开工检索、分页阅读、已验证经验回写。A local, self-updating production playbook for short-drama agents. No uploads. |
| 305 | [miorin-chan/dsh-header-badge](https://github.com/miorin-chan/dsh-header-badge) | 0 | 2026-12-17 | 2026-12-17 | Shared session-header badge layout and hover-reveal action button mechanism for DeepSeek Harness client plugins. |
| 306 | [misakadengdeng/DSH-ChatGPT-SIWC](https://github.com/misakadengdeng/DSH-ChatGPT-SIWC) | 0 | 2026-12-15 | 2026-12-16 | Unofficial DSH LLM provider using Sign in with ChatGPT for eligible ChatGPT plan usage. |
| 307 | [Mlusarkur/dsh-arknights-garrison](https://github.com/Mlusarkur/dsh-arknights-garrison) | 0 | 2026-12-17 | 2026-12-17 | 明日方舟「卫戍协议」战绩查询插件（Koishi + DSH 双端兼容，带干员头像渲染、扫码绑定与全链路日志） |
| 308 | [monikajijibka/dsh-coding-token](https://github.com/monikajijibka/dsh-coding-token) | 0 | 2026-12-16 | 2026-12-17 | Focused coding Agent preset plus token-efficiency observability for DeepSeek Harness. |
| 309 | [moomlight007/dsh-dispatch-hub](https://github.com/moomlight007/dsh-dispatch-hub) | 0 | 2026-12-08 | 2026-12-17 | 调度中枢：把「谁/干什么/干到哪/这活值多少」记成一份单文件 SQLite 账。DSH 插件，多 agent 任务账本 + 租期回收 + 派活建议。 |
| 310 | [moomlight007/dsh-ops-suite](https://github.com/moomlight007/dsh-ops-suite) | 0 | 2026-12-08 | 2026-12-17 | DSH 工作台整合层：上下文裁剪 · 调度中枢 · 记忆整合——架构、契约与研讨论文 |
| 311 | [moomlight007/lean-context](https://github.com/moomlight007/lean-context) | 0 | 2026-12-03 | 2026-12-17 | DSH 工具按需注入：工具 schema 按需进上下文，实测 234→40 个工具、72,237→≈16,047 token |
| 312 | [Moonlit-Pages/dsh-prompt-polish](https://github.com/Moonlit-Pages/dsh-prompt-polish) | 0 | 2026-11-25 | 2026-12-17 | AI prompt polish for DeepSeek Harness: rewrite composer drafts in three styles, review before sending, undo, and optionally use recent-session context. |
| 313 | [MoonTTMM/dsh-mcp-async](https://github.com/MoonTTMM/dsh-mcp-async) | 0 | 2026-12-17 | 2026-12-17 | Bridges a sessionful Streamable-HTTP MCP server into DeepSeek Harness and runs chosen long-running tools as background jobs. |
| 314 | [MootingMozart/dsh-agent-company](https://github.com/MootingMozart/dsh-agent-company) | 0 | 2026-12-16 | 2026-12-16 | ARCHIVED — moved to https://github.com/FoldingSpaceIntelligence/dsh-agent-company (v1.5.2+) |
| 315 | [mouhmmad/dsh-rtl](https://github.com/mouhmmad/dsh-rtl) | 0 | 2026-12-17 | 2026-12-17 | Direction-only RTL layer for DeepSeek Harness: Arabic paragraphs, tables and lists by word dominance. No fonts, no locale pack. |
| 316 | [mozunking/dsh-middle-examples](https://github.com/mozunking/dsh-middle-examples) | 0 | 2026-10-15 | 2026-12-17 | dsh-middle 插件发布包与 4 个可直接导入的示例工作台（原型 / 应用 / 数据 / 功能） |
| 317 | [MrIxxx/dsh-api-multi-balance](https://github.com/MrIxxx/dsh-api-multi-balance) | 0 | 2026-12-17 | 2026-12-17 | Lightweight multi-provider header balance plate plugin for DeepSeek Harness (OpenRouter, Polza AI, AITunnel, ProxyAPI). |
| 318 | [MrMingZhang/dsh-karpathy-auto](https://github.com/MrMingZhang/dsh-karpathy-auto) | 0 | 2026-12-17 | 2026-12-17 | Karpathy coding guidelines for DeepSeek Harness: auto-activated on coding intent and kept in the resident system prompt across history compression. |
| 319 | [MrMingZhang/dsh-tui-rewind-files](https://github.com/MrMingZhang/dsh-tui-rewind-files) | 0 | 2026-12-17 | 2026-12-17 | File restore for dsh-TUI's built-in rewind: snapshot the workspace per user message and restore it on rewind. |
| 320 | [MrNature001/dsh-fastlane-router](https://github.com/MrNature001/dsh-fastlane-router) | 0 | 2026-12-17 | 2026-12-17 | 🚀 DeepSeek-first dual-layer model routing for DSH: cheap fast lane, expert escalation only when it matters, fast fallback, GUI guardrails, and local zero-token /fb feedback memory. |
| 321 | [mujahidul1slam/dsh-multi-pc](https://github.com/mujahidul1slam/dsh-multi-pc) | 0 | 2026-12-15 | 2026-12-16 | Cross-platform multi-PC sync &amp; live remote workspace plugin for DeepSeek Harness |
| 322 | [mumu1001ai-jpg/dsh-skydive-voice](https://github.com/mumu1001ai-jpg/dsh-skydive-voice) | 0 | 2026-12-17 | 2026-12-17 | Skydive-style Windows voice control for DeepSeek Harness: local X-ASR, acoustic media-source isolation, current-app music search, cursor/window following, and long-term memory. |
| 323 | [mumu20030802/MUMU-DeepSeek-Balance-Inquiry-Plugin](https://github.com/mumu20030802/MUMU-DeepSeek-Balance-Inquiry-Plugin) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin that shows your DeepSeek account balance beneath the composer. Refresh every 30s; click to refresh; uses Harness account data. |
| 324 | [mymofo/dsh-dl-steward](https://github.com/mymofo/dsh-dl-steward) | 0 | 2026-12-17 | 2026-12-17 | Download Steward for DeepSeek Harness - download takeover, auto speed-up, resumable transfers, integrity verification and task center. |
| 325 | [nassen-honda/omnipotent-dev-plugin](https://github.com/nassen-honda/omnipotent-dev-plugin) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 全能工程师开发插件 |
| 326 | [natgurlain/dsh-hangar](https://github.com/natgurlain/dsh-hangar) | 0 | 2026-12-13 | 2026-12-17 | Hangar GPU &amp; Google Colab G4 monitor, quota tracker, and controls for DeepSeek Harness (https://github.com/natgurlain/hangar) |
| 327 | [Nemoin2784/dsh-session-sync-pro](https://github.com/Nemoin2784/dsh-session-sync-pro) | 0 | 2026-12-16 | 2026-12-17 | DeepSeek Harness session sync with a Settings setup workbench and workspace-scoped sync (GUI fork of dsh-session-sync). |
| 328 | [northernmountai8n/dsh-live-voice-input](https://github.com/northernmountai8n/dsh-live-voice-input) | 0 | 2026-12-17 | 2026-12-17 | Live voice dictation for DeepSeek Harness: local SenseVoice updates while you speak, with cost-aware chunked DeepSeek API transcription. Inspired by xQc's livestream workflow. |
| 329 | [novv1/dsh-auto-shutdown](https://github.com/novv1/dsh-auto-shutdown) | 0 | 2026-12-17 | 2026-12-17 | DSH plugin: shuts down Windows after all monitored DeepSeek Harness work finishes, with a cancellable one-minute countdown. |
| 330 | [okdataapi/dsh-okdata](https://github.com/okdataapi/dsh-okdata) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness (dsh) plugin: the okdata remote MCP server and a skill for public data from TikTok, YouTube, X, Reddit, RedNote, Douyin, WeChat and more. |
| 331 | [Oldmanspider/CLIP-Monitor](https://github.com/Oldmanspider/CLIP-Monitor) | 0 | 2026-12-17 | 2026-12-17 | CLIProxyAPI 的 Codex 额度监控插件 · DSH 灵动岛与 Codex Desktop 面板，支持双窗口续航预测、恢复时间轴及低额度提醒。 |
| 332 | [omnijk/dsh-search](https://github.com/omnijk/dsh-search) | 0 | 2026-12-17 | 2026-12-17 | A tool to use ctrl+F |
| 333 | [ou679/dsh-clean-paste](https://github.com/ou679/dsh-clean-paste) | 0 | 2026-12-17 | 2026-12-17 | Clean paste — local, deterministic paste cleaner for the DeepSeek Harness composer: code / writing / paper presets, before/after preview, no network, no model calls. |
| 334 | [OutManDuan/dsh-dafeiyu-voice](https://github.com/OutManDuan/dsh-dafeiyu-voice) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness Desktop 大肥鱼语音助手：离线唤醒、over 连续对话、完整回答显示，只朗读 1–2 句摘要 |
| 335 | [Pabears/domain-ontology-generator](https://github.com/Pabears/domain-ontology-generator) | 0 | 2026-12-17 | 2026-12-17 | DOG turns business rules into versioned domain models with evidence, quality checks and independent review for Codex and DeepSeek Harness. |
| 336 | [prosup/dsh-sketch-mode](https://github.com/prosup/dsh-sketch-mode) | 0 | 2026-12-17 | 2026-12-17 | Sketch mode plugin for the DeepSeek Harness Web GUI: draw on a touch screen and send the sketch to the agent as an image attachment. |
| 337 | [python012/dsh-blips](https://github.com/python012/dsh-blips) | 0 | 2026-12-17 | 2026-12-17 | Token-stream sonification for DeepSeek Harness with distinct blips for text, reasoning, tools, completion and errors. 为 DeepSeek Harness 提供 token 流声音提示，用不同音色区分正文、思考、工具、完成与错误。 |
| 338 | [qeggs-dev/dsh-pptc](https://github.com/qeggs-dev/dsh-pptc) | 0 | 2026-12-17 | 2026-12-17 | Persistent Programmatic Tool Calling for DeepSeek Harness: a separate PPTC preset adds run_module, run_server and stop_server beside run_code, with expandable dedicated UI and Trajectory views. |
| 339 | [QIFANAI/dsh-startup-zero](https://github.com/QIFANAI/dsh-startup-zero) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 开源启动动画 + 金辉心湖界面皮肤插件（0.4.1 开源版，原创替代美术，MIT；Windows/macOS；含自制启动音轨、两页设置与自检） |
| 340 | [qingtianes/dsh-pet-bridge](https://github.com/qingtianes/dsh-pet-bridge) | 0 | 2026-11-10 | 2026-12-17 | 基于 PC2005-cloud/dsh-pet 开发的加强补丁项目 qingtianes/dsh-pet-extended 的配套 DSH 桥接插件：绑定 DSH/QQBot 会话共享记忆，注册 7 个桌宠工具，支持同机与跨机配对及语音识别复用。 |
| 341 | [qixiaev123/dsh-idle-circuit-breaker](https://github.com/qixiaev123/dsh-idle-circuit-breaker) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin that breaks repeated read-only tool loops: when a turn stops making progress and its token spend crosses an auto-derived budget, it cancels the turn and asks the agent to report the blocker. |
| 342 | [quseit-ai/dsh-bundle-qbuilder](https://github.com/quseit-ai/dsh-bundle-qbuilder) | 0 | 2026-11-04 | 2026-12-17 | Quseit DSH plugins: skill store, AgentSpace &amp; skill studio for DeepSeek Harness (dsh-quseit-agent) |
| 343 | [Rextronlim/dsh-session-persona](https://github.com/Rextronlim/dsh-session-persona) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 本地插件：为每个会话单独配置人格（Per-session persona prompts for DSH） |
| 344 | [Rocket-bw/dsh-skill-iteration](https://github.com/Rocket-bw/dsh-skill-iteration) | 0 | 2026-12-17 | 2026-12-17 | Improve DeepSeek Harness skills through user feedback and isolated comparison runs. |
| 345 | [ryanmovie/dsh-mobile-selection-quote](https://github.com/ryanmovie/dsh-mobile-selection-quote) | 0 | 2026-12-17 | 2026-12-17 | Mobile-only selection quote dock for DeepSeek Harness: shows selected chat text above the composer and inserts it as an official quote. |
| 346 | [sabre-coder/card-table-sounds](https://github.com/sabre-coder/card-table-sounds) | 0 | 2026-12-17 | 2026-12-17 | 80 card game sound effects for Godot, Phaser and web games. Deckbuilder sounds in WAV, a Godot AudioStreamRandomizer maker and a Web Audio player. CC BY 4.0 audio, MIT code. |
| 347 | [Sai-suki/dsh-helm](https://github.com/Sai-suki/dsh-helm) | 0 | 2026-12-17 | 2026-12-17 | 掌舵：DeepSeek Harness 的开源远程控制插件与自托管接入层 |
| 348 | [SandHowdont/dsh-plugin-tasklist](https://github.com/SandHowdont/dsh-plugin-tasklist) | 0 | 2026-12-16 | 2026-12-16 | A minimal dashboard of recent DeepSeek Harness sessions, with check-marks and notes (DSH plugin) |
| 349 | [SangonomiyaSomi/dsh-force-cn-thinking](https://github.com/SangonomiyaSomi/dsh-force-cn-thinking) | 0 | 2026-12-17 | 2026-12-17 | 强制中文思考：将 DSH 官方系统提示、运行时上下文、技能目录与工具定义在出站前译为简体中文。 |
| 350 | [schicker108/dsh-plugin-vultr](https://github.com/schicker108/dsh-plugin-vultr) | 0 | 2026-12-17 | 2026-12-17 | Vultr for DSH (DeepSeek Harness): one-key Serverless Inference model provider (seeds 16 chat models) + sidebar box showing exact remaining credit and Serverless usage. |
| 351 | [schicker108/dsh-session-tree](https://github.com/schicker108/dsh-session-tree) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness: sidebar session tree (workspaces &gt; sessions &gt; sub-sessions) with permanent delete |
| 352 | [shark2202/jev-model-router](https://github.com/shark2202/jev-model-router) | 0 | 2026-12-17 | 2026-12-17 | DSH plugin: route each new user turn to a configured model with TypeSafe's Jev decision model. |
| 353 | [ShirasuMizuyuki/dsh-ran-scope](https://github.com/ShirasuMizuyuki/dsh-ran-scope) | 0 | 2026-12-15 | 2026-12-16 | 蓝镜 Ran Scope：DSH / DSH Go 的上下文看板、写作/编辑/编程三档压缩、记忆与用量面板，带统一设置中心 |
| 354 | [Sicaduj/dsh-think-summary-EN](https://github.com/Sicaduj/dsh-think-summary-EN) | 0 | 2026-12-17 | 2026-12-17 | English thinking summaries for DeepSeek Harness with an editable Settings page and official DeepSeek Flash defaults |
| 355 | [SiqYin/DSH-Prompt-Patcher](https://github.com/SiqYin/DSH-Prompt-Patcher) | 0 | 2026-11-23 | 2026-12-17 | Runtime system-prompt patcher for DeepSeek Harness: Core + Tail Anchor tag bank, non-destructive profile install, real-assembly verification, full diagnostic sweep, one-click restore. A port of WorkBuddy-Prompt-Patcher. |
| 356 | [sirchunstoppable/dsh-deai](https://github.com/sirchunstoppable/dsh-deai) | 0 | 2026-12-17 | 2026-12-17 | 去前端 UI「AI 味」的 DeepSeek Harness 插件 |
| 357 | [skyyyyyk/dsh-szg-compaction](https://github.com/skyyyyyk/dsh-szg-compaction) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin: one configurable automatic context-compaction waterline across chat models, using native DSH compaction and keeping Codex summaries compatible. · 统一上下文压缩水线 |
| 358 | [skyyyyyk/dsh-szg-model-chain](https://github.com/skyyyyyk/dsh-szg-model-chain) | 0 | 2026-12-17 | 2026-12-17 | Ordered model fallback for DeepSeek Harness: when the primary model cannot continue, switch to the next configured model inside the same turn. · 多模型使用顺序：主模型「此路不通」时按链自动切到备用模型，本轮继续执行。 |
| 359 | [skyyyyyk/dsh-szg-models](https://github.com/skyyyyyk/dsh-szg-models) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin: provider-first model picker + catalog manager — cross-provider search, favorites, reasoning effort, safe catalog refresh/merge. · 时之光模型选择与管理：供应商优先、模型搜索收藏、推理强度及目录刷新合并 |
| 360 | [skyyyyyk/dsh-szg-token-report](https://github.com/skyyyyyk/dsh-szg-token-report) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin: token usage and account quota report — scan session logs for tokens/cost, and show provider subscription windows and API balances. · 时之光 Token 用量报表：会话日志用量 + 通道计价 + 账户额度/余额卡 |
| 361 | [small32/dsh-backup-transfer](https://github.com/small32/dsh-backup-transfer) | 0 | 2026-12-17 | 2026-12-17 | DSH plugin: back up profile config and every third-party plugin to any WebDAV server as a timestamped ZIP; restore fully or config-only; local ZIP export/import. |
| 362 | [smellingtiger/dsh-session-handoff](https://github.com/smellingtiger/dsh-session-handoff) | 0 | 2026-12-17 | 2026-12-17 | DSH plugin: a Handoff button under the last user message + /handoff command that ask the assistant to write a project handoff document for continuing in a fresh session. |
| 363 | [smileByLmy/dsh-auto-router](https://github.com/smileByLmy/dsh-auto-router) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 插件：把多个渠道的同名模型合并成「Auto」分组，按你手动排定的优先级自动挑渠道，限额/鉴权失败或重试 3 次仍不通时自动切到下一个。 |
| 364 | [soapwong/dsh-connect-xiaohuanxiong](https://github.com/soapwong/dsh-connect-xiaohuanxiong) | 0 | 2026-12-16 | 2026-12-16 | SenseTime Xiaohuanxiong (Raccoon) model relay plugin for DeepSeek Harness (dsh) |
| 365 | [Stontar/dsh-workspace-panes](https://github.com/Stontar/dsh-workspace-panes) | 0 | 2026-12-17 | 2026-12-17 | Scrollable, resizable workspace panes for the DSH sidebar: each workspace gets its own session window with a draggable divider; no more repeated Show more clicks. |
| 366 | [suifeng3051/dsh-baidu-library](https://github.com/suifeng3051/dsh-baidu-library) | 0 | 2026-12-17 | 2026-12-17 | 你的专属资料库，支持markdown文件编辑，并且同步到百度网盘 |
| 367 | [svchord/dsh-siyuan-connector](https://github.com/svchord/dsh-siyuan-connector) | 0 | 2026-12-16 | 2026-12-17 | 把思源笔记内置的 MCP 服务器接入 DeepSeek Harness，提供原生连接器设置页、可选 API Token 存储和按需工具加载。 |
| 368 | [svchord/dsh-tool-gitbash](https://github.com/svchord/dsh-tool-gitbash) | 0 | 2026-12-17 | 2026-12-17 | 面向 Windows 的 DeepSeek Harness 本地 Shell 插件：用本机 Git Bash 提供 bash 工具，并在其可用时隐藏宿主官方的 pwsh、pwsh_persistent 和 bash_persistent 工具及对应提示词。 |
| 369 | [sxdeng-hepyrion/dsh-scratch](https://github.com/sxdeng-hepyrion/dsh-scratch) | 0 | 2026-12-15 | 2026-12-16 | Disposable scratch workspace for DeepSeek Harness: its session logs and files are removed at every Host start, so throwaway questions and one-off scripts never accumulate in real projects. |
| 370 | [sxfang32/dsh-plugin](https://github.com/sxfang32/dsh-plugin) | 0 | 2026-12-17 | 2026-12-17 | Token Lens — DeepSeek Harness 原生 Token 用量仪表盘：读取本机真实会话，展示 7/30/90 天趋势、模型构成、会话明细与 CSV，支持可选人民币费用估算。A native DSH plugin for real local token usage. |
| 371 | [SYSUCY/dsh-agent-hub](https://github.com/SYSUCY/dsh-agent-hub) | 0 | 2026-12-17 | 2026-12-17 | DSH (DeepSeek Harness) right-sidebar plugin: auto-discover local AI agents, pick the ones you use, read-only official quota probes, local usage stats, daily free perks and task routing. |
| 372 | [TanHonN/dsh-easy-prompt](https://github.com/TanHonN/dsh-easy-prompt) | 0 | 2026-12-04 | 2026-12-17 | DSH 提示词增强插件 · An independently maintained prompt improvement plugin for DeepSeek Harness |
| 373 | [temotee2103/dsh-swoop](https://github.com/temotee2103/dsh-swoop) | 0 | 2026-12-16 | 2026-12-16 | 🇲🇾 Made in Malaysia. Swoop — Siri-style voice-first computer-use agent for DeepSeek Harness: watches your screen, drives mouse and keyboard, speaks one summary when done. Windows / macOS / Linux. |
| 374 | [textmind/dsh-tongzhou-fin-research](https://github.com/textmind/dsh-tongzhou-fin-research) | 0 | 2026-12-17 | 2026-12-17 | 同舟股市投研专家 · DeepSeek Harness 原生插件，支持 MCP 只读授权、行情、公告、研报与市场复盘 |
| 375 | [Tianjian/dsh-tencentcloud-mcp](https://github.com/Tianjian/dsh-tencentcloud-mcp) | 0 | 2026-12-16 | 2026-12-17 | DeepSeek Harness plugin for official Tencent Cloud MCP servers (CVM, TAT, Lighthouse, COS, AS) with credential UI, sidebar status panel, and on-demand tools. |
| 376 | [TianyaImpression/DSH_Plugin](https://github.com/TianyaImpression/DSH_Plugin) | 0 | 2026-12-17 | 2026-12-17 | 自制DeepSeek Harness的插件 |
| 377 | [toolsetlink/dsh-hive](https://github.com/toolsetlink/dsh-hive) | 0 | 2026-12-17 | 2026-12-17 | Hive Link · Watch DeepSeek Harness agents work in a 3D bee garden and replay recorded sessions. Install dsh-hive-link from npm. |
| 378 | [Torsimi/dsh-api-station](https://github.com/Torsimi/dsh-api-station) | 0 | 2026-12-16 | 2026-12-17 | API管理站：面向 DeepSeek Harness 的多站点模型网关，兼容 New API、Sub2API 与 OpenAI 兼容站点，按密钥管理模型组、请求协议、余额与用量。 |
| 379 | [Twelve212/dsh-restart-plus](https://github.com/Twelve212/dsh-restart-plus) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness restart, done right: a title-bar power menu + an agent-facing dsh_restart tool (native approval, restart only after the current reply finishes, optional resume message that wakes the session back up). |
| 380 | [unclelu/dsh-context-strata](https://github.com/unclelu/dsh-context-strata) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin that compresses consumed conversation context into compact, retrievable checkpoints. |
| 381 | [UNIEPOpep/dsh-request-body-guard](https://github.com/UNIEPOpep/dsh-request-body-guard) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 插件，提供请求体估算、可配置预算与手动减负，保留原始附件。 |
| 382 | [unknown3310v0/dsh-markdown-enhanced-preview](https://github.com/unknown3310v0/dsh-markdown-enhanced-preview) | 0 | 2026-12-17 | 2026-12-17 | Enhanced Markdown preview for the DeepSeek Harness right sidebar: diagrams, outline, citation buttons, image lightbox, and a markstream-vue renderer switch. |
| 383 | [vecyang1/dsh-user-system-prompt](https://github.com/vecyang1/dsh-user-system-prompt) | 0 | 2026-12-17 | 2026-12-17 | Global System prompt field for DeepSeek Harness. Append extra instructions to every agent from Settings → General. |
| 384 | [Venpor/dsh-global-manager](https://github.com/Venpor/dsh-global-manager) | 0 | 2026-12-15 | 2026-12-17 | Global manager for DeepSeek Harness: hidden built-in feature catalog, composer plan/build switch and skills picker, global skill management. |
| 385 | [Venpor/dsh-session-workspace-manager](https://github.com/Venpor/dsh-session-workspace-manager) | 0 | 2026-12-06 | 2026-12-17 | Session manager for DeepSeek Harness: archive sessions, assign ungrouped ones to workspaces, and delete archived sessions into a restorable trash. |
| 386 | [Very12345/dsh-web-connect](https://github.com/Very12345/dsh-web-connect) | 0 | 2026-12-17 | 2026-12-17 | Standalone DSH plugin: connect web ChatGPT/DeepSeek to local DSH with a CDP browser, Markdown, attachments and artifact sharing. No BSK. |
| 387 | [visiongaiatechnology/deepseek-pulse](https://github.com/visiongaiatechnology/deepseek-pulse) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin: live peak/off-peak tariff status, cache-aware session cost estimates in USD, and remaining DeepSeek account balance. Local UI in all 8 DSH languages. |
| 388 | [waknow/dsh-ui-tweaks](https://github.com/waknow/dsh-ui-tweaks) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness (DSH) UI tweaks plugin bundle: a collection of independently toggleable UI themes. · DSH Web 界面 UI 调整插件包：可独立开关的 UI 主题合集 |
| 389 | [WanderMzj/dsh-svg-witness](https://github.com/WanderMzj/dsh-svg-witness) | 0 | 2026-12-17 | 2026-12-17 | Replay SVG edits in DeepSeek Harness, identify out-of-scope changes, and extract a verified sequence to reproduce the first one. |
| 390 | [wang20181101/dsh-go-gh-prv](https://github.com/wang20181101/dsh-go-gh-prv) | 0 | 2026-12-17 | 2026-12-17 | DSH Go plugin: GitHub repositories and accelerated DSH Go updates |
| 391 | [wanghaidong161925-cmd/dsh-gemini-web-edge-provider](https://github.com/wanghaidong161925-cmd/dsh-gemini-web-edge-provider) | 0 | 2026-12-17 | 2026-12-17 | Google Gemini Web LLM provider for DeepSeek Harness: Hydrogen, Auto, Neon &amp; Carbon (Ultra) over zero-browser BG3 WebChannel streaming with client tool calling, isolated cookie renewal &amp; post-turn GzXR5e cleanup. |
| 392 | [wangyaofenghist/dsh-offload-store](https://github.com/wangyaofenghist/dsh-offload-store) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin: offload large tool results to a searchable local store |
| 393 | [wapliss/whatsapp-for-deepseek](https://github.com/wapliss/whatsapp-for-deepseek) | 0 | 2026-11-10 | 2026-12-17 | Connect your WhatsApp to DeepSeek Harness (dsh) with the Wapliss MCP server: read, summarize and send WhatsApp messages from DeepSeek V4 agents with your confirmation. Created by netdigitaltech. |
| 394 | [wascf7057-alt/dsh-plugin-better-bilibili](https://github.com/wascf7057-alt/dsh-plugin-better-bilibili) | 0 | 2026-12-17 | 2026-12-17 | 更好的B站：在 DeepSeek Harness 侧栏一键安装或更新 B站客户端本地补丁，并通过播放页右键菜单把当前视频交给哔哩下载姬（DownKyi）。 |
| 395 | [wayblink/dsh-pdf-toc](https://github.com/wayblink/dsh-pdf-toc) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin: bookmark outline navigation and clickable link annotations for the built-in PDF preview. |
| 396 | [wiikener/dsh-sensguard](https://github.com/wiikener/dsh-sensguard) | 0 | 2026-12-17 | 2026-12-17 | Local sensitive-data masking for DeepSeek Harness: shape-preserving placeholders, local restore, no model/provider/network in the loop. |
| 397 | [WillLeeMan/dsh-mathflow](https://github.com/WillLeeMan/dsh-mathflow) | 0 | 2026-12-17 | 2026-12-17 | MathFlow — DeepSeek Harness 的所见即所得数学公式编辑插件（MathLive + KaTeX）。支持模板、自然输入、收藏与 AI 回复公式还原。 |
| 398 | [wjj-8283/dsh-mail-chat](https://github.com/wjj-8283/dsh-mail-chat) | 0 | 2026-11-29 | 2026-12-17 | 把邮件变成 DeepSeek Harness 会话通道：邮件进来自动建会话，回合结束自动回信（Provider 可插拔 / 附件双向 / 邮件审批与指令） |
| 399 | [wkedong/dsh-service-board](https://github.com/wkedong/dsh-service-board) | 0 | 2026-12-17 | 2026-12-17 | DSH 服务看板插件：按工作区查看后台任务与终端服务，显示端口、进程与健康检查 · Service board for DSH |
| 400 | [work8mi/dsh-zero-g-xmas-ui](https://github.com/work8mi/dsh-zero-g-xmas-ui) | 0 | 2026-12-15 | 2026-12-17 | 反重力圣诞UI |
| 401 | [wujiwuxing/dsh-plugin-font-studio](https://github.com/wujiwuxing/dsh-plugin-font-studio) | 0 | 2026-12-17 | 2026-12-17 | DSH (DeepSeek Harness) Web GUI plugin: Font Studio |
| 402 | [WuMingZe01/ecommerce-visual-workbench](https://github.com/WuMingZe01/ecommerce-visual-workbench) | 0 | 2026-12-17 | 2026-12-17 | 一体化电商视觉工作台 |
| 403 | [Wuyh11/lab2-dsh-plugin](https://github.com/Wuyh11/lab2-dsh-plugin) | 0 | 2026-12-10 | 2026-12-17 | Lab2 Part 3: DeepSeek Harness (dsh) plugin |
| 404 | [wyf0613/dsh-travel-tools](https://github.com/wyf0613/dsh-travel-tools) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin: real POI / weather / trip-plan tools bridged from travel-agent |
| 405 | [Wyh-4/dsh-project-blueprint](https://github.com/Wyh-4/dsh-project-blueprint) | 0 | 2026-12-17 | 2026-12-17 | Generate a project structure and execution-logic blueprint before DeepSeek Harness creates any program. |
| 406 | [x-man97/dsh-remote-workspace](https://github.com/x-man97/dsh-remote-workspace) | 0 | 2026-12-17 | 2026-12-17 | Remote workspaces for DeepSeek Harness: remote DSH server, local rendering, remote plugin management and config/data sync. |
| 407 | [xiandxi-x/dsh-peak-hours](https://github.com/xiandxi-x/dsh-peak-hours) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness peak/off-peak pricing indicator: a compact chip with a click-to-open countdown popup. |
| 408 | [xiaocxiaohai666/dsh-prompt-board](https://github.com/xiaocxiaohai666/dsh-prompt-board) | 0 | 2026-12-13 | 2026-12-16 | DSH 插件：在页面里点选提示词词条填进正向/负向，把工作流交给本机 ComfyUI 跑，不离开应用。含 1440 条词库与解禁机制说明。 |
| 409 | [xiaoqi995/dsh-deepseek-acp-resume](https://github.com/xiaoqi995/dsh-deepseek-acp-resume) | 0 | 2026-12-16 | 2026-12-17 | DeepSeek ACP Resume — fix Unreal Engine 5.9 Unreal Assistant "Method not found: session/load" with DeepSeek Harness (DSH): visible plugin toggle, saved-transcript replay, resume old conversations after editor restart. |
| 410 | [xin96536129-art/dsh-media-video-downloader-pro](https://github.com/xin96536129-art/dsh-media-video-downloader-pro) | 0 | 2026-12-17 | 2026-12-17 | Video download plugin for DeepSeek Harness: resolution/fps/codec selection, Bilibili/Douyin/Xiaohongshu/yt-dlp, native folder picker. |
| 411 | [XingAur/dsh-novel-panel](https://github.com/XingAur/dsh-novel-panel) | 0 | 2026-12-17 | 2026-12-17 | 小说工作台 · DeepSeek Harness (DSH) 插件，支持本地 Markdown 写作、卷章书架、人物设定、伏笔追踪、AI 候选稿对比与起点 / 番茄发布辅助。 |
| 412 | [xuezhi123go/dsh-peakvalley](https://github.com/xuezhi123go/dsh-peakvalley) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek peak/off-peak scheduler for DeepSeek Harness (DSH): parks new DeepSeek turns during peak hours and resumes them automatically off-peak, with a persisted per-session switch. |
| 413 | [Xunflash/dsh-workflow-canvas](https://github.com/Xunflash/dsh-workflow-canvas) | 0 | 2026-12-17 | 2026-12-17 | Minimal extensible infinite canvas kernel for DeepSeek Harness (DSH) visual multi-agent workflows and skill packs. |
| 414 | [xutongxin1/dsh-enter-newline](https://github.com/xutongxin1/dsh-enter-newline) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin: Enter inserts a new line; Shift+Enter or Ctrl/Cmd+Enter sends. |
| 415 | [xwOvO/dsh-ui-brand-cleanup](https://github.com/xwOvO/dsh-ui-brand-cleanup) | 0 | 2026-12-17 | 2026-12-17 | 紧凑终端风格的 DeepSeek Harness 暗色主题。 |
| 416 | [xyhuangjia/dsh-app-workbench](https://github.com/xyhuangjia/dsh-app-workbench) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 的 App 工作台插件：侧边栏连接 iOS / Android / HarmonyOS 设备，编译运行项目并实时查看构建与应用日志。 |
| 417 | [Yaki-Blake/dsh-sidebar-manager](https://github.com/Yaki-Blake/dsh-sidebar-manager) | 0 | 2026-12-17 | 2026-12-17 | Manage DeepSeek Harness left sidebar entries: toggle entries from the plugin page, move unused ones into More, and persist settings locally. |
| 418 | [yh16266/dsh-egress-keeper](https://github.com/yh16266/dsh-egress-keeper) | 0 | 2026-12-17 | 2026-12-17 | Keeps a loopback egress proxy alive inside the DSH host so plugins that expect a local proxy URL keep working. |
| 419 | [yh16266/dsh-ofm-freepool-patch](https://github.com/yh16266/dsh-ofm-freepool-patch) | 0 | 2026-12-17 | 2026-12-17 | Keeps free-pool fixes applied to the installed dsh-our-free-model package in DeepSeek Harness. |
| 420 | [Yqghlx/dsh-acp-commands](https://github.com/Yqghlx/dsh-acp-commands) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness 的 ACP 面 slash 命令桥接插件：把 /compact 等内置命令通告给 Zed/Orca 等 ACP 客户端并拦截执行 |
| 421 | [yshao6854-png/dsh-aliyun-coupons](https://github.com/yshao6854-png/dsh-aliyun-coupons) | 0 | 2026-12-17 | 2026-12-17 | Aliyun cash coupon balance panel for DeepSeek Harness (QueryCashCoupons). |
| 422 | [yuchengpersonal/dsh-workspace-folders](https://github.com/yuchengpersonal/dsh-workspace-folders) | 0 | 2026-12-17 | 2026-12-17 | Attach multiple folders to one DeepSeek Harness workspace with a Codex-style folder editor and sandbox-aware extra writable roots. |
| 423 | [yvaine2007/dsh-context-manager](https://github.com/yvaine2007/dsh-context-manager) | 0 | 2026-12-16 | 2026-12-16 | dsh-上下文管理器 · DeepSeek Harness context manager: auto-compaction control + SQLite tool-output offload with ctx_search/ctx_resume |
| 424 | [YZ-max0/dsh-sag2-manager](https://github.com/YZ-max0/dsh-sag2-manager) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness plugin: browse the local SAG2 knowledge-base libraries and import files by drag-and-drop or file picker. |
| 425 | [ZavionWang/dsh-seatmate](https://github.com/ZavionWang/dsh-seatmate) | 0 | 2026-12-17 | 2026-12-17 | Seatmate — pin any DSH session in the right sidebar |
| 426 | [zbxll20260827/dsh-cgdg-bid-chenk](https://github.com/zbxll20260827/dsh-cgdg-bid-chenk) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness 插件：把央企投标与应答文件递交前合规自检技能注册为可调用的 cgdg-bid-chenk-plugin 技能，随包提供否决风险查漏清单。 |
| 427 | [ZenithRo/dsh-wordmaster-test](https://github.com/ZenithRo/dsh-wordmaster-test) | 0 | 2026-12-15 | 2026-12-16 | PC 微信词达人测试自动答题 DSH 插件（Windows）。 |
| 428 | [zhangmuchangqing/api-detect](https://github.com/zhangmuchangqing/api-detect) | 0 | 2026-12-07 | 2026-12-17 | API 检测 — DeepSeek Harness 插件：贴入 API 地址与 Key，30 秒判断可用性、速度与稳定性，通过后可一键登记模型（基于 dsh-api-probe 改造） |
| 429 | [zhangmuchangqing/dsh-pstack-mode](https://github.com/zhangmuchangqing/dsh-pstack-mode) | 0 | 2026-12-03 | 2026-12-17 | psatck coding mode for DeepSeek Harness: engineering playbooks, independent verification, and on-demand UI design. |
| 430 | [zhangyin1211350/dsh-viewflow](https://github.com/zhangyin1211350/dsh-viewflow) | 0 | 2026-12-17 | 2026-12-17 | Visual workflow blueprint for DeepSeek Harness: Agent cards, token/cost accounting, task and model editing, templates and schedules. |
| 431 | [ZHAOPENGqin/dsh-context-cleaner](https://github.com/ZHAOPENGqin/dsh-context-cleaner) | 0 | 2026-12-15 | 2026-12-16 | Context cleaner for DeepSeek Harness (DSH): clean a session's model context by turn and fork a clean session from a completed turn. |
| 432 | [zjbyxy/dsh-jarvis-startup](https://github.com/zjbyxy/dsh-jarvis-startup) | 0 | 2026-12-17 | 2026-12-17 | J.A.R.V.I.S.-style reactor, nebula, eight-briefing tour and armor HUD startup animation for DeepSeek Harness. |
| 433 | [zjsss900/DSH-dfy-toolbox](https://github.com/zjsss900/DSH-dfy-toolbox) | 0 | 2026-12-17 | 2026-12-17 | 把已验证的操作沉淀成可复用工具：统一入口、三级披露，token 开销恒定 · DSH bundle plugin — verified operations as reusable tools, single entry point, constant token cost. |
| 434 | [zjufishboy/dsh-lan-service](https://github.com/zjufishboy/dsh-lan-service) | 0 | 2026-12-17 | 2026-12-17 | DeepSeek Harness (DSH) plugin: LAN gateway plus parameter-free QR confirmation page in Settings |
| 435 | [zoglmk/dsh-session-deletion](https://github.com/zoglmk/dsh-session-deletion) | 0 | 2026-12-16 | 2026-12-16 | Session deletion plugin for DeepSeek Harness: confirmed single/batch deletion with attachment cleanup and hardening. |
| 436 | [ZPaqsdh/dsh-enhance-suite](https://github.com/ZPaqsdh/dsh-enhance-suite) | 0 | 2026-12-16 | 2026-12-16 | DSH 桌面板增强套件：提示词增强 / 撤回与编辑 / 快拍截图 / Agent 浏览器控制 / 人设+活人记忆 / 技能与 MCP 管理器 / 扩展中心，一个包一次装齐（DeepSeek Harness 桌面板插件合集） |
| 437 | [zxd2010/dsh-zhantai-question](https://github.com/zxd2010/dsh-zhantai-question) | 0 | 2026-12-17 | 2026-12-17 | 展台拍题：给学校智慧黑板用的 DSH 插件。调用展台摄像头拍题、圈画并输入问题，一键把标注图片发给当前对话的 AI；支持本地图片兜底，可离线安装。 |
| 438 | [zxppxz2/codetree](https://github.com/zxppxz2/codetree) | 0 | 2026-12-17 | 2026-12-17 | CodeTree: C# compile diagnostics, Roslyn semantic call graph, git diff impact and review toolkit (WPF + CLI + DeepSeek Harness plugin). |
| 439 | [zy2755/dsh-wb-timeline](https://github.com/zy2755/dsh-wb-timeline) | 0 | 2026-12-17 | 2026-12-17 | WorkBuddy-style question ruler navigator for DeepSeek Harness desktop (cordis plugin) |
| 440 | [zzl0244/dsh-model-fallback-mini](https://github.com/zzl0244/dsh-model-fallback-mini) | 0 | 2026-12-17 | 2026-12-17 | Model fallback plugin for DSH: when the primary model hits a quota limit, rate limit, auth failure or provider outage, the same turn switches to a fallback route. |
| 441 | [zzl0244/dsh-session-handoff-lite](https://github.com/zzl0244/dsh-session-handoff-lite) | 0 | 2026-12-17 | 2026-12-17 | Minimal session handoff plugin for DSH: creates one sibling session in the current workspace and delivers a fixed-format handoff summary that never auto-executes. |
| 442 | [zzl0244/dsh-session-mytrash](https://github.com/zzl0244/dsh-session-mytrash) | 0 | 2026-12-17 | 2026-12-17 | Session trash bin for DSH: configurable retention, grace window before permanent deletion, automatic adoption after a handoff, manual restore. |
| 443 | [zzw-lab/llm-workbench](https://github.com/zzw-lab/llm-workbench) | 0 | 2026-12-17 | 2026-12-17 | LLM ????????????????? token ??????????? SKILLS ?? |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 1739321142/DevTools-Custom-Beautification-Plugin-for-DeepseekHarness-Class
- 937862061/dsh-project-workbench
- alibaba/loongsuite-pilot
- aturzone/dsh-bidi
- aturzone/dsh-harness-tuning
- aturzone/dsh-locale-fa
- axuan-1314/dsh-keepsake
- curo22/dsh-wb400-guard
- dyh203930-netizen/dsh-sidebar-colors
- FlutterSoul/dsh-git-workbench
- flywalker68/dsh-memory-keeper
- Fridheim1/Awesome-DSH-Plugins
- guicaiyue/dsh-task-cards
- hyhmrright/brooks-lint
- JayDataEngineer/melite
- jcaiagent7143-ui/linkdigest-mcp
- kuyueliuhun-ctrl/dsh-qq-notify
- lingsamuel/dsh-firefox-shimmer
- lingsamuel/dsh-for-codex
- lingsamuel/dsh-gestures
- lingsamuel/dsh-plugin-reinstall
- lingsamuel/dsh-search-everywhere
- lingsamuel/dsh-simplify-path
- lingsamuel/dsh-terminal-sync
- lingsamuel/dsh-workspace-pulse
- Maximora-byte/dsh-tool-arg-normalizer
- Mzgnk/dsh-bz
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- proteuscrypto/wapliss-for-deepseek
- QiuXu-Tech/memex
- Sakayorilove/dsh-laurel
- sluminositys/dsh-artifactloop
- theRMM714/llm-for-dsh
- wednesday-solutions/chime-scheduler
- wzqfwanj/dsh-sidebar-workspace-groups
- wzqfwanj/dsh-workspace-files-actions
- xiaojiuop/dsh-wallpaper-studio
- xin96536129-art/dsh-video-downloader-pro
- YV919/dmxapi-dsh
- zilliztech/memsearch
- zrk222/code-factory
- zuiyouli/dsh-workflow-ui
