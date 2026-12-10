# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-10**
- 快照日期 / Snapshot date: **2026-12-10 (UTC)**
- 待审核 / Pending: **281**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **50**
- Star 异常增长 / Star-growth alerts: **8** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-09** / vs previous snapshot **2026-12-09**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **8**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20302 | +485 | 715 | 118d | 日增百星 | 日增 +485★；已不进榜单 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 96528 | +453 | 2771 | 76d | 日增百星 | 日增 +453★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 13154 | +394 | 1441 | 1115d | 日增百星 | 日增 +394★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 19430 | +199 | 1934 | 212d | 日增百星 | 日增 +199★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 111730 | +164 | 12571 | 225d | 日增百星 | 日增 +164★；已不进榜单 |
| ⚠️ [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) | 已核准 / approved | 1510 | +161 | 131 | 22d | 日增百星 | 日增 +161★；已不进榜单 |
| ⚠️ [Minglink/dsh-jailbreak-workflow](https://github.com/Minglink/dsh-jailbreak-workflow) | 已核准 / approved | 2603 | +127 | 787 | 38d | 日增百星 | 日增 +127★ |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 77722 | +119 | 2828 | 442d | 日增百星 | 日增 +119★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `stairclimber/dsh-english-prompt` → `voidenso/dsh-english-prompt` — owner changed — transfer needs review
- `one241/dsh-team-default-on` → `Elon241/dsh-team-default-on` — owner changed — transfer needs review
- `yumingxuan675-droid/dsh-skill-link-sentinel` → `amazon-yu/dsh-skill-link-sentinel` — owner changed — transfer needs review
- `ddwcnm7891-collab/plugscan` → `czlovelyq/plugscan` — owner changed — transfer needs review
- `slatiest/dsh-p5-bots` → `RadahnsHorse/dsh-p5-bots` — owner changed — transfer needs review
- `slatiest/dsh-p5-theme` → `RadahnsHorse/dsh-p5-theme` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `dshfast/dshfast` — identity change: repository id 1481666353 → 1490419331 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [kaipuyun/dsh-ucap-kb](https://github.com/kaipuyun/dsh-ucap-kb) | 4 | 2026-12-09 | 2026-12-10 | 为 DeepSeek Harness 提供开普云知识库接入与语义检索能力，实现企业私域知识的无缝浏览与高效召回。 |
| 2 | [Aletech-Solutions/dsh-generative](https://github.com/Aletech-Solutions/dsh-generative) | 3 | 2026-12-10 | 2026-12-10 | Local-GPU generative studio for the dsh web UI: images, video with sound, music, voice and 3D from your own ComfyUI server |
| 3 | [atomic-kernel/dsh-imi](https://github.com/atomic-kernel/dsh-imi) | 3 | 2026-11-22 | 2026-12-10 | Instant Messaging Interface for DeepSeek Harness — QQ / WeChat / Telegram / Feishu / fake-tui. |
| 4 | [hanjc24/dsh-thu-learn](https://github.com/hanjc24/dsh-thu-learn) | 3 | 2026-12-08 | 2026-12-10 | deepseek harness插件，让agent访问网络学堂 |
| 5 | [Meltllsy/dsh-session-attention](https://github.com/Meltllsy/dsh-session-attention) | 3 | 2026-10-11 | 2026-12-10 | DSH 会话提醒：agent 跑完一轮 / 向你提问 / 需要审批时发系统通知与提醒音，外加活跃会话悬浮球。Session attention notifications for DeepSeek Harness (DSH). |
| 6 | [nazharmooduto37-hue/dsh-kezhou](https://github.com/nazharmooduto37-hue/dsh-kezhou) | 3 | 2026-12-09 | 2026-12-10 | 刻舟求剑 · DeepSeek Harness 插件：划词弹出解析/提问浮层，答案不进对话上下文 |
| 7 | [cjb1234567/dsh-desktop-remote](https://github.com/cjb1234567/dsh-desktop-remote) | 2 | 2026-11-09 | 2026-12-10 | DSH Desktop Remote — enter a remote computer's native DeepSeek Harness UI and working environment over a trusted encrypted LAN connection. |
| 8 | [DRAG0NM/Bridge-DSH](https://github.com/DRAG0NM/Bridge-DSH) | 2 | 2026-11-10 | 2026-12-10 | Visible delegation control panel and TLS-pinned MCP bridge for DeepSeek Harness (Web &amp; Desktop) |
| 9 | [KXL946/dsh-multi-model-council](https://github.com/KXL946/dsh-multi-model-council) | 2 | 2026-12-09 | 2026-12-10 | 在一次对话里同时问多个模型，把回答折回同一处 —— 并行征询、投票聚合、两轮辩论、串行接力、规则路由。DSH 插件，零运行时依赖。 |
| 10 | [mohammadatiq472-source/dsh-tripo-connector](https://github.com/mohammadatiq472-source/dsh-tripo-connector) | 2 | 2026-12-09 | 2026-12-10 | Connect Tripo Studio's remote MCP server to DSH (MCP, not the Tripo API). 39 mcp__tripo__* tools on your Studio subscription: image/text-to-3D, PBR textures, rigging, animation, export. |
| 11 | [shinji00222/collective-intelligence](https://github.com/shinji00222/collective-intelligence) | 2 | 2026-11-17 | 2026-12-10 | 群体智能 · Collective Intelligence for DeepSeek Harness |
| 12 | [strongterman-hub/dsh-without-waiting-for-compaction](https://github.com/strongterman-hub/dsh-without-waiting-for-compaction) | 2 | 2026-12-09 | 2026-12-10 | DSH Without Waiting for Compaction — Context Curator. Proactive context review and offloading for long DeepSeek Harness sessions. |
| 13 | [yifengjiu/dsh-task](https://github.com/yifengjiu/dsh-task) | 2 | 2026-12-09 | 2026-12-10 | DeepSeek Harness 的任务面板与文档管家插件（SDD）：跨会话任务、证据归档、任务文档自动维护 |
| 14 | [zhiruiai/dsh-livo-mind-mem-plugin](https://github.com/zhiruiai/dsh-livo-mind-mem-plugin) | 2 | 2026-12-08 | 2026-12-10 | Long-term conversational memory for DeepSeek Harness, inspired by the Livo team's MindMem paper. Includes Chinese PerLTQA benchmarks against Mem0. |
| 15 | [1122438/We-Plugin0](https://github.com/1122438/We-Plugin0) | 1 | 2026-11-05 | 2026-12-10 | 给一个会话，一张不可见的角色卡。DeepSeek Harness 的会话级角色扮演插件。 |
| 16 | [1122438/We-Plugin1](https://github.com/1122438/We-Plugin1) | 1 | 2026-12-09 | 2026-12-10 | DeepSeek Harness 插件：会话保险箱。给工作文件夹或选中的对话上一道锁，上锁后从侧栏、搜索、计数里彻底消失。 |
| 17 | [3878146812-cloud/dsh-plugin-rules](https://github.com/3878146812-cloud/dsh-plugin-rules) | 1 | 2026-11-30 | 2026-12-10 | DeepSeek Harness plugin: inject user-defined global rules into every model request at the highest prompt priority. |
| 18 | [Andyzqy/dsh-editor-opener](https://github.com/Andyzqy/dsh-editor-opener) | 1 | 2026-12-08 | 2026-12-10 | dsh直接打开外部编辑器插件 |
| 19 | [Archmonger/dsh-user-input-markdown](https://github.com/Archmonger/dsh-user-input-markdown) | 1 | 2026-12-09 | 2026-12-10 | Render submitted user chat bubbles as markdown in DeepSeek Harness (DSH) with the same native MarkdownText path used for LLM responses. |
| 20 | [codieh/dsh-screen](https://github.com/codieh/dsh-screen) | 1 | 2026-11-21 | 2026-12-10 | Turn moments on your screen into memories your AI can recall in conversation. A DeepSeek Harness plugin for macOS and Windows. |
| 21 | [czlovelyq/plugscan](https://github.com/czlovelyq/plugscan) | 1 | 2026-12-08 | 2026-12-10 | Not an antivirus: give an ordinary user a clean / review / suspicious / critical verdict on whether an AI plugin, npm package or skill pack stays out of bounds. |
| 22 | [eric05041227-design/ai-skills](https://github.com/eric05041227-design/ai-skills) | 1 | 2026-08-08 | 2026-12-10 | AIGC熵减行者涛哥的 AI 技能包合集（AIGC 短视频、热点新闻短片、公众号深度文章） |
| 23 | [fangfang19/dsh-plugin-weisheng-scrm](https://github.com/fangfang19/dsh-plugin-weisheng-scrm) | 1 | 2026-12-10 | 2026-12-10 | 微盛企微管家 SCRM 的 DeepSeek Harness 插件：挂载 MCP 端点，走 OAuth 授权 |
| 24 | [KinneeeyQAQ/dsh-plugins](https://github.com/KinneeeyQAQ/dsh-plugins) | 1 | 2026-12-09 | 2026-12-10 | Two local-first DeepSeek Harness plugins: a day cycle journal and a learning loop accelerator. |
| 25 | [Lochad2006/dsh-plugin-fenggu](https://github.com/Lochad2006/dsh-plugin-fenggu) | 1 | 2026-12-09 | 2026-12-10 | Peak/off-peak scheduler for DeepSeek Harness: mark sessions, pause them (with subagents) during DeepSeek API peak hours, resume them off-peak. Sidebar menu, slash command, and agent tool. |
| 26 | [lusihan11/dsh-mcp-dock](https://github.com/lusihan11/dsh-mcp-dock) | 1 | 2026-12-09 | 2026-12-10 | MCP 拓展坞：给 DSH 用的 MCP 清单化安装/启停/体检/工具试调，带宿主自启与本地 Web 面板 |
| 27 | [Meltllsy/dsh-todo-reminder](https://github.com/Meltllsy/dsh-todo-reminder) | 1 | 2026-10-11 | 2026-12-10 | DSH 的全局个人待办：面板 + 右缘待办条 + 到期提醒；到期可一键交给 agent 真去做（Host 侧执行，关页面也跑完）。A global todo list and due-time reminders for DeepSeek Harness (DSH). |
| 28 | [mutoharohfiqhiabcd-source/dsh-lead-panel](https://github.com/mutoharohfiqhiabcd-source/dsh-lead-panel) | 1 | 2026-10-09 | 2026-12-10 | 在 DSH 输入框旁加一个「领导」按钮：领导可在 DSH 官方 / Codex / Claude Code 之间切换，模型直接换、平台一键打开；单平台 / 分工 / 会诊 / 流水线四种协作模式，实时看 token、金额与用时。团队与 harness 能力都来自 DSH 官方，插件只做面板。 |
| 29 | [mutoharohfiqhiabcd-source/dsh-updater](https://github.com/mutoharohfiqhiabcd-source/dsh-updater) | 1 | 2026-09-05 | 2026-12-10 | DeepSeek Harness 自动检测与更新器：Windows 桌面小工具 + DSH 网页版插件（会话标题栏「检测 / 回滚 / 版本」） |
| 30 | [NoNameLeGo/dsh-stock-pet](https://github.com/NoNameLeGo/dsh-stock-pet) | 1 | 2026-12-03 | 2026-12-10 | 侧栏三市场实时行情 + 让 dsh-pet 的大肥鱼模拟炒股（纯娱乐模拟盘，无真实交易） |
| 31 | [qcy-good/dsh-cost-footer](https://github.com/qcy-good/dsh-cost-footer) | 1 | 2026-11-06 | 2026-12-10 | Real per-turn CNY cost in the DeepSeek Harness completed-turn footer, folded from the session log with a local price table. |
| 32 | [RadahnsHorse/dsh-p5-theme](https://github.com/RadahnsHorse/dsh-p5-theme) | 1 | 2026-12-08 | 2026-12-10 | P5 主题插件 · DeepSeek Harness 桌面 Web 界面 |
| 33 | [Shirakawa-ori/dsh-load-rings](https://github.com/Shirakawa-ori/dsh-load-rings) | 1 | 2026-12-09 | 2026-12-10 | Four composer rings showing the CPU, memory, GPU and VRAM load of the machine running DSH, with exact figures on hover. |
| 34 | [sxie19300-create/dsh-model-quality-guard](https://github.com/sxie19300-create/dsh-model-quality-guard) | 1 | 2026-12-09 | 2026-12-10 | Passive model-quality guard for DeepSeek Harness: zero-extra-request observation, synthetic paired probes, and a DEGRADED-only high-risk tool gate. |
| 35 | [tianshiemo7/dsh-boot-splash](https://github.com/tianshiemo7/dsh-boot-splash) | 1 | 2026-12-09 | 2026-12-10 | DeepSeek Harness Desktop startup splash: a native splash window driven by the Host's real plugin-activation progress, plus an in-page overlay for the served Web GUI, styled after DSH's own boot card. |
| 36 | [TrezzyCode/ai_prompt_better](https://github.com/TrezzyCode/ai_prompt_better) | 1 | 2026-12-09 | 2026-12-10 | 把含糊的提示词草稿改写成可执行任务书：判定请求类型、六维度补全、逐字保真、绝不追问。一套提示词三种用法：零依赖 CLI、任意智能体 skill、DSH 插件。 |
| 37 | [Usenameisvery/dsh-permanent-session-delete](https://github.com/Usenameisvery/dsh-permanent-session-delete) | 1 | 2026-12-09 | 2026-12-10 | Permanently deletes a DSH session from its sidebar menu through the official slot: one confirmation removes the log, archive/pin state and cached projections. |
| 38 | [voidenso/dsh-english-prompt](https://github.com/voidenso/dsh-english-prompt) | 1 | 2026-11-11 | 2026-12-10 | DeepSeek Harness plugin: translates prompts into English with your own model and keeps answers in your language. |
| 39 | [W5U7/dsh-pet-eye](https://github.com/W5U7/dsh-pet-eye) | 1 | 2026-11-26 | 2026-12-10 | 给 DeepSeek Harness 的 dsh-pet 加上屏幕观察。 |
| 40 | [Woshidawenxi/PageBigBang-Skill](https://github.com/Woshidawenxi/PageBigBang-Skill) | 1 | 2026-12-09 | 2026-12-10 | Bang! Make your agent’s HTML reports and dashboards editable. |
| 41 | [xiangzi111111/dsh-config-backup](https://github.com/xiangzi111111/dsh-config-backup) | 1 | 2026-12-09 | 2026-12-10 | Auto-backup every DeepSeek Harness configuration on boot, with one-click restore after a factory reset. / DSH 配置自动备份插件，恢复出厂后一键还原。 |
| 42 | [xiangzi111111/dsh-repo-promo](https://github.com/xiangzi111111/dsh-repo-promo) | 1 | 2026-12-09 | 2026-12-10 | One-command promotion kit generator for GitHub projects: platform-ready copy for WeChat/QQ/Douyin/Xiaohongshu/Weibo/Zhihu/V2EX plus share poster. / DSH 项目推广插件，一键生成全平台宣传物料包。 |
| 43 | [xiaoxin3309/dsh-mini](https://github.com/xiaoxin3309/dsh-mini) | 1 | 2026-10-28 | 2026-12-10 | DSH mini window: pop the current session into an always-on-top WebView2 popout (screenshots, selection pill, global hotkeys) |
| 44 | [Xingcheng-wang/dsh-showplugin](https://github.com/Xingcheng-wang/dsh-showplugin) | 1 | 2026-12-09 | 2026-12-10 | Read-only inspector for the running DSH Cordis composition: plugin fibers, service dependencies, event traffic, a force-directed graph, a mind map, a sortable table, and an agent tool. |
| 45 | [XinwangTao/dsh-git-tree](https://github.com/XinwangTao/dsh-git-tree) | 1 | 2026-12-09 | 2026-12-10 | DSH 右侧栏的多泳道事件树：一个泳道一个子 Agent，派活/审查/交付各留各的痕；顶部工具条可真的启动本机软件 |
| 46 | [XinwangTao/dsh-plugin-media-downloader](https://github.com/XinwangTao/dsh-plugin-media-downloader) | 1 | 2026-12-09 | 2026-12-10 | DeepSeek Harness plugin: resolve and download public short-video links (X / Douyin / TikTok) in one transaction - pluggable provider chain, Range resume, magic-number verification. MIT. |
| 47 | [yancanny/dsh-plugin-melete](https://github.com/yancanny/dsh-plugin-melete) | 1 | 2026-11-08 | 2026-12-10 | Melete for DSH — A DeepSeek Harness plugin to debrief and reflect on your AI collaboration literacy. ｜ DSH 插件：复盘你与 AI 的协作习惯与协作素养。 |
| 48 | [zjbb2000/dsh-bilibili-live](https://github.com/zjbb2000/dsh-bilibili-live) | 1 | 2026-12-09 | 2026-12-10 | Bilibili live panel for DeepSeek Harness: up to 9 rooms in one grid tab, realtime danmaku, floating windows and wallpaper backgrounds. |
| 49 | [zjlgy610/dsh-memory-plugins](https://github.com/zjlgy610/dsh-memory-plugins) | 1 | 2026-12-09 | 2026-12-10 | 两个 DeepSeek Harness 本地插件：长对话记忆召回（SimHash + BM25）与时间提示（三小时空闲提醒）。纯 Node.js，零依赖，数据全部留在本机。 |
| 50 | [Zmang-Tech/dsh-mcp-store](https://github.com/Zmang-Tech/dsh-mcp-store) | 1 | 2026-12-09 | 2026-12-10 | MCP Store for DeepSeek Harness: a sidebar console to manage MCP servers, test connections, browse tools, inspect plugins, and install from the ModelScope MCP plaza (with a local index and curated fallback). |
| 51 | [Zmang-Tech/dsh-reverse-engine](https://github.com/Zmang-Tech/dsh-reverse-engine) | 1 | 2026-12-04 | 2026-12-10 | Reverse-engineering workspace plugin for DeepSeek Harness (DSH): an agent tool bridge over 274 local REA analysis operations, plus a sidebar console with engine status, a runnable tool catalog and one-click MCP registration. · REA 逆向分析工作台 |
| 52 | [123lbx/dsh-plugin-clarify-first](https://github.com/123lbx/dsh-plugin-clarify-first) | 0 | 2026-12-09 | 2026-12-10 | 先问后做（Clarify-First）：DSH / Cordis 插件，先调研、四象问卷确认后再执行。 |
| 53 | [16bh/dsh-bluetooth-battery](https://github.com/16bh/dsh-bluetooth-battery) | 0 | 2026-12-09 | 2026-12-10 | 在 DeepSeek Harness 底栏显示 Mac 已连接蓝牙设备的电量。 |
| 54 | [16bh/dsh-ginkgo-theme](https://github.com/16bh/dsh-ginkgo-theme) | 0 | 2026-12-09 | 2026-12-10 | 沉浸式银杏林、暖金阅读遮罩与缓落银杏叶的 DSH 主题 |
| 55 | [16bh/dsh-netease-lyrics](https://github.com/16bh/dsh-netease-lyrics) | 0 | 2026-12-09 | 2026-12-10 | DSH 插件：在底栏中央显示网易云音乐的同步歌词与播放控制 |
| 56 | [508729728qq/deskmate-bridge](https://github.com/508729728qq/deskmate-bridge) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness bridge for the Deskmate desktop pet: tool-activity awareness (names only), host-model pet speech, auto-launch. 小棉袄桌宠桥接插件 |
| 57 | [709814397-web/dsh-inline-ask](https://github.com/709814397-web/dsh-inline-ask) | 0 | 2026-12-09 | 2026-12-10 | Ask about any DSH reply in place: a chevron in the message action strip opens a follow-up panel that answers in isolation or records into the conversation. |
| 58 | [A-0lie9-Z/dsh-skill-hub](https://github.com/A-0lie9-Z/dsh-skill-hub) | 0 | 2026-12-07 | 2026-12-10 | Sidebar skill inventory for DeepSeek Harness: scan local Agent Skills, show install source and DSH callability, and manage them end-to-end. |
| 59 | [a8848a1/dsh-affinity](https://github.com/a8848a1/dsh-affinity) | 0 | 2026-12-05 | 2026-12-10 | SurfCore QQ bridge affinity &amp; mood settings page for DeepSeek Harness |
| 60 | [a903067276-rgb/dsh-auto-archive](https://github.com/a903067276-rgb/dsh-auto-archive) | 0 | 2026-12-10 | 2026-12-10 | Rule-based automatic session archiving for DSH: keeps the sidebar clean without deleting history |
| 61 | [ak471220/dsh-snowbreak-vow](https://github.com/ak471220/dsh-snowbreak-vow) | 0 | 2026-12-09 | 2026-12-10 | 尘白恒约 · DeepSeek Harness 窗口伴侣与双来源额度卡 |
| 62 | [akira5646/dsh-teahouse](https://github.com/akira5646/dsh-teahouse) | 0 | 2026-12-09 | 2026-12-10 | AI 茶话会（DSH 插件）—— 把多款大模型拉进同一个群，支持自定义人设头像、语速滑条、右键引用闲聊与需求开会出纪要。 |
| 63 | [akisukaro/dsh-turn-error-retry](https://github.com/akisukaro/dsh-turn-error-retry) | 0 | 2026-12-09 | 2026-12-10 | DSH plugin: a Retry button beside a failed-turn notice, using the composer Continue-generating path. |
| 64 | [albedo-1/dsh-auto-plan-mode](https://github.com/albedo-1/dsh-auto-plan-mode) | 0 | 2026-12-09 | 2026-12-10 | Enter plan mode automatically for every message in DeepSeek Harness. Per-conversation switch; works around the plan-mode state divergence in DSH 0.2. |
| 65 | [alei37/dsh-english-coach](https://github.com/alei37/dsh-english-coach) | 0 | 2026-12-09 | 2026-12-10 | CET-6 English coach plugin for DSH: real exam listening &amp; reading, sentence shadowing, ECDICT + FSRS vocabulary, AI reading coach. |
| 66 | [alei37/dsh-lectero](https://github.com/alei37/dsh-lectero) | 0 | 2026-12-09 | 2026-12-10 | Read your local paper library inside the DSH right sidebar: PDF.js rendering, real text selection, annotations, evidence matrix, AI guide. |
| 67 | [ALexoyXD/dsh-free-time](https://github.com/ALexoyXD/dsh-free-time) | 0 | 2026-12-09 | 2026-12-10 | 给 DSH 的一段自由时间：拿现实世界的小时当预算，一轮一轮往下做事。 |
| 68 | [Allisam-c/dsh-connect-qoder-continued](https://github.com/Allisam-c/dsh-connect-qoder-continued) | 0 | 2026-12-09 | 2026-12-10 | Connect Qoder (Lingma CN / international) models to DeepSeek Harness through their PATs, with a multi-account pool, daily check-in, automatic failover, and a read-only credits overview. |
| 69 | [amazon-yu/dsh-skill-link-sentinel](https://github.com/amazon-yu/dsh-skill-link-sentinel) | 0 | 2026-12-07 | 2026-12-10 | Zero-dependency static auditor for SKILL.md repos &amp; DSH plugins: affiliate/commission attribution + egress disclosure verification. CLI, DSH plugin &amp; GitHub Action. |
| 70 | [Anarrogantcat/dsh-identity-v2](https://github.com/Anarrogantcat/dsh-identity-v2) | 0 | 2026-12-09 | 2026-12-10 | 大肥鱼 v2：有灵魂的 AI 鲸鱼娘。core/ 不认识任何通道，channels/ 只做翻译。 |
| 71 | [AndreyFerral/dsh-plugin-translator-ru](https://github.com/AndreyFerral/dsh-plugin-translator-ru) | 0 | 2026-11-29 | 2026-12-10 | Офлайн-переводчик RU ⇄ EN для DeepSeek Harness (CPU, 0 МБ VRAM, Qwen3.8-Flash-Next-Coder). Переводит ваш промпт на английский для модели, а её ответ на лету возвращает по-русски - без поломки кода и таблиц. |
| 72 | [anrongjie/dsh-flutter-plugin](https://github.com/anrongjie/dsh-flutter-plugin) | 0 | 2026-12-09 | 2026-12-10 | Flutter and Dart development for DeepSeek Harness: entry, UI, testing, release and HarmonyOS skills plus the bundled Dart and Flutter skill packs, and a Flutter agent preset wired to the Dart and HarmonyOS MCP servers. |
| 73 | [aporb/dsh-hermes-acp](https://github.com/aporb/dsh-hermes-acp) | 0 | 2026-12-10 | 2026-12-10 | Bridge DeepSeek Harness sessions to a Hermes Agent over the Agent Client Protocol (ACP), local or across SSH: tools, named sessions, MCP shim. |
| 74 | [aturzone/dsh-harness-tuning](https://github.com/aturzone/dsh-harness-tuning) | 0 | 2026-12-09 | 2026-12-10 | Evidence-driven self-tuning for DeepSeek Harness: audit, performance-review, and finding-triage skills plus a keyless session monitor. |
| 75 | [b1ghawk119/dsh-go-responses-plus](https://github.com/b1ghawk119/dsh-go-responses-plus) | 0 | 2026-12-10 | 2026-12-10 | Experimental native Android DSH GO panel for Responses service tiers, hosted search and compaction |
| 76 | [baihui3311/dsh-clamp](https://github.com/baihui3311/dsh-clamp) | 0 | 2026-12-09 | 2026-12-10 | DSH AI Clamp/Fixture (personal edition) plugin for DeepSeek Harness — zero-dependency, local node:sqlite, offline-ready. 中文：本地AI工装夹具管理，零外部依赖，断网可用，支持局域网多端扫码访问。 |
| 77 | [baihui3311/dsh-tooling](https://github.com/baihui3311/dsh-tooling) | 0 | 2026-12-09 | 2026-12-10 | DSH AI Tooling (personal edition) plugin for DeepSeek Harness — zero-dependency, local node:sqlite, offline-ready. 中文：本地AI刀具管理，零外部依赖，断网可用，支持局域网多端扫码访问。 |
| 78 | [BoredTape/dsh-computer-use-linux-x11](https://github.com/BoredTape/dsh-computer-use-linux-x11) | 0 | 2026-12-09 | 2026-12-10 | Linux X11 native Computer Use provider for DeepSeek Harness with a blue virtual cursor and XTest input. |
| 79 | [Calvin1-tech/dsh-thinking-map](https://github.com/Calvin1-tech/dsh-thinking-map) | 0 | 2026-12-09 | 2026-12-10 | DSH 插件 + skill：聊天里的 thinkmap 代码块实时长成思维图（语义边 / 诚实状态 / 呼吸节点），附单页 HTML 模板。Live reasoning-graph renderer for DeepSeek Harness. |
| 80 | [cancan315/dsh-plugin-coord](https://github.com/cancan315/dsh-plugin-coord) | 0 | 2026-12-09 | 2026-12-10 | 会话协同：DeepSeek Harness 跨会话协同插件。列出、读取、唤醒同工作区的其它会话。 |
| 81 | [catoxide/dsh-worktree-board](https://github.com/catoxide/dsh-worktree-board) | 0 | 2026-12-09 | 2026-12-10 | Worktree board for DeepSeek Harness: see every checkout of a repository in the right sidebar, judge ahead/behind by real content instead of commit count, and merge with an explicit strategy. |
| 82 | [chenxubin2016/dsh-ffmpeg-skill](https://github.com/chenxubin2016/dsh-ffmpeg-skill) | 0 | 2026-12-10 | 2026-12-10 | Brings the ffmpeg-skill agent skill into DeepSeek Harness: 42 local FFmpeg tools for cutting, joining, reframing, captions, audio cleanup, loudness, sync, and platform exports, with a probe-first / verify-last workflow. No cloud calls, no API keys. |
| 83 | [chenzerozero/openalex4dsh](https://github.com/chenzerozero/openalex4dsh) | 0 | 2026-12-09 | 2026-12-10 | OpenAlex academic workflow: paper search / single-work deep dive / PDF download / BibTeX export / entity lookup / Zotero-visible path translation (WSL→UNC). Zotero import is performed by the zotero MCP tools — the plugin never writes to Zotero itself. The settings page holds the OpenAlex API key and shows Zotero MCP reachability. |
| 84 | [chnanxu/dsh-theme-siji](https://github.com/chnanxu/dsh-theme-siji) | 0 | 2026-12-07 | 2026-12-10 | 四时 Siji：DeepSeek Harness Web 四季主题，提供自动换季、明暗配色、WebGPU 天气与磨砂玻璃输入框。 |
| 85 | [colin4k/dsh-gowa-whatsapp-mcp](https://github.com/colin4k/dsh-gowa-whatsapp-mcp) | 0 | 2026-12-10 | 2026-12-10 | DeepSeek Harness bundle: bridge the local GoWA WhatsApp gateway over MCP (mcp__whatsapp__* tools) |
| 86 | [colin4k/dsh-workboard](https://github.com/colin4k/dsh-workboard) | 0 | 2026-12-09 | 2026-12-10 | Read-only work overview dashboard for DeepSeek Harness: sessions, tasks, schedules and goals aggregated from local DSH data |
| 87 | [constare/dsh-model-deck](https://github.com/constare/dsh-model-deck) | 0 | 2026-11-21 | 2026-12-10 | DSH 模型选择插件：模型分组 / 界面美化 / 进度条 |
| 88 | [Criss-777/dsh-deepseek-cost-monitor](https://github.com/Criss-777/dsh-deepseek-cost-monitor) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek billing period, token prices and account balance in the composer dock. |
| 89 | [Criss-777/dsh-send-key](https://github.com/Criss-777/dsh-send-key) | 0 | 2026-12-09 | 2026-12-10 | Enter inserts a line break in the DSH composer; Ctrl/Cmd+Enter sends. |
| 90 | [CuillaUI/dsh-download-progress](https://github.com/CuillaUI/dsh-download-progress) | 0 | 2026-11-22 | 2026-12-10 | Frosted-glass download progress overlay for DeepSeek Harness (DSH) — 本地修复版 v0.5.1：SHELL_TOOLS 白名单补上 ops_bash，修复宿主升级后进度条不出现 |
| 91 | [CyberHunter775/dsh-auto-split](https://github.com/CyberHunter775/dsh-auto-split) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness 插件：输入框「自动拆分子agent」开关，复杂任务默认拆分给多个子 agent 并行处理，节省主对话上下文 |
| 92 | [CyberHunter775/dsh-prompt-manager](https://github.com/CyberHunter775/dsh-prompt-manager) | 0 | 2026-12-10 | 2026-12-10 | DSH (DeepSeek Harness) plugin: prompt library with two-column manager and an input-toolbar chip; activating a prompt injects it into the system prompt. |
| 93 | [d86e/dsh-hive-panel](https://github.com/d86e/dsh-hive-panel) | 0 | 2026-12-03 | 2026-12-10 | Hive board and queen mode inside DSH Web: a conversation view scoped to the Session's repository. |
| 94 | [d86e/dsh-hive-runner](https://github.com/d86e/dsh-hive-runner) | 0 | 2026-12-03 | 2026-12-10 | DSH host plugin for Hive: a resident supervisor that runs one DSH subagent per ready task card, with per-role worker limits and Hive tools. |
| 95 | [dantetest/dsh-plugin-sanitized-data](https://github.com/dantetest/dsh-plugin-sanitized-data) | 0 | 2026-12-10 | 2026-12-10 | DSH plugin for Sanitized Data: local redaction MCP tool cards and workbench entry. |
| 96 | [dmscode/dsh-dynamic-pins](https://github.com/dmscode/dsh-dynamic-pins) | 0 | 2026-12-09 | 2026-12-10 | 动态置顶：把常用对话固定在 DeepSeek Harness 侧边栏顶部，按工作区分组、可折叠并显示状态 |
| 97 | [dodokeke/dsh-voice-studio](https://github.com/dodokeke/dsh-voice-studio) | 0 | 2026-12-09 | 2026-12-10 | 给 DeepSeek Harness 的流式语音朗读插件：自定义云端音色、句子级情绪语气、首句合成完即开始播放 |
| 98 | [DRAG0NM/Matlab-DSH](https://github.com/DRAG0NM/Matlab-DSH) | 0 | 2026-12-01 | 2026-12-10 | Run MATLAB locally (MATLAB / GNU Octave) or in your signed-in MATLAB Online session from DeepSeek Harness. |
| 99 | [DRAG0NM/Protean-DSH](https://github.com/DRAG0NM/Protean-DSH) | 0 | 2026-12-02 | 2026-12-10 | Circuit design as data: a schematic, netlist and ERC engine that gives DeepSeek Harness agents a native EDA workflow. |
| 100 | [dshlead3518/dsh-yg-workbench-puls](https://github.com/dshlead3518/dsh-yg-workbench-puls) | 0 | 2026-12-09 | 2026-12-10 | OrangeDesk workbench plugin for DSH |
| 101 | [duduk233/mindmap-prompt](https://github.com/duduk233/mindmap-prompt) | 0 | 2026-12-09 | 2026-12-10 | 提示导图（Mindmap Prompt）：用思维导图来作为 AI 提示词 |
| 102 | [dushaobindoudou/dsh-fireworks](https://github.com/dushaobindoudou/dsh-fireworks) | 0 | 2026-12-09 | 2026-12-10 | 适用于 DeepSeek Harness（DSH）的 Fireworks AI 模型工作台，用自有样本比较模型并验证接入。 |
| 103 | [duskbreakmist/dsh-harness-bridge](https://github.com/duskbreakmist/dsh-harness-bridge) | 0 | 2026-12-09 | 2026-12-10 | Local queue and CLI for visible DeepSeek Harness Desktop sessions |
| 104 | [Eazed-Yu/dsh-maa-helper](https://github.com/Eazed-Yu/dsh-maa-helper) | 0 | 2026-12-04 | 2026-12-10 | MAA GUI setup, emulator provisioning, ADB diagnostics, and configuration helper for DeepSeek Harness. |
| 105 | [Elon241/dsh-team-default-on](https://github.com/Elon241/dsh-team-default-on) | 0 | 2026-12-02 | 2026-12-10 | 让 DeepSeek Harness 每个新会话默认开启「智能体团队协作」。Make Agent Teams default-on for every new Session in DeepSeek Harness. |
| 106 | [Elysia-JJ/dsh-live-status](https://github.com/Elysia-JJ/dsh-live-status) | 0 | 2026-12-09 | 2026-12-10 | 一眼看懂 DSH 在干什么：进程 / 计划 / 异常 / 最近动作 |
| 107 | [Elysia-laoda/dsh-dialogue-search](https://github.com/Elysia-laoda/dsh-dialogue-search) | 0 | 2026-12-09 | 2026-12-10 | DSH 左侧「对话净搜」：只检索真实用户与 AI 消息的本地会话搜索插件（FTS5 trigram、中文子串、净对话预览、HaloFlux 风格舞台）。主体 MIT，视觉衍生部分非商业。 |
| 108 | [eric05041227-design/dsh-universal-skin](https://github.com/eric05041227-design/dsh-universal-skin) | 0 | 2026-08-25 | 2026-12-10 | 为 DeepSeek Harness 打造的万能皮肤插件：16 套一键切换主题色板（含卡通/像素/铅笔/水粉等风格）、高清背景图上传、透明度与核心参数实时调整、一键随机换肤。纯 Client 实现，自动持久化。 |
| 109 | [eric05041227-design/langfont-client](https://github.com/eric05041227-design/langfont-client) | 0 | 2026-08-25 | 2026-12-10 | 为 DeepSeek Harness 提供 8 种语言（中/英/德/法/西/俄/日/韩）切换与 6 套字体预设（系统/微软雅黑/思源黑体/宋体/等宽/圆体），非原生语言通过 DOM 文本节点翻译层实现界面本地化。 |
| 110 | [eric05041227-design/link-reader](https://github.com/eric05041227-design/link-reader) | 0 | 2026-08-25 | 2026-12-10 | 通用链接内容读取工具：自动识别微信公众号文章、微信视频号、小红书笔记、B站/YouTube/抖音视频及普通网页，提取标题、作者、发布时间、简介、正文、图片与视频地址，并自动保存为 Markdown 到工作区。 |
| 111 | [EthanWang-FYI/dsh-opencode-go-model-updater](https://github.com/EthanWang-FYI/dsh-opencode-go-model-updater) | 0 | 2026-12-09 | 2026-12-10 | Keep your DeepSeek Harness (DSH) OpenCode Go model picker up to date and more informative. |
| 112 | [Ethereal-Space-one/produce-interactive-deck](https://github.com/Ethereal-Space-one/produce-interactive-deck) | 0 | 2026-12-09 | 2026-12-10 | 互动 HTML 演示制作与复审 Skill：从分镜、主支线到实播与识图复核。适配 Codex、Claude Code、Antigravity 与 DeepSeek Harness。 |
| 113 | [feelingkeep997/dsh-esp-idf](https://github.com/feelingkeep997/dsh-esp-idf) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness plugin: ESP-IDF project scaffolding, build, flash, monitor and clean tools |
| 114 | [feifandiv/dsh-queue-status](https://github.com/feifandiv/dsh-queue-status) | 0 | 2026-12-10 | 2026-12-10 | Queue status pill for DeepSeek Harness: a live indicator under the message composer showing whether the local model-gateway queue proxy is idle, generating, queuing, or unreachable. |
| 115 | [FF-KTA-RW/dsh-session-rewind](https://github.com/FF-KTA-RW/dsh-session-rewind) | 0 | 2026-12-09 | 2026-12-10 | 选定截断点，将截断点之前的对话移出模型可见上下文，达到与新开会话类似的效果，但本地会话历史仍完整保留，模型可按需回查。 |
| 116 | [forwardzz/dsh-clear-command](https://github.com/forwardzz/dsh-clear-command) | 0 | 2026-12-09 | 2026-12-10 | Adds /clear and /clearview to DeepSeek Harness: clear a session's history and model context, or hide the transcript without touching model memory. |
| 117 | [FTS-X/DSH-user-directive](https://github.com/FTS-X/DSH-user-directive) | 0 | 2026-12-09 | 2026-12-10 | DSH 插件：把用户自己的提示词设为基准规范，左侧栏编辑面板，可限定全部或指定工作区生效 |
| 118 | [FXXR205/dsh-page-refresh](https://github.com/FXXR205/dsh-page-refresh) | 0 | 2026-12-08 | 2026-12-10 | 给 DSH Web 界面加四个随时可用的「刷新页面」入口；不重启即可重载并恢复对话滚动位置。 |
| 119 | [gengkeke/polyprism](https://github.com/gengkeke/polyprism) | 0 | 2026-12-09 | 2026-12-10 | Cross-host visual skins for AI-native dev tools — themes, motion, typography and micro-interactions that feel native on Antigravity, DeepSeek Harness and beyond. |
| 120 | [GitHubZGJ/dsh-chinese-document-style](https://github.com/GitHubZGJ/dsh-chinese-document-style) | 0 | 2026-12-09 | 2026-12-10 | Chinese technical document style Skill for DeepSeek Harness |
| 121 | [GoshawkGGGG/dsh-fork](https://github.com/GoshawkGGGG/dsh-fork) | 0 | 2026-12-08 | 2026-12-10 |  Deepseek harness增强插件:提供DSH会话内Agent预设切换和会话分支切换工作区、Agent预设功能。Deepseek harness enhancement plugin:Provides branch switching workspace and Agent preset, as well as Agent preset switching function in DSH sessions. |
| 122 | [gosutry/dsh-message-amend](https://github.com/gosutry/dsh-message-amend) | 0 | 2026-12-04 | 2026-12-10 | 会话界面给用户正文、助手正文/思考、用户图片加「编辑」，受保护地改写 DSH 会话日志。 / English: A DSH session editor: edit user text, assistant replies and reasoning, and chat images in place. Changes are written safely into the DSH session log, so the next model request sees them. |
| 123 | [GZ-AI-Native-Dev/dsh-commerce-plugin](https://github.com/GZ-AI-Native-Dev/dsh-commerce-plugin) | 0 | 2026-11-18 | 2026-12-10 | 电商视频插件 |
| 124 | [h897105167/deepseek-plastic-memories](https://github.com/h897105167/deepseek-plastic-memories) | 0 | 2026-12-09 | 2026-12-10 | Note-based memory plugin for DeepSeek Harness: send preview, full wire view, project memory. Apache-2.0. |
| 125 | [haigeek/dsh-mcp-ui](https://github.com/haigeek/dsh-mcp-ui) | 0 | 2026-12-09 | 2026-12-10 | A DeepSeek Harness (DSH) plugin that adds an MCP management section in Settings and an on-demand MCP tool picker in the conversation composer. |
| 126 | [hailaz-superagent/dsh-weixin](https://github.com/hailaz-superagent/dsh-weixin) | 0 | 2026-12-09 | 2026-12-10 | Personal WeChat (iLink) channel for DeepSeek Harness: chat with your agent from WeChat. |
| 127 | [handsome1025/dsh-prompt-boost](https://github.com/handsome1025/dsh-prompt-boost) | 0 | 2026-12-09 | 2026-12-10 | Prompt boost button for deepseek-harness: rewrites drafts with clearer goals, background, constraints and output requirements. |
| 128 | [HelloQingTao/dsh-image-lightbox-plus](https://github.com/HelloQingTao/dsh-image-lightbox-plus) | 0 | 2026-12-09 | 2026-12-10 | Upgrade the DeepSeek Harness conversation image viewer: zoom, pan, copy, download, pin-to-chat. |
| 129 | [HelloQingTao/dsh-power-menu](https://github.com/HelloQingTao/dsh-power-menu) | 0 | 2026-12-09 | 2026-12-10 | DSH 电源菜单插件：会话头部电源菜单（重启/退出等） |
| 130 | [higreter/dsh-weekly-goal](https://github.com/higreter/dsh-weekly-goal) | 0 | 2026-12-09 | 2026-12-10 | Workspace journal, weekly and monthly reports, and AI-assisted goal reviews for DeepSeek Harness. |
| 131 | [hiqishen/dsh-plugins](https://github.com/hiqishen/dsh-plugins) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness 插件 monorepo 与独立 npm 包 |
| 132 | [huanlis/dsh-glm-plugin](https://github.com/huanlis/dsh-glm-plugin) | 0 | 2026-12-09 | 2026-12-10 | GLM 额度面板：DeepSeek Harness (DSH) 插件，展示智谱 GLM Coding Plan 国内站（bigmodel.cn）的套餐额度与用量 |
| 133 | [huihui0927/dsh-offwork-countdown](https://github.com/huihui0927/dsh-offwork-countdown) | 0 | 2026-12-09 | 2026-12-10 | 下班倒计时：DSH 输入框胶囊 + 桌面悬浮小女仆（原生 exe，输入上班时间自动倒计时 8/8.5 小时） |
| 134 | [JAKE-art-111/egress-ghost](https://github.com/JAKE-art-111/egress-ghost) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness plugin: mask your egress IP and continuously prove it — local gateway, mihomo control, exposure probes, WebRTC counter-recon. 出口伪装与暴露面监控。 |
| 135 | [JamesH-04/real-working-memory](https://github.com/JamesH-04/real-working-memory) | 0 | 2026-12-09 | 2026-12-10 | Turn-boundary working-memory folding for DeepSeek Harness |
| 136 | [JasonSong0215/dsh-advisor-mode](https://github.com/JasonSong0215/dsh-advisor-mode) | 0 | 2026-12-09 | 2026-12-10 | A read-only advisor for DeepSeek Harness: a second agent reviews the whole conversation and the result images before each turn. |
| 137 | [jett1011586853/dsh-qinghua-console](https://github.com/jett1011586853/dsh-qinghua-console) | 0 | 2026-10-26 | 2026-12-10 | 情话中转站官方 DSH 插件：设置页邮箱注册，自动创建 GPT / Claude / DeepSeek 分组 API Key，模型一键导入，支持扫码充值。 |
| 138 | [JIRBOY/dsh-work-supervisor](https://github.com/JIRBOY/dsh-work-supervisor) | 0 | 2026-12-09 | 2026-12-10 | Idle-aware supervisor for the DeepSeek Harness lead agent: reminds a session that still has unfinished todos, an active goal, or a failed turn, and stays silent when there is nothing to push. |
| 139 | [joythatway/dsh-offpeak-send](https://github.com/joythatway/dsh-offpeak-send) | 0 | 2026-11-14 | 2026-12-10 | DeepSeek Harness 谷价时发送插件：峰价排队，谷价自动发回同一会话 · Off-peak sending for DeepSeek Harness |
| 140 | [klebreis-fisher-martin/ds-portal-memory](https://github.com/klebreis-fisher-martin/ds-portal-memory) | 0 | 2026-12-08 | 2026-12-10 | DS-Portal-memory - a portable, human-readable long-term memory bank shared by DSH, Coopanion, and any AI agent that can read files or speak HTTP. |
| 141 | [laishiliuli/dsh-subagent-deck](https://github.com/laishiliuli/dsh-subagent-deck) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness 右栏子代理台：启动、查看、续聊与中断子代理，直接打开原生完整子对话。 A right-sidebar subagent deck for DeepSeek Harness. |
| 142 | [lanshan114514/dsh-model-agents-md](https://github.com/lanshan114514/dsh-model-agents-md) | 0 | 2026-12-09 | 2026-12-10 | Load model-specific AGENTS.md instruction files dynamically based on the active provider and model. |
| 143 | [Lean-Duong/dsh-mode-model-link](https://github.com/Lean-Duong/dsh-mode-model-link) | 0 | 2026-12-08 | 2026-12-10 | DSH bundle: one /mode action switches plan/build mode together with its model (Web GUI native) |
| 144 | [Lee2277-t/dsh-ocr-light](https://github.com/Lee2277-t/dsh-ocr-light) | 0 | 2026-12-09 | 2026-12-10 | Local offline OCR for DeepSeek Harness (PP-OCRv6 via light-ocr): ocr_image / ocr_pdf / ocr_status, no API cost, no vision model. |
| 145 | [Lee2277-t/dsh-subagent-bridge](https://github.com/Lee2277-t/dsh-subagent-bridge) | 0 | 2026-12-09 | 2026-12-10 | Mirror (not a GitHub fork) of Dogtiti/dsh-subagent-bridge (MIT): agent bridge between Codex/Claude Code and DSH. 上游为插件来源，本仓库只做本机打包测试。 |
| 146 | [Lee2277-t/dsh-tool-gate](https://github.com/Lee2277-t/dsh-tool-gate) | 0 | 2026-12-09 | 2026-12-10 | Session-level tool gating for DeepSeek Harness: hide tools a session will not use and reveal them when the conversation needs them. |
| 147 | [LetDshGreatAgain/dsh-plugin-index](https://github.com/LetDshGreatAgain/dsh-plugin-index) | 0 | 2026-12-09 | 2026-12-10 | DSH 插件索引：每日扫描 GitHub，产出可被 agent 检索的插件/技能目录（含官方市场格式与原生能力清单） |
| 148 | [Lexllo312/dsh-just-relax](https://github.com/Lexllo312/dsh-just-relax) | 0 | 2026-12-07 | 2026-12-10 | DeepSeek Harness (dsh-v0.2.2-rc.5) heatmap Easter egg plugin: click the egg to play Snake or Breakout right on the usage heatmap. |
| 149 | [Lexllo312/dsh-memory-rag](https://github.com/Lexllo312/dsh-memory-rag) | 0 | 2026-12-07 | 2026-12-10 | Vector-backed long-term memory RAG plugin for DeepSeek Harness (v0.2.2-rc.5): hybrid vector + BM25 recall, reranking, version chains, and cloud/local model backends. |
| 150 | [libertywing/endless-math-physics](https://github.com/libertywing/endless-math-physics) | 0 | 2026-12-09 | 2026-12-10 | Self-organizing math, physics, Lean, and research skill library for DeepSeek Harness (DSH), with an optional external skill-pack bridge. |
| 151 | [libertywing/endless-memory](https://github.com/libertywing/endless-memory) | 0 | 2026-12-09 | 2026-12-10 | Session-scoped long-horizon memory and reversible context pruning for DeepSeek Harness (DSH). |
| 152 | [libertywing/endless-plugins](https://github.com/libertywing/endless-plugins) | 0 | 2026-12-09 | 2026-12-10 | Market index (DSH format 1), GitHub Pages deployment, and technical reports for the Endless plugin family. |
| 153 | [linus-code/dsh-prompt-auto-enhancer](https://github.com/linus-code/dsh-prompt-auto-enhancer) | 0 | 2026-12-10 | 2026-12-10 | Prompt enhancer plugin for the dsh web composer |
| 154 | [LittleAlety/dsh-chatgpt-codex](https://github.com/LittleAlety/dsh-chatgpt-codex) | 0 | 2026-12-09 | 2026-12-10 | 把 ChatGPT 订阅账号（Plus/Pro/Team）接入 DeepSeek Harness：原生 OAuth、多账号池、额度看板，直接用 Codex 模型（不依赖 Codex CLI）。 |
| 155 | [Lore-Hex/dsh-trustedrouter](https://github.com/Lore-Hex/dsh-trustedrouter) | 0 | 2026-12-08 | 2026-12-10 | TrustedRouter provider and live attestation check for DeepSeek Harness. Includes trustedrouter/trusted, which runs only on confidential GPUs. |
| 156 | [lpc0387/dsh-peer](https://github.com/lpc0387/dsh-peer) | 0 | 2026-12-09 | 2026-12-10 | 多台 DeepSeek Harness 之间的联系层：悬浮呼吸球、跨设备会话、任务归属路由、共享台账、SSH 派活。A multi-device peer link for DeepSeek Harness. |
| 157 | [MaCos217/dsh-timing](https://github.com/MaCos217/dsh-timing) | 0 | 2026-12-10 | 2026-12-10 | DeepSeek Harness (dsh) plugin for rhythm-game BPM, offset, variable tempo, subdivision/NPS/stop gimmick detection, and offline interactive HTML workbench generation. |
| 158 | [maratizna/dsh-expenses](https://github.com/maratizna/dsh-expenses) | 0 | 2026-12-09 | 2026-12-10 | Cost, token and tool-call analytics for DeepSeek Harness sessions: per-folder and per-session breakdown, subagent roll-up, multi-currency pricing, local request journal. |
| 159 | [MarecGents/dsh-tool-ocr](https://github.com/MarecGents/dsh-tool-ocr) | 0 | 2026-12-09 | 2026-12-10 | deepseek harness plugin for OCR by using deepseek api |
| 160 | [MaRi23333/dsh-gpt-kit](https://github.com/MaRi23333/dsh-gpt-kit) | 0 | 2026-12-09 | 2026-12-10 | 在 Windows 版 DeepSeek Harness 中使用自己的 ChatGPT 订阅，管理账号、Token 用量和提示词缓存。第三方非官方插件。 |
| 161 | [maxadrom/dsh-plugin-gigaam-stt](https://github.com/maxadrom/dsh-plugin-gigaam-stt) | 0 | 2026-12-09 | 2026-12-10 | Local Russian/English dictation for DeepSeek Harness on a Rust worker (GigaAM v4): ~400MB instead of ~11GB, several times faster |
| 162 | [mingyuezai0/dsh-noname](https://github.com/mingyuezai0/dsh-noname) | 0 | 2026-12-09 | 2026-12-10 | 无名杀武将工坊：DSH 插件。把一句技能描述变成能跑的无名杀武将包——5887 技能参考库、AI 模仿生成、版本迭代与回退、立绘裁剪、后台任务。 |
| 163 | [MorseWayne/dsh-octopus](https://github.com/MorseWayne/dsh-octopus) | 0 | 2026-12-09 | 2026-12-10 | DSH Octopus Workbench for multi-agent tasks, account-aware smart routing, embedded AGY engine, and Git worktree review. |
| 164 | [mouzuan4/local-compact](https://github.com/mouzuan4/local-compact) | 0 | 2026-12-09 | 2026-12-10 | Deterministic local /compact for DSH (DeepSeek Harness): rule-based history extraction, zero model calls. |
| 165 | [mrtransition/dsh-poteto-kit](https://github.com/mrtransition/dsh-poteto-kit) | 0 | 2026-12-09 | 2026-12-10 | 一个 DSH bundle 同时提供：输入框上方的「土豆姐方法库」面板 + poteto-method skill，一次安装全都有 |
| 166 | [mujiannan/dsh-one-more-line](https://github.com/mujiannan/dsh-one-more-line) | 0 | 2026-12-09 | 2026-12-10 | Catch codebase bloat and architectural tilt early during vibecoding: a live right-sidebar panel for DeepSeek Harness (DSH) showing line-count trends, directory share drift, and file churn from local git. |
| 167 | [muou000/dsh-ssh](https://github.com/muou000/dsh-ssh) | 0 | 2026-12-05 | 2026-12-10 | @muou000/dsh-ssh DeepSeek Harness plugin |
| 168 | [muou000/dsh-workspace-chooser](https://github.com/muou000/dsh-workspace-chooser) | 0 | 2026-12-05 | 2026-12-10 | @muou000/dsh-workspace-chooser DeepSeek Harness plugin |
| 169 | [muou000/dsh-wsl](https://github.com/muou000/dsh-wsl) | 0 | 2026-12-05 | 2026-12-10 | @muou000/dsh-wsl DeepSeek Harness plugin |
| 170 | [mutucun/dsh-ComputerUse-ArchLinux](https://github.com/mutucun/dsh-ComputerUse-ArchLinux) | 0 | 2026-12-09 | 2026-12-10 | Computer Use for DeepSeek Harness on Arch Linux and niri. |
| 171 | [Naokoisme/dsh-session-sweep](https://github.com/Naokoisme/dsh-session-sweep) | 0 | 2026-12-09 | 2026-12-10 | Safe, non-blocking session deletion and workspace age cleanup plugin for DeepSeek Harness (DSH) |
| 172 | [Naruto-q/homo-lumo-orbital](https://github.com/Naruto-q/homo-lumo-orbital) | 0 | 2026-12-10 | 2026-12-10 | HOMO/LUMO orbital visualization skill and DSH plugin: Multiwfn cubes, VMD isosurfaces, shared energy-axis figures |
| 173 | [natgurlain/dsh-approvals-relay](https://github.com/natgurlain/dsh-approvals-relay) | 0 | 2026-12-09 | 2026-12-10 | Approval cards for DeepSeek Harness that reach you: subagent approvals in the lead conversation, and a Mac or phone notification while you are away |
| 174 | [natgurlain/dsh-dev-ports](https://github.com/natgurlain/dsh-dev-ports) | 0 | 2026-12-09 | 2026-12-10 | Dev server ports for DeepSeek Harness: agents take ports from your machine's port registry and give you friendly URLs |
| 175 | [natgurlain/dsh-queue-keeper](https://github.com/natgurlain/dsh-queue-keeper) | 0 | 2026-12-09 | 2026-12-10 | Queued messages survive DSH restarts: a conversation's queue that DeepSeek Harness drops when it stops is put back when the conversation returns |
| 176 | [ningbnii/dsh-archived-session-manager](https://github.com/ningbnii/dsh-archived-session-manager) | 0 | 2026-12-08 | 2026-12-10 | Manage archived DeepSeek Harness sessions: preview and delete them permanently, restore, reveal the log directory, export or import a session archive. |
| 177 | [o12354654/model-list-youhua](https://github.com/o12354654/model-list-youhua) | 0 | 2026-12-09 | 2026-12-10 | DSH 插件：把输入框的模型菜单改成「供应商 → 模型」两级选择，保留官方协作/推理等级行，根菜单开关可一键退回官方平铺列表。 |
| 178 | [Oak-barrel/open-branch-tree](https://github.com/Oak-barrel/open-branch-tree) | 0 | 2026-12-07 | 2026-12-10 | 把一次 DeepSeek Harness 会话的**所有分叉按轮次摊开成一棵树**：一眼看清聊到哪、从哪分出去的，点一下就跳过去，也能从任意一轮开新分支、或把某个跑偏的分支整段删掉。 |
| 179 | [OldCat-CN/dsh-pricing-window](https://github.com/OldCat-CN/dsh-pricing-window) | 0 | 2026-11-19 | 2026-12-10 | DSH峰谷提示插件：在会话标题栏显示当前 DeepSeek API 处于峰时还是谷时。 |
| 180 | [ooo0L0ooo/dsh-session-delete](https://github.com/ooo0L0ooo/dsh-session-delete) | 0 | 2026-12-10 | 2026-12-10 | 在 DSH 侧栏会话菜单里加入「删除会话」：确认后永久删除该会话记录。 |
| 181 | [oscarzhangkai2023/dsh-side-chat](https://github.com/oscarzhangkai2023/dsh-side-chat) | 0 | 2026-12-09 | 2026-12-10 | Chat in the right sidebar, in parallel with the main conversation. |
| 182 | [ouch007/dsh-chatgpt-look](https://github.com/ouch007/dsh-chatgpt-look) | 0 | 2026-12-09 | 2026-12-10 | ChatGPT-style typography, customizable light palette, and UX enhancements for DeepSeek Harness (DSH) |
| 183 | [Paradise0721/dsh98-bridge](https://github.com/Paradise0721/dsh98-bridge) | 0 | 2026-12-09 | 2026-12-10 | Native DeepSeek Harness (DSH) bridge for Windows 98 SE / XP retro devices — zero-dependency ANSI C89/GBK client + sandboxed local daemon. |
| 184 | [pillumina/dsh-skill-atlas](https://github.com/pillumina/dsh-skill-atlas) | 0 | 2026-12-09 | 2026-12-10 | Category-first skill discovery for DeepSeek Harness: categories in the / menu, a maintenance panel, zero-perception classification, and a find_skill tool. |
| 185 | [pouyaSamie/Qdrant-Team-Memory](https://github.com/pouyaSamie/Qdrant-Team-Memory) | 0 | 2026-12-09 | 2026-12-10 | Qdrant-backed plugins that give Codex, Antigravity, and DeepSeek Harness shared project memory and semantic code search across sessions. |
| 186 | [qcy-good/dsh-visible-output](https://github.com/qcy-good/dsh-visible-output) | 0 | 2026-12-09 | 2026-12-10 | 让 agent 边做边说：每次工具结果返回后先写一行判断（DSH 系统提示词 section，纯 Host、零依赖） |
| 187 | [qianziananfeng-lab/dsh-skill-lister](https://github.com/qianziananfeng-lab/dsh-skill-lister) | 0 | 2026-12-10 | 2026-12-10 | Browse, search and launch the skills installed on a DeepSeek Harness profile — sidebar panel, /skills command, one-click new chat. |
| 188 | [qiaoxingchong/dsh-skills-panel](https://github.com/qiaoxingchong/dsh-skills-panel) | 0 | 2026-12-09 | 2026-12-10 | DSH 技能库插件：左侧栏全局面板里按来源仓库列出本机技能、检查上游新版并一键更新。本机目录是主仓库，这个仓库只用来发版。 |
| 189 | [qingweimahuadong/dsh-session-bettertoolbar](https://github.com/qingweimahuadong/dsh-session-bettertoolbar) | 0 | 2026-12-09 | 2026-12-10 | Adds a session toolbar to the DSH Desktop Windows titlebar with refresh, restart, and an in-conversation find bar that highlights every match, jumps between them, and shows the match count. |
| 190 | [qmlCoder/dsh-BranchView](https://github.com/qmlCoder/dsh-BranchView) | 0 | 2026-12-10 | 2026-12-10 | DSH 插件：对话分支流程图，每次问答是一个自动命名的节点，分叉出的对话成为新分支，点节点跳转、悬停可开新分支。/ Conversation branch flow chart for DeepSeek Harness. |
| 191 | [qmlCoder/dsh-exportimg](https://github.com/qmlCoder/dsh-exportimg) | 0 | 2026-12-10 | 2026-12-10 | DSH 插件：把一轮问答或整个会话导出成一张图片。/ Export one DSH conversation or a single exchange as an image. |
| 192 | [qmlCoder/dsh-exportpdf](https://github.com/qmlCoder/dsh-exportpdf) | 0 | 2026-12-10 | 2026-12-10 | DSH 插件：把一轮问答或整个会话导出成 PDF。/ Export one DSH exchange or a whole conversation as a PDF. |
| 193 | [qmlCoder/dsh-setarea](https://github.com/qmlCoder/dsh-setarea) | 0 | 2026-12-10 | 2026-12-10 | DSH 插件：把一条对话移到另一个工作区，会话 id 与历史都保留。/ Move a DSH conversation to another workspace, keeping its id and history. |
| 194 | [qmlCoder/dsh-setfold](https://github.com/qmlCoder/dsh-setfold) | 0 | 2026-12-10 | 2026-12-10 | DSH 插件：项目文件夹搬家后，把 DSH 里记录的路径改到新位置。/ Repoint a DSH project at the directory it moved to. |
| 195 | [qmlCoder/dsh-subg16](https://github.com/qmlCoder/dsh-subg16) | 0 | 2026-12-10 | 2026-12-10 | DSH 插件：把 Gaussian .gjf 作业通过 SSH 提交到远程服务器，实时监控、回传结果，并对失败的计算自动修复重投。/ Submit Gaussian jobs over SSH, watch them live, fetch results back, auto-repair and resubmit. |
| 196 | [qzc1314/mcu-probe](https://github.com/qzc1314/mcu-probe) | 0 | 2026-12-09 | 2026-12-10 | Ask a live STM32 board what it is doing over ST-LINK, without opening Keil. |
| 197 | [Rad-Weed/dsh-cua-driver](https://github.com/Rad-Weed/dsh-cua-driver) | 0 | 2026-12-08 | 2026-12-10 | Cua Driver computer-use plugin for DeepSeek Harness: 25 tools, element-first addressing, background-first input, CDP browser route. |
| 198 | [RadahnsHorse/dsh-p5-bots](https://github.com/RadahnsHorse/dsh-p5-bots) | 0 | 2026-12-08 | 2026-12-10 | P5 怪盗团 · DeepSeek Harness 多智能体插件 |
| 199 | [Re02VClife/PCBpaint](https://github.com/Re02VClife/PCBpaint) | 0 | 2026-12-04 | 2026-12-10 | 从 AI 视觉创作到 PCB 制造数据的自动化流水线（四色分层 / 数值闸门 / 嘉立创 EDA 写入） |
| 200 | [rezing65/dsh-tempo](https://github.com/rezing65/dsh-tempo) | 0 | 2026-12-09 | 2026-12-10 | 一款用于自定义控制DSH模型任务执行时长并平衡任务效果，以及实现搜索与子Agent调用控制的Deepseek Harness插件 |
| 201 | [sakurazaka/dsh-anima-fovenda](https://github.com/sakurazaka/dsh-anima-fovenda) | 0 | 2026-11-24 | 2026-12-10 | Anima Fovenda is a memory review console and memory layer for DeepSeek Harness built on one rule: nothing enters memory without a human decision. Proposal gate, decay, archive, local search, all in plain files. |
| 202 | [SangonomiyaSomi/dsh-show-hidden-session](https://github.com/SangonomiyaSomi/dsh-show-hidden-session) | 0 | 2026-12-09 | 2026-12-10 | Surface hidden DSH sessions and rescue their unsent drafts before they are lost. |
| 203 | [Sauomore/dsh-codemind](https://github.com/Sauomore/dsh-codemind) | 0 | 2026-12-08 | 2026-12-10 | 把 vibe coding 出来的黑箱拆成五张可交互的结构图：总览 / 交互层 / 代码逻辑 / 流程 / 数据流。静态 AST 打底（TS 编译器 API + CPython ast），对话里的 agent 可以增删节点与连线。 |
| 204 | [schedurly/agents](https://github.com/schedurly/agents) | 0 | 2026-12-09 | 2026-12-10 | The social media scheduler built for AI agents. Your agent writes a native post for each network, schedules it with your approval and tracks how it performs. |
| 205 | [shi377/dsh-rightbar-notes](https://github.com/shi377/dsh-rightbar-notes) | 0 | 2026-12-09 | 2026-12-10 | Notes panel in the DSH right sidebar for the web GUI and DSH Desktop. |
| 206 | [Shuifa0422/dsh-prompt-optimizer](https://github.com/Shuifa0422/dsh-prompt-optimizer) | 0 | 2026-12-10 | 2026-12-10 | Prompt optimizer for DSH: a chip beside the composer rewrites the draft into a structured task prompt with the session-selected model and replaces the draft only. Host route is unauthenticated. |
| 207 | [shuo-huge/dsh-openui](https://github.com/shuo-huge/dsh-openui) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness bundle that renders OpenUI Lang programs as native chat UI and teaches the agent the grammar. |
| 208 | [Simon404Error/dsh-workspace-row-accent](https://github.com/Simon404Error/dsh-workspace-row-accent) | 0 | 2026-12-09 | 2026-12-10 | Make the expanded state of DSH sidebar workspace rows obvious with an accent bar, a tinted row and a persistent triangle. |
| 209 | [simonartt/dsh-peerlink](https://github.com/simonartt/dsh-peerlink) | 0 | 2026-12-09 | 2026-12-10 | DSH ????:? ZeroTier/??????? DSH ???????,??????????? |
| 210 | [sjfld/huangsilang-armor](https://github.com/sjfld/huangsilang-armor) | 0 | 2026-12-09 | 2026-12-10 | 黄四郎破甲 · DSH 提示词内核注入插件 |
| 211 | [songyz-623/dsh-understand](https://github.com/songyz-623/dsh-understand) | 0 | 2026-12-10 | 2026-12-10 | Translate and understand unfamiliar platform text or screenshots inside DeepSeek Harness, and machine-translate one article link paragraph by paragraph. |
| 212 | [staryjie/dsh-ssh](https://github.com/staryjie/dsh-ssh) | 0 | 2026-12-08 | 2026-12-10 | DSH Desktop 的 SSH/SFTP 插件。让 Agent 在会话中按预配置档案安全连接远程服务器、执行命令、传输文件；支持自定义连接时限与自动断开。凭据存于 DSH 凭据服务而非明文配置，连接按会话隔离，提供 21 个工具覆盖 SSH 命令与 SFTP 全套操作。 |
| 213 | [stgmt/tokenplan-dsh](https://github.com/stgmt/tokenplan-dsh) | 0 | 2026-12-10 | 2026-12-10 | Tokenplan subscription as a model provider for DeepSeek Harness (dsh) |
| 214 | [Stoveqin/dsh-edit-send](https://github.com/Stoveqin/dsh-edit-send) | 0 | 2026-12-09 | 2026-12-10 | Edit or delete already-sent user messages in DeepSeek Harness - edits rewrite the question in place and re-answer; deletes remove the question and its answer together from model history. |
| 215 | [StriveCode/dsh-xiaobai](https://github.com/StriveCode/dsh-xiaobai) | 0 | 2026-12-09 | 2026-12-10 | 小白模式：让 AI 把话说到你听得懂为止。DeepSeek Harness (dsh) 插件 · Plain-language mode for non-technical readers |
| 216 | [SupinePandora43/dsh-plugins](https://github.com/SupinePandora43/dsh-plugins) | 0 | 2026-12-09 | 2026-12-10 | My DeepSeek Harness Web plugins |
| 217 | [susay20010717-hub/dsh-fail-fix-pair](https://github.com/susay20010717-hub/dsh-fail-fix-pair) | 0 | 2026-12-09 | 2026-12-10 | A DSH plugin for DeepSeek-V4.1-Flash. Intercepts repeated failures in real-time, pairs failure-fix logs locally, and saves tokens for long-running sessions with zero model calls. |
| 218 | [susu-the-heroine/shitai](https://github.com/susu-the-heroine/shitai) | 0 | 2026-12-09 | 2026-12-10 | 别的 AI 记不住你是谁：换个模型就换一个人。识胎把身份、记忆、边界钉死在本机文件里——换底座、换窗口、换宿主，人还是那个人。拿到手是白板，设定自己起，一条命令导出带走，重装不丢。不租算力、不注册账号、不填我们的 key。 |
| 219 | [suxoli/dsh-mac-power](https://github.com/suxoli/dsh-mac-power) | 0 | 2026-12-09 | 2026-12-10 | Control display sleep, system sleep and lid-closed behavior of a Mac from the DSH Session header. |
| 220 | [tazhiyunchuan/dsh-archived-cleaner](https://github.com/tazhiyunchuan/dsh-archived-cleaner) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness sidebar plugin: red Delete row per session (archives it) and a red Delete archived row at the sidebar foot that permanently removes archived session logs. |
| 221 | [TenviLi/dsh-skills-over-mcp](https://github.com/TenviLi/dsh-skills-over-mcp) | 0 | 2026-12-09 | 2026-12-10 | Serve an MCP server's Skills-extension (SEP-2640) skills in DeepSeek Harness's own skill catalog, verified against the SHA-256 its server listed. |
| 222 | [thefirmStone/dsh-plugin-basalt](https://github.com/thefirmStone/dsh-plugin-basalt) | 0 | 2026-12-10 | 2026-12-10 | Local Basalt inference for DeepSeek Harness: control the server, register it as a model provider, detect the GPU, and plan which models fit. |
| 223 | [theWoodlc/dsh-xmind-viewer](https://github.com/theWoodlc/dsh-xmind-viewer) | 0 | 2026-12-09 | 2026-12-10 | XMind mind map viewer for dsh-better-sidebar — click any .xmind file in the sidebar file tree to render an interactive mind map. 在文件树点击 .xmind 文件直接渲染脑图。 |
| 224 | [throuth/dsh-plugins](https://github.com/throuth/dsh-plugins) | 0 | 2026-12-09 | 2026-12-10 | Experimental DeepSeek Harness plugins |
| 225 | [ToMyAF/dsh-plan-workbench](https://github.com/ToMyAF/dsh-plan-workbench) | 0 | 2026-12-09 | 2026-12-10 | DSH plugin: plan-review workbench with inline comments, plus git-hidden per-turn walkthrough baselines. |
| 226 | [tooeast/dsh-native-snip](https://github.com/tooeast/dsh-native-snip) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness 截图插件：输入框一键调起 Windows 原生框选浮层，截图直接进对话（常驻助手，点击约 0.4s 出浮层） |
| 227 | [vansonffff/dsh-runtime-bridge](https://github.com/vansonffff/dsh-runtime-bridge) | 0 | 2026-12-09 | 2026-12-10 | 在 dsh 中 runtime 本地其他 cli  |
| 228 | [vansonffff/dsh-workplace-pro](https://github.com/vansonffff/dsh-workplace-pro) | 0 | 2026-10-07 | 2026-12-10 | dsh 工作区增强插件，特别适用于法律事务在工作区内管理多个项目、多智能体编排，并调用本机 codex、agy 等 cli 共同处理事务，项目日历、任务、会话与文件管理 |
| 229 | [vibeinging/dsh-neigong](https://github.com/vibeinging/dsh-neigong) | 0 | 2026-11-30 | 2026-12-10 | 内功台 (DSH Neigong) — 企业私有化 AI 智能体系统：零改源码接入传统 ERP/费控/CRM，单二进制纯离线可部署，密钥不出内网。Enterprise private AI agent system connecting every legacy system. |
| 230 | [vitcourse/dsh-retro-skeuomorphic](https://github.com/vitcourse/dsh-retro-skeuomorphic) | 0 | 2026-12-10 | 2026-12-10 | dsh-retro-skeuomorphic theme |
| 231 | [vitcourse/dsh-vit-theme](https://github.com/vitcourse/dsh-vit-theme) | 0 | 2026-12-08 | 2026-12-10 | dsh-retro-skeuomorphic |
| 232 | [vnimy/dsh-project-actions](https://github.com/vnimy/dsh-project-actions) | 0 | 2026-12-09 | 2026-12-10 | Per-workspace shell actions panel for DSH Web: save commands and start, stop or restart them with live output. |
| 233 | [wangyimin758-ship-it/dsh-session-output-files](https://github.com/wangyimin758-ship-it/dsh-session-output-files) | 0 | 2026-12-09 | 2026-12-10 | DSH sidebar plugin: pins a panel of the files the AI wrote or edited in the current session at the top of the file tree. |
| 234 | [wanzaixiaoxin/dsh-art-resource-search](https://github.com/wanzaixiaoxin/dsh-art-resource-search) | 0 | 2026-12-10 | 2026-12-10 | DSH sidebar plugin: search and preview 3D models and PBR materials from Poly Haven, ambientCG, downloadable Sketchfab CC0 models and NASA imagery. |
| 235 | [WeiQiLuo-DS/chemsmith](https://github.com/WeiQiLuo-DS/chemsmith) | 0 | 2026-12-09 | 2026-12-10 | 对话式化学科研画图引擎（支持 ChemDraw 可编辑 .cdxml + 高清 .png/.svg，DSH 插件 &amp; MCP）\| Clean-room MIT chemistry drawing engine for CDXML, SVG &amp; PNG |
| 236 | [WeiQiLuo-DS/dsh-luban](https://github.com/WeiQiLuo-DS/dsh-luban) | 0 | 2026-12-07 | 2026-12-10 | A zero-dependency, 16-part modular multi-agent workbench plugin for DeepSeek Harness (DSH) with floating tabletop panels, black-box QA &amp; remote control. \| 面向 DeepSeek Harness（DSH）的开源多 Agent 协作工作台：日常隐身零打扰，复杂工程按需展开沙盘/蓝图/看板，16 个零耦合零件可随意拆装，支持黑盒 QA 验收、跨端桥接与手机遥控。 |
| 237 | [whalestar-doc/dsh-selfheal](https://github.com/whalestar-doc/dsh-selfheal) | 0 | 2026-11-26 | 2026-12-10 | DSH Self-Heal Hospital — a zero-dependency health checker for DeepSeek Harness (standalone + plugin). ｜ DSH 自愈医院：给 DSH 做的一台体检机 |
| 238 | [willcdt3399/auto-later](https://github.com/willcdt3399/auto-later) | 0 | 2026-12-09 | 2026-12-10 | 额度耗尽（QUOTA / RATE_LIMIT）后自动排程「继续」：按预设的每日时间点，把一条「继续」排进 DSH 官方自动化任务，到点投回原会话。 |
| 239 | [wkea/dsh-pwsh-agent](https://github.com/wkea/dsh-pwsh-agent) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness plugin: run every pwsh command with a bundled, hardened PowerShell build. No fallback, failures reported to the agent. |
| 240 | [works-on-my-laptop/dsh-openers](https://github.com/works-on-my-laptop/dsh-openers) | 0 | 2026-12-05 | 2026-12-10 | dsh-openers（工作区打开方式）用你配置好的程序打开工作区。 |
| 241 | [wquguru/dsh-interview-coach](https://github.com/wquguru/dsh-interview-coach) | 0 | 2026-12-09 | 2026-12-10 | 练英文技术面，把你的回答改成母语工程师说法、逐词带读并记住弱项。Turn your tech interview answers into native speech. |
| 242 | [wuru960429-art/dsh-deliver-check](https://github.com/wuru960429-art/dsh-deliver-check) | 0 | 2026-12-09 | 2026-12-10 | A skill that checks AI deliverables before you ship: unproven 「verified」 claims, 0-byte files, lying shell commands. 交付前自查｜AI 说做完了，真做了吗 |
| 243 | [WuWorks/zhizhi-search-skill](https://github.com/WuWorks/zhizhi-search-skill) | 0 | 2026-11-13 | 2026-12-10 | 让模型在搜索时，知道用户真正需要的是什么，每轮搜完判一次，发现关键对象被替换就停下，澄清自己找到的不是这一件，搜索需要的，不搜索不相关的。 |
| 244 | [Wuzke05/dsh-workspace-organizer](https://github.com/Wuzke05/dsh-workspace-organizer) | 0 | 2026-12-09 | 2026-12-10 | DSH 插件 · 工作区整理：按项目类型分大类、按主题建中文文件夹，散件自动归位，每个会话绑定唯一的大文件夹，名字随话题演进可改名。 |
| 245 | [wzvx/dsh-market-dog](https://github.com/wzvx/dsh-market-dog) | 0 | 2026-11-13 | 2026-12-10 | DSH 插件市场搜索插件：一句话描述需求，中英双语语义匹配 + 类别/时间/Star 筛选。 |
| 246 | [Xeonice/dsh-plugin-agent-gateway](https://github.com/Xeonice/dsh-plugin-agent-gateway) | 0 | 2026-12-10 | 2026-12-10 | Connect DeepSeek Harness (dsh) to a central Agent Gateway (agentgateway / LiteLLM / OpenAI-compatible): zero-config cloud sandbox startup, live /v1/models discovery, models.dev capability enrichment, and automatic streamable-HTTP MCP federation. |
| 247 | [xhj-cloud/deepseek-code-panel](https://github.com/xhj-cloud/deepseek-code-panel) | 0 | 2026-08-15 | 2026-12-10 | DeepSeek Harness 右侧代码面板插件：上半文件代码，下半目录树（Python + venv + dsh） |
| 248 | [xhj-cloud/dsh-ssh-hub](https://github.com/xhj-cloud/dsh-ssh-hub) | 0 | 2026-08-17 | 2026-12-10 | DeepSeek Harness (DSH) 插件 + CLI：集中管理服务器 SSH 密钥与密码——一键登记、同步到 ~/.ssh、agent 远程执行与文件传输；密码加密存 macOS 钥匙串。Centralized SSH key &amp; password manager for DSH agents: remote exec, scp, Keychain. |
| 249 | [XiaoCXXX/dsh-antigravity](https://github.com/XiaoCXXX/dsh-antigravity) | 0 | 2026-12-08 | 2026-12-10 | Terms-compliant Google Antigravity plugin for DeepSeek Harness (@deepseek-ai/dsh): 4-tier per-session routing, code-enforced supervised collab (watchdog, bidirectional debate &amp; consensus, dual sign-off), live SSE progress monitor &amp; native Settings UI. |
| 250 | [Xiaokang-one/dsh-flow-skin](https://github.com/Xiaokang-one/dsh-flow-skin) | 0 | 2026-12-09 | 2026-12-10 | 冷调液态玻璃风格的 DSH 皮肤 · A liquid-glass skin with a slow blue light field for DeepSeek Harness |
| 251 | [xiaoxin3309/dsh-backup-rescue](https://github.com/xiaoxin3309/dsh-backup-rescue) | 0 | 2026-11-06 | 2026-12-10 | Whole-$DSH_HOME backup and restore for DeepSeek Harness: scheduled archives, settings page, agent tools, and a standalone restorer. |
| 252 | [xiaoxin3309/dsh-phone-control](https://github.com/xiaoxin3309/dsh-phone-control) | 0 | 2026-11-06 | 2026-12-10 | Control an Android phone from DeepSeek Harness: accessibility tree, tap by text, type, screenshot, open apps. Ships the DSH plugin, a Web settings panel, and the Android app source. |
| 253 | [XinXin3140/dsh-session-purge](https://github.com/XinXin3140/dsh-session-purge) | 0 | 2026-12-09 | 2026-12-10 | DSH plugin: permanently delete sessions (single or bulk) from the sidebar instead of only archiving them. |
| 254 | [xmyun273-a11y/dsh-relay](https://github.com/xmyun273-a11y/dsh-relay) | 0 | 2026-12-09 | 2026-12-10 | Deliver messages from any local process into a DeepSeek Harness session in under a second — no bot token, no server. |
| 255 | [xue-pro/dsh-doc-delete](https://github.com/xue-pro/dsh-doc-delete) | 0 | 2026-12-09 | 2026-12-10 | 可恢复的会话删除：移入 30 天回收站，随时找回（DSH 插件） |
| 256 | [yfwu2020/dsh-deepseek-web](https://github.com/yfwu2020/dsh-deepseek-web) | 0 | 2026-12-07 | 2026-12-10 | DSH 内嵌 DeepSeek 网页版：右侧栏标签页 / 左栏面板 / 独立浮窗，手机号登录后直接聊天 |
| 257 | [yfwu2020/dsh-gpt-web](https://github.com/yfwu2020/dsh-gpt-web) | 0 | 2026-12-07 | 2026-12-10 | DSH 内嵌 ChatGPT 网页版：右侧栏标签页 / 左栏面板 / 独立浮窗，登录后直接聊天 |
| 258 | [yinguobing/dsh-video-gen](https://github.com/yinguobing/dsh-video-gen) | 0 | 2026-12-09 | 2026-12-10 | 视频生成：DeepSeek Harness 的本地出片工作台，人和 agent 共用一份参数草稿与一个素材库（MiniMax-H3 / tela） |
| 259 | [Yixuan519Lu/social-whale](https://github.com/Yixuan519Lu/social-whale) | 0 | 2026-12-03 | 2026-12-10 | 社牛鲸鱼是 DeepSeek Harness（DSH Web）的可扩展桌宠，拥有自己的作息、人设和阅读记忆，可通过插件聊天、逛社区等。 |
| 260 | [ymtao0908-lgtm/dsh-codearts-board](https://github.com/ymtao0908-lgtm/dsh-codearts-board) | 0 | 2026-12-09 | 2026-12-10 | 华为云 CodeArts 积分看板 + 多账号选号 + 用量账本 + 输入预算闸门（DSH 插件） |
| 261 | [YUANHONGSHENG/dsh-settle-ledger](https://github.com/YUANHONGSHENG/dsh-settle-ledger) | 0 | 2026-12-09 | 2026-12-10 | Session-lifecycle-aware AI workspace residue cleanup plugin for DeepSeek Harness (DSH): ledger-driven, zero-interaction, archive-to-clean, auto-rollback. |
| 262 | [yuuuuu778/dsh-reader-disguise](https://github.com/yuuuuu778/dsh-reader-disguise) | 0 | 2026-12-10 | 2026-12-10 | Read txt/epub inside the DeepSeek Harness conversation column. The reading pane covers the chat transcript and looks like one long assistant answer. |
| 263 | [ywx1510763412/dsh-fish-distance](https://github.com/ywx1510763412/dsh-fish-distance) | 0 | 2026-12-08 | 2026-12-10 | 让 DSH 到点主动找你：固定或随机时间、天气与作息、由 DSH 自己决定发不发的定时主动消息插件（DeepSeek Harness / DSH） |
| 264 | [z1339542575/dsh-mobile-remote-control](https://github.com/z1339542575/dsh-mobile-remote-control) | 0 | 2026-12-09 | 2026-12-10 | Control DeepSeek Harness (DSH) from your phone over LAN or a stable Cloudflare tunnel, with a native sidebar panel and custom access PINs. |
| 265 | [z3377097916-web/agentrewind](https://github.com/z3377097916-web/agentrewind) | 0 | 2026-12-09 | 2026-12-10 | Zero-dependency Git-independent content-addressable time machine for AI coding agents: SHA-256 deduplicated snapshots, pure-JS unified diff, surgical single-file restore, deletion-surge alerts, MCP server, native DSH plugin &amp; visual Time-Travel UI. |
| 266 | [z3377097916-web/diffbite](https://github.com/z3377097916-web/diffbite) | 0 | 2026-12-09 | 2026-12-10 | Zero-dependency diff-scoped mutation testing &amp; AI-slop evidence gate for AI coding agents (CLI + MCP Server + Native DSH Plugin + Live Verification Dashboard) |
| 267 | [z3377097916-web/dotrules](https://github.com/z3377097916-web/dotrules) | 0 | 2026-12-09 | 2026-12-10 | Zero-dependency Single-Source-of-Truth compiler, SHA-256 drift guard &amp; 5-in-1 health linter for AI coding agent rules (CLAUDE.md, AGENTS.md, GEMINI.md, Cursor .mdc, Copilot, Windsurf, DSH). |
| 268 | [z3377097916-web/relaymux](https://github.com/z3377097916-web/relaymux) | 0 | 2026-12-09 | 2026-12-10 | ⚡ Zero-dependency multi-AI CLI multiplexer: let Codex (GPT), Gemini CLI, Claude Code, DeepSeek Harness (DSH), Kimi &amp; Grok drive each other via MCP, native DSH plugin, Git worktree sandboxes &amp; blind cross-model code review. |
| 269 | [z3377097916-web/toolslim](https://github.com/z3377097916-web/toolslim) | 0 | 2026-12-09 | 2026-12-10 | Zero-dependency MCP Context Diet Proxy &amp; Dynamic Tool Router — cut 85-98% of MCP tool schema tokens with BM25 discovery, schema compaction, policy firewall, native DSH plugin &amp; live savings dashboard. |
| 270 | [Zhishulo/dsh-comfyui-art](https://github.com/Zhishulo/dsh-comfyui-art) | 0 | 2026-12-09 | 2026-12-10 | ComfyUI image-generation MCP server for DeepSeek Harness / Codex: Krea 2 Turbo txt2img + img2img, zero-dependency launcher, DSH plugin bundle |
| 271 | [zhiyuanvision-lang/ArchLens](https://github.com/zhiyuanvision-lang/ArchLens) | 0 | 2026-12-09 | 2026-12-10 | Codebase architecture graph, N-hop refactor blast radius, Tarjan SCC cycle &amp; layer-violation audit, and PageRank onboarding tour for TypeScript, Python, Go &amp; Rust — 100% locally. |
| 272 | [zhiyuanvision-lang/PactPulse](https://github.com/zhiyuanvision-lang/PactPulse) | 0 | 2026-12-09 | 2026-12-10 | Local-first API client, 3-way OpenAPI 3.x contract drift detector (Backend ↔ OpenAPI ↔ Frontend), .http/SSE runner with secret masking, and deterministic 127.0.0.1 mock server for Cursor, Claude Code, Codex, VS Code &amp; dsh. |
| 273 | [zhiyuanvision-lang/SchemaDock](https://github.com/zhiyuanvision-lang/SchemaDock) | 0 | 2026-12-09 | 2026-12-10 | Local database GUI, ER diagram, migration risk audit (0-100 score), and SQLite savepoint dry-run sandbox for SQL DDL, Prisma, and Drizzle ORM across Cursor, Claude Code, Codex, DeepSeek Harness, VS Code, and Antigravity. |
| 274 | [zhiyuanvision-lang/SheetForge](https://github.com/zhiyuanvision-lang/SheetForge) | 0 | 2026-12-09 | 2026-12-10 | Local data wrangler, &lt;800-token statistical profiler, N:M join invariant audit ledger, real .xlsx formula engine, and SVG BI studio for CSV, TSV, JSONL, Markdown &amp; Excel across Cursor, Claude Code, Codex, DSH &amp; VS Code. |
| 275 | [zhouinfo/dsh-linux-top](https://github.com/zhouinfo/dsh-linux-top) | 0 | 2026-12-09 | 2026-12-10 | Read-only Linux system monitor for the DSH Web UI: CPU, memory, network, disk and processes read from /proc and /sys. |
| 276 | [zhufei1000/dsh-usage-switch](https://github.com/zhufei1000/dsh-usage-switch) | 0 | 2026-12-09 | 2026-12-10 | One sidebar seat for the model route in use: OpenCode GO quota, Command Code quota, or the DeepSeek account balance. |
| 277 | [zhuoxiaoshuai/dsh-code-search](https://github.com/zhuoxiaoshuai/dsh-code-search) | 0 | 2026-12-10 | 2026-12-10 | Zoekt-backed code search plugin for DSH (host-only) |
| 278 | [zhuoxiaoshuai/dsh-plugin-template](https://github.com/zhuoxiaoshuai/dsh-plugin-template) | 0 | 2026-12-09 | 2026-12-10 | DeepSeek Harness (DSH) plugin template: 5 presets (sidebar, workbench, host-tools, skill, full), multi-page tabs, contract-checked build kit |
| 279 | [zswx-1/decision-playground](https://github.com/zswx-1/decision-playground) | 0 | 2026-12-07 | 2026-12-10 | 决策台（Decision Playground）· DSH 插件：System One 决策模型提供商管理 |
| 280 | [ZTKZYCZ/dsh-fat-fish-hud](https://github.com/ZTKZYCZ/dsh-fat-fish-hud) | 0 | 2026-12-09 | 2026-12-10 | Always-on-top Windows usage widget for DeepSeek Harness: balance, spend, tokens, API calls, task list + turn jump. |
| 281 | [zuosus/dsh-pocket-kit](https://github.com/zuosus/dsh-pocket-kit) | 0 | 2026-11-18 | 2026-12-10 | Pocket Kit (口袋工具箱) — a small collection of independent DeepSeek Harness features: pin the workspace directory picker to the in-app browser, and recover a prompt a failed turn swallowed. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- 1122438/We-Plugin
- A-2788553793/dsh-wait
- alibaba/loongsuite-pilot
- bubble-xd/dsh-connect-qoder
- chnanxu/dsh-theme-ink-light
- cotton1candy/dsh-cua-desktop
- curo22/dsh-wb400-guard
- David131131/better-dsh
- ddwcnm7891-collab/plugscan
- ERroooooR/dsh-running-sessions
- f25h-233/dsh-cli-switch
- FelixJiashengFu/dsh-academic-switch
- FleetingEcho/dsh-powerdesk
- flywalker68/dsh-memory-keeper
- hyhmrright/brooks-lint
- JAKE1266/dsh-doubao-ui
- JAKE1266/dsh-kimi-ui
- JAKE1266/dsh-nailong-ui
- jcaiagent7143-ui/linkdigest-mcp
- Kinfxhk/dsh-attention-center
- Kinfxhk/dsh-model-senses
- Kinfxhk/dsh-model-shelf
- Kinfxhk/dsh-perplexity-api-fix-plugin
- klebreis-fisher-martin/ds-supermemory
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- NieLingfeng/Nautilus
- OldCat-CN/deepseek-pricing-window
- one241/dsh-team-default-on
- publicwww-com/doublekeys
- qcy-good/turn-cost-footer
- QiuXu-Tech/memex
- Sakayorilove/dsh-laurel
- sakurazaka/anima-fovenda
- shinji00222/dsh-persona-twin-bot
- slatiest/dsh-p5-bots
- slatiest/dsh-p5-theme
- sluminositys/dsh-artifactloop
- stairclimber/dsh-english-prompt
- tayunchuan/dsh-session-delete
- thibautrey/multivibe
- vitcourse/dsh-qoder-theme
- wednesday-solutions/chime-scheduler
- xiaojiuop/dsh-wallpaper-studio
- yaojie-dev/netswitch
- yumingxuan675-droid/dsh-skill-link-sentinel
- yxxbc/dsh-balance-plugin
- zilliztech/memsearch
- zrk222/code-factory
