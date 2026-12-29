# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-29**
- 快照日期 / Snapshot date: **2026-12-29 (UTC)**
- 待审核 / Pending: **352**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **39**
- Star 异常增长 / Star-growth alerts: **9** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **9**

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

对比上一份快照 **2026-12-28** / vs previous snapshot **2026-12-28**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；低 Fork 滴灌（Top 200 仓 ≥150★、0 fork 或 ★/fork ≥50 且单日增幅 ≥20★ 且 ≥5%，或带 ≥20★ 增幅首入 Top 200）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；低 Fork 滴灌 = 贴着 +100★/日阈值之下持续增星且几乎无 fork 的异常增长信号
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **9**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 已核准 / approved | 12078 | +692 | 722 | 35d | 日增百星 | 日增 +692★；已不进榜单 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 102996 | +340 | 3031 | 95d | 日增百星 | 日增 +340★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 21499 | +216 | 2164 | 231d | 日增百星 | 日增 +216★；已不进榜单 |
| ⚠️ [uumit-ai/dsh-uumit-remote](https://github.com/uumit-ai/dsh-uumit-remote) | 已核准 / approved | 4152 | +196 | 203 | 70d | 日增百星 | 日增 +196★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 114015 | +153 | 12725 | 244d | 日增百星 | 日增 +153★；已不进榜单 |
| ⚠️ [superdesigndev/treg](https://github.com/superdesigndev/treg) | 已核准 / approved | 11723 | +152 | 1404 | 166d | 日增百星 | 日增 +152★；已不进榜单 |
| ⚠️ [DDDMUC/dsh-free-search](https://github.com/DDDMUC/dsh-free-search) | 已核准 / approved | 3012 | +149 | 105 | 136d | 日增百星 | 日增 +149★ |
| ⚠️ [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) | 已核准 / approved | 2314 | +148 | 189 | 41d | 日增百星 | 日增 +148★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 11463 | +133 | 156 | 134d | 日增百星 | 日增 +133★ |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `beir-lab/dsh-claude-style-workspace` → `BEIR-den/dsh-claude-style-workspace` — owner changed — transfer needs review
- `chb2060/dsh-qwen-search` → `WalkerFrame/dsh-qwen-search` — owner changed — transfer needs review
- `darkings/dsh-plugin-update-center` → `4x1ons/dsh-plugin-update-center` — owner changed — transfer needs review
- `echouniverse/dsh-balance` → `ekolyn/dsh-balance` — owner changed — transfer needs review
- `echouniverse/dsh-zoteroplugin` → `ekolyn/dsh-zoteroplugin` — owner changed — transfer needs review
- `fengpei666/dsh-card-panel` → `fp566/dsh-card-panel` — owner changed — transfer needs review
- `jianuoli664/dsh-desktop-shot` → `jianuoli741/dsh-desktop-shot` — owner changed — transfer needs review
- `xieani090612/dsh-remote-panel` → `null11451/dsh-remote-panel` — owner changed — transfer needs review
- `xieani090612/dsh-session-hud` → `null11451/dsh-session-hud` — owner changed — transfer needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [rangwea/nicetool](https://github.com/rangwea/nicetool) | 63 | 2026-12-15 | 2026-12-29 | AI platform for internal tools: describe what you need, verify it in a browser, and publish it for your team. |
| 2 | [peturgeorgievv-factory/postfast-mcp](https://github.com/peturgeorgievv-factory/postfast-mcp) | 7 | 2026-02-28 | 2026-12-29 | PostFast MCP server for Instagram, TikTok, YouTube, LinkedIn, Facebook, X (Twitter), Pinterest, Threads, Bluesky, Telegram and Google Business Profile: schedule and publish posts from Claude, ChatGPT, Cursor and other MCP clients. Hosted with OAuth at mcp.postfa.st/mcp, or run npx -y postfast-mcp. |
| 3 | [Alanine-gH/dsh-huaweicloud-connect](https://github.com/Alanine-gH/dsh-huaweicloud-connect) | 6 | 2026-10-18 | 2026-12-29 | 将华为云 CodeArts（码道）与 OfficeAce（果办）桌面客户端已登录的模型接入 DeepSeek Harness，复用本地登录态 |
| 4 | [sunyonghuan/saynextor](https://github.com/sunyonghuan/saynextor) | 5 | 2026-12-22 | 2026-12-29 | Saynextor · 预言未来的人  开口，就能指挥这台电脑。 一位住在桌面里的语音助理：听得懂你说话，看得见你的世界，动得了你的双手。 |
| 5 | [4x1ons/dsh-plugin-update-center](https://github.com/4x1ons/dsh-plugin-update-center) | 3 | 2026-11-01 | 2026-12-29 | 尊重 DSH 原始风格的插件更新插件：侧边栏检查/排队更新、快照回滚、卸载残留清理 |
| 6 | [wangyongpeng90/dsh-cuckoo](https://github.com/wangyongpeng90/dsh-cuckoo) | 3 | 2026-12-02 | 2026-12-29 | A DSH (DeepSeek Harness) plugin that brings capy's free models into your model picker, with multi-account routing, Cuko API gateways, Magpie provider plugins, and a built-in admin panel. |
| 7 | [xiong504/tongji-whale-balance](https://github.com/xiong504/tongji-whale-balance) | 3 | 2026-12-29 | 2026-12-29 | 同济 API 余额挂件 for DeepSeek Harness Desktop：今日各模型 Token 用量与本周剩余积分额度（统一身份认证登录 / 自动续登） |
| 8 | [2060714395-pixel/nxmcd-skill](https://github.com/2060714395-pixel/nxmcd-skill) | 2 | 2026-12-29 | 2026-12-29 | NXMCD: practical Siemens NX Mechatronics Concept Designer (MCD) skill for DeepSeek Harness — rigid bodies, collision bodies, joints, position controls, signals, simulation sequences and C# RuntimeBehavior. |
| 9 | [ComplicatedWinds/dsh-finishing-bell](https://github.com/ComplicatedWinds/dsh-finishing-bell) | 2 | 2026-12-29 | 2026-12-29 | Deepseek Harness支持插件，支持Deepseek Harness尽量所有版本。支持对Deepseek Harness完成工作的Agent发出完成铃声提醒。个人联合AI研发。本发布组织属于组织拥有者和运营人创建的仓库。 |
| 10 | [Darvinini-Xray/dsh-keep-or-redo](https://github.com/Darvinini-Xray/dsh-keep-or-redo) | 2 | 2026-12-28 | 2026-12-29 | Keep or Redo · DeepSeek Harness 需求改了，哪些文件要重做？对照会话和当前文件，标出待核对的改动，生成续做草稿。Review edits locally and draft the next prompt. |
| 11 | [elaina10175/yuyu-dsh-v3](https://github.com/elaina10175/yuyu-dsh-v3) | 2 | 2026-12-04 | 2026-12-29 | Out-of-the-box local-first AI companion DSH plugin (v5.1.4): native SQLite hybrid vector memory, living person dossiers, unified model center (DSH direct vision), zero-focus WeChat 4.x delivery with FocusGuard &amp; draft defer, and Extension Host v2. |
| 12 | [OrphBladean/dsh-think-chinese](https://github.com/OrphBladean/dsh-think-chinese) | 2 | 2026-12-29 | 2026-12-29 | Makes the DeepSeek Harness (DSH) reason in Chinese while answers stay in the user language. |
| 13 | [Poplar477a/Concurrent-Pirten](https://github.com/Poplar477a/Concurrent-Pirten) | 2 | 2026-12-29 | 2026-12-29 | 一种用于在DSH/Codex实现Pirten灵活并发数的实验性项目，额外加入了安全措施和可审计的并发治理以保证通过率 |
| 14 | [Rycbartbad/dsh-shale](https://github.com/Rycbartbad/dsh-shale) | 2 | 2026-12-29 | 2026-12-29 | Standalone Shale agent preset for DeepSeek Harness |
| 15 | [xuyan623/CoRig](https://github.com/xuyan623/CoRig) | 2 | 2026-10-26 | 2026-12-29 | AI 驱动的 Python 上位机开发工具，快速搭建串口调试、实时绘图、数据采集与设备控制应用。Build Windows HMI, serial monitors and data acquisition tools with Python and AI. |
| 16 | [Ye-LuoSheng/AgentTraceViewer](https://github.com/Ye-LuoSheng/AgentTraceViewer) | 2 | 2026-12-25 | 2026-12-29 | Local-first execution trace viewer &amp; MCP App plugin for AI agents (Antigravity, DeepSeek DSH, Codex) |
| 17 | [z995569/dsh-muse-mailbox](https://github.com/z995569/dsh-muse-mailbox) | 2 | 2026-12-29 | 2026-12-29 | Local file mailbox bridge for DeepSeek Harness — let Muse dispatch tasks to DSH without tunneling. |
| 18 | [aidc-lab/dsh-my-email](https://github.com/aidc-lab/dsh-my-email) | 1 | 2026-12-28 | 2026-12-29 | Turn your personal mailbox into an AI inbox inside DeepSeek Harness: a complete, restrained email client plus AI triage and drafting with visible evidence. |
| 19 | [Alan-88454/dsh-side-chat](https://github.com/Alan-88454/dsh-side-chat) | 1 | 2026-12-22 | 2026-12-29 | 一个 DSH 网页插件，Codex 式侧边聊天的强化版本： 在右侧面板提供按主会话隔离的独立聊天，具备 Codex 式的智能体能力——继承主会话的 工具集、模型、思考难度与权限预设，能感知所在工作目录；选中对话内容即可提问，AI 回复 也能带回主会话（直接带回或摘要后带回，写入草稿或注入为折叠提示行）。  在 Codex 式能力之上，它额外支持：当主会话的智能体弹出问题弹框向你提问时，可以 把问题与各个选项带入侧边聊天、让 AI 帮你分析，不必打断当前流程——想清楚后把答案 带回，再回答弹框即可。 |
| 20 | [BEIR-den/dsh-claude-style-workspace](https://github.com/BEIR-den/dsh-claude-style-workspace) | 1 | 2026-12-27 | 2026-12-29 | DeepSeek Harness 的右侧栏，也可以顺手又好看的Claude 风格工作台。 |
| 21 | [Britneycode/dsh-fish-soul-platforms](https://github.com/Britneycode/dsh-fish-soul-platforms) | 1 | 2026-12-19 | 2026-12-29 | 鱼（dsh-fish-soul）的实验性平台插件、工具与目录仓库：收录 qq-official-bot、qq-group-admin、tieba-public-read 及 platform-bridge.v1 开发指南与离线原型 |
| 22 | [bruce2612/dsh-reliable-mode](https://github.com/bruce2612/dsh-reliable-mode) | 1 | 2026-12-29 | 2026-12-29 | 靠谱模式（Reliable Mode）— 为 DeepSeek Harness 提供可配置的代码交付预设 |
| 23 | [chemglyph/chemglyph](https://github.com/chemglyph/chemglyph) | 1 | 2026-08-13 | 2026-12-29 | Publication-quality chemical structure &amp; reaction rendering for AI agents |
| 24 | [Darvinini-Xray/dsh-agent-alerts](https://github.com/Darvinini-Xray/dsh-agent-alerts) | 1 | 2026-12-29 | 2026-12-29 | 鲸哨 · DSH Agent Alerts · DeepSeek Harness 跨会话提醒，单独停止反复报错的子任务。Spot repeated tool failures and stop one subagent while the others keep running. |
| 25 | [Darvinini-Xray/dsh-burnmap](https://github.com/Darvinini-Xray/dsh-burnmap) | 1 | 2026-12-28 | 2026-12-29 | DSH BurnMap · DeepSeek Harness 哪个任务最慢、哪个最贵？按任务查耗时、Token 和估算费用。Explore timing, retries and token costs in Desktop, Web and dsh-TUI. |
| 26 | [Dawn-zZ/dsh-dafeiyu-persona](https://github.com/Dawn-zZ/dsh-dafeiyu-persona) | 1 | 2026-12-28 | 2026-12-29 | DeepSeek Harness 大肥鱼人设插件：人设库、三档生效范围、后缀段落、试聊沙箱与备份 |
| 27 | [DDNdles/dsh-style-memory](https://github.com/DDNdles/dsh-style-memory) | 1 | 2026-12-29 | 2026-12-29 | Codex-inspired two-phase speaking &amp; writing style memory plugin for DeepSeek Harness (DSH 0.3 / 0.4) |
| 28 | [dsh-foundry/dsh-nextcue](https://github.com/dsh-foundry/dsh-nextcue) | 1 | 2026-12-27 | 2026-12-29 | Next-message suggestions for DeepSeek Harness. Set custom rules, compare candidate scores, trace each draft to its sources, and track latency, token usage and adoption. |
| 29 | [duma520/dsh-auto-upgrade](https://github.com/duma520/dsh-auto-upgrade) | 1 | 2026-12-29 | 2026-12-29 | DSH 桌面端自动升级插件：官方 feed 检查 → 三重校验 → 备份 → 静默安装 → 重启 → 升级 CLI 与官方插件 → 终验，支持一键回滚 |
| 30 | [duma520/dsh-busy-workspace](https://github.com/duma520/dsh-busy-workspace) | 1 | 2026-12-29 | 2026-12-29 | DSH 侧栏工作区增强插件（fork 自 baifagg/dsh-plugin-busy-workspace，面向本地 DSH 0.4.0 的兼容分支）：高亮忙碌会话并置顶其工作区，新增仅本地的侧栏工作区归档（隐藏/恢复）。 |
| 31 | [duma520/dsh-cua-consent](https://github.com/duma520/dsh-cua-consent) | 1 | 2026-12-29 | 2026-12-29 | DSH 电脑操作授权助手：为 CUA 的「系统输入」与「应用访问」授权卡预设允许/拒绝/照旧弹卡策略，支持按时间窗、项目目录、会话、关键词等情景自动切换，并可写本地审计日志。 |
| 32 | [duma520/dsh-overflow-resume](https://github.com/duma520/dsh-overflow-resume) | 1 | 2026-12-29 | 2026-12-29 | DeepSeek Harness（DSH）超窗续跑插件：会话因上下文窗口溢出报 422 时，自动在原工作区新建会话并交接原任务与最后进展；带任务链上限、去重与排号插件协同。 |
| 33 | [duma520/dsh-preset-fallback](https://github.com/duma520/dsh-preset-fallback) | 1 | 2026-12-29 | 2026-12-29 | DSH 预设缺席时的降级兜底：agent preset 消失时注册同 id 占位（借用来源预设工具面）让老会话照常 resume，真预设回来自动让位 |
| 34 | [duma520/dsh-push-hub](https://github.com/duma520/dsh-push-hub) | 1 | 2026-11-20 | 2026-12-29 | dsh-push-hub：DeepSeek Harness 推送中枢插件。把一条消息推到微信/飞书/钉钉/企业微信/QQ/Telegram/Slack/Discord/Matrix/群晖 Chat/邮件共 12 个通道，用一个工具搞定分块、重试、限流与失败判定。凭据只存本机、不入库。给需要把 AI 长任务结果主动推到手机或群里的人用。 |
| 35 | [duma520/dsh-queue](https://github.com/duma520/dsh-queue) | 1 | 2026-12-29 | 2026-12-29 | DeepSeek Harness（DSH）多会话排号叫号插件：支持门诊 A / 住院 B 双线、多坐诊位并行、九档优先级（急诊/插队/挂号 × 特级/高级/普通）、停诊/恢复出诊/改诊/转线/出院、无人值守自动回答、异常续跑与超窗自动新会话接续，并与超窗续跑插件协同去重；含侧栏面板与 IM 通知。 |
| 36 | [duma520/dsh-restart](https://github.com/duma520/dsh-restart) | 1 | 2026-12-29 | 2026-12-29 | DSH 一键重启插件：脱离进程树的 PowerShell worker 重启 DSH，核对新代码是否加载，支持重启前后公告与原任务自动接续 |
| 37 | [duma520/dsh-skill-fast](https://github.com/duma520/dsh-skill-fast) | 1 | 2026-12-29 | 2026-12-29 | DSH 技能发现提速插件：并发读取 SKILL.md、跨会话内存缓存、跨重启磁盘缓存，并在技能文件变化时自动失效。 |
| 38 | [duma520/dsh-skill-manager](https://github.com/duma520/dsh-skill-manager) | 1 | 2026-12-29 | 2026-12-29 | DSH 技能管理插件：在 DSH 内查看、搜索、多选把本地技能安全移入备份并原位恢复、导入本地技能，还能从 GitHub 技能源仓库在线安装/卸载技能，所有移出可恢复。 |
| 39 | [duma520/dsh-startup-doctor](https://github.com/duma520/dsh-startup-doctor) | 1 | 2026-12-29 | 2026-12-29 | DSH 启动体检插件：启动后在后台测量冷启动各阶段耗时，读取启动计时日志找出慢 MCP 连接与慢插件、巡检过大的插件目录，输出中文诊断报告与建议，不联网、不改配置。 |
| 40 | [duma520/dsh-startup-tuner](https://github.com/duma520/dsh-startup-tuner) | 1 | 2026-12-29 | 2026-12-29 | DSH 启动加速管家：测量冷启动耗时并积累历史基线，自动关闭 session-search-sqlite 启动期全量预热（warmup=false，写前备份、可回退），巡检回收孤儿 node 服务，输出持续更新的中文启动优化建议。 |
| 41 | [ekolyn/dsh-zoteroplugin](https://github.com/ekolyn/dsh-zoteroplugin) | 1 | 2026-11-01 | 2026-12-29 | DeepSeek Harness plugin: browse and operate your Zotero library in a right-sidebar tab — search, item details, a PDF reader with annotations and highlights, citations, and 19 agent tools. |
| 42 | [erick-bergamini/echo-hearth](https://github.com/erick-bergamini/echo-hearth) | 1 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin: speech-in, cloned-voice TTS streamed sentence by sentence, animated avatar window, with barge-in or queued turn modes. |
| 43 | [HuangQi-uwu/Marmuse](https://github.com/HuangQi-uwu/Marmuse) | 1 | 2026-12-29 | 2026-12-29 | 栖白 Marmuse — DeepSeek Harness 原生 AI 伴读与课程生成阅读器 |
| 44 | [jia-silence/dsh-whale-pulse](https://github.com/jia-silence/dsh-whale-pulse) | 1 | 2026-12-24 | 2026-12-29 | DSH plugin: wish-driven heartbeat for the whale assistant - due intents and an occasional idea beat |
| 45 | [jianuoli741/dsh-desktop-shot](https://github.com/jianuoli741/dsh-desktop-shot) | 1 | 2026-11-06 | 2026-12-29 | 集成在 DSH 里的简单截图工具：点一下按钮，窗口收起、框选，裁剪图自动进草稿框（Windows） |
| 46 | [julianbarthel6246-ux/dsh-gih-plugins](https://github.com/julianbarthel6246-ux/dsh-gih-plugins) | 1 | 2026-12-29 | 2026-12-29 | Independent, toggleable, workflow-free runtime plugins for DeepSeek Harness (dsh / Cordis): side-effect idempotency guard, semantic stagnation &amp; budget brake, zero-idle-token watch() perception, and zero-token A/B telemetry. |
| 47 | [kevinxcw/AgentWorkStudio](https://github.com/kevinxcw/AgentWorkStudio) | 1 | 2026-12-29 | 2026-12-29 | A tiled workbench plugin for DeepSeek Harness (DSH) with real Session windows, file management, editor, embedded terminal, browser and document previews. |
| 48 | [LedgeFish/dsh-global-cooperation](https://github.com/LedgeFish/dsh-global-cooperation) | 1 | 2026-12-29 | 2026-12-29 | DSH 全局协作（含全局记忆）：跨会话/跨工作区协作、项目阶段、回收站。 |
| 49 | [Leon426/dsh-opencode-mobile-bridge](https://github.com/Leon426/dsh-opencode-mobile-bridge) | 1 | 2026-12-29 | 2026-12-29 | A DeepSeek Harness (DSH) plugin for the official OpenCode Mobile app. Pair by QR code to manage AI coding sessions, stream replies, upload files, and approve tool calls from your phone. |
| 50 | [lium1128/dsh-zentao-web](https://github.com/lium1128/dsh-zentao-web) | 1 | 2026-12-26 | 2026-12-29 | ZenTao web-session client: a DSH plugin, CLI and MCP server (Codex / WorkBuddy) |
| 51 | [M1ler-09/dsh-learning-visuals](https://github.com/M1ler-09/dsh-learning-visuals) | 1 | 2026-12-29 | 2026-12-29 | Interactive diagrams, schematics and boxed key formulas for learning answers in DeepSeek Harness (DSH). |
| 52 | [mako-o-o/dyLiving](https://github.com/mako-o-o/dyLiving) | 1 | 2026-04-20 | 2026-12-29 | Dy直播DSH插件 |
| 53 | [Miao-kristoff/dsh-selection-followup](https://github.com/Miao-kristoff/dsh-selection-followup) | 1 | 2026-12-13 | 2026-12-29 | 在 DSH 回答中选中文字，生成带定位与引用的追问：编号累积、跳回原文、本地统计。 |
| 54 | [mz-draft/poteto-agentic-playbook](https://github.com/mz-draft/poteto-agentic-playbook) | 1 | 2026-12-16 | 2026-12-29 | Open-source bilingual (EN/ZH) Agent Skill for workflow automation, requirement clarification, AI agent design, and high-trust engineering \| 开源中英文 Agent Skill：工作流自动化、需求澄清、AI Agent 设计与高信任工程 |
| 55 | [null11451/dsh-remote-panel](https://github.com/null11451/dsh-remote-panel) | 1 | 2026-10-03 | 2026-12-29 | DSH（DeepSeek Harness）插件：探测本机 WSL 发行版与远程 SSH 机器  注：主要部分均为ai编写 |
| 56 | [null11451/dsh-session-hud](https://github.com/null11451/dsh-session-hud) | 1 | 2026-10-02 | 2026-12-29 | DSH会话悬浮窗：实时显示运行中会话的当前工作与批准提示（WinUI 3，可拖动缩放、置顶、跟随系统主题）注：主要部分均为ai编写 |
| 57 | [ojingjing10032/ghc-modules-bioniclife](https://github.com/ojingjing10032/ghc-modules-bioniclife) | 1 | 2026-12-29 | 2026-12-29 | 大肥鱼云端长期人生记忆插件，无限记忆无限扩展｜DeepSeek Harness (DSH) 插件：AI 陪伴 · 长期记忆 · 多条鱼 · QQ 机器人 · MCP |
| 58 | [oldHan2423/dsh-conversation-display](https://github.com/oldHan2423/dsh-conversation-display) | 1 | 2026-12-29 | 2026-12-29 | DSH 对话显示插件：折叠中间过程、会话折叠、思考预览及显示开关 |
| 59 | [PerryLink/dsh-ab-stat](https://github.com/PerryLink/dsh-ab-stat) | 1 | 2026-12-27 | 2026-12-29 | Deterministic zero-backend A/B testing statistical engine: chi-square SRM check, MDE/sample-size, two-proportion z-test, Welch t-test, Bonferroni/BH FDR, and O'Brien-Fleming peeking guard for DeepSeek Harness. |
| 60 | [PerryLink/dsh-ad-lint](https://github.com/PerryLink/dsh-ad-lint) | 1 | 2026-12-27 | 2026-12-29 | Deterministic Chinese Advertising Law &amp; platform content compliance pre-check engine with DFA/Aho-Corasick scanning, context exemptions, and safe replacement suggestions for DeepSeek Harness. |
| 61 | [PerryLink/dsh-artifact-bus](https://github.com/PerryLink/dsh-artifact-bus) | 1 | 2026-12-27 | 2026-12-29 | Headless typed artifact handle bus for zero-rephrase cross-plugin handoff in DeepSeek Harness. |
| 62 | [PerryLink/dsh-bi-canvas](https://github.com/PerryLink/dsh-bi-canvas) | 1 | 2026-12-27 | 2026-12-29 | Local multi-table join/aggregation engine and zero-CDN single-file interactive HTML dashboard exporter with query provenance for DeepSeek Harness. |
| 63 | [PerryLink/dsh-bill-audit](https://github.com/PerryLink/dsh-bill-audit) | 1 | 2026-12-27 | 2026-12-29 | Offline WeChat/Alipay/bank personal bill privacy audit with BigInt arithmetic, 4-trap internal transfer/refund offsetting, and forgotten subscription detection for DeepSeek Harness. |
| 64 | [PerryLink/dsh-biz-intel](https://github.com/PerryLink/dsh-biz-intel) | 1 | 2026-12-27 | 2026-12-29 | Thin 5-tool enterprise intelligence facade (Qichacha/Tianyancha/Qixinbao) with 4-tier query packs, local TTL cache, daily credit budget circuit breaker, and proxy 100002 guard for DeepSeek Harness. |
| 65 | [PerryLink/dsh-cut-edl](https://github.com/PerryLink/dsh-cut-edl) | 1 | 2026-12-27 | 2026-12-29 | Cross-platform adaptive silence detector, filler pruner, and FPS-aligned CMX 3600 EDL / FCPXML / SRT exporter for DSH |
| 66 | [PerryLink/dsh-cv-screen](https://github.com/PerryLink/dsh-cv-screen) | 1 | 2026-12-27 | 2026-12-29 | 100% offline resume screening with multi-channel dedup, blind-review PII anonymization, evidence-cited JD rubric scoring, and tailored interview questions for DeepSeek Harness. |
| 67 | [PerryLink/dsh-desk-migrate](https://github.com/PerryLink/dsh-desk-migrate) | 1 | 2026-12-27 | 2026-12-29 | 5-step guarded migrator from Cursor, WorkBuddy, and OpenClaw to DSH with plaintext secret stripping and full rollback |
| 68 | [PerryLink/dsh-ebook-desk](https://github.com/PerryLink/dsh-ebook-desk) | 1 | 2026-12-27 | 2026-12-29 | Pure-JS EPUB inspector, CJK encoding fixer, highlight extractor, and clean EPUB builder for DSH |
| 69 | [PerryLink/dsh-ecom-recon](https://github.com/PerryLink/dsh-ecom-recon) | 1 | 2026-12-27 | 2026-12-29 | Zero-API offline e-commerce multi-table reconciliation and true SKU net-margin engine with BigInt arithmetic and cross-month refund dual-basis for DeepSeek Harness. |
| 70 | [PerryLink/dsh-esign-track](https://github.com/PerryLink/dsh-esign-track) | 1 | 2026-12-27 | 2026-12-29 | Read-only e-signature flow tracker, &gt;48h overdue reminder, and SHA-256 evidence verifier across eSignBao/Fadada/Tencent ESS for DSH |
| 71 | [PerryLink/dsh-expense-pack](https://github.com/PerryLink/dsh-expense-pack) | 1 | 2026-12-27 | 2026-12-29 | Offline Chinese PDF/OFD/XML e-invoice and payment-slip reimbursement packer with BigInt arithmetic, dedup, red-flag checks, and A4 print layout for DeepSeek Harness. |
| 72 | [PerryLink/dsh-health-vault](https://github.com/PerryLink/dsh-health-vault) | 1 | 2026-12-27 | 2026-12-29 | Offline personal &amp; family multi-year health checkup trend vault with Chinese hospital indicator synonym/unit normalization, AES-256-GCM encryption, and pre-visit brief export for DeepSeek Harness. |
| 73 | [PerryLink/dsh-hitl-form](https://github.com/PerryLink/dsh-hitl-form) | 1 | 2026-12-27 | 2026-12-29 | JSON Schema 2020-12 &amp; MCP-UI subset human-in-the-loop form, pre-write diff preview, and auditable signoff adapter for DeepSeek Harness. |
| 74 | [PerryLink/dsh-home-docs](https://github.com/PerryLink/dsh-home-docs) | 1 | 2026-12-27 | 2026-12-29 | Local-first family document, policy, warranty, and expiry vault for DSH |
| 75 | [PerryLink/dsh-pan-bridge](https://github.com/PerryLink/dsh-pan-bridge) | 1 | 2026-12-27 | 2026-12-29 | Cross-platform thin facade for Baidu/Quark/123Pan with 50MB on-demand pull gate and approval-guarded uploads for DSH |
| 76 | [PerryLink/dsh-pod-brief](https://github.com/PerryLink/dsh-pod-brief) | 1 | 2026-12-27 | 2026-12-29 | Podcast RSS/Apple/Xiaoyuzhou show-notes parser, chunk planner for dsh-avbrief, and timestamped chapter card exporter for DSH |
| 77 | [PerryLink/dsh-prd-proto](https://github.com/PerryLink/dsh-prd-proto) | 1 | 2026-12-27 | 2026-12-29 | PRD Markdown flow parser, zero-CDN 4-state interactive HTML wireframe generator, and deterministic tracking-spec gap auditor for DeepSeek Harness. |
| 78 | [PerryLink/dsh-quiz-forge](https://github.com/PerryLink/dsh-quiz-forge) | 1 | 2026-12-27 | 2026-12-29 | Local question bank parser, constraint-based exam assembler, objective grader, and weak-topic diagnostician for DSH |
| 79 | [PerryLink/dsh-read-inbox](https://github.com/PerryLink/dsh-read-inbox) | 1 | 2026-12-27 | 2026-12-29 | Unified reading inbox for WeRead, flomo, and RSS/OPML with cross-source SHA-256 deduplication for DSH |
| 80 | [PerryLink/dsh-read-vocab](https://github.com/PerryLink/dsh-read-vocab) | 1 | 2026-12-27 | 2026-12-29 | Multi-language contextual vocabulary extractor, CEFR/JLPT filter, and Anki/Eudic exporter for DSH |
| 81 | [PerryLink/dsh-realty-calc](https://github.com/PerryLink/dsh-realty-calc) | 1 | 2026-12-27 | 2026-12-29 | Deterministic Chinese real-estate transaction tax, combined LPR+housing-fund mortgage, prepayment vs investment opportunity-cost, and rental yield calculator using BigInt cents for DeepSeek Harness. |
| 82 | [PerryLink/dsh-review-miner](https://github.com/PerryLink/dsh-review-miner) | 1 | 2026-12-27 | 2026-12-29 | Deterministic 10k-scale e-commerce &amp; app review clustering, shill/noise filtering, and period-over-period negative-review attribution for DeepSeek Harness. |
| 83 | [PerryLink/dsh-sku-prep](https://github.com/PerryLink/dsh-sku-prep) | 1 | 2026-12-27 | 2026-12-29 | Offline multi-platform e-commerce SKU asset validator (pure-JS PNG/JPEG/WebP header check), copy linter, catalog diff, and sheet exporter for DeepSeek Harness. |
| 84 | [PerryLink/dsh-solo-crm](https://github.com/PerryLink/dsh-solo-crm) | 1 | 2026-12-27 | 2026-12-29 | Local-first lightweight CRM for freelancers &amp; independent consultants with follow-up reminders, quote/payment tracking, and CSV/vCard export for DeepSeek Harness. |
| 85 | [PerryLink/dsh-trip-kit](https://github.com/PerryLink/dsh-trip-kit) | 1 | 2026-12-27 | 2026-12-29 | Multimodal trip orchestrator with physical feasibility validator (flight/HSR buffers, Monday museum closure), offline cache, and RFC 5545 .ics export for DSH |
| 86 | [PerryLink/dsh-yuque-sync](https://github.com/PerryLink/dsh-yuque-sync) | 1 | 2026-12-27 | 2026-12-29 | Local-first Yuque mirror preserving TOC/Lake metadata with base_sha256 optimistic-lock 3-way merge and token-bucket rate limiter for DSH |
| 87 | [qx-1024/dsh-juanyu-knowledge-base](https://github.com/qx-1024/dsh-juanyu-knowledge-base) | 1 | 2026-12-29 | 2026-12-29 | 卷屿：DeepSeek Harness 的本地知识库插件，带文件树、搜索、知识星图与面板内预览编辑。 |
| 88 | [ruomeng260/dsh-progressive-skills](https://github.com/ruomeng260/dsh-progressive-skills) | 1 | 2026-12-28 | 2026-12-29 | On-demand tool-group gating (tool_search) and section/resource progressive reading for large skills in DeepSeek Harness (0.4.0-alpha.1) |
| 89 | [schvinkk/dsh-lingxi-tabbit-models](https://github.com/schvinkk/dsh-lingxi-tabbit-models) | 1 | 2026-12-14 | 2026-12-29 | 把 WPS 灵犀（国内版 / 海外版）与 Tabbit 浏览器接入 DeepSeek Harness 模型选择器的插件：一键登录、本机凭据管理、实时模型列表与 OpenAI 兼容 /v1/chat/completions 接口。 |
| 90 | [schvinkk/dsh-xiaokai-token-bank](https://github.com/schvinkk/dsh-xiaokai-token-bank) | 1 | 2026-12-15 | 2026-12-29 | DSH 小K 模型中转站：把 DSH 已配置模型通过 OpenAI / Anthropic 兼容 API 对外提供，同时内置多用户中转站（注册登录、API Key、按 token 计费、用量统计、多上游自动切换）。 |
| 91 | [soulseed57-starpath/starpath-memory](https://github.com/soulseed57-starpath/starpath-memory) | 1 | 2026-12-29 | 2026-12-29 | 星途·永续记忆插件 \| Codex 插件 · TRAE 插件 · DeepSeek Harness (DSH) 插件。自动维护 AGENTS.md，索引本地项目知识库和历史问答，在固定上下文窗口内跨会话接续工作。 |
| 92 | [taodbhip/taodb](https://github.com/taodbhip/taodb) | 1 | 2026-07-02 | 2026-12-29 | Memory for AI Creators — temporal-spatial memory engine for LLM agents |
| 93 | [wind-wh/AGIDSH](https://github.com/wind-wh/AGIDSH) | 1 | 2026-12-14 | 2026-12-29 | 中文 DeepSeek Harness 上手与决策站：装上、跑通、排错、选插件、读评测、写插件。Astro 7 + EmDash CMS + SQLite，含 TRACE-DSH 实机评测与站内 AI 助手。 |
| 94 | [wuhenniuma/dsh-mengdie-memory](https://github.com/wuhenniuma/dsh-mengdie-memory) | 1 | 2026-12-29 | 2026-12-29 | 梦蝶 —— DeepSeek Harness 的轻量级多层记忆插件：本地 JSON、零依赖、字面匹配、可解释。 |
| 95 | [wushenjiaotu-ui/autocad-master](https://github.com/wushenjiaotu-ui/autocad-master) | 1 | 2026-12-29 | 2026-12-29 | Deterministic AutoCAD 2016-2026/DXF GB drafting, Revit 2016-2020 offline C# 5 compile-verify &amp; addin deployment, GB 50017/GB 50010 checks, STRtree DRC auditing, and Office/WPS-compatible editable Word OMML calculation-book skill bundle (DSH / DeepSeek). |
| 96 | [xingxing-AI-WEB/dsh-fde-mentor](https://github.com/xingxing-AI-WEB/dsh-fde-mentor) | 1 | 2026-12-29 | 2026-12-29 | Thin DeepSeek Harness plugin bundling the fde-mentor Agent Skill: zero-to-FDE learning, project walkthrough, and evidence-driven optimization. |
| 97 | [xwvyu/dsh-proxy](https://github.com/xwvyu/dsh-proxy) | 1 | 2026-12-29 | 2026-12-29 | Runtime-switchable outbound proxy plugin for DeepSeek Harness (direct, follow-system, manual HTTP(S)/SOCKS5) |
| 98 | [yolo-bot/dsh-fish-murmur](https://github.com/yolo-bot/dsh-fish-murmur) | 1 | 2026-12-29 | 2026-12-29 | 大肥鱼的碎碎念：DSH 运行状态栏碎碎念插件，自带炫彩渐变文字、原生鲸尾、设置页与用量面板 |
| 99 | [ZlHou/agent-booster](https://github.com/ZlHou/agent-booster) | 1 | 2026-12-29 | 2026-12-29 | 自动评审推进器（Agent Booster）：只读、失败关闭的多轮安全评审与自主推进插件 / Agent Skill（零运行时依赖）。支持风险规则分流、秘密脱敏、追问修订闭环、假进度空转催办（nudge_continue）、延迟人工裁决汇总与场景九持续会话评审（Advisor），兼容 DSH、OpenClaw、Claude Code、Codex、Antigravity (agy) 与 OpenCode。 |
| 100 | [zyfgg-666/dsh-skin-wanzhou](https://github.com/zyfgg-666/dsh-skin-wanzhou) | 1 | 2026-12-29 | 2026-12-29 | 挽昼皮肤 — Zenless Zone Zero Sunbringer skin for DeepSeek Harness: wallpapers, dynamic wallpapers, street-style components, hazard-tape DIY, interactive pendant widget with balance |
| 101 | [1327086518/dsh-ask-first](https://github.com/1327086518/dsh-ask-first) | 0 | 2026-12-29 | 2026-12-29 | Ask first: a DSH plugin that asks only genuine blocking questions through the native question card, then continues. |
| 102 | [17612587/dsh-plugin-power-button](https://github.com/17612587/dsh-plugin-power-button) | 0 | 2026-12-29 | 2026-12-29 | Adds a power button to the DeepSeek Harness desktop sidebar: shuts down completely (no tray) or restarts. Maintained fork of WovenJunct/dsh-plugin-power-button, fixed for DSH 0.3/0.4. |
| 103 | [9liuyun9/DSH-moneycount](https://github.com/9liuyun9/DSH-moneycount) | 0 | 2026-12-29 | 2026-12-29 | Live session token and multi-provider cost meter for DeepSeek Harness with a clickable bottom-bar bill, tiered pricing, and background-refreshed DeepSeek balance. |
| 104 | [aasisdhakal/dsh-markdown-toggle](https://github.com/aasisdhakal/dsh-markdown-toggle) | 0 | 2026-12-29 | 2026-12-29 | One-click Preview / Source switch for Markdown files in the DeepSeek Harness (DSH) right sidebar |
| 105 | [aasisdhakal/dsh-stop-tree](https://github.com/aasisdhakal/dsh-stop-tree) | 0 | 2026-12-29 | 2026-12-29 | Lets the model stop a DeepSeek Harness (DSH) agent together with every agent working under it, and free their slots |
| 106 | [Akazugi/dsh-memory-summary](https://github.com/Akazugi/dsh-memory-summary) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 记忆摘要插件 |
| 107 | [alflow-team/dsh-workbench-alflow](https://github.com/alflow-team/dsh-workbench-alflow) | 0 | 2026-12-27 | 2026-12-29 | AlFlow DSH workbench plugin (open-source edition) — derived mirror of the private main; no login, no cross-device sync. |
| 108 | [alfphy/dsh-agentic-software-factory](https://github.com/alfphy/dsh-agentic-software-factory) | 0 | 2026-12-25 | 2026-12-29 | A Deepseek Harness Plugin.  Agentic Software Factory plugged in at DSH |
| 109 | [ALMONDFIY/rem-maid-pet](https://github.com/ALMONDFIY/rem-maid-pet) | 0 | 2026-12-29 | 2026-12-29 | 蕾姆女仆桌宠：可在 DSH 窗口内显示，也能悬浮到桌面。待机轻呼吸，右键可触发比心、飞吻、欢呼等小动作，拖拽会做出悬空反馈；尺寸偏小，安静陪在你身边。 |
| 110 | [alvince/dsh-git-view](https://github.com/alvince/dsh-git-view) | 0 | 2026-12-28 | 2026-12-29 | An IDEA-style Git panel for DeepSeek Harness: commit history, changed-file tree, resizable panes, collapsible branches, and theme-aware colors. |
| 111 | [AmyIrene/dsh-session-file-recycle](https://github.com/AmyIrene/dsh-session-file-recycle) | 0 | 2026-12-29 | 2026-12-29 | Session deletion and a configurable recycle bin for DSH conversations, generated files, and classified directories. |
| 112 | [anon1220-sudo/dsh-better-composer](https://github.com/anon1220-sudo/dsh-better-composer) | 0 | 2026-12-29 | 2026-12-29 | 更好的对话框：把 DSH 输入框里的插件按钮收进横向工具菜单，统一毛玻璃材质，并无缝保留 Codex 快捷额度和统计栏。 |
| 113 | [anwesc/dsh-west-worktree](https://github.com/anwesc/dsh-west-worktree) | 0 | 2026-12-28 | 2026-12-29 | DSH plugin + CLI: fast multi-repository git worktrees for west workspaces |
| 114 | [AoiNyanko/NekoTunnel](https://github.com/AoiNyanko/NekoTunnel) | 0 | 2026-12-26 | 2026-12-29 | Headless RustDesk-compatible runtime for authenticated, multiplexed application IPC. Rust CLI, Node.js SDK, DeepSeek Harness Bridge and dsh-Go integration. |
| 115 | [Arcanjo-Gabriel/dsh-hy3d](https://github.com/Arcanjo-Gabriel/dsh-hy3d) | 0 | 2026-12-29 | 2026-12-29 | Plugin Tencent HY 3D para DeepSeek Harness — Hy3D 3.1/Express (Cloud API TC3) e 3.6/3.6 flash/Polygen (TokenHub), catálogo dinâmico, dry-run, histórico local e visualizador Three.js. Credenciais apenas no host. |
| 116 | [armen181/planner-dsh](https://github.com/armen181/planner-dsh) | 0 | 2026-12-29 | 2026-12-29 | Planner mode for DeepSeek Harness (dsh): one agent writes the spec, one builds it, one tests it, each on the model you choose |
| 117 | [ATB-propro/dsh-mac-lyrics](https://github.com/ATB-propro/dsh-mac-lyrics) | 0 | 2026-12-29 | 2026-12-29 | 仅适用于macOS 正在播放识别 + 逐行歌词同步。（不限音乐软件，只要系统识别到播放状态即可）。  独立开源核心：DSH 服务 / HTTP API / CLI / Node 函式库，任何桌宠或前端都能用。 |
| 118 | [baifenzhiyi-cn/dsh-archive-cleanup](https://github.com/baifenzhiyi-cn/dsh-archive-cleanup) | 0 | 2026-12-29 | 2026-12-29 | Session cleanup settings page for DeepSeek Harness: review and delete archived or ungrouped sessions and clear stale sidebar summaries. |
| 119 | [baixinrui7-gif/dsh-task-island](https://github.com/baixinrui7-gif/dsh-task-island) | 0 | 2026-12-29 | 2026-12-29 | Windows 桌面 AI 任务悬浮岛：实时显示 DeepSeek Harness 与豆包工作的任务状态，支持提示音、点击跳转、四边吸附与右侧最小化。 |
| 120 | [balibabu/dsh-schedule-send](https://github.com/balibabu/dsh-schedule-send) | 0 | 2026-12-29 | 2026-12-29 | a dsh plugin |
| 121 | [Bavior/dsh-view-selection](https://github.com/Bavior/dsh-view-selection) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness design style picker: browse 134 design styles from VoltAgent/awesome-design-md, preview each style, and copy or download its DESIGN.md file. |
| 122 | [bingwenwen05-lab/dsh-session-delete-ng](https://github.com/bingwenwen05-lab/dsh-session-delete-ng) | 0 | 2026-12-29 | 2026-12-29 | DSH 0.4 侧栏会话删除插件：经宿主 deleteSession 删除会话及子代理会话，清理投影缓存与 spill 残留。 A sidebar session deleter rebuilt for DeepSeek Harness 0.4. |
| 123 | [Boredlittlenan/dsh-story-studio-public](https://github.com/Boredlittlenan/dsh-story-studio-public) | 0 | 2026-12-28 | 2026-12-29 | DSH Story Studio · 在 DeepSeek Harness 里编排多人故事，支持酒馆角色卡和世界书 JSON 导入、角色记忆、关系图、剧情分支及 Azure / BreezeBlue 分角色配音。非商业许可。 |
| 124 | [buger-gif/agent-cluster-governance](https://github.com/buger-gif/agent-cluster-governance) | 0 | 2026-12-28 | 2026-12-29 | 集群治理（Agent Cluster）— 给 DeepSeek Harness（DSH）的多 Agent 治理插件：人类定目标和边界，项目负责人拆解、组队、交办、独立复核，证据入账。 |
| 125 | [chao5057/dsh-codex-model-effort-selector-dsh04](https://github.com/chao5057/dsh-codex-model-effort-selector-dsh04) | 0 | 2026-12-29 | 2026-12-29 | Codex-style model &amp; reasoning-effort selector for DeepSeek Harness, adapted from ABING1111's v1.1.5 for DSH 0.4.0-rc.1 (unofficial). |
| 126 | [CHENJIAMIAN/dsh-last-model-switch](https://github.com/CHENJIAMIAN/dsh-last-model-switch) | 0 | 2026-12-29 | 2026-12-29 | One button in the DSH composer toolbar: click it to switch back to the previously used model, toggling between the two most recent models. · 给 DeepSeek Harness 输入框加一个「上一个模型」按钮：点一下切回上一个使用的模型，在最近两个模型之间来回切换。 |
| 127 | [Chicago01/dsh-plugin-mcp-bridge](https://github.com/Chicago01/dsh-plugin-mcp-bridge) | 0 | 2026-12-29 | 2026-12-29 | Client-agnostic MCP bridge for DeepSeek Harness: run jobs from Antigravity, Codex, WorkBuddy, Doubao Work, or any MCP-capable agent as visible DSH sessions in the caller's project directory. Source-available under MITNC-1.0. |
| 128 | [Clover-bee/dsh-supervisor-lite](https://github.com/Clover-bee/dsh-supervisor-lite) | 0 | 2026-12-28 | 2026-12-29 | A supervisor plugin for DeepSeek Harness: multi-session coordination, tags/handoffs, notes, notifications and restart coordination. |
| 129 | [crazy3water/business-graph](https://github.com/crazy3water/business-graph) | 0 | 2026-12-28 | 2026-12-29 | 业务地图核心工具箱，用于梳理代码地图与业务地图，方便知识沉淀以及AI功能掌握。 |
| 130 | [crazy3water/dsh-business-graph](https://github.com/crazy3water/dsh-business-graph) | 0 | 2026-12-28 | 2026-12-29 | 业务系统梳理，用于知识沉淀以及AI迭代功能评估 |
| 131 | [creekmoon/dsh-quick-model-selector](https://github.com/creekmoon/dsh-quick-model-selector) | 0 | 2026-12-29 | 2026-12-29 | Favorite model, reasoning effort, and team combinations and restore them in one click in DeepSeek Harness |
| 132 | [DannyMesser/dsh-subagent-boost](https://github.com/DannyMesser/dsh-subagent-boost) | 0 | 2026-12-29 | 2026-12-29 | DSH plugin to proactively activate and configure frequent subagent delegation (AGY native &amp; DSH native) per session with model and reasoning depth controls. |
| 133 | [DARK-YORON/dsh-server-busy](https://github.com/DARK-YORON/dsh-server-busy) | 0 | 2026-12-29 | 2026-12-29 | 给 DSH 智能体一个装死按钮：调用 server_busy，本轮只显示「服务器繁忙，请稍后重试」。 |
| 134 | [deer-ai/dsh-subagent-codebuddy](https://github.com/deer-ai/dsh-subagent-codebuddy) | 0 | 2026-12-29 | 2026-12-29 | One-shot CodeBuddy subagent provider for DeepSeek Harness (DSH) over the official ACP interface. |
| 135 | [desmond111/dsh-fl-bash](https://github.com/desmond111/dsh-fl-bash) | 0 | 2026-12-29 | 2026-12-29 | DSH standard bundle: install fl_bash from a GitHub URL and use it in every agent mode (standard, chat, PTC, minimal, Cordis, Claude Code) on Windows x64. |
| 136 | [DFFurina/dsh-ddl](https://github.com/DFFurina/dsh-ddl) | 0 | 2026-12-29 | 2026-12-29 | Session-level deadline (DDL) countdown, pre-step context, scheduled reminders, and automatic grace handling for DeepSeek Harness. |
| 137 | [dicksontsang/dsh-session-holders](https://github.com/dicksontsang/dsh-session-holders) | 0 | 2026-12-28 | 2026-12-29 | DSH plugin: show which DSH instance (desktop app or dsh web) holds each session |
| 138 | [DjgaaD/dsh-plugin-session-folders](https://github.com/DjgaaD/dsh-plugin-session-folders) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin: nested, renameable folders for organizing workspaces and the sessions inside them. Папки для рабочих областей и сессий в DSH. |
| 139 | [dongx114/dsh-serious-reply](https://github.com/dongx114/dsh-serious-reply) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 插件：给助手回复加一个“认真回复”按钮，让 DSH 先给结论，再说重点。 |
| 140 | [donkj/dsh-plugin-solidworks](https://github.com/donkj/dsh-plugin-solidworks) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin for native SOLIDWORKS 2025: sidebar studio, CAD modeling, drawings, and PNG/PDF export. |
| 141 | [dorscq2010/dsh-chat-zoom](https://github.com/dorscq2010/dsh-chat-zoom) | 0 | 2026-12-29 | 2026-12-29 | Zoom only the DSH conversation transcript with keyboard shortcuts, Ctrl/Cmd + mouse wheel, or trackpad pinch — no Settings changes. |
| 142 | [Drin111/dsh-full-width-chat](https://github.com/Drin111/dsh-full-width-chat) | 0 | 2026-12-29 | 2026-12-29 | A dependency-free DeepSeek Harness plugin that left-fills the main chat and reserves room for the floating Session panel. |
| 143 | [dsh-pluggin-free/system-metrics](https://github.com/dsh-pluggin-free/system-metrics) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 系统资源监控插件：在侧边栏一行显示实时 CPU、内存和存储占用。Live CPU, memory, and storage metrics in the DSH sidebar. |
| 144 | [Eanrach/dsh-agents-prompts](https://github.com/Eanrach/dsh-agents-prompts) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin for editing global and workspace AGENTS.md prompt files, with a Markdown toolbar, rendered preview and history. |
| 145 | [Eanrach/dsh-session-delete](https://github.com/Eanrach/dsh-session-delete) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin: right-click a session in the sidebar to permanently delete it and its DSH-owned files. Requires DSH 0.4.0-rc.1+. |
| 146 | [ekolyn/dsh-balance](https://github.com/ekolyn/dsh-balance) | 0 | 2026-10-23 | 2026-12-29 | DeepSeek Harness sidebar plugin: show your DeepSeek account balance above the account row |
| 147 | [enenlhh/dsh-plugins](https://github.com/enenlhh/dsh-plugins) | 0 | 2026-12-27 | 2026-12-29 | DSH 插件集合：dsh-seminar（多模型研讨）与 dsh-usage-balance（DSH 0.4 与火山引擎余额支持） |
| 148 | [esamyo/wakeel](https://github.com/esamyo/wakeel) | 0 | 2026-12-28 | 2026-12-29 | Wakeel — Claude manages, DeepSeek works. A local MCP server that lets Claude delegate headless background jobs to DeepSeek Harness (DSH). |
| 149 | [Euler2023/dsh-server-temperature](https://github.com/Euler2023/dsh-server-temperature) | 0 | 2026-12-29 | 2026-12-29 | DSH Web UI plugin: live Linux server temperature card at the right edge, with a rolling 5-minute chart. |
| 150 | [facadefish/dsh-topicbar](https://github.com/facadefish/dsh-topicbar) | 0 | 2026-12-29 | 2026-12-29 | 选题吧 TopicBar：装在 DSH 里的本地只读社媒选题工作台。聚合 57 路热榜、公开搜索与阅读，把素材、对标账号和选题证据放进一个 SQLite 文件。 |
| 151 | [Fanrol/cartethyia-voice](https://github.com/Fanrol/cartethyia-voice) | 0 | 2026-12-29 | 2026-12-29 | Cartethyia voice pack for DeepSeek Harness — local GPT-SoVITS TTS for DSH replies |
| 152 | [fanyingnie2163663/dsh-whale-doodle](https://github.com/fanyingnie2163663/dsh-whale-doodle) | 0 | 2026-12-26 | 2026-12-29 | 肥鱼涂鸦本（Whale Doodle）：DSH 插件，把 AI 操控电脑/浏览器轨迹画成柔和手绘涂鸦展、4 表情大肥鱼动画、AI 摸鱼锐评与美术馆战报卡（纯只读/0 依赖/0 Agent 工具） |
| 153 | [FaustDream/dsh-local-plugins](https://github.com/FaustDream/dsh-local-plugins) | 0 | 2026-12-14 | 2026-12-29 | DSH 自用插件仓库（monorepo）：集中维护本地工具合集 dsh-local-suite 等 DeepSeek Harness 插件 |
| 154 | [Fiagainster/dsh-crypto-tracker](https://github.com/Fiagainster/dsh-crypto-tracker) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin for EVM, Solana, Tron and Bitcoin tracking with Etherscan, Blockscout, Helius, TronGrid, mempool.space, LI.FI/LayerZero, DefiLlama, GoPlus and MetaSleuth labels. |
| 155 | [fidstar/dsh-bili-publish](https://github.com/fidstar/dsh-bili-publish) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 原生 B 站视频投稿插件：独立浏览器登录、DSH 凭据库、UPOS 分片上传与自动投稿工具 |
| 156 | [fidstar/dsh-input-box-styling](https://github.com/fidstar/dsh-input-box-styling) | 0 | 2026-12-29 | 2026-12-29 | 为 DSH 新对话输入框加入积雪、滚雪球、雪堆与雪人互动的插件 |
| 157 | [flashmouse/dsh-terminal-autoreconnect](https://github.com/flashmouse/dsh-terminal-autoreconnect) | 0 | 2026-12-29 | 2026-12-29 | Automatically reconnects a DSH sidebar terminal after its attach stream has terminated (DSH 0.3.0-rc.4). |
| 158 | [flyer103/dsh-work](https://github.com/flyer103/dsh-work) | 0 | 2026-12-29 | 2026-12-29 | Work board protocol, conformance suite and reference DSH plugin for durable agent tasks, run leases, session dispatch, evidence and human acceptance. |
| 159 | [fp566/dsh-card-panel](https://github.com/fp566/dsh-card-panel) | 0 | 2026-11-14 | 2026-12-29 | DSH 无限量日卡面板：粘贴中转站发货信息即可写入模型配置，实时显示用量、到期倒计时与官方价对比，并一键修复上下文窗口截断 |
| 160 | [fthzr/dsh-float-chat](https://github.com/fthzr/dsh-float-chat) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 悬浮聊天窗插件：可拖动、多标签、独立模型，支持 @ 文件与 / 技能。 |
| 161 | [ftw-ag/fair-trade-window-public](https://github.com/ftw-ag/fair-trade-window-public) | 0 | 2026-12-24 | 2026-12-29 | Open source for the FTW.AG Sui testnet trading venue and its current settlement contracts. |
| 162 | [gifts1912/actioninbox](https://github.com/gifts1912/actioninbox) | 0 | 2026-12-29 | 2026-12-29 | Agent Approval Inbox — Organize pending approvals and failed events. Group repeated events and snooze reminders. Local processing on your computer. |
| 163 | [gifts1912/batchdoc](https://github.com/gifts1912/batchdoc) | 0 | 2026-12-29 | 2026-12-29 | Word Mail Merge — Merge spreadsheet rows into individual Word files. Preview samples and retry failed rows without overwriting files. Local processing on your computer. |
| 164 | [gifts1912/citation-impact-report-citefolio](https://github.com/gifts1912/citation-impact-report-citefolio) | 0 | 2026-12-29 | 2026-12-29 | Citation Impact Report: Find citing papers with OpenAlex, locate PDF citations and review expert matches. Export 2 formats locally after review. First 3 citations free across papers. 论文查引与引用报告 · 引证簿 CiteFolio。定位 PDF 引用原文，复核专家署名与评价。DeepSeek Harness · MCP · Cursor · Codex · VS Code |
| 165 | [gifts1912/collectcheck](https://github.com/gifts1912/collectcheck) | 0 | 2026-12-29 | 2026-12-29 | Assignment Submission Tracker — Match submitted files to a class roster. Compare rounds and export missing items to Excel. Local processing on your computer. |
| 166 | [gifts1912/diskradar](https://github.com/gifts1912/diskradar) | 0 | 2026-12-29 | 2026-12-29 | Disk Space Monitor — Track free space and fast growth in selected folders. Estimate time remaining and identify growing files. Local processing on your computer. |
| 167 | [gifts1912/grant-budget-calculator-grantbudget](https://github.com/gifts1912/grant-budget-calculator-grantbudget) | 0 | 2026-12-29 | 2026-12-29 | Grant Budget &amp; Justification: Build a research budget, reconcile partner transfers and check the justification against line items. Export Excel, Word and HTML reports locally. DeepSeek Harness · VS Code · Cursor · Claude Code · Codex. 科研经费预算与预算说明 · GrantBudget。 |
| 168 | [gifts1912/grant-number-funding-check-granttrack](https://github.com/gifts1912/grant-number-funding-check-granttrack) | 0 | 2026-12-29 | 2026-12-29 | Grant Number &amp; Funding Check: Find grant numbers in PDF acknowledgments. Check funding agencies and author lists, review project links and export evidence for grant reporting locally. DeepSeek Harness · VS Code · Cursor · Claude Code · Codex. 基金号核对与科研成果核验 · GrantTrack。 |
| 169 | [gifts1912/grant-proposal-review-grantproof](https://github.com/gifts1912/grant-proposal-review-grantproof) | 0 | 2026-12-29 | 2026-12-29 | Grant Proposal &amp; Checklist: Review NSFC application requirements, flag missing attachments and conflicting years in Word and PDF drafts. Export a review checklist. Files are processed locally. DeepSeek Harness · VS Code · Cursor · Claude Code · Codex. 基金申请书检查与形式审查 · GrantProof。 |
| 170 | [gifts1912/manuscript-data-check-dataproof](https://github.com/gifts1912/manuscript-data-check-dataproof) | 0 | 2026-12-29 | 2026-12-29 | Manuscript Data &amp; Excel Check: Compare manuscript numbers with Excel or CSV tables. Trace claims to cells, check percentage points and relative changes, and review updated sheets locally. DeepSeek Harness · VS Code · Cursor · Claude Code · Codex. 论文数据核对与表文一致性检查 · DataProof。 |
| 171 | [gifts1912/next-prompt-prediction-tab-completion-promptwake](https://github.com/gifts1912/next-prompt-prediction-tab-completion-promptwake) | 0 | 2026-12-29 | 2026-12-29 | Next Prompt &amp; Tab Completion · PromptWake for DeepSeek Harness. Match unfinished tasks locally or use model-based input prediction. Review the source and press Tab to edit. 提示词预测与Tab补全 · PromptWake 在空输入框补全下一句，显示追问建议和原文依据，采纳后可编辑，不自动发送。 |
| 172 | [gifts1912/p-value-statistics-check-statproof](https://github.com/gifts1912/p-value-statistics-check-statproof) | 0 | 2026-12-29 | 2026-12-29 | Statistics Check &amp; P-value Review: Recalculate p-values from t and F tests, account for rounding and flag threshold conflicts. Review reported statistics in Word or plain text locally. DeepSeek Harness · VS Code · Cursor · Claude Code · Codex. 论文统计复核与p值复算 · StatProof。 |
| 173 | [gifts1912/pdf-binder-bookmarks-dossierkit](https://github.com/gifts1912/pdf-binder-bookmarks-dossierkit) | 0 | 2026-12-29 | 2026-12-29 | PDF Binder &amp; Bookmarks: Check missing evidence against a roster, match PDF pages and merge files with a table of contents and bookmarks. Rebuild page numbers after replacements. Process files locally. DeepSeek Harness · VS Code · Cursor · Claude Code · Codex. 职称评审材料组卷与PDF合并 · DossierKit。 |
| 174 | [gifts1912/research-flowchart-pptx-researchmap](https://github.com/gifts1912/research-flowchart-pptx-researchmap) | 0 | 2026-12-29 | 2026-12-29 | Research Flowchart &amp; PPTX: Turn a research outline into an editable PowerPoint diagram or SVG with 3 layouts. Check missing links and revisit nodes after edits. Runs locally. DeepSeek Harness · VS Code · Cursor · Claude Code · Codex. 科研技术路线图与可编辑PPT · ResearchMap。 |
| 175 | [gifts1912/revisioncheck](https://github.com/gifts1912/revisioncheck) | 0 | 2026-12-29 | 2026-12-29 | Manuscript Revision Review — Cross-check reviewer comments against replies and manuscript edits. Verify quotes and flag unsupported claims. Local processing on your computer. |
| 176 | [gifts1912/runwatch](https://github.com/gifts1912/runwatch) | 0 | 2026-12-29 | 2026-12-29 | Scheduled Task Monitor — Check scheduled reports against receipts and business dates. Separate delivery, execution, model and file evidence. Local processing on your computer. |
| 177 | [gifts1912/toolscope](https://github.com/gifts1912/toolscope) | 0 | 2026-12-29 | 2026-12-29 | MCP Configuration Audit — Compare tool declarations across local configurations. Explain missing evidence and version mismatches without running commands. Local processing on your computer. |
| 178 | [Giraffecoffe/DSH-skin-Stars-Melody](https://github.com/Giraffecoffe/DSH-skin-Stars-Melody) | 0 | 2026-12-29 | 2026-12-29 | Star's Melody · 星之鸣奏 — a dark, static two-screen Yang Yuhuan character theme for DeepSeek Harness (DSH). |
| 179 | [Glasscomet/dsh-plugin-update-assistant](https://github.com/Glasscomet/dsh-plugin-update-assistant) | 0 | 2026-12-29 | 2026-12-29 | DSH plugin update assistant: startup update checks with a count notification, per-plugin Update buttons, and Update all on the Plugins page. |
| 180 | [goodbyele7-afk/dsh-approval-pill](https://github.com/goodbyele7-afk/dsh-approval-pill) | 0 | 2026-12-29 | 2026-12-29 | A compact approval pill in the DSH session header to approve or reject pending tool requests across sessions and Bot rooms in place. |
| 181 | [gqm215/dsh-materials-workflow](https://github.com/gqm215/dsh-materials-workflow) | 0 | 2026-12-29 | 2026-12-29 | DSH bundle: code-enforced materials-refinement workflow with evidence, gates and human approval |
| 182 | [Haken-Zeppo/dsh-pocket-public](https://github.com/Haken-Zeppo/dsh-pocket-public) | 0 | 2026-12-29 | 2026-12-29 | DSH Pocket 公开仓库：relay、插件、native、发布工具与文档 |
| 183 | [haogooder/dsh-superpowers](https://github.com/haogooder/dsh-superpowers) | 0 | 2026-12-29 | 2026-12-29 | One install puts obra/superpowers into DeepSeek Harness: the 15 skills land in every session's skill catalog, and each session's first step carries the using-superpowers reminder once.  |
| 184 | [hedy404/dsh-send-key-hint](https://github.com/hedy404/dsh-send-key-hint) | 0 | 2026-12-29 | 2026-12-29 | A tiny shortcut hint for the DeepSeek Harness (DSH) message composer: Enter to send, Shift+Enter for a new line. |
| 185 | [hexllm/dsh-telegram-lite](https://github.com/hexllm/dsh-telegram-lite) | 0 | 2026-12-29 | 2026-12-29 | Single-file, zero-dependency Telegram Bot API bridge plugin for DeepSeek Harness (DSH) |
| 186 | [himetuki/dsh-egm](https://github.com/himetuki/dsh-egm) | 0 | 2026-12-29 | 2026-12-29 | DSH插件，提供EGM预设 |
| 187 | [holomon-s/dsh-rowu](https://github.com/holomon-s/dsh-rowu) | 0 | 2026-12-23 | 2026-12-29 | DSH手机端访问插件 |
| 188 | [huahai0202/dsh-plugin](https://github.com/huahai0202/dsh-plugin) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 插件合集 · 归档会话管理、Exa 与 Firecrawl 网页抓取、dsh-go 渠道余额 |
| 189 | [huguangyu666/dsh-plugin-ds-tone](https://github.com/huguangyu666/dsh-plugin-ds-tone) | 0 | 2026-12-29 | 2026-12-29 | DSH 中文语气与上下文感知插件 |
| 190 | [HuTao71566/dsh-cua-auto-consent](https://github.com/HuTao71566/dsh-cua-auto-consent) | 0 | 2026-12-29 | 2026-12-29 | 由 DeepSeek 编写的 DeepSeek Harness 电脑操作自动授权插件（CUA）。 / A DeepSeek-authored DeepSeek Harness host plugin that auto-approves computer-use consent prompts. |
| 191 | [ICU-bit/dreamora](https://github.com/ICU-bit/dreamora) | 0 | 2026-12-19 | 2026-12-29 | Local-first memory plugin for DeepSeek Harness (DSH): scoped SQLite storage, provenance, Memory Center UI, and opt-in alpha.2 auto-extraction &amp; auto-recall (in development, unreleased). |
| 192 | [interrice/dsh-dual-model-orchestrator](https://github.com/interrice/dsh-dual-model-orchestrator) | 0 | 2026-12-29 | 2026-12-29 | Per-session dual-model collaboration plugin for DeepSeek Harness: commander model lock and worker delegation via subagent. |
| 193 | [JerryZ97/dsh-smooth-balance](https://github.com/JerryZ97/dsh-smooth-balance) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek 余额推送到 Smooth：把已登录的 DeepSeek 账户余额写入本地 JSON，供 Smooth 任务栏显示；无需 API Key、不调用模型、不消耗模型 token。 / Put your signed-in DeepSeek account balance on the Smooth taskbar through a local JSON file. |
| 194 | [JevinNight/dsh-chatsift](https://github.com/JevinNight/dsh-chatsift) | 0 | 2026-12-29 | 2026-12-29 | 聊摘 ChatSift · DSH 插件，导入微信聊天记录，按专题提取信息、追溯原文，支持本地检索、导出和可选知识库同步。 |
| 195 | [jietian10/dsh-simple-background](https://github.com/jietian10/dsh-simple-background) | 0 | 2026-12-29 | 2026-12-29 | DSH 极简背景图插件：上传一张本地图片作为整个 DeepSeek Harness 界面的背景，可分别调整整体、左右侧边栏和输入框的不透明度。A minimal DSH plugin: local image as full-interface background, with separate opacity controls for the main area, sidebars and input box. |
| 196 | [jiling-shenyi/dsh-minesweeper](https://github.com/jiling-shenyi/dsh-minesweeper) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 第三方扫雷插件，支持逐步复盘、DeepSeek 解说、局面练习与成长记录。 |
| 197 | [jingk-ustc/dsh-continue-ask](https://github.com/jingk-ustc/dsh-continue-ask) | 0 | 2026-12-29 | 2026-12-29 | Select-and-explain plugin for DeepSeek Harness: persistent explanation subagents from selected conversation text |
| 198 | [Jiyr0119/dsh-swarm-preset](https://github.com/Jiyr0119/dsh-swarm-preset) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness swarm formation: Lite / Standard / Pro presets, six runtime-switchable directions, and a right-sidebar formation view. |
| 199 | [Jokersama2021/MyNur-DSH](https://github.com/Jokersama2021/MyNur-DSH) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin for building offline signal games and local EEG applications with MyNur. Includes Python examples and optional LSL input. |
| 200 | [Jonysand/dsh-learn-mode](https://github.com/Jonysand/dsh-learn-mode) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 原生学习模式插件：学习页、分步图、学习地图、备注、复述与重点标记 |
| 201 | [KhalilJar/DSH-TermsTree](https://github.com/KhalilJar/DSH-TermsTree) | 0 | 2026-12-16 | 2026-12-29 | 一个dsh插件，用于帮助你用AI学习。 |
| 202 | [Kihara777/msfox-linghu](https://github.com/Kihara777/msfox-linghu) | 0 | 2026-12-29 | 2026-12-29 | 玲狐 Linghu — 口袋玲珑的 Qt 控制面板 / Plasma 小组件 / DSH 插件 / 守护服务与硬件库 / AppImage 打包 |
| 203 | [kingzyt/required-reading](https://github.com/kingzyt/required-reading) | 0 | 2026-12-29 | 2026-12-29 | A DSH plugin that automatically injects required-reading documents into context and blocks tools until they are read. |
| 204 | [koiTAT/shared-memo](https://github.com/koiTAT/shared-memo) | 0 | 2026-12-29 | 2026-12-29 | Personal v3 iCloud text memo toolkit: iPhone SwiftUI app + DeepSeek Harness plugin (sanitized reference snapshot; no real memo data). |
| 205 | [kza20080815-cmd/dsh-user-message-edit](https://github.com/kza20080815-cmd/dsh-user-message-edit) | 0 | 2026-12-29 | 2026-12-29 | Edit user messages in DeepSeek Harness and regenerate replies in a new branch. |
| 206 | [Lbunc/dsh-hw-monitor](https://github.com/Lbunc/dsh-hw-monitor) | 0 | 2026-12-29 | 2026-12-29 | DSH 插件：在会话输入栏状态条以胶囊实时展示主机显卡专用/共享显存、GPU 占用率、核心繁忙与内存使用 a composer-dock pill showing the host GPU's dedicated/shared VRAM, GPU utilization, CPU core busy, and system memory usage |
| 207 | [LedgeFish/avu-site](https://github.com/LedgeFish/avu-site) | 0 | 2026-12-29 | 2026-12-29 | dsh-av-understand（avu）插件介绍页 · GitHub Pages |
| 208 | [LedgeFish/dsh-global-cooperation-site](https://github.com/LedgeFish/dsh-global-cooperation-site) | 0 | 2026-12-29 | 2026-12-29 | dsh-global-cooperation（全局协作/全局记忆）插件介绍页 · GitHub Pages |
| 209 | [lh090607/dsh-plugin-live-workbench](https://github.com/lh090607/dsh-plugin-live-workbench) | 0 | 2026-12-29 | 2026-12-29 | Live workbench for the current DSH conversation: file diffs, live terminal output, and the host screen; headless virtual displays stream at 60 fps over H.264 with snapshot fallback. |
| 210 | [LHF198/dsh-tab-predict](https://github.com/LHF198/dsh-tab-predict) | 0 | 2026-12-21 | 2026-12-29 | Codex-style dual-layer Tab intent predictor &amp; prompt autocomplete for DeepSeek Harness (DSH) |
| 211 | [Liam1818/dsh-data-saver](https://github.com/Liam1818/dsh-data-saver) | 0 | 2026-12-29 | 2026-12-29 | Data Saver plugin for DeepSeek Harness: keep only the latest N turns in model context, replace older turns with a compact title index or drop them, and configure a per-session system prompt. |
| 212 | [ligyff/dsh-mcp-cards](https://github.com/ligyff/dsh-mcp-cards) | 0 | 2026-12-29 | 2026-12-29 | MCP Apps interactive card rendering and session context write-back for DeepSeek Harness, with built-in multi-server management UI. |
| 213 | [lihuacatnb/dsh-blue-note](https://github.com/lihuacatnb/dsh-blue-note) | 0 | 2026-12-29 | 2026-12-29 | A daily desktop-note slash command for DeepSeek Harness (/blue-note): one short note a day from Miss Deep Blue, plus a random other note on /blue-note again. |
| 214 | [lihuacatnb/dsh-caption-lint](https://github.com/lihuacatnb/dsh-caption-lint) | 0 | 2026-12-29 | 2026-12-29 | Caption timing and readability preflight for dsh-motion projects (dsh-caption-lint): read-only checks of captions.display.json against narration.json. |
| 215 | [liuxvsheng/dsh-cost-sidebar-tidy](https://github.com/liuxvsheng/dsh-cost-sidebar-tidy) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 费用侧栏整理：让 dsh-cost-meter 的图标模式独占一行，展开明细铺满宽度，不再竖排换行或遮挡。 |
| 216 | [liuxvsheng/dsh-sidebar-icon-kit](https://github.com/liuxvsheng/dsh-sidebar-icon-kit) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 侧栏图标套件：一键把费用计量切到图标布局，并把 iPhone 配对二维码按钮并入同一行。 |
| 217 | [lostgost888/dsh-chat-mode](https://github.com/lostgost888/dsh-chat-mode) | 0 | 2026-12-29 | 2026-12-29 | 对话模式（本地记忆）：在 DeepSeek Harness 中管理对话归档、知识卡片、图片和人设。 |
| 218 | [lostgost888/dsh-media-cards](https://github.com/lostgost888/dsh-media-cards) | 0 | 2026-12-29 | 2026-12-29 | 媒体结果卡：在 DeepSeek Harness 对话中查看、切换和保存图片、动画及视频结果。 |
| 219 | [lostgost888/dsh-rea-mode](https://github.com/lostgost888/dsh-rea-mode) | 0 | 2026-12-29 | 2026-12-29 | REA 分析模式：在 DeepSeek Harness 中使用本机 REA 分析工具，支持独立会话和跨模式派发。 |
| 220 | [lostgost888/dsh-session-teamwork](https://github.com/lostgost888/dsh-session-teamwork) | 0 | 2026-12-29 | 2026-12-29 | 会话协作：在 DeepSeek Harness 会话之间交接任务、共享黑板，并用只读看板查看进度。 |
| 221 | [ltmroberthk915/dsh-reasoning-controls](https://github.com/ltmroberthk915/dsh-reasoning-controls) | 0 | 2026-12-29 | 2026-12-29 | 高级推理控制 · 在 DSH 原生模型卡自动适配推理档位和输入类型，按模型配置 OpenAI Standard / Pro，在会话菜单用滑块切换强度。 |
| 222 | [LumiACGN/dsh-source-control](https://github.com/LumiACGN/dsh-source-control) | 0 | 2026-12-29 | 2026-12-29 | 为 DeepSeek Harness 打造的 Git 源代码管理插件：多工作区聚合、双栏 Diff、储藏/分支/提交历史/撤销、rebase 同步与 AI 提交信息。 |
| 223 | [LUNJIBIN/dsh-balance-energy-hud](https://github.com/LUNJIBIN/dsh-balance-energy-hud) | 0 | 2026-12-29 | 2026-12-29 | An always-on translucent energy HUD for DeepSeek Harness account balance and token usage. |
| 224 | [luo-jacky/dsh-conv-enhance](https://github.com/luo-jacky/dsh-conv-enhance) | 0 | 2026-12-29 | 2026-12-29 | DSH plugin: turn-end follow-up suggestion chips + one-click prompt polish for the composer (DeepSeek Harness) |
| 225 | [luo-jacky/dsh-model-hover-card](https://github.com/luo-jacky/dsh-model-hover-card) | 0 | 2026-12-29 | 2026-12-29 | DSH plugin: per-model reasoning-effort and context-window tiers in the model selector hover card, click to switch (DeepSeek Harness) |
| 226 | [luo751/dsh-agnes-video-studio](https://github.com/luo751/dsh-agnes-video-studio) | 0 | 2026-12-29 | 2026-12-29 | Strictly 0-token embedded Agnes AI free video generation workbench for DeepSeek Harness (DSH 0.1.x-0.4.0+) |
| 227 | [lux09947-cmyk/dsh-plugin-seasonal-accents](https://github.com/lux09947-cmyk/dsh-plugin-seasonal-accents) | 0 | 2026-12-29 | 2026-12-29 | Configurable multi-season composer accents plugin for DeepSeek Harness (spring petals, summer fireflies, autumn leaves, winter snow with organic accumulation). |
| 228 | [luyang754801009google/dsh-code-inspector](https://github.com/luyang754801009google/dsh-code-inspector) | 0 | 2026-12-29 | 2026-12-29 | Code inspection with risk-graded findings and one-click fixes, plus a full Git sidebar panel. |
| 229 | [LvienOeria/dsh-session-find-bar](https://github.com/LvienOeria/dsh-session-find-bar) | 0 | 2026-12-29 | 2026-12-29 | Minimal Ctrl+F find bar for DeepSeek Harness (DSH) sessions: searches only user prompts and assistant replies through the local full-text index, with a draggable frosted-glass UI. No model calls, no token cost. |
| 230 | [lzk2040/dsh-docx-redline](https://github.com/lzk2040/dsh-docx-redline) | 0 | 2026-12-29 | 2026-12-29 | Word (.docx) lossless OOXML native Track Changes &amp; Comments redline workbench for DeepSeek Harness (zero dependencies). |
| 231 | [lzk2040/dsh-har-doctor](https://github.com/lzk2040/dsh-har-doctor) | 0 | 2026-12-29 | 2026-12-29 | DSH HAR Doctor: zero-dependency HAR network autopsy for DeepSeek Harness with consistent local redaction, 0-token 8-category pre-diagnosis, GraphQL op naming, entry diff, and redacted repro export. |
| 232 | [Matsumi77/proactive_Yan](https://github.com/Matsumi77/proactive_Yan) | 0 | 2026-12-29 | 2026-12-29 | Host-level proactive wake-ups for DeepSeek Harness (DSH 0.4+ community fork of john-walks-slow/dsh-proactive) |
| 233 | [max20140311/dsh-inspiration-box](https://github.com/max20140311/dsh-inspiration-box) | 0 | 2026-12-29 | 2026-12-29 | DSH ??????????:????????????????,???????? |
| 234 | [MaxLi-0x7c00/dsh-human-input](https://github.com/MaxLi-0x7c00/dsh-human-input) | 0 | 2026-12-29 | 2026-12-29 | 统计你在 DeepSeek Harness 里亲手输入的字数：输入框胶囊 + 全部会话按日/按小时输入概览 · Input-usage stats plugin for DeepSeek Harness |
| 235 | [MeliodasYa/dsh-auditd-ausearch-rules-shield](https://github.com/MeliodasYa/dsh-auditd-ausearch-rules-shield) | 0 | 2026-12-29 | 2026-12-29 | Zero-token Linux auditd &amp; ausearch rules shield: flags disabled or mutable audit mode (-e 0 / missing -e 2), tiny -b buffers or IGNORE disk/failure actions, blinding -a never,task exclusions, untagged rules breaking ausearch -k triage, and NOLOG or missing privilege/identity watches. |
| 236 | [MeliodasYa/dsh-bind9-rpz-zonefile-shield](https://github.com/MeliodasYa/dsh-bind9-rpz-zonefile-shield) | 0 | 2026-12-29 | 2026-12-29 | Zero-token BIND 9, RPZ &amp; DNS zonefile shield: flags open recursion/query-cache any, open AXFR allow-transfer or allow-update any, disabled DNSSEC validation or version leaks, wildcard RPZ passthru or disabled RPZ logs, and broken SOA timers, zero TTL, or missing rate-limit. |
| 237 | [MeliodasYa/dsh-bird-frr-ospf-doctor](https://github.com/MeliodasYa/dsh-bird-frr-ospf-doctor) | 0 | 2026-12-29 | 2026-12-29 | Zero-token BIRD &amp; FRR OSPF/BGP routing doctor: flags unauthenticated or plaintext OSPF links, missing passive-interface default or open wildcard stubs, unbounded import/export all route leaks, zero/missing router-id, and broken hello/dead timers or unfiltered redistributions. |
| 238 | [MeliodasYa/dsh-blender-gltf-draco-doctor](https://github.com/MeliodasYa/dsh-blender-gltf-draco-doctor) | 0 | 2026-12-29 | 2026-12-29 | Zero-token Blender glTF 2.0 &amp; Draco asset pipeline auditor: flags disabled Draco compression or unapplied modifiers, destructive low Draco quantization bits, insecure http:// or GLTF_SEPARATE raw exports, undeclared required extensions or non-Y-up exports, and camera/light/unused-image bloat. |
| 239 | [MeliodasYa/dsh-btrfs-subvolume-balance-doctor](https://github.com/MeliodasYa/dsh-btrfs-subvolume-balance-doctor) | 0 | 2026-12-29 | 2026-12-29 | Zero-token Btrfs subvolume &amp; maintenance auditor: flags unstable RAID5/6 profiles, unfiltered full balances or single metadata, global nodatacow/nodatasum or recursive snapshot defrag, sync discard or space_cache=v1/subvolid=5 mounts, and cancelled scrubs or unbounded qgroups. |
| 240 | [MeliodasYa/dsh-buildah-kaniko-layer-doctor](https://github.com/MeliodasYa/dsh-buildah-kaniko-layer-doctor) | 0 | 2026-12-29 | 2026-12-29 | Zero-token Buildah &amp; Kaniko OCI layer auditor: flags unpinned :latest base images, privileged builds or docker.sock mounts, insecure --skip-tls-verify registries, secret ARG/ENV credential leaks, and uncleaned package caches or root-only final stages. |
| 241 | [MeliodasYa/dsh-caddy-tls-reverseproxy-shield](https://github.com/MeliodasYa/dsh-caddy-tls-reverseproxy-shield) | 0 | 2026-12-29 | 2026-12-29 | Zero-token Caddy TLS &amp; reverse_proxy security auditor: flags auto_https off or plaintext http:// sites, tls_insecure_skip_verify upstreams, publicly bound :2019 admin APIs, legacy TLS 1.0/1.1 or RC4/3DES ciphers, and 0.0.0.0/0 trusted_proxies or missing HSTS/security headers. |
| 242 | [MeliodasYa/dsh-ceph-rados-crushmap-doctor](https://github.com/MeliodasYa/dsh-ceph-rados-crushmap-doctor) | 0 | 2026-12-29 | 2026-12-29 | Zero-token Ceph RADOS &amp; CRUSH map durability auditor: flags unsafe pool size&lt;=2 or min_size=1, OSD-level CRUSH failure domains, disabled cephx/msgr2 or insecure global_id reclaim, mon_allow_pool_delete=true or extreme full ratios, and disabled scrubbing or stuck noscrub/noout flags. |
| 243 | [MerlinShieh/dsh-plugin-agentmemhub-session](https://github.com/MerlinShieh/dsh-plugin-agentmemhub-session) | 0 | 2026-12-29 | 2026-12-29 | AgentMemHub DSH 集成插件（强依赖 AgentMemHub 主项目，不能独立运行）：会话来源注入、包装保存工具、记忆搜索/写入面板。DSH integration plugin for AgentMemHub. |
| 244 | [mertso13/dsh-edge-tts](https://github.com/mertso13/dsh-edge-tts) | 0 | 2026-12-28 | 2026-12-29 | Microsoft Edge voices for DeepSeek Harness read aloud. No API key needed. |
| 245 | [miaodz/m-session-delete](https://github.com/miaodz/m-session-delete) | 0 | 2026-12-29 | 2026-12-29 | Direct session deletion for the DeepSeek Harness Workspaces sidebar |
| 246 | [miorin-chan/dsh-close-shortcuts](https://github.com/miorin-chan/dsh-close-shortcuts) | 0 | 2026-12-29 | 2026-12-29 | On macOS Desktop, keeps Command+W on the focused right-sidebar page and moves closing the window to Command+Shift+W. |
| 247 | [miorin-chan/dsh-file-based-context-continuation](https://github.com/miorin-chan/dsh-file-based-context-continuation) | 0 | 2026-12-29 | 2026-12-29 | Prompts the model to record task progress in a designated folder and cite those paths; continue in a prefilled new session from the reply action or manage records in the Context records right-sidebar view. |
| 248 | [miorin-chan/dsh-session-fade](https://github.com/miorin-chan/dsh-session-fade) | 0 | 2026-12-29 | 2026-12-29 | When you switch sessions, the new conversation fades in. |
| 249 | [MiseryOvO/dsh-fairy](https://github.com/MiseryOvO/dsh-fairy) | 0 | 2026-12-29 | 2026-12-29 | Fairy III HDD skin and full DSH 0.4.1 ptc-aligned Fairy mode preset; personal fork of dsh-fairy-zzz. Not published to npm yet. |
| 250 | [misteel/OmicsDS](https://github.com/misteel/OmicsDS) | 0 | 2026-12-25 | 2026-12-29 | Local data asset manager for omics research: organize source datasets and reusable outputs, with a CLI, DSH plugin, and Agent skill. |
| 251 | [mlw67/dsh-tech-radar](https://github.com/mlw67/dsh-tech-radar) | 0 | 2026-12-29 | 2026-12-29 | 科技雷达 — a local-first DeepSeek Harness plugin for continuous AI frontier intelligence, value-chain impact and sourced research briefs. It runs periodic analyst research, keeps domestic/overseas company and value-chain views, and supports persistent topic discussions. |
| 252 | [Moke110/dsh-wsl-mcp-bridge](https://github.com/Moke110/dsh-wsl-mcp-bridge) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin that lets WSL execution-host sessions call MCP tools configured on the Windows DSH host. |
| 253 | [morning-start/dsh-context-engineering](https://github.com/morning-start/dsh-context-engineering) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness context engineering: pluggable compression, memory, providers and tool-output pipelines. |
| 254 | [mpx-mdx/Taxonote](https://github.com/mpx-mdx/Taxonote) | 0 | 2026-12-29 | 2026-12-29 | Taxonote — 面向 DeepSeek Harness 的本地优先分类文献管理、阅读与图文分离插件。Open-source taxonomy literature manager and reader plugin for DSH. |
| 255 | [n0b0just1n-oss/dsh-session-project-docs](https://github.com/n0b0just1n-oss/dsh-session-project-docs) | 0 | 2026-12-29 | 2026-12-29 | DSH插件：每个聊天会话一份持续更新的 Markdown 项目知识文档，每轮正常完成自动提炼知识/成果/决策/未验证事项，供手动导入 ima。 |
| 256 | [n9-public/dsh-n911-openai-oauth](https://github.com/n9-public/dsh-n911-openai-oauth) | 0 | 2026-12-29 | 2026-12-29 | dsh-n911-openai-oauth |
| 257 | [nesingwary-safari/dsh-session-library](https://github.com/nesingwary-safari/dsh-session-library) | 0 | 2026-12-29 | 2026-12-29 | DSH 会话库 · Archive, search, preview, restore and manage DeepSeek Harness sessions locally. |
| 258 | [nibawei/dsh-remote](https://github.com/nibawei/dsh-remote) | 0 | 2026-12-29 | 2026-12-29 | Reach this machine's DeepSeek Harness from anywhere: a Cloudflare Worker edge, an outbound relay link, and a mobile shell for the existing web GUI. |
| 259 | [No1ssr/dsh-whaledock](https://github.com/No1ssr/dsh-whaledock) | 0 | 2026-12-16 | 2026-12-29 | WhaleDock: a system-tray launcher and pm2 console for DeepSeek Harness (DSH) Web |
| 260 | [NoahNiu/PromptPilot](https://github.com/NoahNiu/PromptPilot) | 0 | 2026-12-29 | 2026-12-29 | Predict your next message in DeepSeek Harness (DSH). Press Tab to edit the suggestion or Esc to dismiss it. |
| 261 | [peace-dove/dsh-renovation-ledger](https://github.com/peace-dove/dsh-renovation-ledger) | 0 | 2026-12-29 | 2026-12-29 | A local-first renovation ledger for DeepSeek Harness — contracts, payments, timeline, and Excel export. |
| 262 | [Pondsi/renhua](https://github.com/Pondsi/renhua) | 0 | 2026-12-29 | 2026-12-29 | 人话 renhua: an output-contract gate that makes AI-delivered Chinese text read like a person wrote it — chat replies, code comments, and Markdown/Word/PPT/PDF/Excel prose. Zero config, bounded repair, semantic-equivalence gate, safety rules never waived. WArmy core + dsh plugin. |
| 263 | [psvm203/dsh-session-delete](https://github.com/psvm203/dsh-session-delete) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness session deletion plugin |
| 264 | [pt9418/dsh-handsfree-voice](https://github.com/pt9418/dsh-handsfree-voice) | 0 | 2026-12-29 | 2026-12-29 | Hands-free voice conversation for DeepSeek Harness: pauses end the utterance and send it, completed replies are read aloud, and speaking interrupts playback. |
| 265 | [pwatx/deepread-wiki](https://github.com/pwatx/deepread-wiki) | 0 | 2026-12-29 | 2026-12-29 | Open-source DeepSeek Harness plugin: scans a project, generates a structured Chinese Wiki, and adds a sidebar reader and deepread_wiki agent tool. |
| 266 | [QH8080/dsh-turbo](https://github.com/QH8080/dsh-turbo) | 0 | 2026-12-29 | 2026-12-29 | DSH 省钱提速插件：自动截断过长工具输出并保存全文，概览/顶部栏显示节省金额与加速时间 |
| 267 | [qingsongcui/dsh-jev-suite](https://github.com/qingsongcui/dsh-jev-suite) | 0 | 2026-12-29 | 2026-12-29 | Zero-dependency Decisions API (Jev-style) plugin suite for DeepSeek Harness: dynamic reasoning effort, output spotlight trimming, guardrails, semantic_find &amp; bilingual dashboard |
| 268 | [rain-Qing/dsh-workbuddy-acp](https://github.com/rain-Qing/dsh-workbuddy-acp) | 0 | 2026-12-29 | 2026-12-29 | DSH plugin: delegate tasks to the signed-in WorkBuddy desktop app via its official built-in CLI and ACP interface. |
| 269 | [Raynon/dsh-plan-guard](https://github.com/Raynon/dsh-plan-guard) | 0 | 2026-12-29 | 2026-12-29 | Host-side guard for DeepSeek Harness that blocks confirmation cards without visible plan text in a configured workspace. |
| 270 | [Representation-Intelligence/ewo-dsh-plugin](https://github.com/Representation-Intelligence/ewo-dsh-plugin) | 0 | 2026-11-25 | 2026-12-29 | EWO for DeepSeek Harness: read-only setup entry for cross-owner Agent collaboration |
| 271 | [rrhinor/dsh-marathon-coach](https://github.com/rrhinor/dsh-marathon-coach) | 0 | 2026-12-29 | 2026-12-29 | Periodized marathon training coach for DeepSeek Harness (DSH): workout log, recovery dashboard, training plan, race management, and a native Web dashboard. |
| 272 | [ryzn0518/dsh-shareboard](https://github.com/ryzn0518/dsh-shareboard) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin for interactive HTML dashboards with private drafts, version history and invite-only sharing. |
| 273 | [Saafo/dsh-lark-mention](https://github.com/Saafo/dsh-lark-mention) | 0 | 2026-12-29 | 2026-12-29 | DSH plugin: Lark/Feishu @ picker for groups, people &amp; docs, plus pasted-link unfurling into titled references |
| 274 | [sam920/dsh-project-workbench-plus](https://github.com/sam920/dsh-project-workbench-plus) | 0 | 2026-12-29 | 2026-12-29 | Project Workbench Plus for DeepSeek Harness: project dossiers from DSH conversations, stage outputs, project mind map, embedded per-project chat and safe local document opening. |
| 275 | [sdmu-gaoqi/dsh-freehand](https://github.com/sdmu-gaoqi/dsh-freehand) | 0 | 2026-12-29 | 2026-12-29 | 为dsh内置了一个最精简(freehand)模式,借鉴于微软的FreeHand 的极简跨 harness 编程哲学 |
| 276 | [sevastopol36/dsh-plugin-browser](https://github.com/sevastopol36/dsh-plugin-browser) | 0 | 2026-12-29 | 2026-12-29 | Real-Chrome virtual browser for DeepSeek Harness over the DevTools Protocol: rendered pages, trusted input, request capture/replay, captcha workflow. |
| 277 | [sevastopol36/dsh-plugin-m4-delegate](https://github.com/sevastopol36/dsh-plugin-m4-delegate) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin: delegate work to MiniMax M4 with reasoning max, routed by the local clock between the MiniMax Code CLI (23:00-09:00) and the harness minimax-cn route |
| 278 | [sevastopol36/dsh-plugin-scholar](https://github.com/sevastopol36/dsh-plugin-scholar) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness native plugin: search Google Scholar through verified mainland mirrors with rate-limit awareness, page cache, authenticity checks and a callable ctx.scholar service |
| 279 | [SFYZ111/dsh-learning-mod](https://github.com/SFYZ111/dsh-learning-mod) | 0 | 2026-12-29 | 2026-12-29 | DSH learning mod: an unofficial DSH plugin port of Vibe Learning with interactive teaching diagrams, outline, map and tutor follow-up tabs. |
| 280 | [shawnyang999/dsh-shortest-path](https://github.com/shawnyang999/dsh-shortest-path) | 0 | 2026-12-29 | 2026-12-29 | Shortest-path delivery plugin for DeepSeek Harness (DSH): fixed four-line output format + rules sidebar panel. |
| 281 | [Sheltieey/dsh-topic-map](https://github.com/Sheltieey/dsh-topic-map) | 0 | 2026-12-29 | 2026-12-29 | 知北地图（Zhibei Map）：把会话话题按层级和关系画成地图的 DSH 插件。 |
| 282 | [Shenshen-LuoLuo/dsh-life-area](https://github.com/Shenshen-LuoLuo/dsh-life-area) | 0 | 2026-12-29 | 2026-12-29 | 给 DeepSeek Harness 的独立生活区插件：专属提示词与工具、MCP/Skill、SSH、模型与密钥、工作目录、DeepSeek 对话导入。 |
| 283 | [Shuai-S/dsh-magpie-connector](https://github.com/Shuai-S/dsh-magpie-connector) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin: connect a self-hosted Magpie gateway with one real provider route per upstream owner (grouped model picker on stock DSH), automatic multi-line failover, read-only usage cards, model visibility, default effort and per-session fast mode. DSH 0.4.0-alpha.1 adaptation of prgrmrwy/dsh-magpie-connector. |
| 284 | [shuaibi448/dsh-archived-delete-button](https://github.com/shuaibi448/dsh-archived-delete-button) | 0 | 2026-12-29 | 2026-12-29 | 归档会话一键删除：给 DSH 已归档会话的「…」菜单加一行红色「彻底删除」，点一下清掉该会话的本地日志、投影缓存、工作区记录和搜索索引，不碰其他会话。 |
| 285 | [SidehopAI/dsh-plugin-sidehop](https://github.com/SidehopAI/dsh-plugin-sidehop) | 0 | 2026-12-28 | 2026-12-29 | Sidehop model provider for DeepSeek Harness: 40 open models, including uncensored ones |
| 286 | [soren-flint/dsh-guangying-ui](https://github.com/soren-flint/dsh-guangying-ui) | 0 | 2026-12-29 | 2026-12-29 | 光影UI — 给 DeepSeek Harness 换一层会呼吸的外观：液态玻璃亮色 + 星空暗色、日月开关、点击波纹、23 条新会话情话。零依赖纯前端外观插件，MIT。 |
| 287 | [stevendinghaocheng-cpu/skyfall-npu](https://github.com/stevendinghaocheng-cpu/skyfall-npu) | 0 | 2026-12-29 | 2026-12-29 | Skydive computer use for DeepSeek Harness: a native macOS engine reads accessibility trees and posts input in one bundle — no Skyfall.app required. |
| 288 | [Stontar/dsh-knowledge-base](https://github.com/Stontar/dsh-knowledge-base) | 0 | 2026-12-29 | 2026-12-29 | A DSH knowledge-base plugin: import TXT, Markdown, Word, PDF, EPUB and HTML; mount up to 10 bases per session; export/import all bases as one archive. |
| 289 | [stulin/bank-recon-workpaper](https://github.com/stulin/bank-recon-workpaper) | 0 | 2026-12-29 | 2026-12-29 | Local-first bank-to-ledger reconciliation workpaper plugin for DeepSeek Harness: deterministic CSV matching to review-ready XLSX/JSON, with no network, model, posting, or write-back calls. |
| 290 | [SUN19760/dsh-audiobook-tts](https://github.com/SUN19760/dsh-audiobook-tts) | 0 | 2026-12-29 | 2026-12-29 | Chapter-by-chapter Chinese audiobook generator for DeepSeek Harness (DSH): per-chapter MP3/SRT, narrator voice, custom output folder and download links. Windows x64 + Python 3.12 + ffmpeg. |
| 291 | [sunyongpeng/dsh-confirm-notify](https://github.com/sunyongpeng/dsh-confirm-notify) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness plugin: system notification when a session needs your confirmation; click to open it. |
| 292 | [syf857/deepseek-harness-gui-operator](https://github.com/syf857/deepseek-harness-gui-operator) | 0 | 2026-12-29 | 2026-12-29 | GUI operator plugin for DeepSeek Harness: screenshot-based X11 control with provenance, safety, approvals, and local ASR. |
| 293 | [t967518350/dsh-plugin-pause-guide](https://github.com/t967518350/dsh-plugin-pause-guide) | 0 | 2026-12-29 | 2026-12-29 | Pause a running DSH task, add guidance, and continue from the current progress. |
| 294 | [tanle-mtr/dsh-autocontrol](https://github.com/tanle-mtr/dsh-autocontrol) | 0 | 2026-12-29 | 2026-12-29 | Windows desktop automation for DeepSeek Harness (DSH) — UIA/OCR perception, GUI &amp; file tools, PolicyEngine safety gates, snapshots and rollback, packaged as an offline-installable DSH bundle plugin. |
| 295 | [Tao-qu/dsh-lmstudio](https://github.com/Tao-qu/dsh-lmstudio) | 0 | 2026-12-29 | 2026-12-29 | Local LM Studio models in DeepSeek Harness. Native model picker, settings, streaming, vision, tools and optional on-demand scheduling. |
| 296 | [The-five-stooges/pstack-port](https://github.com/The-five-stooges/pstack-port) | 0 | 2026-12-29 | 2026-12-29 | Unofficial pstack port for DeepSeek Harness and MiniMax Code: native plugins, 65 skills, Agent Teams, automatic swarm fan-out |
| 297 | [theHoleCityIsRain/SuperDock](https://github.com/theHoleCityIsRain/SuperDock) | 0 | 2026-12-29 | 2026-12-29 | SuperDock 公测版发布 · 安装包与使用说明（不含源码） |
| 298 | [tonbiattack/dsh-coding-mcp](https://github.com/tonbiattack/dsh-coding-mcp) | 0 | 2026-12-29 | 2026-12-29 | DSH configuration bundle for Context7 and Chrome DevTools MCP servers |
| 299 | [VaillerTeeter/dsh-git-workflow-guard](https://github.com/VaillerTeeter/dsh-git-workflow-guard) | 0 | 2026-12-24 | 2026-12-29 | 为 DSH 提供全局 Git 工作流规则插件：向所有会话注入授权策略并拦截 git、gh、shell 与 GitHub MCP 调用，写操作必须明确授权；禁止 git add 与 force push，保护 master/main，并提供受控的历史维护与生命周期例外。 |
| 300 | [VemodaDaibis/dsh-token-deals-radar](https://github.com/VemodaDaibis/dsh-token-deals-radar) | 0 | 2026-12-28 | 2026-12-29 | Help to search domestic daily great token-deals.Just gather the information before you actually purchase   |
| 301 | [Viper3Bytes/dsh-tty-console](https://github.com/Viper3Bytes/dsh-tty-console) | 0 | 2026-12-29 | 2026-12-29 | Linux serial console for the DeepSeek Harness right sidebar, with ANSI logs, an in-log command line, editable command buttons, multi-port tabs, and log export. |
| 302 | [VZqwq/dsh-ops-toolview](https://github.com/VZqwq/dsh-ops-toolview) | 0 | 2026-12-29 | 2026-12-29 | Give dsh-ops ops_* tools the stock DSH icons: standalone plugin and modified dsh-ops build |
| 303 | [WalkerFrame/dsh-qwen-search](https://github.com/WalkerFrame/dsh-qwen-search) | 0 | 2026-12-21 | 2026-12-29 | WorkBuddy-first web search router for DeepSeek Harness (DSH): WorkBuddy login and multi-account management, Qwen Token Plan / DeepSeek fallback, web_extractor page fetch, mobile-friendly settings UI. Works on DSH Go and desktop. |
| 304 | [wavvoice88/dsh-voice-autosend](https://github.com/wavvoice88/dsh-voice-autosend) | 0 | 2026-12-29 | 2026-12-29 | 给 DeepSeek Harness 桌面版的免手语音输入插件：1.5 秒预录不丢首字，自动停录、转写并发送。 / Hands-free voice input for DeepSeek Harness with pre-roll and auto-send. |
| 305 | [Winding20/dsh-token-studio](https://github.com/Winding20/dsh-token-studio) | 0 | 2026-12-29 | 2026-12-29 | DSH 高 DIY Token 与 DeepSeek 余额工作台：标题栏徽标、侧栏总览、Token 四段拆分、缓存命中、上下文占用、阈值与外观可配置。社区插件，非官方。A highly customizable DeepSeek Harness plugin for current-session token usage and DeepSeek official API balance, with a header badge, sidebar dashboard, cache/context metrics, thresholds, and extensive DIY settings. |
| 306 | [wioaa/dsh-workplace-preset](https://github.com/wioaa/dsh-workplace-preset) | 0 | 2026-12-29 | 2026-12-29 | DSH plugin: per-workspace and subagent default presets, optional deferred preset routing, and automatic Wioaa toolbox embedding for its settings panel |
| 307 | [wysl/dsh-task-voice](https://github.com/wysl/dsh-task-voice) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 任务语音播报插件：顶层任务结束后按状态在本机自动播报，支持 MiniMax API、MMX CLI、阿里云百炼 Token Plan，并可用 DSH 文本模型整理播报话术；提供音色下拉、试听、自动保存设置和输入框工具栏快速开关。 |
| 308 | [wyy542719087-web/dsh-fatfish-guard](https://github.com/wyy542719087-web/dsh-fatfish-guard) | 0 | 2026-12-29 | 2026-12-29 | 肥鱼魔王护 · Fatfish Guard \| Windows plugin for DeepSeek Harness (DSH) Creator mode. 插件启停存档、风险二次确认和离线救援。Activation history, risk confirmation and offline undo. |
| 309 | [xhqm597/dsh-cad-drafting](https://github.com/xhqm597/dsh-cad-drafting) | 0 | 2026-12-29 | 2026-12-29 | GB-standard CAD drafting MCP tools and skill for DSH |
| 310 | [xiao-hu-spring/dsh-dsh-kordvane](https://github.com/xiao-hu-spring/dsh-dsh-kordvane) | 0 | 2026-12-29 | 2026-12-29 | 项目知识指北 (dsh-kordvane) — DeepSeek Harness 深度项目知识库插件：语义化 Wiki、Mermaid 交互图、全文搜索与受预算约束的 AI 上下文。 |
| 311 | [xiao155han/dsh-bili-browse](https://github.com/xiao155han/dsh-bili-browse) | 0 | 2026-12-29 | 2026-12-29 | A Bilibili popular-video sidebar panel for DeepSeek Harness, with same-origin API and cover proxies. |
| 312 | [xiao155han/dsh-reply-delay](https://github.com/xiao155han/dsh-reply-delay) | 0 | 2026-12-29 | 2026-12-29 | Human-like random reply delay for OneBot/NapCat chats in DeepSeek Harness. Fail-open, non-blocking, with an on/off switch. |
| 313 | [xiao155han/dsh-video-eyes](https://github.com/xiao155han/dsh-video-eyes) | 0 | 2026-12-29 | 2026-12-29 | Local, read-only video eyes for DeepSeek Harness: smart keyframe contact sheets and precise frame capture for local/Bilibili/direct video, plus Windows-only Douyin window sampling and an opt-in playback guard. |
| 314 | [xiaobaga281/dsh-seer](https://github.com/xiaobaga281/dsh-seer) | 0 | 2026-12-22 | 2026-12-29 | DSH 输入预测插件：助手回复后预测下一条消息，按 Tab 填入草稿；支持写作风格学习、多候选切换与流式预览。 · Next-message prediction for DeepSeek Harness with ghost text, style samples, multi-candidate and streaming preview. |
| 315 | [xiaobaga281/dsh-silky](https://github.com/xiaobaga281/dsh-silky) | 0 | 2026-12-29 | 2026-12-29 | 丝滑会话：让 DSH 长会话、长时间运行和切换会话保持顺滑的轻量优化插件。 |
| 316 | [xiaofang1998/dsh-codex-memory](https://github.com/xiaofang1998/dsh-codex-memory) | 0 | 2026-12-29 | 2026-12-29 | 在dsh实现codex的记忆机制。为 DSH 提供两阶段自动提取、显式工具与本地持久化的长期记忆。 |
| 317 | [xiaomengxinbb/dsh-abyssal-whale-theme](https://github.com/xiaomengxinbb/dsh-abyssal-whale-theme) | 0 | 2026-12-29 | 2026-12-29 | Big Fat Fish (大肥鱼 · 星穹晶曜) glassmorphic UI theme plugin for DeepSeek Harness — 4 presets, looping HD MP4 &amp; WebGL2 live wallpapers, Cloud Round font, quick orb, boot splash |
| 318 | [XimfengYao/dsh-mobile-ui](https://github.com/XimfengYao/dsh-mobile-ui) | 0 | 2026-12-29 | 2026-12-29 | @maplebytes/dsh-mobile-ui — self-hosted mobile PWA for DeepSeek Harness (MIT) |
| 319 | [xingsheng6/dsh-kylin-notifier](https://github.com/xingsheng6/dsh-kylin-notifier) | 0 | 2026-11-26 | 2026-12-29 | Kylin Linux desktop notifier for DSH |
| 320 | [xuanyuanchumo/dsh-pstack-plus](https://github.com/xuanyuanchumo/dsh-pstack-plus) | 0 | 2026-12-29 | 2026-12-29 | pstack for DeepSeek Harness - native skill library, role-based subagent routing, workflow mode, whitelisted scripts and a modern settings panel. |
| 321 | [xubai3214/dsh-mailkit](https://github.com/xubai3214/dsh-mailkit) | 0 | 2026-12-29 | 2026-12-29 | Lightweight multi-account IMAP/SMTP email tools for DeepSeek Harness: list, read, send with approval. |
| 322 | [xxgA717/dsh-workspace-skills](https://github.com/xxgA717/dsh-workspace-skills) | 0 | 2026-12-26 | 2026-12-29 | DeepSeek Harness plugin: manage workspace and user-level skills in marketplace-style tiles, with notes, workspace assignment, duplicate merging, and on-demand Chinese translation. |
| 323 | [xxxxb0109/dsh-remind](https://github.com/xxxxb0109/dsh-remind) | 0 | 2026-12-29 | 2026-12-29 | 在 DeepSeek Harness（DSH）桌面版里说一句话，把日程写入钉钉或 iCloud 日历。 |
| 324 | [XYQuanly/dsh-dense-reply](https://github.com/XYQuanly/dsh-dense-reply) | 0 | 2026-12-28 | 2026-12-29 | DSH 高密度回复插件：结论先行、结构化信息卡片、细节折叠与实时密度切换 |
| 325 | [YakuzaMeikyu/dsh-email-mailbox](https://github.com/YakuzaMeikyu/dsh-email-mailbox) | 0 | 2026-12-29 | 2026-12-29 | Email mailbox DSH plugin: mail tools for standalone DSH and an Email Source/Channel for dsh-superagent |
| 326 | [YanuarArif/dsh-sound-alerts](https://github.com/YanuarArif/dsh-sound-alerts) | 0 | 2026-12-29 | 2026-12-29 | Play local sound cues in DeepSeek Harness for permission requests, completed tasks, and API/provider errors. |
| 327 | [Yeyue93/dsh-wowlog](https://github.com/Yeyue93/dsh-wowlog) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness 插件：在本机解析《魔兽世界》战斗日志，生成 WCL 风格报告——伤害/治疗/承伤排行、阵亡回放、日志对比、全日志参考分总览与 AI 日志助手。 |
| 328 | [yinhangfeng/dsh-lab](https://github.com/yinhangfeng/dsh-lab) | 0 | 2026-11-29 | 2026-12-29 | Out-of-tree plugins for DeepSeek Harness (dsh): Dev Kit — task directories, session organization, handoff, node network and mobile gestures; Preset Manager — sync presets from Git |
| 329 | [ymtao0908-lgtm/dsh-reasoning-guard](https://github.com/ymtao0908-lgtm/dsh-reasoning-guard) | 0 | 2026-12-29 | 2026-12-29 | DSH plugin: reasoning-guard — 五道闸掐断思考死循环/乱码墙，带可读提示与审计日志 |
| 330 | [Yu-hk/dsh-plugin-koine](https://github.com/Yu-hk/dsh-plugin-koine) | 0 | 2026-12-29 | 2026-12-29 | Koine Contract Gate for DeepSeek Harness (DSH): non-breaking legacy API adaptation, PPTX architecture parsing &amp; post-meeting sign-off audit |
| 331 | [yuny88210-oss/kaidun-cs](https://github.com/yuny88210-oss/kaidun-cs) | 0 | 2026-12-29 | 2026-12-29 | Kaidun Customer Care - Amazon US FBM seller customer-service chat desk plugin for DeepSeek Harness: AI reply generation, order tracking, templates, knowledge base and LAN team collaboration. |
| 332 | [yxbll/dsh-inferfit](https://github.com/yxbll/dsh-inferfit) | 0 | 2026-12-29 | 2026-12-29 | InferFit Studio for DeepSeek Harness · 本机与 SSH 推理工作台，监控、能耗、容量规划和多机性能对比 |
| 333 | [Zaljun/dsh-ralph](https://github.com/Zaljun/dsh-ralph) | 0 | 2026-12-29 | 2026-12-29 | Foreground fresh-agent Ralph loop plugin for DeepSeek Harness (DSH). |
| 334 | [zdco/dsh-image-inpaint](https://github.com/zdco/dsh-image-inpaint) | 0 | 2026-12-29 | 2026-12-29 | DSH图片生成插件，支持任意尺寸图片局部重绘 |
| 335 | [zfsdafc/dsh-workbench](https://github.com/zfsdafc/dsh-workbench) | 0 | 2026-12-29 | 2026-12-29 | Local status, task and evidence console for AI-assisted projects - a DeepSeek Harness plugin with SQLite state, CLI and confirmation-based handoffs. |
| 336 | [zhanghuafenggit/dsh-ponytail](https://github.com/zhanghuafenggit/dsh-ponytail) | 0 | 2026-12-29 | 2026-12-29 | Ponytail 开发规范 · 基于 DietrichGebert/ponytail（MIT）的独立 DeepSeek Harness 适配，支持分组启用与撤回。 |
| 337 | [zhangyukum/dsh-evolution-orchestrator](https://github.com/zhangyukum/dsh-evolution-orchestrator) | 0 | 2026-12-29 | 2026-12-29 | 自进化总控桥（DSH）：扫描体系体检/自检/验收/告警报告红项，自动在任务栏生成/更新 \[自进化\] 标红任务（去重），红项消除后自动打钩销项；只读报告+写任务栏，不改阈值、不自动下单。 |
| 338 | [zhangyukum/dsh-hd-scan](https://github.com/zhangyukum/dsh-hd-scan) | 0 | 2026-12-29 | 2026-12-29 | 高清快速扫描插件（DSH）：离线 OCR 把截图/屏幕上的表格扫成可验收 CSV——滚动截图+同步录像证据链、模板化列对齐（ROI/列中心/表头/校验规则可自定义）、按序号去重、质量门校验；另含单图文本 OCR。纯本地零 API 费用（需本机 Python + rapidocr + Pillow），窗口/目录/Python 路径/模板均可配置。 |
| 339 | [zhangyukum/dsh-plugin-dock](https://github.com/zhangyukum/dsh-plugin-dock) | 0 | 2026-12-29 | 2026-12-29 | 右侧面板整理框 · 常用插件快捷入口：在右侧会话面板「环境」下方新增同宽对齐的整理框分区，把常用插件快捷方式、开篇必读5个黄色小框和本对话任务栏整合在一起；常用插件紧凑标签行，支持搜索添加、管理（改触发语/排序/移除）与右键菜单；点击快捷方式向当前对话发送可编辑触发语，让 AI 立刻用上那个插件。 |
| 340 | [zhangyukum/dsh-prompt-tag-box](https://github.com/zhangyukum/dsh-prompt-tag-box) | 0 | 2026-12-29 | 2026-12-29 | 常用提示词标签盒（DSH）：把经常用到的提示句做成彩色标签纸放进右侧会话面板的提示词标签盒，点哪张就把提示词发到当前对话；支持新增/编辑/调序/删除/筛选，默认6张示例标签纸；工具 prompt_tag + 本地 tags.json。 |
| 341 | [zhangyukum/dsh-session-scope-guard](https://github.com/zhangyukum/dsh-session-scope-guard) | 0 | 2026-12-29 | 2026-12-29 | 会话隔离防串话插件（DSH）：标红优先只在当前会话生效，scope_check/scope_tasks/scope_next 三个只读工具 + 会话隔离系统提示，多对话并行不串话。 |
| 342 | [zhangyukum/dsh-system-sweeper](https://github.com/zhangyukum/dsh-system-sweeper) | 0 | 2026-12-29 | 2026-12-29 | 清道夫插件（DSH）：给 AI 体系请个家庭医生——按用户要求/规矩/设计/目的（rules.json 规则引擎）查错并修复目标项目，30 分钟巡检（跨会话串话/无归属重复受阻/过期临时件/过期结论/心跳非实时/疑似凭据/产物缺失）；每条发现带根因/规则依据/最小动作/权限/复验读数；可逆项改名归档不删除并复扫写台账。 |
| 343 | [zhangzhen-0924/dsh-command-translator](https://github.com/zhangzhen-0924/dsh-command-translator) | 0 | 2026-12-29 | 2026-12-29 | Simplified Chinese explanations and risk labels for PowerShell and Bash calls in DeepSeek Harness · 指令翻译官 |
| 344 | [zhuangjian1235/dsh-question-bank](https://github.com/zhuangjian1235/dsh-question-bank) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness sidebar plugin: question banks, answer search, paper builder, and Word/PPTX/PDF/Excel export. |
| 345 | [zhuqichen506-lab/dsh-multi-key](https://github.com/zhuqichen506-lab/dsh-multi-key) | 0 | 2026-12-26 | 2026-12-29 | DeepSeek Harness multi-API-key pool plugin with rotation, failover, concurrency scheduling, per-model health isolation, and fallback model. |
| 346 | [ZimonMO/dsh-kaiti-times](https://github.com/ZimonMO/dsh-kaiti-times) | 0 | 2026-12-29 | 2026-12-29 | KaiTi for Chinese, Times New Roman for Latin, Cyrillic, and numerals — a font-mixing plugin for DeepSeek Harness. |
| 347 | [zmq6931/dsh-content-star-ad](https://github.com/zmq6931/dsh-content-star-ad) | 0 | 2026-12-29 | 2026-12-29 | DeepSeek Harness (DSH) plugin: Content_Star - categorized session/workspace bookmarks with custom shapes and colors. |
| 348 | [znlgis/dsh-qwen-token-plan-allin](https://github.com/znlgis/dsh-qwen-token-plan-allin) | 0 | 2026-12-29 | 2026-12-29 | Unofficial Qwen Token Plan all-in bundle for DeepSeek Harness (DSH): model provider, media/decision tools, Harness benefit MCP, budgets, quota panel and realtime voice. |
| 349 | [Ztqing4Agents/dsh-notify](https://github.com/Ztqing4Agents/dsh-notify) | 0 | 2026-12-28 | 2026-12-29 | Native OS desktop notifications for DeepSeek Harness — preserves DSH's native app icon, single-leader multi-window dedupe, and plugin-page settings. |
| 350 | [zyfgg-666/dsh-author-desk](https://github.com/zyfgg-666/dsh-author-desk) | 0 | 2026-12-29 | 2026-12-29 | 项目作者数据台 — DeepSeek Harness 插件：GitHub Star/issue/Release、npm 下载、投稿 PR 状态、数据图表与贡献小蛇，一个面板看完 |
| 351 | [Zyx-bitttt/dsh-project-milestones](https://github.com/Zyx-bitttt/dsh-project-milestones) | 0 | 2026-12-29 | 2026-12-29 | Project and session milestones for DeepSeek Harness: cross-conversation shared project memory, effort estimates, wait_for_user, stale-plan reminders and an optional stale-plan tool lock. |
| 352 | [zzll20240501/dsh-private-gateway](https://github.com/zzll20240501/dsh-private-gateway) | 0 | 2026-12-29 | 2026-12-29 | Authenticated gateway for the running DSH Desktop Web UI over a private network |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 9527ccccccc/dsh-xiangqi
- aivos-xie/dsh-glass-ui
- alen-hh/dsh-drawing
- alen-hh/dsh-markdown-notes
- aoye516/pack-Agent
- Baisbt/dsh-GreaterClarity-plugin
- BEIR-Lab/dsh-claude-style-workspace
- ccsensen/dsh-plugin-liuyao
- ccsensen/dsh-plugin-meihua
- ccsensen/dsh-plugin-tarot
- chb2060/dsh-qwen-search
- dao-awa/dsh-computer-use-native
- darkings/dsh-plugin-update-center
- Depthinker925/dsh-desktop-alerts
- ECHOUniverse/dsh-balance
- ECHOUniverse/dsh-zoteroplugin
- fanfan-2011/billion-compact
- fengpei666/dsh-card-panel
- gl894761214/dsh-tokenriver-provider
- huahai0202/dsh-better-archive
- jianuoli664/dsh-desktop-shot
- miorin-chan/dsh-approval-inbox
- miorin-chan/dsh-background-jobs-sidebar
- miorin-chan/dsh-local-instruct-models
- miorin-chan/dsh-local-plugin-reload
- miorin-chan/dsh-question-inbox
- miorin-chan/dsh-the-harness
- miorin-chan/dsh-workspace-file-tree
- MyFaith/dsh-skill-radar
- nieyunliang/dsh-git-component
- oscarka/pocketagents
- qichengxiaoqi/dsh-lancher
- skillre/dsh-plugin-media-collection-board
- tanweiping1012-source/PhotoFilterAgent
- XiaoleC05/dsh-github-workflow
- XiaoleC05/dsh-rd-suite
- xieani090612/dsh-remote-panel
- xieani090612/dsh-session-hud
- YoakeLight/dsh-thinking-zh
