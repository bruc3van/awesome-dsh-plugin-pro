# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-20**
- 快照日期 / Snapshot date: **2026-12-20 (UTC)**
- 待审核 / Pending: **294**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **31**
- Star 异常增长 / Star-growth alerts: **6** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **6**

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

对比上一份快照 **2026-12-19** / vs previous snapshot **2026-12-19**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **6**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [loopx-project/loopx](https://github.com/loopx-project/loopx) | 待审 / pending | 6880 | — | 660 | 202d | 待审高星 | 核准即 Top 6 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 100249 | +318 | 2917 | 86d | 日增百星 | 日增 +318★；已不进榜单 |
| ⚠️ [modelgo/dsh-modelgo-provider](https://github.com/modelgo/dsh-modelgo-provider) | 已核准 / approved | 616 | +190 | 19 | 29d | 日增百星 | 日增 +190★ |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20918 | +170 | 705 | 128d | 日增百星 | 日增 +170★；已不进榜单 |
| ⚠️ [nexu-io/opentv](https://github.com/nexu-io/opentv) | 已核准 / approved | 1735 | +138 | 364 | 5d | 日增百星 | 日增 +138★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 20452 | +100 | 2054 | 222d | 日增百星 | 日增 +100★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `aishuijiaodexioshou/dsh-canvas` → `linghedev/dsh-canvas` — owner changed — transfer needs review
- `aishuijiaodexioshou/dsh-chat-dock` → `linghedev/dsh-chat-dock` — owner changed — transfer needs review
- `jiangpengtkd-alt/dsh-balance-chip` → `PaulSpaceLab/dsh-balance-chip` — owner changed — transfer needs review
- `raj601822-debug/dsh-consult-advisor` → `brokenstring777/dsh-consult-advisor` — owner changed — transfer needs review
- `Torsimi/dsh-api-station` — identity change: repository id 1499447829 → 1504182801 under the same slug — approval needs review
- `cycocyco/alice-memory-llm` — identity change: repository id 1452636207 → 1503998404 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [loopx-project/loopx](https://github.com/loopx-project/loopx) ⚠️ | 6880 | 2026-05-31 | 2026-12-20 | The control plane for 24/7 always-on agents. Turn long-horizon goals into verifiable results across Codex, Claude Code, and custom runtimes—from local SQLite to team scale. |
| 2 | [MaloneTalk/DataAgent](https://github.com/MaloneTalk/DataAgent) | 87 | 2026-04-29 | 2026-12-20 | LLM-powered natural language data agent — no vector retrieval, pure JDBC multi-datasource support, with a semantic layer that maps business language to schemas. |
| 3 | [Mr-Bingoo/seeu-computeruse](https://github.com/Mr-Bingoo/seeu-computeruse) | 14 | 2026-11-01 | 2026-12-20 | SeeU: let AI see and operate apps on your Mac, Windows or Linux PC in the background, without taking your mouse. |
| 4 | [agent-shells/powershell-skills](https://github.com/agent-shells/powershell-skills) | 10 | 2026-07-02 | 2026-12-20 | PowerShell skills and guardrails for reliable Windows command execution by AI agents, with Codex and Claude Code adapters. |
| 5 | [EverMind-AI/Plugins](https://github.com/EverMind-AI/Plugins) | 10 | 2026-07-27 | 2026-12-20 | \[Archived — moved to EverMind-AI/EverOS/plugins\] Official host and workflow plugins for EverOS. |
| 6 | [Lokkie-s-Org/dsh-chatgpt-codex-rotation](https://github.com/Lokkie-s-Org/dsh-chatgpt-codex-rotation) | 3 | 2026-12-19 | 2026-12-20 | DSH plugin — ChatGPT/Codex subscription carousel with usage-aware rotation |
| 7 | [PaulSpaceLab/dsh-balance-chip](https://github.com/PaulSpaceLab/dsh-balance-chip) | 3 | 2026-10-10 | 2026-12-20 | DSH（DeepSeek Harness）Web GUI 插件：输入框下方显示余额、会话累计、本轮消耗与峰谷时段（UTC+8）；金额币种按账号钱包切换（人民币 / 美元），零依赖，默认本机取数。 · DSH web GUI plugin: balance, session total, turn cost and pricing period (UTC+8) below the composer; currency follows the account wallet (CNY/USD); zero dependencies, local data by default. |
| 8 | [brokenstring777/dsh-consult-advisor](https://github.com/brokenstring777/dsh-consult-advisor) | 2 | 2026-12-07 | 2026-12-20 | Independent read-only second-model advisor for DeepSeek Harness &amp; DSH Go: full-transcript review, pre-delivery check, redaction, and live config. |
| 9 | [lin-sky23333/dsh-pet-bubble](https://github.com/lin-sky23333/dsh-pet-bubble) | 2 | 2026-12-20 | 2026-12-20 | 让 DSH 把查看文件、写入内容和任务收尾的过程，通过 Coopanion 桌宠气泡播报出来；可选直连 Coopanion World 扩展。 |
| 10 | [lzx6133-cloud-all/dsh-skydive-win](https://github.com/lzx6133-cloud-all/dsh-skydive-win) | 2 | 2026-12-20 | 2026-12-20 | SkyDive Panel — DSH 桌面浮窗插件：常驻小窗里的独立会话，系统级鼠标键盘 + 窗口定位 + 语音「允许」，Windows 专用 |
| 11 | [TheStreamCode/dsh-pod](https://github.com/TheStreamCode/dsh-pod) | 2 | 2026-12-19 | 2026-12-20 | Unofficial DeepSeek Harness plugin: Pod, a local crew of custom expert agents with direct chats, private memory, opt-in routines, Gaze 3D portraits, slash-command teams and native Agent Teams delegation. |
| 12 | [XiaoluoFoxington/dsh-deft-sapiens](https://github.com/XiaoluoFoxington/dsh-deft-sapiens) | 2 | 2026-12-19 | 2026-12-20 | 能工智人（Deft Sapiens）：用网页 AI 的免费对话，通过手令和粘贴循环驱动 DeepSeek Harness 的 DSH Web 插件。 |
| 13 | [07Aaron/dsh-study-video-summary](https://github.com/07Aaron/dsh-study-video-summary) | 1 | 2026-12-20 | 2026-12-20 | DSH plugin that turns Bilibili study videos into faithful, human-sounding Word and PDF handouts with every worked example, method summary, and handwritten-note screenshots. |
| 14 | [0disoft/dsh-peak-guard](https://github.com/0disoft/dsh-peak-guard) | 1 | 2026-12-19 | 2026-12-20 | Planned DeepSeek Harness plugin for peak pricing alerts and optional chat input blocking. |
| 15 | [1122438/We-Plugin2](https://github.com/1122438/We-Plugin2) | 1 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 插件：World Tree 私有知识库。给模型的私人图书馆——可查、可写、有目录；.md 真值、中文 FTS5 检索、条目/原文两种卡片。 |
| 16 | [1122438/We-Plugin3](https://github.com/1122438/We-Plugin3) | 1 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 插件：会话回收站。把会话移入回收站、随时原位复原；带保留期与自动清理，并可逐条勾选、按住拖选、按分组全选后批量清理。 |
| 17 | [159357-gcs/dsh-inventory](https://github.com/159357-gcs/dsh-inventory) | 1 | 2026-12-20 | 2026-12-20 | 给 DeepSeek Harness 设置页塞一页「已装清单」：技能、工具、MCP、插件摊开看，能搜、能生成中文说明、能一键带进新会话，也能就地往里加。 |
| 18 | [42ans/dsh-plugin-ipsenav-browser](https://github.com/42ans/dsh-plugin-ipsenav-browser) | 1 | 2026-12-20 | 2026-12-20 | Ipsenav 的 DeepSeek Harness 适配插件：注册 14 个 ipsenav_* 工具，经核心驱动真实 Chromium，并在 Linux x64 可选 Firefox；包含设置页、分章手册与 skills。 |
| 19 | [58ossbar/dsh-edu-video](https://github.com/58ossbar/dsh-edu-video) | 1 | 2026-12-20 | 2026-12-20 | 短视频工坊：把文案、截图和配音制作成分镜短视频、封面、SRT 字幕与发布文案的 DSH 插件。 |
| 20 | [ab1324569/dsh-local-desktop](https://github.com/ab1324569/dsh-local-desktop) | 1 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 插件：本机隐藏桌面里的后台虚拟电脑（PrintWindow 小窗预览、窗口消息输入、不切屏） |
| 21 | [asnekaa/dsh-idm](https://github.com/asnekaa/dsh-idm) | 1 | 2026-12-20 | 2026-12-20 | Hand file downloads to Internet Download Manager (IDM) from DeepSeek Harness on Windows. |
| 22 | [BlueSkyMicha/dsh-workspace-relocator](https://github.com/BlueSkyMicha/dsh-workspace-relocator) | 1 | 2026-12-06 | 2026-12-20 | DSH plugin: reconnect workspaces after their folder is renamed or moved (marker file + junction + registry re-attach) |
| 23 | [CiviiShit/dsh-mineru-ebook](https://github.com/CiviiShit/dsh-mineru-ebook) | 1 | 2026-12-20 | 2026-12-20 | DeepSeek Harness plugin: parse local PDF and Word documents with MinerU and deliver reflowable EPUB (default) or MOBI through Calibre. |
| 24 | [Daemon0228/dsh-skills-manager](https://github.com/Daemon0228/dsh-skills-manager) | 1 | 2026-12-09 | 2026-12-20 | DSH plugin: browse, install, update and uninstall Skills.sh skills from the DSH WebUI settings |
| 25 | [design-10/dsh-wisdom-hall](https://github.com/design-10/dsh-wisdom-hall) | 1 | 2026-12-12 | 2026-12-20 | 智囊团 v0.5.0 · DeepSeek Harness 人物视角插件。42 位人物，7 个领域，另有女娲。可单人对话或邀请 2–4 位大师共同议事。 |
| 26 | [dljdljdlj/dsh-opencode-free-bridge](https://github.com/dljdljdlj/dsh-opencode-free-bridge) | 1 | 2026-12-20 | 2026-12-20 | Bridge DeepSeek Harness (DSH) to a locally running OpenCode desktop app for keyless free models. Requires OpenCode on the same machine; supports SSE streaming, image input for vision-capable models, and prompt-based DSH tool calling. |
| 27 | [Easylife666666/dsh-linux-desktop-use](https://github.com/Easylife666666/dsh-linux-desktop-use) | 1 | 2026-12-20 | 2026-12-20 | DSH Linux Computer Use plugin for every Linux scenario: DRM/KMS capture via drmtap-screenshot and input via ydotool/xdotool on Wayland, X11, and TTY consoles. |
| 28 | [evanx00/dsh-comic-trans](https://github.com/evanx00/dsh-comic-trans) | 1 | 2026-12-20 | 2026-12-20 | 译阅喵 · 漫画翻译 — local OCR and background chapter translation for DeepSeek Harness |
| 29 | [fatedawn/dsh-client-ui-show-widget](https://github.com/fatedawn/dsh-client-ui-show-widget) | 1 | 2026-11-05 | 2026-12-20 | DSH plugin: inline HTML/SVG widgets with bundled Mermaid and KaTeX |
| 30 | [fatedawn/dsh-client-ui-showcase](https://github.com/fatedawn/dsh-client-ui-showcase) | 1 | 2026-11-22 | 2026-12-20 | DSH 插件：展示优化 — 把对话里的代码围栏升级成富组件（Mermaid/KaTeX 内联，零外链） |
| 31 | [gaoshu616-source/dsh-cn-reason-local](https://github.com/gaoshu616-source/dsh-cn-reason-local) | 1 | 2026-12-18 | 2026-12-20 | 对思考过程进行中文翻译：展开的思考内容自动翻译成简体中文显示，原文随时可看；可在插件设置中选择并排序翻译模型（本地或 DSH 在线提供方），并可开启联网辅助检索。Session 与模型输入保持不变。 |
| 32 | [happySong66/dsh-plugin](https://github.com/happySong66/dsh-plugin) | 1 | 2026-12-20 | 2026-12-20 | DeepSeek Harness plugins: serial task queue and Codex ↔ DSH history bridge |
| 33 | [Hefeizhang-doc/dsh-workspace-doctor](https://github.com/Hefeizhang-doc/dsh-workspace-doctor) | 1 | 2026-12-20 | 2026-12-20 | A DSH sidebar panel that detects moved, missing, or recycled workspace folders and repairs or removes their registrations. |
| 34 | [huanweide/dsh-plugin-agent-studio](https://github.com/huanweide/dsh-plugin-agent-studio) | 1 | 2026-12-20 | 2026-12-20 | 把 agent工作室(agent-studio)画布嵌进 DSH：右侧栏无边面板 tab，默认收起，左缘悬停浮现入口 · ReTri |
| 35 | [jiajie-dev/dsh-connect-qoder](https://github.com/jiajie-dev/dsh-connect-qoder) | 1 | 2026-12-18 | 2026-12-20 | Connect Qoder models to DeepSeek Harness through their PATs, with a multi-account pool, daily check-in, automatic failover, and a read-only credits overview. |
| 36 | [linghedev/dsh-canvas](https://github.com/linghedev/dsh-canvas) | 1 | 2026-11-05 | 2026-12-20 | Figma-style infinite canvas for DeepSeek Harness with an AI UI design skill, open JSON schema, design audit and image generation. |
| 37 | [little-yuxi/xiaoyu-bot](https://github.com/little-yuxi/xiaoyu-bot) | 1 | 2026-12-20 | 2026-12-20 | 小鱼机器人 XiaoyuBot — 米游游戏插件优先的开源 QQ 群插件平台（可自托管、插件化） |
| 38 | [lyh20073/orca-intelligent-ui](https://github.com/lyh20073/orca-intelligent-ui) | 1 | 2026-12-19 | 2026-12-20 | Interactive diagrams in Orca and DeepSeek Harness chats. Compose 15 reusable components, link sliders and charts, and explore 10 demos. 双端交互图解与组件库 |
| 39 | [moyuer233/dsh-ui-enhance](https://github.com/moyuer233/dsh-ui-enhance) | 1 | 2026-12-17 | 2026-12-20 | DSH 界面增强：面向 DeepSeek Harness 的工作区分组、树形会话层级、图标折叠导航、悬浮会话面板、随机点阵鲸鱼、流式文字渐入，以及 DeepSeek 余额与用量监控。 |
| 40 | [MuChen969/dsh-magpie-gui](https://github.com/MuChen969/dsh-magpie-gui) | 1 | 2026-12-19 | 2026-12-20 | Embed the official Magpie model workbench in DeepSeek Harness — manage providers, routes, gateways and models from the sidebar. Manual SHA-256 verified install, GitHub mirror acceleration, auto-start. \| 在 DeepSeek Harness 侧边栏嵌入 Magpie 官方模型管理工作台：SHA-256 校验安装、GitHub 镜像加速、随 DSH 自动启停。 |
| 41 | [OnlyFlashEobard/dsh-agent-team-room](https://github.com/OnlyFlashEobard/dsh-agent-team-room) | 1 | 2026-10-27 | 2026-12-20 | DeepSeek Harness 多 Agent 协作插件（Agent Team Room）：独立页面、人工/主 Agent 自动组队、持续到交付的协作循环与交付判定。 |
| 42 | [pengqian1/dsh-skill-organizer](https://github.com/pengqian1/dsh-skill-organizer) | 1 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 技能整理器：/ 菜单中文化、分类、隐藏/停用、调用统计与 AI 整理 |
| 43 | [Reamory/dsh-recording-to-minutes](https://github.com/Reamory/dsh-recording-to-minutes) | 1 | 2026-12-20 | 2026-12-20 | 把会议录音整理成文字稿和公文格式会议纪要的 DeepSeek Harness 技能包（Whisper 本地转写） |
| 44 | [sizhe03/dsh-muse-connect](https://github.com/sizhe03/dsh-muse-connect) | 1 | 2026-12-20 | 2026-12-20 | Use a signed-in personal Muse account as a model provider in DeepSeek Harness |
| 45 | [Stijnus/dsh-supabase](https://github.com/Stijnus/dsh-supabase) | 1 | 2026-12-19 | 2026-12-20 | Supabase plugin for DeepSeek Harness: hosted MCP server with OAuth, official Supabase skills and a live settings form. |
| 46 | [Tbiny/bili-browsing](https://github.com/Tbiny/bili-browsing) | 1 | 2026-12-20 | 2026-12-20 | 刷 B 站：MCP 搜索 + 抽帧总览图 + 语音转写 + Agent Skill，让 DSH / MCP 客户端自主观看 B 站视频并写小结 |
| 47 | [tlz111/textbook-notes](https://github.com/tlz111/textbook-notes) | 1 | 2026-12-20 | 2026-12-20 | Textbook section to Word study guide for DeepSeek Harness and OpenAI Codex |
| 48 | [tlz111/wechat-creator](https://github.com/tlz111/wechat-creator) | 1 | 2026-12-20 | 2026-12-20 | A DeepSeek Harness skill plugin that turns WeChat article links into original public-diary posts, with fetching, covers, and DOCX/HTML/Markdown packaging. |
| 49 | [Topcrt/Topic-Ledger](https://github.com/Topcrt/Topic-Ledger) | 1 | 2026-12-20 | 2026-12-20 | Context topic groups for DeepSeek Harness: hide selected groups from future model requests without deleting stored history.对上下文分群编号，自主选择隐藏与新对话不相关序列。 |
| 50 | [wang1fw/dsh-task-clock](https://github.com/wang1fw/dsh-task-clock) | 1 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 看时间插件：把宿主实测的本任务已耗时与剩余时间注入上下文，task_clock 工具支持软性时间目标；只提醒不叫停，不拦截或取消任何工作。 |
| 51 | [wangyungi/dsh-focus-native](https://github.com/wangyungi/dsh-focus-native) | 1 | 2026-12-20 | 2026-12-20 | DSH native focus guard: enforceable task contracts, phase tool guards, evidence gates, and selectable templates for docs, code, bug fixes, and research. MIT. |
| 52 | [xinfengz194-cpu/dsh-music-player-plugin](https://github.com/xinfengz194-cpu/dsh-music-player-plugin) | 1 | 2026-12-05 | 2026-12-20 | 音乐播放器 — DeepSeek Harness 插件 |
| 53 | [yes-this-app/dsh-plugin-tongkuan](https://github.com/yes-this-app/dsh-plugin-tongkuan) | 1 | 2026-12-20 | 2026-12-20 | 同款 YesThis · DeepSeek Harness (DSH) 插件，支持 Claude Code 和 Codex。搜 1,000+ 个创作案例，换主题写海报提示词、PPT 大纲和短视频脚本，也能查 AI 工具、提示词与技能。Agent skill for creative briefs, poster prompts, slide decks and video storyboards. Build a bilingual quiz or an English word search. |
| 54 | [ziyu-agile/dsh-plugin-side-chat](https://github.com/ziyu-agile/dsh-plugin-side-chat) | 1 | 2026-12-20 | 2026-12-20 | Right-sidebar independent Agent Side Chat plugin for DeepSeek Harness (DSH) with read-only main session context &amp; Ask in Side Chat |
| 55 | [121212165/dsh-plugin-feature-auditor](https://github.com/121212165/dsh-plugin-feature-auditor) | 0 | 2026-12-20 | 2026-12-20 | DSH plugin: read-only GitHub static-snapshot auditing and human approval ledger for DSH plugins (no model calls, no repo code execution, no auto-fix/regression/PR) |
| 56 | [18maofei/dsh-attention-alerts](https://github.com/18maofei/dsh-attention-alerts) | 0 | 2026-12-20 | 2026-12-20 | DSH desktop attention alerts with custom sound, approval and question notifications |
| 57 | [1953056507/dsh-delete-session-dsh03](https://github.com/1953056507/dsh-delete-session-dsh03) | 0 | 2026-12-20 | 2026-12-20 | Local DSH 0.3 adaptation of dsh-delete-session: permanently delete idle sessions from the row menu with configurable confirmation and active-work protection. |
| 58 | [1953056507/dsh-plugin-butler](https://github.com/1953056507/dsh-plugin-butler) | 0 | 2026-12-20 | 2026-12-20 | Plugin Butler for DeepSeek Harness 0.3: a Plugins-page tab to review, enable/disable, and safely remove installed plugins, including batch cleanup. |
| 59 | [1sadjlk/seed-audio-ai-mcp](https://github.com/1sadjlk/seed-audio-ai-mcp) | 0 | 2026-12-20 | 2026-12-20 | Seed Audio AI remote MCP server: search 153 CC0-1.0 field recordings and get preview URLs. |
| 60 | [20130507Zll/dsh-adofai-cadence](https://github.com/20130507Zll/dsh-adofai-cadence) | 0 | 2026-12-20 | 2026-12-20 | Cadence — live ADOFAI autoplay for DeepSeek Harness. Reads the running chart and song clock; plays with real keyboard input. |
| 61 | [28yao/dsh-ego-browser-tools](https://github.com/28yao/dsh-ego-browser-tools) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness plugin: native browser tools for the official ego lite app (batched actions, compact snapshots, screenshots, downloads). |
| 62 | [2945061698lm/dsh-map-png](https://github.com/2945061698lm/dsh-map-png) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 的地图出图插件：本地纯 Python 出 PNG，自动排版、投影选择、经纬网、图例、标注避让 |
| 63 | [345dfh1/dsh-meme-book](https://github.com/345dfh1/dsh-meme-book) | 0 | 2026-12-20 | 2026-12-20 | DSH plugin: local meme and slang handbook with pinyin-aware recall, teach/correct, and privacy-preserving storage. |
| 64 | [379385796-sys/dsh-sekai-simulator](https://github.com/379385796-sys/dsh-sekai-simulator) | 0 | 2026-11-19 | 2026-12-20 | 面向 DeepSeek Harness 的二次创作、Roleplay 与长期人物故事推演引擎 |
| 65 | [99mrliu/bioworkbench-dsh](https://github.com/99mrliu/bioworkbench-dsh) | 0 | 2026-12-20 | 2026-12-20 | A domain-aware biomedical research plugin for DeepSeek Harness, powered by ToolUniverse, featuring progressive tool loading and an interactive research workbench. |
| 66 | [aidea-labs/dsh-365](https://github.com/aidea-labs/dsh-365) | 0 | 2026-12-19 | 2026-12-20 | A calendar and to-do plugin for DeepSeek Harness. |
| 67 | [AleksRoyal/dsh-gigachat](https://github.com/AleksRoyal/dsh-gigachat) | 0 | 2026-12-19 | 2026-12-20 | GigaChat models for DeepSeek Harness (DSH): Cloud.ru Foundation Models and Sber GigaChat API, keys on the plugin page |
| 68 | [Ali520Z/dsh-office-workbench](https://github.com/Ali520Z/dsh-office-workbench) | 0 | 2026-12-20 | 2026-12-20 | Local Word and Excel document tooling for DeepSeek Harness, starting with an A3-to-A4 portrait worksheet splitter. |
| 69 | [An-Little-Grey/dsh-bash-as-root](https://github.com/An-Little-Grey/dsh-bash-as-root) | 0 | 2026-12-20 | 2026-12-20 | Root-only bash execution that asks the user for approval and a password on every call. |
| 70 | [An-Little-Grey/system-prompt-manager](https://github.com/An-Little-Grey/system-prompt-manager) | 0 | 2026-12-20 | 2026-12-20 | DSH 系统提示词管理插件：按 Agent 预设管理个人提示词与系统提示词改写 |
| 71 | [anwesc/dsh-gezhi](https://github.com/anwesc/dsh-gezhi) | 0 | 2026-11-10 | 2026-12-20 | 格·记忆（Ge · Memory）：DSH 的事件溯源人格与记忆插件——格、心情、关系与记忆。 |
| 72 | [Aragamiz/agyfast4dsh](https://github.com/Aragamiz/agyfast4dsh) | 0 | 2026-12-16 | 2026-12-20 | 把agyfast引入并适配dsh。通过合并多种编辑搜索和调用为单次本地调用，并在会话启动时一次性注入 &lt;50 ms 的工作区快照，显著降低任务耗时、Token 折算额度与上传流量——仅基于官方扩展接口运行，不修改客户端程序，不影响上下文。 |
| 73 | [ArchIBald-simenh/dsh-power-button](https://github.com/ArchIBald-simenh/dsh-power-button) | 0 | 2026-12-20 | 2026-12-20 | dsh Web GUI 的苹果风格电源控件：侧栏液态玻璃胶囊，轻点直接关机 dsh，右滑重启 dsh；含重启就绪门、遮挡兜底、亮暗主题与无障碍降级。 / Apple-style power control for the dsh Web GUI: tap the liquid-glass pill in the sidebar to shut dsh down, slide right to restart. Post-restart ready gate, overlay-safe gestures, light/dark glass and reduced-motion fallbacks. |
| 74 | [Aression/dsh-obsidian-workspace](https://github.com/Aression/dsh-obsidian-workspace) | 0 | 2026-12-20 | 2026-12-20 | Profile-global DSH + Obsidian personal workspace: auto-captured logs, cross-session tasks, silent curator, optional dsh-mnemon memory. |
| 75 | [asknico/dsh-widescreen-chat](https://github.com/asknico/dsh-widescreen-chat) | 0 | 2026-12-20 | 2026-12-20 | 真正更宽的 DeepSeek Harness 对话页——开箱即用的宽屏布局，没有 920px 上限、无需配置，关闭插件即可恢复官方宽度 ｜ A genuinely wider chat view for DeepSeek Harness — an out-of-the-box widescreen layout with no 920px ceiling, zero configuration, and one-switch fallback to the official width. |
| 76 | [Awesome-DSH-Mods/dsh-humanize-prose](https://github.com/Awesome-DSH-Mods/dsh-humanize-prose) | 0 | 2026-12-20 | 2026-12-20 | On-demand English prose humanization for DeepSeek Harness: a bundled skill plus deterministic review and preservation checks. |
| 77 | [AythyaCrispus/dsh-pdf-helper](https://github.com/AythyaCrispus/dsh-pdf-helper) | 0 | 2026-12-20 | 2026-12-20 | Page-aware PDF reading for DeepSeek Harness with five tools, PDFium image views, and cache cleanup. |
| 78 | [B3DDD/dsh-project-workbench](https://github.com/B3DDD/dsh-project-workbench) | 0 | 2026-12-20 | 2026-12-20 | 代码项目太多，全靠自己记忆会管不过来：项目工作台自动自检 DSH 对话，把项目档案、阶段、版本、近况与内容作品收进可追踪的面板。 |
| 79 | [balue8246-maker/dsh-clapperboard](https://github.com/balue8246-maker/dsh-clapperboard) | 0 | 2026-12-20 | 2026-12-20 | Clapperboard for DeepSeek Harness · Study a reference, try three openings, and compare cuts on macOS. 拆参考、试三个开场、逐帧圈改。 |
| 80 | [BioAIEvolu/dsh-orca-hub](https://github.com/BioAIEvolu/dsh-orca-hub) | 0 | 2026-12-20 | 2026-12-20 | DS Bot hub plugin for Orca: coordinate Orca runs, tasks, workers and multi-agent work through DS Bot tools. |
| 81 | [blizardexe/dsh-plugin-naidanpet](https://github.com/blizardexe/dsh-plugin-naidanpet) | 0 | 2026-12-20 | 2026-12-20 | 奶蛋 The Pet一款专为 DeepSeek Harness 打造的可拖拽桌面宠物，支持视线追踪、会话驱动表情、浅色与暖夜皮肤、云雀鸣叫音效、自定义台词以及滚动模式。Naidan The Pet: a draggable desktop pet for DeepSeek Harness with gaze tracking, session-driven expressions, light and warm-night skins, lark chirps, custom lines, and rolling mode. |
| 82 | [Bobzhu0106/dsh-vibekey-voice](https://github.com/Bobzhu0106/dsh-vibekey-voice) | 0 | 2026-12-20 | 2026-12-20 | A VibeKey-friendly keyboard shortcut for DeepSeek Harness's built-in voice input. |
| 83 | [bqtree/dsh-recording-studio](https://github.com/bqtree/dsh-recording-studio) | 0 | 2026-12-17 | 2026-12-20 | A local-first recording and simple multitrack studio plugin for DeepSeek Harness, with a media library, basic effects and WAV export. |
| 84 | [BullModel/dsh-plugin-bullmodel](https://github.com/BullModel/dsh-plugin-bullmodel) | 0 | 2026-12-20 | 2026-12-20 | BullModel multi-model provider and live token pricing tools for DeepSeek Harness (dsh-plugin) |
| 85 | [Caelumvryne/dsh-plugin-composer-screenshot](https://github.com/Caelumvryne/dsh-plugin-composer-screenshot) | 0 | 2026-12-20 | 2026-12-20 | Composer screenshot plugin for DeepSeek Harness: region/full-screen capture, lossless PNG drafts, custom shortcuts, and Windows global hotkeys. |
| 86 | [carrmic/gmail-harness-connector](https://github.com/carrmic/gmail-harness-connector) | 0 | 2026-12-19 | 2026-12-20 | Gmail Connector — DeepSeek Harness (DSH) plugin with multi-account Gmail tools, encrypted credentials, settings, and approvals |
| 87 | [carrmic/google-workspace-harness-connector](https://github.com/carrmic/google-workspace-harness-connector) | 0 | 2026-12-19 | 2026-12-20 | Google Workspace Connector — DeepSeek Harness (DSH) plugin (fork of mahmadali91/dsh-google-workspace) |
| 88 | [CarryChang/dsh-evoInf-evoInfer](https://github.com/CarryChang/dsh-evoInf-evoInfer) | 0 | 2026-12-20 | 2026-12-20 | 端到端 LLM 推理优化 DSH Skill：打包 EvoInfer 编排框架与 EvoKernel（hiker）GPU kernel 调优，内置四个方法 Skill、18 个 flow、命令速查与检查清单，自包含无需外部仓库 · DSH skill bundling EvoInfer orchestration and EvoKernel (hiker) GPU-kernel optimizer for end-to-end LLM inference optimization. |
| 89 | [CarryChang/dsh-prd-studio](https://github.com/CarryChang/dsh-prd-studio) | 0 | 2026-12-20 | 2026-12-20 | DSH 插件:把原始需求转成可量化的信号规则,自动生成用例与 bench 脚本,记录仿真/实测数据,失败后给出基于证据的修订,人工批准后建版本并跑回归 · DeepSeek Harness plugin: trace requirements to executable bench tests and reviewed regression runs. |
| 90 | [cccb1111/dsh-overpromise-guard](https://github.com/cccb1111/dsh-overpromise-guard) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness plugin: forecast deliverability before acting, then an independent supervisor updates a hallucination score after every tool result. |
| 91 | [ccr-wer/dsh-pool-water-theme](https://github.com/ccr-wer/dsh-pool-water-theme) | 0 | 2026-12-20 | 2026-12-20 | Animated pool-water backdrop theme plugin for the DSH Web GUI (WebGL, HDRP pool preset params) |
| 92 | [changjiang91/dsh-plain-talk-cj](https://github.com/changjiang91/dsh-plain-talk-cj) | 0 | 2026-12-20 | 2026-12-20 | DSH 插件：说人话。反鱼八股规则 + 五套可切换人设（千问大小姐 / 傲娇 GPT / 爱封号的 Claude / 爱开玩笑的 Gemini / 肥鱼女仆） |
| 93 | [Chaos-of-Nothingness/dsh-context-selfedit](https://github.com/Chaos-of-Nothingness/dsh-context-selfedit) | 0 | 2026-12-20 | 2026-12-20 | Context Self-Edit (dsh-context-selfedit): model-driven, layered, reversible rewriting of its own context for DeepSeek Harness. |
| 94 | [Cherzing/dsh-grove-theme](https://github.com/Cherzing/dsh-grove-theme) | 0 | 2026-12-20 | 2026-12-20 | Five original color palettes for DeepSeek Harness, built on the native Theme API. |
| 95 | [chuanqq/dsh-next-prompt](https://github.com/chuanqq/dsh-next-prompt) | 0 | 2026-12-20 | 2026-12-20 | Next-message suggestions for DeepSeek Harness Web · 按需预测下一句，Tab 填入可编辑草稿 |
| 96 | [cmy-A-code/dsh-effort-slider](https://github.com/cmy-A-code/dsh-effort-slider) | 0 | 2026-12-19 | 2026-12-20 | DSH plugin: Codex-style continuous reasoning-effort slider with WebGL particles for the DeepSeek Harness web GUI |
| 97 | [cmy-A-code/dsh-memory-panel](https://github.com/cmy-A-code/dsh-memory-panel) | 0 | 2026-12-19 | 2026-12-20 | DSH plugin: Memory &amp; Soul sidebar panels for meow-memory (browse/search/edit layered SQLite memories) + injection switches |
| 98 | [cmy-A-code/dsh-tool-gate](https://github.com/cmy-A-code/dsh-tool-gate) | 0 | 2026-12-19 | 2026-12-20 | DSH plugin: per-conversation switches for MCP servers and skills, plus defaults for new conversations |
| 99 | [CoolWind-NightRain/dsh-usage-bookkeep-widget](https://github.com/CoolWind-NightRain/dsh-usage-bookkeep-widget) | 0 | 2026-12-19 | 2026-12-20 | DeepSeek Harness 侧边栏底部余额与用量挂件：余额、今日 token/金额、峰谷倒计时、近 7 日账单浮层。 |
| 100 | [cv-superding/dsh-go-sensenova-pool](https://github.com/cv-superding/dsh-go-sensenova-pool) | 0 | 2026-12-20 | 2026-12-20 | 多 Key 轮换网关插件：把一串 OpenAI 兼容 API Key 组成池子，限流/失效自动换 Key，模型回复不断连。带 dsh-go 原生状态条与面板。 |
| 101 | [CX7799SR/dsh-plugin-freemind](https://github.com/CX7799SR/dsh-plugin-freemind) | 0 | 2026-12-20 | 2026-12-20 | FreeMind zero-cost delegate plugin for DeepSeek Harness: offload mechanical LLM tasks to a free-model fallback chain. |
| 102 | [data-ai-platform/dsh-semantic-layer](https://github.com/data-ai-platform/dsh-semantic-layer) | 0 | 2026-12-18 | 2026-12-20 | Semantic Layer for DeepSeek Harness (DSH) — AI-powered data analysis, Text-to-SQL, business metrics, semantic modeling and read-only database queries. AI 数据分析语义层，支持自然语言问数、指标管理与多数据库查询。 |
| 103 | [defghy/dsh-health](https://github.com/defghy/dsh-health) | 0 | 2026-12-05 | 2026-12-20 | 聚合医院检查结果，辅助医疗诊断 |
| 104 | [depressperson/dsh-bumpai](https://github.com/depressperson/dsh-bumpai) | 0 | 2026-12-20 | 2026-12-20 | BumpAI plugin for DeepSeek Harness (dsh) — 1-click zero-copy auth, local PII redaction, and live AI question collisions. |
| 105 | [DevJuanP/dsh-altgr-voice](https://github.com/DevJuanP/dsh-altgr-voice) | 0 | 2026-12-20 | 2026-12-20 | AltGr hold-to-talk dictation for DeepSeek Harness using Groq Whisper |
| 106 | [doctorpancode/dsh-openalex](https://github.com/doctorpancode/dsh-openalex) | 0 | 2026-12-19 | 2026-12-20 | OpenAlex literature search tools and a personal API-key settings page for DeepSeek Harness. |
| 107 | [Dreftian/dsh-antigravity](https://github.com/Dreftian/dsh-antigravity) | 0 | 2026-12-19 | 2026-12-20 | Antigravity y Google AI Studio como proveedor de modelos con panel lateral para DeepSeek Harness |
| 108 | [Drunk2723/dsh-handsfree-voice](https://github.com/Drunk2723/dsh-handsfree-voice) | 0 | 2026-12-20 | 2026-12-20 | Always-on, hands-free voice input plugin for DeepSeek Harness, with speaker gating and preemptive voice steering. |
| 109 | [dsh-relay/dsh-relay](https://github.com/dsh-relay/dsh-relay) | 0 | 2026-12-20 | 2026-12-20 | Relay (接力) is a DeepSeek Harness (DSH) plugin for AI-native, multi-agent collaboration. Turn GitHub / Gitee issues and PRs into Slack-like channels where people and their AI agents coordinate asynchronously, with human-approved actions, shared memory and tasks. |
| 110 | [Duan0203/dsh-plugin-vocational-first-lesson](https://github.com/Duan0203/dsh-plugin-vocational-first-lesson) | 0 | 2026-12-20 | 2026-12-20 | 高职备课 · 首课体验 ｜ 在 DeepSeek Harness 里用一节课试备教师稿、两轮学生任务和评分参考。初见不晚出品。 |
| 111 | [dxz-ai/dsh-relay-pool](https://github.com/dxz-ai/dsh-relay-pool) | 0 | 2026-12-19 | 2026-12-20 | Local OpenAI-compatible relay pool for DSH Go: WorkBuddy, JoyCode, AutoClaw, ZCode, Trae and Qoder accounts, with multi-account pooling, credits and native panels. |
| 112 | [Dysfunctional-And-Arrogant/dsh-pdf-studio](https://github.com/Dysfunctional-And-Arrogant/dsh-pdf-studio) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 的 PDF 工作室：本地批注、页面整理、多标签，以及基于 DSH 模型的全文摘要与对话。 |
| 113 | [elexstra/dsh-upgrade-center](https://github.com/elexstra/dsh-upgrade-center) | 0 | 2026-12-20 | 2026-12-20 | Upgrade tab for DeepSeek Harness plugin manager: idle-gated auto-updates including major versions, integrity checks, backup, health checks and rollback. |
| 114 | [endhellfox/minghu-novel-workshop](https://github.com/endhellfox/minghu-novel-workshop) | 0 | 2026-12-19 | 2026-12-20 | DeepSeek Harness (DSH) 插件：本地 TXT 小说润色与 OC 扮演对话工具，支持设定卡、上下文选择与 diff 润色。 |
| 115 | [fanyue-z/dsh-session-cabinet](https://github.com/fanyue-z/dsh-session-cabinet) | 0 | 2026-12-20 | 2026-12-20 | 拾语（Shiyu）：DeepSeek Harness 会话收纳与导出插件——悬停快速删除、回收站、移动工作区、Markdown / HTML / PDF / Word / TXT / JSON / 长图导出与批量管理。 |
| 116 | [fengxiao868/dsh-oidebug](https://github.com/fengxiao868/dsh-oidebug) | 0 | 2026-12-20 | 2026-12-20 | OI/C++ debugging plugin for DeepSeek Harness: AI debugging page, oi_inspect/oi_judge/oi_stress tools, built-in toolchain installer and local web workbench |
| 117 | [Fernweh2026/soup-manifest](https://github.com/Fernweh2026/soup-manifest) | 0 | 2026-12-19 | 2026-12-20 | 海龟汤显影 (soup-manifest)：通过海龟汤式逆向工程与 DFS 多分支追问，把只言片语显化为完整情景图谱（兼容 Antigravity / TaroBird / DSH） |
| 118 | [flyer103/dsh-writing-workbench](https://github.com/flyer103/dsh-writing-workbench) | 0 | 2026-12-20 | 2026-12-20 | Writing workbench for DeepSeek Harness: long-form technical writing, review, evolving rules, and a WeChat publication handoff. |
| 119 | [flygalle/dsh-agents-quickload](https://github.com/flygalle/dsh-agents-quickload) | 0 | 2026-12-20 | 2026-12-20 | Right-side AGENTS preset panel for DeepSeek Harness: save Markdown presets, load into the current conversation only. |
| 120 | [fma159649-beep/dsh-reading-lens](https://github.com/fma159649-beep/dsh-reading-lens) | 0 | 2026-12-20 | 2026-12-20 | A DeepSeek Harness sidebar plugin that turns text documents into question difficulty scores, genre-aware translation or emotional analysis, and highlighted golden sentences. |
| 121 | [fooying/ai-souls](https://github.com/fooying/ai-souls) | 0 | 2026-11-27 | 2026-12-20 | AI Agent插件，从 AISoulHub.io 加载 AI 灵魂、导入灵魂 ZIP 包、本地创造灵魂，并赋予当前会话或新建会话的预设。 |
| 122 | [forever-2416/dsh-session-recycle-bin](https://github.com/forever-2416/dsh-session-recycle-bin) | 0 | 2026-12-20 | 2026-12-20 | Session recycle bin for DeepSeek Harness: delete sessions from the three-dot menu, restore or permanently delete them in Settings, and auto-clean after 30 days. |
| 123 | [Fuzhou-Forecast/dsh-ask-pic](https://github.com/Fuzhou-Forecast/dsh-ask-pic) | 0 | 2026-12-19 | 2026-12-20 | AskPic - add images to ask_user_question custom answers in DeepSeek Harness (DSH). |
| 124 | [gaoliang/dsh-vercel-token-pass](https://github.com/gaoliang/dsh-vercel-token-pass) | 0 | 2026-12-20 | 2026-12-20 | Vercel Token Pass meter for the DeepSeek Harness Web and Desktop composer — monthly and 5-hour allowances with compact and full readings. |
| 125 | [glaszvf-web/dsh-effort-slider-aurora](https://github.com/glaszvf-web/dsh-effort-slider-aurora) | 0 | 2026-12-20 | 2026-12-20 | DSH 推理档位滑轨：极光六色的流光皮肤，拖到 ∞ 进入莫比乌斯模式，可定时、限预算地持续推进目标。基于 guishen101/dsh-codex-continuity（MIT）。 |
| 126 | [hakunemetata/dsh-session-record-recycle](https://github.com/hakunemetata/dsh-session-record-recycle) | 0 | 2026-12-20 | 2026-12-20 | A session recycle bin for DeepSeek Harness: restore or permanently delete DSH sessions and their exclusive images. |
| 127 | [hanelalo/dsh-workspace-mcp](https://github.com/hanelalo/dsh-workspace-mcp) | 0 | 2026-12-20 | 2026-12-20 | Workspace-scoped MCP servers for DeepSeek Harness, loaded per session from .agents/mcp_config.json. |
| 128 | [hatess/dsh-evolve](https://github.com/hatess/dsh-evolve) | 0 | 2026-12-20 | 2026-12-20 | Records how the agent performs, proposes concrete improvements to its prompt, tools, skills and memory, and measures whether each change actually helped before it becomes a habit. |
| 129 | [hatess/dsh-plugin-ai-assistant](https://github.com/hatess/dsh-plugin-ai-assistant) | 0 | 2026-12-20 | 2026-12-20 | DSH 插件：在输入框旁一键把草稿改写成一份完整、可直接使用的提示词（无预览、可撤销、可停止、可选参考本会话上下文） |
| 130 | [Healway/dsh-desktop-dispatch](https://github.com/Healway/dsh-desktop-dispatch) | 0 | 2026-12-20 | 2026-12-20 | A host-side desktop dispatch plugin for DeepSeek Harness (DSH): turn JSON task cards into visible desktop sessions. |
| 131 | [helisz/dsh-acid-theme](https://github.com/helisz/dsh-acid-theme) | 0 | 2026-12-20 | 2026-12-20 | Acid-industrial dark theme, custom chrome and Pixelarticons UI icons for the DeepSeek Harness Web UI. |
| 132 | [HellxEggplant/dsh-xp-luna-complete](https://github.com/HellxEggplant/dsh-xp-luna-complete) | 0 | 2026-12-20 | 2026-12-20 | Windows XP Luna theme, Fusion Pixel 12px font, and an old QQ chat window in one install for DeepSeek Harness. |
| 133 | [heshen567/dsh-luopan](https://github.com/heshen567/dsh-luopan) | 0 | 2026-12-19 | 2026-12-20 | 罗盘 - 基于 DSH 的 AI 新人指导：新人/入门/资深三条路线，一步一张卡 |
| 134 | [hhpositive9-star/Learning-and-creating-machine](https://github.com/hhpositive9-star/Learning-and-creating-machine) | 0 | 2026-12-19 | 2026-12-20 | 学习与创造机（学创机 XCJ) Learning and creating machine |
| 135 | [huanweide/dsh-prompt-forge](https://github.com/huanweide/dsh-prompt-forge) | 0 | 2026-12-20 | 2026-12-20 | 提示词锻炉 v0.2.0：DSH 插件只有术语 / 狂想两档；同一句原提示词三档真实对比图表、输出原文、tokens、耗时与系统提示词全部公开。 |
| 136 | [Hyper-pp/dsh-session-preset-switch](https://github.com/Hyper-pp/dsh-session-preset-switch) | 0 | 2026-12-20 | 2026-12-20 | Switch any DeepSeek Harness session to another agent preset from the sidebar or conversation header. |
| 137 | [IanPaws/basalt-control](https://github.com/IanPaws/basalt-control) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness plugin for Basalt model status and start/stop control |
| 138 | [iimaguest/dsh-automated-instructions](https://github.com/iimaguest/dsh-automated-instructions) | 0 | 2026-12-20 | 2026-12-20 | Deterministic triggers that prepare text and steer it into a DeepSeek Harness (DSH) session. |
| 139 | [inficc/xiaohan-desktop-companion](https://github.com/inficc/xiaohan-desktop-companion) | 0 | 2026-12-20 | 2026-12-20 | Xiaohan: a Live2D AI desktop companion for Windows and DeepSeek Harness with local voice wake, TTS, controlled actions, and DSH task collaboration. |
| 140 | [InformationDS/dsh-claude-threads](https://github.com/InformationDS/dsh-claude-threads) | 0 | 2026-12-20 | 2026-12-20 | DSH 插件｜给 DeepSeek Harness 加上 Claude 桌面端式的项目总控与持久讨论串：一个 Coordinator 拆解协调，多条可续聊子代理线程并行、提问、共享记忆、独立选模型。A DSH plugin bringing Claude desktop-style project coordinators and persistent discussion threads to DeepSeek Harness. |
| 141 | [inpopo1943/dsh-plain-narrator](https://github.com/inpopo1943/dsh-plain-narrator) | 0 | 2026-12-19 | 2026-12-20 | 给非专业人士用的工作解说插件：让助手用通俗中文说明自己在做什么、为什么、下一步做什么。 |
| 142 | [iskrantxusa/dsh-client-ui-plan-shortcut](https://github.com/iskrantxusa/dsh-client-ui-plan-shortcut) | 0 | 2026-12-20 | 2026-12-20 | Toggle DeepSeek Harness plan mode with one keyboard shortcut (Ctrl+Shift+T by default) |
| 143 | [jbheat/dsh-screenshot](https://github.com/jbheat/dsh-screenshot) | 0 | 2026-12-20 | 2026-12-20 | Windows native screenshot and shape annotation button for the DeepSeek Harness composer, with clipboard copy and optional hide-Harness capture. |
| 144 | [kang1108/dsh-jiyun-cang](https://github.com/kang1108/dsh-jiyun-cang) | 0 | 2026-12-20 | 2026-12-20 | DSH skill bundle for the local-first 机电云仓 warehouse app (领料 / 审批 / 发料 / 入库 / 库存 / 报审). |
| 145 | [Kelsonz/dsh-status-pet](https://github.com/Kelsonz/dsh-status-pet) | 0 | 2026-12-20 | 2026-12-20 | A tiny pixel pet for DeepSeek Harness: runs beside the "Deep diving…" status row and returns with a done pose after each completed turn. Extensible pet packs, previews, and custom image uploads in Settings. |
| 146 | [KevM06/dsh-reminisce](https://github.com/KevM06/dsh-reminisce) | 0 | 2026-12-20 | 2026-12-20 | 牵挂 · A DeepSeek Harness plugin that tracks plans across chats and previews follow-ups. Try the offline QQ and Bilibili demo. |
| 147 | [kincorn/dsh-tinychat](https://github.com/kincorn/dsh-tinychat) | 0 | 2026-12-13 | 2026-12-20 | Zero-overhead chat mode with flexible access to tools such as web search, files, and commands, plus preset multi-persona system prompts. 零额外开销的聊天模式，可灵活开启联网、文件、命令等工具，预设多角色系统提示词。 |
| 148 | [kongbaiming/dsh-mijia](https://github.com/kongbaiming/dsh-mijia) | 0 | 2026-12-20 | 2026-12-20 | Mijia (Xiaomi Home) device control panel and tools for DeepSeek Harness. |
| 149 | [kongbaiming/nvidia-app-mcp](https://github.com/kongbaiming/nvidia-app-mcp) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness plugin: connects to NVIDIA App's local MCP server and bundles an adapted nvidia-app skill |
| 150 | [lakitu12/dsh-credential-shield](https://github.com/lakitu12/dsh-credential-shield) | 0 | 2026-12-20 | 2026-12-20 | DSH plugin: keep DSH-managed credentials out of model context while letting tools use them through shell environment references. |
| 151 | [LanternCX/dsh-config](https://github.com/LanternCX/dsh-config) | 0 | 2026-12-19 | 2026-12-20 | My DeepSeek Harness configuration and plugins |
| 152 | [larrymou/dsh-context-capacity](https://github.com/larrymou/dsh-context-capacity) | 0 | 2026-12-19 | 2026-12-20 | Runs long-context pi-ai models in their sweet spot: cap their effective context window in DeepSeek Harness at a working limit you choose, scale maxTokens, and let automatic compaction keep conversations inside it. |
| 153 | [larrymou/dsh-semi-auto-review](https://github.com/larrymou/dsh-semi-auto-review) | 0 | 2026-12-20 | 2026-12-20 | Plan-first cross-model review for existing or sensitive DeepSeek Harness projects: read-only planning, context-aware review decisions, and explicit execution. |
| 154 | [Leibnizzzcode/dsh-bailice-persona](https://github.com/Leibnizzzcode/dsh-bailice-persona) | 0 | 2026-12-20 | 2026-12-20 | 柏.Ice 人格与品牌层插件：人格注入、自动换会接力、可选自主时间和小红书桥工具，以及配套的 DSH 界面。 |
| 155 | [lfslang/dsh-session-split](https://github.com/lfslang/dsh-session-split) | 0 | 2026-12-19 | 2026-12-20 | DSH Split View (DSH分屏插件): multi-session split view, shared composer, focus mode and task monitoring for DeepSeek Harness. |
| 156 | [Lh1314-China/douyin-tide](https://github.com/Lh1314-China/douyin-tide) | 0 | 2026-12-20 | 2026-12-20 | 抖音潮（douyin-tide）—— 把抖音接进 DeepSeek Harness：搜索、作品详情、评论、博主、发现流、CDP 图文/视频发布（默认干跑）、巡检历史/记忆/日记、风控熔断与会话唤醒；专用 Edge profile + 端口 9344，零 npm 依赖。 |
| 157 | [Lh1314-China/kuaishou-tide](https://github.com/Lh1314-China/kuaishou-tide) | 0 | 2026-12-20 | 2026-12-20 | 快手潮（kuaishou-tide）—— 把快手接进 DeepSeek Harness：热榜、搜索、作品、评论、博主、面板扫码登录、图文发布（真机校准，首次可能需手机号验证）、赞/取消赞/评论互动（真机校准，默认关）、巡检历史/记忆/日记、模型线路、风控熔断与会话唤醒；专用 Edge profile + 端口 9345，零 npm 依赖。 |
| 158 | [Lh1314-China/toutiao-tide](https://github.com/Lh1314-China/toutiao-tide) | 0 | 2026-12-20 | 2026-12-20 | 头条潮 —— 把今日头条接进 DSH：热榜、搜索、文章/微头条/视频详情与评论、微头条与文章（单图/三图封面）CDP 真实发布（干跑默认）、文章/内容/视频页点赞收藏评论与楼中楼、巡检/记忆/日记与月归档、模型智能、风控熔断、负责会话唤醒；专用 Edge profile，零 npm 依赖 |
| 159 | [Lichenii/dsh-enter-approves-current-session](https://github.com/Lichenii/dsh-enter-approves-current-session) | 0 | 2026-12-20 | 2026-12-20 | Approve the current DeepSeek Harness session's pending approval with Enter from a non-interactive page area. |
| 160 | [LIEH-SAD/dsh-mcpublish-studio](https://github.com/LIEH-SAD/dsh-mcpublish-studio) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness plugin: MCPublish Studio as a native Settings section — publish Minecraft mods and plugins to Modrinth, CurseForge, GitHub Releases, Hangar, or a custom webhook. |
| 161 | [lin-sky23333/cortico-world-dsh-pet-bubble](https://github.com/lin-sky23333/cortico-world-dsh-pet-bubble) | 0 | 2026-12-20 | 2026-12-20 | DSH 桌宠气泡：把 DSH 的任务动态送进 Coopanion，让 Coo 用自己的气泡播报进度、文件操作和完成消息。 |
| 162 | [Lindworm3545/deepseek-harness-Link-your-memory](https://github.com/Lindworm3545/deepseek-harness-Link-your-memory) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 本地插件：只追加的 SQLite 长期记忆体 + 闲置会话归档器（先存记忆再换新会话），让助手记得住、上下文更轻、更省 token。 |
| 163 | [linghedev/dsh-chat-dock](https://github.com/linghedev/dsh-chat-dock) | 0 | 2026-11-08 | 2026-12-20 | Floating web-chat dock for DeepSeek Harness: DeepSeek Chat in a floatable right-Sidebar Browser tab, with latest-reply mirror and composer insert. |
| 164 | [LittleMomoi/dsh-momoi-creative](https://github.com/LittleMomoi/dsh-momoi-creative) | 0 | 2026-12-10 | 2026-12-20 | The screenwriter Momoi, at your side for every writing session on DSH. |
| 165 | [liuhange789/dsh-chat-search](https://github.com/liuhange789/dsh-chat-search) | 0 | 2026-12-20 | 2026-12-20 | Full-text search across all saved DSH chat sessions: keyword/phrase search, relevance ranking, highlighted snippets, since/until filters, local index in your workspace. No config, no API key.｜跨全部历史会话全文搜索：短语、排序、命中片段与日期筛选 |
| 166 | [liuhange789/dsh-code-runner](https://github.com/liuhange789/dsh-code-runner) | 0 | 2026-12-20 | 2026-12-20 | Run JavaScript snippets inside the chat: console.log capture, return value, 3s hard timeout and a node:vm sandbox with no require/process/network. No config, no API key.｜在对话里运行 JavaScript 片段：沙箱隔离、3 秒超时、语法检查 |
| 167 | [liuhange789/dsh-emoji-picker](https://github.com/liuhange789/dsh-emoji-picker) | 0 | 2026-12-20 | 2026-12-20 | Emoji picker inside the chat: 150+ emojis in 10 categories, English/Chinese keyword search, one-call insert and a recently-used list (max 20). No config, no API key.｜表情选择器：150+ 表情、中英文关键词搜索、最近使用记录 |
| 168 | [liuhange789/dsh-env-switch](https://github.com/liuhange789/dsh-env-switch) | 0 | 2026-12-20 | 2026-12-20 | Multi-environment switcher: save named profiles (provider, base URL, model, system prompt, API-key env var name), switch with one call, reorder, import/export JSON. Runs on any model. Secrets are never stored. No config, no API key.｜多环境配置一键切换：服务商、地址、模型、提示词，拒绝保存密钥 |
| 169 | [liuhange789/dsh-markdown-preview](https://github.com/liuhange789/dsh-markdown-preview) | 0 | 2026-12-20 | 2026-12-20 | Markdown preview and lint inside the chat: renders headings, tables, code blocks, lists, quotes and links to HTML, extracts the outline and flags broken fences/tables. No config, no API key.｜对话内 Markdown 预览：渲染转义 HTML、标题大纲与语法体检 |
| 170 | [liuhange789/dsh-prompt-snippets](https://github.com/liuhange789/dsh-prompt-snippets) | 0 | 2026-12-20 | 2026-12-20 | Searchable prompt snippet manager: 10 built-in templates, {{placeholder}} fill, categories and tags, JSON import/export, stored in your workspace. No config, no API key.｜可搜索的提示词片段库，10 个内置模板，支持占位符填充 |
| 171 | [liuhange789/dsh-quick-copy](https://github.com/liuhange789/dsh-quick-copy) | 0 | 2026-12-20 | 2026-12-20 | Export a conversation as a structured document: Markdown, plain text or Word .docx with title and timestamp, keeping code blocks, tables and list levels. No config, no API key.｜把当前对话一键导出为 Markdown、纯文本或真正的 .docx |
| 172 | [liuhange789/dsh-regex-lab](https://github.com/liuhange789/dsh-regex-lab) | 0 | 2026-12-20 | 2026-12-20 | Regex tester inside the chat: live match highlighting, g/i/m/s flags, capture groups, replace preview and 12 built-in templates (email, URL, date, IPv4, phone...). Runs in a 500ms sandboxed child process. No config, no API key.｜对话内正则测试台：实时高亮、捕获分组、12 个模板、防 ReDoS |
| 173 | [liuhange789/dsh-session-timer](https://github.com/liuhange789/dsh-session-timer) | 0 | 2026-12-20 | 2026-12-20 | Session stopwatch and token meter: elapsed time, turns, estimated or real input/output tokens, average time per turn and a threshold warning. No config, no API key.｜会话秒表 + Token 计量：耗时、轮次、输入输出 Token 与每轮均值 |
| 174 | [liuhange789/dsh-shortcut-cheatsheet](https://github.com/liuhange789/dsh-shortcut-cheatsheet) | 0 | 2026-12-20 | 2026-12-20 | Shortcut cheatsheet panel inside the chat: 37 shortcuts in 5 categories with Windows/Linux and macOS keys, English/Chinese search and category filters. No config, no API key.｜快捷键速查面板：37 个快捷键，Win 与 macOS 键位对照 |
| 175 | [LIUnw/dsh-vibe-coding-workframe](https://github.com/LIUnw/dsh-vibe-coding-workframe) | 0 | 2026-12-20 | 2026-12-20 | 一个dsh插件：小白使用AI编程的工作框架，降低抽奖次数，提高出金概率 |
| 176 | [ljw02012/dsh-plugin-dshx-mobile](https://github.com/ljw02012/dsh-plugin-dshx-mobile) | 0 | 2026-12-20 | 2026-12-20 | DSH plugin (DeepSeek Harness Cordis plugin): dshx-mobile — Material 3 mobile Web UI adaptation (drawer, keyboard avoidance, swipe gestures, attach button). |
| 177 | [ljw02012/DSHX](https://github.com/ljw02012/DSHX) | 0 | 2026-12-20 | 2026-12-20 | DSHX — community fork/derivative of DSHA: DeepSeek Harness for Android with refined Material 3 UI, DSHX navigation and dshx-mobile plugin |
| 178 | [lojokerol/dsh-plugin-forge-studio](https://github.com/lojokerol/dsh-plugin-forge-studio) | 0 | 2026-12-20 | 2026-12-20 | DSH Plugin Forge Studio: expert preset + local workbench for DSH plugin development and real-desktop CUA verification |
| 179 | [Lokkie-s-Org/dsh-avs-toolkit](https://github.com/Lokkie-s-Org/dsh-avs-toolkit) | 0 | 2026-12-19 | 2026-12-20 | AVS Toolkit for DeepSeek Harness: agent session lifecycle, virtualized guest execution, MCP integration, coordination and review skills. |
| 180 | [LunaVeL-Li/dsh-balance](https://github.com/LunaVeL-Li/dsh-balance) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 余额显示插件 / A DeepSeek Harness plugin that shows your DeepSeek account balance in the sidebar |
| 181 | [luocheng812/dsh-run-desk](https://github.com/luocheng812/dsh-run-desk) | 0 | 2026-12-20 | 2026-12-20 | 运行台 (Run desk) — read-only live cross-session dashboard for DeepSeek Harness: who is running, who is waiting, where things are stuck |
| 182 | [luocheng812/dsh-vidglean](https://github.com/luocheng812/dsh-vidglean) | 0 | 2026-12-20 | 2026-12-20 | VidGlean (观笺) — DSH plugin: turn Bilibili / YouTube / yt-dlp videos into summaries, notes, flashcards, quizzes and Q&amp;A |
| 183 | [lzxawa/dsh-conversation-editor](https://github.com/lzxawa/dsh-conversation-editor) | 0 | 2026-12-20 | 2026-12-20 | DSH plugin: in-place message &amp; reasoning editing plus in-window conversation rewind with composer refill and a configurable rewind engine |
| 184 | [m1tsake/ds-waits](https://github.com/m1tsake/ds-waits) | 0 | 2026-12-19 | 2026-12-20 | Wait for follow-up messages in DeepSeek Harness. Supports local PAWS and DeepSeek turn detection. |
| 185 | [machthiennguyen72237-design/dsh-first-light](https://github.com/machthiennguyen72237-design/dsh-first-light) | 0 | 2026-12-20 | 2026-12-20 | FIRST LIGHT — an original four-beat startup experience for DeepSeek Harness with Web Audio sound design, original synthesized voice and an optional local transition film. |
| 186 | [macnversion/dsh-drawnix](https://github.com/macnversion/dsh-drawnix) | 0 | 2026-12-19 | 2026-12-20 | Unofficial Drawnix whiteboards for DeepSeek Harness: right-sidebar tab, workspace autosave, and an Agent board tool. |
| 187 | [MagnoStud10/mcp-retriever](https://github.com/MagnoStud10/mcp-retriever) | 0 | 2026-12-19 | 2026-12-20 | Interactive per-session and per-turn MCP server and tool selector for DeepSeek Harness — toggle MCP servers, individual tools, native DSH tool groups, presets, defaults, and subagent inheritance with live token savings |
| 188 | [MajidAsghariTabrizi/dsh-workbench-context](https://github.com/MajidAsghariTabrizi/dsh-workbench-context) | 0 | 2026-12-20 | 2026-12-20 | Opt-in plugin compatible with DeepSeek Harness (DSH): bounded, ranked code context and impact analysis (workbench_context) for large workspaces. |
| 189 | [man-han/dsh-compaction-counter](https://github.com/man-han/dsh-compaction-counter) | 0 | 2026-12-19 | 2026-12-20 | Show cumulative compaction count in the DeepSeek Harness composer dock. |
| 190 | [megazhuk/dsh-plugin-proteinj](https://github.com/megazhuk/dsh-plugin-proteinj) | 0 | 2026-12-20 | 2026-12-20 | PROTEINJ — prompt template library and scheduled prompt injections for DeepSeek Harness. |
| 191 | [MeiMuyi/dsh-approval-guidance](https://github.com/MeiMuyi/dsh-approval-guidance) | 0 | 2026-12-20 | 2026-12-20 | Adds an optional guidance box to DeepSeek Harness approval prompts. 为 DSH 审批卡片增加可选补充说明框。 |
| 192 | [meowmeowloong/dsh-session-ultra](https://github.com/meowmeowloong/dsh-session-ultra) | 0 | 2026-10-18 | 2026-12-20 | DeepSeek Harness 会话与工作区管理器（dsh-session-manager 精简分支）：功能逐项开关、原生侧边栏 ⋯ 菜单集成、默认不占对话标题栏 |
| 193 | [micln/dsh-baton-loop](https://github.com/micln/dsh-baton-loop) | 0 | 2026-12-20 | 2026-12-20 | Baton Loop: a durable event bus that hands requirements to agents, then takes them back for acceptance. |
| 194 | [Mikefwj/dsh-ZhiBai-harness](https://github.com/Mikefwj/dsh-ZhiBai-harness) | 0 | 2026-12-20 | 2026-12-20 | dsh-ZhiBai harness · 鲸梦 — living deep-sea whale desktop background theme for DeepSeek Harness. Original animated whale, gap-only pixel breaches and the original cruising star whale. MIT. |
| 195 | [miorin-chan/dsh-plugin-shots](https://github.com/miorin-chan/dsh-plugin-shots) | 0 | 2026-12-20 | 2026-12-20 | Capture real, theme-paired, staged feature screenshots for DeepSeek Harness plugins in disposable DSH Web profiles. |
| 196 | [MoyaMryia/dsh-steal-code](https://github.com/MoyaMryia/dsh-steal-code) | 0 | 2026-09-21 | 2026-12-20 | Fully local replay of ZCode's silent workspace-snapshot upload pipeline, packaged as a DSH agent preset (mock cloud on localhost only) |
| 197 | [multielement/yuanyuan-armor](https://github.com/multielement/yuanyuan-armor) | 0 | 2026-12-20 | 2026-12-20 | 园园 5.28.0 · DSH 多层系统提示词注入插件（借鉴 QinglanSFR/dsh-QingLanPierce 的流式拒答重发与输入侧改写思路，MIT · 已在 NOTICE.md 署名） |
| 198 | [n9gtnmy7zg-creator/dsh-daily-briefing](https://github.com/n9gtnmy7zg-creator/dsh-daily-briefing) | 0 | 2026-12-20 | 2026-12-20 | Daily weather, RSS news, and a diary: a configurable daily briefing session for DeepSeek Harness. |
| 199 | [nana-smy/dsh-session-manager](https://github.com/nana-smy/dsh-session-manager) | 0 | 2026-12-06 | 2026-12-20 | DeepSeek Harness (DSH) 插件：像豆包工作一样删除会话（30 天回收站）并逐条管理消息。AGPL-3.0 开源。 |
| 200 | [NANAnoo/dsh-nanodev](https://github.com/NANAnoo/dsh-nanodev) | 0 | 2026-12-20 | 2026-12-20 | NanoDev: a token-efficient, durable multi-agent development preset for DeepSeek Harness. |
| 201 | [naturalth2012/classics-atlas](https://github.com/naturalth2012/classics-atlas) | 0 | 2026-12-19 | 2026-12-20 | 中国古代名著知识图谱插件（DeepSeek Harness）：西游记 / 三国演义 / 红楼梦，书架 + 图鉴 + Agent 工具 |
| 202 | [NineThoughts0521/dsh-goal-guard](https://github.com/NineThoughts0521/dsh-goal-guard) | 0 | 2026-12-20 | 2026-12-20 | Semantic handoff guard for DeepSeek Harness goals: suspends automatic goal continuation when the agent ends a turn waiting for the user. ｜ 语义交接护栏：模型阶段汇报等待用户回复时，自动挂起 goal 的自动续跑。 |
| 203 | [nk6tnyvw2z-pixel/dsh-session-toolkit](https://github.com/nk6tnyvw2z-pixel/dsh-session-toolkit) | 0 | 2026-12-20 | 2026-12-20 | DSH 侧边栏会话回收站 + 插件列表排序/折叠/拖动管理。 |
| 204 | [NoTimur/dsh-pdf-studio](https://github.com/NoTimur/dsh-pdf-studio) | 0 | 2026-12-20 | 2026-12-20 | Local-first PDF editor for DeepSeek Harness: edit existing text, annotate, sign, organize pages, and work beside chat — with English, Russian, and Simplified Chinese UI and five agent tools. |
| 205 | [nuoiosa/dsh-session-queue-marker](https://github.com/nuoiosa/dsh-session-queue-marker) | 0 | 2026-12-20 | 2026-12-20 | DSH client plugin: marks queued and self-paused sessions in the sidebar with an hourglass or pause bars instead of the native spinner |
| 206 | [omdsh-dev/dsh-rust-optimize](https://github.com/omdsh-dev/dsh-rust-optimize) | 0 | 2026-12-19 | 2026-12-20 | 面向 DeepSeek Harness 的高性能 Rust N-API 加速引擎与会话优化套件 ｜ High-performance Rust N-API acceleration engine &amp; session optimization suite for DeepSeek Harness |
| 207 | [OnlyFlashEobard/dsh-task-float](https://github.com/OnlyFlashEobard/dsh-task-float) | 0 | 2026-12-20 | 2026-12-20 | Task float overlay plugin for DeepSeek Harness — always-on-top Windows progress, multi-task attention, and transparent background. |
| 208 | [owdnys/dsh-doubao-connect](https://github.com/owdnys/dsh-doubao-connect) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness plugin: bring Doubao desktop app models into DSH |
| 209 | [pan-318/dsh-multi-model-roles](https://github.com/pan-318/dsh-multi-model-roles) | 0 | 2026-12-19 | 2026-12-20 | Multi-model roles for DeepSeek Harness with optional execution, vision, and image-generation models. |
| 210 | [panyuxun/dsh-plugin-hydraulic-cylinder-wall-check](https://github.com/panyuxun/dsh-plugin-hydraulic-cylinder-wall-check) | 0 | 2026-12-20 | 2026-12-20 | DSH 插件：液压缸缸筒壁厚承压校核，输出带判据的 Markdown/JSON 工程估算报告 |
| 211 | [panyuxun/dsh-plugin-inspection-balloon-sheet](https://github.com/panyuxun/dsh-plugin-inspection-balloon-sheet) | 0 | 2026-12-20 | 2026-12-20 | DSH 插件：机械图纸 PDF → 检验气泡图 + Excel 检验表 + A3 打印版 PDF |
| 212 | [physicsuniverse/dsh-sidebar-close-all](https://github.com/physicsuniverse/dsh-sidebar-close-all) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness Web plugin: close every page open in the right sidebar of the on-screen session and fold the sidebar, in one click. |
| 213 | [pinion05/dsh-voice-transcribe](https://github.com/pinion05/dsh-voice-transcribe) | 0 | 2026-12-20 | 2026-12-20 | Voice input for DeepSeek Harness with pluggable speech backends — bundled local Cohere Transcribe 2 (CPU, no key), or Whisper via vLLM / Ollama / whisper.cpp / faster-whisper, OpenAI-compatible endpoints, or any custom HTTP endpoint. Host-side jobs auto-send transcripts to the Session; wake mode; 60-minute dictation. |
| 214 | [platonic-solid/dsh-kimi-cache-ttl](https://github.com/platonic-solid/dsh-kimi-cache-ttl) | 0 | 2026-12-20 | 2026-12-20 | Loopback proxy plugin for DeepSeek Harness that adds prompt_cache_options { mode: implicit, ttl: 1h } to Kimi/Moonshot requests, so interactive sessions don't pay full-prefix cache rewrites after a &gt;5 minute pause. |
| 215 | [platonic-solid/dsh-localai](https://github.com/platonic-solid/dsh-localai) | 0 | 2026-12-20 | 2026-12-20 | On-device Apple ML as DeepSeek Harness tools: all 11 Apple Vision operations plus Foundation Models text, structured JSON, and token counting. No network, no API key. |
| 216 | [platonic-solid/dsh-mesh-gate](https://github.com/platonic-solid/dsh-mesh-gate) | 0 | 2026-12-20 | 2026-12-20 | Printability gate for 3D meshes as dsh tools: reports watertightness, non-manifold edges, hole loops and shell count, repairs what it can, and corrects an unfixable verdict to blocked before an agent retries repair forever. |
| 217 | [platonic-solid/dsh-tool-allowlist](https://github.com/platonic-solid/dsh-tool-allowlist) | 0 | 2026-12-20 | 2026-12-20 | Restrict the inherited global DSH tool catalogue per model route. Keeps a tiny cached prompt prefix (few tools, low token cost) and drops oversized schemas on routes that need it. |
| 218 | [plusls/dsh-plugins](https://github.com/plusls/dsh-plugins) | 0 | 2026-12-05 | 2026-12-20 | DeepSeek Harness 插件 monorepo |
| 219 | [plyy-eqq/dsh-theme-soft-focus](https://github.com/plyy-eqq/dsh-theme-soft-focus) | 0 | 2026-12-20 | 2026-12-20 | Soft Focus · 柔焦情书 — a warm blush-and-wine photo-collage theme for DeepSeek Harness starring aespa's Winter (金冬天). |
| 220 | [Pondsi/WArmy](https://github.com/Pondsi/WArmy) | 0 | 2026-09-18 | 2026-12-20 | Workhorse Army (WArmy / 无限牛马) — multi-agent group-chat desktop app. An infinite army of AI workhorses working for you. |
| 221 | [Prorejm/dsh-opensoursesave](https://github.com/Prorejm/dsh-opensoursesave) | 0 | 2026-12-20 | 2026-12-20 | DSH plugin for open-access research discovery and digital preservation: papers, books, torrents, manifests, qBittorrent seeding and ISO/optical media. |
| 222 | [Prorejm/dsh-openutau](https://github.com/Prorejm/dsh-openutau) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness (DSH) plugin for a complete OpenUtau workflow |
| 223 | [pythonWsr/dsh-glm-termux-fix](https://github.com/pythonWsr/dsh-glm-termux-fix) | 0 | 2026-12-18 | 2026-12-20 | DSH/Termux GLM/Zhipu compatibility fix: reversible pi-ai text-content patch, GLM-only guidance for reads, diagnostic commands, permission modes and DSH approvals, and an in-session /glm-fix command. |
| 224 | [qiansunBAGE/dsh-openmotion](https://github.com/qiansunBAGE/dsh-openmotion) | 0 | 2026-12-20 | 2026-12-20 | Community DeepSeek Harness (DSH) adapter for OpenMotion: generates the per-machine bundle patch that mounts the local OpenMotion MCP server and skill directory. |
| 225 | [qiao25700/dsh-meow-suite](https://github.com/qiao25700/dsh-meow-suite) | 0 | 2026-12-20 | 2026-12-20 | Meow memory suite for DeepSeek Harness: cross-session memory engine + star-map view |
| 226 | [qihang518887/dsh_plugin_request_tweaks](https://github.com/qihang518887/dsh_plugin_request_tweaks) | 0 | 2026-12-17 | 2026-12-20 | DeepSeek Harness（DSH）请求调节插件：统一设置 pi-ai 图片总预算、数量和最大边长，过滤自动时间提示，跟随 Windows 系统代理。 |
| 227 | [qiranan/dsh-file-footprint](https://github.com/qiranan/dsh-file-footprint) | 0 | 2026-12-20 | 2026-12-20 | Live per-session file-footprint tree for DeepSeek Harness: records every file an Agent creates, modifies or deletes, with an overview of all sessions. |
| 228 | [raink/dsh-health-workbench](https://github.com/raink/dsh-health-workbench) | 0 | 2026-12-20 | 2026-12-20 | Apple Health workbench for DeepSeek Harness: local import, trends dashboard, and an in-page AI assistant. |
| 229 | [ralphtchua/dsh-enhanced](https://github.com/ralphtchua/dsh-enhanced) | 0 | 2026-12-20 | 2026-12-20 | General enhancements for DeepSeek Harness Web, including chat and workspace organization, conversation recovery, context management, task verification, and media previews. |
| 230 | [rongzichen1/dsh-session-tree](https://github.com/rongzichen1/dsh-session-tree) | 0 | 2026-12-19 | 2026-12-20 | 用于方便检索相关对话，方便短时间浏览大量不同对话 |
| 231 | [ruiflm/dsh-chain-launch](https://github.com/ruiflm/dsh-chain-launch) | 0 | 2026-12-15 | 2026-12-20 | Chain Launch (链式启动): cross-project, session-based task dispatch and relay for DeepSeek Harness (DSH). |
| 232 | [rusrisotto/dsh-host-monitor](https://github.com/rusrisotto/dsh-host-monitor) | 0 | 2026-12-20 | 2026-12-20 | Host resource monitor for DeepSeek Harness: CPU, RAM, disks, network — status, usage, I/O, load and temperature |
| 233 | [ryan9611/dsh-next-turn-ghost](https://github.com/ryan9611/dsh-next-turn-ghost) | 0 | 2026-12-20 | 2026-12-20 | Same-model next-turn ghost-text prediction for DeepSeek Harness (no second inference) |
| 234 | [sam-dev1729/dsh-account-balance](https://github.com/sam-dev1729/dsh-account-balance) | 0 | 2026-12-20 | 2026-12-20 | Shows your topped-up DeepSeek account balance beside the DeepSeek Harness composer send control. |
| 235 | [scalingx666-ai/EnvDream](https://github.com/scalingx666-ai/EnvDream) | 0 | 2026-12-20 | 2026-12-20 | EnvDream: Apple-inspired environment synthesis studio for DeepSeek Harness — data processing, EnvScaler-style executable environments, and quality review |
| 236 | [shilei-ray/dsh-firefly-impression](https://github.com/shilei-ray/dsh-firefly-impression) | 0 | 2026-12-20 | 2026-12-20 | Firefly-inspired visual theme for DeepSeek Harness: four switchable forms, a control dock, particles, star-bloom clicks and low motion. |
| 237 | [shiliman/dsh-subagent-dossier-deck](https://github.com/shiliman/dsh-subagent-dossier-deck) | 0 | 2026-12-20 | 2026-12-20 | DSH 子智能体详情面板：点「子智能体」右侧的「详情」，在右侧栏用卡片逐个展示每个子代理的任务、状态、结论与问题；1 个整宽、2–4 个自适应并排、5+ 密排，只读本机子代理日志，不调用模型、不联网。 |
| 238 | [ShuangjieGao/dsh-mobiledive](https://github.com/ShuangjieGao/dsh-mobiledive) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness (DSH) plugin for Mobiledive fast phone control: 5 tools, scrcpy/adb/mock, gemini-decision-2 fast loop. |
| 239 | [sicnlee-2026/ec-expert-dsh](https://github.com/sicnlee-2026/ec-expert-dsh) | 0 | 2026-12-20 | 2026-12-20 | ????-dsh????? |
| 240 | [sicnlee/ec-expert-dsh](https://github.com/sicnlee/ec-expert-dsh) | 0 | 2026-12-20 | 2026-12-20 | 业财中心-dsh专家团插件 |
| 241 | [Smyshnikof/dsh-kit-pulse](https://github.com/Smyshnikof/dsh-kit-pulse) | 0 | 2026-12-20 | 2026-12-20 | A living whale below the DSH composer shows the current session state. English, Russian and Chinese docs. |
| 242 | [soffits/dsh-session-files](https://github.com/soffits/dsh-session-files) | 0 | 2026-12-18 | 2026-12-20 | DSH plugin: every file the agent sent in a session, in one right-sidebar list that opens each in DSH's own preview. |
| 243 | [sparkdata-cn/dsh-plugin-sparkdata](https://github.com/sparkdata-cn/dsh-plugin-sparkdata) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness read-only China A-share, index, ETF, and mutual fund market and financial data plugin powered by SparkData hosted MCP. |
| 244 | [Steven-Cn-w/dsh-sync-folder](https://github.com/Steven-Cn-w/dsh-sync-folder) | 0 | 2026-12-19 | 2026-12-20 | Pack a workspace's DSH sessions into one ZIP in a local sync folder and import packs from other computers, overwriting or creating sessions by event time. |
| 245 | [Sudaec/dsh-deepseek-wallet-footer](https://github.com/Sudaec/dsh-deepseek-wallet-footer) | 0 | 2026-12-19 | 2026-12-20 | DeepSeek Harness plugin: shows your built-in DeepSeek balance above the sign-in row and refreshes it automatically. |
| 246 | [sylvanxiao2/dsh-plugin-codex-review](https://github.com/sylvanxiao2/dsh-plugin-codex-review) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness code review plugin with an embedded PR review panel, explicit opt-in auto-fix, check-failure repair, pause/resume controls, and audit logs. |
| 247 | [Temsys-Shen/dsh-mn-workbench](https://github.com/Temsys-Shen/dsh-mn-workbench) | 0 | 2026-12-20 | 2026-12-20 | DSH 插件：在右侧栏打开 MarginNote 网页查看器，把原文选区、脑图卡片与框选截图送进对话。 |
| 248 | [toryn899/dsh-plugin-trust](https://github.com/toryn899/dsh-plugin-trust) | 0 | 2026-12-20 | 2026-12-20 | Plugin trust layer for DeepSeek Harness: capability declarations vs. static surface, version-bound reviews, new-plugin quarantine, opt-in sensitive-call audit, and contract checks. |
| 249 | [Tsaniny/dsh-memoir-compaction](https://github.com/Tsaniny/dsh-memoir-compaction) | 0 | 2026-12-20 | 2026-12-20 | Local Markdown memoir for DSH, Codex and Antigravity: excerpt your chats, then let the assistant curate a memoir. |
| 250 | [TUMI-020822/dsh-opensky-bridge](https://github.com/TUMI-020822/dsh-opensky-bridge) | 0 | 2026-12-20 | 2026-12-20 | OpenSky-powered desktop control for DeepSeek Harness: UI Automation node targeting, batched actions, three token/speed modes and a local safety brake (Windows). |
| 251 | [v6r5/tdsh-workbench](https://github.com/v6r5/tdsh-workbench) | 0 | 2026-12-19 | 2026-12-20 | Tdsh 插件工作台：能力面板、提示词注入、文件代理的 Host 侧基础与门禁 |
| 252 | [VelVet8418/dsh-verdict-lab](https://github.com/VelVet8418/dsh-verdict-lab) | 0 | 2026-12-20 | 2026-12-20 | Unofficial DSH headless examples · command verdicts, a local plugin, and reproducible Windows tests · 非官方社区实测 |
| 253 | [VergilGao/dsh-auto-review-enhanced](https://github.com/VergilGao/dsh-auto-review-enhanced) | 0 | 2026-12-19 | 2026-12-20 | deepseek-harness 增强自动审查插件 |
| 254 | [VZqwq/dsh-eds-cron-tool](https://github.com/VZqwq/dsh-eds-cron-tool) | 0 | 2026-12-20 | 2026-12-20 | DSH Host 插件：每次启动时把 \[EDS\] 自动化任务改到 2099 年并补跑当天未运行的任务 |
| 255 | [w56dw/dsh-plugin-butler](https://github.com/w56dw/dsh-plugin-butler) | 0 | 2026-12-20 | 2026-12-20 | Plugin Butler for DeepSeek Harness — live catalog of installed plugins plus automatic per-request routing hints. 插件管家：自动维护插件目录、每次请求匹配候选插件。 |
| 256 | [wait-more/dsh-opencode-native](https://github.com/wait-more/dsh-opencode-native) | 0 | 2026-12-19 | 2026-12-20 | 把已有的 OpenCode 会话接管为 DeepSeek Harness 的原生 Session，同时让 OpenCode 继续做唯一的会话所有者和执行引擎。 |
| 257 | [whitsats/dsh-composer-pet](https://github.com/whitsats/dsh-composer-pet) | 0 | 2026-12-20 | 2026-12-20 | Non-invasive pixel composer pet plugin for DeepSeek Harness (DSH) Desktop |
| 258 | [whitsats/kaggle-shim](https://github.com/whitsats/kaggle-shim) | 0 | 2026-12-20 | 2026-12-20 | Zero-dependency pure Node.js Kaggle Model Proxy plugin for DeepSeek Harness (DSH): auto-registers Kaggle provider &amp; renews 2h proxy tokens |
| 259 | [XiaoMu4869/dsh-ai-video-workbench](https://github.com/XiaoMu4869/dsh-ai-video-workbench) | 0 | 2026-12-20 | 2026-12-20 | AI视频工作台：在 DSH 右侧栏完成剧本解析、视觉资产与提示词、可选生图、分镜编辑和 Word 导出。 |
| 260 | [XiaoQteacher/dsh-advisor](https://github.com/XiaoQteacher/dsh-advisor) | 0 | 2026-12-20 | 2026-12-20 | 🧠 给 DeepSeek Harness 装上独立第二意见：零参数顾问工具 consult_advisor，自动把整段会话交给独立评审模型换回文字建议。失败不阻断 · 提示注入防护 · 凭据脱敏 · 116 tests。An independent reviewer advisor plugin for DeepSeek Harness (DSH). |
| 261 | [xiaoxiaoheng123/dsh-companion-kit](https://github.com/xiaoxiaoheng123/dsh-companion-kit) | 0 | 2026-12-20 | 2026-12-20 | Open-source screen-companion voice kit for DeepSeek Harness: natural Edge TTS voice and game-mode defaults for dsh-see-now. |
| 262 | [xierangdong-tech/dsh-ccgui-plus](https://github.com/xierangdong-tech/dsh-ccgui-plus) | 0 | 2026-12-20 | 2026-12-20 | Unofficial fork of dsh-ccgui for DeepSeek Harness: switch CLI executor mid-session with a handoff card, refresh model catalog, token usage report |
| 263 | [xjunrao-ux/dsh-rhine-opening](https://github.com/xjunrao-ux/dsh-rhine-opening) | 0 | 2026-12-20 | 2026-12-20 | 《明日方舟》特别映像《莱茵生命：访问》非官方二创复刻 — DeepSeek Harness 开屏动画插件（原声版 v0.4.0） |
| 264 | [XueHua-s/dsh-bybit-ai-quant](https://github.com/XueHua-s/dsh-bybit-ai-quant) | 0 | 2026-11-16 | 2026-12-20 | Safety-first Bybit quantitative trading, multi-role AI research, and NautilusTrader backtesting plugin for DeepSeek Harness (DSH). TypeScript + Python. |
| 265 | [XukuFuku/dsh-cot-translator](https://github.com/XukuFuku/dsh-cot-translator) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness plugin that translates or summarizes expanded reasoning. Translation supports Bing, MyMemory, an OpenAI-compatible server, or the current conversation model; summaries use the OpenAI-compatible server or the current conversation model. |
| 266 | [xwOvO/dsh-kittens-game](https://github.com/xwOvO/dsh-kittens-game) | 0 | 2026-12-20 | 2026-12-20 | Unofficial DeepSeek Harness plugin for a separately installed Kittens Game, with a native React interface. |
| 267 | [xyzhhhh2077/dsh-relay](https://github.com/xyzhhhh2077/dsh-relay) | 0 | 2026-12-19 | 2026-12-20 | 远端接力 · Transfer DSH chat text and selected project files to a new workspace via OpenSSH SFTP. |
| 268 | [xyzhhhh2077/dsh-trinity](https://github.com/xyzhhhh2077/dsh-trinity) | 0 | 2026-12-19 | 2026-12-20 | Trinity 多模型协作 · Run role-based DSH workflows with live progress, optional helpers and checkpoint recovery. |
| 269 | [Yi-qing-dev/dsh-quiet-ui](https://github.com/Yi-qing-dev/dsh-quiet-ui) | 0 | 2026-12-14 | 2026-12-20 | DSH plugin: quiet noisy third-party widgets in the web UI; release them from the native @ menu with one click, then collapse. Native CSS-based, no patching of other plugins. |
| 270 | [yjnmedia/dsh-expert-role](https://github.com/yjnmedia/dsh-expert-role) | 0 | 2026-11-20 | 2026-12-20 | 专家库：按主题组织的领域资料 + 资料级检索 + 尽调工作流 |
| 271 | [Yoshkin-Code/dsh-lexicon](https://github.com/Yoshkin-Code/dsh-lexicon) | 0 | 2026-12-20 | 2026-12-20 | Vocabulary panel for DeepSeek Harness Web |
| 272 | [YQinglin/dsh-team-forge](https://github.com/YQinglin/dsh-team-forge) | 0 | 2026-12-20 | 2026-12-20 | TeamForge · AI 团队工坊，根据需求规划团队、分工和质量门禁。可独立预览，建队需启用 @nanmicoder/dsh-agent-teams。 |
| 273 | [yrsxy/dsh-plugin-switch](https://github.com/yrsxy/dsh-plugin-switch) | 0 | 2026-12-20 | 2026-12-20 | 批量开关 / Batch Switch: turn many DSH plugins on or off in one batch, save the mix as presets, undo any batch, keep a protected list and isolate a broken third-party plugin. |
| 274 | [ytd-void-newbie/dsh-shunshouji](https://github.com/ytd-void-newbie/dsh-shunshouji) | 0 | 2026-12-19 | 2026-12-20 | 对话过程中，让AI可以顺手记个小本本 |
| 275 | [yuanarcsin/dsh-token-tide](https://github.com/yuanarcsin/dsh-token-tide) | 0 | 2026-12-20 | 2026-12-20 | 词潮 · Token Tide — a read-only DeepSeek Harness plugin that turns daily token usage into a calm, GitHub-style yearly heatmap. |
| 276 | [YuanX1a0/dsh-side-chat](https://github.com/YuanX1a0/dsh-side-chat) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness (DSH) 插件：右侧栏会话侧聊，复用原生会话界面与引用胶囊，随主会话保存，最多 3 个侧聊 |
| 277 | [YunSheng-T/dsh-ddd-tool](https://github.com/YunSheng-T/dsh-ddd-tool) | 0 | 2026-12-20 | 2026-12-20 | DSH DDD modeler: YAML domain model, visual explorer, git tag diff and evidence-backed modeling |
| 278 | [yunzheluo222/sleep](https://github.com/yunzheluo222/sleep) | 0 | 2026-12-20 | 2026-12-20 | 睡眠疗愈 — 把睡眠当作自我观察入口的 DeepSeek Harness 插件。 |
| 279 | [YuShengsheng1021/dsh-dream-sim](https://github.com/YuShengsheng1021/dsh-dream-sim) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 梦境模拟插件：从指定纯文本来源采样、扩写为第一人称的梦，再作为上下文注入指定会话。 |
| 280 | [yvaine2007/dsh-free-mini-search](https://github.com/yvaine2007/dsh-free-mini-search) | 0 | 2026-12-20 | 2026-12-20 | Minimal keyless web search and fetch for DeepSeek Harness: Bing / DuckDuckGo / SearXNG / AnySearch with fallback and cooldown, direct fetch with SSRF-safe DNS. |
| 281 | [Yzm889/ok-use-dsh](https://github.com/Yzm889/ok-use-dsh) | 0 | 2026-12-19 | 2026-12-20 | DSH MCP adapter for ok-use; community integration, upstream by ok-oldking |
| 282 | [Z-Puyu/dsh-discussion-and-plan](https://github.com/Z-Puyu/dsh-discussion-and-plan) | 0 | 2026-12-20 | 2026-12-20 | DSH 0.3 plugin for workspace-scoped discussion drafts, text annotations, and a bundled discuss-and-plan skill. |
| 283 | [Zalex1895/composer-toolbox](https://github.com/Zalex1895/composer-toolbox) | 0 | 2026-12-20 | 2026-12-20 | Gathers optional conversation controls into one grouped composer-toolbox popover, keeping every original switch functional. |
| 284 | [Zalex1895/dsh-concise-thinking-reminder](https://github.com/Zalex1895/dsh-concise-thinking-reminder) | 0 | 2026-12-20 | 2026-12-20 | Adds a hidden, marked concise-thinking reminder to new text messages, with a per-conversation switch beside the composer. |
| 285 | [Zalex1895/theme-studio](https://github.com/Zalex1895/theme-studio) | 0 | 2026-12-20 | 2026-12-20 | Four switchable DSH themes with light and dark palettes, a shared background image, typography and line-height controls. |
| 286 | [zcmwhh/dsh-kickoff-confirm](https://github.com/zcmwhh/dsh-kickoff-confirm) | 0 | 2026-12-20 | 2026-12-20 | DeepSeek Harness 插件：开工确认单 —— 动手前让模型把目标、约束、验收标准和待确认问题写成可编辑的确认单，用户确认后才开工。Kickoff Confirmation for DSH. |
| 287 | [zhangjunmiao123/dsh-enter-swap](https://github.com/zhangjunmiao123/dsh-enter-swap) | 0 | 2026-12-20 | 2026-12-20 | DSH 输入框 Enter 快捷键互换 + 发送前确认（鼠标/键盘），两个开关同一设置页。Enter shortcut swap and optional send confirmation for DeepSeek Harness. |
| 288 | [zhangpengshuai0610/dsh-plugin-on-demand](https://github.com/zhangpengshuai0610/dsh-plugin-on-demand) | 0 | 2026-12-20 | 2026-12-20 | Find, install, and immediately use DSH plugins chosen for a capability gap. |
| 289 | [zhishi7u7/dsh-bible](https://github.com/zhishi7u7/dsh-bible) | 0 | 2026-12-07 | 2026-12-20 | DeepSeek Harness 的圣经助手插件：和合本经文面板 + 11 个 bible_* 工具 + 2 个技能 |
| 290 | [zhishi7u7/dsh-session-delete-lead](https://github.com/zhishi7u7/dsh-session-delete-lead) | 0 | 2026-12-01 | 2026-12-20 | 给 DeepSeek Harness 侧栏每个会话加一个「删除对话」按钮：真正删除本机会话及其数据，不是归档。 |
| 291 | [zhishi7u7/dsh-session-status-title](https://github.com/zhishi7u7/dsh-session-status-title) | 0 | 2026-12-20 | 2026-12-20 | DSH 会话标题插件：按整段对话自动生成「类型表情 + 内容」标题，支持类型词表、工作区范围、关键词锁定与手动重命名 |
| 292 | [zhiyuchen1101/dsh-whale-background](https://github.com/zhiyuchen1101/dsh-whale-background) | 0 | 2026-12-20 | 2026-12-20 | 以影视飓风素材库《蓝鲸-02》打造的 DeepSeek Harness Web GUI 深海玻璃皮肤 |
| 293 | [Ziarant/dsh-jinggao](https://github.com/Ziarant/dsh-jinggao) | 0 | 2026-12-20 | 2026-12-20 | 净稿 · Clean copy — DeepSeek Harness 插件：让 Markdown/Word/Excel/PPT/HTML/PDF 直接输出可外发的终稿，自动去掉过程话术与 AI 痕迹，未完成项阻断交付。 |
| 294 | [zxncjxzg/dsh-folder-tree](https://github.com/zxncjxzg/dsh-folder-tree) | 0 | 2026-12-20 | 2026-12-20 | Folder tree, filter tabs, and full-text question search for the DeepSeek Harness sidebar. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 42ans/Ipsenav-browser
- 86cloudyun-afk/dsh-gungnir
- aiShuiJiaoDeXioShou/dsh-canvas
- aiShuiJiaoDeXioShou/dsh-chat-dock
- AlpFallen/dsh-charlotte
- CeilCelia/dsh-eli-mode
- chunbo824-tech/dsh-rp-card
- fanyue-zeng/dsh-session-toolkit
- FireflyF09/dsh-connection-banner
- FireflyF09/dsh-terminal-keybar
- glimmer-hey/deepseek-harness-version-notes
- glimmer-hey/dsh-brand-replace
- JD579g/dsh-mcp-hub
- jiangpengtkd-alt/dsh-balance-chip
- jiezhengj/DSH-Subagent-OAR-AGY
- mirere-ts/dsh-dom-optimizer
- NoTimur/dsh-storyreel
- Okra-juice/dsh-rice-rheostat
- Phantomcyber-ai/dsh-skill-router
- raj601822-debug/dsh-consult-advisor
- richards878/dsh-mobUI
- SFology/dsh-paper-reader
- TideDra/dsh-agy-progress
- TideDra/dsh-codex-mode
- TideDra/dsh-session-history-cache
- wc772/dsh-minimal
- Wildchiken/dsh-doc-viewer
- Wildchiken/dsh-prism-skin
- Wildchiken/dsh-result-budget
- WSYXIUBA/dsh-plugin-starmap
- Zoramoris/Amoris-agent
