# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-19**
- 快照日期 / Snapshot date: **2026-12-19 (UTC)**
- 待审核 / Pending: **355**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **31**
- Star 异常增长 / Star-growth alerts: **3** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-18** / vs previous snapshot **2026-12-18**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **3**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [modelgo/dsh-modelgo-provider](https://github.com/modelgo/dsh-modelgo-provider) | 已核准 / approved | 426 | +421 | 17 | 28d | 日增百星、新入 Top 200 | 日增 +421★；新入 Top 200 #91 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 99931 | +260 | 2903 | 85d | 日增百星 | 日增 +260★；已不进榜单 |
| ⚠️ [nexu-io/opentv](https://github.com/nexu-io/opentv) | 已核准 / approved | 1597 | +167 | 338 | 4d | 日增百星 | 日增 +167★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `peach0x33a/dsh-autofill-model-metadata` → `0x33a/dsh-autofill-model-metadata` — owner changed — transfer needs review
- `zhirai-tech/dsh-token-manager` → `ZHIRAI-Labs/dsh-token-manager` — owner changed — transfer needs review
- `hanpu5838/recallnest` → `pu-han/recallnest` — owner changed — transfer needs review
- `theHoleCityIsRain/okplayer-workshop` — identity change: repository id 1501659983 → 1502630381 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [Ebony-Vinyl/ofm-extensions](https://github.com/Ebony-Vinyl/ofm-extensions) | 84 | 2026-11-06 | 2026-12-19 | OFM Extensions — Our Free Model 扩展市场：签名渠道、增强、工具与页面模块，供 DSH 插件、独立服务与桌面端安装，覆盖 TRAE、Qoder、ZCode、Raccoon、MiniMax、Cline 等原生扩展。Signed channel, enhancement, tool and page modules for Our Free Model. |
| 2 | [gtt116/enikk](https://github.com/gtt116/enikk) | 79 | 2026-06-03 | 2026-12-19 | Open-source Windows Computer Use Agent. Use the built-in agent to automate any app, or run Enikk as a desktop service so Codex / Claude Code can operate your PC via the CLI + Skill. |
| 3 | [so1lab/so1_dafeiyu](https://github.com/so1lab/so1_dafeiyu) | 70 | 2016-07-30 | 2026-12-19 | 桌面趣味交互扩展 · 让你的桌宠真正参与桌面上发生的事情。为 dsh-pet 增加丰富的桌面趣味交互能力。让桌宠能够感知鼠标、文件、窗口和消息，通过动作、表情、语言与真实桌面产生互动。保留原有角色与性格设置，支持用户自由搭配玩法和动作。 |
| 4 | [3dgiordano/agent-plugins](https://github.com/3dgiordano/agent-plugins) | 14 | 2026-09-15 | 2026-12-19 | Cognitive scaffolding for coding agents |
| 5 | [yangxu52/dsh-niu-shell](https://github.com/yangxu52/dsh-niu-shell) | 14 | 2026-12-16 | 2026-12-19 | A \`niu\` tool backed by a bundled Niubash runtime. Provide a Windows x64 native niu Bash execution tool for DeepSeek Harness (DSH). |
| 6 | [fubai-fenzhi/dsh-capability-index](https://github.com/fubai-fenzhi/dsh-capability-index) | 4 | 2026-11-27 | 2026-12-19 | Capability index for DSH: one tool plus one on-demand skill that list installed plugin tools and skills by suite, so an agent picks the right plugin + skill combination. |
| 7 | [hollow-flow/dsh-auto-thinking](https://github.com/hollow-flow/dsh-auto-thinking) | 4 | 2026-12-18 | 2026-12-19 | Zero-dependency, KV-cache-safe adaptive reasoning_effort router &amp; anti-overthinking kit for DeepSeek V4.1, DSH, and OpenAI-compatible coding agents. |
| 8 | [pu-han/recallnest](https://github.com/pu-han/recallnest) | 4 | 2026-11-07 | 2026-12-19 | 拾忆 · RecallNest v0.0.4 — 给 DeepSeek Harness 的本地长期记忆：自研 MDK 内核 · Episode→Event→Fact 事件图谱 · 16 工具 · 4 路召回 · 默认 PII 加密 · 审计链 · 数据不出本机 |
| 9 | [wwweeerrr123/scidata-pipeline](https://github.com/wwweeerrr123/scidata-pipeline) | 4 | 2026-12-17 | 2026-12-19 | 科研仿真/实验日志 → 可复现指标：YAML 声明口径，一条命令完成清洗、批量汇总与审计 manifest（pandas 管道，Python 3.9+）｜Reproducible scientific data cleaning &amp; batch metrics for simulation logs, with audit manifests |
| 10 | [0x33a/dsh-autofill-model-metadata](https://github.com/0x33a/dsh-autofill-model-metadata) | 3 | 2026-10-18 | 2026-12-19 | DSH plugin: fill custom-provider model metadata from models.dev through an explicit, pre-declared mapping — no guessing, fail-closed. Includes a graphical settings page. |
| 11 | [ldgopy/dsh-takecheck](https://github.com/ldgopy/dsh-takecheck) | 3 | 2026-12-19 | 2026-12-19 | AI 审片师 · 在 DeepSeek Harness 核对中文口播与字幕，定位错读、黑屏和冻结，比较多条成片。Local Mandarin video review with timestamped replay. |
| 12 | [PerryLink/dsh-intelligence-workbench](https://github.com/PerryLink/dsh-intelligence-workbench) | 3 | 2026-12-18 | 2026-12-19 | Industry and investment research workbench for DeepSeek Harness. |
| 13 | [3r1kachan/dsh-chat-perf](https://github.com/3r1kachan/dsh-chat-perf) | 2 | 2026-12-19 | 2026-12-19 | Keep long DeepSeek Harness chats smooth: offscreen chat rows skip layout and paint via CSS content-visibility. |
| 14 | [ldgopy/dsh-short-drama](https://github.com/ldgopy/dsh-short-drama) | 2 | 2026-12-18 | 2026-12-19 | 在 DeepSeek Harness 对话中规划分镜，用 MiniMax H3 制作连续短剧。跨镜头复用角色形象与音色，自动加字幕、混音并导出竖屏视频。 Create short drama series in DeepSeek Harness with MiniMax H3. Plan shots in chat, reuse character and voice references across scenes, and export subtitled vertical videos. |
| 15 | [PerryLink/dsh-academic-workbench](https://github.com/PerryLink/dsh-academic-workbench) | 2 | 2026-12-18 | 2026-12-19 | Academic research workbench for DeepSeek Harness: preflight, grant/ethics and systematic review. |
| 16 | [PerryLink/dsh-deliverables](https://github.com/PerryLink/dsh-deliverables) | 2 | 2026-12-18 | 2026-12-19 | Deliverable skill pack for DeepSeek Harness: fin-deliver and research-deliver skills. |
| 17 | [PerryLink/dsh-fin-sources](https://github.com/PerryLink/dsh-fin-sources) | 2 | 2026-12-18 | 2026-12-19 | Finance source layer for DeepSeek Harness: read-only bank/ERP/invoice/Zotero inputs and CUA SOP boundaries. |
| 18 | [PerryLink/dsh-finclose-workbench](https://github.com/PerryLink/dsh-finclose-workbench) | 2 | 2026-12-18 | 2026-12-19 | Finance close workbench for DeepSeek Harness: finance-close skill. |
| 19 | [rui93989663-arch/Codex-MCP-Center](https://github.com/rui93989663-arch/Codex-MCP-Center) | 2 | 2026-12-17 | 2026-12-19 | Local multi-agent ecosystem workbench for Codex, Antigravity, Claude Code &amp; DeepSeek Harness — manage MCP servers, Skills, rules, hooks and context budgets offline. |
| 20 | [song-110/src-studio](https://github.com/song-110/src-studio) | 2 | 2026-12-19 | 2026-12-19 | SRC Studio · 本地优先的 SRC 研究工作台：漏洞版（证据与危害）+ 运维版（全面巡检与整改闭环）、研究图谱、AI 助手、AutoSRC 与 DSH 插件 |
| 21 | [1581691211/dsh-glide](https://github.com/1581691211/dsh-glide) | 1 | 2026-12-19 | 2026-12-19 | Windows desktop observation, UIA grounding, transparent canvas annotations, virtual cursor, cross-window batch control, and voice input plugin for DeepSeek Harness (DSH). |
| 22 | [albumsean441-lang/psyche-dsh-im](https://github.com/albumsean441-lang/psyche-dsh-im) | 1 | 2026-12-13 | 2026-12-19 | Psyche DSH IM 把 QQ 对话接到 DSH 的会话里。扫码或填写机器人凭证，通过 WebSocket 收消息，无需开放公网回调端口。你可以在工作台核对原消息、附件、发言人和每段回复的投递状态。 |
| 23 | [ArborPopuli/dsh-agent-network](https://github.com/ArborPopuli/dsh-agent-network) | 1 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin: connect DSH/OpenResearch/Mira/WorkBuddy via Reason Network, with mailbox-vs-inject message delivery, auto-wake on new mail, and manual teammate model switching (0.1.7). |
| 24 | [bricika/dsh-quota-dashboard](https://github.com/bricika/dsh-quota-dashboard) | 1 | 2026-11-11 | 2026-12-19 | DeepSeek Harness 额度悬浮面板：DeepSeek 余额与用量、OpenCode Go 额度、GLM、MiMo |
| 25 | [cariousWhite/dsh-ctx-lod](https://github.com/cariousWhite/dsh-ctx-lod) | 1 | 2026-12-15 | 2026-12-19 | Lossless LOD context management plugin for DeepSeek Harness: layered archives, ctx_recall, and cache-friendly prebaking. |
| 26 | [diyun7e7q/dsh-pixel-tides](https://github.com/diyun7e7q/dsh-pixel-tides) | 1 | 2026-12-19 | 2026-12-19 | Pixel astronomy theme plugin for DeepSeek Harness: Dawn / Dusk / Midnight themes, 88 IAU constellations daily star &amp; local Chinese calendar fortune engine, Ark Pixel font, and interactive pixel whale. |
| 27 | [Dynesshely/Deepseek-Harness-Plus](https://github.com/Dynesshely/Deepseek-Harness-Plus) | 1 | 2026-12-19 | 2026-12-19 | A monorepo for self-developed DeepSeek Harness plugins: WakaTime tracking, Portara route insights, session alerts, /btw side threads, draggable files, and long-running convergence checks. |
| 28 | [Firestar-S/dsh-slot-agents](https://github.com/Firestar-S/dsh-slot-agents) | 1 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 多智能体协作插件 · Reusable agent teams with isolated role contexts, independent reviews and persistent task history. |
| 29 | [fubaobei73-tech/dsh-advisor](https://github.com/fubaobei73-tech/dsh-advisor) | 1 | 2026-12-12 | 2026-12-19 | 给 DeepSeek Harness 的只读观察副驾：独立子代理读会话摘要，几秒内回答“现在到哪了、有没有问题、下一步做什么”，不打断主任务、不占主会话 token。 |
| 30 | [gaiyinxiarui/dsh-codex-persistent](https://github.com/gaiyinxiarui/dsh-codex-persistent) | 1 | 2026-12-19 | 2026-12-19 | Unofficial Codex-style mode for DeepSeek Harness: full-access preset, operating protocol, and persistent goals with a wall-clock budget. |
| 31 | [gmzybzc/dsh-memory-briefing](https://github.com/gmzybzc/dsh-memory-briefing) | 1 | 2026-12-12 | 2026-12-19 | DSH 插件：每个会话把记忆简报（最近变更 + 上轮状态 + 与该工作区相关的 top-3 结论）注入系统提示 |
| 32 | [hekaihua666/dsh-prompt-assistant](https://github.com/hekaihua666/dsh-prompt-assistant) | 1 | 2026-12-19 | 2026-12-19 | DSH 输入框补全插件：回答后预测下一句、匹配会话历史、停顿后续写；从当前 Harness 配置读取提供方和模型 / Prompt autocomplete for DeepSeek Harness |
| 33 | [HuangWeiLong-dot/dsh-workflow-atlas](https://github.com/HuangWeiLong-dot/dsh-workflow-atlas) | 1 | 2026-12-19 | 2026-12-19 | Workflow Atlas: stage-gated Manager–Planner–Worker workflow plugin for DeepSeek Harness (DSH) |
| 34 | [idealclover/dsh-session-title-studio](https://github.com/idealclover/dsh-session-title-studio) | 1 | 2026-10-24 | 2026-12-19 | 会话标题工坊 · 支持 DeepSeek Harness 0.3 / 0.2。批量整理旧对话，话题变化时自动更新标题，默认保留手动命名。Retitle chats in bulk and refresh titles as topics change. Custom prompts, emoji and a separate title model. |
| 35 | [iguowz/dsh-autotest](https://github.com/iguowz/dsh-autotest) | 1 | 2026-12-17 | 2026-12-19 | 面向 DSH/LLM 与测试工程师的多通道 UI 自动化插件，统一 Android ADB、Web Playwright、WebView CDP 的目标发现、观察、查询、受控操作、断言、用例执行与证据产出 |
| 36 | [Junge859/dsh-netease-theme](https://github.com/Junge859/dsh-netease-theme) | 1 | 2026-12-19 | 2026-12-19 | 网易云光影主题：播放网易云音乐时按专辑封面取色生成流动光影背景的 DeepSeek Harness 插件 |
| 37 | [liu2-nimi/dsh-screen-reader](https://github.com/liu2-nimi/dsh-screen-reader) | 1 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin: read the Windows desktop as text with the built-in local OCR engine (screen_read / screen_windows). No network, no model calls per run. |
| 38 | [LiuFeng2026/little-whale-memory](https://github.com/LiuFeng2026/little-whale-memory) | 1 | 2026-12-19 | 2026-12-19 | 本项目是专门为小鲸鱼搭建的四层记忆框架，非插件，所以不会有记忆插件类的全局生效导致记忆混乱、每轮注入消耗大、插件一崩全完蛋等问题，小黑盒B站累计12W+播放，反馈问题基本都已修复，目前已迭代至2.0.2版本，欢迎提交issues~ |
| 39 | [moretoil/dsh_freehand](https://github.com/moretoil/dsh_freehand) | 1 | 2026-12-18 | 2026-12-19 | FreeHand-style minimal coding agent harness plugin for DeepSeek Harness (DSH) |
| 40 | [nakinashi/dsh-mikan](https://github.com/nakinashi/dsh-mikan) | 1 | 2026-12-18 | 2026-12-19 | 追番助手 — DeepSeek Harness 的追番与媒体库插件 |
| 41 | [newstonnate-png/dsh-socratic-prompt-enhance](https://github.com/newstonnate-png/dsh-socratic-prompt-enhance) | 1 | 2026-11-05 | 2026-12-19 | Socratic prompt enhancement for DeepSeek Harness (DSH): ask up to three questions, then rewrite a composer draft into an actionable prompt. |
| 42 | [OIPQT/dsh-usage-ledger](https://github.com/OIPQT/dsh-usage-ledger) | 1 | 2026-12-19 | 2026-12-19 | 可以查看你在DSH的每一个工作界面的token花费的money花费 |
| 43 | [orca-not-a-whale/dsh-ops-rc4-compat](https://github.com/orca-not-a-whale/dsh-ops-rc4-compat) | 1 | 2026-12-19 | 2026-12-19 | DSH 0.3.0-rc.4 的 dsh-ops 兼容补丁：0.5.9 已在 GitHub Release 修好但 npm latest 还是 0.5.8 —— 一键从 Release 装 0.5.9（含 SHA256 校验）。国人开发 · 持续更新中（不是最终版）。 |
| 44 | [Piean/dsh-workspace-tools](https://github.com/Piean/dsh-workspace-tools) | 1 | 2026-12-19 | 2026-12-19 | DSH工作区工具插件 |
| 45 | [qianzuibugui/dsh-freecad-plugin](https://github.com/qianzuibugui/dsh-freecad-plugin) | 1 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 插件，让 AI 直接驱动本机 FreeCAD：20 个工具覆盖 GUI 线程 Python、视口截图、几何体检、GLB/STEP/STL/3MF 导出、后台任务、对象增删改查、快照回滚、CalculiX FEM 与零件库。需 FreeCADMCP addon 在运行 |
| 46 | [really530/dsh-pet-night-sky](https://github.com/really530/dsh-pet-night-sky) | 1 | 2026-12-19 | 2026-12-19 | Night-sky girl desktop pet for DeepSeek Harness: 35 illustrated poses, desktop mode on by default with a transparent always-on-top window; turn it off for the in-page pet. Looks best in dark mode. \| DSH 星夜少女桌宠：35 张姿态图，默认桌面模式，关闭后回到 DSH 页面内桌宠，暗黑模式下效果更好。 |
| 47 | [shizuki-mio/dsh-saturn-ctf](https://github.com/shizuki-mio/dsh-saturn-ctf) | 1 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin: dispatch CTF and pentest requests to the local Saturn runtime (ctf@1). |
| 48 | [Sleeping-EN/dsh-whale-soulheart](https://github.com/Sleeping-EN/dsh-whale-soulheart) | 1 | 2026-12-19 | 2026-12-19 | 让 AI 拥有自己的时间、记忆与日常。Soulheart 是面向 DeepSeek Harness 的开源陪伴连续性插件，提供独立文档模式与 DSH 原生插件模式，尊重用户的数据自主权与最终授权。 Give AI its own time, memory, and daily life. Soulheart is an open-source continuity and companion plugin for DeepSeek Harness, with standalone document and native plugin modes—built around user data ownership and explicit consent. |
| 49 | [so1lab/dsh-pet-so1-interactions](https://github.com/so1lab/dsh-pet-so1-interactions) | 1 | 2026-12-19 | 2026-12-19 | SO1 Interactions for dsh-pet · 桌面趣味交互扩展。让你的桌宠真正参与桌面上发生的事情。感知鼠标、文件、窗口和 QQ 消息，保留原有角色与性格，自由搭配玩法、动作和台词。原项目 so1_dafeiyu。 |
| 50 | [teletes/dsh-plan-assistant](https://github.com/teletes/dsh-plan-assistant) | 1 | 2026-12-19 | 2026-12-19 | dsh-plan-assistant |
| 51 | [TuThinner/dsh-github-connect](https://github.com/TuThinner/dsh-github-connect) | 1 | 2026-11-01 | 2026-12-19 | Connect GitHub from DeepSeek Harness (DSH) with browser authorization. The token stays in the local DSH credential store. |
| 52 | [xiyu452/dsh-paper-kb](https://github.com/xiyu452/dsh-paper-kb) | 1 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 插件：把论文雷达 paper-radar 的推荐沉淀为带独立工作区的本地知识库（SQLite FTS5 检索、全文节选、人工标注） |
| 53 | [yuanmaster-long/bubble-isle](https://github.com/yuanmaster-long/bubble-isle) | 1 | 2026-12-16 | 2026-12-19 | 泡泡屿 · Multi-model group chat for Android and desktop. Custom personas, separate conversation histories, activity controls and an offline demo. |
| 54 | [yunmeng07/dsh-audio-converter](https://github.com/yunmeng07/dsh-audio-converter) | 1 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: decrypt and convert encrypted audio from QQ Music, NetEase Cloud Music, Kugou Music, and Kuwo Music to MP3/FLAC/WAV/M4A/OGG; batch conversion, full-decode verification, in-app preview, and an agent tool. |
| 55 | [yuzhme/dshPop-up](https://github.com/yuzhme/dshPop-up) | 1 | 2026-12-18 | 2026-12-19 | DSH @ 弹窗优化插件 ：在 DeepSeek Harness 的输入框键入 @，查找文件、对话、插件并把引用插入草稿。 |
| 56 | [yzl46/dsh-updream](https://github.com/yzl46/dsh-updream) | 1 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 插件：将 Updream 全模态创作平台接入 DSH，含 CLI 工具、积分桌宠挂件与多平台 provider |
| 57 | [zhirai-tech/ai-short-drama-agent](https://github.com/zhirai-tech/ai-short-drama-agent) | 1 | 2026-10-03 | 2026-12-19 | DeepSeek Harness plugin with six agent presets for AI short-drama production: director, writer, artist, voice actor, music composer and editor. |
| 58 | [Zmdxhb-23/dsh-capability-bridge](https://github.com/Zmdxhb-23/dsh-capability-bridge) | 1 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 能力桥接插件：为缺少识图等能力的模型配置备用模型与 API，自动/强制调用完成图像识别等任务。A DSH plugin that bridges missing capabilities (e.g. vision) by calling a configured fallback model/API. |
| 59 | [znnnnc/dsh-ab](https://github.com/znnnnc/dsh-ab) | 1 | 2026-12-18 | 2026-12-19 | A/B compare your agent skills, prompts and configs locally: same tasks, pass rate / time / tokens / cost in one card. |
| 60 | [1501343347/dsh-wechat-analysis](https://github.com/1501343347/dsh-wechat-analysis) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin: distills WeChat group chat logs into Chinese HTML reports and PNG long images. |
| 61 | [1chuxian1/embedded-agent-dsh](https://github.com/1chuxian1/embedded-agent-dsh) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin: 23 embedded AI development and debugging skills from embedded-agent |
| 62 | [1sadjlk/ai-auto-cropper-mcp](https://github.com/1sadjlk/ai-auto-cropper-mcp) | 0 | 2026-12-18 | 2026-12-18 | Free remote MCP server &amp; local web tools to split album scans and trim photo borders. |
| 63 | [222Cube/videokit](https://github.com/222Cube/videokit) | 0 | 2026-12-19 | 2026-12-19 | Low-fi, unofficial take on two OpenAI GPT-6.3 Astra signatures — joint video frames + native audio tokens: dHash keyframes, tracking/OCR, 50 ms audio features, token-lean digest. |
| 64 | [2321295580/dsh-today-taskboard](https://github.com/2321295580/dsh-today-taskboard) | 0 | 2026-12-19 | 2026-12-19 | A draggable DeepSeek Harness taskboard with calendar, reminders, session delivery, reports, and token-cost estimates. |
| 65 | [2389006038/dsh-mode-studio](https://github.com/2389006038/dsh-mode-studio) | 0 | 2026-12-19 | 2026-12-19 | Agent 模式工作室：为 DeepSeek Harness (DSH) 创建可持久保存的 Agent 模式，并按模式精细开关工具以节省上下文。 |
| 66 | [2kiss/dsh-browser-search](https://github.com/2kiss/dsh-browser-search) | 0 | 2026-12-19 | 2026-12-19 | Google search and page screenshots for DeepSeek Harness on Windows, in installed Firefox or Microsoft Edge. |
| 67 | [545648/dsh-creative-studio](https://github.com/545648/dsh-creative-studio) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness ?????????? - ????????:??/?????????WSA ?????22 ????????????? |
| 68 | [846449680-arch/dsh-purge](https://github.com/846449680-arch/dsh-purge) | 0 | 2026-12-19 | 2026-12-19 | dsh-purge Community 1.8.16 · 846449680 定制版 · QQ群 479049569 |
| 69 | [aA111111aa28/nightvoyage](https://github.com/aA111111aa28/nightvoyage) | 0 | 2026-12-19 | 2026-12-19 | 夜航 · 世界书：给 AI 装一个会记事、懂关系、能回放的海马体。空间记忆引擎 + DSH 插件 + Windows 桌面端 + Android 应用 + 世界书网站，全部开源。 |
| 70 | [addozhang/dsh-swarm](https://github.com/addozhang/dsh-swarm) | 0 | 2026-12-19 | 2026-12-19 | Multi-harness Super-Agent Hub, ACP/RPC orchestrator, and real-time Swarm Dashboard plugin for DeepSeek Harness (dsh) |
| 71 | [afnath-ahamed/dsh-session-delete-trash](https://github.com/afnath-ahamed/dsh-session-delete-trash) | 0 | 2026-12-19 | 2026-12-19 | Delete DeepSeek Harness sessions safely — recoverable trash, undo, and verified permanent delete. |
| 72 | [agentic-os-labs/dsh-metasearch](https://github.com/agentic-os-labs/dsh-metasearch) | 0 | 2026-12-18 | 2026-12-19 | Backend-agnostic metasearch provider for DeepSeek Harness (native web_search) |
| 73 | [ahmedshahmy/dsh-off-peak-lock](https://github.com/ahmedshahmy/dsh-off-peak-lock) | 0 | 2026-12-18 | 2026-12-19 | Off-peak lock — a DeepSeek Harness plugin that warns and asks for confirmation before DeepSeek prompts run during peak hours. |
| 74 | [anilk001/akay-trade-offers-mcp](https://github.com/anilk001/akay-trade-offers-mcp) | 0 | 2026-12-19 | 2026-12-19 | Public MCP connector &amp; DeepSeek Harness wrapper for Akay Trade Offers (https://mcp.akay.ie/mcp) — live B2B wholesale spirits, wine, beer &amp; FMCG catalogue |
| 75 | [Answeer511/dsh-sandbox-pty-fix](https://github.com/Answeer511/dsh-sandbox-pty-fix) | 0 | 2026-12-19 | 2026-12-19 | 修复 Windows 受限沙箱模式下持久 pwsh 终端启动失败的问题 |
| 76 | [anwesc/dsh-glassgate](https://github.com/anwesc/dsh-glassgate) | 0 | 2026-12-19 | 2026-12-19 | DSH 的玻璃网关：发送前可见逐项脱敏 + 出网自动兜底脱敏与还原（glassbox + privacy-gateway 合并） |
| 77 | [as272936901/dsh-pypdf](https://github.com/as272936901/dsh-pypdf) | 0 | 2026-12-19 | 2026-12-19 | DSH Python PDF 插件：pypdf_info / pypdf_extract_text / pypdf_extract_images / pypdf_render_page |
| 78 | [Asti-Z/dsh-plugins](https://github.com/Asti-Z/dsh-plugins) | 0 | 2026-12-19 | 2026-12-19 | Open-source plugins for DeepSeek Harness (DSH). 目前包含 dsh-memory-bank。 |
| 79 | [atri3629635455-maker/dsh-shorekeeper-boot](https://github.com/atri3629635455-maker/dsh-shorekeeper-boot) | 0 | 2026-12-18 | 2026-12-18 | Shorekeeper (守岸人) opening boot animation plugin for DeepSeek Harness Web GUI. |
| 80 | [Auka114514/dsh-bambu-studio](https://github.com/Auka114514/dsh-bambu-studio) | 0 | 2026-12-18 | 2026-12-19 | DeepSeek Harness 的 Bambu Studio（拓竹 Studio）智能体插件：环境探测、预设选择、后台切片、3MF 检查与桌面端交接。 |
| 81 | [Awesome-DSH-Mods/dsh-rea](https://github.com/Awesome-DSH-Mods/dsh-rea) | 0 | 2026-12-19 | 2026-12-19 | REA (Reverse Engineer Anything) for DeepSeek Harness — pinned rea-agents 7.2.0, all tools, skill, workflows, CLI, and provider diagnostics |
| 82 | [Awesome-DSH-Mods/dsh-web-exa](https://github.com/Awesome-DSH-Mods/dsh-web-exa) | 0 | 2026-12-19 | 2026-12-19 | Exa-backed web search and web fetch providers for DeepSeek Harness, with EXA_API_KEY managed from the plugin settings card. |
| 83 | [AXTUT/dsh-completion-check](https://github.com/AXTUT/dsh-completion-check) | 0 | 2026-12-19 | 2026-12-19 | 结束检查：在 DeepSeek Harness 当前会话收尾时复核遗漏，按需提示原智能体补做一次。默认关闭。 |
| 84 | [BLD-design/dsh-scoped-browser-assistant](https://github.com/BLD-design/dsh-scoped-browser-assistant) | 0 | 2026-12-19 | 2026-12-19 | Experimental DeepSeek Harness plugin for scoped browser reading and guarded interaction with explicit user authorization. |
| 85 | [blkot/dsh-open-universe](https://github.com/blkot/dsh-open-universe) | 0 | 2026-12-18 | 2026-12-19 | DSH 年度宇宙 · 在 DeepSeek Harness 右侧栏探索年度模型偏好、Token 用量和成就卡包 |
| 86 | [BylethCN/dsh-window-controls](https://github.com/BylethCN/dsh-window-controls) | 0 | 2026-12-19 | 2026-12-19 | Window size, position, presets and remembered geometry for DeepSeek Harness Desktop on Windows. |
| 87 | [Canghaixiao666/dsh-schedule-follow](https://github.com/Canghaixiao666/dsh-schedule-follow) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin: keeps scheduled tasks following a conversation after dsh-session-rotate hands it over to a new session. |
| 88 | [ccr-wer/dsh-local-review-loop](https://github.com/ccr-wer/dsh-local-review-loop) | 0 | 2026-12-15 | 2026-12-19 | DSH 插件：本地模型执行、当前会话模型验收的闭环（Ollama / llama.cpp） |
| 89 | [ch565632/dsh-kun-lan-view](https://github.com/ch565632/dsh-kun-lan-view) | 0 | 2026-12-19 | 2026-12-19 | 鲲的小剧场 — DeepSeek Harness 的二次元桌宠插件：鲲（妈妈）与小澜（女儿）。吃饭/换衣服/工作/记笔记 + 聊天。 |
| 90 | [chendb888/dsh-application-blueprint-library](https://github.com/chendb888/dsh-application-blueprint-library) | 0 | 2026-12-17 | 2026-12-19 | DSH 图纸库：按玩法、引擎和六维评分挑选可复验游戏图纸；把任务、文件范围和验收标准导入看板，供 AI 按任务开发。 |
| 91 | [ChenXu0214/dsh-taskbell](https://github.com/ChenXu0214/dsh-taskbell) | 0 | 2026-12-19 | 2026-12-19 | A DeepSeek Harness plugin that rings when a long task finishes or needs your attention. |
| 92 | [cherrchen/dsh-ear](https://github.com/cherrchen/dsh-ear) | 0 | 2026-12-11 | 2026-12-19 | 把 Codex、Claude Code、Devin、OpenCode 等外部智能体接入 DeepSeek Harness，支持原生会话、模型选择、工具桥接与 MCP 集成。 / Run Codex, Claude Code, Devin, OpenCode and other external agents inside DeepSeek Harness with native sessions, model selection, tool bridging, and MCP integration. |
| 93 | [ChimeSky/dsh-model-compat](https://github.com/ChimeSky/dsh-model-compat) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness (DSH) Host plugin fixing Gemini Helium (gemini-helium) thinkingLevel compatibility on Vertex AI &amp; Google AI Studio (eliminates thinkingBudget HTTP 400). \| DSH 模型协议兼容插件，修复 Gemini Helium 五档思考等级。 |
| 94 | [chosenecho/dsh-local-dictation](https://github.com/chosenecho/dsh-local-dictation) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 本地听写插件 · 实时中英文语音输入，停止后由当前会话模型统一整理。Local X-ASR dictation for Windows. |
| 95 | [christinemal721-spec/white-for-dsh](https://github.com/christinemal721-spec/white-for-dsh) | 0 | 2026-12-19 | 2026-12-19 | Bring the DS-WHITE chat frontend into DeepSeek Harness as a sidebar panel, with DSH model access, themes and appearance controls. |
| 96 | [chxiank/kairo-ai](https://github.com/chxiank/kairo-ai) | 0 | 2026-12-19 | 2026-12-19 | 开罗AI：把 DeepSeek Harness 的 agent 团队变成一间会呼吸的像素办公室。Kairo AI – a cozy pixel-office plugin for DeepSeek Harness. |
| 97 | [CoffeeSociaty/dsh-kling-ai](https://github.com/CoffeeSociaty/dsh-kling-ai) | 0 | 2026-12-19 | 2026-12-19 | 可灵 AI（Kling AI）国内版社区插件，支持在 DeepSeek Harness 中生成图片、视频和音频。 |
| 98 | [D0man-0/dsh-plugin-background-console](https://github.com/D0man-0/dsh-plugin-background-console) | 0 | 2026-12-19 | 2026-12-19 | One floating window per background job in DeepSeek Harness, with the full streamed output and a remembered layout per chat. |
| 99 | [D0man-0/dsh-plugin-deferred-prompts](https://github.com/D0man-0/dsh-plugin-deferred-prompts) | 0 | 2026-12-19 | 2026-12-19 | Keep prompts you do not want to forget in a floating window inside DeepSeek Harness and send any of them to the current chat with one click, with / command, skill, and @ reference suggestions. |
| 100 | [D0man-0/dsh-plugin-mcp-gate](https://github.com/D0man-0/dsh-plugin-mcp-gate) | 0 | 2026-12-19 | 2026-12-19 | Per-chat tool gating for DeepSeek Harness: hides configured tool sets and starts MCP servers only while a chat needs them. |
| 101 | [D0man-0/dsh-plugin-subagent-windows](https://github.com/D0man-0/dsh-plugin-subagent-windows) | 0 | 2026-12-19 | 2026-12-19 | Subagent chat windows for DeepSeek Harness: open subagent conversations in floating in-app windows, with a remembered layout per chat. |
| 102 | [D0man-0/dsh-plugin-system-monitor](https://github.com/D0man-0/dsh-plugin-system-monitor) | 0 | 2026-11-29 | 2026-12-19 | Live CPU, GPU, memory, network, and disk load for DeepSeek Harness in the composer dock: adaptive readings, detail panel, Windows and Linux. |
| 103 | [DamonYanglong/mistcedar](https://github.com/DamonYanglong/mistcedar) | 0 | 2026-03-12 | 2026-12-19 | 雾杉 · MistCedar \| 用本地 Markdown 保存偏好、纠正和经验，让 DeepSeek Harness、Claude Code 和 Codex 共用跨会话记忆。 |
| 104 | [Delures/dsh-wake-gate](https://github.com/Delures/dsh-wake-gate) | 0 | 2026-12-18 | 2026-12-19 | Auto-backgrounds long shell commands and wakes an idle DeepSeek Harness session when a background job or subagent finishes — batched, rate-limited, compact notices, settings page in DSH. |
| 105 | [DevourerM/Deepseek-harness-issue-list](https://github.com/DevourerM/Deepseek-harness-issue-list) | 0 | 2026-12-19 | 2026-12-19 | 为dsh提供创建和标记issue的功能，让agent的工作有迹可循 |
| 106 | [dinhdev666/dsh-game-studio](https://github.com/dinhdev666/dsh-game-studio) | 0 | 2026-12-19 | 2026-12-19 | AI-assisted game development studio for DeepSeek Harness, combining adaptable studio workflows and native DSH guardrails with a foundation for independent features. |
| 107 | [DrizzleGig/agent-rolecast](https://github.com/DrizzleGig/agent-rolecast) | 0 | 2026-12-18 | 2026-12-19 | 独立的 Codex 与 DSH 分工面板。逐项确认人设、模型、交接权限和预算，核对回执与用量。 |
| 108 | [duzuochaba/dsh-ai-usage](https://github.com/duzuochaba/dsh-ai-usage) | 0 | 2026-12-19 | 2026-12-19 | 用度分析：把 AI 用量拆到会话 / 项目 / 时段，算清花了多少、该先省哪儿。AI usage &amp; cost analytics for DeepSeek Harness. |
| 109 | [duzuochaba/dsh-github-board](https://github.com/duzuochaba/dsh-github-board) | 0 | 2026-12-19 | 2026-12-19 | 开源看板：在 DSH 主界面看 GitHub 仓库数据、14 天浏览/克隆，发布前先确认再发 Release。A GitHub repository board for DeepSeek Harness. |
| 110 | [duzuochaba/dsh-mermaid-doc](https://github.com/duzuochaba/dsh-mermaid-doc) | 0 | 2026-12-19 | 2026-12-19 | Mermaid 图：在 DSH 文档预览里把 mermaid 代码块直接画成图。Mermaid diagrams in DeepSeek Harness Markdown previews. |
| 111 | [duzuochaba/dsh-notes-kit](https://github.com/duzuochaba/dsh-notes-kit) | 0 | 2026-12-19 | 2026-12-19 | 笔记：DSH 右栏 / 浮窗随手记，本机搜索 + 中英翻译，一键发进当前对话。Local notes, search and translation for DeepSeek Harness. |
| 112 | [duzuochaba/dsh-skill-board](https://github.com/duzuochaba/dsh-skill-board) | 0 | 2026-12-19 | 2026-12-19 | 技能看板：看哪些技能真的被用起来、哪些文档从没被读过。Skill usage analytics for DeepSeek Harness. |
| 113 | [dwinidk/weibai-local](https://github.com/dwinidk/weibai-local) | 0 | 2026-12-19 | 2026-12-19 | 未白本地版：本地优先的待办与笔记桌面应用，以及 DeepSeek Harness 插件。 |
| 114 | [Earchaut/dsh-peak-send-button](https://github.com/Earchaut/dsh-peak-send-button) | 0 | 2026-12-19 | 2026-12-19 | 根据 DeepSeek 峰谷时段定价规则，为 Harness Web UI 输入框的发送按钮重新着色。 |
| 115 | [Earchaut/dsh-steer-send-button](https://github.com/Earchaut/dsh-steer-send-button) | 0 | 2026-12-19 | 2026-12-19 | 在 Harness Web UI 输入框中用 Cmd/Ctrl+Enter 插入换行，并提供独立的插话发送按钮。 |
| 116 | [eba-boop/dsh-error-autofix](https://github.com/eba-boop/dsh-error-autofix) | 0 | 2026-12-18 | 2026-12-19 | DeepSeek Harness（DSH）插件：对话因报错终止时自动新建「报错检修」会话，分析根因并执行或给出最小修复。 / Auto-opens a repair session when a DSH turn fails, diagnoses the root cause and applies a minimal rollback-safe fix. |
| 117 | [eba-boop/dsh-plugin-vuln-hunter](https://github.com/eba-boop/dsh-plugin-vuln-hunter) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin + zero-dependency CLI: OSV/EPSS/KEV vulnerability lookup, manifest &amp; lockfile scan, safe fix, SARIF &amp; CI gate, and authorized non-intrusive asset inventory with fingerprint OSV checks, exposure risk, EOL checks and HTML report card. |
| 118 | [erkanguven/dsh-magpie](https://github.com/erkanguven/dsh-magpie) | 0 | 2026-12-10 | 2026-12-19 | \[Patched Fork\] dsh-magpie with Linux/Docker headless engine, reverse-proxy &amp; auto-sync fixes (for deepseek-harness-docker) |
| 119 | [ershisiqiaomingyue/dsh-running-status](https://github.com/ershisiqiaomingyue/dsh-running-status) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 桌面端插件：把「深度求索中」固定到输入框上方，并把前面的图标换成圆点。 |
| 120 | [Estrella081211/dsh-session-courier](https://github.com/Estrella081211/dsh-session-courier) | 0 | 2026-12-19 | 2026-12-19 | Cross-session collaboration for DeepSeek Harness: a lead assigns tasks to other conversations in one window workers report back and wake-ups can wait for your approval. |
| 121 | [exa160/dsh-dial-connector](https://github.com/exa160/dsh-dial-connector) | 0 | 2026-12-18 | 2026-12-19 | Dial desk companion for DeepSeek Harness: pair a dial device (M5Dial, SuperDial) over the LAN, then show the session list, one session's live detail and token usage on its screen. |
| 122 | [fairy1202/dsh-voice-prompts](https://github.com/fairy1202/dsh-voice-prompts) | 0 | 2026-12-19 | 2026-12-19 | Spoken alerts for pending questions and completed tasks in DeepSeek Harness. |
| 123 | [fantasone668-crypto/dsh-agy-native](https://github.com/fantasone668-crypto/dsh-agy-native) | 0 | 2026-12-17 | 2026-12-19 | Multi-agent orchestration and a Swarm board for DeepSeek Harness (DSH) 0.3. |
| 124 | [fanyue-zeng/dsh-session-toolkit](https://github.com/fanyue-zeng/dsh-session-toolkit) | 0 | 2026-12-19 | 2026-12-19 | DSH 会话工具箱：会话回收站、移动工作区、多格式导出、批量管理（DeepSeek Harness 插件） |
| 125 | [FearlessSong/dsh-model-hierarchy](https://github.com/FearlessSong/dsh-model-hierarchy) | 0 | 2026-12-19 | 2026-12-19 | 在 DSH 输入框的模型菜单里按来源选择模型：先选来源，再选模型。 |
| 126 | [feverZHONG/dsh-preset-chat-lite](https://github.com/feverZHONG/dsh-preset-chat-lite) | 0 | 2026-12-19 | 2026-12-19 | DSH 会话预设类声明包：添加「精简版聊天」Agent 预设，只保留纯对话与上下文压缩，不提供联网或其他工具；v2.0.0 · 适配 DSH 0.3.0-rc.4 |
| 127 | [ffmu1/dsh-heartfelt](https://github.com/ffmu1/dsh-heartfelt) | 0 | 2026-12-19 | 2026-12-19 | A playful, responsive inner-voice panel for the DeepSeek Harness right sidebar. |
| 128 | [FireflyF09/dsh-connection-banner](https://github.com/FireflyF09/dsh-connection-banner) | 0 | 2026-12-19 | 2026-12-19 | Mobile connection status banner and reconnect action for DeepSeek Harness Web. |
| 129 | [FireflyF09/dsh-mobile-experience](https://github.com/FireflyF09/dsh-mobile-experience) | 0 | 2026-12-19 | 2026-12-19 | Mobile experience suite for DeepSeek Harness Web: connection status, terminal keybar, viewport keyboard baseline. |
| 130 | [FireflyF09/dsh-terminal-keybar](https://github.com/FireflyF09/dsh-terminal-keybar) | 0 | 2026-12-19 | 2026-12-19 | Mobile SSH-style terminal shortcut key bar for DeepSeek Harness Web. |
| 131 | [Flame-creator01/dsh-prompt-improver](https://github.com/Flame-creator01/dsh-prompt-improver) | 0 | 2026-12-18 | 2026-12-19 | ✨ DeepSeek Harness（DSH）提示词优化插件，利用当前会话模型一键优化提示词。内置提示词工程知识库，支持 8 种改写模式、3 档优化强度、原文对比与一键撤销，无需额外配置 API Key。✨ A one-click prompt optimizer for DeepSeek Harness (DSH), featuring 8 rewriting modes, 3 intensity levels, a built-in prompt engineering knowledge base, side-by-side comparisons, and undo support. No extra API key required. |
| 132 | [Franz-hermann/dsh-team-trace](https://github.com/Franz-hermann/dsh-team-trace) | 0 | 2026-12-19 | 2026-12-19 | 把一次 Agent Teams 运行导出为可复盘的 Team Run Trace：原生 JSONL、OpenTelemetry GenAI 投影、汇总 JSON 与 Markdown 报告。Export an Agent Teams run as a reviewable trace (JSONL, OTel GenAI, Markdown). |
| 133 | [FYZB2020/dsh-session-revisit](https://github.com/FYZB2020/dsh-session-revisit) | 0 | 2026-12-19 | 2026-12-19 | Recent, back and forward navigation for DeepSeek Harness sessions: jump to the latest or earliest conversation, search recent sessions, and retrace your steps. · 给 DeepSeek Harness 会话标题栏加上「最近 / 返回 / 前进」。 |
| 134 | [Ganyvnanoaa09-0906/dsh-tool-bridge](https://github.com/Ganyvnanoaa09-0906/dsh-tool-bridge) | 0 | 2026-12-19 | 2026-12-19 | Cross-session messaging + TTL compute-resource leases for DeepSeek Harness: wake a peer session with a real message, read its reply, lock shared resources so heavy jobs do not collide. |
| 135 | [gaolvsuan/dsh-fold-failed](https://github.com/gaolvsuan/dsh-fold-failed) | 0 | 2026-12-19 | 2026-12-19 | Fold sections, replies, tool calls and interrupted turns in DeepSeek Harness. |
| 136 | [gaolvsuan/dsh-sidebar-batch-delete](https://github.com/gaolvsuan/dsh-sidebar-batch-delete) | 0 | 2026-12-19 | 2026-12-19 | Select and delete multiple DeepSeek Harness conversations from the sidebar with confirmation and status checks. |
| 137 | [gaolvsuan/dsh-sidebar-font](https://github.com/gaolvsuan/dsh-sidebar-font) | 0 | 2026-11-24 | 2026-12-19 | Scales the DeepSeek Harness sidebar text, row heights and icons together. |
| 138 | [GHTockey/dsh-hard-delete-session](https://github.com/GHTockey/dsh-hard-delete-session) | 0 | 2026-12-19 | 2026-12-19 | Permanently delete DeepSeek Harness Web sessions from the sidebar, including loaded sessions. |
| 139 | [glentao-dev/dsh-cli-connector](https://github.com/glentao-dev/dsh-cli-connector) | 0 | 2026-12-19 | 2026-12-19 | CLI Connector for DeepSeek Harness: browse local command wrappers from ~/.dsh/bin in the sidebar, inspect forwarding targets, run configured health checks and copy commands. |
| 140 | [glentao-dev/dsh-gongcheng-suanliang](https://github.com/glentao-dev/dsh-gongcheng-suanliang) | 0 | 2026-12-19 | 2026-12-19 | Construction cost estimation skill bundle for DeepSeek Harness: evidence-traced takeoff, quota consumption, market prices and bid checks. |
| 141 | [GreyRaphael/dsh-auth](https://github.com/GreyRaphael/dsh-auth) | 0 | 2026-12-19 | 2026-12-19 | Single-password remote access gate for DeepSeek Harness (DSH 0.3+) with localhost bypass, WebUI password &amp; allowed-host management, and 7-day cross-restart sessions. 面向 DeepSeek Harness（DSH 0.3+）的极简单密码远程访问保护插件：本机免密直通、WebUI 热配置密码与白名单、跨重启持久登录。 |
| 142 | [gugewang76-ops/dsh-celllens](https://github.com/gugewang76-ops/dsh-celllens) | 0 | 2026-12-19 | 2026-12-19 | 蛋白在哪里 · DeepSeek Harness 人类细胞系表达与亚细胞定位查询、比较和 Human Protein Atlas 显微图核验 |
| 143 | [gugewang76-ops/dsh-flowlens](https://github.com/gugewang76-ops/dsh-flowlens) | 0 | 2026-12-19 | 2026-12-19 | 流式实验助手 · FlowLens for DeepSeek Harness. Design flow cytometry panels, plan controls, review FCS files locally and track antibody lots. |
| 144 | [gugewang76-ops/dsh-mousehome](https://github.com/gugewang76-ops/dsh-mousehome) | 0 | 2026-12-19 | 2026-12-19 | 实验小鼠之家 · MouseHome for DeepSeek Harness — 小鼠品系与文献检索、官方核价、询价预算和常规资源估算。 |
| 145 | [gugewang76-ops/dsh-paperlens](https://github.com/gugewang76-ops/dsh-paperlens) | 0 | 2026-12-19 | 2026-12-19 | 论文核查助手 · DeepSeek Harness Web 插件，在浏览器中核对重复数据、图片局部重合、图号与结论方向。 |
| 146 | [gugewang76-ops/dsh-reagentlens](https://github.com/gugewang76-ops/dsh-reagentlens) | 0 | 2026-12-19 | 2026-12-19 | 试剂仓库 · Reagent Warehouse — DeepSeek Harness 科研插件，查询抗体与试剂、核对文献证据并比较国内采购渠道。 |
| 147 | [hai9740/dsh-pitwall](https://github.com/hai9740/dsh-pitwall) | 0 | 2026-12-19 | 2026-12-19 | Session board for DeepSeek Harness: a floating board beside the session sidebar — who is running, who needs you, who failed, token usage and context pressure. |
| 148 | [HarmonicOdyssey/dsh-plugin-zhouyi](https://github.com/HarmonicOdyssey/dsh-plugin-zhouyi) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 周易铜钱解卦插件：三钱摇卦、离线白话卦爻辞、由当前会话模型仅依经文解读。 |
| 149 | [HarmonicOdyssey/zhouyi](https://github.com/HarmonicOdyssey/zhouyi) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 周易铜钱解卦插件：三钱摇卦、离线白话卦爻辞、由当前会话模型仅依经文解读。 |
| 150 | [Hatingone/dsh-ascii-cursor-trail](https://github.com/Hatingone/dsh-ascii-cursor-trail) | 0 | 2026-12-19 | 2026-12-19 | A click-through ASCII cursor trail plugin for DeepSeek Harness, with animated glyph flight and live size and opacity settings. |
| 151 | [hdxz-nb/dsh-radar](https://github.com/hdxz-nb/dsh-radar) | 0 | 2026-12-19 | 2026-12-19 | Repo-aware DeepSeek Harness plugin recommender: scan your stack, get five verified plugins and a shareable card. |
| 152 | [hectorchou/dsh-wish-mode](https://github.com/hectorchou/dsh-wish-mode) | 0 | 2026-12-19 | 2026-12-19 | Wish mode for DeepSeek Harness: one switch grants full host access, auto-approves tools, auto-answers questions, and keeps a goal running until delivery. MIT. |
| 153 | [holderlink/dsh-image-doctor](https://github.com/holderlink/dsh-image-doctor) | 0 | 2026-12-19 | 2026-12-19 | DSH plugin: check real alpha vs baked checkerboard backgrounds |
| 154 | [holderlink/dsh-text-doctor](https://github.com/holderlink/dsh-text-doctor) | 0 | 2026-12-19 | 2026-12-19 | DSH plugin: detect text encoding problems and mojibake |
| 155 | [HongWei-C/dsh-xiaoai-hub](https://github.com/HongWei-C/dsh-xiaoai-hub) | 0 | 2026-12-19 | 2026-12-19 | 小爱中枢：把小米小爱音箱的语音接入 DeepSeek Harness 会话，并通过面板查看与控制米家设备。 |
| 156 | [Huo-zai-feng-lang-li/dsh-chat-scroll-nav](https://github.com/Huo-zai-feng-lang-li/dsh-chat-scroll-nav) | 0 | 2026-12-19 | 2026-12-19 | Previous prompt and Next prompt navigation buttons for DeepSeek Harness chat, alongside the host Back to bottom control. |
| 157 | [hyx-cn/dsh-plugin-garmin-dashboard](https://github.com/hyx-cn/dsh-plugin-garmin-dashboard) | 0 | 2026-12-14 | 2026-12-19 | 只读查询佳明中国区手表数据，在DeepSeek Harness里显示步数、睡眠、心率、压力和近期活动。 |
| 158 | [Icms99/dsh-codex-progress](https://github.com/Icms99/dsh-codex-progress) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin that adds Codex-style concise progress commentary before and after tool calls. |
| 159 | [Icms99/dsh-loaded-skills](https://github.com/Icms99/dsh-loaded-skills) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin that shows which skills a session actually loaded, with counts and links to their source records. |
| 160 | [Icms99/dsh-local-extensions](https://github.com/Icms99/dsh-local-extensions) | 0 | 2026-12-19 | 2026-12-19 | Archived index for Icms99's standalone DeepSeek Harness plugin and skill repositories. |
| 161 | [intelfabs/dsh-image-text-select](https://github.com/intelfabs/dsh-image-text-select) | 0 | 2026-12-18 | 2026-12-19 | Local offline OCR text selection for DeepSeek Harness right-sidebar image previews |
| 162 | [InvisibleZero/dsh-gated-workflow](https://github.com/InvisibleZero/dsh-gated-workflow) | 0 | 2026-11-10 | 2026-12-19 | 给 DeepSeek Harness 的 Agent 工作流插件：四态状态机 + 程序级门禁 + 两层手册（human-in-the-loop） |
| 163 | [Iwen-source/deadline-debt-auditor](https://github.com/Iwen-source/deadline-debt-auditor) | 0 | 2026-12-19 | 2026-12-19 | Deterministic timeout &amp; retry budget auditor skill for Spring Cloud + Vue call chains |
| 164 | [Iwen-source/mock-reality-check](https://github.com/Iwen-source/mock-reality-check) | 0 | 2026-12-19 | 2026-12-19 | Deterministic Mock-Contract Drift &amp; Sandbox Micro-Mutation Test Auditor skill for Python and TypeScript (DSH / Claude Code / Codex / Antigravity) |
| 165 | [jeromekai/dsh-tools-access](https://github.com/jeromekai/dsh-tools-access) | 0 | 2026-12-18 | 2026-12-19 | Intent-based tool access control for DeepSeek Harness: per-turn tool allowlist, quota, high-risk approval and audit. |
| 166 | [JialeHao/dsh-built-in-browser](https://github.com/JialeHao/dsh-built-in-browser) | 0 | 2026-12-16 | 2026-12-19 | DeepSeek Harness桌面端内置浏览器插件，让 DSH自主操作右侧栏浏览器，支持网页导航、页面读取、输入与点击。 |
| 167 | [joshfeng/dsh-keep-awake](https://github.com/joshfeng/dsh-keep-awake) | 0 | 2026-12-19 | 2026-12-19 | Keep Windows awake while a DeepSeek Harness agent is running. |
| 168 | [joshfeng/dsh-qq-approval](https://github.com/joshfeng/dsh-qq-approval) | 0 | 2026-12-19 | 2026-12-19 | Forward DeepSeek Harness desktop approval requests to an allowlisted QQ user with approve/reject buttons. |
| 169 | [jscodev/dsh-turn-changes](https://github.com/jscodev/dsh-turn-changes) | 0 | 2026-12-19 | 2026-12-19 | Per-turn changed-file card for DeepSeek Harness (DSH): lists files this turn wrote, edited, or deleted — file tools and shell scripts, inside or outside the workspace — with line counts and unified diffs; cards restore from session history after a restart. |
| 170 | [JulyFai/dsh-universal-preview](https://github.com/JulyFai/dsh-universal-preview) | 0 | 2026-12-19 | 2026-12-19 | DSH 右侧栏全能预览：视频/音频流式播放，压缩包、字体、字幕、3D 模型、EPUB、TOML、Intel HEX、HEIC/AVIF/TIFF 等内置预览不支持的格式 |
| 171 | [JunKoProject/dsh-model-alias](https://github.com/JunKoProject/dsh-model-alias) | 0 | 2026-12-19 | 2026-12-19 | 一个只改显示名的趣味插件：给 DSH 里 DeepSeek 官方与官方 API 模型起自定义显示名，不涉及任何其他改动。 |
| 172 | [junliu3/Shoulders-of-Giants](https://github.com/junliu3/Shoulders-of-Giants) | 0 | 2026-12-19 | 2026-12-19 | 站在巨人的肩膀上 (Shoulders of Giants): check whether someone already built your idea before you build it. Claude Code / Codex skill, MCP server (shoulders-of-giants) and DeepSeek Harness plugin — 8 public sources in parallel. |
| 173 | [kaka-tao/dsh-games](https://github.com/kaka-tao/dsh-games) | 0 | 2026-12-19 | 2026-12-19 | 五子棋小游戏插件：和 DSH 里的 AI 网页下五子棋，支持聊天、心里话、表情包、悔棋与对局记录 |
| 174 | [kenaut/dsh-easybf](https://github.com/kenaut/dsh-easybf) | 0 | 2026-12-19 | 2026-12-19 | 为 DeepSeek Harness Web 界面提供 iOS 26 液态玻璃风格主题 |
| 175 | [kentjzhu/dsh-plugin-tongkuan](https://github.com/kentjzhu/dsh-plugin-tongkuan) | 0 | 2026-12-19 | 2026-12-19 | 同款 · YesThis — Offline tools and creative briefs for DeepSeek Harness |
| 176 | [kleinklein0824/dsh-huohou](https://github.com/kleinklein0824/dsh-huohou) | 0 | 2026-12-19 | 2026-12-19 | 火候 · 提示词精炼台：DeepSeek Harness 输入框里的双路线提示词精炼插件，先预览、确认后才写入输入框。 |
| 177 | [Kleon-KL/dsh-sc-telemetry](https://github.com/Kleon-KL/dsh-sc-telemetry) | 0 | 2026-12-19 | 2026-12-19 | Unofficial read-only Star Citizen telemetry plugin for DeepSeek Harness: live readouts, sidebar panel, alerts and local flight recap. Localhost only, no game input, no uploads. |
| 178 | [korosu/dsh-auto-resume](https://github.com/korosu/dsh-auto-resume) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin: auto-continue a failed chat or goal with a configurable fallback model chain, settings UI, and subagent support. |
| 179 | [KratosLee-6/dsh-ponytail](https://github.com/KratosLee-6/dsh-ponytail) | 0 | 2026-12-19 | 2026-12-19 | Ponytail lazy senior dev mode adapted for DeepSeek Harness (DSH): minimal-change prompt rules, /ponytail levels, and bundled review skills. Fork of DietrichGebert/ponytail (MIT). |
| 180 | [ksmengtian/DSHSketchUp2023](https://github.com/ksmengtian/DSHSketchUp2023) | 0 | 2026-12-19 | 2026-12-19 | DSHSketchUp2023 — DeepSeek Harness × SketchUp 2023 桥接插件：8 个 su_* 工具让 AI 直接建模、跑 Ruby、保存 .skp、截图；内置 su_kit 与 sketchup-modeling 技能。适配 DSH 0.3.0-rc.4。 |
| 181 | [Laitao-s/dsh-wushan-physics-plugin](https://github.com/Laitao-s/dsh-wushan-physics-plugin) | 0 | 2026-12-19 | 2026-12-19 | 物山吾行 · 物理模型建构工作台 — DSH 插件：从题目/截图出发，经预研、16 题设计前问题链、4 张工作台预稿与两阶段交付，生成可运行的 Three.js 物理互动课件。 |
| 182 | [Leesheng-999/dsh-tap-choice](https://github.com/Leesheng-999/dsh-tap-choice) | 0 | 2026-12-19 | 2026-12-19 | dsh-tap-choice |
| 183 | [LeoGoat2004/dsh-memorax-feishu-bridge](https://github.com/LeoGoat2004/dsh-memorax-feishu-bridge) | 0 | 2026-12-19 | 2026-12-19 | MemoraX Feishu Group Bridge: binds Feishu/Lark group chats served by the DSH IM connector to MemoraX projects through project-scoped API keys. |
| 184 | [Lewis973/dsh-plugin-devkit](https://github.com/Lewis973/dsh-plugin-devkit) | 0 | 2026-12-19 | 2026-12-19 | DSH 插件开发助手（Host-only）：dsh-plugin-dev 教学 skill + plugin_check / plugin_scaffold / plugin_pack / plugin_trial / plugin_clean，无设置页。 |
| 185 | [Lh1314-China/weibo-tide](https://github.com/Lh1314-China/weibo-tide) | 0 | 2026-12-19 | 2026-12-19 | 微博潮 —— 把微博 H5 接口接进 DSH：热搜、热门流、详情、评论、用户、点赞、收藏、私信、关注、发博；支持自动巡检、历史墙、记忆、日记与月报归档、运行日志、评论区守护与回复复核、模型线路自动发现/跟随宿主默认、风控熔断、面板扫码登录、总闸/静默时段与负责会话唤醒 |
| 186 | [Lh1314-China/xiaohongshu-tide](https://github.com/Lh1314-China/xiaohongshu-tide) | 0 | 2026-12-19 | 2026-12-19 | 小红书潮 —— 把小红书接进 DSH：搜索、笔记、评论、博主、发现流、图文发布（默认干跑）、面板扫码登录、巡检/记忆/日记、模型线路自动发现、风控熔断、负责会话唤醒；专用 Edge profile，零 npm 依赖 |
| 187 | [Lh1314-China/zhihu-tide](https://github.com/Lh1314-China/zhihu-tide) | 0 | 2026-12-19 | 2026-12-19 | 知乎潮 —— 把知乎接进 DSH：热榜、热搜词、知乎日报、搜索、问题与回答、评论、用户与登录态（面板内扫码登录）；支持专用 Edge profile（CDP）读页与发文章/想法（2026-12-19 登录态实测）、写操作干跑默认与确认闸门、自动巡检、历史墙、记忆、日记与月报归档、运行日志、风控熔断、模型线路自动发现、自动发布（API / DSH 会话）与邀请回答、负责会话唤醒 |
| 188 | [liaoyizhi/dsh-wb2api-console](https://github.com/liaoyizhi/dsh-wb2api-console) | 0 | 2026-12-18 | 2026-12-19 | DeepSeek Harness 插件：本机 WorkBuddy 网关状态、用量概览与模型 provider。 |
| 189 | [liecun/dsh-wordpress-publisher](https://github.com/liecun/dsh-wordpress-publisher) | 0 | 2026-12-19 | 2026-12-19 |   DeepSeek Harness 插件：自动发布 Markdown 到 WordPress 草稿箱，支持内链与配图 |
| 190 | [Lincoln-cn/dsh-jcodeindex](https://github.com/Lincoln-cn/dsh-jcodeindex) | 0 | 2026-12-19 | 2026-12-19 | JCodeIndex for DeepSeek Harness: a bundled MCP server and usage skill for local Java code indexing. |
| 191 | [lingxiao-daniel/dsh-env-proxy](https://github.com/lingxiao-daniel/dsh-env-proxy) | 0 | 2026-12-18 | 2026-12-18 | Local reverse proxy for intranet test environments inside the DSH host process: untrusted self-signed certs, strict Origin allowlists, Secure cookies over http. |
| 192 | [liufeiyu/dsh-movable-composer](https://github.com/liufeiyu/dsh-movable-composer) | 0 | 2026-12-19 | 2026-12-19 | A DeepSeek Harness plugin that lets you drag the composer anywhere in the window, with keyboard nudging, remembered position, and one-click docking. |
| 193 | [liuhange789/dsh-a11y-audit](https://github.com/liuhange789/dsh-a11y-audit) | 0 | 2026-12-19 | 2026-12-19 | Static accessibility audit for HTML / JSX / TSX / Vue / Svelte: missing alt, unlabeled inputs, heading skips, positive tabindex, contrast and more — with WCAG criteria, file:line, fix snippets and safe auto-fixes. No config, no API key. |
| 194 | [liuhange789/dsh-agents-lint](https://github.com/liuhange789/dsh-agents-lint) | 0 | 2026-12-19 | 2026-12-19 | Lint and compact AGENTS.md / CLAUDE.md: token estimate, dead references, duplicate and vague rules, 0-100 score, safe compaction that keeps 100% of unique rules. No config, no API key. |
| 195 | [liuhange789/dsh-code-simplify](https://github.com/liuhange789/dsh-code-simplify) | 0 | 2026-12-19 | 2026-12-19 | Find the dead weight in the code you just changed: redundant branches, unused imports, long functions and deep nesting. Applies safe fixes with backup and test-gated rollback. No config, no API key. |
| 196 | [liuhange789/dsh-commit-craft](https://github.com/liuhange789/dsh-commit-craft) | 0 | 2026-12-19 | 2026-12-19 | Clean commits, changelogs and PRs from your real diff in 3 seconds. No config, no API key: works offline with your local git. |
| 197 | [liuhange789/dsh-contract-lens](https://github.com/liuhange789/dsh-contract-lens) | 0 | 2026-12-19 | 2026-12-19 | Read a contract from your side (tenant, employee, freelancer, buyer, founder): risky clauses quoted verbatim, missing protections, 5 questions and a modification request template. Offline rules, redacts personal data. No config, no API key. |
| 198 | [liuhange789/dsh-docs-live](https://github.com/liuhange789/dsh-docs-live) | 0 | 2026-12-19 | 2026-12-19 | Search live library documentation from allowlisted hosts (npm, PyPI, crates.io, nodejs.org, react.dev, MDN…) with BM25 ranking, a 24h local cache, 5s timeout and 2MB response cap. No config, no API key. |
| 199 | [liuhange789/dsh-exam-coach](https://github.com/liuhange789/dsh-exam-coach) | 0 | 2026-12-19 | 2026-12-19 | A local wrong-answer book with spaced repetition: add mistakes, auto-classify subject and error type, explain, quiz with hidden answers, grade, review and stats. Stored in .dsh/exam-coach/wrongbook.json. No config, no API key. |
| 200 | [liuhange789/dsh-grill](https://github.com/liuhange789/dsh-grill) | 0 | 2026-12-19 | 2026-12-19 | 7 brutal questions before you write a line of code. No config, no API key: a readiness score, a hardening sheet and kill criteria for any plan or idea. |
| 201 | [liuhange789/dsh-regex-explain](https://github.com/liuhange789/dsh-regex-explain) | 0 | 2026-12-19 | 2026-12-19 | Explain any regex token by token, test it in a timeout-guarded child process, and build one from examples. No config, no API key, fully offline. |
| 202 | [liuhange789/dsh-test-gap](https://github.com/liuhange789/dsh-test-gap) | 0 | 2026-12-19 | 2026-12-19 | Find changed functions that have no tests, generate skeleton tests into tests/generated/ and run only those. No config, no API key, offline. |
| 203 | [liuyi-07/dsh-claim-receipt](https://github.com/liuyi-07/dsh-claim-receipt) | 0 | 2026-12-19 | 2026-12-19 | Claim Receipt — claim-by-claim evidence receipts for DeepSeek Harness answers: checks what an agent says it did against the current turn's own tool records. |
| 204 | [Lonelylongly/dsh-pet-lcd](https://github.com/Lonelylongly/dsh-pet-lcd) | 0 | 2026-12-19 | 2026-12-19 | Mirror dsh-pet work-state animations onto a Lian Li HydroShift 480x480 LCD over HID on Windows. |
| 205 | [luckyinsect/changshu-mahjong](https://github.com/luckyinsect/changshu-mahjong) | 0 | 2026-12-19 | 2026-12-19 | A free solo four-player Changshu Mahjong game for the DeepSeek Harness sidebar. |
| 206 | [lumoio/dsh-answer-anchor](https://github.com/lumoio/dsh-answer-anchor) | 0 | 2026-12-19 | 2026-12-19 | Scrolls the Web Chat to the opening row of the latest turn when an answer finishes, so the question and answer are visible together. |
| 207 | [lumoio/dsh-chat-delete](https://github.com/lumoio/dsh-chat-delete) | 0 | 2026-12-19 | 2026-12-19 | Adds Delete conversation to the DSH sidebar menu with confirmation, activity safety checks, and permanent removal of the stored log. |
| 208 | [lumoio/dsh-turn-tally](https://github.com/lumoio/dsh-turn-tally) | 0 | 2026-12-19 | 2026-12-19 | Shows estimated per-turn and whole-conversation costs in DSH Web Chat, calculated from provider-reported token usage and a configurable rate table. |
| 209 | [luoriwanqiu/dsh-awl-vocab](https://github.com/luoriwanqiu/dsh-awl-vocab) | 0 | 2026-12-19 | 2026-12-19 | AWL vocabulary flashcards for DeepSeek Harness: 612 academic words with Chinese explanations, spaced review, and local progress. |
| 210 | [luoshuizhiwei/dsh-wetype-voice](https://github.com/luoshuizhiwei/dsh-wetype-voice) | 0 | 2026-12-19 | 2026-12-19 | 把 DSH 输入框旁的麦克风按钮换成微信输入法（WeType）的语音听写：点一下唤出微信输入法语音窗，文字直接进草稿；支持快捷键、右键进插件页、说完自动发送（默认关）与升级提示。Windows only。 |
| 211 | [LxxfyHcc/dsh-antdigital-credits](https://github.com/LxxfyHcc/dsh-antdigital-credits) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin showing AntDigital MaaS Token Plan credits, expiry and balance, with one-click console login. |
| 212 | [MagnoStud10/magpie-routing](https://github.com/MagnoStud10/magpie-routing) | 0 | 2026-12-19 | 2026-12-19 | Live Magpie gateway routing visualizer for DeepSeek Harness sessions |
| 213 | [mapux-work/dsh-human-captions](https://github.com/mapux-work/dsh-human-captions) | 0 | 2026-12-19 | 2026-12-19 | Unofficial DSH plugin: human-friendly Russian captions for DeepSeek Harness — «Думаю», «Читаю», «Ищу» instead of «Подумайте», «Пшш» и канцелярита. |
| 214 | [marchinlab/dsh-workflow-handoff](https://github.com/marchinlab/dsh-workflow-handoff) | 0 | 2026-12-19 | 2026-12-19 | 跨模型+跨工作流记忆交接 Agent Skill：换模型/换会话/换工作流后一条命令读回前序流程、决策、文件与下一步。 |
| 215 | [MaT580/dsh-multi-router](https://github.com/MaT580/dsh-multi-router) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 的多模型路由、子智能体编排与容错插件。 |
| 216 | [Meowfish233/champion-shimmer-ui](https://github.com/Meowfish233/champion-shimmer-ui) | 0 | 2026-12-19 | 2026-12-19 | Gold-and-whale-blue WebGL2 dot-matrix shimmer theme for DeepSeek Harness. |
| 217 | [MeshTok/doxt-hub](https://github.com/MeshTok/doxt-hub) | 0 | 2026-12-19 | 2026-12-19 | 智部 Doxt — community, identity and AI cabinet plugin for DeepSeek Harness (DSH): spaces, chat, events, Q&amp;A, showcase, follows, DMs and 18 agent tools. |
| 218 | [Mevet6080/dsh-plugin-whale-launch](https://github.com/Mevet6080/dsh-plugin-whale-launch) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 启动动画插件：启动时播放鲸鱼跃出动画，自动适配深色/浅色主题，兼容透明壁纸玻璃主题，无需额外配置。 |
| 219 | [MikhailY447/dsh-bili-audio](https://github.com/MikhailY447/dsh-bili-audio) | 0 | 2026-12-19 | 2026-12-19 | Extract Bilibili audio or video locally from a DSH sidebar page. |
| 220 | [minger-hsxz/dsh-eminence](https://github.com/minger-hsxz/dsh-eminence) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 的影实主题插件。个人房间作息、生日提醒，以及 17 位角色的全年龄单人对话。 |
| 221 | [miorin-chan/dsh-approval-inbox](https://github.com/miorin-chan/dsh-approval-inbox) | 0 | 2026-12-19 | 2026-12-19 | Review and answer pending tool approvals across sessions from the sidebar. |
| 222 | [miorin-chan/dsh-atlas-voice](https://github.com/miorin-chan/dsh-atlas-voice) | 0 | 2026-12-18 | 2026-12-19 | Voice Modular Improvement Plan: Qwen3-ASR local voice input and Dictation refine on one plugin card. |
| 223 | [miorin-chan/dsh-dictation-refine](https://github.com/miorin-chan/dsh-dictation-refine) | 0 | 2026-12-18 | 2026-12-19 | Refine dictated drafts with glossary terms; automatic cleanup works only with Qwen, while manual refinement works for any draft. |
| 224 | [miorin-chan/dsh-mobile-composer-focus](https://github.com/miorin-chan/dsh-mobile-composer-focus) | 0 | 2026-12-19 | 2026-12-19 | Keep the message field unfocused when opening or switching sessions. |
| 225 | [miorin-chan/dsh-model-presets](https://github.com/miorin-chan/dsh-model-presets) | 0 | 2026-12-19 | 2026-12-19 | Save the current model and reasoning effort in the model menu, then switch presets in one click. |
| 226 | [miorin-chan/dsh-plugin-search](https://github.com/miorin-chan/dsh-plugin-search) | 0 | 2026-12-19 | 2026-12-19 | Find plugins and bundle members by name, ID or description in Plugins → Search. |
| 227 | [miorin-chan/dsh-plugin-tab-order](https://github.com/miorin-chan/dsh-plugin-tab-order) | 0 | 2026-12-19 | 2026-12-19 | Drag tabs to reorder them and choose where new tabs appear. |
| 228 | [miorin-chan/dsh-qwen3-asr](https://github.com/miorin-chan/dsh-qwen3-asr) | 0 | 2026-12-18 | 2026-12-19 | Manage local Qwen3-ASR speech models and transcribe recordings through DSH's built-in Voice input. |
| 229 | [miorin-chan/dsh-session-workspace-label](https://github.com/miorin-chan/dsh-session-workspace-label) | 0 | 2026-12-19 | 2026-12-19 | Show the workspace and time below each session title in the flat sidebar list. |
| 230 | [miorin-chan/dsh-workspace-after-archive](https://github.com/miorin-chan/dsh-workspace-after-archive) | 0 | 2026-12-19 | 2026-12-19 | Open a new conversation in the same workspace after archiving the current session in this window. |
| 231 | [Mooling0602/dsh-qqbot-addons](https://github.com/Mooling0602/dsh-qqbot-addons) | 0 | 2026-12-19 | 2026-12-19 | QQ add-ons for the official DSH QQ bot plugin: session bridge, session creation and TTS voice replies |
| 232 | [Mooling0602/dsh-timeline-fix](https://github.com/Mooling0602/dsh-timeline-fix) | 0 | 2026-12-19 | 2026-12-19 | Fix Timeline task-tree removal so its notice waits in context instead of waking the model immediately. |
| 233 | [morning-start/dsh-open-with](https://github.com/morning-start/dsh-open-with) | 0 | 2026-12-19 | 2026-12-19 | Open session files, deliverables, and workspaces with external applications from DeepSeek Harness. |
| 234 | [moving-hawk/dsh-ai-usage](https://github.com/moving-hawk/dsh-ai-usage) | 0 | 2026-12-19 | 2026-12-19 | A panel for viewing token usage |
| 235 | [Muvieny/dsh-screenshot-studio](https://github.com/Muvieny/dsh-screenshot-studio) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 插件：在输入框 + 菜单自由框选截图，自动隐藏 DSH 并直接放进草稿，不落盘。 |
| 236 | [narcissusxu/dsh-siba-news](https://github.com/narcissusxu/dsh-siba-news) | 0 | 2026-12-19 | 2026-12-19 | 丝芭星闻 SIBA NEWS｜SNH48 GROUP 官方名册检索、实时人物资讯与可复制新闻稿的 DeepSeek Harness 插件 |
| 237 | [Nek0Cola/dsh-work-sound](https://github.com/Nek0Cola/dsh-work-sound) | 0 | 2026-12-19 | 2026-12-19 | dsh工作音效 — 给 DeepSeek Harness 的随机工作音效台，自带 CC0 罐头笑声音效包 |
| 238 | [networktso/dsh-intentfirst-content-studio](https://github.com/networktso/dsh-intentfirst-content-studio) | 0 | 2026-12-18 | 2026-12-19 | Project-based AI content studio for DeepSeek Harness: social posts, website pages, and blog articles. |
| 239 | [newz-max/dsh-plugin-health-inspector](https://github.com/newz-max/dsh-plugin-health-inspector) | 0 | 2026-12-19 | 2026-12-19 | DSH 启动后检查受监视的插件是否失效：不兼容、加载失败或未就绪都会报告，也可随时运行 /plugin-health 重新检查。 |
| 240 | [npaper2333/dsh-file-history](https://github.com/npaper2333/dsh-file-history) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness（DSH）插件：在会话面板增加「文件历史」分区，完整读取当前会话日志，汇总上传的图片/文件附件与 @ 引用的文件；图片可放大预览、上传文件可下载、@ 引用在右侧预览。keywords: DeepSeek Harness, DSH plugin, file history, session panel, attachments, file references |
| 241 | [npaper2333/dsh-scroll-memory](https://github.com/npaper2333/dsh-scroll-memory) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness（DSH）插件：为每个会话记住并恢复上次阅读位置，切换会话、刷新或重启页面后回到原处；基于语义锚点与像素兜底，纯客户端本地存储。keywords: DeepSeek Harness, DSH plugin, scroll memory, scroll position, reading progress |
| 242 | [Oliver0xfe/dsh-graceful-usage-panel](https://github.com/Oliver0xfe/dsh-graceful-usage-panel) | 0 | 2026-12-18 | 2026-12-19 | DeepSeek Harness 插件：优雅会话用量指示 — 每轮状态行后方垂直对齐展示轮数/步数/速率胶囊，将上下文用量环移至模型选择器左侧并略微下移输入框 |
| 243 | [orphiczhou/dsh-mroute](https://github.com/orphiczhou/dsh-mroute) | 0 | 2026-11-20 | 2026-12-18 | DSH ???????????????(advisory-only):???????????????????????????????? |
| 244 | [pavloniym/dsh-balance-bar](https://github.com/pavloniym/dsh-balance-bar) | 0 | 2026-12-18 | 2026-12-19 | A compact DeepSeek balance progress bar for the DeepSeek Harness sidebar: configurable 100%, CNY/USD switch, live account total. |
| 245 | [pavloniym/dsh-chatgpt-plan](https://github.com/pavloniym/dsh-chatgpt-plan) | 0 | 2026-12-18 | 2026-12-19 | Official Sign in with ChatGPT for local DeepSeek Harness, with RU/EN settings and usage status. |
| 246 | [pavloniym/dsh-task-notifications](https://github.com/pavloniym/dsh-task-notifications) | 0 | 2026-12-18 | 2026-12-19 | Local task notifications for DeepSeek Harness, in Russian and English |
| 247 | [pdkst/dsh-subagent-doubao](https://github.com/pdkst/dsh-subagent-doubao) | 0 | 2026-12-19 | 2026-12-19 | 把本机豆包 CLI（doubao）接入 DeepSeek Harness 作为外部子智能体：通过 subagent_doubao 把独立任务委派给豆包，豆包在独立进程中执行并回传最终答复。 |
| 248 | [PeaceDove2008/my_dsh_plugin](https://github.com/PeaceDove2008/my_dsh_plugin) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness（DSH）插件合集｜带记忆换模式等实用插件，持续更新。 |
| 249 | [phoenixyun/dsh-plugin-deliverables-panel](https://github.com/phoenixyun/dsh-plugin-deliverables-panel) | 0 | 2026-12-19 | 2026-12-19 | Session-panel Deliverables section for DeepSeek Harness: lists files declared with the present tool and opens them in the right-sidebar Document Preview. |
| 250 | [pia/dsh-ping](https://github.com/pia/dsh-ping) | 0 | 2026-12-19 | 2026-12-19 | A desktop ping for DeepSeek Harness: bottom-right toast + soft ascending chime when a conversation finishes. Click View to jump to that conversation; stacked toasts slide down when you close one. (Windows) |
| 251 | [PluieM/dsh-loop-escape](https://github.com/PluieM/dsh-loop-escape) | 0 | 2026-12-19 | 2026-12-19 | dsh-loop-escape（跳出循环插件）  面向 DSH 实现类长任务的插件：用常驻规则降低调查空转概率，并用步骤级检查点要求模型结构化自检；必要时暂停自动推进、把控制交还用户。 |
| 252 | [plyy-eqq/dsh-theme-liqua-glass](https://github.com/plyy-eqq/dsh-theme-liqua-glass) | 0 | 2026-12-19 | 2026-12-19 | A silver liquid-glass theme for DeepSeek Harness with frosted panels, sliding lens-style tabs, and optional translucent desktop backdrop on Windows. |
| 253 | [proyrbreginald/dsh-session-trash](https://github.com/proyrbreginald/dsh-session-trash) | 0 | 2026-12-19 | 2026-12-19 | Session recycle bin for DeepSeek Harness: move sessions to trash, restore, and permanently delete from the left sidebar. |
| 254 | [proyrbreginald/dsh-spend-tracker](https://github.com/proyrbreginald/dsh-spend-tracker) | 0 | 2026-12-19 | 2026-12-19 | Per-turn and dashboard spending estimates for DeepSeek Harness with account balance |
| 255 | [PUFFERFISHTNT/dsh-xuanxue-plugin](https://github.com/PUFFERFISHTNT/dsh-xuanxue-plugin) | 0 | 2026-08-19 | 2026-12-19 | DeepSeek Harness 玄学综合插件：六爻纳甲筮法 / 八字排盘 / 阳宅风水勘验（liuyao_qigua / bazi_chart / fengshui_kanyu） |
| 256 | [Qian-CH/DSH_Meter](https://github.com/Qian-CH/DSH_Meter) | 0 | 2026-12-19 | 2026-12-19 | DSH_Meter - a compact dual-ring balance and token usage meter for the DeepSeek Harness sidebar. |
| 257 | [qijin-3/dsh-opencode-go-insight](https://github.com/qijin-3/dsh-opencode-go-insight) | 0 | 2026-12-19 | 2026-12-19 | OpenCode Go quota, model search, AA ranks, and cost insights inside DeepSeek Harness. |
| 258 | [r56661828-cloud/dsh-today-tokens](https://github.com/r56661828-cloud/dsh-today-tokens) | 0 | 2026-12-19 | 2026-12-19 | Shows today's token usage and request count in the DSH Web sidebar footer and opens a 7-day usage dashboard with a bar/line chart and a per-day details table. |
| 259 | [Remiiil1a/dsh-shutdown-scheduler](https://github.com/Remiiil1a/dsh-shutdown-scheduler) | 0 | 2026-10-14 | 2026-12-19 | A DeepSeek Harness sidebar page for scheduling shutdown, restart, or logout: start a cancellable countdown now, after a delay, at a set time, or when the task ends. Includes a dry-run mode. Developed and automated-tested on Windows; not tested on real macOS or Linux machines. |
| 260 | [Ronin0917/dsh-workbuddy-bridge-console](https://github.com/Ronin0917/dsh-workbuddy-bridge-console) | 0 | 2026-12-18 | 2026-12-19 | Self-contained WorkBuddy bridge console for DeepSeek Harness: multi-account login, quota tracking and credit bills. |
| 261 | [ruikom/dsh-install-queue](https://github.com/ruikom/dsh-install-queue) | 0 | 2026-12-19 | 2026-12-19 | 在 DSH 中按顺序后台静默安装多个插件：右侧边栏 / 插件页停靠队列，支持进度日志、取消、失败重试与清除已结束任务。 |
| 262 | [RZAssassin/dsh-whats-new](https://github.com/RZAssassin/dsh-whats-new) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness plugin: shows what changed after each update, with a What's new entry for browsing official release notes. |
| 263 | [Seranalover/anima-core](https://github.com/Seranalover/anima-core) | 0 | 2026-12-10 | 2026-12-19 | Bridge coding assistants and companion personas: local ONNX+BM25 memory, narrative affect, isolated RP sandboxes &amp; dual-write diaries for MCP/Antigravity. |
| 264 | [shashanihumanth/nived-factory](https://github.com/shashanihumanth/nived-factory) | 0 | 2026-12-19 | 2026-12-19 | A DeepSeek Harness plugin that turns dsh into a software factory |
| 265 | [shi-YangYang/dsh-easy-search](https://github.com/shi-YangYang/dsh-easy-search) | 0 | 2026-12-19 | 2026-12-19 | 小洋 Easy Search：免费免 Key 的 DSH 多引擎搜索、网页抓取与研究工具面板，融合原生 web_search / web_fetch。 |
| 266 | [shichenan23600055-pixel/dsh-keyword-search](https://github.com/shichenan23600055-pixel/dsh-keyword-search) | 0 | 2026-12-18 | 2026-12-19 | Search every DeepSeek Harness conversation from a sidebar panel. Type a plain sentence; keywords, typos and pinyin initials are handled for you. Local-only, zero tokens. |
| 267 | [shiliman/dsh-float-sketchpad](https://github.com/shiliman/dsh-float-sketchpad) | 0 | 2026-12-19 | 2026-12-19 | A floating sketchpad plugin for DeepSeek Harness: pen and eraser, draggable editable text boxes, reference image underlay, undo and redo, PNG export and clipboard copy. |
| 268 | [shuyiheng8-husky/dsh-spider-pop](https://github.com/shuyiheng8-husky/dsh-spider-pop) | 0 | 2026-12-19 | 2026-12-19 | Spider-Pop — a full-bleed retro Spider-Man comic theme for DeepSeek Harness (desktop, Web and mobile browser). |
| 269 | [Silicon-Based-Latent-Space/dsh-composer-predict](https://github.com/Silicon-Based-Latent-Space/dsh-composer-predict) | 0 | 2026-12-19 | 2026-12-19 | DSH composer predictions: predict your next chat message as inline ghost text; Tab inserts an editable draft. Independent from-scratch implementation. |
| 270 | [singlechenye/dsh-omnisearch](https://github.com/singlechenye/dsh-omnisearch) | 0 | 2026-12-19 | 2026-12-19 | OmniSearch — a 17-source, de-duplicated search aggregator plugin for DeepSeek Harness, with per-source status and an in-panel credential manager. |
| 271 | [singlechenye/dsh-pixelorama-mcp](https://github.com/singlechenye/dsh-pixelorama-mcp) | 0 | 2026-12-19 | 2026-12-19 | A DSH configuration bundle that connects DeepSeek Harness to Pixelorama-MCP for drawing and editing pixel art in the real Pixelorama editor. |
| 272 | [sky86795184/cxts-dsh-hub](https://github.com/sky86795184/cxts-dsh-hub) | 0 | 2026-12-19 | 2026-12-19 | CxTS Hub / 创想通算工作台 plugin for DeepSeek Harness: model sync, account and usage, image and video generation. |
| 273 | [Skylin1129/dsh-local-access](https://github.com/Skylin1129/dsh-local-access) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 局域网访问插件：让同一局域网的 iPad 通过固定名字和 HTTPS 访问本机 DSH；支持 Web 与 Desktop 两个目标。 |
| 274 | [Space-Astra/dsh-api-pool](https://github.com/Space-Astra/dsh-api-pool) | 0 | 2026-12-19 | 2026-12-19 | Container-like API pool plugin for DeepSeek Harness: isolate relays, convert protocols, pool upstreams, and expose local APIs plus DSH model providers. |
| 275 | [sparkjokerben/dsh-async-ask](https://github.com/sparkjokerben/dsh-async-ask) | 0 | 2026-12-18 | 2026-12-19 | DeepSeek Harness plugin for Codex-style asynchronous user questions |
| 276 | [SpringEcho/cairnline](https://github.com/SpringEcho/cairnline) | 0 | 2026-12-19 | 2026-12-19 | A durable mission runtime for DeepSeek Harness: persistent missions, budgets, evidence-based evaluation, policy, and container-grade isolation. MIT. |
| 277 | [sqlchan/llf-superagent](https://github.com/sqlchan/llf-superagent) | 0 | 2026-12-19 | 2026-12-19 | Native DeepSeek Harness 0.3 Superagent plugin: authorized GitHub/Feishu requests become Tickets executed in managed DSH Sessions |
| 278 | [srezai-team/dsh-srezai](https://github.com/srezai-team/dsh-srezai) | 0 | 2026-12-18 | 2026-12-19 | srezAI web search and page fetch plugin for DeepSeek Harness: Russian-web coverage, clean Markdown, cited sources. |
| 279 | [starkirby125918/dsh-turn-agents-md](https://github.com/starkirby125918/dsh-turn-agents-md) | 0 | 2026-12-19 | 2026-12-19 | DSH plugin: re-read the user's AGENTS.md from disk at the start of every turn and inject it as a sourced user-role reminder. |
| 280 | [Stars-Twinkle/dsh-deepseek-splash](https://github.com/Stars-Twinkle/dsh-deepseek-splash) | 0 | 2026-10-24 | 2026-12-19 | DeepSeek-branded boot splash for the DSH Web UI. |
| 281 | [Stars-Twinkle/dsh-liquid-glass](https://github.com/Stars-Twinkle/dsh-liquid-glass) | 0 | 2026-10-24 | 2026-12-19 | 给 DeepSeek Harness 客户端添加液态玻璃效果 |
| 282 | [Stars-Twinkle/dsh-message-model-badge](https://github.com/Stars-Twinkle/dsh-message-model-badge) | 0 | 2026-10-24 | 2026-12-19 | Shows the model and reasoning level that produced each reply in the DSH conversation. |
| 283 | [Stars-Twinkle/dsh-reasoning-slider](https://github.com/Stars-Twinkle/dsh-reasoning-slider) | 0 | 2026-10-24 | 2026-12-19 | Snap-to-gear thinking-strength slider for the DSH composer model picker. |
| 284 | [Sumcam-L/dsh-ida-mcp-official](https://github.com/Sumcam-L/dsh-ida-mcp-official) | 0 | 2026-12-19 | 2026-12-19 | Official Hex-Rays IDA MCP Server connector for DeepSeek Harness with a save_database switch |
| 285 | [Summist/dsh-voice-live](https://github.com/Summist/dsh-voice-live) | 0 | 2026-12-18 | 2026-12-19 | Бесплатный локальный голосовой режим для DeepSeek Harness: говорите команды голосом и слушайте ответы. Всё работает на вашем компьютере — без облака, подписок и API-ключей. |
| 286 | [super-97j/dsh-plugins](https://github.com/super-97j/dsh-plugins) | 0 | 2026-12-19 | 2026-12-19 | dsh plugins |
| 287 | [suzvka/DClilt](https://github.com/suzvka/DClilt) | 0 | 2026-12-13 | 2026-12-19 | SVS singing for chat agents: learn a MIDI score into a local song library, then let an agent inspect, edit and sing it. DeepSeek Harness is one adapter; the core is host-neutral. |
| 288 | [svkoh/dsh-personal-memory](https://github.com/svkoh/dsh-personal-memory) | 0 | 2026-12-17 | 2026-12-19 | Local personal work memory for DSH: reviewable preferences and skill drafts, injected only after adoption. |
| 289 | [swizardlv/dsh-plugin-intelligent-ui](https://github.com/swizardlv/dsh-plugin-intelligent-ui) | 0 | 2026-12-19 | 2026-12-19 | Intelligent UI answer format for DeepSeek Harness: an intelligent-ui fenced block renders as an interactive React component tree. |
| 290 | [SwordSifu/dsh-agy-assistant](https://github.com/SwordSifu/dsh-agy-assistant) | 0 | 2026-12-19 | 2026-12-19 | Antigravity engineering assistant for DeepSeek Harness Desktop on Windows — quota-aware code review, planning and optional background delegation. |
| 291 | [tembik94-svg/dsh-message-speech](https://github.com/tembik94-svg/dsh-message-speech) | 0 | 2026-12-19 | 2026-12-19 | Local, self-contained Russian-first text-to-speech for DeepSeek Harness replies: five Silero v5.6 Russian voices + English Piper Lessac, no API keys, GPU, or manual Python setup. Text and audio stay on your computer; player with seek, voice, speed, volume; per-message and per-session reading. Windows x64. |
| 292 | [tendoubletwo/dsh-sidebar-bilingual](https://github.com/tendoubletwo/dsh-sidebar-bilingual) | 0 | 2026-12-19 | 2026-12-19 | A DSH Desktop sidebar study browser: sentence-by-sentence bilingual translation, persistent highlights/Q&amp;A/notes, bilingual video captions, natural TTS, and automatic subject study chats. |
| 293 | [thejae/dsh-neuralwatt](https://github.com/thejae/dsh-neuralwatt) | 0 | 2026-12-19 | 2026-12-19 | Neuralwatt model provider, energy-aware usage tracking and settings UI for DeepSeek Harness |
| 294 | [TheStreamCode/dsh-memory](https://github.com/TheStreamCode/dsh-memory) | 0 | 2026-12-18 | 2026-12-19 | Unofficial DeepSeek Harness plugin: curated cross-session memory with automatic prompt recall, search and editing. |
| 295 | [TheStreamCode/dsh-prompt-enhancer](https://github.com/TheStreamCode/dsh-prompt-enhancer) | 0 | 2026-12-19 | 2026-12-19 | Unofficial DeepSeek Harness plugin: enhance the chat draft with the selected model, edit or restore the system prompt, and pin a model from the Prompt Enhancer sidebar page. |
| 296 | [TheStreamCode/dsh-search](https://github.com/TheStreamCode/dsh-search) | 0 | 2026-12-18 | 2026-12-19 | Unofficial DeepSeek Harness plugin: free-first web search (Exa, Tavily, Brave, DuckDuckGo, Bing), weather and scholar tools, plus a settings page for API keys. |
| 297 | [TheStreamCode/dsh-translator](https://github.com/TheStreamCode/dsh-translator) | 0 | 2026-12-18 | 2026-12-19 | Unofficial DeepSeek Harness plugin: translate text between 187 languages with the active chat model, a searchable picker, streaming output and rolling history. |
| 298 | [tianmingtianming/dsh-blackpig-mode](https://github.com/tianmingtianming/dsh-blackpig-mode) | 0 | 2026-11-03 | 2026-12-19 | 黑猪模式：DSH agent preset，规划者不持有任何动手工具 |
| 299 | [TomoyoIsPower/dsh-rules-commands](https://github.com/TomoyoIsPower/dsh-rules-commands) | 0 | 2026-12-19 | 2026-12-19 | deepseek harness next 规则与命令管理插件 |
| 300 | [truemoroz/dsh-orchestrator-preset](https://github.com/truemoroz/dsh-orchestrator-preset) | 0 | 2026-12-18 | 2026-12-19 | Unofficial DeepSeek Harness plugin with separate models for coding and read-only review. |
| 301 | [tt1bt/dsh-progress-watch](https://github.com/tt1bt/dsh-progress-watch) | 0 | 2026-12-19 | 2026-12-19 | A right-sidebar watchtower for DeepSeek Harness: live session status plus short progress reports written by the current model. |
| 302 | [Turroise/dsh-longer-turn](https://github.com/Turroise/dsh-longer-turn) | 0 | 2026-12-15 | 2026-12-19 | Event-driven resident single-turn execution and dsh-claude-style process folding for DeepSeek Harness |
| 303 | [UI1096/dsh-plan-tree](https://github.com/UI1096/dsh-plan-tree) | 0 | 2026-12-19 | 2026-12-19 | Live, expandable plan tree in the DeepSeek Harness sidebar. Confirm once, execute within scope, re-confirm only on material deviation or missing prerequisites. |
| 304 | [unkyrie/openui-for-dsh](https://github.com/unkyrie/openui-for-dsh) | 0 | 2026-12-19 | 2026-12-19 | Lightweight OpenUI Lang renderer for DeepSeek Harness chat: 18 display components, 5,660-char prompt, no API key. |
| 305 | [ustcwzyu/dsh-recent-sessions](https://github.com/ustcwzyu/dsh-recent-sessions) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 最近会话：在工作区顶部显示跨目录的最近会话，保留原生菜单，支持折叠和条数设置。适配 0.3.0-rc.4。 |
| 306 | [vecyang1/dsh-main-coordinator](https://github.com/vecyang1/dsh-main-coordinator) | 0 | 2026-12-19 | 2026-12-19 | Main Coordinator for DeepSeek Harness: a pinned lead-agent thread that discovers, reads, dispatches to and aggregates work across every workspace thread. |
| 307 | [vladsu-dev/dsh-copilot-bridge-experimental](https://github.com/vladsu-dev/dsh-copilot-bridge-experimental) | 0 | 2026-12-19 | 2026-12-19 | Экспериментальный плагин для DeepSeek Harness: делегирование запросов GitHub Copilot и просмотр квот. Неофициальные API, не опубликован в npm. |
| 308 | [vladsu-dev/scopeleash](https://github.com/vladsu-dev/scopeleash) | 0 | 2026-12-18 | 2026-12-19 | Scope permits for AI coding agents: agree on the blast radius, then verify the real Git diff. |
| 309 | [wangneo276-lgtm/lyricvideoai-mcp](https://github.com/wangneo276-lgtm/lyricvideoai-mcp) | 0 | 2026-12-18 | 2026-12-18 | Zero-auth remote MCP server &amp; Agent Skill for LyricVideo AI — .LRC/.SRT/.VTT/.ASS lyric sync, Suno &amp; Spotify Canvas presets. |
| 310 | [wangzz719/dsh-memory](https://github.com/wangzz719/dsh-memory) | 0 | 2026-12-18 | 2026-12-19 | A Host-only DSH plugin that adds a persistent memory system to DeepSeek Harness |
| 311 | [wangzz719/dsh-sandbox-auto-review](https://github.com/wangzz719/dsh-sandbox-auto-review) | 0 | 2026-12-19 | 2026-12-19 | Adds the Auto review model gate to a configured sandbox permission preset.  |
| 312 | [Weaxs/dsh-feeds](https://github.com/Weaxs/dsh-feeds) | 0 | 2026-12-15 | 2026-12-19 | Feeds brings RSS, Atom, and posts from X, Instagram, Zhihu, Weibo, Xiaohongshu, and Jike into one timeline in DeepSeek Harness. Group a writer’s accounts across platforms, skim short updates alongside long essays, and use your chosen model to translate a passage right below the original. |
| 313 | [wengyirong/dsh-session-rewind](https://github.com/wengyirong/dsh-session-rewind) | 0 | 2026-12-18 | 2026-12-19 | Edit a user message and resend it by branching the DSH session at its previous reply; the new branch replaces the current session. |
| 314 | [wioaa/dsh-ai-relay](https://github.com/wioaa/dsh-ai-relay) | 0 | 2026-12-11 | 2026-12-19 | Local OpenAI-compatible relay for DeepSeek Harness, with DSH or custom upstreams, revocable tokens, rate limits and an in-app settings panel. |
| 315 | [wioaa/dsh-config-workbench](https://github.com/wioaa/dsh-config-workbench) | 0 | 2026-12-19 | 2026-12-19 | Native DSH settings workbench for Agent Teams defaults and optional experimental controls for session indexing, Node execution, and DeepSeek Search. |
| 316 | [wioaa/dsh-tps-footer](https://github.com/wioaa/dsh-tps-footer) | 0 | 2026-12-19 | 2026-12-19 | Estimated live TPS and completed-response average TPS inline in the DeepSeek Harness composer footer. |
| 317 | [wjtfalsa58-eng/dsh-wechat](https://github.com/wjtfalsa58-eng/dsh-wechat) | 0 | 2026-12-19 | 2026-12-19 | WeChat bridge for DeepSeek Harness (DSH) — independent fork of pan17/dsh-wechat, ported to DSH 0.3.0 |
| 318 | [wobushilixi/dsh-composer-ghost-text](https://github.com/wobushilixi/dsh-composer-ghost-text) | 0 | 2026-12-19 | 2026-12-19 | Composer predictions for DeepSeek Harness: a faded next-prompt suggestion in the empty composer; Tab fills it into an editable draft and never sends automatically. |
| 319 | [World-false/dsh-essence](https://github.com/World-false/dsh-essence) | 0 | 2026-12-16 | 2026-12-19 | Slim preset for DeepSeek Harness: per-turn compression memory and on-demand history lookup |
| 320 | [wsit1028/dsh-sustain-mode](https://github.com/wsit1028/dsh-sustain-mode) | 0 | 2026-12-19 | 2026-12-19 | Sustain mode for DeepSeek Harness: verified goal loops, team presets, opt-in permissions and self-contained multi-engine search. |
| 321 | [wwxiaoniao/dsh-opendesign-go](https://github.com/wwxiaoniao/dsh-opendesign-go) | 0 | 2026-12-18 | 2026-12-19 | OpenDesign Go 套餐的 DeepSeek Harness 插件（社区维护 fork，支持 DSH 0.3.x，加入 DeepSeek V4.1 Flash 1214 快照） |
| 322 | [xiaciyiding24/dsh-heshen-chief-secretary](https://github.com/xiaciyiding24/dsh-heshen-chief-secretary) | 0 | 2026-12-19 | 2026-12-19 | Drafts official documents, minutes and decks, and manages meetings, ledgers, tenders, invoices and team tasks through 186 stdlib-only tools. |
| 323 | [xiaciyiding24/dsh-mind-soothe](https://github.com/xiaciyiding24/dsh-mind-soothe) | 0 | 2026-12-19 | 2026-12-19 | Assesses emotional state with CBT, mindfulness, positive psychology and motivational interviewing, then runs a four-stage supportive conversation with four-tier crisis referral. |
| 324 | [xiaciyiding24/dsh-npd-guardian](https://github.com/xiaciyiding24/dsh-npd-guardian) | 0 | 2026-12-19 | 2026-12-19 | Detects 15 manipulation patterns in chat logs, triages risk in four tiers, and delivers six-part coping plans, ready-to-send scripts and a three-stage recovery roadmap. |
| 325 | [xiaciyiding24/dsh-report-analyst](https://github.com/xiaciyiding24/dsh-report-analyst) | 0 | 2026-12-19 | 2026-12-19 | Fetches listed-company periodic reports by stock code and period, runs vertical and peer comparisons with five-dimension scoring, and exports the analysis in six document formats. |
| 326 | [xiaciyiding24/dsh-sun-simiao](https://github.com/xiaciyiding24/dsh-sun-simiao) | 0 | 2026-12-19 | 2026-12-19 | Runs structured TCM inquiry and report reading, delivers disease/pattern/Western-differential analysis with three medication-safety gates, and ships a 17-tool stdio MCP server. |
| 327 | [xidear/dsh-queue-reorder](https://github.com/xidear/dsh-queue-reorder) | 0 | 2026-12-19 | 2026-12-19 | DSH 增强插件：任务队列拖拽排序、空输入框连按两次 Enter 提交队首、审批卡片、会话搜索、流程宏等 |
| 328 | [XIEBINtech/dsh-doc-annotate](https://github.com/XIEBINtech/dsh-doc-annotate) | 0 | 2026-12-19 | 2026-12-19 | Sidebar annotations and in-place revision for Markdown and Word documents in DeepSeek Harness (DSH). |
| 329 | [xinxiwang116/dsh-computer-focus](https://github.com/xinxiwang116/dsh-computer-focus) | 0 | 2026-12-19 | 2026-12-19 | Windows focus companion for DeepSeek Harness: clear distracting apps while DeepSeek works, keep playing media open with a native reminder, and optionally lend more power in a reversible boost mode. |
| 330 | [xuanyuanchumo/dsh-anic-wiki](https://github.com/xuanyuanchumo/dsh-anic-wiki) | 0 | 2026-12-19 | 2026-12-19 | DSH plugin: evidence retrieval with citations + compiled Wiki (local, zero runtime dependencies, degradable, read-only React workbench) |
| 331 | [xuejinwei97/tianji-ziwei-skill](https://github.com/xuejinwei97/tianji-ziwei-skill) | 0 | 2026-12-18 | 2026-12-19 | 紫微斗数三层叠宫排盘 + 《天纪》阳宅64卦 Agent Skill &amp; CLI（正月初一换年 / 全书亮度校订 / 夏令时预警，兼容 Claude / Codex / Cursor / Antigravity） |
| 332 | [yang987654/dsh-wallpaper-curator](https://github.com/yang987654/dsh-wallpaper-curator) | 0 | 2026-12-19 | 2026-12-19 | Windows wallpaper rotation manager for DeepSeek Harness with local photo preparation, AI-assisted recommendations and reversible 30-minute desktop trials. |
| 333 | [yangstarkone/dsh-workspace-split](https://github.com/yangstarkone/dsh-workspace-split) | 0 | 2026-12-18 | 2026-12-19 | 把 DSH 侧边栏工作区与会话拆成两栏：左栏只列工作区，中栏列出所选工作区的会话。 |
| 334 | [yansheng1014/dsh-go-aistudio-plugins](https://github.com/yansheng1014/dsh-go-aistudio-plugins) | 0 | 2026-12-19 | 2026-12-19 | AIStudio2API control &amp; on-demand Mihomo proxy native plugins specially adapted for dshGo (DeepSeek Harness Mobile) |
| 335 | [Ye1xiaotian/dsh-momotalk-ui](https://github.com/Ye1xiaotian/dsh-momotalk-ui) | 0 | 2026-12-19 | 2026-12-19 | 蔚蓝档案 MomoTalk 风格 DeepSeek Harness 专属前端 UI 皮肤与工作区角色化插件 / Blue Archive MomoTalk theme &amp; workspace persona plugin for DeepSeek Harness |
| 336 | [yeye051125/dsh-video-studio](https://github.com/yeye051125/dsh-video-studio) | 0 | 2026-12-19 | 2026-12-19 | DSH Video Studio：DeepSeek Harness 视频工坊，支持 HappyWan 文/图生成、原视频续写（合并成片或仅后续片段）与视频编辑；实验性适配火山方舟 Seedance 与阿里云百炼 Wan。安装与配置 Key 只需交给 AI。 |
| 337 | [YTR666-Creator/dsh-noel-skin](https://github.com/YTR666-Creator/dsh-noel-skin) | 0 | 2026-12-19 | 2026-12-19 | 🎄 松间初雪 · Evergreen Noël — a candlelit Christmas pine skin for DeepSeek Harness: 146 semantic tokens, original winter artwork, gentle snowfall, light/dark palettes, MIT. |
| 338 | [yueluo66/dsh-github-accelerator](https://github.com/yueluo66/dsh-github-accelerator) | 0 | 2026-12-19 | 2026-12-19 | DSH plugin: download GitHub repositories, release assets and raw files with mirror fallback, parallel range segments, resume and SHA256 verification. |
| 339 | [Yuraven/dsh-archive-after-turn](https://github.com/Yuraven/dsh-archive-after-turn) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness tool: archive the calling session after the current turn finishes (for scheduled checks with nothing to report). |
| 340 | [YUsaltyfish/dsh-Tipsy-Drift](https://github.com/YUsaltyfish/dsh-Tipsy-Drift) | 0 | 2026-12-19 | 2026-12-19 | 酒鬼女神贴边巡游：DSH 桌面宠物插件，支持右键调速、静止和背景音乐。 |
| 341 | [yuyang-lion/dsh-tab-workspace](https://github.com/yuyang-lion/dsh-tab-workspace) | 0 | 2026-12-19 | 2026-12-19 | Browser-style tabs for DeepSeek Harness global panels — switch, close, + picker, local persistence. |
| 342 | [ywxknxd/dsh-windowguard](https://github.com/ywxknxd/dsh-windowguard) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness 全局上下文窗口插件：模型菜单加一行「上下文窗口」，64K~2M 一键切换、所有会话所有模型统一分母；内置自适应压缩守卫。Global context-window selector &amp; adaptive compaction guard for DSH NEXT. |
| 343 | [Zalpha263/dsh-selection-translate](https://github.com/Zalpha263/dsh-selection-translate) | 0 | 2026-12-19 | 2026-12-19 | DSH 划词翻译插件：Windows 任意应用选英文，用 DSH 模型在置顶浮窗流式译成中文；单次运行会话复用、PDF 精确取词、无工具翻译预设。 |
| 344 | [zaxasada/DSH-Obsidian-Exporter](https://github.com/zaxasada/DSH-Obsidian-Exporter) | 0 | 2026-12-19 | 2026-12-19 | dsh的对话导出插件，本意是用obsidian做笔记时，方便引用对话内容以提高做笔记效率。 |
| 345 | [zhan-junxiong/dsh-word-stream](https://github.com/zhan-junxiong/dsh-word-stream) | 0 | 2026-12-19 | 2026-12-19 | English-only vocabulary plugin for DeepSeek Harness: 12 word books, graded study plans with daily quotas, Ebbinghaus review, audio, and the complete IELTS reading collection. |
| 346 | [ZHIRAI-Labs/dsh-token-manager](https://github.com/ZHIRAI-Labs/dsh-token-manager) | 0 | 2026-11-01 | 2026-12-19 | ControlX - a DeepSeek Harness plugin for token usage and cost monitoring, efficiency analysis, AUTO reasoning effort and reversible context compression. |
| 347 | [zhirai-tech/dsh-remote-control](https://github.com/zhirai-tech/dsh-remote-control) | 0 | 2026-11-02 | 2026-12-19 | Control DeepSeek Harness from a phone: QR pairing, LAN or tunnel access, desktop takeover mask, unlock codes, one-tap lock, file browser and voice alerts. |
| 348 | [zhis-134/dsh-workspace-chat-cleaner](https://github.com/zhis-134/dsh-workspace-chat-cleaner) | 0 | 2026-12-19 | 2026-12-19 | DeepSeek Harness (DSH) Windows 清理技能 \| 按工作区或对话清理本地缓存，预览并备份 AI 临时文件，支持恢复 |
| 349 | [zhuzhuxie/dsh-job-hunter](https://github.com/zhuzhuxie/dsh-job-hunter) | 0 | 2026-12-19 | 2026-12-19 | DSH ???? job-hunter skill bundle: ??? ? ?????? ? ???????DeepSeek Harness plugin. |
| 350 | [zhuzhuxie/dsh-task-deps](https://github.com/zhuzhuxie/dsh-task-deps) | 0 | 2026-12-19 | 2026-12-19 | Dependency-gated tasks for DeepSeek Harness: register a task now, it starts by itself once the sessions, workspace or other tasks it waits on have finished. |
| 351 | [ZZR-rui-997/dsh-browser-gate](https://github.com/ZZR-rui-997/dsh-browser-gate) | 0 | 2026-12-16 | 2026-12-19 | DSH bundle: ships the skill as a plugin for DeepSeek Harness |
| 352 | [ZZR-rui-997/dsh-debug-loop](https://github.com/ZZR-rui-997/dsh-debug-loop) | 0 | 2026-12-16 | 2026-12-19 | DSH bundle: ships the skill as a plugin for DeepSeek Harness |
| 353 | [ZZR-rui-997/dsh-err-ledger](https://github.com/ZZR-rui-997/dsh-err-ledger) | 0 | 2026-12-16 | 2026-12-19 | DSH bundle: ships the skill as a plugin for DeepSeek Harness |
| 354 | [ZZR-rui-997/dsh-lit2md-ops](https://github.com/ZZR-rui-997/dsh-lit2md-ops) | 0 | 2026-12-16 | 2026-12-19 | DSH bundle: ships the skill as a plugin for DeepSeek Harness |
| 355 | [ZZR-rui-997/dsh-plan-grilling](https://github.com/ZZR-rui-997/dsh-plan-grilling) | 0 | 2026-12-16 | 2026-12-19 | DSH bundle: ships the skill as a plugin for DeepSeek Harness |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 4AM-Forever/dsh-token-usage
- Ainxin-1/dsh-local-models
- amazon-yu/dsh-skill-link-sentinel
- Anionex/dsh-eye-care
- Anionex/dsh-pinned-sessions
- Arekosandoru/dsh-pet-ru
- corvus-dsh/dsh-graft-slice
- corvus-dsh/dsh-memory
- EthanYoQ/Invoice-Downloader
- HANPU5838/recallnest
- huanxingyunmo/dsh-inform
- jing-hy/dsh-unified-market
- Lewis973/dsh-self-quiz
- lw24-1936/dsh-cognition-hud
- lw24-1936/dsh-memweave
- menghuanshiguang/bilibili-downloader-dsh
- menghuanshiguang/devctl-dsh
- menghuanshiguang/dsh-sunder
- Mgeeeeee/dsh-ui-personalization
- MuChen969/dsh-magpie
- peach0x33a/dsh-autofill-model-metadata
- qsjzqssh/mc-hud
- Rycbartbad/dsh-key-manager
- sixiyueyai/dsh-qwen-paint
- SpeakingBottle/dsh-super-agent
- StarKnight1994/dsh-session-groups
- summer-521/deepseek-harness-swift
- xing666173/dsh-bridge-preview
- yousj666/dsh-audio-converter
- zhirai-tech/dsh-token-manager
- zuodazuoqiang001/dsh-pet
