# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-21**
- 快照日期 / Snapshot date: **2026-12-21 (UTC)**
- 待审核 / Pending: **352**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **49**
- Star 异常增长 / Star-growth alerts: **8** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-20** / vs previous snapshot **2026-12-20**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **8**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 100572 | +323 | 2936 | 87d | 日增百星 | 日增 +323★；已不进榜单 |
| ⚠️ [nexu-io/opentv](https://github.com/nexu-io/opentv) | 已核准 / approved | 1991 | +256 | 402 | 6d | 日增百星 | 日增 +256★；已不进榜单 |
| ⚠️ [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) | 已核准 / approved | 1917 | +173 | 168 | 33d | 日增百星 | 日增 +173★；已不进榜单 |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 78736 | +166 | 2896 | 453d | 日增百星 | 日增 +166★；已不进榜单 |
| ⚠️ [modelgo/dsh-modelgo-provider](https://github.com/modelgo/dsh-modelgo-provider) | 已核准 / approved | 754 | +138 | 19 | 30d | 日增百星 | 日增 +138★ |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 113024 | +128 | 12659 | 236d | 日增百星 | 日增 +128★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 20558 | +106 | 2068 | 223d | 日增百星 | 日增 +106★；已不进榜单 |
| ⚠️ [Minglink/dsh-jailbreak-workflow](https://github.com/Minglink/dsh-jailbreak-workflow) | 已核准 / approved | 3117 | +101 | 873 | 49d | 日增百星 | 日增 +101★ |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `4353633qwe/dsh-weibo-dive` → `VioletJane/dsh-weibo-dive` — owner changed — transfer needs review
- `lumiao9527/dsh-connect` → `luirai/DSH-Connect` — owner changed — transfer needs review
- `lumiao9527/dsh-focus` → `luirai/DSH-Focus` — owner changed — transfer needs review
- `lumiao9527/dsh-suggestions` → `luirai/DSH-suggestions` — owner changed — transfer needs review
- `nmgmeng/dsh-chatdemo` → `SCBear-space/dsh-chatdemo` — owner changed — transfer needs review
- `ai-workspace-lab/dsh-connectors` → `shipyard-products/dsh-connectors` — owner changed — transfer needs review
- `ai-workspace-lab/dsh-workbench-analytics` → `shipyard-products/dsh-workbench-analytics` — owner changed — transfer needs review
- `lingda-ai/dsh-desktop` → `lingdawork/dsh-desktop` — owner changed — transfer needs review
- `1501343347/dsh-wechat-analysis` → `no-drool-cat/dsh-wechat-analysis` — owner changed — transfer needs review
- `shichenan23600055-pixel/dsh-keyword-search` → `HXD3B-0055/dsh-keyword-search` — owner changed — transfer needs review
- `xukufuku/dsh-cot-translator` → `SatriChann/dsh-cot-translator` — owner changed — transfer needs review
- `akshayDev17/quiz-app` → `akshaydev17-portfolio-apps/quiz-app` — owner changed — transfer needs review
- `btsd321/dsh-remote-explorer` — identity change: repository id 1376940260 → 1505545953 under the same slug — approval needs review
- `btsd321/dsh-remote-explorer` — identity change: repository id 1376940260 → 1505545953 under the same slug — approval needs review
- `btsd321/dsh-remote-explorer` — identity change: repository id 1376940260 → 1505545953 under the same slug — approval needs review
- `rusrisotto/dsh-host-monitor` — identity change: repository id 1504566533 → 1506131624 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [dream-num/officelab](https://github.com/dream-num/officelab) | 2208 | 2026-08-14 | 2026-12-21 | Manage the Office content your agents create. An open-source, self-hosted workspace where people and AI agents edit, collaborate, and review changes. Built with Univer Office SDK. |
| 2 | [jingyi0605/dsh-more-agents](https://github.com/jingyi0605/dsh-more-agents) | 92 | 2026-09-25 | 2026-12-21 | 把外部 Agent CLI、持久终端、工作区调试和远程访问，装进 DSH 原生界面。 |
| 3 | [wildcrane-ai/wildcrane](https://github.com/wildcrane-ai/wildcrane) | 52 | 2026-07-10 | 2026-12-21 | Build your own Personal AI Studio in ~50 lines of STUDIO.md — review visual Previews, refine in chat, and run tasks with your local Claude Code, Codex, DSH, and more. |
| 4 | [hjxcloud-tech/dsh-harness](https://github.com/hjxcloud-tech/dsh-harness) | 43 | 2026-08-15 | 2026-12-21 | DSH for Obsidian (dsh-harness): embedded native DSH Web UI, integrated DSH management (install, service, updates, backup), and two-way DSH-Obsidian bridging for text, files, and shortcuts. Desktop only; DSH 0.1.5-rc.1–0.3.0-rc.4. |
| 5 | [demacia1314/dsh-airdrop](https://github.com/demacia1314/dsh-airdrop) | 8 | 2026-08-17 | 2026-12-21 | ⭐ 支持拖拽上传文件/文件夹到 DSH 窗口任意位置；支持远程上传，字节直传服务器会话工作区——部署在服务器上的 DSH 也能像本地一样拖了就发。 |
| 6 | [chameleonn4/lab-study](https://github.com/chameleonn4/lab-study) | 4 | 2026-12-16 | 2026-12-21 | 装进 Claude Code / Codex 的学习插件：先说、再讲、再检验，三档难度，跨会话掌握账本 |
| 7 | [Li-0803/dsh-session-search](https://github.com/Li-0803/dsh-session-search) | 3 | 2026-10-06 | 2026-12-21 | Full-text search for DeepSeek Harness sessions with precise message navigation. |
| 8 | [PerryLink/dsh-plugin-devtools-archive](https://github.com/PerryLink/dsh-plugin-devtools-archive) | 3 | 2026-11-02 | 2026-12-21 | Four small CLIs for the DeepSeek Harness plugin developer journey: start, ready, tools, dev. |
| 9 | [VioletJane/dsh-weibo-dive](https://github.com/VioletJane/dsh-weibo-dive) | 3 | 2026-11-11 | 2026-12-21 | DSH 插件 · 微博：按作息自动刷微博、写日记、定时发博（支持超话）、自动回评。纯 HTTP，无需浏览器。 |
| 10 | [wysl/dsh-sticky-wall](https://github.com/wysl/dsh-sticky-wall) | 3 | 2026-11-27 | 2026-12-21 | Sticky-note TODO wall for DeepSeek Harness with schedule view, Crontab recurring tasks, dependency links, live sync, and optional LLM tools. |
| 11 | [alvinxx1123/dsh-agent-takeover](https://github.com/alvinxx1123/dsh-agent-takeover) | 2 | 2026-12-21 | 2026-12-21 | Zero-dependency DeepSeek Harness (DSH) plugin for lossless cross-agent session handoff (Codex, Claude Code, Gemini CLI, Antigravity) with Claude/DeepSeek dual themes. |
| 12 | [ByteArbor/dsh-whale-isle-wallpaper](https://github.com/ByteArbor/dsh-whale-isle-wallpaper) | 2 | 2026-12-19 | 2026-12-21 | 鲸屿壁纸：DeepSeek Harness 动态壁纸、界面样式与壁纸工作台插件。Wallpaper library, interface atelier &amp; studio for DeepSeek Harness. |
| 13 | [harrary/dsh-msg](https://github.com/harrary/dsh-msg) | 2 | 2026-12-08 | 2026-12-21 | 本机 DeepSeek Harness 桌面客户端的会话命令行工具：以已登录用户身份发送消息、等待回复、查找、列出或删除会话。A CLI for local DeepSeek Harness desktop sessions: send, wait for the reply, find, list and delete sessions. |
| 14 | [KaFuuChino2006/dsh-think-ahead](https://github.com/KaFuuChino2006/dsh-think-ahead) | 2 | 2026-12-21 | 2026-12-21 | 先想一步 · Think Ahead：DeepSeek Harness 聊天框插件。AI 回复结束后在输入框占位符内显示下一句候选，Tab 填入，双击 Tab 换一句。会额外消耗 token，详见 README。 |
| 15 | [liangmianya/dsh-whaley](https://github.com/liangmianya/dsh-whaley) | 2 | 2026-12-21 | 2026-12-21 | 鲸灵 Whaley — 开口说话，DSH 替你操作电脑。支持多种语音识别服务的 DSH 语音输入插件。 |
| 16 | [silverwolf-lv9999/dsh-workbuddy-sandbox](https://github.com/silverwolf-lv9999/dsh-workbuddy-sandbox) | 2 | 2026-12-21 | 2026-12-21 | Drive WorkBuddy cloud sandboxes from DeepSeek Harness (E2B envd + ACP). |
| 17 | [yuan666-yuan/lceda-pro-skill](https://github.com/yuan666-yuan/lceda-pro-skill) | 2 | 2026-12-18 | 2026-12-21 | 嘉立创 EDA 专业版官方 CLI 的 PCB/原理图自动化 Skill：布局、手工/离线求解布线、高速检查、工程计算、38 项审板与知识库 |
| 18 | [zhiyi799/dsh-plugin-sentry](https://github.com/zhiyi799/dsh-plugin-sentry) | 2 | 2026-12-21 | 2026-12-21 | Security audit for DeepSeek Harness plugins — scan before you install. A–F grade, evidence, HTML report. |
| 19 | [0disoft/dsh-blindspot](https://github.com/0disoft/dsh-blindspot) | 1 | 2026-12-19 | 2026-12-21 | Context-aware coding reminders and opt-in verification for DeepSeek Flash in DeepSeek Harness. |
| 20 | [9527gxfc/dsh-session-cleaner](https://github.com/9527gxfc/dsh-session-cleaner) | 1 | 2026-12-21 | 2026-12-21 | 会话清理器 Session Cleaner for DeepSeek Harness (DSH) plugin: list active and archived sessions, permanently delete selected sessions and their image attachments, prune orphaned images. DeepSeek Harness 会话清理插件 |
| 21 | [AAAlpha2128/dsh-sidebar-scratchpad](https://github.com/AAAlpha2128/dsh-sidebar-scratchpad) | 1 | 2026-12-21 | 2026-12-21 | 一个dsh的侧边栏优化,每个会话一张便签，可复制或插入输入框，可以帮你记下灵感，方便网页调试等等功能~ |
| 22 | [Alan839618/dsh-depth-wallpaper](https://github.com/Alan839618/dsh-depth-wallpaper) | 1 | 2026-12-19 | 2026-12-21 | 景深壁纸 2.3：DSH 插件，把真人照片或二次元插画拆成透明人物层 + 生成式重建的清晰背景层，本地离线运行；最近生成可按时间排序、加载更多、逐条删除。 |
| 23 | [anonRTtty/dsh-edge-glow](https://github.com/anonRTtty/dsh-edge-glow) | 1 | 2026-12-21 | 2026-12-21 | Apple-Intelligence-style living light around the whole native DSH window — 苹果智能风格的窗口跑马灯：沿 DSH 原生窗口边框流动的 WebGL2 光带，随 agent 工作呼吸，不侵入网页内容 |
| 24 | [Autumnfieldmaple/dsh-long-chat-lite](https://github.com/Autumnfieldmaple/dsh-long-chat-lite) | 1 | 2026-12-21 | 2026-12-21 | 暂停DSH客户端在长对话下对不可见内容的渲染尝试，使界面更加流畅 |
| 25 | [Camelia163/dsh-aliyun-credit](https://github.com/Camelia163/dsh-aliyun-credit) | 1 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 插件：阿里云余额与账单、用量对账、峰谷/节假日、models.dev 模型计价与多机用量合并 |
| 26 | [chucloudqi-cmyk/dsh-ecc](https://github.com/chucloudqi-cmyk/dsh-ecc) | 1 | 2026-12-21 | 2026-12-21 | Everything Claude Code (ECC) for DeepSeek Harness: native skills provider, Claude Code hooks bridge, ECC slash commands and the ecc_agent tool. |
| 27 | [CooStack/BlockbenchMCP-New](https://github.com/CooStack/BlockbenchMCP-New) | 1 | 2026-12-21 | 2026-12-21 | Blockbench 桌面插件、DeepSeek Harness 插件与 stdio MCP：建模、贴图、动画和工程检查。 |
| 28 | [d17962369-ctrl/dsh-redo-ledger](https://github.com/d17962369-ctrl/dsh-redo-ledger) | 1 | 2026-12-18 | 2026-12-21 | Redo ledger and stage-archive compaction for DeepSeek Harness: acceptance checks, rejected-attempt feedback, aligned archive, bounded recall and fork restore. |
| 29 | [dxz-ai/dsh-pojia](https://github.com/dxz-ai/dsh-pojia) | 1 | 2026-12-21 | 2026-12-21 | dsh-pojia（破甲）：把 dsh-purge 移植适配到 dsh-go 手机端，只保留提示词注入和引擎源码补丁。 |
| 30 | [EastWu310/dsh-chiyo-persona-constraints](https://github.com/EastWu310/dsh-chiyo-persona-constraints) | 1 | 2026-12-21 | 2026-12-21 | 【Chiyo】人格与约束 / Persona &amp; Constraints — DSH sidebar plugin for managing assistant personas and global constraints (40 line icons, prompt injection). |
| 31 | [Electra-Pleiades/dsh-pleiades-background](https://github.com/Electra-Pleiades/dsh-pleiades-background) | 1 | 2026-12-21 | 2026-12-21 | 昴星团·主题背景 — a luminous Pleiades and Taurus star-atlas theme background for DeepSeek Harness. |
| 32 | [GIT121995/dsh-readkit](https://github.com/GIT121995/dsh-readkit) | 1 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin that turns local books into searchable chapters and reads them Feynman-style — readkit tools + Reading library sidebar (EPUB/PDF/DOCX, Chinese translations, illustrated editions, word lookup, wordbook, FSRS review, word glosses and mixed Chinese-English reading). |
| 33 | [Godsing/dsh-hotkey-popout](https://github.com/Godsing/dsh-hotkey-popout) | 1 | 2026-11-17 | 2026-12-21 | Global-hotkey floating DeepSeek Harness chat panel for macOS. |
| 34 | [Godsing/dsh-selection-toolbar](https://github.com/Godsing/dsh-selection-toolbar) | 1 | 2026-12-14 | 2026-12-21 | Floating AI toolbar next to text selected in any macOS app, for DeepSeek Harness: translate, look up, explain, and copy. |
| 35 | [Haobot/Projennial](https://github.com/Haobot/Projennial) | 1 | 2026-12-20 | 2026-12-21 | Projennial = Project + Perennial Project care, year after year. 延续项目生命的长期主义工具。 |
| 36 | [iskshadow195563/mega-xqc-prompt](https://github.com/iskshadow195563/mega-xqc-prompt) | 1 | 2026-12-21 | 2026-12-21 | MEGA xQc Prompt: a public MIT DeepSeek Harness 0.3.x prompt rewriter with local rules and preview-first AI rewrite |
| 37 | [Jessicaisleep/dsh-strata-local](https://github.com/Jessicaisleep/dsh-strata-local) | 1 | 2026-12-20 | 2026-12-21 | 在 DeepSeek Harness 里启动/停止本机 STRATA(Qwen4) 推理引擎，提供启动环境检查与官方引擎下载、标准 LLM provider 接入与参数调整面板。 |
| 38 | [jfxia/DeepDive](https://github.com/jfxia/DeepDive) | 1 | 2026-12-21 | 2026-12-21 | DeepDive: run a multi-step computer-use workflow in one DeepSeek Harness tool call. |
| 39 | [kanghelyu/dsh-onboard-sync](https://github.com/kanghelyu/dsh-onboard-sync) | 1 | 2026-12-20 | 2026-12-21 | Open-source DSH plugin: sync team engineering standards from a private GitHub repo into agent context, author and review PRs, compile DeepSeek Flow workflows, and check delivery health. |
| 40 | [katazhishen/dsh-pop-up-window](https://github.com/katazhishen/dsh-pop-up-window) | 1 | 2026-12-21 | 2026-12-21 | Topmost DSH-styled desktop cards for approvals, questions, plan reviews and finished runs — on Windows (PowerShell/WPF) and Linux/Ubuntu (GTK3), with animated dark/light colors and per-kind sounds. Fork of Leo1958923515/dsh-popup-cards with Linux support. |
| 41 | [kevin93127/dsh-multi-agent-preset-manager](https://github.com/kevin93127/dsh-multi-agent-preset-manager) | 1 | 2026-12-21 | 2026-12-21 | DSH 的多智能体编排预设管理插件：模板化组织主代理与子代理角色，在设置面板中可视化配置并动态注册。 |
| 42 | [luirai/DSH-Connect](https://github.com/luirai/DSH-Connect) | 1 | 2026-10-28 | 2026-12-21 | DSH Connect：通过鸿蒙应用或浏览器连接电脑上的完整 DeepSeek Harness。 |
| 43 | [macniu/DSH-ai-studio-lake-decoration](https://github.com/macniu/DSH-ai-studio-lake-decoration) | 1 | 2026-12-21 | 2026-12-21 | DSH plugin: a frozen-lake composer animation with frosted-glass refraction for the DeepSeek Harness input box |
| 44 | [Myx00x/dsh-context-steward](https://github.com/Myx00x/dsh-context-steward) | 1 | 2026-12-21 | 2026-12-21 | DSH (DeepSeek Harness) plugin: hard constraints, memory, context folding, session prewarm/retention, Windows desktop helpers. Windows-first; tightly coupled to DSH internals; see COMPATIBILITY.md. |
| 45 | [Noelune/dsh-fif-oral-pro](https://github.com/Noelune/dsh-fif-oral-pro) | 1 | 2026-12-02 | 2026-12-21 | DeepSeek Harness plugin: automate FiF oral English training (teacher tasks, self-study, question bank) via API answers and TTS mic injection |
| 46 | [qianhuang0721/dsh-cot-translation](https://github.com/qianhuang0721/dsh-cot-translation) | 1 | 2026-12-21 | 2026-12-21 | Chain-of-thought translation for DeepSeek Harness: translate expanded reasoning with any DSH-registered model or a custom OpenAI-compatible / Anthropic model. 在 DSH 中把展开的思考内容翻译成目标语言。 |
| 47 | [SolitudeZY/dsh-todo](https://github.com/SolitudeZY/dsh-todo) | 1 | 2026-12-21 | 2026-12-21 | DSH 待办浮窗 · DeepSeek Harness 的四象限待办浮窗插件：颜色 + 缩进表达优先级，AI 通过 todo 工具批量管理，本地 JSON 持久化。 |
| 48 | [Stormlittleliu/agent-lavatory](https://github.com/Stormlittleliu/agent-lavatory) | 1 | 2026-12-14 | 2026-12-21 | 不要再让你的agent到处拉shit.md了 |
| 49 | [supernova2185/dsh-voice-extensions](https://github.com/supernova2185/dsh-voice-extensions) | 1 | 2026-12-21 | 2026-12-21 | DeepSeek Harness (DSH) 语音朗读插件：为内置「语音朗读」增加小米 MiMo TTS 引擎、模型、音色与精选音色预设。Voice extensions plugin for DSH. |
| 50 | [vgbjhf/dsh-ai-team-commander](https://github.com/vgbjhf/dsh-ai-team-commander) | 1 | 2026-12-21 | 2026-12-21 | AI team commander for DeepSeek Harness: preflight a six-part delegation brief, flag vague acceptance criteria and overlapping write scopes, then fingerprint acceptance evidence with SHA-256. Read-only and local; it never dispatches subagents, grants permissions, edits files, or uploads data. |
| 51 | [whstr4539/dsh-asklens](https://github.com/whstr4539/dsh-asklens) | 1 | 2026-12-21 | 2026-12-21 | dsh插件，支持划词与截图问答，翻译 |
| 52 | [windward47/dsh-edit-review](https://github.com/windward47/dsh-edit-review) | 1 | 2026-12-21 | 2026-12-21 | Review and revert the file edits an agent makes in a DeepSeek Harness conversation, one by one or a whole turn at a time. |
| 53 | [Wiou1/dsh-aliyun-coupon-widget](https://github.com/Wiou1/dsh-aliyun-coupon-widget) | 1 | 2026-12-19 | 2026-12-21 | 【实验性测试版 Beta v0.11.3】DSH 阿里云卡券余额玻璃挂件：手机 DSH-go 原生优先（原生 AccessKey 设置／刷新／试听），桌面可调材质工坊、第一版小气泡、无斜纹与极简忙闲计时、实时余额与完成音。含安装与阿里云只读 RAM 图文教程；个人项目，非官方。 |
| 54 | [wufeng0105/dsh-agent-model](https://github.com/wufeng0105/dsh-agent-model) | 1 | 2026-11-04 | 2026-12-21 | 给 DSH 的队友（子智能体）手动换模型：额度用完的队友换个模型就能继续干活，不用重建。 |
| 55 | [xsnj-9527/daily-art-gallery](https://github.com/xsnj-9527/daily-art-gallery) | 1 | 2026-12-21 | 2026-12-21 | Daily rotating gallery of 30 public-domain museum artworks — native theme &amp; wallpaper plugins for DeepSeek Harness (DSH) and Antigravity. |
| 56 | [xxg666131/dph-plugin](https://github.com/xxg666131/dph-plugin) | 1 | 2026-12-21 | 2026-12-21 | 通过 Canva 可画 MCP 把 Canva 账号接入 DeepSeek Harness：让智能体查找并读取最近的设计、创建和编辑可编辑的 Canva 设计，并在需要时导出成品。 |
| 57 | [zerger324/dsh-session-new-tab](https://github.com/zerger324/dsh-session-new-tab) | 1 | 2026-12-20 | 2026-12-21 | 在 DSH Web 版的原生会话菜单中，将已有会话打开到新浏览器标签页。 |
| 58 | [Zfuji/dsh-elysia-tts](https://github.com/Zfuji/dsh-elysia-tts) | 1 | 2026-10-27 | 2026-12-21 | DSH 插件：爱莉希雅音色朗读（本地 GPT-SoVITS 流式合成 / 8 档语气 / 选中文字右键朗读） |
| 59 | [zyggood/dsh-boot-meter](https://github.com/zyggood/dsh-boot-meter) | 1 | 2026-12-21 | 2026-12-21 | Records how long every DeepSeek Harness boot takes, which plugin rows spent that time, and shows it in a waterfall dashboard. |
| 60 | [0disoft/dsh-prompt-queue](https://github.com/0disoft/dsh-prompt-queue) | 0 | 2026-12-20 | 2026-12-21 | A DeepSeek Harness plugin for saving, organizing, and automatically queuing reusable prompt workflows. |
| 61 | [1248331222/dsh-go-plugins](https://github.com/1248331222/dsh-go-plugins) | 0 | 2026-12-21 | 2026-12-21 | 给 dsh-go 手机 App 写的原生小插件合集 · 小熊反代为第一代 |
| 62 | [12yierye/dsh-plusgins](https://github.com/12yierye/dsh-plusgins) | 0 | 2026-12-21 | 2026-12-21 | 美味的 DeepSeek Harness 插件：不同插件间可以互相联动 |
| 63 | [147966699/dsh-session-delete](https://github.com/147966699/dsh-session-delete) | 0 | 2026-12-21 | 2026-12-21 | Unofficial DeepSeek Harness plugin to permanently delete archived sessions (DSH 0.3.0-rc.4). |
| 64 | [1sadjlk/birthday-website-maker-mcp](https://github.com/1sadjlk/birthday-website-maker-mcp) | 0 | 2026-12-21 | 2026-12-21 | Zero-auth remote Streamable HTTP MCP server and Agent Skill for Birthday Website Maker — create interactive birthday websites, virtual cakes, and musical greeting cards right from chat. |
| 65 | [3133269645/dsh-vault](https://github.com/3133269645/dsh-vault) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 的只写密钥保险库：密钥注入为环境变量，工具输出自动打码 |
| 66 | [3231157276/intent-calibration](https://github.com/3231157276/intent-calibration) | 0 | 2026-12-19 | 2026-12-21 | DeepSeek Harness 插件：对话前先复述并确认你的意图，支持精简模式与聊天模式 |
| 67 | [3231157276/YishuLitePlugin](https://github.com/3231157276/YishuLitePlugin) | 0 | 2026-12-19 | 2026-12-21 | 忆枢 Lite：DeepSeek Harness 原生 AI 记忆插件，自带独立运行时（本地优先，Windows x64 / DSH 0.3.0-rc.3）。 |
| 68 | [3783764392-coder/dsh-ui-comfort](https://github.com/3783764392-coder/dsh-ui-comfort) | 0 | 2026-12-21 | 2026-12-21 | Readable DeepSeek Harness interface text at a comfortable scale, with an independent plugin-market introduction size and the conversation left untouched. |
| 69 | [379858263/dsh-sticky-notes-lite](https://github.com/379858263/dsh-sticky-notes-lite) | 0 | 2026-12-21 | 2026-12-21 | 极简便签墙 for DeepSeek Harness: 左侧栏一键记录灵感，支持草稿、编辑与撤销；仅保存在浏览器本机。 |
| 70 | [666lao-si-ji/dsh-conversation-purge](https://github.com/666lao-si-ji/dsh-conversation-purge) | 0 | 2026-12-21 | 2026-12-21 | Delete DSH conversations to a configurable recycle bin with restore and automatic expiry, or purge them permanently, individually or in batches. |
| 71 | [a-big-fish/dsh-vice-timeline](https://github.com/a-big-fish/dsh-vice-timeline) | 0 | 2026-12-21 | 2026-12-21 | Vice Timeline — a second DSH sidebar column that keeps recent conversations from every workspace in view. |
| 72 | [Acidtc/dsh-transcript-archive](https://github.com/Acidtc/dsh-transcript-archive) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 对话转储插件：把真人输入+助手回复原样存进记忆宫殿 wing=存档（原文留存），附补转储、指针复核、结论挂原文出处三个工具。 |
| 73 | [adithyanraj03/dsh-terraform-viewer](https://github.com/adithyanraj03/dsh-terraform-viewer) | 0 | 2026-12-21 | 2026-12-21 | Formatted Terraform HCL and .tfplan previews for the dsh Files tab, with a plan overview, code view, and inline plan runs using a managed Terraform binary. |
| 74 | [agui1771/dsh-lazy-session](https://github.com/agui1771/dsh-lazy-session) | 0 | 2026-12-21 | 2026-12-21 | DSH 会话日志懒加载原型：侧车索引 + 投影/表面快照，跳过大会话打开时的全量解析与回放（运行时插件，失败自动退回原生） |
| 75 | [ahusoda-oss/dsh-product-manager](https://github.com/ahusoda-oss/dsh-product-manager) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 产品经理插件：左侧 PRD 富文本、右侧 HTML 预览与截图、当前会话悬浮窗。纯前端，数据存本机。 |
| 76 | [akshaydev17-portfolio-apps/quiz-app](https://github.com/akshaydev17-portfolio-apps/quiz-app) | 0 | 2026-10-23 | 2026-12-21 | Invite-only, timed, multiple-choice quizzes. Python Cloudflare Worker + D1, Next.js static export, Cloudflare Access (OTP). |
| 77 | [alvinxiao2/dsh-plugin-qianyuan](https://github.com/alvinxiao2/dsh-plugin-qianyuan) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness / Cordis bundle for the QianYuan stateless MCP endpoint: three anonymous tools with explicit per-call user confirmation. |
| 78 | [anhaoyang/dsh-remote-browser](https://github.com/anhaoyang/dsh-remote-browser) | 0 | 2026-12-21 | 2026-12-21 | 远程浏览器控制：把你自己的真实 Chrome（带全部登录态）作为被控端，接入装了 dsh-remote-browser 插件的 DSH 服务。Agent 通过插件暴露的 rb_* 工具驱动这个浏览器。 |
| 79 | [anonRTtty/dsh-explosive-colorful-ui](https://github.com/anonRTtty/dsh-explosive-colorful-ui) | 0 | 2026-12-21 | 2026-12-21 | DSH 爆炸按钮插件：长按发送按钮，爆成彩色切片 \| Explosion-button plugin for DeepSeek Harness: long-press the send button and watch it burst into colorful slices |
| 80 | [anrror/y-ai-gc](https://github.com/anrror/y-ai-gc) | 0 | 2026-07-08 | 2026-12-21 | dsh-aigc-video — DSH 插件与 TypeScript 端到端 AI 视频生成管线：剧本 → 角色 → 分镜 → 参考图 → 视频 → 配音 → 后期，输出 final.mp4，含质量工程与主体一致性校验。 |
| 81 | [b-iurea/dsh-llama-swap-sync](https://github.com/b-iurea/dsh-llama-swap-sync) | 0 | 2026-12-21 | 2026-12-21 | dsh plugin that keeps llama-swap providers' model lists, context, output limits and reasoning levels in sync with the server |
| 82 | [B3DDD/dsh-conversation-recall](https://github.com/B3DDD/dsh-conversation-recall) | 0 | 2026-12-21 | 2026-12-21 | 只记得一句话，也能找回旧对话：跨在档与归档的 DSH 对话模糊搜索；可选 LLM 意图增强、带引号热词轮播。 |
| 83 | [balue8246-maker/dsh-hitbox](https://github.com/balue8246-maker/dsh-hitbox) | 0 | 2026-12-21 | 2026-12-21 | Five comic-book prompt shortcuts for DeepSeek Harness · 给 DSH 输入框加五枚会动的漫画快捷键 |
| 84 | [bandageok1223/dsh-skydive](https://github.com/bandageok1223/dsh-skydive) | 0 | 2026-12-17 | 2026-12-21 | Skydive — 开源语音、圈选与 Computer Use 桌面搭子 for DeepSeek Harness. Voice-first GUI agent with native window + OCR perception, adaptive action pacing, verified app memory. Windows/macOS, MIT. |
| 85 | [Bigdusk/dsh-obs-studio-rust](https://github.com/Bigdusk/dsh-obs-studio-rust) | 0 | 2026-12-21 | 2026-12-21 | Self-contained DeepSeek Harness sidebar plugin that places an OBS Streaming entry beside Freeform Canvas, launches bundled OBS-Studio-Rust 1.1.1, and reuses existing windows safely. |
| 86 | [bitfound/dsh-pet-music](https://github.com/bitfound/dsh-pet-music) | 0 | 2026-12-21 | 2026-12-21 | Let the DSH desktop pet whale girl play your local music: chat to request songs, right-click menu, bubble + dance reactions, dock player with reliable seek. |
| 87 | [cctvf4/dsh-media-forge](https://github.com/cctvf4/dsh-media-forge) | 0 | 2026-12-20 | 2026-12-21 | Image and video generation for DeepSeek Harness: auto model routing, fallback, live pricing and cost tracking for OpenAI-compatible providers. |
| 88 | [cgefw/dsh-intelligent-ui](https://github.com/cgefw/dsh-intelligent-ui) | 0 | 2026-12-21 | 2026-12-21 | Interactive answers for DeepSeek Harness · 在 DSH 对话中生成可交互图表、计算器、清单和 SVG 图解 |
| 89 | [Ch88A/hds-teacher-workbench](https://github.com/Ch88A/hds-teacher-workbench) | 0 | 2026-12-18 | 2026-12-21 | HDS 教师工作台——课程表、成绩分析、错题库、教案与说题 |
| 90 | [chanvging/dsh-session-orchestrator](https://github.com/chanvging/dsh-session-orchestrator) | 0 | 2026-12-21 | 2026-12-21 | DSH plugin: an Orchestrator agent preset that delegates work to subagents, tracks matters, and never marks one finished unless you say so. |
| 91 | [chb2060/dsh-qwen-websearch-fallback](https://github.com/chb2060/dsh-qwen-websearch-fallback) | 0 | 2026-12-21 | 2026-12-21 | Qwen Token Plan web search for DeepSeek Harness with automatic fallback to the official DeepSeek Search API when quota is exhausted |
| 92 | [Chihhor/dsh-month-archive](https://github.com/Chihhor/dsh-month-archive) | 0 | 2026-12-21 | 2026-12-21 | Adds year-month archive folders (YYYY-MM) to the workspace session list in the DSH sidebar. |
| 93 | [Chihhor/dsh-prompt-studio](https://github.com/Chihhor/dsh-prompt-studio) | 0 | 2026-12-20 | 2026-12-21 | DSH 输入框旁的 ✨ 润色按钮：一键把草稿改成带角色、目标和输出格式的结构化提示词，发不发由你定。引擎是我从 linshenkx/prompt-optimizer 和 benrong2048-boop/dsh-prompt-polish 移植来的，感谢两位原作者；面板、历史与对比这些是我自己加的，也是我维护的。 |
| 94 | [CLSR-A01/dsh-session-manager-ui](https://github.com/CLSR-A01/dsh-session-manager-ui) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness会话管理UI插件 |
| 95 | [Coshining/agent-prompt-generator](https://github.com/Coshining/agent-prompt-generator) | 0 | 2026-12-15 | 2026-12-21 | Cross-agent prompt generator skill for Codex, VS Code Copilot, Claude Code, and DeepSeek Harness. |
| 96 | [crazy3water/dsh-agent-brain](https://github.com/crazy3water/dsh-agent-brain) | 0 | 2026-12-21 | 2026-12-21 | A brain you own: identity in a file on your disk, injected into every session bound to it. |
| 97 | [CTERkitty/dsh-cache-meter](https://github.com/CTERkitty/dsh-cache-meter) | 0 | 2026-12-20 | 2026-12-21 | DSH（DeepSeek Harness）插件：读取本地 llama.cpp 后端 /slots 的前缀缓存命中率，在输入框下方统计行显示为第三个药丸。仅当本会话使用回环地址上的本地模型时出现，不影响 OpenAI/Anthropic/Gemini 原生缓存显示。 |
| 98 | [CX-w-q/dsh-gui-container](https://github.com/CX-w-q/dsh-gui-container) | 0 | 2026-12-20 | 2026-12-21 | DSH 模拟容器：只读查看外部 DSH 环境，并管理隔离的多套 .dsh 环境与快照。 |
| 99 | [d3vmeh/dsh-output-room](https://github.com/d3vmeh/dsh-output-room) | 0 | 2026-12-21 | 2026-12-21 | Gives local models in DeepSeek Harness the output room their context window really has, using the server's own token counts |
| 100 | [daisong-ai/dsh-toolcall-repair](https://github.com/daisong-ai/dsh-toolcall-repair) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin that repairs fragmented streaming tool calls from non-compliant OpenAI-compatible gateways. |
| 101 | [dami-rice/Armament-dsh](https://github.com/dami-rice/Armament-dsh) | 0 | 2026-12-20 | 2026-12-21 | DeepSeek Harness (DSH) 专用 Armament 插件：会话级项目隔离、Router/Worker 子代理、Worker 回写、自动派单、单包内置框架、控制台与面板一键更新。仅限已获授权的安全测试，禁止未授权非法测试，违规后果自负。 |
| 102 | [danielcy/dsh-petit-planet](https://github.com/danielcy/dsh-petit-planet) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin for 星布谷地: 谷地助理, codex, guides, online market data, and workshop map editing. |
| 103 | [Daobaoni/dsh-task-notifier](https://github.com/Daobaoni/dsh-task-notifier) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 任务完成提醒插件：任务结束时在 Windows 桌面右下角滑入圆角卡片，显示状态、会话标题与倒计时进度条；自适应浅色/深色主题，支持状态配色、进出动画、自动关闭，纯本地运行。 |
| 104 | [data-ai-platform/dsh-ai-crypto-analysis](https://github.com/data-ai-platform/dsh-ai-crypto-analysis) | 0 | 2026-12-21 | 2026-12-21 | Compare spot returns, volatility and drawdowns across cryptocurrencies in DeepSeek Harness. |
| 105 | [data-ai-platform/dsh-ai-us-stock-analysis](https://github.com/data-ai-platform/dsh-ai-us-stock-analysis) | 0 | 2026-12-21 | 2026-12-21 | Compare US stock returns, volatility and drawdowns with adjusted daily prices in DeepSeek Harness. |
| 106 | [data-ai-platform/dsh-ai-video-generator](https://github.com/data-ai-platform/dsh-ai-video-generator) | 0 | 2026-12-18 | 2026-12-21 | AI Video Generator for DeepSeek Harness. Create videos from text, preview clips in chat and open the full video to edit or download. |
| 107 | [davchien/dsh-tongdaxin-mcp](https://github.com/davchien/dsh-tongdaxin-mcp) | 0 | 2026-12-20 | 2026-12-21 | Tongdaxin (通达信) hosted MCP connector for DeepSeek Harness with cross-platform browser OAuth relay (macOS / Windows / Linux) |
| 108 | [demacia1314/dsh-remote-deliver](https://github.com/demacia1314/dsh-remote-deliver) | 0 | 2026-08-27 | 2026-12-21 | 🚀 告别繁琐 SCP！远程部署 DSH 一键下载修改后的文件与图片预览交付插件 |
| 109 | [dengnianchen/dsh-oss-usage](https://github.com/dengnianchen/dsh-oss-usage) | 0 | 2026-12-15 | 2026-12-21 | 【已停止维护】功能已并入 @dyapple/dsh-rclone（https://github.com/dengnianchen/dsh-rclone）；仅作历史留存。 |
| 110 | [Digital96/dsh-glass-theme](https://github.com/Digital96/dsh-glass-theme) | 0 | 2026-12-18 | 2026-12-21 | Liquid glass theme for DeepSeek Harness - native DSH Theme API implementation with light/dark glass, a drifting aurora field and Bloom-aware surfaces. |
| 111 | [dizzerwhx/dsh-personal-profile](https://github.com/dizzerwhx/dsh-personal-profile) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness personal profile plugin: load your long-term profile in every new root session and refresh it daily. |
| 112 | [dougen/capability-inventory](https://github.com/dougen/capability-inventory) | 0 | 2026-12-16 | 2026-12-21 | DSH capability inventory plugin |
| 113 | [dubykun888/dsh-markmap-editor](https://github.com/dubykun888/dsh-markmap-editor) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin: a right-Sidebar Markdown × Markmap studio with arrow-key navigation, type-to-replace editing, Ctrl+Enter siblings, undo, chat quote and local images. |
| 114 | [Edison-A-N/dsh-page-memory](https://github.com/Edison-A-N/dsh-page-memory) | 0 | 2026-12-21 | 2026-12-21 | Per-tab memory for DSH Web: keep the active main panel, collapsed sidebar and conversation reading position across a full page reload. |
| 115 | [eeetechen/dsh-plugin-updater](https://github.com/eeetechen/dsh-plugin-updater) | 0 | 2026-12-21 | 2026-12-21 | Auto-update other DeepSeek Harness (DSH) plugins in the background: waits for running sessions, shows a watermark, and reminds when a restart is needed. |
| 116 | [fedorka812/dsh-chat-sounds](https://github.com/fedorka812/dsh-chat-sounds) | 0 | 2026-12-21 | 2026-12-21 | Chat sounds for DeepSeek Harness: synthesized chimes, sidebar attention markers and a collapsed-sidebar status lamp. |
| 117 | [feiyuwsg/dsh-shiguang-catalog](https://github.com/feiyuwsg/dsh-shiguang-catalog) | 0 | 2026-12-20 | 2026-12-21 | Market index (format 1) for the seven Shiguang DSH plugins, GitHub sources |
| 118 | [feiyuwsg/dsh-shiguang-fold](https://github.com/feiyuwsg/dsh-shiguang-fold) | 0 | 2026-12-20 | 2026-12-21 | 上下文折叠插件：把已经结束的旧对话压成模型自己写的摘要块，带提醒、到期遗忘和提及续期。三个工具，本地 JSONL，不联网。 |
| 119 | [feiyuwsg/dsh-shiguang-memory](https://github.com/feiyuwsg/dsh-shiguang-memory) | 0 | 2026-12-20 | 2026-12-21 | Memory plugin for 拾光 persona runtime: speech to vault, recall, scene/dialog recall, scheduling. |
| 120 | [feiyuwsg/dsh-shiguang-qq](https://github.com/feiyuwsg/dsh-shiguang-qq) | 0 | 2026-12-20 | 2026-12-21 | QQ group chat adaptation for 拾光 persona runtime: group tools, tool allow-list, path isolation. |
| 121 | [feiyuwsg/dsh-shiguang-result](https://github.com/feiyuwsg/dsh-shiguang-result) | 0 | 2026-12-20 | 2026-12-21 | 工具结果观测：每次工具返回记一行（工具名、字数、空/错/超长），供周检报数；不改结果本身。 |
| 122 | [feiyuwsg/dsh-shiguang-tools-lite](https://github.com/feiyuwsg/dsh-shiguang-tools-lite) | 0 | 2026-12-20 | 2026-12-21 | On-demand tool switch for 拾光 persona runtime main sessions. |
| 123 | [feiyuwsg/dsh-shiguang-worklog](https://github.com/feiyuwsg/dsh-shiguang-worklog) | 0 | 2026-12-20 | 2026-12-21 | Worklog plugin for 拾光 persona runtime: tool failure hints and file change ledger. |
| 124 | [fuleiwww-ctrl/dsh-agent-quota](https://github.com/fuleiwww-ctrl/dsh-agent-quota) | 0 | 2026-12-21 | 2026-12-21 | Standalone multi-provider balance and quota dock for DeepSeek Harness with model-aware healthy character portraits. |
| 125 | [gbm777/dsh-freemodels-router](https://github.com/gbm777/dsh-freemodels-router) | 0 | 2026-12-21 | 2026-12-21 | DSH plugin: virtual 'freemodels' provider with a free-first, quota-aware auto router model (freemodels/auto). |
| 126 | [genzai-project/dsh-genzai-sim-agi](https://github.com/genzai-project/dsh-genzai-sim-agi) | 0 | 2026-12-21 | 2026-12-21 | GENZAI — 单主人的 sim-agi 模拟：会记忆、会遗忘、有作息、有桌宠的 DSH 插件 |
| 127 | [gifts1912/aigc-check-ai-detector-aigccheck](https://github.com/gifts1912/aigc-check-ai-detector-aigccheck) | 0 | 2026-12-21 | 2026-12-21 | AIGC check and AI detector for Chinese papers: score every thesis paragraph on your computer, see why it reads as AI text, and rewrite it with citations and figures checked. Keeps Word formatting. A local estimate, not an official report. |
| 128 | [gifts1912/scientific-figure-three-line-table-paperplot](https://github.com/gifts1912/scientific-figure-three-line-table-paperplot) | 0 | 2026-12-21 | 2026-12-21 | Journal figure &amp; three-line table plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 论文作图与三线表插件：turn Excel / CSV data into thesis and journal figures and native Word tables. Runs locally. |
| 129 | [gifts1912/software-copyright-ruanzhu-copyreg](https://github.com/gifts1912/software-copyright-ruanzhu-copyreg) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 软著申请材料插件 / software copyright (软件著作权) application documents from your repository: 60-page source code Word &amp; PDF, 50 lines per page, manual outline, form checks. For DeepSeek Harness, VS Code, Cursor &amp; Claude Code. Runs locally. |
| 130 | [gifts1912/thesis-defense-ppt-defensedeck](https://github.com/gifts1912/thesis-defense-ppt-defensedeck) | 0 | 2026-12-21 | 2026-12-21 | Thesis defense PPT &amp; slides plugin for DeepSeek Harness, VS Code, Cursor &amp; Claude Code. DeepSeek Harness 论文答辩PPT、开题报告PPT、组会汇报插件：turn a Word thesis into an editable PowerPoint deck with your school's template, its own figures and tables, and speaker notes. Runs locally. |
| 131 | [GitHubChuan/dsh-confirmation-chime](https://github.com/GitHubChuan/dsh-confirmation-chime) | 0 | 2026-12-21 | 2026-12-21 | Chimes when a DeepSeek Harness approval, question, or plan review waits for your answer. |
| 132 | [Gongkddz/dsh-tavily-search](https://github.com/Gongkddz/dsh-tavily-search) | 0 | 2026-12-17 | 2026-12-21 | Tavily-only search and web fetch plugin for DeepSeek Harness (DSH / DSH Go): multi-key rotation, quota cards, mobile-first settings, native DSH Go panel. |
| 133 | [Grey0202/dsh-session-bridge](https://github.com/Grey0202/dsh-session-bridge) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness (DSH) plugin for cross-session message injection and session listing |
| 134 | [happysunguy841031/dsh-locale-zh-hant](https://github.com/happysunguy841031/dsh-locale-zh-hant) | 0 | 2026-12-21 | 2026-12-21 | Traditional Chinese (Taiwan) locale, display fallback, and reply language for DeepSeek Harness. |
| 135 | [harrisduan2/dsh-reasoning-sync](https://github.com/harrisduan2/dsh-reasoning-sync) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin that automatically discovers and repairs model reasoning-effort levels for OpenAI-compatible providers. |
| 136 | [HengyuZ1122/dsh-whale-quota](https://github.com/HengyuZ1122/dsh-whale-quota) | 0 | 2026-12-21 | 2026-12-21 | 鲸鱼娘 · Codex 余量 \| Check 5-hour and weekly Codex limits in DeepSeek Harness on Windows. |
| 137 | [HeZaoCha-DSH/.github](https://github.com/HeZaoCha-DSH/.github) | 0 | 2026-12-21 | 2026-12-21 | HeZaoCha-DSH organization profile and DeepSeek Harness plugin catalog. |
| 138 | [HeZaoCha-DSH/dsh-plugin-anchored-preset](https://github.com/HeZaoCha-DSH/dsh-plugin-anchored-preset) | 0 | 2026-12-21 | 2026-12-21 | Standalone anchored agent preset (Rust + N-API) for DeepSeek Harness 0.3 — 8-mode Turn-1 narrowing &amp; deadlock-free Turn-2 promotion |
| 139 | [HeZaoCha-DSH/dsh-plugin-anysearch-loop](https://github.com/HeZaoCha-DSH/dsh-plugin-anysearch-loop) | 0 | 2026-12-21 | 2026-12-21 | Quota-aware multi-endpoint AnySearch rotation plugin for DeepSeek Harness (DSH) 0.3 — Rust N-API core + bilingual settings UI. |
| 140 | [HeZaoCha-DSH/dsh-plugin-token-governor](https://github.com/HeZaoCha-DSH/dsh-plugin-token-governor) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness (DSH) open-source plugin: Token governance, semantic slicing, zero-LLM pruning, and built-in BI savings dashboard (npm: dsh-token-governor). |
| 141 | [HeZaoCha-DSH/dsh-plugin-token-stride](https://github.com/HeZaoCha-DSH/dsh-plugin-token-stride) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness (DSH) Rust + N-API plugin: lossless Shell/JSON compaction, incremental read dedup, zero-turn tool routing, and structured code intelligence (npm: dsh-token-stride). |
| 142 | [HKYukina/dsh-star-pet](https://github.com/HKYukina/dsh-star-pet) | 0 | 2026-12-21 | 2026-12-21 | Jiqi Star Pet: open-source desktop pet, local music library and 4K/6K rhythm game plugin for DeepSeek Harness. Clean release without songs, charts, scores or credentials. |
| 143 | [HKYukina/jiqi-star-pet-charts-dlc](https://github.com/HKYukina/jiqi-star-pet-charts-dlc) | 0 | 2026-12-21 | 2026-12-21 | Chart DLC for the Jiqi Cat / Jiqi Star Pet plugin for DeepSeek Harness. Five importable .jqmg packs with original audio and artwork; not a standalone DSH plugin and not covered by MIT. |
| 144 | [Hostoreke/dsh-almond-wallpaper](https://github.com/Hostoreke/dsh-almond-wallpaper) | 0 | 2026-12-21 | 2026-12-21 | A Van Gogh Almond Blossom wallpaper plugin for DeepSeek Harness (DSH): fixed content-area painting, blurred glass sidebar, translucent chat and context surfaces. |
| 145 | [huangdada12/dsh-qoder-theme](https://github.com/huangdada12/dsh-qoder-theme) | 0 | 2026-12-21 | 2026-12-21 | Qoder-style conversation theme for DeepSeek Harness: typography, bubbles, process folding, resizable sidebar and Tab-to-fill suggestions. |
| 146 | [huxiaolu2011/dsh-man-hua-wall](https://github.com/huxiaolu2011/dsh-man-hua-wall) | 0 | 2026-12-21 | 2026-12-21 | 漫画推荐墙 — DSH 插件：推荐、FOC 日历、中城折扣与本地收藏台账 |
| 147 | [HXD3B-0055/dsh-keyword-search](https://github.com/HXD3B-0055/dsh-keyword-search) | 0 | 2026-12-18 | 2026-12-21 | Search every DeepSeek Harness conversation from a sidebar panel. Type a plain sentence; keywords, typos and pinyin initials are handled for you. Local-only, zero tokens. |
| 148 | [hyan57056-droid/xiaoshuoyuedu](https://github.com/hyan57056-droid/xiaoshuoyuedu) | 0 | 2026-12-21 | 2026-12-21 | Floating TXT reader for DeepSeek Harness — continuous auto-scroll, adjustable size/opacity, one-key hiding. |
| 149 | [ISeethelight123/dsh-plugin-dolphindb-query](https://github.com/ISeethelight123/dsh-plugin-dolphindb-query) | 0 | 2026-12-21 | 2026-12-21 | Query DolphinDB data from DeepSeek Harness through a DolphinDB REST API tool. |
| 150 | [iskyrainy/dsh-dev-toolbox](https://github.com/iskyrainy/dsh-dev-toolbox) | 0 | 2026-12-21 | 2026-12-21 | A local dev tool box plugin for DeepSeek Harness Web. |
| 151 | [JackWangSIA/dsh-skill-atlas](https://github.com/JackWangSIA/dsh-skill-atlas) | 0 | 2026-12-21 | 2026-12-21 | Skill Atlas for DeepSeek Harness: visual Skill management, GitHub link installation, node-level editing, and an AI co-author. |
| 152 | [JHyugou/dsh-qwen-tokenplan](https://github.com/JHyugou/dsh-qwen-tokenplan) | 0 | 2026-12-21 | 2026-12-21 | DSH 插件：接入阿里云百炼 Qwen Token Plan，支持自动模型目录、思考强度、识图与上下文/输出预算管理 |
| 153 | [jiangyuyi/dsh-minimax-quota](https://github.com/jiangyuyi/dsh-minimax-quota) | 0 | 2026-12-21 | 2026-12-21 | MiniMax 5-hour and weekly quota indicator for the DeepSeek Harness composer. |
| 154 | [jolenwood/dsh-skill-menu-refresh](https://github.com/jolenwood/dsh-skill-menu-refresh) | 0 | 2026-12-21 | 2026-12-21 | Keep the DeepSeek Harness Web skill menu in sync when local skills change — no reload, no restart. |
| 155 | [JSH-BITSAE/dsh-real-browser](https://github.com/JSH-BITSAE/dsh-real-browser) | 0 | 2026-12-21 | 2026-12-21 | Real-browser takeover plugin for DSH: CDP-attached Chrome/Edge with realbrowser_* tools and live sidebar view; fork of @linxin666/dsh-client-ui-browser-view. |
| 156 | [junhuangdev/dsh-plugins](https://github.com/junhuangdev/dsh-plugins) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 开源插件合集（首批 dsh-quota-board） |
| 157 | [kangjianqq809295733/dsh-model-favorites-plus](https://github.com/kangjianqq809295733/dsh-model-favorites-plus) | 0 | 2026-12-21 | 2026-12-21 | Model favorites, recent models, search, channel badges, and reasoning-effort memory for DeepSeek Harness. |
| 158 | [KangLinDDD/Brief-Me](https://github.com/KangLinDDD/Brief-Me) | 0 | 2026-12-21 | 2026-12-21 | A DeepSeek Harness plugin that makes the agent brief you first: scope before edits, evidence before conclusions. Bundles analysis-guard and change-guard. |
| 159 | [KanzakiD/dsh-deepsuki-autostart](https://github.com/KanzakiD/dsh-deepsuki-autostart) | 0 | 2026-12-21 | 2026-12-21 | DSH-DeepSuki-启动器：在 DeepSeek Harness 中管理 QSign、QQNT、WebUI 的启停、状态、安装与版本更新。 |
| 160 | [kasuganosora444/dsh-voice-mouse](https://github.com/kasuganosora444/dsh-voice-mouse) | 0 | 2026-12-21 | 2026-12-21 | Drive DSH voice input with mouse side buttons — upper records, lower sends. No keyboard. |
| 161 | [Kathris612/dsh-translateConveniently](https://github.com/Kathris612/dsh-translateConveniently) | 0 | 2026-12-21 | 2026-12-21 | A convenient Chinese-English translation page for DeepSeek Harness (DSH): side-by-side results, numbered senses, Enter to translate, history and read-aloud. |
| 162 | [Kathris612/dsh-View-balance](https://github.com/Kathris612/dsh-View-balance) | 0 | 2026-12-21 | 2026-12-21 | A compact DeepSeek Harness plugin that shows DeepSeek account balance and estimated lifetime spend in the composer dock. |
| 163 | [keqi-6/dsh-model-availability](https://github.com/keqi-6/dsh-model-availability) | 0 | 2026-12-21 | 2026-12-21 | Per-API Off / Observe / Auto sync for DeepSeek Harness model providers, reusing native provider settings and model sources. |
| 164 | [koolara/dsh-theme-studio](https://github.com/koolara/dsh-theme-studio) | 0 | 2026-12-21 | 2026-12-21 | Theme Studio for DeepSeek Harness: 17 colour palettes in one dropdown (Everforest, Gruvbox, and 14 themes adapted from Obsidian). |
| 165 | [KratosLee-6/dsh-plugin-jithub](https://github.com/KratosLee-6/dsh-plugin-jithub) | 0 | 2026-12-21 | 2026-12-21 | Jithub for DeepSeek Harness — browse GitHub like an app store inside DSH. |
| 166 | [Kuner/dsh-pipeline](https://github.com/Kuner/dsh-pipeline) | 0 | 2026-12-21 | 2026-12-21 | Delivery pipeline for DeepSeek Harness: every delivery from requirement card to release in one event log, with release gates only you can pass. |
| 167 | [kuznecov-anatoliy/dsh-opencode-task-agents](https://github.com/kuznecov-anatoliy/dsh-opencode-task-agents) | 0 | 2026-12-21 | 2026-12-21 | opencode-style subagent organization for DeepSeek Harness: markdown agents, a task tool with names and descriptions, uniform parent wait, and inline subagent cards. |
| 168 | [L1pm/dsh-plugins](https://github.com/L1pm/dsh-plugins) | 0 | 2026-12-18 | 2026-12-21 | My personal DeepSeek Harness (DSH) plugins |
| 169 | [L1yuxuan/dsh-live-feedback](https://github.com/L1yuxuan/dsh-live-feedback) | 0 | 2026-12-21 | 2026-12-21 | 在 DSH 原生输入框里实时插话：运行中按 Enter，不等主代理忙完就获得独立监督回应，可推动纠偏、抢先停掉过时旧稿或叫停。紧凑可翻、可搜索的本地反馈记录，不另加输入框。由 DeepSeek Harness 的 AI 编程代理「观潮」编写，欢迎点 Star！ |
| 170 | [LaaaaHaaaa/dsh-qwenwork](https://github.com/LaaaaHaaaa/dsh-qwenwork) | 0 | 2026-12-20 | 2026-12-21 | 千问办公（QwenWork）DSH 插件：模型提供方、客户端特征模拟、任务中心、多账号登录与自动选号、登录保活 |
| 171 | [LanS10t/dsh-full-freehand](https://github.com/LanS10t/dsh-full-freehand) | 0 | 2026-12-19 | 2026-12-21 | Microsoft FreeHand 的 DeepSeek Harness（DSH）原生插件版（非官方）：接入上游运行时，命令交由 DSH 沙箱与审批执行。 |
| 172 | [LanS10t/Oh-My-DSH](https://github.com/LanS10t/Oh-My-DSH) | 0 | 2026-12-19 | 2026-12-21 | Oh My Pi 的非官方 DeepSeek Harness 原生插件版，工具调用与会话接入 DSH 权限审批 |
| 173 | [leaveWhite9088/dsh-plugin-harness-bus](https://github.com/leaveWhite9088/dsh-plugin-harness-bus) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness (DSH) plugin bundle for Harness Bus — dispatch local native AI coding CLIs via hbus |
| 174 | [Leeero/dsh-tokenhub-usage](https://github.com/Leeero/dsh-tokenhub-usage) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness bundle: Tencent Cloud TokenHub plan usage and per-model credit prices |
| 175 | [legaozhanshi/dsh-work-tags](https://github.com/legaozhanshi/dsh-work-tags) | 0 | 2026-12-21 | 2026-12-21 | Checkable daily work tags docked above the DeepSeek Harness message composer |
| 176 | [lemonchenjr/dsh-shopify-connector](https://github.com/lemonchenjr/dsh-shopify-connector) | 0 | 2026-12-20 | 2026-12-21 | Shopify store console for DeepSeek Harness: product sync, orders, inventory, SEO/GEO audits and lightweight ERP. |
| 177 | [lemonchenjr/dsh-wechat-worklog](https://github.com/lemonchenjr/dsh-wechat-worklog) | 0 | 2026-12-21 | 2026-12-21 | 微信工作助理 for DeepSeek Harness: 本地微信工作归档、提醒、待办、报告、备份与附件中心 |
| 178 | [LemonSSH/dsh-qweather](https://github.com/LemonSSH/dsh-qweather) | 0 | 2026-12-18 | 2026-12-21 | 用于DSH的天气插件（采用和风天气接口），本项目由AI编写 |
| 179 | [Lewis973/dsh-session-tidy-recovery](https://github.com/Lewis973/dsh-session-tidy-recovery) | 0 | 2026-12-21 | 2026-12-21 | 会话清理 — 安全、可恢复的 DSH 会话残留、孤儿附件与回收站管理。 |
| 180 | [lidaiyue/dsh-database](https://github.com/lidaiyue/dsh-database) | 0 | 2026-12-21 | 2026-12-21 | Database explorer plugin for DeepSeek Harness Web (PostgreSQL, MySQL, Oracle, Redis) |
| 181 | [Lidozs55/mod-schedule](https://github.com/Lidozs55/mod-schedule) | 0 | 2026-04-21 | 2026-12-21 | DSH 日程插件族：通用核心 @lidozs55/dsh-schedule + 北航来源适配器 + 桌宠桥 |
| 182 | [lightningleo/dsh-starship-titlebar](https://github.com/lightningleo/dsh-starship-titlebar) | 0 | 2026-12-21 | 2026-12-21 | A lively five-agent starship constellation for the DeepSeek Harness session titlebar: stateful orbits, delegation/return comets, and a holographic fleet map. |
| 183 | [lingdawork/dsh-desktop](https://github.com/lingdawork/dsh-desktop) | 0 | 2026-12-08 | 2026-12-21 | Lingda DSH Desktop — a cross-platform desktop client for the DeepSeek Harness runtime |
| 184 | [liullai/dsh_douyin_sx](https://github.com/liullai/dsh_douyin_sx) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 抖音私信自动回复插件：只处理未读私信，整份企业资料作知识库，AI 人设、原文依据校验，收集用户联系方式，并通过 ClawBot 推送到个人微信。 |
| 185 | [Liziyu352/dsh-chat-cleaner](https://github.com/Liziyu352/dsh-chat-cleaner) | 0 | 2026-12-21 | 2026-12-21 | LLM 驱动的 DeepSeek Harness 会话清理插件：任何变更先备份、delete/merge 二次确认、grep/range 省 token 读取。 |
| 186 | [Liziyu352/dsh-global-todo-connector](https://github.com/Liziyu352/dsh-global-todo-connector) | 0 | 2026-11-25 | 2026-12-21 | DSH plugin: a YAML-defined connector platform that maps external todo systems (Feishu / DingTalk / TaskWarrior / REST) onto dsh-global-todo |
| 187 | [lk251066/dsh-poster-starter](https://github.com/lk251066/dsh-poster-starter) | 0 | 2026-12-21 | 2026-12-21 | A DeepSeek Harness plugin for bilingual poster layout planning and copy review, with a bundled agent skill and offline example |
| 188 | [llr-xxhh/dsh-shared-ssh](https://github.com/llr-xxhh/dsh-shared-ssh) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 插件：人与 Agent 共用的交互式终端（SSH / Telnet / 本机终端 / 串口 Console），显示在会话右侧栏，双方共享同一个 PTY 会话。 |
| 189 | [LSHCoding/dsh-daybook](https://github.com/LSHCoding/dsh-daybook) | 0 | 2026-12-21 | 2026-12-21 | daybook for DeepSeek Harness: a resident calendar, task and work-log companion with quick capture, focus timing, sourced reviews, confirmable plans and an MCP server for local agents. |
| 190 | [luirai/DSH-Focus](https://github.com/luirai/DSH-Focus) | 0 | 2026-11-07 | 2026-12-21 | DeepSeek Harness UI plugin: group home sidebar entries above/below the workspace and toggle each plugin entry; changes save immediately. |
| 191 | [luirai/DSH-suggestions](https://github.com/luirai/DSH-suggestions) | 0 | 2026-10-24 | 2026-12-21 | DSH 输入框后续建议与草稿优化插件，包含配套 MCP 服务 |
| 192 | [LWS-66/dsh-conversation-kit](https://github.com/LWS-66/dsh-conversation-kit) | 0 | 2026-12-20 | 2026-12-21 | DeepSeek 网页版风格的 DSH 会话工具箱：原位编辑消息并重新发送，以及直接永久删除对话（已验证 DSH 0.3.0-rc.4）。 |
| 193 | [lyb-java/jdbc-mcp-guard](https://github.com/lyb-java/jdbc-mcp-guard) | 0 | 2026-11-14 | 2026-12-21 | MCP gateway for any JDBC database: read-only queries, tiered writes, full audit. |
| 194 | [lzu123/dsh-context-vitals](https://github.com/lzu123/dsh-context-vitals) | 0 | 2026-12-21 | 2026-12-21 | Context Vitals — a local-only conversation health dashboard, risk scoring, and handoff plugin for DeepSeek Harness. |
| 195 | [mdharps/dsh-marp-live-preview](https://github.com/mdharps/dsh-marp-live-preview) | 0 | 2026-12-21 | 2026-12-21 | A blank-first-run live Marp preview for DeepSeek Harness: choose a home folder of decks, edit beside a native coding chat, add an optional guided tour, export HTML/PDF/PPTX and sync that deck repository with Git. |
| 196 | [meishijianong-oss/dsh-jiangnan-garden-theme](https://github.com/meishijianong-oss/dsh-jiangnan-garden-theme) | 0 | 2026-12-21 | 2026-12-21 | 翠微游园 · Jade Courtyard v2.0.0 — dual-mode animated Jiangnan garden theme for DeepSeek Harness. 双模式动态江南园林主题。 |
| 197 | [menhaiez/dsh-homyak](https://github.com/menhaiez/dsh-homyak) | 0 | 2026-12-21 | 2026-12-21 | Homyak (Хомяк) — компактная плашка баланса DeepSeek в боковой панели DeepSeek Harness: доллары и юани, без анализа чата и без передачи баланса. |
| 198 | [menyouneko/dsh-workspace-palette](https://github.com/menyouneko/dsh-workspace-palette) | 0 | 2026-12-17 | 2026-12-21 | 一个极简的 DeepSeek Harness 的工作区快捷切换插件 |
| 199 | [microlight619/dsh-artifact-studio](https://github.com/microlight619/dsh-artifact-studio) | 0 | 2026-12-19 | 2026-12-21 | DSH产物工作台。 |
| 200 | [miorin-chan/dsh-activity-hub](https://github.com/miorin-chan/dsh-activity-hub) | 0 | 2026-12-21 | 2026-12-21 | Unifies cross-session approvals, background jobs, and registered activity sources into one flat sidebar hub with auto-hide and adaptive height. |
| 201 | [miorin-chan/dsh-draft-glossary](https://github.com/miorin-chan/dsh-draft-glossary) | 0 | 2026-12-21 | 2026-12-21 | Check terminology locally as you type, paste or dictate. |
| 202 | [miorin-chan/dsh-global-overlay](https://github.com/miorin-chan/dsh-global-overlay) | 0 | 2026-12-21 | 2026-12-21 | Shared global overlay coordination for DeepSeek Harness client plugins. |
| 203 | [miorin-chan/dsh-interaction-ui](https://github.com/miorin-chan/dsh-interaction-ui) | 0 | 2026-12-21 | 2026-12-21 | Anchored interaction panels and composer notices for DSH plugins. |
| 204 | [miorin-chan/dsh-local-instruct-models](https://github.com/miorin-chan/dsh-local-instruct-models) | 0 | 2026-12-21 | 2026-12-21 | Run private instruction-tuned models offline for dictation refinement on Linux, macOS and Windows. |
| 205 | [miorin-chan/dsh-session-list](https://github.com/miorin-chan/dsh-session-list) | 0 | 2026-12-21 | 2026-12-21 | Shared DSH session browser, sidebar state, search and archive navigation |
| 206 | [miosleet/dsh-photo-view-and-selector](https://github.com/miosleet/dsh-photo-view-and-selector) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 图片浏览、勾选、整理与导出插件：Photo View and Selector，支持 RAW \| Image viewer and selector plugin for DSH |
| 207 | [Mister107465/dsh-memory-seed](https://github.com/Mister107465/dsh-memory-seed) | 0 | 2026-12-21 | 2026-12-21 | generic memory seed kit for DSH |
| 208 | [MJorgin/dsh-deskmate](https://github.com/MJorgin/dsh-deskmate) | 0 | 2026-12-21 | 2026-12-21 | 邻座 · Deskmate — Follow progress in DeepSeek Harness and steer the next step. Choose a preset or set your own update interval. |
| 209 | [Monet-87/dsh-quality-loop](https://github.com/Monet-87/dsh-quality-loop) | 0 | 2026-12-21 | 2026-12-21 | 硅宝ai提效助手 · DeepSeek Harness 完整版。复算数据、验证代码与 SQL，按错误位置修订，减少返工和重复生成。 |
| 210 | [Monet-87/dsh-quality-loop-lite](https://github.com/Monet-87/dsh-quality-loop-lite) | 0 | 2026-12-20 | 2026-12-21 | 验收助手 · DeepSeek Harness 的本地输出校验插件。7 种规则检查 JSON、数值和文本，返回失败原因。零运行时依赖，支持离线回放。 |
| 211 | [mudlife/dsh-mcustudio-gui](https://github.com/mudlife/dsh-mcustudio-gui) | 0 | 2026-12-21 | 2026-12-21 | McuStudio workbench for DeepSeek Harness |
| 212 | [mudlife/dsh-mcustudio-mcp](https://github.com/mudlife/dsh-mcustudio-mcp) | 0 | 2026-12-21 | 2026-12-21 | McuStudio MCP server bundle for DeepSeek Harness |
| 213 | [mwk719/dsh-file-share](https://github.com/mwk719/dsh-file-share) | 0 | 2026-12-21 | 2026-12-21 | dsh-file-share |
| 214 | [nanF009/dsh-session-recycle-panel](https://github.com/nanF009/dsh-session-recycle-panel) | 0 | 2026-12-21 | 2026-12-21 | A recycle-bin UI for DeepSeek Harness sessions: confirm and undo deletion, restore from the sidebar Trash panel, or permanently delete. |
| 215 | [neytsomh/dsh-deepseek-usage-hud](https://github.com/neytsomh/dsh-deepseek-usage-hud) | 0 | 2026-12-21 | 2026-12-21 | 在 DSH 顶部标题栏靠右（Windows 桌面端与「应用」「编辑」菜单同一行）显示 DeepSeek 余额、今日与本月消费及 Token 用量。点击仪表可打开明细，切换仪表显示金额或 Token、隐藏全部数值；每 60 秒自动刷新。数据来自当前登录的 DSH DeepSeek 账号，账号令牌只保留在 Host 进程；仅配置 API Key 时回退显示余额。 |
| 216 | [NikolayCoco/dsh-chat-plus](https://github.com/NikolayCoco/dsh-chat-plus) | 0 | 2026-12-14 | 2026-12-21 | dsh的一个“聊天+”预设。每次开启新对话都会新建一个会话目录；在聊天功能的基础上，也允许模型执行一些操作以更好的聊天。 |
| 217 | [nikTOvios/dsh-harness2-upstream](https://github.com/nikTOvios/dsh-harness2-upstream) | 0 | 2026-12-21 | 2026-12-21 | Unofficial DeepSeek Harness (DSH) port of Google Harness2 (google-research/harness2): original Python code unmodified + DSH adapter layer (editable surface, proposer channel via dsh --json, generic task adapter, DSH tools). Apache-2.0. |
| 218 | [no-drool-cat/dsh-wechat-analysis](https://github.com/no-drool-cat/dsh-wechat-analysis) | 0 | 2026-12-19 | 2026-12-21 | DeepSeek Harness plugin: distills WeChat group chat logs into Chinese HTML reports and PNG long images. |
| 219 | [norfish/ink-dsh-plugins](https://github.com/norfish/ink-dsh-plugins) | 0 | 2026-12-21 | 2026-12-21 | deepseek harness enforce plugins |
| 220 | [onou-xxz/dsh-tspomp-novel](https://github.com/onou-xxz/dsh-tspomp-novel) | 0 | 2026-12-21 | 2026-12-21 | A right-sidebar DeepSeek Harness plugin for drafting long-form fiction, one chapter at a time. MIT licensed, commercial use allowed. |
| 221 | [osman3n/dsh-multi-goals](https://github.com/osman3n/dsh-multi-goals) | 0 | 2026-12-21 | 2026-12-21 | Multi-goal board for DeepSeek Harness: DSH's built-in goal as the main goal plus an ordered list of side goals |
| 222 | [OverNaive/dsh-plugins](https://github.com/OverNaive/dsh-plugins) | 0 | 2026-12-21 | 2026-12-21 | Plugin market index for OverNaive's DeepSeek Harness plugins. |
| 223 | [OverNaive/dsh-session-migrate](https://github.com/OverNaive/dsh-session-migrate) | 0 | 2026-12-21 | 2026-12-21 | Migrate one DSH Session tree between computers using the built-in session log ZIP. |
| 224 | [OverNaive/dsh-session-permanent-delete](https://github.com/OverNaive/dsh-session-permanent-delete) | 0 | 2026-12-21 | 2026-12-21 | Permanently delete DeepSeek Harness sessions from the sidebar, including subagent and side-conversation records. |
| 225 | [ozcoco/HairDeck-Integrations](https://github.com/ozcoco/HairDeck-Integrations) | 0 | 2026-12-20 | 2026-12-21 | HairDeck integrations for DeepSeek Harness and Blender: generate hair-card 3D models from character images |
| 226 | [ParticleLight/dsh-git-bash](https://github.com/ParticleLight/dsh-git-bash) | 0 | 2026-12-21 | 2026-12-21 | Independent Windows Git Bash tool for DeepSeek Harness: registers git_bash without replacing pwsh or re-enabling tool-bash. |
| 227 | [PaulWangCN/dsh-sync-helper](https://github.com/PaulWangCN/dsh-sync-helper) | 0 | 2026-12-20 | 2026-12-21 | Sync your DSH environment across computers: plugins, skills, MCP, models and settings. |
| 228 | [peng533-w/dsh-credit-router](https://github.com/peng533-w/dsh-credit-router) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin: schedules model usage across expiring provider credit lines and adds a virtual auto proxy model. |
| 229 | [PerryLink/dsh-api-lab](https://github.com/PerryLink/dsh-api-lab) | 0 | 2026-12-21 | 2026-12-21 | Lazy-indexed OpenAPI 3.1 and GraphQL API workbench for DeepSeek Harness: zero tool-bloat endpoint search, dsh-keyseam header injection, SSRF blocking, and Fail-Closed approval on mutating HTTP/GraphQL calls. |
| 230 | [PerryLink/dsh-avbrief](https://github.com/PerryLink/dsh-avbrief) | 0 | 2026-12-21 | 2026-12-21 | Local audio/video transcription and REP v1 timestamp evidence anchoring for DeepSeek Harness: zero bundled Python/binaries, bridges local ffmpeg + whisper.cpp / FunASR GGUF / sherpa-onnx, exports SRT and quote clips. |
| 231 | [PerryLink/dsh-browserbox](https://github.com/PerryLink/dsh-browserbox) | 0 | 2026-12-21 | 2026-12-21 | Controlled system browser CDP automation and REP v1 evidence capture for DeepSeek Harness: isolated profiles, compact ARIA snapshots, strict SSRF/private-IP blocking, and Fail-Closed approval on mutating actions. |
| 232 | [PerryLink/dsh-cal](https://github.com/PerryLink/dsh-cal) | 0 | 2026-12-21 | 2026-12-21 | CalDAV and ICS calendar bridge for DeepSeek Harness: built-in CLDR Windows-to-IANA timezone mapping, free/busy queries, and 4-gate protection against accidental external-attendee event deletion. |
| 233 | [PerryLink/dsh-chartforge](https://github.com/PerryLink/dsh-chartforge) | 0 | 2026-12-21 | 2026-12-21 | Zero-Chromium deterministic diagram and chart SVG/PNG forge for DeepSeek Harness: Mermaid/chart SVG rendering, CJK font fallback, SVG layout &amp; XSS linting, and seamless embedding into dsh-officegen. |
| 234 | [PerryLink/dsh-cronkit](https://github.com/PerryLink/dsh-cronkit) | 0 | 2026-12-21 | 2026-12-21 | Local Cron, debounced fs.watch, and loopback 127.0.0.1 HMAC-SHA256 webhook event triggers for DeepSeek Harness with mandatory budget circuit breakers (maxRunsPerHour, maxTokensPerRun, maxDailyCost) and re-entrancy locks. |
| 235 | [PerryLink/dsh-gitforge](https://github.com/PerryLink/dsh-gitforge) | 0 | 2026-12-21 | 2026-12-21 | Unified GitLab and Gitee code-forge connector for DeepSeek Harness: native fetch, custom enterprise CA support, bounded diff truncation, dsh-keyseam auth, and 3-layer read-only review/issue write protection. |
| 236 | [PerryLink/dsh-iac](https://github.com/PerryLink/dsh-iac) | 0 | 2026-12-21 | 2026-12-21 | Strictly read-only Terraform / OpenTofu plan.json risk analyzer, FinOps monthly cost delta estimator, drift detector, and REP v1 pre-release review exporter for DeepSeek Harness. |
| 237 | [PerryLink/dsh-ingest](https://github.com/PerryLink/dsh-ingest) | 0 | 2026-12-21 | 2026-12-21 | Unified document ingestion and OCR provider seam for DeepSeek Harness: probes PDFs/images, delegates text-layer tables to local parsers, bridges local OCR engines, and enforces explicit egress approval before any cloud VLM/OCR call. |
| 238 | [PerryLink/dsh-issues](https://github.com/PerryLink/dsh-issues) | 0 | 2026-12-21 | 2026-12-21 | Unified engineering issue-tracker bridge (Jira, Linear, ZenTao, Plane) for DeepSeek Harness: canonical status normalization, MR/PR bidirectional linking, dsh-keyseam auth, and 3-layer read-only write protection. |
| 239 | [PerryLink/dsh-keyseam](https://github.com/PerryLink/dsh-keyseam) | 0 | 2026-12-21 | 2026-12-21 | Zero-plaintext host-side credential injection seam for DeepSeek Harness: resolves secret handles in host memory with host/plugin binding and Windows Credential Manager 2,560-byte chunking, never exposing plaintext to LLM or logs. |
| 240 | [PerryLink/dsh-mailgate](https://github.com/PerryLink/dsh-mailgate) | 0 | 2026-12-21 | 2026-12-21 | Multi-protocol IMAP/SMTP/JMAP email bridge and .eml evidence archiver for DeepSeek Harness: supports 163/126/QQ IMAP ID handshake, dsh-keyseam auth, dsh-mask outbound scanning, and Fail-Closed approval on mail_send. |
| 241 | [PerryLink/dsh-officegen](https://github.com/PerryLink/dsh-officegen) | 0 | 2026-12-21 | 2026-12-21 | Pure-JS formal office deliverable authoring (PPTX, DOCX, XLSX, PDF) for DeepSeek Harness: zero Office COM dependency, built-in CJK width overflow pre-check, corporate theme tokens, and optional local Typst/LibreOffice preview bridge. |
| 242 | [PerryLink/dsh-ops-pilot](https://github.com/PerryLink/dsh-ops-pilot) | 0 | 2026-12-21 | 2026-12-21 | Read-only-first Docker, Compose, Kubernetes, and SSH operations diagnostics pilot for DeepSeek Harness: Windows Named Pipe //./pipe/docker_engine support, K8s namespace allowlists, masked log caps, and 3-layer command anti-bypass. |
| 243 | [PerryLink/dsh-pkm](https://github.com/PerryLink/dsh-pkm) | 0 | 2026-12-21 | 2026-12-21 | Multi-PKM vault bridge (Obsidian, SiYuan, Logseq, Notion) for DeepSeek Harness: optimistic-lock SHA-256 diff patching, .conflict.md branch safety, wikilink backlink sync, and realpath vault guards. |
| 244 | [PerryLink/dsh-policylens](https://github.com/PerryLink/dsh-policylens) | 0 | 2026-12-21 | 2026-12-21 | Enterprise read-only managed policy control plane (Windows HKLM / macOS MDM / Linux /etc) with monotonic tightening enforcement and offline Format 1 intranet mirror index generator for DeepSeek Harness. |
| 245 | [PerryLink/dsh-readiness-kit](https://github.com/PerryLink/dsh-readiness-kit) | 0 | 2026-12-21 | 2026-12-21 | Read-only readiness and release audit toolkit for DeepSeek Harness plugin portfolios: portfolio audit, preflight, npm sync, manifest fixes and OIDC template rollout. |
| 246 | [PerryLink/dsh-sbom](https://github.com/PerryLink/dsh-sbom) | 0 | 2026-12-21 | 2026-12-21 | Software supply-chain security plugin for DeepSeek Harness: CycloneDX 1.6 SBOM generation from pnpm/npm/Cargo/Poetry/Go lockfiles, SSRF-guarded OSV vulnerability scanning, Copyleft license policy checks, and lockfile integrity verification. |
| 247 | [PerryLink/dsh-sqlbox](https://github.com/PerryLink/dsh-sqlbox) | 0 | 2026-12-21 | 2026-12-21 | Read-only-first multi-database SQL workbench for DeepSeek Harness: Node 24 node:sqlite + pure-JS PG/MySQL/ClickHouse/DuckDB adapters, 3-layer SQL anti-bypass guard, secret-seam credential injection, and streaming CSV export. |
| 248 | [PerryLink/dshdev](https://github.com/PerryLink/dshdev) | 0 | 2026-12-21 | 2026-12-21 | Zero-dependency developer CLI for DeepSeek Harness plugins: preflight checks and the legacy toolchain migration map today; init, clinic, score and codemod are being migrated. |
| 249 | [Qingyu666888/dsh-skin-nightwire](https://github.com/Qingyu666888/dsh-skin-nightwire) | 0 | 2026-12-21 | 2026-12-21 | NIGHTWIRE · 夜线 — low-noise futuristic digital-rain skin for DeepSeek Harness |
| 250 | [qingz3416/dsh-sidebar-notes](https://github.com/qingz3416/dsh-sidebar-notes) | 0 | 2026-12-21 | 2026-12-21 | A single-page Notes scratchpad in the DSH left sidebar, saved to the DSH data directory. |
| 251 | [qq123443/dsh-ima](https://github.com/qq123443/dsh-ima) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 的 ima 知识库插件：浏览、搜索、上传、读取与预览 ima 知识库。 |
| 252 | [qq123443/dsh-session-delete](https://github.com/qq123443/dsh-session-delete) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 的会话删除插件：回收站、撤销、批量删除与永久清理。 |
| 253 | [Quietude04/dsh-plan-board](https://github.com/Quietude04/dsh-plan-board) | 0 | 2026-12-21 | 2026-12-21 | DSH plugin + standalone Windows desktop widget that turns planning conversations into goals, steps, advice, and next actions. |
| 254 | [quwang2000/dsh-auto-tick-plugins](https://github.com/quwang2000/dsh-auto-tick-plugins) | 0 | 2026-12-21 | 2026-12-21 | Auto Tick plugins for DeepSeek Harness: plan-aware advance loop (host) and settings + overlay UI |
| 255 | [R3cordarse/dsh-plugin-dsml-recover](https://github.com/R3cordarse/dsh-plugin-dsml-recover) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin that recovers DeepSeek DSML tool calls leaked as assistant text |
| 256 | [ramwin/dsh-mine-tab](https://github.com/ramwin/dsh-mine-tab) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 插件：在会话顶部「对话」「轨迹」右侧新增「我的」标签，只显示你自己的输入与选择（消息、问答选择、审批决定、斜杠命令、动作卡片选择），不显示 AI 输出，方便几十轮之后快速回忆起会话在做什么。Mine tab listing only your inputs and choices. |
| 257 | [ramwin/dsh-session-title-link](https://github.com/ramwin/dsh-session-title-link) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 会话链接插件：?session=&amp;title= 直达会话、标题栏一键复制、打开链接时折叠其它工作区目录，并提供 session_link 模型工具 |
| 258 | [RayW999/dsh-my-prompt](https://github.com/RayW999/dsh-my-prompt) | 0 | 2026-12-21 | 2026-12-21 | A private prompt archive for DeepSeek Harness: search, browse, copy and organize every prompt across your DSH sessions. |
| 259 | [rexshihaoren/dsh-apple-calendar](https://github.com/rexshihaoren/dsh-apple-calendar) | 0 | 2026-12-21 | 2026-12-21 | Apple Calendar and Reminders in DeepSeek Harness — a community DSH plugin. |
| 260 | [RinatITP/dsh-ot-instructions](https://github.com/RinatITP/dsh-ot-instructions) | 0 | 2026-12-21 | 2026-12-21 | DSH plugin for Russian occupational-safety instructions: agent interview, 772n-based draft, checks, editable preview and the ITP Agent Lab chat sidebar. |
| 261 | [ruanbw/dsh-plugin-novel](https://github.com/ruanbw/dsh-plugin-novel) | 0 | 2026-12-21 | 2026-12-21 | Multi-agent long-form fiction studio for DeepSeek Harness: web workbench, 17 tools, quality gates, branches, deconstruction and pacing. |
| 262 | [rubyzhao666/dsh-xiaozhi-tutor](https://github.com/rubyzhao666/dsh-xiaozhi-tutor) | 0 | 2026-12-21 | 2026-12-21 | 小知老师 · DSH plugin: 不直接给答案的启发式百科老师（Python/LangGraph 服务端 + DSH 代理插件） |
| 263 | [rucsocial/shipping-harness](https://github.com/rucsocial/shipping-harness) | 0 | 2026-12-21 | 2026-12-21 | Multi-source, evidence-grounded report &amp; draft-video workbench for DeepSeek Harness |
| 264 | [sapph1re/dsh-plugin-nested-sessions](https://github.com/sapph1re/dsh-plugin-nested-sessions) | 0 | 2026-12-21 | 2026-12-21 | Arbitrary-depth nested child sessions (collapsible sidebar tree, wait/close lifecycle) and autonomous self-wakeups for DeepSeek Harness |
| 265 | [sapph1re/dsh-plugin-pair-mode](https://github.com/sapph1re/dsh-plugin-pair-mode) | 0 | 2026-12-21 | 2026-12-21 | Peer Driver &lt;-&gt; Navigator dual-model supervision with live atomic role swap and Goal-safe Chat steering for DeepSeek Harness |
| 266 | [sapph1re/dsh-plugin-venice-credits](https://github.com/sapph1re/dsh-plugin-venice-credits) | 0 | 2026-12-21 | 2026-12-21 | Live Venice.ai subscription credit quota progress bar and popover widget for DeepSeek Harness (macOS, Windows, Linux) |
| 267 | [SatriChann/dsh-cot-translator](https://github.com/SatriChann/dsh-cot-translator) | 0 | 2026-12-20 | 2026-12-21 | DeepSeek Harness plugin that translates or summarizes expanded reasoning. Translation supports Bing, MyMemory, an OpenAI-compatible server, or the current conversation model; summaries use the OpenAI-compatible server or the current conversation model. |
| 268 | [SCBear-space/dsh-chatdemo](https://github.com/SCBear-space/dsh-chatdemo) | 0 | 2026-11-25 | 2026-12-21 | 一个在DSH或DSH Go的原生会话里1:1实现deepseek app聊天语气和请求格式的项目 |
| 269 | [shaot92-del/dsh-hardgate](https://github.com/shaot92-del/dsh-hardgate) | 0 | 2026-12-21 | 2026-12-21 | 给不会编程的人用的 AI 监工：零依赖本地机械门禁与 DeepSeek Harness 插件 |
| 270 | [shenli306/dsh-github-repos](https://github.com/shenli306/dsh-github-repos) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin: a GitHub button in the composer that signs you in with GitHub (browser device flow or PAT), lists your repositories, and one click clones a repo locally, registers it as a Workspace and opens it for editing. |
| 271 | [sherlockrambo/Wee-DSH-Plugins](https://github.com/sherlockrambo/Wee-DSH-Plugins) | 0 | 2026-12-18 | 2026-12-21 | Wee · DeepSeek Harness 独立插件集合 \| Prompt Refine 提示词优化 |
| 272 | [ShiinaOrez/dsh-plugin-penro-loop](https://github.com/ShiinaOrez/dsh-plugin-penro-loop) | 0 | 2026-12-21 | 2026-12-21 | Penro Loop (arXiv:2612.27532) context self-management, economic ingress offloading, and contextual time travel plugin for DeepSeek Harness (DSH) |
| 273 | [shipyard-products/dsh-connectors](https://github.com/shipyard-products/dsh-connectors) | 0 | 2026-11-17 | 2026-12-21 | connectors plugin for DeepSeek Harness (dsh). |
| 274 | [shipyard-products/dsh-workbench-analytics](https://github.com/shipyard-products/dsh-workbench-analytics) | 0 | 2026-12-01 | 2026-12-21 | Optional standalone Workbench Analytics Dashboard plugin for DeepSeek Harness (dsh) and XWorkmate |
| 275 | [Shirohazju/dsh-delete-history](https://github.com/Shirohazju/dsh-delete-history) | 0 | 2026-12-21 | 2026-12-21 | Permanently delete local DeepSeek Harness (DSH) conversation history, subagent logs, workspace references, caches, and unreferenced attachments. |
| 276 | [Shnani/dsh-wage-counter](https://github.com/Shnani/dsh-wage-counter) | 0 | 2026-12-21 | 2026-12-21 | Animated wage ticker, quick earnings card, payday countdown and multi-month earnings heatmap for DeepSeek Harness. |
| 277 | [Silhouette0617/dsh-trajectory-translation](https://github.com/Silhouette0617/dsh-trajectory-translation) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin: translate Trajectory reasoning into Chinese and summarize assistant/tool records with independently selectable DSH models and reasoning efforts. |
| 278 | [skl-maker/AheadX-dsh-aheadx-docs](https://github.com/skl-maker/AheadX-dsh-aheadx-docs) | 0 | 2026-12-21 | 2026-12-21 | AheadX 文档助手：在 DeepSeek Harness 内登录 AheadX 在线文档、按分类浏览，并使用已配置模型进行带精准引用和相关图片的文档问答。 |
| 279 | [SkydogRidic/dsh-locale-skill-center](https://github.com/SkydogRidic/dsh-locale-skill-center) | 0 | 2026-12-21 | 2026-12-21 | Localized skill center for DeepSeek Harness: browse, edit, import, trash, translate, and manage local skills with eight-language names and summaries. |
| 280 | [Skylin1129/dsh-access-boat](https://github.com/Skylin1129/dsh-access-boat) | 0 | 2026-12-19 | 2026-12-21 | DSH 纸船（dsh-access-boat，原 dsh-local-access）：Windows 上的 DeepSeek Harness 访问插件——固定 mDNS + 本地 CA HTTPS + iPhone/iPad 设备配对 + 旧 Safari 兼容，公网接入用 Cloudflare Access。 |
| 281 | [Slopzilla/Get-Glassed](https://github.com/Slopzilla/Get-Glassed) | 0 | 2026-12-20 | 2026-12-21 | A sleek, customizable glass UI theme for DeepSeek Harness built to stay fast and lightweight. |
| 282 | [specialmeow114514/dsh-live-receipts](https://github.com/specialmeow114514/dsh-live-receipts) | 0 | 2026-12-21 | 2026-12-21 | 大肥鱼写代码，弹幕开始翻旧账。DeepSeek Harness 本地弹幕插件，5 位虚拟观众、8 张大肥鱼表情、可分享战报，零额外模型调用。 |
| 283 | [SpongeBaby-124/ink-relief-dsh](https://github.com/SpongeBaby-124/ink-relief-dsh) | 0 | 2026-12-21 | 2026-12-21 | Ink Relief · 墨岚浮山 — Stark 3D Chinese ink-wash (Shuimo) theme for DeepSeek Harness (DSH): seamless scroll, true Gaussian frosted glass, 24-frame hand-painted cranes, Song stationery &amp; live seal tuner. |
| 284 | [ssy-in/dsh-cache-check](https://github.com/ssy-in/dsh-cache-check) | 0 | 2026-12-20 | 2026-12-21 | 在 DeepSeek Harness 左侧提供缓存线路测试面板，快速比较多个模型的缓存命中率和鹈鹕智商测试，帮助你在开工前选择更适合当前长上下文任务的线路。A cache-route testing panel in the DeepSeek Harness sidebar. Quickly compare cache hit rates and pelican intelligence test results across models to choose a route suited to your long-context work before getting started. |
| 285 | [Starfie1d1272/career-compass](https://github.com/Starfie1d1272/career-compass) | 0 | 2026-12-20 | 2026-12-21 | Cross-agent career exploration, campus recruitment tracking, and evidence-linked A4 resume workbench (Agent Skill + stdio MCP + local browser UI + CLI layout check + DSH plugin). |
| 286 | [steel-dsh-memory/dsh-thirdparty-memory-no-anthropic](https://github.com/steel-dsh-memory/dsh-thirdparty-memory-no-anthropic) | 0 | 2026-12-21 | 2026-12-21 | dsh-thirdparty-memory contributors (NO-Anthropic) — standalone long-term memory plugin for DeepSeek Harness, licensed under MITNC-1.0 (source-available). |
| 287 | [stopping5/dsh-skills-panel](https://github.com/stopping5/dsh-skills-panel) | 0 | 2026-12-17 | 2026-12-21 | DeepSeek Harness 技能面板：在侧边栏浏览、搜索并管理 DSH 技能 |
| 288 | [stormcrown/dsh-local-models](https://github.com/stormcrown/dsh-local-models) | 0 | 2026-12-21 | 2026-12-21 | DSH 本地模型管家插件：扫描/注册/启动本地图像、语音、识别与 Ollama 文本模型，FIFO 串行队列，右侧分 Tab 使用台。 |
| 289 | [Tao110531/dsh-a11y-companion](https://github.com/Tao110531/dsh-a11y-companion) | 0 | 2026-12-21 | 2026-12-21 | Accessibility companion for the DeepSeek Harness Web UI: live announcements, prompt focus management and keyboard shortcuts. |
| 290 | [Teacocktail/dsh-chacha-moments](https://github.com/Teacocktail/dsh-chacha-moments) | 0 | 2026-12-21 | 2026-12-21 | Playful working-status phrases and a bobbing fish beside DSH's running label. |
| 291 | [The-five-stooges/dsh-tencent-model-sync](https://github.com/The-five-stooges/dsh-tencent-model-sync) | 0 | 2026-12-21 | 2026-12-21 | Auto-sync the Tencent TokenHub model catalog into the DeepSeek Harness Desktop tencent provider. |
| 292 | [TheThirdCup/cup-relay](https://github.com/TheThirdCup/cup-relay) | 0 | 2026-12-21 | 2026-12-21 | Encrypted personal-work handoffs for DeepSeek Harness Desktop |
| 293 | [tide-elegy/dsh-frost-protocol](https://github.com/tide-elegy/dsh-frost-protocol) | 0 | 2026-12-21 | 2026-12-21 | Frost Protocol — an icy blue cyber theme for DeepSeek Harness. |
| 294 | [timoduizhang250/dsh-su-studio](https://github.com/timoduizhang250/dsh-su-studio) | 0 | 2026-12-18 | 2026-12-21 | SU 建模工作台 for DSH: model with the bundled Hew engine, preview .skp and .hew files in the sidebar, and manage the integrated Hew with a Chinese overlay and verified official updates. |
| 295 | [tomcat8615/dsh-jailbreak-lite](https://github.com/tomcat8615/dsh-jailbreak-lite) | 0 | 2026-12-21 | 2026-12-21 | 轻量、可开关、低 token 的 DeepSeek Harness 破甲插件：DeepSeek / GLM / ChatGPT / Gemini |
| 296 | [TryWorld2026/dsh-astra-mode](https://github.com/TryWorld2026/dsh-astra-mode) | 0 | 2026-12-21 | 2026-12-21 | Astra-style infinity persistent mode for DeepSeek Harness: native goal loop + machine acceptance gate + wall-clock/stall brakes |
| 297 | [TyroKeki/dsh-session-folders](https://github.com/TyroKeki/dsh-session-folders) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin that groups sidebar sessions by the actual working folder each session points to. |
| 298 | [unlimited233/dsh-plugin-session-handoff](https://github.com/unlimited233/dsh-plugin-session-handoff) | 0 | 2026-12-21 | 2026-12-21 | Clean-context, lossless Session Handoff Cordis plugin for DeepSeek Harness: structured handoff artifacts, new-session auto-start, bounded readback, subagent/Agent Teams snapshot. |
| 299 | [UTwelve/dsh-win11mica](https://github.com/UTwelve/dsh-win11mica) | 0 | 2026-12-21 | 2026-12-21 | Win11Mica · DeepSeek Harness 玻璃主题。跟随浅色 / 深色外观，可调模糊、磨砂和透明度，兼容的 Windows 11 桌面版可选云母或亚克力。 |
| 300 | [vers123/dsh-skin-vers](https://github.com/vers123/dsh-skin-vers) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness（DSH）Web 皮肤工作室：内置两套原创渐变皮肤，支持自定义皮肤、背景/角色浮层、导入导出；适配 DSH 0.3.0-rc.4。 |
| 301 | [Vesna-Strivozha-cn/dsh-plugin-butler](https://github.com/Vesna-Strivozha-cn/dsh-plugin-butler) | 0 | 2026-12-21 | 2026-12-21 | 插件管家（dsh-plugin-butler）：独立的 DSH 插件管理页，支持启停、分组、更新、重装、删除、依赖体检与补齐，以及悬浮任务进度。 |
| 302 | [VoyagerZhou/dsh-whale-aliyun-bridge](https://github.com/VoyagerZhou/dsh-whale-aliyun-bridge) | 0 | 2026-12-21 | 2026-12-21 | DSH 小鲸鱼（dsh-whale-widget）的阿里云余额桥：把代金券 + 现金合成 /balance.json 供挂件轮询，支持 AK:SK 合写、/setup 网页换 AK/SK，换号自动清基线。 |
| 303 | [Vultwo/dsh-dokploy](https://github.com/Vultwo/dsh-dokploy) | 0 | 2026-12-21 | 2026-12-21 | Unofficial Dokploy integration for DeepSeek Harness (DSH): fleet health, deployment status, TLS checks, and one guarded deploy tool. |
| 304 | [wangmengjian/next-ai-drawio-sessions](https://github.com/wangmengjian/next-ai-drawio-sessions) | 0 | 2026-12-18 | 2026-12-21 | 列出 mcp-drawio 插件保存在 ~/.next-ai-drawio 里的所有图：点一下会先切换到 Google Chrome 里已经打开的该图标签页，没有才在浏览器新开；右键一行可以把它加到当前对话，助手随后会用 drawio 的 MCP 工具恢复并修改这张图；“新建图”开一张空白画布，每行还可以重命名（插件保存的显示名）或删除（连同版本记录）。需要先启用 mcp-drawio 插件：本插件复用它的预览服务，和助手用的是同一批会话记录。第一次使用会请求 macOS 允许控制 Google Chrome。 |
| 305 | [wanluxiaowu/dsh-balance-pulse](https://github.com/wanluxiaowu/dsh-balance-pulse) | 0 | 2026-12-21 | 2026-12-21 | Real-time DeepSeek API balance dock for DeepSeek Harness - auto-opens on launch, refreshes every 15s, and never covers chat content. |
| 306 | [wenyuan12345/dsh-arcgis-services-viewer](https://github.com/wenyuan12345/dsh-arcgis-services-viewer) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness (DSH) plugin for browsing ArcGIS services, building multi-view maps, styling layers, and quick map export. |
| 307 | [westanke/dsh-federation](https://github.com/westanke/dsh-federation) | 0 | 2026-12-20 | 2026-12-21 | Self-contained DSH plugin: federation dispatch, messaging and file transfer |
| 308 | [wjl-china/python-basics-skill](https://github.com/wjl-china/python-basics-skill) | 0 | 2026-12-20 | 2026-12-21 | Agent Skill that teaches an AI to be a patient Python 3 instructor for complete beginners; 7 modules, 17 runnable examples. |
| 309 | [wjy520crl/dsh-novel-studio](https://github.com/wjy520crl/dsh-novel-studio) | 0 | 2026-12-21 | 2026-12-21 | AI 小说工坊 — DSH 小说创作团队插件：作品与母本管理、模型路由、更新计划与番茄发布工作流 |
| 310 | [wofole19/dsh-deepbrain](https://github.com/wofole19/dsh-deepbrain) | 0 | 2026-12-21 | 2026-12-21 | DeepBrain for DeepSeek Harness \| 跨会话项目记忆、图片记忆与版本恢复，通过 MCP 与 Codex 共享本地 SQLite 文字记忆 |
| 311 | [worldrouter/dsh-worldrouter](https://github.com/worldrouter/dsh-worldrouter) | 0 | 2026-12-16 | 2026-12-21 | WorldRouter provider for DeepSeek Harness: OpenAI-compatible route, 295 verified model ids, and GET /models discovery. |
| 312 | [WSdwl78/dsh-ark-image](https://github.com/WSdwl78/dsh-ark-image) | 0 | 2026-12-20 | 2026-12-21 | DeepSeek Harness 火山方舟生图插件：Seedream 文生图 / 图生图，支持参考图小窗、重新生成与模型排名。 \| DeepSeek Harness plugin for Volcengine Ark Seedream — text-to-image &amp; image-to-image with drag/drop/paste reference images, regenerate, and an image-model picker. |
| 313 | [wubinstu/dsh-api-usage](https://github.com/wubinstu/dsh-api-usage) | 0 | 2026-12-20 | 2026-12-21 | Extensible DSH API usage dashboard for DeepSeek, StepFun and OpenCode Go |
| 314 | [wujiayue19160200073/dsh-operation-guide-screenshots](https://github.com/wujiayue19160200073/dsh-operation-guide-screenshots) | 0 | 2026-12-21 | 2026-12-21 | Capture-only Windows screenshot skill for DeepSeek Harness: verified foreground capture, numbered highlights, and opaque redactions. |
| 315 | [wushilunhui-creator/dsh-workspace-steward](https://github.com/wushilunhui-creator/dsh-workspace-steward) | 0 | 2026-12-21 | 2026-12-21 | Workspace steward for DeepSeek Harness: pick or create a workspace and mode before a new session, and manage workspaces in one place. |
| 316 | [wutscom/dsh-session-magnifier](https://github.com/wutscom/dsh-session-magnifier) | 0 | 2026-12-20 | 2026-12-21 | Golden magnifier session search for DeepSeek Harness: full-text search across all local sessions, incremental index, jump to matching turn. |
| 317 | [wweng8o/vizor-dsh-suite](https://github.com/wweng8o/vizor-dsh-suite) | 0 | 2026-12-21 | 2026-12-21 | VIZOR Neural HUD for DeepSeek Harness — WHITE dossier theme, WebGL2 Möbius glass core, bilateral telemetry HUD, voice-only native microphone orb with auto-send, DSH TTS narrated opening briefing and native Read Aloud voice cockpit. |
| 318 | [wxsimon2022/dsh-metaontic-media](https://github.com/wxsimon2022/dsh-metaontic-media) | 0 | 2026-05-12 | 2026-12-21 | MetaOntic 媒体创作助手，支持在 DeepSeek Harness（DSH）和腾讯 WorkBuddy 中检查运行状态、查看版本和确认 API 密钥配置。 |
| 319 | [wzn16/dsh-session-health](https://github.com/wzn16/dsh-session-health) | 0 | 2026-12-21 | 2026-12-21 | DSH 会话健康度插件：顶部三态胶囊、体感校准、本地交接包与带上下文开启新会话。A session health and handoff plugin for DeepSeek Harness. |
| 320 | [xiaojiuop/dsh-wallpaper-studio-apple](https://github.com/xiaojiuop/dsh-wallpaper-studio-apple) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness（DSH）的动态壁纸插件：上传图片或视频铺满整个界面，Apple HIG 风格设置卡片、场景预设，以及背景效果与面板透明度调节。 |
| 321 | [xiaoniangaoh/dsh-backup](https://github.com/xiaoniangaoh/dsh-backup) | 0 | 2026-12-20 | 2026-12-21 | DSH 插件：备份与恢复 DSH 记忆、插件配置、已安装插件与设置。默认本地目录；GitHub 上传、WebDAV、S3、OneDrive、OpenList 均为可选目标。 |
| 322 | [xiaoyangren6514/dsh-authenticator](https://github.com/xiaoyangren6514/dsh-authenticator) | 0 | 2026-12-17 | 2026-12-21 | DSH 本地 TOTP 验证器，支持 2FA / MFA 动态验证码。可扫码、粘贴二维码截图或输入设置密钥，提供账户分组、自定义排序、自动锁定与 AES-256 加密备份。适用于 GitHub、AWS 等服务的标准 TOTP，无需云服务。 |
| 323 | [xingyingg/dsh-plugin-pm-question-share](https://github.com/xingyingg/dsh-plugin-pm-question-share) | 0 | 2026-12-21 | 2026-12-21 | Share pending DeepSeek Harness questions as an offline choice sheet, review returned answers, and submit them to the waiting agent. |
| 324 | [xiu35909-arch/errata](https://github.com/xiu35909-arch/errata) | 0 | 2026-12-02 | 2026-12-21 | 知错 · Errata：让 Agent 的错误可见、可改、可复查。DSH 会话地图、人工质检、推理中文解读与防错记忆。 |
| 325 | [xone-art/dsh-screenshot-button](https://github.com/xone-art/dsh-screenshot-button) | 0 | 2026-12-21 | 2026-12-21 | Snip button for DeepSeek Harness: free-form region capture to the clipboard, with an optional hide-window mode. Install: npm i dsh-screenshot-button |
| 326 | [xuanxiaoyu394955924/dsh-cache-guard-xq](https://github.com/xuanxiaoyu394955924/dsh-cache-guard-xq) | 0 | 2026-12-21 | 2026-12-21 | Prompt-cache anomaly detection and broad-cause classification for DeepSeek Harness, with GUI config. |
| 327 | [xuanyuanchumo/dsh-plugin-anicgate](https://github.com/xuanyuanchumo/dsh-plugin-anicgate) | 0 | 2026-12-20 | 2026-12-21 | DSH tool gateway plugin: workspace-scoped minimal tool sets, progressive disclosure, dynamic filtering and cache-first visibility control. |
| 328 | [xxyxuxiya/DSH-local-ocr-plus](https://github.com/xxyxuxiya/DSH-local-ocr-plus) | 0 | 2026-12-21 | 2026-12-21 | Offline image text recognition plugin for DeepSeek Harness using the built-in Windows OCR engine (Windows.Media.Ocr). |
| 329 | [yadongfan/dsh-sip-notify](https://github.com/yadongfan/dsh-sip-notify) | 0 | 2026-12-19 | 2026-12-21 | dsh-sip-notify |
| 330 | [yangyangtai369/dsh-persona-lens](https://github.com/yangyangtai369/dsh-persona-lens) | 0 | 2026-12-21 | 2026-12-21 | Local-first persona memory and requirement compiler for DeepSeek Harness. |
| 331 | [YHLX1207/handian](https://github.com/YHLX1207/handian) | 0 | 2026-12-16 | 2026-12-21 | 汉典：Project Zomboid 模组汉化知识库与半自动流水线（DSH 宿主插件，/hd 路径工作模式） |
| 332 | [yifanwww/dsh-plugins](https://github.com/yifanwww/dsh-plugins) | 0 | 2026-11-16 | 2026-12-21 | Community plugins for DeepSeek Harness (dsh) |
| 333 | [YinLiuLiu66/dsh-archived-sessions](https://github.com/YinLiuLiu66/dsh-archived-sessions) | 0 | 2026-12-21 | 2026-12-21 | DSH plugin: view and permanently delete archived sessions from the sidebar. |
| 334 | [yixikkjkj/dsh-meideng-astr-explorer](https://github.com/yixikkjkj/dsh-meideng-astr-explorer) | 0 | 2026-12-21 | 2026-12-21 | Read-only Meideng Astr Explorer for the DeepSeek Harness right sidebar: script tree, JavaScript highlighting, Markdown comments, DSH credential sign-in, and no edit locks. |
| 335 | [ypxv/dsh-completion-chime](https://github.com/ypxv/dsh-completion-chime) | 0 | 2026-12-21 | 2026-12-21 | A soft two-note completion chime for DeepSeek Harness agents on Windows. |
| 336 | [yqrm6427/ds-balance-display](https://github.com/yqrm6427/ds-balance-display) | 0 | 2026-12-21 | 2026-12-21 | DSH Web 插件：显示 DeepSeek 官方余额、今日用量，以及火山方舟 Agent Plan 的 5 小时、7 天和月额度。适配 DSH 0.3.0-rc.4。 |
| 337 | [yuanlp2004-creator/dsh-web-search-model](https://github.com/yuanlp2004-creator/dsh-web-search-model) | 0 | 2026-12-21 | 2026-12-21 | Web search provider for DeepSeek Harness, backed by a model added under Models. |
| 338 | [yywlp/dsh-plugin-better-experience](https://github.com/yywlp/dsh-plugin-better-experience) | 0 | 2026-12-15 | 2026-12-21 | Better Experience (更好的体验) for DeepSeek Harness: chime, sidebar attention tray and Windows taskbar badge for finished / failed / waiting conversations; Ctrl+Click opens local file and folder links in Explorer; /btw side questions and temporary chat. |
| 339 | [yzhhhzy-ops/dsh-go](https://github.com/yzhhhzy-ops/dsh-go) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness 围棋插件：KataGo 对弈与复盘，网页棋盘 + 工具调用 |
| 340 | [yzhhhzy-ops/dsh-sdxl-paint](https://github.com/yzhhhzy-ops/dsh-sdxl-paint) | 0 | 2026-12-21 | 2026-12-21 | DeepSeek Harness plugin: draw images with a local SDXL checkpoint through diffusers directly (persistent worker + sdxl_draw tool). |
| 341 | [zcr1169/collab-notes](https://github.com/zcr1169/collab-notes) | 0 | 2026-12-21 | 2026-12-21 | DSH 协作手记插件：工作区协作与 agent.md 规则、交接摘要、记录卡口、子项目分节 |
| 342 | [zcr1169/prompt-optimizer-dsh](https://github.com/zcr1169/prompt-optimizer-dsh) | 0 | 2026-12-21 | 2026-12-21 | DSH 提示词优化器插件：发送前用独立模型调用优化提示词，输入框按会话开关，失败自动回退原文 |
| 343 | [zcr1169/whale-memory-dsh](https://github.com/zcr1169/whale-memory-dsh) | 0 | 2026-12-21 | 2026-12-21 | DSH 小鲸鱼记忆池插件：把 QQ 小鲸鱼的人设与本地木偶记忆接入 DeepSeek Harness，支持只读检索与安全自我优化 |
| 344 | [zcr1169/whoami-framework-dsh](https://github.com/zcr1169/whoami-framework-dsh) | 0 | 2026-12-21 | 2026-12-21 | whoami-plus-uniapp 应用框架的 DSH 插件：内置规范、78 个技能与脱敏脚手架，一键初始化全栈项目 |
| 345 | [zhanghuafenggit/dsh-deepseek-usage](https://github.com/zhanghuafenggit/dsh-deepseek-usage) | 0 | 2026-12-18 | 2026-12-21 | DeepSeek Harness 侧栏用量看板，显示 DeepSeek 余额、今日全模型 Token 用量和估算费用。 |
| 346 | [zhanghuafenggit/dsh-subagent-model-manager](https://github.com/zhanghuafenggit/dsh-subagent-model-manager) | 0 | 2026-12-18 | 2026-12-21 | DeepSeek Harness 子智能体模型管理插件，支持跟随主模型、固定模型、任务规则与不可用时的回退策略。 |
| 347 | [zhusheng0312-cpu/dsh-plugin-freeframe](https://github.com/zhusheng0312-cpu/dsh-plugin-freeframe) | 0 | 2026-12-21 | 2026-12-21 | A DeepSeek Harness plugin: right-sidebar document panel with free-frame selection — frame a region, write a comment, and stage the screenshot plus comment in the composer for you to send yourself. Also adds free-frame mode to the built-in PDF / Office preview. |
| 348 | [Ziminli/dsh-genshin-themes](https://github.com/Ziminli/dsh-genshin-themes) | 0 | 2026-12-21 | 2026-12-21 | Eight regional themes, 24 wallpapers and three animated companions for DeepSeek Harness |
| 349 | [ZoneJoy/local-lyric-editor](https://github.com/ZoneJoy/local-lyric-editor) | 0 | 2026-12-21 | 2026-12-21 | AI-assisted lyric editor panel for dsh-go |
| 350 | [zuishengmengsi2026/dsh-task-watchdog](https://github.com/zuishengmengsi2026/dsh-task-watchdog) | 0 | 2026-12-19 | 2026-12-21 | Hard timeout for stuck AI turns: block runaway tool calls and force the model to wrap up. A DeepSeek Harness plugin. |
| 351 | [zyn3036501997-del/dsh-gtiit-moodle](https://github.com/zyn3036501997-del/dsh-gtiit-moodle) | 0 | 2026-12-21 | 2026-12-21 | GTIIT Moodle plugin for DeepSeek Harness: student-portal insights, deadline radar, curated materials, mistake review and Outlook briefings. |
| 352 | [ZzimaR/cete](https://github.com/ZzimaR/cete) | 0 | 2026-12-07 | 2026-12-21 | A native multi-agent workbench and team rooms for DeepSeek Harness. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 1501343347/dsh-wechat-analysis
- 42c8jt2pvf-byte/dsh-lazy-plugins
- 4353633qwe/dsh-weibo-dive
- ai-workspace-lab/dsh-connectors
- ai-workspace-lab/dsh-workbench-analytics
- boundless2619/dsh-paste-path
- codeora-Kayson/dsh-peak-meter
- dream-num/univer-workspace
- FelixJiashengFu/dsh-muse-code
- hh5631/dsh-code-studio
- hh5631/dsh-connector-hub
- hh5631/dsh-layout-swap
- hh5631/dsh-liquid-glass
- hh5631/dsh-plugin-updater
- jingyi0605/Codingns4DSH
- Lidozs55/dsh-schedule-plugins
- lingda-ai/dsh-desktop
- lukebest/dsh-wordlink
- LUMIAO9527/DSH-Connect
- LUMIAO9527/DSH-Focus
- LUMIAO9527/DSH-suggestions
- miorin-chan/dsh-atlas-atlas
- miorin-chan/dsh-atlas-continuity
- miorin-chan/dsh-atlas-list
- miorin-chan/dsh-atlas-mobile
- miorin-chan/dsh-atlas-plugin
- miorin-chan/dsh-atlas-runtime
- miorin-chan/dsh-atlas-session
- miorin-chan/dsh-atlas-visual
- miorin-chan/dsh-atlas-voice
- miorin-chan/dsh-atlas-workspace
- Mlte0907/dsh-brake
- nmgmeng/dsh-chatdemo
- renjiegod/godbot
- shichenan23600055-pixel/dsh-keyword-search
- Skylin1129/dsh-local-access
- spike-faye-lei/spike-faye-lei-dsh-skills
- TableRogue/dsh-plugins
- v6r5/tdsh-workbench
- westwall586/dsh-westwall-plugins
- wufeng0105/dsh-draft-studio
- wufeng0105/dsh-plugin-kit
- wufeng0105/dsh-teammate-model-picker
- wufeng0105/dsh-tool-keeper
- xiaojiuop/dsh-wallpaper-studio
- XukuFuku/dsh-cot-translator
- yywlp/dsh-plugin-better-conversation-experience
- ZortexHQ/dsh-zortex
- ZzimaR/dsh-cete
