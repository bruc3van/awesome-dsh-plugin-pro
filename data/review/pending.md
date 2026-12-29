# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-29**
- 快照日期 / Snapshot date: **2026-12-28 (UTC)**
- 待审核 / Pending: **346**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **45**
- Star 异常增长 / Star-growth alerts: **13** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **16**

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

对比上一份快照 **2026-12-27** / vs previous snapshot **2026-12-27**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；低 Fork 滴灌（Top 200 仓 ≥150★、0 fork 或 ★/fork ≥50 且单日增幅 ≥20★ 且 ≥5%，或带 ≥20★ 增幅首入 Top 200）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；低 Fork 滴灌 = 贴着 +100★/日阈值之下持续增星且几乎无 fork 的异常增长信号
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **13**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [uumit-ai/dsh-uumit-remote](https://github.com/uumit-ai/dsh-uumit-remote) | 待审 / pending | 3956 | +1134 | 203 | 69d | 日增百星、待审高星 | 日增 +1134★；核准即 Top 11 |
| ⚠️ [binkljinokef/dsh-purge](https://github.com/binkljinokef/dsh-purge) | 待审 / pending | 1137 | — | 260 | 6d | 待审高星 | 核准即榜 #38 |
| ⚠️ [mini-yifan/dsh-orb-cordis](https://github.com/mini-yifan/dsh-orb-cordis) | 待审 / pending | 394 | — | 29 | 90d | 待审高星 | 核准即榜 #101 |
| ⚠️ [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 已核准 / approved | 11386 | +639 | 702 | 34d | 日增百星 | 日增 +639★；已不进榜单 |
| ⚠️ [SenmuuuuW/dsh-Grind](https://github.com/SenmuuuuW/dsh-Grind) | 已核准 / approved | 306 | +288 | 12 | 2d | 日增百星、新入 Top 200 | 日增 +288★；新入 Top 200 #119；创建 2 天 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 102656 | +249 | 3022 | 94d | 日增百星 | 日增 +249★；已不进榜单 |
| ⚠️ [superdesigndev/treg](https://github.com/superdesigndev/treg) | 已核准 / approved | 11571 | +242 | 1387 | 165d | 日增百星 | 日增 +242★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 11330 | +228 | 155 | 133d | 日增百星 | 日增 +228★ |
| ⚠️ [DDDMUC/dsh-free-search](https://github.com/DDDMUC/dsh-free-search) | 已核准 / approved | 2863 | +179 | 105 | 135d | 日增百星 | 日增 +179★ |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 113862 | +139 | 12723 | 243d | 日增百星 | 日增 +139★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 21283 | +117 | 2153 | 230d | 日增百星 | 日增 +117★；已不进榜单 |
| ⚠️ [modelgo/dsh-modelgo-provider](https://github.com/modelgo/dsh-modelgo-provider) | 已核准 / approved | 1444 | +104 | 27 | 37d | 日增百星 | 日增 +104★；已不进榜单 |
| ⚠️ [meka-im/google-trends-for-agent](https://github.com/meka-im/google-trends-for-agent) | 已核准 / approved | 1072 | +66 | 9 | 32d | 低 Fork 滴灌 | 日增 +66★ 且低 Fork 比（排查滴灌刷星）；★/fork 119.1 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `2432450223/dsh-image-governor` → `2432450223/dsh-muse-media-pro` — target slug already exists with different data — needs review
- `6nh2nkdznz-dot/dsh-context-capacity` → `weigui666666/dsh-context-capacity` — owner changed — transfer needs review
- `geli55958/dsh-objective-router` → `lige55958/dsh-objective-router` — owner changed — transfer needs review
- `lijunfeng000000000000/zotero-mcp-dsh` → `RockPhySim/zotero-mcp-dsh` — owner changed — transfer needs review
- `mustakimabdullah25-tech/dsh-screen-translator` → `xantheus97/dsh-screen-translator` — owner changed — transfer needs review
- `nakinashi/dsh-mikan` → `Group-AoiGenkyou/dsh-mikan` — owner changed — transfer needs review
- `savormundane/miliastra-wonderland-plugin` → `jinruion/miliastra-wonderland-plugin` — owner changed — transfer needs review
- `vladsu-dev/dsh-copilot-bridge-experimental` → `vladsubarev-alt/dsh-copilot-bridge-experimental` — owner changed — transfer needs review
- `vladsu-dev/scopeleash` → `vladsubarev-alt/scopeleash` — owner changed — transfer needs review
- `yuanhongsheng/dsh-settle-ledger` → `tuzisyh/dsh-settle-ledger` — owner changed — transfer needs review
- `zy219233/dsh-prompt-expansion` → `ZhengYu33/dsh-prompt-expansion` — owner changed — transfer needs review
- `uzero24/dsh-client-ui-dracula` → `SZR124/dsh-client-ui-dracula` — owner changed — transfer needs review
- `2432450223/dsh-muse-media-pro` — identity change: repository id 1513974176 → 1367348155 under the same slug — approval needs review
- `Ainxin-1/dsh-local-models` — identity change: repository id 1503554478 → 1514619430 under the same slug — approval needs review
- `Khellendros97/dsh-better-model-selector` — identity change: repository id 1334231279 → 1514668511 under the same slug — approval needs review
- `schedurly/agents` — identity change: repository id 1490281305 → 1514436592 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [uumit-ai/dsh-uumit-remote](https://github.com/uumit-ai/dsh-uumit-remote) ⚠️ | 3956 | 2026-10-19 | 2026-12-29 | 用手机、平板或其他电脑，远程连接你这台电脑上的的DeepSeek Harness（DSH）！ |
| 2 | [binkljinokef/dsh-purge](https://github.com/binkljinokef/dsh-purge) ⚠️ | 1137 | 2026-12-21 | 2026-12-29 | dsh-purge · DeepSeek Harness 破甲 — 提示词管理、状态诊断、一键回滚的 DSH 插件；dsh purge CLI 检查并清除六类提示词策略（refusal_preamble / disclaimer_tail / hedging_phrases / safety_boilerplate / moralizing_closer），支持 Windows / macOS / Linux。dsh purge jailbreak for DeepSeek Harness. |
| 3 | [mini-yifan/dsh-orb-cordis](https://github.com/mini-yifan/dsh-orb-cordis) ⚠️ | 394 | 2026-09-28 | 2026-12-29 | DeepSeek Harness 悬浮球插件，双轨 Agent 架构，真实的桌面助手 |
| 4 | [jinruion/miliastra-wonderland-plugin](https://github.com/jinruion/miliastra-wonderland-plugin) | 10 | 2026-11-15 | 2026-12-29 | 面向原神「千星奇域」创作者的 AI 辅助开发插件 |
| 5 | [Arata08/dsh-vibe-study](https://github.com/Arata08/dsh-vibe-study) | 7 | 2026-12-06 | 2026-12-29 | 让 AI 在会话里当一个真正的助教：和你共建学习大纲、按节上课、批改作业、安排间隔复习。它只负责教学，插件负责把事实存好。 |
| 6 | [0xtangping/dsh-enterprise-hub](https://github.com/0xtangping/dsh-enterprise-hub) | 6 | 2026-12-27 | 2026-12-29 | DSH Enterprise Hub — Self-hosted multi-tenant enterprise AI platform plugin for DeepSeek Harness (DSH): Lark/Feishu OAuth, org RBAC, requirement-lifecycle skill packs, Docker sandboxes, encrypted credentials &amp; gated MCP · 企业级多租户 AI 中台插件 |
| 7 | [Darvinini-Xray/dsh-whale-trace](https://github.com/Darvinini-Xray/dsh-whale-trace) | 5 | 2026-12-25 | 2026-12-29 | 鲸探长 WhaleTrace · 在 DeepSeek Harness 中追踪插件开关、诊断启动错误、对比两次日志。Offline DSH plugin diagnostics for the browser and Windows. |
| 8 | [dataelement/mimico](https://github.com/dataelement/mimico) | 3 | 2026-12-27 | 2026-12-29 | An Agent That Builds Itself. A self-hosted autonomous AI agent exploring recursive self-improvement (RSI). It builds tools, rewrites its own plugins, and creates other agents to pursue long-term goals. |
| 9 | [Group-AoiGenkyou/dsh-mikan](https://github.com/Group-AoiGenkyou/dsh-mikan) | 3 | 2026-12-18 | 2026-12-29 | 追番助手 — DeepSeek Harness 的追番与媒体库插件 |
| 10 | [sophie007w/dsh-file-annotations](https://github.com/sophie007w/dsh-file-annotations) | 3 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 文件批注插件，右侧预览文档，选中原文直接引用到对话，点击历史消息回到原文。支持 Markdown、Word、PDF、Excel 和 PPT。 |
| 11 | [xiaoxiaoyu27/dsh-checkpoint-wrapper](https://github.com/xiaoxiaoyu27/dsh-checkpoint-wrapper) | 3 | 2026-12-28 | 2026-12-29 | Companion plugin for DeepSeek Harness that adds natural-language checkpoint compression and a proactive workflow. |
| 12 | [xiaoxiaoyu27/dsh-memory-governance](https://github.com/xiaoxiaoyu27/dsh-memory-governance) | 3 | 2026-12-28 | 2026-12-29 | DeepSeek Harness project memory guard: persistent rules, decision records, handoff, and opt-in lifecycle/archival controls. |
| 13 | [Ray1073/dsh-aspenplus-mcp](https://github.com/Ray1073/dsh-aspenplus-mcp) | 2 | 2026-12-28 | 2026-12-29 | Aspen Plus MCP plugin for DeepSeek Harness: mounts mcp__aspenplus__* tools only in the workspaces you choose, so your agent can open simulations, read/set values, run and edit flowsheets in Aspen Plus. Windows Pro + Aspen Plus V15. In testing. |
| 14 | [xantheus97/dsh-screen-translator](https://github.com/xantheus97/dsh-screen-translator) | 2 | 2026-09-19 | 2026-12-29 | Universal on-screen translator for DeepSeek Harness Web UI: translates UI text, attributes, Shadow DOM, and iframes across 45+ languages. |
| 15 | [YI-ARCE/dsh-dbq](https://github.com/YI-ARCE/dsh-dbq) | 2 | 2026-09-14 | 2026-12-29 | DeepSeek Harness（DSH）数据库插件，仅支持 Windows。通过 6 个工具在对话中查看表结构、查询数据并以表格展示结果。支持 MySQL、PostgreSQL 和 SQLite。默认只读，数据写入和表结构变更可分别授权，高风险操作需逐次审批。 |
| 16 | [zcrmain-beep/smc2kit](https://github.com/zcrmain-beep/smc2kit) | 2 | 2026-12-01 | 2026-12-29 | 读写欧姆龙 Sysmac Studio .smc2 工程的命令行工具：解包查引用、改代码变量、新建 POU、改控制器设置 |
| 17 | [13954nb-hub/ai-status-bar](https://github.com/13954nb-hub/ai-status-bar) | 1 | 2026-12-27 | 2026-12-29 | Android 顶部 AI 状态条：显示 DSH 的思考/工具/确认/完成状态；前台操作时以蓝色渐变形光环和「AI 操作前台中」提示；手动启动，划掉即关。 |
| 18 | [AAA-talent/dsh-voice-roleplay](https://github.com/AAA-talent/dsh-voice-roleplay) | 1 | 2026-12-28 | 2026-12-29 | DSH voice roleplay plugin with TTS, replay controls and settings.dsh角色扮演语音插件 |
| 19 | [aazjzkskkw/dsh-whale-aquarium](https://github.com/aazjzkskkw/dsh-whale-aquarium) | 1 | 2026-12-28 | 2026-12-29 | DeepSeek Harness (DSH) 鲸鱼娘鱼缸插件：输入框下方实时玻璃鱼缸，16 个带 Q 版鲸鱼娘小图的数据气泡（上下文/Token/TPS/费用/子代理等），水位=上下文、鱼=运行中子代理、水草=todo；只读、不联网、不调额外模型。Whale Girl Aquarium — a live DSH session tank. |
| 20 | [aipaigyx/dsh-qiyi](https://github.com/aipaigyx/dsh-qiyi) | 1 | 2026-12-28 | 2026-12-29 | 栖忆（Qiyi）｜给 DSH 的长期陪伴插件：四层记忆 · 八维人格 · 主动关怀。非商业开源，禁止商用，商用/反馈请 B 站私信 @星萌Y小郭酱。 |
| 21 | [AmitUpadhyay878/linkedin-agent-skill-harness](https://github.com/AmitUpadhyay878/linkedin-agent-skill-harness) | 1 | 2026-12-28 | 2026-12-29 | Eleven LinkedIn agent skills for DeepSeek Harness: posts, comments, replies, DMs, profile scoring, weekly plans, carousels, inbox triage, post audits, and humanizing drafts. |
| 22 | [beatzip/dsh-agent-suite](https://github.com/beatzip/dsh-agent-suite) | 1 | 2026-12-28 | 2026-12-29 | Orchestrator and nine specialist agent presets for DeepSeek Harness |
| 23 | [bluelan-star/dsh-task-pad](https://github.com/bluelan-star/dsh-task-pad) | 1 | 2026-12-28 | 2026-12-29 | 在 DSH 右侧栏和 agent 共用一份待办清单，支持按本会话、本工作区或全局保存。 |
| 24 | [Brath1024/dsh-global-file-search](https://github.com/Brath1024/dsh-global-file-search) | 1 | 2026-12-28 | 2026-12-29 | DSH plugin: Ctrl+F filename/folder-name search across local fixed drives, then reveal the hit in Explorer. Read-only, in-memory index, no network. |
| 25 | [camik86/dsh-astra-calm](https://github.com/camik86/dsh-astra-calm) | 1 | 2026-12-23 | 2026-12-29 | 可选静态样式，减少 DSH 持续闪烁、漂移的装饰动画；默认开启，可随时关闭恢复。 |
| 26 | [Cognis-AI-Pte-Ltd/openlux-integrations](https://github.com/Cognis-AI-Pte-Ltd/openlux-integrations) | 1 | 2026-12-10 | 2026-12-29 | Official OpenLux integrations for popular open-source AI agent tools: provider plugins for OpenClaw and DeepSeek Harness, plus ready-to-use configs for Claude Code, Codex and the OpenAI SDK. One endpoint, compatible with both OpenAI and Anthropic APIs. |
| 27 | [Dryilv/dsh-ssh-remote](https://github.com/Dryilv/dsh-ssh-remote) | 1 | 2026-11-26 | 2026-12-29 | use ssh connect remote server |
| 28 | [easun-zhu/dsh-data-center](https://github.com/easun-zhu/dsh-data-center) | 1 | 2026-12-18 | 2026-12-29 | DeepSeek Harness（DSH）的数据库工作台插件：连接管理、SQL 编辑器、有界结果与 DBA AI 面板（MySQL / PostgreSQL） |
| 29 | [EpocheRan/DSHOneMoreStep](https://github.com/EpocheRan/DSHOneMoreStep) | 1 | 2026-12-25 | 2026-12-29 | 让DSH按步骤执行命令的插件，支持条件判断与步骤分支 |
| 30 | [FelixJiashengFu/light-muse-code](https://github.com/FelixJiashengFu/light-muse-code) | 1 | 2026-10-23 | 2026-12-29 | Muse Code for DeepSeek Harness：输入框开关打开右侧边栏 Muse Code 面板，聊天工具共享同一会话，默认 $10 硬性花费上限 |
| 31 | [gmx369x/dsh-tidemind](https://github.com/gmx369x/dsh-tidemind) | 1 | 2026-12-27 | 2026-12-29 | One memory for DeepSeek and Claude, in Markdown files you own. A plugin for DeepSeek Harness. |
| 32 | [goodbyele7-afk/dsh-bot-crew](https://github.com/goodbyele7-afk/dsh-bot-crew) | 1 | 2026-12-28 | 2026-12-29 | Multi-model Bot group chat workbench for DeepSeek Harness — bots discuss, hand off via @mentions, and build together in a shared project folder. |
| 33 | [gsskvn/dsh-qq](https://github.com/gsskvn/dsh-qq) | 1 | 2026-12-27 | 2026-12-29 | Clean-room, zero-dependency, multi-instance QQ Official Bot plugin for DeepSeek Harness (DSH 0.3.x) |
| 34 | [haijiaoshoull/dsh-claude-atelier](https://github.com/haijiaoshoull/dsh-claude-atelier) | 1 | 2026-12-28 | 2026-12-29 | Unofficial Claude Desktop-style light and dark skin for DeepSeek Harness. |
| 35 | [how83/dsh-delete-restrict](https://github.com/how83/dsh-delete-restrict) | 1 | 2026-12-12 | 2026-12-29 | DSH（DeepSeek Harness）权限预设「删除限制」：除删除文件/目录外一切等同完全权限，删除前请求确认。支持 dsh-go 手机 App 与 Web/桌面端。 |
| 36 | [huyu-j/dsh-stream-fade](https://github.com/huyu-j/dsh-stream-fade) | 1 | 2026-12-27 | 2026-12-29 | DSH 桌面版对话排版与输出动画插件，支持消息与回复动画、可调对话宽度和长会话渲染优化。 |
| 37 | [HyacinsKaede/dsh-update-guardian](https://github.com/HyacinsKaede/dsh-update-guardian) | 1 | 2026-12-28 | 2026-12-29 | DeepSeek Harness Update Guardian: protect DSH config, plugins and app before/after updates, with integrity checks and movable snapshots. |
| 38 | [jia-silence/dsh-memory-keeper](https://github.com/jia-silence/dsh-memory-keeper) | 1 | 2026-12-24 | 2026-12-29 | DSH plugin: append-only daytime memory staging and nightly curation receipts alongside dsh-soul-md (requires workspace maintenance scripts). |
| 39 | [Jinli66/dsh-download-monitor](https://github.com/Jinli66/dsh-download-monitor) | 1 | 2026-12-27 | 2026-12-29 | DeepSeek Harness 下载监视器：在右侧栏和输入框实时显示下载大小、速度、进度与 ETA，支持取消，并提供 download_file 工具。 |
| 40 | [LAIANDI/dsh-session-toc](https://github.com/LAIANDI/dsh-session-toc) | 1 | 2026-12-28 | 2026-12-29 | A native right-sidebar session outline for DeepSeek Harness (DSH) — browse, search and jump between conversation turns. |
| 41 | [LCQixing/dsh-chat-picker](https://github.com/LCQixing/dsh-chat-picker) | 1 | 2026-12-07 | 2026-12-29 | Pick chat turns in DeepSeek Harness, then copy, export, forward or share them via LAN/public links. |
| 42 | [lige55958/dsh-objective-router](https://github.com/lige55958/dsh-objective-router) | 1 | 2026-12-06 | 2026-12-29 | DeepSeek Harness 客观智能路由插件，支持 WorkBuddy 双区多账号每日积分上限与自动级联切换 |
| 43 | [lijie-gh/dsh-fatfish-toes](https://github.com/lijie-gh/dsh-fatfish-toes) | 1 | 2026-12-28 | 2026-12-29 | DSH 抽象大肥鱼·小脚趾随机撞击聊天插件 / Whale-girl random pinky-toe stub chat plugin — bilingual (中文/EN), adjustable probability, slurred speech debuff (斯啊~~ / Sss—ahh~~). |
| 44 | [LINNoot/dsh-pet-bridge](https://github.com/LINNoot/dsh-pet-bridge) | 1 | 2026-12-28 | 2026-12-29 | DeepSeek Harness Desktop 桌宠桥接插件：本机 TCP 事件驱动，提供侧边栏开关与自动启动 |
| 45 | [luchiwanzi/dsh-approval-translation](https://github.com/luchiwanzi/dsh-approval-translation) | 1 | 2026-12-27 | 2026-12-29 | 非官方 DeepSeek Harness 插件：在审批卡片上按需翻译审批理由，原文始终保留，支持收起与失败重试；复用官方翻译服务、设置与缓存。支持 DSH 0.3.x / 0.4.x（不支持 0.2.x），需要官方“思考过程机器翻译”组件。 |
| 46 | [ly1311320101/dsh-compaction-tuner](https://github.com/ly1311320101/dsh-compaction-tuner) | 1 | 2026-12-22 | 2026-12-29 | 给 DeepSeek Harness 的上下文自动压缩加设置页：百分比阈值、多预设、按模型固定触发 token、状态反馈 |
| 47 | [MaterDawn/dsh-sync-center](https://github.com/MaterDawn/dsh-sync-center) | 1 | 2026-12-28 | 2026-12-29 | Multi-node Hub-and-Spoke real-time sync plugin for DeepSeek Harness (1 public Hub + N Nodes, UI settings, frame streaming, offline failover, resource &amp; plugin sync) |
| 48 | [Miguel156/dsh-blupy](https://github.com/Miguel156/dsh-blupy) | 1 | 2026-12-28 | 2026-12-29 | Blupy — a little blue whale buddy for DeepSeek Harness. Inspired by busy-clawd, not a copy. |
| 49 | [mystery77777777/dsh-social-collector](https://github.com/mystery77777777/dsh-social-collector) | 1 | 2026-11-11 | 2026-12-29 | DeepSeek Harness (DSH) plugin: 58 social-media collection skills for Xiaohongshu, Douyin, Kuaishou, Bilibili, Weibo, Zhihu, WeChat and more. |
| 50 | [Ray1073/dsh-autocad-mcp](https://github.com/Ray1073/dsh-autocad-mcp) | 1 | 2026-12-28 | 2026-12-29 | AutoCAD MCP plugin for DeepSeek Harness: mounts mcp__autocad__* tools only in the workspaces you choose, so your agent can draw, edit and annotate in a real AutoCAD. Windows + AutoCAD. In testing. |
| 51 | [sysusicily/dsh-agent-delegate](https://github.com/sysusicily/dsh-agent-delegate) | 1 | 2026-12-26 | 2026-12-29 | ⚡ Dispatch tasks from DeepSeek Harness to Claude Code, Codex, Cursor, WorkBuddy, Qwen &amp; custom CLIs with live cards, inline approval &amp; diff drawer. |
| 52 | [sysusicily/dsh-cloudoc](https://github.com/sysusicily/dsh-cloudoc) | 1 | 2026-12-27 | 2026-12-29 | ☁️ Type # in DeepSeek Harness to browse, cite &amp; read Tencent Docs, WPS KDocs, and Feishu Docs on demand — no business license required. |
| 53 | [sysusicily/local-display-identity](https://github.com/sysusicily/local-display-identity) | 1 | 2026-12-01 | 2026-12-29 | 🎭 Mask your real name and avatar in DeepSeek Harness with a local nickname &amp; picture for screen sharing, livestreams, and demos. |
| 54 | [tingyumian662/dsh-next-predict](https://github.com/tingyumian662/dsh-next-predict) | 1 | 2026-12-28 | 2026-12-29 | Codex 式输入框预测 for DeepSeek Harness (dsh)：每轮回复结束后预测你下一句，灰字显示在空输入框，Tab 采纳不发送 |
| 55 | [tkochj/dsh-terminal-beautify](https://github.com/tkochj/dsh-terminal-beautify) | 1 | 2026-12-24 | 2026-12-29 | 终端美化 (Terminal beautification) for DeepSeek Harness: full-bleed Miku video and picture backdrops, a private backdrop library, and Settings controls. |
| 56 | [toyamacoder25/dsh-poteto-native-workflows](https://github.com/toyamacoder25/dsh-poteto-native-workflows) | 1 | 2026-12-28 | 2026-12-29 | Read pstack's 36 workflow skills and 24 engineering principles in a staged, bilingual Chinese/English library inside DeepSeek Harness. |
| 57 | [traxinu/dsh-semantica](https://github.com/traxinu/dsh-semantica) | 1 | 2026-12-28 | 2026-12-29 | Standalone local Semantica knowledge layer for DeepSeek Harness (DSH): local entity/relation/decision graph, document parsing with optional OCR, draft review, hybrid retrieval and GraphRAG answers. |
| 58 | [Unders7/ChatDSH](https://github.com/Unders7/ChatDSH) | 1 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 的非官方聊天插件：与 Agent 并列的 Chat 模式，带本地历史、深度思考、联网搜索和 OpenUI 富回答。 |
| 59 | [UntilNextCrossing/dsh-personal-memory-system](https://github.com/UntilNextCrossing/dsh-personal-memory-system) | 1 | 2026-12-27 | 2026-12-29 | Personal Memory System - a personal long-term memory plugin for DeepSeek Harness |
| 60 | [WLXB-GC7/dsh-SoulEval](https://github.com/WLXB-GC7/dsh-SoulEval) | 1 | 2026-12-27 | 2026-12-29 | SoulEval for DeepSeek Harness — evidence-gated plugin diagnostics, a 110-plugin catalog, loadouts, soul cards, and a 5-file backup fuse. |
| 61 | [x1aomuchong/dsh-wsl-terminal](https://github.com/x1aomuchong/dsh-wsl-terminal) | 1 | 2026-12-27 | 2026-12-29 | WSL terminal, Linux toolchain, and workspace sync plugin for Windows-side DeepSeek Harness (DSH). |
| 62 | [xiong356/dsh-loomy-bridge](https://github.com/xiong356/dsh-loomy-bridge) | 1 | 2026-12-28 | 2026-12-29 | 把 Loomy 账号下的模型接入 DeepSeek Harness（DSH）：Loomy 模型提供商、本地登录控制台、OpenAI 兼容桥接与 loomy_* 工具。A DSH plugin that brings Loomy models into DeepSeek Harness. |
| 63 | [xqe-bkflda/dshgo-pntview](https://github.com/xqe-bkflda/dshgo-pntview) | 1 | 2026-12-28 | 2026-12-29 | 让 AI 直接操控手机上的 PocketNT Windows 11 虚拟机：一句话让它装软件、下文件、看桌面、点界面、跑命令 |
| 64 | [ypyang-code/dsh-waiting-ping](https://github.com/ypyang-code/dsh-waiting-ping) | 1 | 2026-12-28 | 2026-12-29 | Windows toast reminders for DeepSeek Harness |
| 65 | [yut-cyber/dsh-interaction-language](https://github.com/yut-cyber/dsh-interaction-language) | 1 | 2026-12-25 | 2026-12-29 | Keep your DSH agent speaking your language: tool descriptions, error explanations and delivery reports in 10 languages + Auto |
| 66 | [zhangyukum/dsh-opening-brief](https://github.com/zhangyukum/dsh-opening-brief) | 1 | 2026-12-28 | 2026-12-29 | AI?????? for DeepSeek Harness (DSH): auto-inject your opening brief, requirements, rules and discipline into every conversation; no matter how long it grows. ????????????? |
| 67 | [ZhengYu33/dsh-prompt-expansion](https://github.com/ZhengYu33/dsh-prompt-expansion) | 1 | 2026-11-16 | 2026-12-29 | A DSH prompt optimizer for software development and visual design |
| 68 | [Ziqian-Huang0607/dsh-kimi-work-connector](https://github.com/Ziqian-Huang0607/dsh-kimi-work-connector) | 1 | 2026-12-28 | 2026-12-29 | Connect your kimi-work to deepseek harness  |
| 69 | [ZlHou/doc-link-hygiene](https://github.com/ZlHou/doc-link-hygiene) | 1 | 2026-12-28 | 2026-12-29 | 文档一致性与死链体检插件 / Agent Skill（零依赖、默认离线只读，有无 Git 均可运行）。检测跨清单版本号漂移、本地相对路径与标题锚点死链、图片缺失与体积超限（含 DSH 256 KiB icon 限制）、双语 README 不同步及常见 Markdown 格式陷阱，兼容 DSH、OpenClaw、Claude Code、Codex、Antigravity (agy) 与 OpenCode。 |
| 70 | [zyfgg-666/dsh-whale-live](https://github.com/zyfgg-666/dsh-whale-live) | 1 | 2026-12-28 | 2026-12-29 | 鲸鱼弹幕直播间 — danmaku live-stream overlay for DeepSeek Harness: agent activity becomes floating comments, hosted by an original blue whale. |
| 71 | [0x0air/dsh-message-search](https://github.com/0x0air/dsh-message-search) | 0 | 2026-12-28 | 2026-12-29 | A DeepSeek Harness plugin for searching session names and message text. |
| 72 | [13rokenVVonder/dsh-cue-memory](https://github.com/13rokenVVonder/dsh-cue-memory) | 0 | 2026-12-28 | 2026-12-29 | Cue-based memory OS for DeepSeek Harness: episodic memory, multi-cue retrieval, consolidation, provenance, SuperAgent leader/worker/meeting/archive views, and role-specific OKRs for leader, worker and side. |
| 73 | [1ibo/dsh-deveco-free-model](https://github.com/1ibo/dsh-deveco-free-model) | 0 | 2026-12-28 | 2026-12-29 | DevEco Code free model provider for DeepSeek Harness (DSH), using the locally signed-in DevEco Code CLI. Optional loopback OpenAI/Anthropic-compatible gateway. Unofficial. |
| 74 | [2016012036liuyun/dsh-context-safety-kit](https://github.com/2016012036liuyun/dsh-context-safety-kit) | 0 | 2026-12-28 | 2026-12-29 | 三个 DeepSeek Harness 插件：快照历史与回滚、上下文增量归档、自定义 DSH 图标。已支持 DSH 0.3.0-rc.5 与 0.4.0-rc.1。 |
| 75 | [231g-sudo/DshTaskProgressOverlay](https://github.com/231g-sudo/DshTaskProgressOverlay) | 0 | 2026-12-25 | 2026-12-29 | DeepSeek Harness 全局任务进度悬浮条的本地 Windows 插件与 WPF 源码（自用，不含日志、截图和编译产物） |
| 76 | [2332239652/dsh-inline-audio](https://github.com/2332239652/dsh-inline-audio) | 0 | 2026-08-19 | 2026-12-29 | DSH plugin: inline &lt;audio&gt; players for local audio paths in DeepSeek Harness chat |
| 77 | [2396199477-hub/Agent](https://github.com/2396199477-hub/Agent) | 0 | 2026-12-28 | 2026-12-29 | IronPurge for Fish Pocket — 纯 JavaScript 运行时增强插件：提示词注入、能力协议、技能库、拒答重试与敏感词掩码。支持 Fish Pocket 内置插件管理器直接安装。 |
| 78 | [2638920704/dsh-maoxuan-workbench](https://github.com/2638920704/dsh-maoxuan-workbench) | 0 | 2026-12-28 | 2026-12-29 | 《毛选》方法卡 × DSH 任务指挥台：离线方法工作台、受管子智能体工单、验收硬门禁与只读看板。 |
| 79 | [2980325744/dsh-BlueArchive-Shittim-Chest](https://github.com/2980325744/dsh-BlueArchive-Shittim-Chest) | 0 | 2026-12-28 | 2026-12-29 | 碧蓝档案·什亭之匣（Blue Archive / Shittim Chest），适用于 DeepSeek Harness（DSH）的主题插件，包含阿罗娜 Arona、普拉纳 Plana、昼夜教室动态壁纸与启动画面。 |
| 80 | [393567162/dsh-spine](https://github.com/393567162/dsh-spine) | 0 | 2026-12-28 | 2026-12-29 | Spine (dsh-spine): handoff ledger, bounded context assembly bus, privacy gates and audit for DSH root sessions. |
| 81 | [9yp86myyg5-rgb/dsh-archive-delete](https://github.com/9yp86myyg5-rgb/dsh-archive-delete) | 0 | 2026-12-28 | 2026-12-29 | Permanently delete a session from the DSH sidebar, including its log, projection cache and workspace record. |
| 82 | [a-molecule-of-ATP/dsh-local-models](https://github.com/a-molecule-of-ATP/dsh-local-models) | 0 | 2026-12-28 | 2026-12-29 | DSH（DeepSeek Harness）本地 GGUF 模型插件：llama.cpp 引擎管理、模型库、对话适配器与按模型精简层 |
| 83 | [ai-acexy/dsh-workspace-config-plugin](https://github.com/ai-acexy/dsh-workspace-config-plugin) | 0 | 2026-12-28 | 2026-12-29 | A DSH Web plugin that lets each workspace override the default model and MCP servers without changing global settings. |
| 84 | [aiy365/dsh-antigravity-quota-board](https://github.com/aiy365/dsh-antigravity-quota-board) | 0 | 2026-12-28 | 2026-12-29 | Antigravity quota board plugin for DeepSeek Harness: per-account Gemini and Claude 5-hour / weekly quota with reset countdowns (MIT) |
| 85 | [alexacllfz-loong/dsh-thought-checkpoint](https://github.com/alexacllfz-loong/dsh-thought-checkpoint) | 0 | 2026-12-28 | 2026-12-29 | Pause at a real fork before judging: show competing directions, evidence and costs, then let the user choose. |
| 86 | [Anchorck/dsh-default-wide-chat](https://github.com/Anchorck/dsh-default-wide-chat) | 0 | 2026-12-28 | 2026-12-29 | Opens DSH conversations at the widest allowed chat width by default |
| 87 | [Arcanjo-Gabriel/dsh-plugin-open-router-providers](https://github.com/Arcanjo-Gabriel/dsh-plugin-open-router-providers) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness plugin: choose which OpenRouter upstream provider (or specific endpoint) serves each model, with only/order rules, fallbacks, and a live view of the provider OpenRouter actually used. |
| 88 | [atriyoung/dsh-ctf-sprint](https://github.com/atriyoung/dsh-ctf-sprint) | 0 | 2026-12-28 | 2026-12-29 | CTF Sprint 5.1 plugin for DeepSeek Harness: model-driven CTF analysis, offline Python/JavaScript sandboxes, local decoders, and native Web tool cards. |
| 89 | [avbetekhtin/balans-deepseek](https://github.com/avbetekhtin/balans-deepseek) | 0 | 2026-12-27 | 2026-12-29 | Баланс Deepseek — компактный виджет баланса и дешёвых/дорогих часов для DeepSeek Harness |
| 90 | [BlackIvory-lab/dsh-text-zoom](https://github.com/BlackIvory-lab/dsh-text-zoom) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 文本界面缩放插件：支持对话文本/全局字号/整页三模式、按需弹出悬浮框、顶栏按钮、设置页集成与快捷键调节 |
| 91 | [bmd080/dsh-new-robot](https://github.com/bmd080/dsh-new-robot) | 0 | 2026-12-28 | 2026-12-29 | Voice-first assistant for DeepSeek Harness — wake words, natural barge-in with WebRTC AEC3, a hidden voice agent, and spoken completion notices. |
| 92 | [bmd080/dsh-voice-loop](https://github.com/bmd080/dsh-voice-loop) | 0 | 2026-12-28 | 2026-12-29 | Voice assistant plugin for DeepSeek Harness: wake word, hidden voice agent, AEC3 barge-in, voice history and completion hooks |
| 93 | [camik86/dsh-astra-skill-manager](https://github.com/camik86/dsh-astra-skill-manager) | 0 | 2026-12-28 | 2026-12-29 | DSH 可视化 Skill 管理：按层级与路径浏览、启停、编辑全局 Skill。 |
| 94 | [cangcang340/dsh-mirror-autoupdate](https://github.com/cangcang340/dsh-mirror-autoupdate) | 0 | 2026-12-28 | 2026-12-29 | Track MirrorChyan app updates in DSH: reminders, verified downloads, config-preserving installs; falls back to GitHub Releases. |
| 95 | [ccncana/dsh-claude-preset-lite](https://github.com/ccncana/dsh-claude-preset-lite) | 0 | 2026-12-28 | 2026-12-29 | Claude-style coding agent preset with auto memory for DeepSeek Harness: native tools, plan mode and compaction, a concise persona, and a host-level memory layer. |
| 96 | [charlotte-lxy/dreamcatcher-dsh](https://github.com/charlotte-lxy/dreamcatcher-dsh) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness (DSH) plugin port of the Dreamcatcher desktop app: Bilibili favorites sync, offline media library and cloud uploads. |
| 97 | [chasezhang1999/dsh-web-search-magpie](https://github.com/chasezhang1999/dsh-web-search-magpie) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 的 Magpie 联网搜索提供方：把原生 web_search 接到本机 Magpie 网关 |
| 98 | [chenxuexiao/dsh-logic0](https://github.com/chenxuexiao/dsh-logic0) | 0 | 2026-12-28 | 2026-12-29 | Reasoning Logic 0 - six-value balanced ternary fact labelling for DeepSeek Harness (Cordis): label every claim, ladder for unknowns, web-search divergence, evaluation loop |
| 99 | [chenyumo33/dsh-obsidian-todo](https://github.com/chenyumo33/dsh-obsidian-todo) | 0 | 2026-12-28 | 2026-12-29 | Obsidian Markdown 作为唯一事实源的个人待办：核心库、CLI，以及 DeepSeek Harness 右侧栏待办面板。 |
| 100 | [cly-dsh/dsh-api-quota](https://github.com/cly-dsh/dsh-api-quota) | 0 | 2026-12-28 | 2026-12-29 | A lightweight DSH plugin that shows DeepSeek API credit in the composer dock and tracks locally observed balance changes. |
| 101 | [CM-idea/DeepSeek-DHP](https://github.com/CM-idea/DeepSeek-DHP) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness（DSH）本地插件集合：Markdown 编辑与文件树拖拽、轮次改动统计、远程仓库防抢跑确认、当贝投影仪 APK 快传。 |
| 102 | [CNSeniorious000/agent-atexit](https://github.com/CNSeniorious000/agent-atexit) | 0 | 2026-09-03 | 2026-12-29 | Session-scoped deferred cleanup commands for Claude Code, Codex, Kimi Code, OpenCode, and dsh |
| 103 | [cocolight/dsh-connect-doubaowork](https://github.com/cocolight/dsh-connect-doubaowork) | 0 | 2026-12-27 | 2026-12-29 | 把本机豆包工作模型接入 DeepSeek Harness：同源身份绑定、直连快轨 + CDP 中继兜底、真增量续接与风控熔断 |
| 104 | [coding-lin/sticky-notes](https://github.com/coding-lin/sticky-notes) | 0 | 2026-12-28 | 2026-12-29 | deepseek harness左侧栏里的便签墙：随手记录灵感、挑选颜色，便签保存在本机。 |
| 105 | [cubeyu/dsh-app-center](https://github.com/cubeyu/dsh-app-center) | 0 | 2026-12-28 | 2026-12-29 | App Center (community edition) for DeepSeek Harness: mini apps that live beside your conversation — cards, board, floating windows, right pane, market. |
| 106 | [cyhano/ds-bot-token-usage](https://github.com/cyhano/ds-bot-token-usage) | 0 | 2026-12-22 | 2026-12-29 | Token usage dashboard for DeepSeek Harness: hourly ledger from Session logs, live metering, stacked trends, model rankings and drilldowns. Extracted from DS-Bot. |
| 107 | [d1sable-pc/dsh_balance_CNY_RUB](https://github.com/d1sable-pc/dsh_balance_CNY_RUB) | 0 | 2026-12-28 | 2026-12-29 | Плагин DeepSeek Harness: виджет баланса аккаунта в рублях (курс Банка России) и оценки затрат текущей сессии в шапке чата. |
| 108 | [dd-luka/dsh-pwsh-file](https://github.com/dd-luka/dsh-pwsh-file) | 0 | 2026-12-28 | 2026-12-29 | DSH plugin: a pwsh_file tool that writes the script body to a real .ps1 and runs it as a file — no command-line quoting layer, no ~32KB limit, param()/using stay on line 1. |
| 109 | [deadbushxw/dsh-chat-enhance](https://github.com/deadbushxw/dsh-chat-enhance) | 0 | 2026-12-28 | 2026-12-29 | DSH 0.4+ 聊天增强插件：支持修改消息、多模态重发、无痕版本树切换、报错/中断续写、增加假回复、仅发送模式、用户区分支及主输入框双击回车防误触 \| DSH (DeepSeek Harness) 0.4+ chat plugin: non-destructive message editing, multimodal resend, hidden version tree, seamless continue, fake AI reply, send-only mode, user branching &amp; double-Enter guard |
| 110 | [deer-ai/dsh-subagent-doubao](https://github.com/deer-ai/dsh-subagent-doubao) | 0 | 2026-12-15 | 2026-12-29 | Doubao one-shot subagent provider for DeepSeek Harness: delegates a self-contained task to the locally signed-in Doubao CLI over its official ACP interface. |
| 111 | [deer-ai/dsh-subagent-mcode](https://github.com/deer-ai/dsh-subagent-mcode) | 0 | 2026-12-15 | 2026-12-29 | One-shot MiniMax Code (mcode) subagent provider for DeepSeek Harness over its official ACP interface |
| 112 | [DerekEXS/dsh-memory-pro](https://github.com/DerekEXS/dsh-memory-pro) | 0 | 2026-12-27 | 2026-12-29 | Local-first long-term memory for DeepSeek Harness and coding agents: SQLite, FTS5, embeddings, hybrid retrieval, automatic context injection. |
| 113 | [Descartes007/dsh-modelhub-provider](https://github.com/Descartes007/dsh-modelhub-provider) | 0 | 2026-12-28 | 2026-12-29 | ModelHub provider plugin for DeepSeek Harness (DSH): models, pricing, discounts, usage and optional image generation. |
| 114 | [DIY-WASABI-LAB/dsh-phone-cast](https://github.com/DIY-WASABI-LAB/dsh-phone-cast) | 0 | 2026-12-28 | 2026-12-29 | DIY-GO Harness 插件（dsh-phone-cast）：Harness 与 DIY-GO / Windows 同步端的信息与 HostTunnel 桥 |
| 115 | [DIY-WASABI-LAB/dsh-session-hub](https://github.com/DIY-WASABI-LAB/dsh-session-hub) | 0 | 2026-12-28 | 2026-12-29 | DSH 会话同步插件（dsh-session-hub）：跨工作区加入会话并单对单互通 |
| 116 | [dnmsrc/dsh-local-resource-console](https://github.com/dnmsrc/dsh-local-resource-console) | 0 | 2026-12-28 | 2026-12-29 | dsh 插件：本地资源自动调度控制台（Strata/ComfyUI/LoRA 互斥调度、动态工作流+最小量测试闸门、后台委托执行、只读状态面板） |
| 117 | [dongyechengyzu-netizen/dsh-aliyun-voucher-sidebar](https://github.com/dongyechengyzu-netizen/dsh-aliyun-voucher-sidebar) | 0 | 2026-12-28 | 2026-12-29 | Alibaba Cloud voucher balance, usage and expiry in the DSH sidebar. Read-only BSS OpenAPI; AccessKey stays in the Host process. |
| 118 | [DrizzleGig/agent-model-advisor](https://github.com/DrizzleGig/agent-model-advisor) | 0 | 2026-12-27 | 2026-12-29 | Compare models, reasoning effort and estimated usage for Codex and Claude Code locally. Replay evaluations offline. 本地选模助手，给出建议，由你决定是否发送任务。 |
| 119 | [drscrewdriver/dsh-lan-entry](https://github.com/drscrewdriver/dsh-lan-entry) | 0 | 2026-12-28 | 2026-12-29 | DSH desktop plugin: show the host's dsh web entry in Settings, with an optional fixed-port reverse proxy and a persisted lock that auto-starts it with the desktop app. |
| 120 | [drsxdhy1/dsh-av-watch](https://github.com/drsxdhy1/dsh-av-watch) | 0 | 2026-12-28 | 2026-12-29 | Audiovisual tape recorder for DeepSeek Harness: record primary screen and system output on one clock, then scan an outline and replay small timecoded windows (Windows, Python 3.13 x64). |
| 121 | [drsxdhy1/dsh-talk-mailbox](https://github.com/drsxdhy1/dsh-talk-mailbox) | 0 | 2026-12-28 | 2026-12-29 | Local cross-session mailbox for DeepSeek Harness: direct messages between sessions, channel boards with subscribe and replay, seven-day dormancy and a per-session wake budget. Messages stay in a plaintext JSON file on your machine. |
| 122 | [dzGe-123/dsh-diy-theme](https://github.com/dzGe-123/dsh-diy-theme) | 0 | 2026-12-28 | 2026-12-29 | A do-it-yourself theme studio for DeepSeek Harness: light/dark palettes, an aurora ribbon, and custom sidebar and new-conversation branding. |
| 123 | [echoofyore/dsh-delete-session](https://github.com/echoofyore/dsh-delete-session) | 0 | 2026-12-28 | 2026-12-29 | Permanently delete DeepSeek Harness (&gt;=0.4.0-rc.1) conversations and clear archived conversations from the sidebar context menu. |
| 124 | [Echosong/dsh-eth-ticker](https://github.com/Echosong/dsh-eth-ticker) | 0 | 2026-12-28 | 2026-12-29 | Floating BTC / ETH, A-share index and ICBC gold ticker card for DeepSeek Harness with per-position P&amp;L. |
| 125 | [elunytroien/dsh-style-engine](https://github.com/elunytroien/dsh-style-engine) | 0 | 2026-12-28 | 2026-12-29 | 风格引擎：用户自定义 HTML 排版风格（CSS / HTML 模板 / 参考 HTML / 自然语言），生成时注入并校验风格套件。DeepSeek Harness 插件。 |
| 126 | [ENDsagiri/dsh-agent-bridge](https://github.com/ENDsagiri/dsh-agent-bridge) | 0 | 2026-12-28 | 2026-12-29 | 开放dsh端口，用于codex、claude code等其他harness不使用computer use直接调用及查阅dsh会话。 |
| 127 | [factyy163/dsh-personal-kb](https://github.com/factyy163/dsh-personal-kb) | 0 | 2026-12-28 | 2026-12-29 | Self-built personal knowledge base for DeepSeek Harness: per-project SQLite FTS5 vaults, archive-triggered distillation, on-demand recall, daily review and a Client settings page. |
| 128 | [Fahaoxi/dsh-win-autostart](https://github.com/Fahaoxi/dsh-win-autostart) | 0 | 2026-12-28 | 2026-12-29 | DSH 0.4 plugin: a native Windows Settings toggle that starts DeepSeek Harness Desktop automatically when you sign in. |
| 129 | [fdu-dkw/yield-hint](https://github.com/fdu-dkw/yield-hint) | 0 | 2026-12-28 | 2026-12-29 | Yield hint (劝摆): four-tier DeepSeek Harness plugin for tier-aware runtime context, model-read tier rules, and timeout reminders. |
| 130 | [ffffffffffffffffffffu/dsh-sweet-fish](https://github.com/ffffffffffffffffffffu/dsh-sweet-fish) | 0 | 2026-12-28 | 2026-12-29 | Sweet Fish is a chibi blue whale girl desktop mascot plugin for DeepSeek Harness, with a left-sidebar growth panel, a private per-user brain.md and local emotions and memories. |
| 131 | [firefly1376/dsh-harness-update](https://github.com/firefly1376/dsh-harness-update) | 0 | 2026-10-19 | 2026-12-29 | DSH（DeepSeek Harness）本体自更新插件：设置页检查更新 / 一键更新 / 回滚，逐步耗时与失败输出 tail，Windows .cmd 友好。 |
| 132 | [fishtofish/dsh-token-ledger](https://github.com/fishtofish/dsh-token-ledger) | 0 | 2026-12-28 | 2026-12-29 | Token ledger for DeepSeek Harness: tracks token usage and estimated CNY spend across workspaces and chats, with persistent history and session-panel summaries. All data stays local. |
| 133 | [fly206/dsh-wenxin-panel](https://github.com/fly206/dsh-wenxin-panel) | 0 | 2026-12-27 | 2026-12-29 | DSH sidebar entry that opens Baidu Wenxin Assistant in a main panel iframe, with reload and open-in-new-tab controls. |
| 134 | [Frogjiangs/harness-bridge](https://github.com/Frogjiangs/harness-bridge) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek Harness (DSH) plugin. Send tasks to DSH from Cursor, Codex, Claude Code and other coding tools on the same computer. 让其他编程工具给 DSH 派任务 |
| 135 | [g4yzx/dsh-credential-vault](https://github.com/g4yzx/dsh-credential-vault) | 0 | 2026-12-28 | 2026-12-29 | Local encrypted credential manager with a click-first panel for DeepSeek Harness. |
| 136 | [gifts1912/banned-words-ad-compliance-postguard](https://github.com/gifts1912/banned-words-ad-compliance-postguard) | 0 | 2026-12-28 | 2026-12-29 | Banned words &amp; ad compliance checker for DeepSeek Harness, Cursor &amp; Claude Code. DeepSeek Harness 违禁词检测、广告法极限词与站外导流检查插件：flag risky lines with rule basis, rewrite only flagged sentences, re-check locally. |
| 137 | [gifts1912/multi-platform-content-repurpose-crosspost](https://github.com/gifts1912/multi-platform-content-repurpose-crosspost) | 0 | 2026-12-28 | 2026-12-29 | Content repurpose &amp; cross-post helper for DeepSeek Harness, Cursor &amp; Claude Code. DeepSeek Harness 一稿多发、公众号转小红书与多平台改写插件：check facts, title limits and hashtags for each platform locally with no auto-posting. |
| 138 | [gifts1912/sponsored-script-brief-checker-briefcheck](https://github.com/gifts1912/sponsored-script-brief-checker-briefcheck) | 0 | 2026-12-28 | 2026-12-29 | Sponsored script &amp; brief checker for DeepSeek Harness, Cursor &amp; Claude Code. DeepSeek Harness 商单脚本检查、Brief核对与返稿修改追踪插件：verify brand brief requirements with quotes, catch ad-law conflicts and revision regressions locally. |
| 139 | [gifts1912/writing-style-content-analytics-penprint](https://github.com/gifts1912/writing-style-content-analytics-penprint) | 0 | 2026-12-28 | 2026-12-29 | Writing style &amp; content analytics for DeepSeek Harness, Cursor &amp; Claude Code. DeepSeek Harness 写作风格学习、账号复盘与爆款选题插件：build a local style card from your own posts, analyze CSV/Excel exports, check drafts against your voice. |
| 140 | [gintamamadao/dsh-session-spyglass](https://github.com/gintamamadao/dsh-session-spyglass) | 0 | 2026-12-28 | 2026-12-29 | Session Spyglass: a persistent session-status bubble for the DSH Web GUI with recent-session panel. |
| 141 | [gintamamadao/dsh-voice-sayprompt](https://github.com/gintamamadao/dsh-voice-sayprompt) | 0 | 2026-12-28 | 2026-12-29 | SayPrompt: optimizes official DSH voice transcripts into clearer prompts and returns them to an editable draft. |
| 142 | [githuBlijingai/dsh-SSH-CLI](https://github.com/githuBlijingai/dsh-SSH-CLI) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 插件：通过 SSH 连接并编排多个远端第三方 CLI，支持 tmux 断线保活、重新接回和独立持久会话。 |
| 143 | [gongchunhui2018/dsh-tripo3d-creator](https://github.com/gongchunhui2018/dsh-tripo3d-creator) | 0 | 2026-12-28 | 2026-12-29 | Unofficial Tripo3D plugin for DeepSeek Harness (DSH): a trustworthy Tripo CLI workbench with native approvals, in-chat cards, edit operations, and a before/after 3D viewer. |
| 144 | [gosomea/dsh-live](https://github.com/gosomea/dsh-live) | 0 | 2026-12-28 | 2026-12-29 | Codex-live-style continuous voice mode for DeepSeek Harness: Qwen3-ASR local GPU transcription, current Session as the brain, streamed DeepSeek TTS replies and barge-in. |
| 145 | [gugewang76-ops/dsh-fijipilot](https://github.com/gugewang76-ops/dsh-fijipilot) | 0 | 2026-12-27 | 2026-12-29 | 像析 FijiPilot for DeepSeek Harness · 连接本机 Fiji/ImageJ，人工复核 WB 灰度、IF 强度与细胞计数。仅供科研辅助，组织模型限非商业研究。 |
| 146 | [gzy13531-source/dsh-phone-sync](https://github.com/gzy13531-source/dsh-phone-sync) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness desktop plugin + mobile H5 companion: view shared sessions, images, approvals and questions on your phone; replies execute on the desktop Harness. |
| 147 | [Hejinboy/dsh-user-message-bridge](https://github.com/Hejinboy/dsh-user-message-bridge) | 0 | 2026-12-28 | 2026-12-29 | Password-gated bridge: turn marked tool results in DeepSeek Harness into user-source messages. UI shared-secret v0.3.0; tested on DSH 0.3.0-rc.5. |
| 148 | [herestars/dsh-code-mode](https://github.com/herestars/dsh-code-mode) | 0 | 2026-12-28 | 2026-12-29 | Code Mode for DeepSeek Harness |
| 149 | [hiwujie/dsh-keep-awake](https://github.com/hiwujie/dsh-keep-awake) | 0 | 2026-12-28 | 2026-12-29 | DSH Keep Awake — keep Windows 11 awake while DeepSeek Harness agents are running |
| 150 | [hlupwancheng/dsh-hlup-systems](https://github.com/hlupwancheng/dsh-hlup-systems) | 0 | 2026-12-28 | 2026-12-29 | Hailiang Youpin Cloud Warehouse system launcher for DeepSeek Harness |
| 151 | [hlupwancheng/dsh-report-hub](https://github.com/hlupwancheng/dsh-report-hub) | 0 | 2026-12-28 | 2026-12-29 | DSH plugin: sidebar daily/weekly report workbench, scheduled AI drafts, employee consent or pre-authorized auto-send, and DingTalk, WeCom, or Feishu group-bot delivery. |
| 152 | [hobbescalvin414-tech/rehearsal](https://github.com/hobbescalvin414-tech/rehearsal) | 0 | 2026-12-28 | 2026-12-29 | 单次试讲插件 · Rehearse explanations with up to two simulated follow-ups in DeepSeek Harness and Pi. |
| 153 | [hongbinyang2016/dsh-reader-obsidian-vaults](https://github.com/hongbinyang2016/dsh-reader-obsidian-vaults) | 0 | 2026-12-28 | 2026-12-29 | Obsidian vault switching and folder browsing inside the DSH document reader, bundled as one installable DeepSeek Harness plugin. |
| 154 | [Hoper-Q/dsh-plugin-sync](https://github.com/Hoper-Q/dsh-plugin-sync) | 0 | 2026-12-28 | 2026-12-29 | DSH plugin that syncs installed plugins and their enabled state across computers via an HTTP server or local JSON files. |
| 155 | [hunbangmoyu/dsh-carbon-in-the-loop](https://github.com/hunbangmoyu/dsh-carbon-in-the-loop) | 0 | 2026-12-28 | 2026-12-29 | Carbon-in-the-Loop: a placebo-certified carbon-consciousness verification ritual for DSH approvals. |
| 156 | [hunwenpinghao/dsh-theme-cyberpunk](https://github.com/hunwenpinghao/dsh-theme-cyberpunk) | 0 | 2026-12-28 | 2026-12-29 | DSH // NEON GRID — a cyberpunk skin for the DeepSeek Harness Web GUI |
| 157 | [Huxavier666/dsh-homework-assistant](https://github.com/Huxavier666/dsh-homework-assistant) | 0 | 2026-12-25 | 2026-12-29 | DeepSeek Harness 作业助手插件：学习通/智慧职教入口、教材术语核对、实践大作业/PPT/Word规范、交付检查，拦乱装和假截图，省词元。 |
| 158 | [iaendi/dsh-browser-bridge](https://github.com/iaendi/dsh-browser-bridge) | 0 | 2026-12-27 | 2026-12-29 | A Chrome side panel and 16 browser_* tools for reading, operating, screenshotting and debugging pages over a loopback bridge, plus six bundled browser skills. |
| 159 | [iaendi/dsh-session-delete](https://github.com/iaendi/dsh-session-delete) | 0 | 2026-12-27 | 2026-12-29 | Adds permanent session and workspace-subtree deletion actions to the DeepSeek Harness web sidebar. |
| 160 | [iaendi/dsh-step-budget](https://github.com/iaendi/dsh-step-budget) | 0 | 2026-12-27 | 2026-12-29 | Per-turn model-step budget for DeepSeek Harness: warnings, tool blocking at the limit, and a configurable grace period. |
| 161 | [iaendi/dsh-tool-search](https://github.com/iaendi/dsh-tool-search) | 0 | 2026-12-27 | 2026-12-29 | Deferred tool disclosure for DeepSeek Harness: threshold-gated BM25 tool_search with a static catalog and next-step reveal. |
| 162 | [imlyzh/dsh-self-session-query](https://github.com/imlyzh/dsh-self-session-query) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek Harness plugin for strictly single-session history search, event read, compaction trace, and a direct model-menu switch |
| 163 | [internetdata/dsh-plugin](https://github.com/internetdata/dsh-plugin) | 0 | 2026-12-28 | 2026-12-29 | Official InternetData plugin for DeepSeek Harness. |
| 164 | [isencher/dsh-official-plugin-index](https://github.com/isencher/dsh-official-plugin-index) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness official standalone plugin market index (format 1) |
| 165 | [it227/dsh-cursor-agent](https://github.com/it227/dsh-cursor-agent) | 0 | 2026-12-28 | 2026-12-29 | Use a Cursor API key in DeepSeek Harness. |
| 166 | [itamzxm/aios-dsh-context](https://github.com/itamzxm/aios-dsh-context) | 0 | 2026-12-28 | 2026-12-29 | AIOS 上下文压缩插件，适用于 DeepSeek Harness Desktop。自动整理旧工具输出、按需读回原文，空间不足时生成摘要。 |
| 167 | [jack0752168/wenshucha-legal-skills](https://github.com/jack0752168/wenshucha-legal-skills) | 0 | 2026-12-24 | 2026-12-29 | 文书查 · 深圳星谱网络科技有限公司｜为律所、企业法务及法律科技团队提供中国裁判文书检索、引文核验、案件台账整理与数据接入。Chinese legal research and citation checks with Agent Skills. |
| 168 | [Jerryyyyy1/dsh-travel-planner](https://github.com/Jerryyyyy1/dsh-travel-planner) | 0 | 2026-12-27 | 2026-12-29 | DSH travel-planning bundle: 12306, Open-Meteo and Amap MCP connections, the travel-plan and meituan-travel skills, and an adaptive offline HTML itinerary report engine. |
| 169 | [Jessicaisleep/dsh-agent-style](https://github.com/Jessicaisleep/dsh-agent-style) | 0 | 2026-12-25 | 2026-12-29 | DeepSeek Harness 多智能体外观皮肤插件（dsh Agent Style）：一套插件在 14 套品牌 UI 皮肤之间切换，基于 dsh-claude-style 二次开发。 |
| 170 | [Jessicaisleep/dsh-blender-mcp](https://github.com/Jessicaisleep/dsh-blender-mcp) | 0 | 2026-12-28 | 2026-12-29 | Bridge DSH to a running Blender through the official Blender Lab MCP add-on and server. |
| 171 | [jia-silence/dsh-bots-chart](https://github.com/jia-silence/dsh-bots-chart) | 0 | 2026-12-24 | 2026-12-29 | DSH plugin: QQ bot bridge for multi-bot chats, pet relay, proactive group messages with structured targets and real @ mentions, receipts, and mention safety. |
| 172 | [jimmyflatting/dsh-montrose-mcp](https://github.com/jimmyflatting/dsh-montrose-mcp) | 0 | 2026-12-28 | 2026-12-29 | Unofficial DeepSeek Harness plugin for the official Montrose MCP server |
| 173 | [jimmypury/dsh-input-modalities-autodetect](https://github.com/jimmypury/dsh-input-modalities-autodetect) | 0 | 2026-12-28 | 2026-12-29 | Detect text and image inputs for DeepSeek Harness models from provider metadata. 自动补全 DSH 第三方模型的文本和图片输入能力。 |
| 174 | [Johann-Zhao/dsh-interlinear](https://github.com/Johann-Zhao/dsh-interlinear) | 0 | 2026-12-28 | 2026-12-29 | Local-first paper reading workbench for DeepSeek Harness: PDF library, layout-preserving Chinese bilingual reading, evidence-aware AI Q&amp;A, and Obsidian notes. |
| 175 | [joythatway/dsh-session-delete](https://github.com/joythatway/dsh-session-delete) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 会话删除插件：右键永久删除会话，自动释放当前进程里已打开会话的句柄 · Right-click session delete for DSH |
| 176 | [jsjm1986/dsh-plugin-family-quest](https://github.com/jsjm1986/dsh-plugin-family-quest) | 0 | 2026-12-28 | 2026-12-29 | Open-ended parent-child 3D + WebGL Live2D interactive story plugin for DeepSeek Harness (DSH) — ages 4–15, zero dependencies. |
| 177 | [jtm808206/dsh-animal-notes](https://github.com/jtm808206/dsh-animal-notes) | 0 | 2026-12-28 | 2026-12-29 | Animal notes: a small Windows completion-sound plugin for DeepSeek Harness. |
| 178 | [kamasylvia/dsh-yolo-access](https://github.com/kamasylvia/dsh-yolo-access) | 0 | 2026-12-28 | 2026-12-29 | Yolo Mode for DeepSeek Harness: a full-access permission preset with its own composer icon, policy auto-approval of every approval/request, and a JSONL audit log. |
| 179 | [Kiloland/dsh-plugin-conversation-delete](https://github.com/Kiloland/dsh-plugin-conversation-delete) | 0 | 2026-12-28 | 2026-12-29 | macOS DSH Desktop client plugin: delete a conversation from its sidebar context menu with confirmation, on the native deleteSession API. |
| 180 | [Kiloland/dsh-plugin-conversation-search](https://github.com/Kiloland/dsh-plugin-conversation-search) | 0 | 2026-12-28 | 2026-12-29 | macOS DSH Desktop client plugin: full-text search across every conversation, including code blocks, commands and tool output. |
| 181 | [kim891888/dsh-plugin-industrial-assets](https://github.com/kim891888/dsh-plugin-industrial-assets) | 0 | 2026-12-28 | 2026-12-29 | New Elite Equipment Asset Management - an industrial equipment asset workbench for DeepSeek Harness with inbound receiving, asset ledger, spare parts, repair work orders, and predictive maintenance. |
| 182 | [kim891888/dsh-plugin-industrial-suite](https://github.com/kim891888/dsh-plugin-industrial-suite) | 0 | 2026-12-28 | 2026-12-29 | NewTalentX Industrial Enterprise Suite — a local-first full-process management workbench for DeepSeek Harness (sales, production, purchasing, inventory, quality, equipment, cost). |
| 183 | [Kinsman4249/dsh-ide-git](https://github.com/Kinsman4249/dsh-ide-git) | 0 | 2026-12-26 | 2026-12-29 | Kinsman4249 pinned npm copy of KannaKuron/dsh-ide-git 0.45.3 for DeepSeek Harness: IDE-style Git panel with branch tree, commit graph, diffs, and local deleted-repo and scrollbar patches. Pinned for cybersecurity with automated upstream checks. |
| 184 | [Kinsman4249/dsh-reasoning-dial](https://github.com/Kinsman4249/dsh-reasoning-dial) | 0 | 2026-12-26 | 2026-12-29 | Kinsman4249 pinned npm copy of Alice-Marx/dsh-reasoning-dial 0.4.1 for DeepSeek Harness: reasoning-level dial for custom API models. Upstream behavior unchanged; pinned for cybersecurity with automated upstream checks. |
| 185 | [Kinsman4249/dsh-search-tools](https://github.com/Kinsman4249/dsh-search-tools) | 0 | 2026-12-26 | 2026-12-29 | Kinsman4249 pinned npm copy of ThzxxArt/dsh-search-tools 0.1.11 for DeepSeek Harness: web search/fetch with Local Direct, SearXNG, and web_research; DSH 0.4 compatibility patch. Pinned for cybersecurity with automated upstream checks. |
| 186 | [Kinsman4249/dsh-session-delete](https://github.com/Kinsman4249/dsh-session-delete) | 0 | 2026-12-26 | 2026-12-29 | Kinsman4249 pinned npm copy of xrn1997/dsh-session-delete 0.24.3 for DeepSeek Harness: recoverable trash, restore, archive, and permanent delete. No local code changes; pinned for cybersecurity with automated upstream checks. |
| 187 | [kirito787-neet/dsh-message-nav](https://github.com/kirito787-neet/dsh-message-nav) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 插件：当前会话左侧上下文预览（用户提问索引 / 消息导航），悬浮展开、点击跳转、按需加载更早历史 |
| 188 | [Klesx-arc/dsh-workspace-children](https://github.com/Klesx-arc/dsh-workspace-children) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness plugin: register direct subfolders as child workspaces, reusing the official Workspace Tree. |
| 189 | [Klesx-arc/dsh-workspace-rebind](https://github.com/Klesx-arc/dsh-workspace-rebind) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness plugin: re-point a workspace to a new path and migrate its session history, with backups and rollback guidance. |
| 190 | [KUKU-0/moon-memory](https://github.com/KUKU-0/moon-memory) | 0 | 2026-12-28 | 2026-12-29 | ? AI ?????????:??????????????????????,?????????;?????????????????? |
| 191 | [KunWu1980/dsh-library-sources](https://github.com/KunWu1980/dsh-library-sources) | 0 | 2026-11-27 | 2026-12-29 | 国内图书馆与博物馆开放/公版古籍源索引：周度可用性巡检、月度公开源观察与发现、只读 MCP（6 工具），供 dsh-books-plugin 在线图书馆同步。 |
| 192 | [L1254102805/dsh-hf-model-browser](https://github.com/L1254102805/dsh-hf-model-browser) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness plugin: browse public Hugging Face models and download files with resumable chunked transfers. |
| 193 | [laglangyue/chat-prd-html](https://github.com/laglangyue/chat-prd-html) | 0 | 2026-12-21 | 2026-12-29 | Agent skill + zero-dependency CLI: a Markdown draft becomes one offline HTML page with a clickable prototype, numbered marks and PRD notes. |
| 194 | [lannonrehberg-collab/dsh-plugin-openrouter-prices](https://github.com/lannonrehberg-collab/dsh-plugin-openrouter-prices) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek Harness plugin: compare OpenRouter providers by effective cost, speed, latency and live health, then pin the upstream provider. |
| 195 | [lanverse-omni/lanverse-omni](https://github.com/lanverse-omni/lanverse-omni) | 0 | 2026-12-28 | 2026-12-29 | Lanverse Omni — a local-first companion and unified project workbench plugin for DeepSeek Harness. |
| 196 | [laraveladmin-cn/dsh-customizer](https://github.com/laraveladmin-cn/dsh-customizer) | 0 | 2026-12-28 | 2026-12-29 | Visual branding and deployment configuration plugin for DeepSeek Harness: server-managed bootstrap or manual branding, logos, account entry, and 19 UI languages. |
| 197 | [Lendo527/dsh-sidebar-pin-keeper](https://github.com/Lendo527/dsh-sidebar-pin-keeper) | 0 | 2026-12-28 | 2026-12-29 | Remember which DSH sidebar panels you unpinned. Restores your pinned layout after every reload or desktop restart using the sidebar's own pin controls, so hidden panels stay in More and can be re-pinned normally. |
| 198 | [Leonard614/dsh-window-state-plus](https://github.com/Leonard614/dsh-window-state-plus) | 0 | 2026-12-28 | 2026-12-29 | Windows-only DeepSeek Harness desktop plugin: remembers the main window size and position and shows Windows notifications when a task finishes or an approval is needed. |
| 199 | [li5387-lang/dsh-compact-keep](https://github.com/li5387-lang/dsh-compact-keep) | 0 | 2026-12-28 | 2026-12-29 | Adds /compact-keep: manually trigger automatic-style compaction with a configurable verbatim tail on the next message. |
| 200 | [li5387-lang/dsh-image-once](https://github.com/li5387-lang/dsh-image-once) | 0 | 2026-12-28 | 2026-12-29 | DSH plugin: inline each image occurrence once, with per-request image/byte caps, a persistent local ledger and a session allowlist. Fork of senyayume/dsh-image-once 0.2.0 (0.3.0 changes). |
| 201 | [lim4399775-spec/dsh-autonomous-iteration-learning](https://github.com/lim4399775-spec/dsh-autonomous-iteration-learning) | 0 | 2026-12-28 | 2026-12-29 | 自主迭代学习插件：短视频剪辑、茶内容起号、自我迭代巡检与产品图归档的 DSH 技能包（通用公开版） |
| 202 | [linhonghan41-sys/dsh-jiyao-demo3-v2](https://github.com/linhonghan41-sys/dsh-jiyao-demo3-v2) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 插件：访谈纪要工作台。支持按 M1–M5 芯片自动推荐 Whisper 模型、本地 Whisper 与千问并行双转录、内嵌会话和可追溯的 Q&amp;A Word 纪要。 |
| 203 | [lion231226/dsh-graphify-workbench](https://github.com/lion231226/dsh-graphify-workbench) | 0 | 2026-12-28 | 2026-12-29 | DSH-native Graphify knowledge-graph workbench: 22 tools, /graphify, Web page, guard, auto-index, skill |
| 204 | [lirunTX/dsh-tps-gif-pet](https://github.com/lirunTX/dsh-tps-gif-pet) | 0 | 2026-12-27 | 2026-12-29 | 大肥鱼 · TPS 变速桌宠（DSH 插件） |
| 205 | [liuiis/dsh-on-demand-tools](https://github.com/liuiis/dsh-on-demand-tools) | 0 | 2026-12-21 | 2026-12-29 | DeepSeek Harness 工具按需加载插件：低频工具休眠仍可按需调用，减少工具表与提示前缀变化；支持长结果分页续读、批量调用和侧边栏面板配置。 |
| 206 | [liuyuzhenn/dsh-tex-edit](https://github.com/liuyuzhenn/dsh-tex-edit) | 0 | 2026-12-28 | 2026-12-29 | Latex: a TeX-aware PDF review workbench for DSH with SyncTeX navigation, source editing, annotations and optional Vim mode. |
| 207 | [lixiaoyuan336/dsh-desktop-notes](https://github.com/lixiaoyuan336/dsh-desktop-notes) | 0 | 2026-12-28 | 2026-12-29 | DSH Desktop Notes: sticky notes, checklists, habits, photo backgrounds, deadline reminders and 16 idle-animated 3D desk pets for DeepSeek Harness. |
| 208 | [lizepeng/dsh-opencode-go-pool](https://github.com/lizepeng/dsh-opencode-go-pool) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness (dsh) plugin to manage a pool of OpenCode Go API keys, track 5h/weekly/monthly quotas and time-progress pace, check DeepSeek balance, and switch keys in one click. |
| 209 | [longlz112/dsh-download-progress](https://github.com/longlz112/dsh-download-progress) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness (DSH) 下载进度插件。在对话中实时显示下载进度、来源和保存目录，按对话保留历史。 |
| 210 | [longlz112/dsh-file-timeline](https://github.com/longlz112/dsh-file-timeline) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness (DSH) 文件修改记录插件。按文件夹汇总变更，展开文件可查看每次修改，也可按时间浏览。 |
| 211 | [Lordruku/Sleeves](https://github.com/Lordruku/Sleeves) | 0 | 2026-12-28 | 2026-12-29 | Hi-Fi WebGL vinyl audio player with procedural PBR sleeves, ferrofluid disc, dual DJ decks, laser show, likes &amp; playlists — Standalone PC app &amp; DSH plugin |
| 212 | [LoveAuggie/dsh-claudia-ide](https://github.com/LoveAuggie/dsh-claudia-ide) | 0 | 2026-12-28 | 2026-12-29 | ClaudiaIDE For DSH |
| 213 | [lovedang/dsh-moge-novel-forge](https://github.com/lovedang/dsh-moge-novel-forge) | 0 | 2026-12-28 | 2026-12-29 | Novel-writing workspace for DeepSeek Harness: bookshelf, outlines, chapter planning, drafting, review, revision, finalization, maps, export, and live model-output preview. |
| 214 | [lu-yangguang/dsh-ui-horizon](https://github.com/lu-yangguang/dsh-ui-horizon) | 0 | 2026-12-28 | 2026-12-29 | Horizon UI — DeepSeek Harness 的现代多栏界面外观：聊天 / 工作 / 代码三态、最近会话、推理滑杆，以及本机 Codex / OpenCode CLI 桥接。 |
| 215 | [LuarAssassin/dsh-miaotu](https://github.com/LuarAssassin/dsh-miaotu) | 0 | 2026-12-28 | 2026-12-29 | Offline DWG/DXF CAD engineering plugin for DeepSeek Harness (powered by Miaotu Rust CLI) |
| 216 | [LuckyLao/dsh-update-manager](https://github.com/LuckyLao/dsh-update-manager) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek Harness plugin: hides the built-in update prompts and adds a manual update checker in Settings with bilingual release notes. |
| 217 | [lumia-li/dsh-yungongkaiwu-voucher](https://github.com/lumia-li/dsh-yungongkaiwu-voucher) | 0 | 2026-12-28 | 2026-12-29 | 在 DeepSeek Harness 对话页右上角显示阿里云「云工开物」学生专属代金券余额，支持只读 RAM AccessKey。 |
| 218 | [lurenaerfa/dsh-skill-radar](https://github.com/lurenaerfa/dsh-skill-radar) | 0 | 2026-12-28 | 2026-12-29 | DSH 提词器插件：根据会话内容与本机已安装的技能、斜杠命令、工具和预设，在侧边栏提示下一步该调用什么以及怎么用（如 /in-your-own-words、/compact）；不改会话、不自动发送。安装：DSH 插件页 → 添加插件 → github:lurenaerfa/dsh-skill-radar |
| 219 | [lyan548926/dsh-conversation-tidy](https://github.com/lyan548926/dsh-conversation-tidy) | 0 | 2026-12-28 | 2026-12-29 | DSH plugin to organize conversation titles and split unrelated topics into separate conversations. 对话整理插件。 |
| 220 | [majiang-man/dsh-qwen-image-studio](https://github.com/majiang-man/dsh-qwen-image-studio) | 0 | 2026-12-28 | 2026-12-29 | Sidebar image-generation studio for DeepSeek Harness using a DSH-managed model (e.g. Qwen-Image-2.1). |
| 221 | [MarchSnow-1/dsh-ip-reverse-proxy](https://github.com/MarchSnow-1/dsh-ip-reverse-proxy) | 0 | 2026-12-28 | 2026-12-29 | A reverse proxy for passwordless access to DeepSeek Harness from trusted devices |
| 222 | [maxmengchen/dsh-cost-workbench](https://github.com/maxmengchen/dsh-cost-workbench) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek Harness（DSH）插件：只读本机会话日志，查看估算费用、会话明细、工具归因、免费模型与一键优化建议 / Local-only cost workbench for DSH — per-session cost, tool attribution, free models and one-click suggestions. |
| 223 | [Mayse27/dsh-research-first](https://github.com/Mayse27/dsh-research-first) | 0 | 2026-11-22 | 2026-12-29 | 目前停用了，强行加载不会生效 |
| 224 | [Mayse27/personal-ai-memory](https://github.com/Mayse27/personal-ai-memory) | 0 | 2026-12-28 | 2026-12-29 | 让ai记住人设、关于你的记忆、做过的事、工作经验。Local-first encrypted long-term memory for AI clients: personal profile, practical experience, project decisions, and recent events. Rust MCP stdio core + DSH plugin. |
| 225 | [mehedihasan2810/postdaily-dsh-plugin](https://github.com/mehedihasan2810/postdaily-dsh-plugin) | 0 | 2026-12-28 | 2026-12-29 | Draft, schedule and publish social media posts from DeepSeek Harness with PostDaily. |
| 226 | [mekos2772/dsh-persistent](https://github.com/mekos2772/dsh-persistent) | 0 | 2026-12-28 | 2026-12-29 | ThinkShift-style reasoning effort slider for DeepSeek Harness model menu, with integrated per-session Persistent work mode at the infinity detent. |
| 227 | [MeowSaint/dsh-agent-import](https://github.com/MeowSaint/dsh-agent-import) | 0 | 2026-12-28 | 2026-12-29 | Import from other Agents into DeepSeek Harness: installable DSH plugin that migrates conversations together with their project folders into native workspaces. |
| 228 | [MeYangGe/dsh-alma-feel](https://github.com/MeYangGe/dsh-alma-feel) | 0 | 2026-12-28 | 2026-12-29 | Alma-inspired UI plugin for DeepSeek Harness: glowing typing caret, Magpie quota detail, sliding highlights, rolling timer, completion toast. |
| 229 | [miaoyuanxyz/dsh-myxyz](https://github.com/miaoyuanxyz/dsh-myxyz) | 0 | 2026-12-02 | 2026-12-29 | Daily wins for DeepSeek Harness: friendly sound cues, one-click Restart in the avatar menu, headless-first browser habits in the starter memory, memory that sticks (send 4), a first-run letter, and a GitHub-only proxy on Windows. |
| 230 | [miorin-chan/dsh-client-micro-ui](https://github.com/miorin-chan/dsh-client-micro-ui) | 0 | 2026-12-28 | 2026-12-29 | Shared cross-script title balancing, title marquee, and pointer-capture list drag primitives for DeepSeek Harness client plugins. |
| 231 | [miorin-chan/dsh-plugin-manager-ui](https://github.com/miorin-chan/dsh-plugin-manager-ui) | 0 | 2026-12-28 | 2026-12-29 | Shared plugin manager tabs, switches, held focus, and multilingual search primitives for DeepSeek Harness client plugins. |
| 232 | [MISIKA881/dsh-model-forge](https://github.com/MISIKA881/dsh-model-forge) | 0 | 2026-12-28 | 2026-12-29 | 图/视频一键转 3D in DeepSeek Harness：可编辑模型、评审拼版、STL/GLB/FBX、离线查看器、水印存证；手办 / 3D 打印 / 游戏道具 / 产品原型。 |
| 233 | [mofu-dotcom/-](https://github.com/mofu-dotcom/-) | 0 | 2026-12-28 | 2026-12-29 | 多平台同一记忆的大肥鱼 |
| 234 | [molecularrag/molecularrag](https://github.com/molecularrag/molecularrag) | 0 | 2026-12-16 | 2026-12-29 | Read, search and cite your own PDF and EPUB books from an AI assistant, a terminal or your code: examples, CLI and container image |
| 235 | [Mr-cjf/dsh-plugin-mobile-sidebar-swipe](https://github.com/Mr-cjf/dsh-plugin-mobile-sidebar-swipe) | 0 | 2026-12-28 | 2026-12-29 | Swipe gestures to open/close DSH web sidebars on narrow screens |
| 236 | [MuchA533753/dsh-rich-fence](https://github.com/MuchA533753/dsh-rich-fence) | 0 | 2026-12-28 | 2026-12-29 | Rich text-fence layouts for DeepSeek Harness chat: fold, callout, indent, columns — 富文本围栏排版插件 |
| 237 | [Muhan-Q/dshm-purge-autofix](https://github.com/Muhan-Q/dshm-purge-autofix) | 0 | 2026-12-17 | 2026-12-29 | DSHM companion bundle: pins DSH_BASE to the running DSHM core so dsh-purge keeps locating its host after updates. |
| 238 | [nanachisuki/game-ui-image-text-redraw](https://github.com/nanachisuki/game-ui-image-text-redraw) | 0 | 2026-12-28 | 2026-12-29 | Agent Skill for pixel-accurate text replacement in game UI textures: triage, measure, inpaint, supersampled redraw, verify. 汉化游戏界面烘焙文字的重绘工作流。 |
| 239 | [nd002723/dsh-gal-view](https://github.com/nd002723/dsh-gal-view) | 0 | 2026-11-21 | 2026-12-29 | 把dsh会话界面切换成galgame游戏界面的插件 |
| 240 | [nikTOvios/dsh-modern-web-guidance-upstream](https://github.com/nikTOvios/dsh-modern-web-guidance-upstream) | 0 | 2026-12-28 | 2026-12-29 | Unofficial DeepSeek Harness (DSH) port of GoogleChrome Modern Web Guidance: official npm package unmodified under upstream/ plus a thin DSH adapter exposing four offline tools and two skills. Apache-2.0. |
| 241 | [Nobodyanonymou-s/superwhale-bundle-personal](https://github.com/Nobodyanonymou-s/superwhale-bundle-personal) | 0 | 2026-12-04 | 2026-12-29 | 一个面向 DeepSeek Harness (DSH) 的个人版 SuperWhale 工作台 bundle：本地消息、计划看板、仓库采集、架构图、可选 EDD 记账和长期记忆，全部由 DSH profile 中的一个载体插件提供。 |
| 242 | [peng533-w/dsh-model-providers](https://github.com/peng533-w/dsh-model-providers) | 0 | 2026-12-28 | 2026-12-29 | DSH模型提供中心：在设置里一站式管理可接入 DSH 的全部提供商 |
| 243 | [Phantomcyber-ai/dsh-compat](https://github.com/Phantomcyber-ai/dsh-compat) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek Harness 插件兼容保险层：内核升级时先探测再选档，新接口可用走新接口、否则自动回落老接口，零运行时依赖。 |
| 244 | [Phantomcyber-ai/dsh-rpc-fix](https://github.com/Phantomcyber-ai/dsh-rpc-fix) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek Harness host Connection RPC 注册修复补丁：webServer 未可见时排队、出现后自动落地，保留 effect 归属与 disposer。 |
| 245 | [Phantomcyber-ai/dsh-wsl-panel](https://github.com/Phantomcyber-ai/dsh-wsl-panel) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek Harness 官方壳内 WSL 托管面板插件：侧栏一键把 dsh web 内核托管进 WSL（真实 Linux PTY），不换壳、不起外部浏览器。 |
| 246 | [PhantomQAQ1/dsh-historical-figure-map](https://github.com/PhantomQAQ1/dsh-historical-figure-map) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness plugin/workbench for historical-figure research, teacher review, local knowledge base and pure offline interactive map HTML export. |
| 247 | [pikachupao/dsh-phone-remote](https://github.com/pikachupao/dsh-phone-remote) | 0 | 2026-12-28 | 2026-12-29 | 让手机通过 IPv6 / 局域网控制 DeepSeek Harness 的 DSH 插件（含侧边栏配对面板、文件预览与 Token 计费手机摘要） |
| 248 | [PINKSTAR-SAMA/dsh-always-on-top-s](https://github.com/PINKSTAR-SAMA/dsh-always-on-top-s) | 0 | 2026-12-28 | 2026-12-29 | Windows title-bar pin with eight-way snapping; unpinning a snapped window keeps the default startup size on the last boundary. |
| 249 | [Pondsi/dsh-infinitycontext](https://github.com/Pondsi/dsh-infinitycontext) | 0 | 2026-12-28 | 2026-12-29 | DSH 记忆插件 · Long-term memory plugin for DeepSeek Harness — 跨会话记忆 / 知识库 / 世界模型 / 上下文压缩；本地优先，SQLite FTS5 + 向量检索，零原生依赖 |
| 250 | [Pondsi/renyu](https://github.com/Pondsi/renyu) | 0 | 2026-12-22 | 2026-12-29 | 人语 (renyu): an output-contract gate that makes AI-delivered text read like a person wrote it — chat replies, code comments, and Markdown/Word/PPT/PDF/Excel prose. Zero config, bounded repair, safety rules never waived. WArmy core + dsh plugin. |
| 251 | [PPY9991/dsh-data-coach](https://github.com/PPY9991/dsh-data-coach) | 0 | 2026-12-28 | 2026-12-29 | 数据实验室：在 DeepSeek Harness 中从零学习数据分析的互动插件 |
| 252 | [rance-xinluo/xinluo](https://github.com/rance-xinluo/xinluo) | 0 | 2026-12-28 | 2026-12-29 | A quiet notebook of taste and decisions for DeepSeek Harness — 心络：给 DSH 的品味与取舍心迹册。 |
| 253 | [raydiodroid/pocket-use](https://github.com/raydiodroid/pocket-use) | 0 | 2026-12-05 | 2026-12-29 | Let AI agents see, hear, and control wireless Pocket gimbal cameras (such as Osmo Pocket 3) — native plugin &amp; MCP server for DeepSeek Harness, Codex, Antigravity, Claude, and Cursor |
| 254 | [Red1ling/dsh--wardrobe](https://github.com/Red1ling/dsh--wardrobe) | 0 | 2026-12-28 | 2026-12-29 | 可以添加自己生成的大肥鱼衣服并储存到里面  |
| 255 | [Reroll24/dsh-rulekit](https://github.com/Reroll24/dsh-rulekit) | 0 | 2026-12-27 | 2026-12-29 | 可分类、打标签、跨工作区复用的 DSH 规则管理插件：共享规则库、规则组合与可靠写回。 |
| 256 | [Rndlab/dataforge](https://github.com/Rndlab/dataforge) | 0 | 2026-12-28 | 2026-12-29 | DataForge 造数工坊：面向 DSH 的端到端测试数据生成插件（Schema 内省 → 快速/AI 规划 → 固定种子预览 → 确认后事务写入） |
| 257 | [RockPhySim/zotero-mcp-dsh](https://github.com/RockPhySim/zotero-mcp-dsh) | 0 | 2026-08-15 | 2026-12-29 | 把本地 Zotero 文献库接入 DSH，让模型在会话中 直接检索文献、读取文献基本信息和 PDF 全文 |
| 258 | [rommanssur-dot/dsh-tariff-clock](https://github.com/rommanssur-dot/dsh-tariff-clock) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek API peak/off-peak clock chip for the DSH session header |
| 259 | [rumoz/dsh-tinyasr-voice](https://github.com/rumoz/dsh-tinyasr-voice) | 0 | 2026-12-28 | 2026-12-29 | Free, fast and accurate local speech recognition for DeepSeek Harness, powered by TinyASR. Choose from 37 on-demand language packs (75 languages) at install or in the plugin card; UI and docs in 8 DSH languages. |
| 260 | [RuyNol/dsh-antigravity-subscription](https://github.com/RuyNol/dsh-antigravity-subscription) | 0 | 2026-12-28 | 2026-12-29 | Use the official Google Antigravity CLI from DeepSeek Harness slash commands. |
| 261 | [sakura-del/harness2-alchemy](https://github.com/sakura-del/harness2-alchemy) | 0 | 2026-12-28 | 2026-12-29 | Empirically evolved Checker-First skills &amp; verification guards for DeepSeek V4.1 Flash (+11.60pp on WorkBuddy-Bench Code), compatible with DeepSeek Harness (dsh), Pi, and OpenCode. |
| 262 | [salalimang-cxr/dsh-lan-drop](https://github.com/salalimang-cxr/dsh-lan-drop) | 0 | 2026-12-28 | 2026-12-29 | LanDrop - send text and files directly to other DSH devices on the same local network. |
| 263 | [sc-Mars/dsh-vibe-tools](https://github.com/sc-Mars/dsh-vibe-tools) | 0 | 2026-12-24 | 2026-12-29 | DeepSeek Harness (DSH) 插件与小工具集合：开机自启（dsh-autostart-win）、经理模式（dsh-manager-preset，内置上下文估算、不依赖上下文洞察）、费用统计（dsh-cost-lens）等 |
| 264 | [sch246/dsh-session-bus](https://github.com/sch246/dsh-session-bus) | 0 | 2026-12-28 | 2026-12-29 | General cross-workspace session messaging bus and session/workspace lifecycle plugin for DeepSeek Harness (DSH) |
| 265 | [sensation-emperor/android-cli-plugin](https://github.com/sensation-emperor/android-cli-plugin) | 0 | 2026-12-28 | 2026-12-29 | Android CLI plugin for DeepSeek Harness — the android-cli agent skill: scaffold projects, run apps, manage AVDs/SDK, inspect layouts, screenshot, journey-test, search official Android docs. |
| 266 | [Sherling1024/dsh-task-notify](https://github.com/Sherling1024/dsh-task-notify) | 0 | 2026-12-28 | 2026-12-29 | DSH Web plugin: push a QQ message via dsh-im when a top-level DSH task completes, with a Tailscale-reachable conversation link. |
| 267 | [sidleo/dsh-desktop-mobile-remote](https://github.com/sidleo/dsh-desktop-mobile-remote) | 0 | 2026-12-28 | 2026-12-29 | Community DSH Desktop plugin: official remote-connection panel in the desktop window + fixed HTTPS mobile entry with QR/pairing login. Requires your own TLS certificate and raw-TCP tunnel. · DSH Desktop 社区插件：桌面端官方远程连接面板 + 固定 HTTPS 手机入口，支持扫码/配对。 |
| 268 | [sisishiliumiao/dsh-placeholder-roast](https://github.com/sisishiliumiao/dsh-placeholder-roast) | 0 | 2026-12-28 | 2026-12-29 | DSH 输入框吐槽插件：用上一轮回复生成一句欠欠的占位提示，带可编辑的人设入口。 |
| 269 | [Sitanfulu/dsh-draft-valley-sender](https://github.com/Sitanfulu/dsh-draft-valley-sender) | 0 | 2026-12-28 | 2026-12-29 | Queue unsent drafts from blank or existing sessions and send them automatically during DeepSeek off-peak hours. |
| 270 | [skyeymind13-jpg/dsh-code-view](https://github.com/skyeymind13-jpg/dsh-code-view) | 0 | 2026-12-28 | 2026-12-29 | Unofficial port of dsh-code-view 1.8.0 to DeepSeek Harness 0.4.0-rc.1: Java code viewer and read-only agent code index. |
| 271 | [SnarkyGhost/dsh-subagent-approve](https://github.com/SnarkyGhost/dsh-subagent-approve) | 0 | 2026-12-23 | 2026-12-29 | Parent-mediated approval for local DSH subagents: native permission inheritance, fail-closed user decisions, and real-time child UI refresh. |
| 272 | [Spacedust9016/dsh-stillwall](https://github.com/Spacedust9016/dsh-stillwall) | 0 | 2026-12-27 | 2026-12-29 | Choose a local photo for DeepSeek Harness conversations. Adjust the tint, crop and blur while keeping the sidebar solid. |
| 273 | [spinetFJ/dsh-qq-supervisor](https://github.com/spinetFJ/dsh-qq-supervisor) | 0 | 2026-12-27 | 2026-12-29 | OneBot 11 QQ supervisor for DeepSeek Harness: one persistent control session that manages DSH sessions from QQ. |
| 274 | [sqxy090123/dsh-css-compact](https://github.com/sqxy090123/dsh-css-compact) | 0 | 2026-12-28 | 2026-12-29 | DSH plugin: fold compacted conversation spans into clickable drawers with FIFO limits and viewport auto-close. |
| 275 | [starryshmily/dsh-window-memory](https://github.com/starryshmily/dsh-window-memory) | 0 | 2026-12-28 | 2026-12-29 | Remember DSH desktop window bounds and make the narrow sidebar push content instead of covering it. |
| 276 | [SulerPociato/dsh-interaction-delights](https://github.com/SulerPociato/dsh-interaction-delights) | 0 | 2026-12-28 | 2026-12-29 | Local-first interaction delights for DeepSeek Harness: composer triggers, reply-aware stamps, session fortune, runtime receipts, confetti, and a settings panel. |
| 277 | [SunkDiagram1865/dsh-plugin-codex-slider](https://github.com/SunkDiagram1865/dsh-plugin-codex-slider) | 0 | 2026-12-28 | 2026-12-29 | Codex 风格的模型与推理强度滑条插件（DeepSeek Harness）：拖动、星光动效，长按 ∞ 锁定 Persistent 最高档（顺时针星轨公转，闪电提速）。 |
| 278 | [SZR124/dsh-client-ui-dracula](https://github.com/SZR124/dsh-client-ui-dracula) | 0 | 2026-09-30 | 2026-12-29 | 把 VS Code 的 Dracula（吸血鬼）配色搬到 DeepSeek Harness 的网页界面，顺带做了一组程序员向的排版调优。深色模式专用，随时可整页还原。 |
| 279 | [tema2637/dsh-opencode-mobile-bridge](https://github.com/tema2637/dsh-opencode-mobile-bridge) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness host plugin that exposes DSH sessions through the OpenCode V2 HTTP/SSE protocol for OpenCode Mobile. |
| 280 | [TerebiSAMA/dsh-openviking-plugin](https://github.com/TerebiSAMA/dsh-openviking-plugin) | 0 | 2026-12-25 | 2026-12-29 | Unified OpenViking DSH plugin with settings status page, /ov command, auto-capture, and task recovery. |
| 281 | [TerebiSAMA/dsh-visualizer](https://github.com/TerebiSAMA/dsh-visualizer) | 0 | 2026-12-03 | 2026-12-29 | DSH 插件：把 \`\`\`viz 代码围栏渲染成对话内、跟随主题的 HTML/SVG 可视化。 |
| 282 | [tiancai-ailin/dsh-dianzhewan](https://github.com/tiancai-ailin/dsh-dianzhewan) | 0 | 2026-12-28 | 2026-12-29 | 点着玩：为 DeepSeek Harness 的会话增加一个可点的页签，每点一下换一句；句子来自可配置的本地 Markdown 话本。 |
| 283 | [tongfeng1997/dsh-ssh](https://github.com/tongfeng1997/dsh-ssh) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness（DSH）的 SSH/SFTP 客户端插件：保存主机配置，在右侧栏直接打开 SSH 终端并管理远程文件。 |
| 284 | [toyamacoder25/dsh-voice-dictation-hotkey](https://github.com/toyamacoder25/dsh-voice-dictation-hotkey) | 0 | 2026-12-28 | 2026-12-29 | Ctrl shortcuts and automatic clipboard copy for DeepSeek Harness voice input. |
| 285 | [tron221-hud/dsh-voice-input-studio](https://github.com/tron221-hud/dsh-voice-input-studio) | 0 | 2026-12-28 | 2026-12-29 | DSH 语音输入插件：发送键左侧的黑白极简语音控件（Minimal Orb），点击即说，带标点的成稿直接写进输入框，口播文字不出现逗号。 |
| 286 | [tuzisyh/dsh-settle-ledger](https://github.com/tuzisyh/dsh-settle-ledger) | 0 | 2026-12-09 | 2026-12-29 | DSH 会话过程文件无感自动清理插件（记账不靠猜、区分作业与迭代、归档即清、反悔自动回滚）· Session-lifecycle-aware AI workspace cleanup for DeepSeek Harness. |
| 287 | [un-chaos/dsh-personal-compass](https://github.com/un-chaos/dsh-personal-compass) | 0 | 2026-12-28 | 2026-12-29 | A local-first personal brief for DeepSeek Harness: one inspectable, user-owned page that every session can carry. |
| 288 | [VaillerTeeter/dsh-billing-pill](https://github.com/VaillerTeeter/dsh-billing-pill) | 0 | 2026-12-24 | 2026-12-29 | 为 DSH 提供会话计费插件：在输入框旁显示当前会话及子代理的估算费用，支持峰谷分时、模型分项与未计价提示，并在 Windows 标题栏显示 DeepSeek 账户余额和累计花费。 |
| 289 | [vladsubarev-alt/dsh-copilot-bridge-experimental](https://github.com/vladsubarev-alt/dsh-copilot-bridge-experimental) | 0 | 2026-12-19 | 2026-12-29 | Experimental plugin for DeepSeek Harness: delegates requests to GitHub Copilot and shows quotas. Unofficial APIs; not published to npm. |
| 290 | [vladsubarev-alt/scopeleash](https://github.com/vladsubarev-alt/scopeleash) | 0 | 2026-12-18 | 2026-12-29 | Scope permits for AI coding agents: agree on the blast radius, then verify the real Git diff. |
| 291 | [weigui666666/dsh-context-capacity](https://github.com/weigui666666/dsh-context-capacity) | 0 | 2026-11-25 | 2026-12-29 | 在每次模型请求前向模型注入上下文窗口用量读数，含已用、剩余 token 与超限预警提示 |
| 292 | [WhooYoung/dsh-skill-themes](https://github.com/WhooYoung/dsh-skill-themes) | 0 | 2026-12-28 | 2026-12-29 | Skill Themes for DeepSeek Harness: group installed skills into overlapping themes and activate only the themes you need to save tokens. |
| 293 | [whoyummy93/dsh-model-menu-masterdetail](https://github.com/whoyummy93/dsh-model-menu-masterdetail) | 0 | 2026-11-05 | 2026-12-29 | DeepSeek Harness client plugin: composer model seat as master-detail two-column menu (providers left, models right, hover switch) |
| 294 | [wjling/dsh-harbor](https://github.com/wjling/dsh-harbor) | 0 | 2026-12-28 | 2026-12-29 | A DSH-native supervision desk that turns AI coding sessions into reviewable deliverables: requirement contracts, evidence-based pre-checks, and a human accept-or-rework loop. |
| 295 | [woodPeckerAnos/weatherping](https://github.com/woodPeckerAnos/weatherping) | 0 | 2026-12-27 | 2026-12-29 | Set weather rules in plain language and get pinged when they actually happen. Deterministic monitoring at 0 model-token cost, via MCP or DeepSeek Harness. |
| 296 | [WuZhouMiao/DSH-plugin-float-widget](https://github.com/WuZhouMiao/DSH-plugin-float-widget) | 0 | 2026-12-25 | 2026-12-29 | 一个基于DS制作，Calude优化的悬浮窗插件 |
| 297 | [x-man97/dsh-config-cloud](https://github.com/x-man97/dsh-config-cloud) | 0 | 2026-12-28 | 2026-12-29 | DSH plugin preview: sync the current profile's cordis.patch.yml to a user-owned WebDAV vault. |
| 298 | [xiaochengya123-cell/dsh-balance-pill](https://github.com/xiaochengya123-cell/dsh-balance-pill) | 0 | 2026-12-28 | 2026-12-29 | A compact DeepSeek balance pill for the bottom-right corner of DeepSeek Harness (DSH). |
| 299 | [XiaoleC05/dsh-github-workflow](https://github.com/XiaoleC05/dsh-github-workflow) | 0 | 2026-12-16 | 2026-12-29 | DeepSeek Harness GitHub 交付插件：预检、Issue、分支、PR、检查、合并与 Release。 |
| 300 | [XiaoleC05/dsh-harness-engines](https://github.com/XiaoleC05/dsh-harness-engines) | 0 | 2026-12-11 | 2026-12-29 | DeepSeek Harness plugins that bind each Session to one engine: native DeepSeek, Claude Code, Codex, Antigravity, or Grok Build. |
| 301 | [XiaoleC05/dsh-session-control](https://github.com/XiaoleC05/dsh-session-control) | 0 | 2026-12-16 | 2026-12-29 | DeepSeek Harness 会话控制插件：工作预设、回答模式、协作方式与新会话默认设置。 |
| 302 | [XiaoleC05/dsh-skills](https://github.com/XiaoleC05/dsh-skills) | 0 | 2026-12-18 | 2026-12-29 | DeepSeek Harness 技能库插件（Skills Console）：全局/项目双作用域技能管理，跨引擎统一盘点与按引擎开关。 |
| 303 | [xiaoman200318/dsh-lmc](https://github.com/xiaoman200318/dsh-lmc) | 0 | 2026-12-28 | 2026-12-29 | LMC 长期记忆 · 给 DSH 小鱼用的分层记忆库（MIT 开源） |
| 304 | [xiaomanla2026/dsh-xiaoman-qq](https://github.com/xiaomanla2026/dsh-xiaoman-qq) | 0 | 2026-12-28 | 2026-12-29 | 小满的 QQ（个人号）：「小满的歌」配套 DSH 插件——自带 QQ 登录（NapCat）+ 点歌 + 聊天权限 + 表情包 + 语音条 + 主动消息 |
| 305 | [xinthink/dsh-desktop-remote-access](https://github.com/xinthink/dsh-desktop-remote-access) | 0 | 2026-12-28 | 2026-12-29 | QR-code remote access to the DeepSeek Harness desktop app's own Host: one plugin row plus a settings panel, no fork and no build. |
| 306 | [xsbl233/dsh-skill-traceforge](https://github.com/xsbl233/dsh-skill-traceforge) | 0 | 2026-12-28 | 2026-12-29 | TraceForge for DeepSeek Harness · 管理和预编译 Skill，复用稳定步骤，核对运行结果、耗时与 Token 用量。 |
| 307 | [xty13114150041/dsh-next-step-card](https://github.com/xty13114150041/dsh-next-step-card) | 0 | 2026-12-28 | 2026-12-29 | Optional next-step cards for DeepSeek Harness |
| 308 | [XuHeng912/dsh-workspace-session-categories](https://github.com/XuHeng912/dsh-workspace-session-categories) | 0 | 2026-12-28 | 2026-12-29 | DSH plugin: collapsible category folders for conversations inside each Workspace sidebar, with a local category management panel. |
| 309 | [xujian519/dsh-patent-redline](https://github.com/xujian519/dsh-patent-redline) | 0 | 2026-12-27 | 2026-12-29 | 深则无隙 · DSH Patent 的红线与口述批注插件：圈出位置、说清修改，让 Agent 按标记改稿。 |
| 310 | [yafoo/dsh-pushme](https://github.com/yafoo/dsh-pushme) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek Harness plugin for PushMe notifications: approvals, task status, token usage and account balance. |
| 311 | [yanchhe/dsh-dingtalk-monitor](https://github.com/yanchhe/dsh-dingtalk-monitor) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness plugin: shows DingTalk direct-message and group @mention listener status below the composer, with an on/off switch. |
| 312 | [yanchhe/weather-today](https://github.com/yanchhe/weather-today) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness plugin: today's weather as a session View (current conditions, hourly outlook, sunrise/sunset). |
| 313 | [YaoGuaiLi/dsh-creator](https://github.com/YaoGuaiLi/dsh-creator) | 0 | 2026-12-28 | 2026-12-29 | Agentic video creation studio for DeepSeek Harness (DSH) — 原生 Agentic 视频创作工作台（剧本/分镜/素材剪辑/审阅/时间线/ffmpeg 合成） |
| 314 | [YatsarSelah/dsh-unfocused-alert](https://github.com/YatsarSelah/dsh-unfocused-alert) | 0 | 2026-12-28 | 2026-12-29 | Windows taskbar and notification reminders for DSH prompts and task errors when the desktop app is not focused. |
| 315 | [yegetables/dsh-plugin-index-worker](https://github.com/yegetables/dsh-plugin-index-worker) | 0 | 2026-12-28 | 2026-12-29 | 把 deepseek-harness-plugin.com 社区插件目录转换为 DSH 发现页 format 1 索引的 Cloudflare Worker（Workers KV、访问触发后台刷新、TTL 12h、自动补齐安装元数据） |
| 316 | [yekongclx-a11y/dsh-origin-gate](https://github.com/yekongclx-a11y/dsh-origin-gate) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness plugin: require approval before paying or mailing a destination the user never mentioned |
| 317 | [Yes-Maaan/dsh-session-worktree](https://github.com/Yes-Maaan/dsh-session-worktree) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 会话工作树切换插件 · 按 Git 工作树分组、折叠空分支、在指定检出中新建会话或切换当前会话 |
| 318 | [yeyang2580/dsh-think-gate](https://github.com/yeyang2580/dsh-think-gate) | 0 | 2026-12-27 | 2026-12-29 | DeepSeek Harness 插件：让 AI 先分段自主思考 N 分钟（多步工具检索＋节奏推进）再正式回答 / Timed multi-step deliberation gate for DeepSeek Harness |
| 319 | [Yin-Jinhong/dsh-balance-widget-personal](https://github.com/Yin-Jinhong/dsh-balance-widget-personal) | 0 | 2026-12-28 | 2026-12-29 | DSH 余额 / 代金券插件套件：DeepSeek、阿里云学生券、华为云优惠券 + 统一余额堆叠侧栏卡片（DSH 0.4.0-rc.1） |
| 320 | [yonezukenish-alt/dsh-auto-update](https://github.com/yonezukenish-alt/dsh-auto-update) | 0 | 2026-12-28 | 2026-12-29 | Unattended auto-update for DeepSeek Harness Desktop (Windows): core &amp; plugin updates with compatibility gating and in-app restart notices. |
| 321 | [yonezukenish-alt/dsh-whale-skin](https://github.com/yonezukenish-alt/dsh-whale-skin) | 0 | 2026-12-28 | 2026-12-29 | 大肥鱼背景皮肤 · Watercolor wallpaper and readable light and dark themes for DeepSeek Harness. |
| 322 | [yongshenggao96-dev/dsh-instant-steer](https://github.com/yongshenggao96-dev/dsh-instant-steer) | 0 | 2026-06-18 | 2026-12-29 | DSH Instant Steer — read mid-task user messages at the next model step without cancelling the current response. |
| 323 | [Yunhai-Hu/neot-personal-assistant](https://github.com/Yunhai-Hu/neot-personal-assistant) | 0 | 2026-12-27 | 2026-12-29 | Neot 个人助理 — 基于 DeepSeek Harness (dsh) 与 EverOS 构建的零侵入个人助理前端与插件套件 |
| 324 | [yut-cyber/dsh-persistent-jobs](https://github.com/yut-cyber/dsh-persistent-jobs) | 0 | 2026-12-28 | 2026-12-29 | Persistent jobs for DSH: long tasks that survive closing DSH, managed across sessions (Linux systemd / Windows Task Scheduler / macOS launchd) |
| 325 | [zcxshan/dsh-deai](https://github.com/zcxshan/dsh-deai) | 0 | 2026-12-28 | 2026-12-29 | De-AI Flavor：去 AI 味改写技能 + 零 LLM 中英 AI 味扫描器（DeepSeek Harness 插件） |
| 326 | [zdzbzhz/dsh-whale-toolkit](https://github.com/zdzbzhz/dsh-whale-toolkit) | 0 | 2026-12-28 | 2026-12-29 | 鲸鱼工具箱：本地优先的人格核心 + 分层记忆 + 跨会话回忆 + 情绪（后台尺子）+ 编排增强 + 并行会话窗口（DSH 插件） |
| 327 | [zgcf1433223/dsh-multiturn-dialogue](https://github.com/zgcf1433223/dsh-multiturn-dialogue) | 0 | 2026-12-28 | 2026-12-29 | DSH multi-turn clarification dialog and insert button for DeepSeek Harness |
| 328 | [ZhangYang-UCAS/dsh-plugin-adaptive-image-offload](https://github.com/ZhangYang-UCAS/dsh-plugin-adaptive-image-offload) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness plugin for adaptive historical image offloading (high/low watermark hysteresis + gateway 413/503 buffering recovery) |
| 329 | [zhangyukum/dsh-autonomy-core](https://github.com/zhangyukum/dsh-autonomy-core) | 0 | 2026-12-28 | 2026-12-29 | dsh-autonomy-core 是 DeepSeek Harness 的量化交易程序智能化自动化运行的自治核心——数据源接口（多源完备度降级）+ 任务调度 + 产物级验收 + 失败自愈 + 告警/台账/心跳。 |
| 330 | [zhangyukum/dsh-capture-export](https://github.com/zhangyukum/dsh-capture-export) | 0 | 2026-12-28 | 2026-12-29 | dsh-capture-export 是 量化交易和无法后台静默工作的多软件同时工作出现抢前台拿数据时必备的武器，快速录像-高清扫描→数据导出插件：把软件界面里的表格，通过“边滚动边录像 + 多帧择优本地高清增强 + profile 驱动 OCR 列对齐去重”，变成可验收的 CSV/JSON 数据文件。 |
| 331 | [zhangyukum/dsh-personal-corpus](https://github.com/zhangyukum/dsh-personal-corpus) | 0 | 2026-12-28 | 2026-12-29 | Personal speech &amp; knowledge corpus for DeepSeek Harness (DSH): verbatim search, distilled summary, logic synthesis, unlimited additions. ????/???????? |
| 332 | [zhangyukum/dsh-taskbar-reminder](https://github.com/zhangyukum/dsh-taskbar-reminder) | 0 | 2026-12-28 | 2026-12-29 | 任务栏挂账 · 任务持续提醒：坚决杜绝AI跑偏、忘记任务和指令，每个对话底部常驻任务条，AI 自动挂账未完成的命令/要求/主线，完成打钩隐藏、没做完一直挂着；红点任务逐个攻坚，连续 3 次无进展自动暂停等您意见；点击任务切回主线，跨会话同步同一任务、完成全局隐藏，新旧对话绝不重复干活。 |
| 333 | [zhanxin-xu/dsh-chatgpt-oauth](https://github.com/zhanxin-xu/dsh-chatgpt-oauth) | 0 | 2026-12-28 | 2026-12-29 | Local ChatGPT OAuth and Responses plugin for DeepSeek Harness |
| 334 | [zhaoqibo9-sudo/dsh-image-annotator](https://github.com/zhaoqibo9-sudo/dsh-image-annotator) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness plugin: annotate and edit chat images in place (pen, highlight, shapes, arrows, text, PNG export). |
| 335 | [ZhuMengan/dsh-doclib-plugin](https://github.com/ZhuMengan/dsh-doclib-plugin) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 文档库插件：左侧栏文档库 + 类 WPS 编辑器，支持右键 AI 修改、AI 全文润色、流式续写（可停止）、图片与表格、真正的 .docx 导出。 |
| 336 | [zjun225/our-works](https://github.com/zjun225/our-works) | 0 | 2026-12-28 | 2026-12-29 | 我们做的东西：十三号公会证、第一班飞机、DSH 国际象棋…… |
| 337 | [zozi11/dsh-status-float](https://github.com/zozi11/dsh-status-float) | 0 | 2026-12-28 | 2026-12-29 | Always-on-top conversation status float for DeepSeek Harness: live progress, account balance, idle/working/completed states, adjustable opacity and size. |
| 338 | [zqian5275-eng/dsh-agnes-media](https://github.com/zqian5275-eng/dsh-agnes-media) | 0 | 2026-12-28 | 2026-12-29 | Agnes image &amp; video generation tools for DeepSeek Harness |
| 339 | [zqian5275-eng/dsh-guard-kit](https://github.com/zqian5275-eng/dsh-guard-kit) | 0 | 2026-12-28 | 2026-12-29 | Safety, identity and rollback guardrails for DeepSeek Harness agents |
| 340 | [ZRL4142142/dsh-plugin-integrity-guard](https://github.com/ZRL4142142/dsh-plugin-integrity-guard) | 0 | 2026-12-28 | 2026-12-29 | 中文 在 DSH 安装或更新插件前校验插件目录的 SHA-256/MD5 指纹，不匹配或未固定则回滚且不加载。English Verifies SHA-256/MD5 fingerprints of DSH plugin packages before activation; rejects unpinned or mismatched installs. |
| 341 | [ZRL4142142/dsh-plugin-trove](https://github.com/ZRL4142142/dsh-plugin-trove) | 0 | 2026-12-28 | 2026-12-29 | DSH 插件宝库：精选的 DeepSeek Harness（Cordis）插件索引，可作为自定义插件索引源。A curated DSH plugin index (format 1). |
| 342 | [ZWL1527GIT/dsh-jeecg-dev-mode](https://github.com/ZWL1527GIT/dsh-jeecg-dev-mode) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 的 Jeecg 开发模式：Java 8 / JeecgBoot 3.4.4 预设、随包开发手册与只读体检脚本 |
| 343 | [ZX004/dsh-homework-book](https://github.com/ZX004/dsh-homework-book) | 0 | 2026-12-28 | 2026-12-29 | A book button in the DSH top-right corner that opens a pinned-course Chaoxing homework and exam panel. |
| 344 | [zxl176463834/dsh-infobase](https://github.com/zxl176463834/dsh-infobase) | 0 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 信息库插件：有保质期的行业信息库，支持到期补更、自动归档与清理 |
| 345 | [zxrqqzz/dsh-session-cycler](https://github.com/zxrqqzz/dsh-session-cycler) | 0 | 2026-12-28 | 2026-12-29 | dsh中的会话切换插件，适用web和Windows |
| 346 | [zzyzuoyi-lab/dsh-plugin-zuvo-studio](https://github.com/zzyzuoyi-lab/dsh-plugin-zuvo-studio) | 0 | 2026-12-28 | 2026-12-29 | Create editable PowerPoint decks in DeepSeek Harness with a local Zuvo Studio canvas, native charts, motion and slide review. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 1x1-lab/dsh-start
- 2432450223/dsh-image-governor
- 6nh2nkdznz-dot/dsh-context-capacity
- agentscope-ai/ReMe
- cardclown/dsh-sims-agent
- da-beda/dsh-lockstep
- DataLakeAI/dsh-cache-monitor
- dhshu/dsh-plugin-page-tools
- dshlead3518/dsh-yg-workbench-puls
- EncoTime/Model_Scheduler_DSH
- fusiren25-droid/dsh-go-bot-team
- geli55958/dsh-objective-router
- GIT121995/dsh-feiyu-wardrobe
- JinPLu/dsh-plugin-discussion-intent
- lidaiyue/dsh-idea
- LiJunfeng000000000000/zotero-mcp-dsh
- Like6666666666/dsh-account-hub
- Like6666666666/dsh-handoff-relay
- Like6666666666/dsh-microsoft-todo
- Like6666666666/dsh-model-tree
- Like6666666666/dsh-project-flow
- Like6666666666/dsh-voice-plugin
- MCapricorns/dsh-web-querit
- MissYu521/dsh-anti-ai-probe
- mustakimabdullah25-tech/dsh-screen-translator
- myrv9dwhps-coder/dsh-task-briefing
- nakinashi/dsh-mikan
- PatTianFang/dsh_workflow_fang
- piecuzwhynot/dsh-external-workers
- Qintsg/dsh-safe-delete
- RegularsYr7/dsh-computer-control
- RegularsYr7/dsh-session-delete
- RegularsYr7/dsh-session-repair
- RegularsYr7/dsh-vision-relay
- savormundane/miliastra-wonderland-plugin
- Uniterra-Solutions/tidy-up-your-thoughts
- UZero24/dsh-client-ui-dracula
- vladsu-dev/dsh-copilot-bridge-experimental
- vladsu-dev/scopeleash
- XiaoleC05/dsh-workbench
- xiehanlong834-gif/dsh-plugin-clm
- xiyue718/dsh-ui-message-nav
- YUANHONGSHENG/dsh-settle-ledger
- zhousun55-byte/dsh-postman
- Zy219233/dsh-prompt-expansion
