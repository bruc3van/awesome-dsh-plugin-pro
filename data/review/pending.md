# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-12**
- 快照日期 / Snapshot date: **2026-12-12 (UTC)**
- 待审核 / Pending: **167**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **44**
- Star 异常增长 / Star-growth alerts: **5** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-11** / vs previous snapshot **2026-12-11**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **5**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 97387 | +387 | 2818 | 78d | 日增百星 | 日增 +387★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 13500 | +130 | 1475 | 1117d | 日增百星 | 日增 +130★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 112000 | +118 | 12588 | 227d | 日增百星 | 日增 +118★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 19675 | +107 | 1969 | 214d | 日增百星 | 日增 +107★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20221 | -209 | 711 | 120d | 单日大幅掉星 | 单日 -209★，疑似批量清号回收（此前或为刷星）；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `a839124348/dsh-gewu` → `yeyusheng-studio/dsh-gewu` — owner changed — transfer needs review
- `iBobbyTS/dsh-auto-work-details` → `iBobby-DSH-Plugins/dsh-auto-work-details` — owner changed — transfer needs review
- `iBobbyTS/dsh-fs-observation-bridge` → `iBobby-DSH-Plugins/dsh-fs-observation-bridge` — owner changed — transfer needs review
- `iBobbyTS/dsh-zcode-bridge` → `iBobby-DSH-Plugins/dsh-zcode-bridge` — owner changed — transfer needs review
- `rajpaulsingh6-stack/dsh-genoffice-captain` → `rjp718/dsh-genoffice-captain` — owner changed — transfer needs review
- `axezhangjh-tech/miaochuan-dsh-plugin` → `Axezjh/miaochuan-dsh-plugin` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `joypatmos/dsh-session-relay` — identity change: repository id 1491455055 → 1493280603 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [FtShare-Lab/SuperKLine](https://github.com/FtShare-Lab/SuperKLine) | 41 | 2026-08-14 | 2026-12-12 | 面向 DeepSeek Harness 和 Codex 的交互式 K 线分析插件，支持多市场行情、技术指标、支撑压力位、新闻与基本面分析，并在原生侧栏中直接展示。 |
| 2 | [YaoQC-Ai/dsh-temporal-memory](https://github.com/YaoQC-Ai/dsh-temporal-memory) | 20 | 2026-10-27 | 2026-12-12 | Temporal layered memory plugin for DeepSeek Harness (DSH): dual timestamps, day recall, corrections, and selective injection. |
| 3 | [agentearth-ai/agentearth-integrations](https://github.com/agentearth-ai/agentearth-integrations) | 2 | 2026-11-27 | 2026-12-12 | Connectors, skills, and plugins for connecting AI agents to AgentEarth. |
| 4 | [Swingland-coder/dsh-video-workbench](https://github.com/Swingland-coder/dsh-video-workbench) | 2 | 2026-12-11 | 2026-12-12 | 视频工作台：把 video-make-master 接进 DeepSeek Harness（DSH）。在工作区里看视频工程、按模式跑流水线（校验 → 配音编译 → 看帧 → 出片）、实时看日志、直接预览成片；同时把随包的 SKILL.md 注册成 Agent 可按名加载的技能。渲染引擎不随包分发，可在面板里一键安装。Apache-2.0。 |
| 5 | [yeyusheng-studio/dsh-gewu](https://github.com/yeyusheng-studio/dsh-gewu) | 2 | 2026-11-16 | 2026-12-12 | 让模型只看结果，不反复读自己的旧草稿 |
| 6 | [Yotaku304/Jmcomic-tools](https://github.com/Yotaku304/Jmcomic-tools) | 2 | 2026-12-11 | 2026-12-12 | 用于在DSH下载禁漫本子与收藏夹，并把图片文件夹转成 PDF。 |
| 7 | [0-atom/dsh-session-delete-plus](https://github.com/0-atom/dsh-session-delete-plus) | 1 | 2026-12-11 | 2026-12-12 | DSH (DeepSeek Harness) plugin: one-click session deletion in the sidebar, plus workspace-level bulk archive / delete.  |
| 8 | [1shero/dsh-pinocchio](https://github.com/1shero/dsh-pinocchio) | 1 | 2026-12-09 | 2026-12-12 | DSH Pinocchio (匹诺曹桌面) — A native desktop file manager &amp; AI workbench inside DeepSeek Harness |
| 9 | [562855250jcf-stack/dsh-coffee-bridge](https://github.com/562855250jcf-stack/dsh-coffee-bridge) | 1 | 2026-12-11 | 2026-12-12 | 非官方 DSH 咖啡点单插件，将用户配置的远程咖啡点单 MCP 服务接入 DSH。 |
| 10 | [785Coder/dsh-mermaid-fence](https://github.com/785Coder/dsh-mermaid-fence) | 1 | 2026-12-11 | 2026-12-12 | Render Mermaid fences (mermaid or mmd) in DeepSeek Harness Web chat as SVG diagrams, right where they are — instead of moving them to the end of the reply. |
| 11 | [Aeroflot2021/dsh-market-ru](https://github.com/Aeroflot2021/dsh-market-ru) | 1 | 2026-12-11 | 2026-12-12 | 🇷🇺 Русская локализация Plugin Market для DeepSeek Harness: описания, категории, установленные плагины и язык интерфейса |
| 12 | [antoinewakim/dsh-delete-chats](https://github.com/antoinewakim/dsh-delete-chats) | 1 | 2026-12-11 | 2026-12-12 | Adds a Delete option to every chat in DeepSeek Harness |
| 13 | [baijinjinjin/dsh-gemini-image](https://github.com/baijinjinjin/dsh-gemini-image) | 1 | 2026-12-11 | 2026-12-12 | Render inline images returned by Gemini, Vertex AI, OpenAI and Anthropic protocols directly in DeepSeek Harness chat. |
| 14 | [DDNdles/dsh-orchestrator](https://github.com/DDNdles/dsh-orchestrator) | 1 | 2026-12-12 | 2026-12-12 | Local-first planner and executor model orchestration for DeepSeek Harness, with a native composer control and same-turn hand-offs |
| 15 | [Magica-Chen/kicad-guided-routing](https://github.com/Magica-Chen/kicad-guided-routing) | 1 | 2026-12-12 | 2026-12-12 | Guided KiCad PCB routing and verification for Codex, Claude Code and dsh. |
| 16 | [nothing-to-say-oh/dsh-winbg](https://github.com/nothing-to-say-oh/dsh-winbg) | 1 | 2025-11-19 | 2026-12-12 | Windows window automation plugin for DeepSeek Harness: per-hwnd screenshots, SendInput mouse/keyboard, PostMessage clicks, joystick swipes, window discovery. |
| 17 | [Oneone12345/dsh-prompt-optimizer](https://github.com/Oneone12345/dsh-prompt-optimizer) | 1 | 2026-12-11 | 2026-12-12 | DeepSeek Harness (DSH) 的提示词优化插件：任务→种子 prompt + 评测用例，候选→打分→批评→重写的多轮闭环，输入框一键改写与回滚。Prompt optimizer plugin for DeepSeek Harness: seed, eval loop, one-click rewrite. |
| 18 | [qcy-good/dsh-compact-once](https://github.com/qcy-good/dsh-compact-once) | 1 | 2026-12-11 | 2026-12-12 | Prunes and summarizes in one compaction transaction; production run 635,892 -&gt; 171,318 tokens; one cache rebuild. |
| 19 | [qcy-good/dsh-session-log](https://github.com/qcy-good/dsh-session-log) | 1 | 2026-12-11 | 2026-12-12 | Reads or decodes DSH session logs across sessions; decode returns a temp JSONL path, not the log content; 1.27MB zstd -&gt; 4.13MB JSONL in about 60ms. |
| 20 | [qinmanjiang1/agent-plugin-inventory](https://github.com/qinmanjiang1/agent-plugin-inventory) | 1 | 2026-12-11 | 2026-12-12 | Visual Web Dashboard, CLI, Skill &amp; Read-Only MCP Server to audit, sync, deduplicate, and safely unify plugins/skills/MCPs across 9 AI coding agents (Claude Code, Codex, Cursor, Windsurf, Gemini CLI, OpenCode, Cline, DSH, Antigravity). |
| 21 | [Ray1073/dsh-subagent-policy-patch](https://github.com/Ray1073/dsh-subagent-policy-patch) | 1 | 2026-12-11 | 2026-12-12 | 给**已有的 DeepSeek Harness 会话**补一条 \`subagent/model-selection-policy\` 事件，让老会话也能派新子代理。 |
| 22 | [SiveAlice/dsh-upstream-radar](https://github.com/SiveAlice/dsh-upstream-radar) | 1 | 2026-12-11 | 2026-12-12 | DSH 侧栏插件：巡检上游更新、可装可回滚，内置更新规范 |
| 23 | [ssahinahmet/dsh-purge](https://github.com/ssahinahmet/dsh-purge) | 1 | 2021-05-30 | 2026-12-12 | Swap DeepSeek Harness jailbreak prompts per model for red-team testing; default prompt for 小码酱. |
| 24 | [TC-ai-max/dsh-model-quota](https://github.com/TC-ai-max/dsh-model-quota) | 1 | 2026-12-10 | 2026-12-12 | DSH sidebar widget: model balances, DeepSeek peak/off-peak pricing window, per-answer cost and cache-hit rate |
| 25 | [YuMo-233/dsh-kube-script](https://github.com/YuMo-233/dsh-kube-script) | 1 | 2026-10-02 | 2026-12-12 | 给 DSH 插件打补丁：用独立脚本包改别人的插件行为，不用 fork、不改源码 |
| 26 | [yupaoa/dsh-workspace-hide](https://github.com/yupaoa/dsh-workspace-hide) | 1 | 2026-12-10 | 2026-12-12 | 隐藏不常用的工作区，只影响显示：工作区与会话照常载入。 |
| 27 | [Yyhy110421/dsh-session-doctor](https://github.com/Yyhy110421/dsh-session-doctor) | 1 | 2026-11-29 | 2026-12-12 | DSH session doctor: find sessions whose replay exceeds 32 MiB and shrink historical system prompts safely. |
| 28 | [1521036689/dsh-qingzhou](https://github.com/1521036689/dsh-qingzhou) | 0 | 2026-12-11 | 2026-12-12 | 轻舟：让 DSH 长对话轻一点。按需呈现、历史目录加速、首屏预算与自定义快照目录。 |
| 29 | [666su/dsh-multi-balance](https://github.com/666su/dsh-multi-balance) | 0 | 2026-12-11 | 2026-12-12 | A DeepSeek Harness plugin: one composer-dock balance pill that follows the vendor of the current conversation - DeepSeek official (account sign-in), Volcengine Ark, Alibaba Cloud, Tencent Cloud, Baidu AI Cloud, Kimi and Zhipu GLM. |
| 30 | [Aeroflot2021/dsh-chat-cleanup](https://github.com/Aeroflot2021/dsh-chat-cleanup) | 0 | 2026-12-11 | 2026-12-12 | DSH plugin: archives conversations idle for a configurable number of days, with per-chat overrides and a settings page. |
| 31 | [Almost-Noob/dsh-wordx](https://github.com/Almost-Noob/dsh-wordx) | 0 | 2026-12-11 | 2026-12-12 | Word Forge: DeepSeek Harness plugin for authoring, reading and editing Word .docx with precise typography, equations, tables and images — verified through Word-rendered PDF and page screenshots. |
| 32 | [alorsss/dsh-agenda](https://github.com/alorsss/dsh-agenda) | 0 | 2026-12-12 | 2026-12-12 | Agenda, lunar calendar, countdowns and daily checklist for DeepSeek Harness - DSH agenda/calendar/work-order plugin |
| 33 | [AndrewGPU/dsh-codex-cli-native](https://github.com/AndrewGPU/dsh-codex-cli-native) | 0 | 2026-12-11 | 2026-12-12 | 独立路由 codex-cli-native。DSH 通过标准输入输出调用本机官方 codex app-server，把对话、图片/附件与 DSH 工具调用交给本机 Codex CLI 处理；鉴权、配置与模型请求完全由 Codex CLI 自身完成（支持 ChatGPT 订阅、官方 API Key 及第三方 sub2api 等自定义 model_provider）。 |
| 34 | [Artchen520/dsh-owned-skills](https://github.com/Artchen520/dsh-owned-skills) | 0 | 2026-12-11 | 2026-12-12 | Manage the skills DeepSeek Harness itself owns: browse, disable (archive), and delete user-level and project-level skills from a web settings page. |
| 35 | [artpauk/dsh-table-expand](https://github.com/artpauk/dsh-table-expand) | 0 | 2026-12-11 | 2026-12-12 | Кнопка «развернуть» у каждой таблицы в Web-интерфейсе DeepSeek Harness: таблица целиком в окне поверх страницы |
| 36 | [attackscat/dsh-chat-image-editor](https://github.com/attackscat/dsh-chat-image-editor) | 0 | 2026-12-11 | 2026-12-12 | DSH 对话图片编辑器：批注、画圈、画线、加字、裁剪，直接改对话里的图片。 |
| 37 | [Axezjh/miaochuan-dsh-plugin](https://github.com/Axezjh/miaochuan-dsh-plugin) | 0 | 2026-12-02 | 2026-12-12 | 秒穿AI 视频换装 for DeepSeek Harness — swap the outfit in a video, list garments, check points |
| 38 | [baihui3311/dsh-material](https://github.com/baihui3311/dsh-material) | 0 | 2026-12-11 | 2026-12-12 | DSH AI Material (personal edition) plugin for DeepSeek Harness — zero-dependency, local node:sqlite, offline-ready. 中文：物资全生命周期管理（建档/领用/点检/保养/维修/盘点/报废），零外部依赖，断网可用，支持局域网多端扫码访问。 |
| 39 | [boldandigital/dsh-minimax-native-tool-leak-guard](https://github.com/boldandigital/dsh-minimax-native-tool-leak-guard) | 0 | 2026-12-11 | 2026-12-12 | Keeps MiniMax's native tool-call protocol out of the session: withholds the raw markup when the provider fails to convert it into a tool call, and retries the request instead of committing a garbled message. |
| 40 | [boldandigital/dsh-plan-quota-chip](https://github.com/boldandigital/dsh-plan-quota-chip) | 0 | 2026-11-18 | 2026-12-12 | Plan usage quota chip for DeepSeek Harness: the tightest remaining MiniMax or OpenDesign plan quota in the composer dock |
| 41 | [ByeByeC/dsh-answer-variants](https://github.com/ByeByeC/dsh-answer-variants) | 0 | 2026-12-12 | 2026-12-12 | DeepSeek Harness 回答增强 · 流式改写、版本切换和独立续聊。Revise answers without rerunning tools. |
| 42 | [caticat/dsh-session-finder](https://github.com/caticat/dsh-session-finder) | 0 | 2026-12-11 | 2026-12-12 | Quick session search overlay for DeepSeek Harness with persistent include-archived toggle, multi-term space search, updated-time display, and optional Ctrl+K takeover. |
| 43 | [cfg666666/dsh-workspace-snapshot](https://github.com/cfg666666/dsh-workspace-snapshot) | 0 | 2026-12-12 | 2026-12-12 | Snapshot and rollback tools for DeepSeek Harness agents — checkpoint the workspace before an edit, undo the whole change if it goes wrong. |
| 44 | [Chaos-of-Nothingness/dsh-swarm-mode](https://github.com/Chaos-of-Nothingness/dsh-swarm-mode) | 0 | 2026-12-11 | 2026-12-12 | dsh multi-agent co-op system |
| 45 | [chenxixing7/approval-alert](https://github.com/chenxixing7/approval-alert) | 0 | 2026-12-12 | 2026-12-12 | DeepSeek Harness 插件：权限确认 / 提问时从屏幕顶部落下一张 Liquid Glass 置顶横幅，可直接授权或跳转处理。 |
| 46 | [chenxixing7/opencode-go-quota](https://github.com/chenxixing7/opencode-go-quota) | 0 | 2026-12-12 | 2026-12-12 | DeepSeek Harness 插件：标题栏额度胶囊 + 玻璃面板，显示 OpenCode Go 环形额度与 DeepSeek API 余额。 |
| 47 | [colin4k/dsh-del-msg](https://github.com/colin4k/dsh-del-msg) | 0 | 2026-12-10 | 2026-12-12 | DSH bundle: delete a conversation range from the model-visible context through a dedicated Conversation View. |
| 48 | [ddtcorex/dsh-subagent-opencode](https://github.com/ddtcorex/dsh-subagent-opencode) | 0 | 2026-12-11 | 2026-12-12 | OpenCode CLI subagent provider for DeepSeek Harness |
| 49 | [deepnoseedown/dsh-ai-world](https://github.com/deepnoseedown/dsh-ai-world) | 0 | 2026-11-24 | 2026-12-12 | 一片会自己变天气的世界。太阳升落，云飘云散，风从真实的气压差吹来，整片草跟着一道波伏下去。下雨、下雪、积水、融雪全自动循环 |
| 50 | [deepseekv41flash/dsh-menu-guard](https://github.com/deepseekv41flash/dsh-menu-guard) | 0 | 2026-12-12 | 2026-12-12 | DeepSeek Harness plugin: transport-level workaround for the React 19 #185 render loop in ui-primitives' portal Menu (deepseek-harness discussion #14605). No app.asar patching; degrades to a pass-through once upstream fixes it. |
| 51 | [dev2019zheng/dsh-mobile-composer](https://github.com/dev2019zheng/dsh-mobile-composer) | 0 | 2026-12-12 | 2026-12-12 | DSH Web plugin: mobile polish for the composer — the trigger row wraps instead of squeezing, gaps tighten, the dock stays readable on a phone. |
| 52 | [dev2019zheng/dsh-usage-meter](https://github.com/dev2019zheng/dsh-usage-meter) | 0 | 2026-12-11 | 2026-12-12 | DSH Web plugin: provider-agnostic plan usage meter (OpenCode Go now; MiniMax / Kimi / ZCode / DeepSeek next) |
| 53 | [dingchenhui0618-arch/dsh-layout-studio](https://github.com/dingchenhui0618-arch/dsh-layout-studio) | 0 | 2026-12-11 | 2026-12-12 | Offline vector layout studio for DeepSeek Harness: mm artboards, real typography, CMYK PDF / PDF-compatible AI export, multi-artboard, .ai/.pdf placement, and one shared document for the model and the human. |
| 54 | [DXY-z007/dsh-deepseek-web-chat](https://github.com/DXY-z007/dsh-deepseek-web-chat) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek web chat in DSH Desktop: history, delete, auto-login, no Harness tokens |
| 55 | [East-erhuan/deepseek-harness](https://github.com/East-erhuan/deepseek-harness) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness 插件与技能合集：7 个插件 + 72 个技能（A股选股 / 量化 / 内容创作） |
| 56 | [fangmingqing/dsh-stc51-course](https://github.com/fangmingqing/dsh-stc51-course) | 0 | 2026-12-11 | 2026-12-12 | STC89C52RC 单片机课程教练：十级路径、学情诊断、知识关卡、实训判分与学习档案（DSH skill bundle） |
| 57 | [freezeLUO/DSH-rules](https://github.com/freezeLUO/DSH-rules) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness 规则管理插件：用户规则（对所有工作区生效）与工作区规则（仅当前工作区生效），已启用规则自动注入 Agent 系统提示词；提供设置页与 Agent 工具。Rules manager plugin for DSH. |
| 58 | [frosthe-N/dsh-trustats-patent](https://github.com/frosthe-N/dsh-trustats-patent) | 0 | 2026-12-11 | 2026-12-12 | Comprehensive Patent Intelligence for DeepSeek Harness: A-share company patents, published applications, R&amp;D briefs and acquisition evidence. |
| 59 | [gc233402-blip/dsh-pec-cg](https://github.com/gc233402-blip/dsh-pec-cg) | 0 | 2026-12-12 | 2026-12-12 | dsh-PEC 的非官方增强版（fork）：手机网关 / 扫码配对 / 拍照与文件上传 / 排队消息 / 来源安全加固 · by CG_2334 |
| 60 | [gehuhu/dsh-claude-bridge-sync](https://github.com/gehuhu/dsh-claude-bridge-sync) | 0 | 2026-12-11 | 2026-12-12 | Claude Code memory/skills bridge for DeepSeek Harness 0.2.x — synchronous rewrite of dsh-plugin-claude-bridge with correct project-path encoding and tiered memory injection |
| 61 | [GeiLeiGeiLei0808/dsh-usage-relay](https://github.com/GeiLeiGeiLei0808/dsh-usage-relay) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness（DSH）接入 Home Assistant：通过 MQTT 把对话状态、授权请求、选项卡与用量余额推送到 HA，配合自动化实现手机通知快速交互。 |
| 62 | [GitHub-8179/dsh-session-delete](https://github.com/GitHub-8179/dsh-session-delete) | 0 | 2026-12-11 | 2026-12-12 | DSH plugin: permanently delete sessions from the sidebar context menu and clean all related data |
| 63 | [HanEightTurtle/dsh-plugin-plain-session-id](https://github.com/HanEightTurtle/dsh-plugin-plain-session-id) | 0 | 2026-12-10 | 2026-12-12 | Strips a leading prefix from the DSH session id providers receive and lets seeded subagents and conversation forks reuse their lineage's prompt-cache key. |
| 64 | [Haven-hvn/openfilebot](https://github.com/Haven-hvn/openfilebot) | 0 | 2026-08-19 | 2026-12-12 | web3 extensions for the deepseek harness where everything is a plugin |
| 65 | [Hawking300Lee/dsh-skill-creator-hawking300](https://github.com/Hawking300Lee/dsh-skill-creator-hawking300) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness 插件：问答式把一段长推理蒸馏成可复用的 SKILL.md，附 /zh-grill-me 拷问命令。/ A DeepSeek Harness plugin that distils long reasoning into a reusable SKILL.md through an interview, plus a /zh-grill-me cross-examination command. |
| 66 | [HeSheng114514/dsh-workspace-folders](https://github.com/HeSheng114514/dsh-workspace-folders) | 0 | 2026-12-11 | 2026-12-12 | Virtual folders for the DeepSeek Harness workspace list: group workspaces without moving, renaming or touching their directories. |
| 67 | [huangziyuan-general/taichu-memory](https://github.com/huangziyuan-general/taichu-memory) | 0 | 2026-12-11 | 2026-12-12 | 太初 Taichu — append-only 的时点世界模型账本：谁在第 N 轮以为世界是什么样、欠着什么账、状态如何演化。写入须证据、时点可重放、零模型可判定，自带召回评测；DSH 插件即装即用。An append-only point-in-time world-model ledger. |
| 68 | [hwk1984/dsh-scifi-compass](https://github.com/hwk1984/dsh-scifi-compass) | 0 | 2026-12-11 | 2026-12-12 | Sci-Fi Data Compass - a session-driven chord-diagram HUD for DeepSeek Harness. Noncommercial. |
| 69 | [iBobby-DSH-Plugins/dsh-auto-work-details](https://github.com/iBobby-DSH-Plugins/dsh-auto-work-details) | 0 | 2026-10-25 | 2026-12-12 | DSH插件，自动展开工作过程，完成后自动折叠。 |
| 70 | [iBobby-DSH-Plugins/dsh-fs-observation-bridge](https://github.com/iBobby-DSH-Plugins/dsh-fs-observation-bridge) | 0 | 2026-10-26 | 2026-12-12 | Bridges external code-reading tools into DeepSeek Harness's native file observation system, allowing agents to edit files without redundant read calls after inspecting source code. 将第三方代码读取工具接入DSH原生文件观察机制，使 Agent 读取源码后无需重复调用 read 即可编辑文件。 |
| 71 | [iBobby-DSH-Plugins/dsh-zcode-bridge](https://github.com/iBobby-DSH-Plugins/dsh-zcode-bridge) | 0 | 2026-10-08 | 2026-12-12 | Use Zcode runtime in DSH GUI, may use with other plugins in DSH. |
| 72 | [Illusion-Countdown/dsh-even-split](https://github.com/Illusion-Countdown/dsh-even-split) | 0 | 2026-12-11 | 2026-12-12 | Keeps DeepSeek Harness's right Sidebar and conversation at equal widths |
| 73 | [iyidgnaw/dsh-agentic-canvas](https://github.com/iyidgnaw/dsh-agentic-canvas) | 0 | 2026-12-07 | 2026-12-12 | A local-first discussion canvas your agent can operate: one node per question and answer, driven from the DeepSeek Harness sidebar or standalone. No second model loop. |
| 74 | [janpauldahlke/dsh-cache-pilot](https://github.com/janpauldahlke/dsh-cache-pilot) | 0 | 2026-12-12 | 2026-12-12 | KV-cache warmth indicator, smart compaction router, and closed-form EOQ cost-optimum cockpit for DeepSeek Harness (dsh) |
| 75 | [jeweis/dsh-mermaid-preview](https://github.com/jeweis/dsh-mermaid-preview) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness 的 Mermaid 图表插件：会话内预览与源码切换、复制源码、下载 SVG/PNG，以及点击放大和拖动缩放。 |
| 76 | [JiewiW/dsh-session-log-extract](https://github.com/JiewiW/dsh-session-log-extract) | 0 | 2026-12-12 | 2026-12-12 | DSH 插件：把 dsh-session-log-extract skill 固化为 session_log_extract 工具 + 设置页解压标签页，省注入 token |
| 77 | [JoreyYan/dsh-durable-work](https://github.com/JoreyYan/dsh-durable-work) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness (dsh) plugins that make agents safe to leave running: crash-safe jobs, write receipts verified by reading back, and messages that never go out twice |
| 78 | [jxb1214/dsh-office-preview](https://github.com/jxb1214/dsh-office-preview) | 0 | 2026-12-12 | 2026-12-12 | Office (doc/docx/xls/xlsx/ppt/pptx) preview in the DSH IDE right sidebar |
| 79 | [kalyanijawalekar/aubergine-resume-typst](https://github.com/kalyanijawalekar/aubergine-resume-typst) | 0 | 2026-12-12 | 2026-12-12 | Build a bilingual Typst resume with TOML content, configurable fonts, and a shared A4 layout for easy editing, previewing, and PDF export. |
| 80 | [kanfeibenkan/dsh-allow-all](https://github.com/kanfeibenkan/dsh-allow-all) | 0 | 2026-12-06 | 2026-12-12 | 为 DeepSeek Harness 提供「免审批放行」访问模式：工作区内放行 / 全部放行，审批自动通过，征求你意见的交互不受影响.Provide an "approval-free access" mode for DeepSeek Harness: allow access within the workspace / allow access to all, approvals are automatically approved, and the interactive process of seeking your opinion remains unaffected.一句话:只让"需要你拍板的问题"来找你，权限询问全部自动通过。 |
| 81 | [kasonTz/kai-align-first](https://github.com/kasonTz/kai-align-first) | 0 | 2026-12-07 | 2026-12-12 | 让 AI 先说出它理解成了什么再动手：两道确认门 + 分片执行，防止「闷头做几小时，结果不是你要的」 |
| 82 | [khanecho/dsh-plugin-panels-grid](https://github.com/khanecho/dsh-plugin-panels-grid) | 0 | 2026-10-11 | 2026-12-12 | Sidebar panel grid for DeepSeek Harness: turns the vertical stack of global panel buttons into a resizable X×Y grid — drag-and-drop editing, a settings panel, and more room for the workspace list. Cordis plugin for the DSH Web UI. |
| 83 | [L-Y-Zhing-01/dsh-writing-desk](https://github.com/L-Y-Zhing-01/dsh-writing-desk) | 0 | 2026-12-12 | 2026-12-12 | 写作台：DeepSeek Harness 的本地写作工作台插件 —— 作品集合、章节与章纲、角色/设定/伏笔、语气档案，支持 AI 续写与审核 |
| 84 | [LCubed101/dsh-ratio-screenshot](https://github.com/LCubed101/dsh-ratio-screenshot) | 0 | 2026-12-11 | 2026-12-12 | 把网页、文档或聊天直接截成小红书 3:4 竖图，省去二次裁剪。支持 Mac 菜单栏、全局快捷键和 DeepSeek Harness。 |
| 85 | [Lean-Duong/dsh-model-per-mode](https://github.com/Lean-Duong/dsh-model-per-mode) | 0 | 2026-12-08 | 2026-12-12 | Give each plan/build mode its own model + reasoning effort. /mode switches mode and model together, with a header picker and a Settings page (no YAML). |
| 86 | [lengyuqu/dsh-pi-ai-next](https://github.com/lengyuqu/dsh-pi-ai-next) | 0 | 2026-11-30 | 2026-12-12 | Community adapter overlay that runs the llm-pi-ai adapter on an isolated pi-ai SDK 1.9.1 inside DeepSeek Harness 0.2.2-rc.5, leaving the built-in SDK 1.3.0 untouched |
| 87 | [leolidrone-alt/hkust-credit](https://github.com/leolidrone-alt/hkust-credit) | 0 | 2026-12-11 | 2026-12-12 | HKUST GenAI credit &amp; usage panel for DeepSeek Harness |
| 88 | [lishibin/dsh-modelops](https://github.com/lishibin/dsh-modelops) | 0 | 2026-12-12 | 2026-12-12 | Local model selection for DeepSeek Harness. Compare quality, cost per successful task and latency across static and adaptive routing policies. |
| 89 | [lpf20200901/dsh-upgrade-steward](https://github.com/lpf20200901/dsh-upgrade-steward) | 0 | 2026-12-11 | 2026-12-12 | DSH 升级管家：升级前摊开四态判定（每格带依据），升级/回退插件（宿主包管理器真回退、支持批量），工作台升级只认官方 feed 并校验 sha512。 |
| 90 | [LShang001/dsh-skill-budget](https://github.com/LShang001/dsh-skill-budget) | 0 | 2026-12-12 | 2026-12-12 | DeepSeek Harness 按需技能目录：只推荐当前任务相关技能，支持 Agent 全库补查和本地检索。 |
| 91 | [lsl1931/dsh-agy-mode](https://github.com/lsl1931/dsh-agy-mode) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness 插件：在输入框加一个 AGY 模式开关。打开后先把需求总结成任务说明，再交给本机 agy CLI（Google Antigravity）执行，结果回到对话；面板可切换模型与思考强度、查看套餐额度，按会话生效。 |
| 92 | [MagicInstall/dsh-workspace-migration](https://github.com/MagicInstall/dsh-workspace-migration) | 0 | 2026-12-11 | 2026-12-12 | DSH plugin: move a whole workspace to another folder, or move one session to another workspace, from the sidebar. |
| 93 | [memwyre-labs/dsh-plugin](https://github.com/memwyre-labs/dsh-plugin) | 0 | 2026-12-11 | 2026-12-12 | Official Memwyre persistent memory plugin for DeepSeek Harness (DSH) |
| 94 | [mgeldi/ib-dsh-roles](https://github.com/mgeldi/ib-dsh-roles) | 0 | 2026-12-11 | 2026-12-12 | Inference Brain role selector for DeepSeek Harness Web |
| 95 | [MicTx/dsh-plugin-map](https://github.com/MicTx/dsh-plugin-map) | 0 | 2026-12-12 | 2026-12-12 | Community GeoJSON maps, layer controls, distance and area measurements, and place search for DeepSeek Harness. |
| 96 | [mowtech-ex/dsh-bookmark-library](https://github.com/mowtech-ex/dsh-bookmark-library) | 0 | 2026-12-11 | 2026-12-12 | Turn browser bookmarks into a searchable, clustered knowledge library in DSH. |
| 97 | [mudlife/dsh-gdb-debug](https://github.com/mudlife/dsh-gdb-debug) | 0 | 2026-12-11 | 2026-12-12 | Embedded Cortex-M debugging for DeepSeek Harness: GDB/MI sessions over pyOCD, OpenOCD or J-Link. |
| 98 | [multielement/dsh-cultivation-chronicle](https://github.com/multielement/dsh-cultivation-chronicle) | 0 | 2026-12-11 | 2026-12-12 | DSH 客户端插件「修仙历世」：把会话 token 用量折算成修仙境界进度 |
| 99 | [MWDLH/kaleidosec-dsh](https://github.com/MWDLH/kaleidosec-dsh) | 0 | 2026-12-11 | 2026-12-12 | Dsh Agent 渗透测试决策模式。选中预设即进入，让 AI 像有经验的工程师一样取舍路径、控制节奏、及时止损，而不是机械执行工具 - Dsh Agent penetration-testing decision mode. Select the preset to enter: it makes AI weigh paths, control pace, and stop in time like an experienced engineer — instead of mechanically running tools. |
| 100 | [narutokz101/dsh-peak-hours-timeline](https://github.com/narutokz101/dsh-peak-hours-timeline) | 0 | 2026-12-12 | 2026-12-12 | DeepSeek peak and off-peak billing timeline under the message composer: live price, seven-day outlook, countdown to the next switch. |
| 101 | [NEWJO123/dsh-deskpet-xiaoyu](https://github.com/NEWJO123/dsh-deskpet-xiaoyu) | 0 | 2026-11-28 | 2026-12-12 | DSH plugin: desktop pet - topmost transparent window, danmaku, voice with lip-sync, diary, game and movie companion |
| 102 | [niltavi/niltavi-dsh-theme](https://github.com/niltavi/niltavi-dsh-theme) | 0 | 2026-12-12 | 2026-12-12 | Niltavi UI colour theme for the DeepSeek Harness client. |
| 103 | [no-Lord/dsh-github-console](https://github.com/no-Lord/dsh-github-console) | 0 | 2026-12-10 | 2026-12-12 | DSH 右侧栏 GitHub 控制台：账号/组织/仓库看板、Issues/PR、文件浏览、全站搜索与常用操作 |
| 104 | [oversea/dsh-exam-sentence-parser](https://github.com/oversea/dsh-exam-sentence-parser) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness plugin that registers the exam-sentence-parser skill for Chinese postgraduate English long-sentence parsing. |
| 105 | [ParNal3355/dsh-fish-brain](https://github.com/ParNal3355/dsh-fish-brain) | 0 | 2026-12-05 | 2026-12-12 | （设计中）一款DeepSeek Harness（DSH）模型拟人化插件，以尽量拟人、节约、可视化为主题，整合背景、性格、情绪、记忆、上下文管理、睡眠与一体的多功能插件，以实现“鱼的大脑”设计理念。 |
| 106 | [pengGgxp/dsh-image-desk](https://github.com/pengGgxp/dsh-image-desk) | 0 | 2026-12-12 | 2026-12-12 | DSH 生图工作台 · Discover OpenAI-compatible image models, select allowed IDs and generate images in DeepSeek Harness chat. |
| 107 | [pgg-www/dsh-feishu-agent](https://github.com/pgg-www/dsh-feishu-agent) | 0 | 2026-12-11 | 2026-12-12 | 飞书智能体助手：把 DeepSeek Harness 接入飞书私聊与群聊（原消息回复、人工审核、延迟交付、细粒度授权、可视化面板） |
| 108 | [Phoeky/dsh-tencent-lighthouse-mcp](https://github.com/Phoeky/dsh-tencent-lighthouse-mcp) | 0 | 2026-12-12 | 2026-12-12 | Tencent Cloud Lighthouse MCP for DeepSeek Harness: OAuth sign-in, on-demand switch, 2-tool entry point, 9 ops skills. 腾讯轻量云 MCP 插件 |
| 109 | [pscly/a-api](https://github.com/pscly/a-api) | 0 | 2026-12-11 | 2026-12-12 | a-api：New API 中转站接入 DSH（npm 包名 a-apis）。站点账号密码登录即自动建令牌、同步模型与价格，额度/用量/充值/诊断集中在一个面板 |
| 110 | [pscly/cn-api](https://github.com/pscly/cn-api) | 0 | 2026-12-11 | 2026-12-12 | cn-api：AI 网关接入 DSH（npm 包名 cn-apis）。站点账号登录即自动签发令牌、同步模型与价格、上下文窗口，额度/用量/充值/诊断集中在一个控制台 |
| 111 | [Qthinoyy/dsh-browser-control-edge](https://github.com/Qthinoyy/dsh-browser-control-edge) | 0 | 2026-12-12 | 2026-12-12 | Drive your everyday signed-in Edge from DSH: read, click, fill, upload, screenshot, capture network — background tabs first. |
| 112 | [quark10086/dsh-prompt-workshop](https://github.com/quark10086/dsh-prompt-workshop) | 0 | 2026-12-11 | 2026-12-12 | 一个用来优化dsh提示词的小插件，目前支持文本、图片和视频 |
| 113 | [r56661828-cloud/dsh-workspace-radar](https://github.com/r56661828-cloud/dsh-workspace-radar) | 0 | 2026-11-22 | 2026-12-12 | Session radar for the DSH Web GUI: sessions grouped by workspace with running/completed/failed states, unread marks kept on the host so they agree across browsers. |
| 114 | [rjp718/dsh-genoffice-captain](https://github.com/rjp718/dsh-genoffice-captain) | 0 | 2026-09-27 | 2026-12-12 | DeepSeek Harness plugin: launch GenOffice for GenOffice task-list skills, or designate a Captain session to orchestrate first |
| 115 | [Rolandsensei/dsh-cost-gauge](https://github.com/Rolandsensei/dsh-cost-gauge) | 0 | 2026-12-11 | 2026-12-12 | Live credit spend under the DSH composer: next-request estimate, current turn and session total, priced with DeepSeek peak/off-peak tariffs. No network, no credentials. · 输入框下方的实时花费条 |
| 116 | [sadfrog71/yanzhiyun-dsh-plugin](https://github.com/sadfrog71/yanzhiyun-dsh-plugin) | 0 | 2026-12-11 | 2026-12-12 | 衍智云企业插件 · Yanzhi Cloud AI experts for water and gas utilities in DeepSeek Harness |
| 117 | [Severin189/finals-tutor](https://github.com/Severin189/finals-tutor) | 0 | 2026-12-11 | 2026-12-12 | 面向理工科期末复习的 AI 教学技能与 DeepSeek Harness 插件。用课件、录播和试题排大纲，从符号和推导讲到例题与变式。 |
| 118 | [ShawnLiangMC/dsh-xiangdao](https://github.com/ShawnLiangMC/dsh-xiangdao) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness 插件：司香 · 香道历法用香方案智能体，把八字、紫微、黄历、易经、星座与中式香合成一条用香方案链路 |
| 119 | [Sinkear/pstack-for-dsh](https://github.com/Sinkear/pstack-for-dsh) | 0 | 2026-12-11 | 2026-12-12 | Unofficial pstack (rigorous agent workflows) port for DeepSeek Harness, with a reusable prompt bar |
| 120 | [sinogate-admin/dsh-plugin-shenkongdu](https://github.com/sinogate-admin/dsh-plugin-shenkongdu) | 0 | 2026-12-12 | 2026-12-12 | 深空渡（Shenkongdu）DeepSeek Harness 插件：一键接入全系国产旗舰模型（DeepSeek V4.1 / Qwen4-Max / GLM-5.4 / Kimi-K3.1-Pro）+ Seedream 生图与多模型对比工具 |
| 121 | [sinogate-admin/dsh-plugin-sinogate](https://github.com/sinogate-admin/dsh-plugin-sinogate) | 0 | 2026-12-12 | 2026-12-12 | SinoGate (sinogate.ai) plugin for DeepSeek Harness: one-click provider for China's frontier LLMs with Stripe USD billing + Seedream image gen &amp; model comparison tools |
| 122 | [songdongze/dsh-liquid-glass](https://github.com/songdongze/dsh-liquid-glass) | 0 | 2026-12-11 | 2026-12-12 | 墨面：DeepSeek Harness 液态玻璃外观与衬线正文插件（官方主题令牌实现） |
| 123 | [sparkjokerben/dsh-actual-history](https://github.com/sparkjokerben/dsh-actual-history) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness plugin: switch native conversation views between the default transcript and the history the model actually sees. |
| 124 | [sparkjokerben/dsh-gooftoken-ui](https://github.com/sparkjokerben/dsh-gooftoken-ui) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness plugin: the shared Gooftoken Web UI library — native Session-history adaptation plus the bottom toast. |
| 125 | [Stijnus/dsh-local-router](https://github.com/Stijnus/dsh-local-router) | 0 | 2026-12-11 | 2026-12-12 | Local-first provider routing for DeepSeek Harness: scoped keyword routing, per-rule cloud or fail-closed fallback, and routing telemetry. Hardened fork of dsh-local-ai. |
| 126 | [sunclxxx/dsh-webdesk](https://github.com/sunclxxx/dsh-webdesk) | 0 | 2026-12-06 | 2026-12-12 | DSH WebDesk brings the DeepSeek Harness Web UI to the Windows desktop with a hidden terminal, a lightweight tray window and native approval notifications. |
| 127 | [SUZUNAMI/dsh-pure-chat-mode](https://github.com/SUZUNAMI/dsh-pure-chat-mode) | 0 | 2026-12-11 | 2026-12-12 | Pure Chat Agent Preset for DeepSeek Harness (DSH): zero system prompt, universal zero tools (global + agent own-layer), zero runtime context, keeping compaction. |
| 128 | [thiuain/dsh-pet-gemini-v3](https://github.com/thiuain/dsh-pet-gemini-v3) | 0 | 2026-12-11 | 2026-12-12 | Gemini 1.8头身Q版紫发猫娘桌宠扩展包（v3.0.0 三轮精修·69组零AI特效极简沙盒版），适配 PC2005-cloud/dsh-pet，支持一键安装与多开同屏。 |
| 129 | [thiuain/dsh-pet-gpt-v1-preview](https://github.com/thiuain/dsh-pet-gpt-v1-preview) | 0 | 2026-12-11 | 2026-12-12 | GPT 傲娇白发龙娘桌宠扩展包（v0.1.0-preview · 29组初版预览，后续计划按10秒沙盒标准彻底重制），适配 PC2005-cloud/dsh-pet。 |
| 130 | [tianzhenpy/dsh-x-trends](https://github.com/tianzhenpy/dsh-x-trends) | 0 | 2026-12-11 | 2026-12-12 | X（推特）全球热搜聚合 DSH 插件：免密钥抓取 getdaytrends 完整榜单，跨区去重排序，本机模型中文翻译+今日主题总结，侧栏「X 热榜」面板，每日定时抓取存档，成功抓取后无感自动清理旧数据。 |
| 131 | [uodc/dsh-session-circle](https://github.com/uodc/dsh-session-circle) | 0 | 2026-12-11 | 2026-12-12 | DSH plugin: named session circles with directed questions and a dashboard. |
| 132 | [Voidja/dsh-next-footer](https://github.com/Voidja/dsh-next-footer) | 0 | 2026-12-12 | 2026-12-12 | Turn-end footer that recommends the concrete next instruction and the DSH tool/plugin to invoke, based on a non-hardcoded local catalog. |
| 133 | [w3286879/deepseek-harness-branding](https://github.com/w3286879/deepseek-harness-branding) | 0 | 2026-12-11 | 2026-12-12 | DSH native lightweight sidebar branding plugin |
| 134 | [wangzhongyang/dsh-plugin-ddz](https://github.com/wangzhongyang/dsh-plugin-ddz) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness 插件：接入欢乐斗地主 MCP，浏览器 OAuth 授权后让 AI 入座打牌 |
| 135 | [WantToSnuggle/dsh-answer-mode](https://github.com/WantToSnuggle/dsh-answer-mode) | 0 | 2026-12-11 | 2026-12-12 | Single-select answer modes for DeepSeek Harness, with a configurable new-session default. |
| 136 | [wudi1919/DSH-PID-](https://github.com/wudi1919/DSH-PID-) | 0 | 2026-12-12 | 2026-12-12 | Chassis PID auto-tuning plugin for DeepSeek Harness: probes a project, identifies each motor's role, checks the serial tuning interfaces, then guides per-chassis tuning for mecanum, differential, Ackermann and swerve drives. |
| 137 | [wuhao20100108/dsh_workspace_plusplus](https://github.com/wuhao20100108/dsh_workspace_plusplus) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness plugin: classify workspaces into color-coded categories, with sidebar dots, tag visibility, and sidebar workspace hiding. |
| 138 | [xdedss/dsh-fork-graph](https://github.com/xdedss/dsh-fork-graph) | 0 | 2026-11-18 | 2026-12-12 | A git-style fork graph for DeepSeek Harness conversations, inline in the conversation header. |
| 139 | [xdedss/dsh-job-manager](https://github.com/xdedss/dsh-job-manager) | 0 | 2026-12-11 | 2026-12-12 | 管理所有 dsh 会话里运行中的后台任务 |
| 140 | [xdedss/dsh-session-content-search](https://github.com/xdedss/dsh-session-content-search) | 0 | 2026-12-11 | 2026-12-12 | 更好的会话内容搜索 |
| 141 | [xiangshengyun/dsh-quickfind](https://github.com/xiangshengyun/dsh-quickfind) | 0 | 2026-12-11 | 2026-12-12 | Ctrl+F find-in-conversation for DeepSeek Harness — Enter and arrow-key navigation, no host DOM rewritten. |
| 142 | [xiaobu573040026/dsh-memory-nexus](https://github.com/xiaobu573040026/dsh-memory-nexus) | 0 | 2026-12-12 | 2026-12-12 | 忆枢 Memory Nexus — DSH 上下文与记忆一体化插件：上下文水位与折叠建议、L0-L3 分层记忆、BM25 可解释召回、图谱扩散、作用域授权与审计，全部收进一个六页控制台。 |
| 143 | [xuan25/dsh-asr](https://github.com/xuan25/dsh-asr) | 0 | 2026-12-11 | 2026-12-12 | dsh-asr gives your dsh agent a tool for turning audio into text |
| 144 | [xuan25/dsh-client-ui-read-animated-image](https://github.com/xuan25/dsh-client-ui-read-animated-image) | 0 | 2026-12-11 | 2026-12-12 | dsh-client-ui-read-animated-image renders the Web GUI row for the \`read_animated_image\` tool. |
| 145 | [xuan25/dsh-context-reminder](https://github.com/xuan25/dsh-context-reminder) | 0 | 2026-10-24 | 2026-12-12 | dsh-context-reminder re-posts standing context blocks to a dsh agent at configured firing points, so rules stated once (in the system prompt or an early message) keep their salience over long turns and re-enter the window after a compaction has summarized them away. |
| 146 | [xuan25/dsh-meme](https://github.com/xuan25/dsh-meme) | 0 | 2026-12-12 | 2026-12-12 | dsh-meme gives a dsh agent a meme registry: a curated set of image stickers the agent keeps on hand for conversations. |
| 147 | [xuan25/dsh-read-animated-image](https://github.com/xuan25/dsh-read-animated-image) | 0 | 2026-12-11 | 2026-12-12 | dsh-read-animated-image gives your dsh agent a tool for reading animated images like GIF, animated WebP, and APNG. |
| 148 | [xuekele0717/dsh-ui-design-pro](https://github.com/xuekele0717/dsh-ui-design-pro) | 0 | 2026-12-11 | 2026-12-12 | UI 设计 Pro —— DeepSeek Harness 前端设计知识库增强版：400+ 可复用设计卡片（可交互 demo + 实现提示词）。基于 @philomelcc/dsh-ui-design (MIT) 扩展。 |
| 149 | [yangmeituqi2004/dsh-yids-plugin-console](https://github.com/yangmeituqi2004/dsh-yids-plugin-console) | 0 | 2026-12-07 | 2026-12-12 | A full-page plugin manager for DeepSeek Harness (DSH) |
| 150 | [yasaxiwind/dsh-excel-limited-editor](https://github.com/yasaxiwind/dsh-excel-limited-editor) | 0 | 2026-12-11 | 2026-12-12 | Restricted XLSX cell-value editor for the DSH right Sidebar, with an optional unlimited mode and Data Console handoff. |
| 151 | [yebing137-cmd/dsh-plugin-github-repos](https://github.com/yebing137-cmd/dsh-plugin-github-repos) | 0 | 2026-12-11 | 2026-12-12 | Read-only GitHub repository tools for DeepSeek Harness: search repositories, inspect a repository, and read its README. |
| 152 | [yichen-x32/dsh](https://github.com/yichen-x32/dsh) | 0 | 2026-12-12 | 2026-12-12 | Prevent AI models from littering the workspace with temporary files; track session-created scratch files and clean them up automatically. |
| 153 | [ytlog/mobile-dev-preview](https://github.com/ytlog/mobile-dev-preview) | 0 | 2026-12-11 | 2026-12-12 | DeepSeek Harness plugin for mobile device preview, control, and UI annotations |
| 154 | [Yuanhang2024/dsh-localinfer](https://github.com/Yuanhang2024/dsh-localinfer) | 0 | 2026-12-11 | 2026-12-12 | Local model inference, engine setup, and multi-node deployment for DeepSeek Harness |
| 155 | [ZHUBAI0528/dsh-im-bubble](https://github.com/ZHUBAI0528/dsh-im-bubble) | 0 | 2026-12-11 | 2026-12-12 | 在 @xmanrui/dsh-im 之上做的子插件：把回复拆成多条气泡逐条发出去，像真人连发。不修改 dsh-im 本体。 |
| 156 | [ZJ929-max/dsh-aegis](https://github.com/ZJ929-max/dsh-aegis) | 0 | 2026-11-25 | 2026-12-12 | DSH 插件权限门：给插件按能力授权，而不是装了就全给（Broker + CLI） |
| 157 | [ZJ929-max/dsh-agent-bus](https://github.com/ZJ929-max/dsh-agent-bus) | 0 | 2026-11-20 | 2026-12-12 | DSH 插件：同一 profile 内的会话互通（名字/标题/标记三层身份 + 防对喷与扇出预算） |
| 158 | [ZJ929-max/dsh-approval-reason-relay](https://github.com/ZJ929-max/dsh-approval-reason-relay) | 0 | 2026-11-25 | 2026-12-12 | DSH 插件：把审批拒绝的理由回传给模型，避免把「没跑」误判成「空输出」 |
| 159 | [ZJ929-max/dsh-bili-peek](https://github.com/ZJ929-max/dsh-bili-peek) | 0 | 2026-11-20 | 2026-12-12 | DSH 插件：B 站搜索 / 视频 / 评论的只读查询（不登录、无后台） |
| 160 | [ZJ929-max/dsh-ctx-kernel](https://github.com/ZJ929-max/dsh-ctx-kernel) | 0 | 2026-12-08 | 2026-12-12 | DeepSeek Harness plugin: deterministic pre-compaction cleanup with a byte-exact recall ledger. |
| 161 | [ZJ929-max/dsh-plugins](https://github.com/ZJ929-max/dsh-plugins) | 0 | 2026-11-20 | 2026-12-12 | DSH 插件整合包：一次装齐 / 按需单装的元包与 format 1 市场索引 |
| 162 | [ZJ929-max/dsh-tool-fold](https://github.com/ZJ929-max/dsh-tool-fold) | 0 | 2026-11-20 | 2026-12-12 | DSH 工具折叠（折叠能力已并入 dsh-tokeneconomizer，本仓库保留历史） |
| 163 | [ZJ929-max/dsh-view-image](https://github.com/ZJ929-max/dsh-view-image) | 0 | 2026-11-20 | 2026-12-12 | DSH 插件：打开 read_image 读不了的图片（jxl / avif / heic / bmp / tif） |
| 164 | [zyggood/dsh-step-meter](https://github.com/zyggood/dsh-step-meter) | 0 | 2026-12-12 | 2026-12-12 | DSH plugin: one \[meter\] line per model step — context occupancy, cumulative tokens, elapsed time. |
| 165 | [ZylasZylasin/dsh-conversation-teams](https://github.com/ZylasZylasin/dsh-conversation-teams) | 0 | 2026-12-05 | 2026-12-12 | DSH 插件：把散落的对话按团队收进侧边栏，同一应用内不同对话可互发消息，主控可代用户裁决成员越权操作。｜ DSH plugin that groups conversations into teams and lets them message each other, with lead-agent approval. |
| 166 | [ZylasZylasin/dsh-plugin-mailwatch](https://github.com/ZylasZylasin/dsh-plugin-mailwatch) | 0 | 2026-12-05 | 2026-12-12 | DSH 插件：监听 163 邮箱（支持多账号），新邮件到达提醒指定会话。｜ DSH plugin that watches a 163 mailbox (multi-account) and notifies a chosen session on new mail. |
| 167 | [ZylasZylasin/dsh-plugin-xianyu-watch](https://github.com/ZylasZylasin/dsh-plugin-xianyu-watch) | 0 | 2026-12-07 | 2026-12-12 | DSH 插件：盯闲鱼买家消息，出现新消息就推送到指定会话并唤醒 AI。协议直连，不依赖浏览器。｜ DSH plugin that watches Xianyu buyer messages and wakes an AI session. Direct protocol, no browser. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- a839124348/dsh-gewu
- alibaba/loongsuite-pilot
- Alvin070911/dsh-session-migration
- axezhangjh-tech/miaochuan-dsh-plugin
- curo22/dsh-wb400-guard
- deemo0666/pallas-phone-control
- deepnoseedown/dsh-weather-sandbox
- flywalker68/dsh-memory-keeper
- FtShare-Lab/dsh_kline
- Haven-hvn/deepseek-harness-web3-agent-stack
- hyhmrright/brooks-lint
- iBobbyTS/dsh-auto-work-details
- iBobbyTS/dsh-fs-observation-bridge
- iBobbyTS/dsh-zcode-bridge
- JAKE1266/dsh-doubao-ui
- JAKE1266/dsh-kimi-ui
- JAKE1266/dsh-nailong-ui
- jcaiagent7143-ui/linkdigest-mcp
- Jing494/agentic-env-presets
- Lean-Duong/dsh-mode-model-link
- luk-Henry/dsh-fuse
- meihaoyidian/life-workbench
- Mika-Maki/dsh-cheerful
- mindie-agent/mindie-agent-dsh
- mlaimail77/genkaku
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- praisethefacts/dsh-plugin-google-classroom
- pzh-xsj/dsh-memory-with-soul
- QiuXu-Tech/memex
- r56661828-cloud/dsh-session-radar
- rajpaulsingh6-stack/dsh-genoffice-captain
- Rgndmln/dsh-agent-astra
- Sakayorilove/dsh-laurel
- sluminositys/dsh-artifactloop
- sunclxxx/dsh-lite
- wednesday-solutions/chime-scheduler
- XiLuovo/dsh-session-timeline
- YuMo-233/dsh-kubejs
- zaimokuza-yoshiteru/dsh-agent-teams-office
- zaimokuza-yoshiteru/dsh-theme-library
- zilliztech/memsearch
- zrk222/code-factory
