# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-16**
- 快照日期 / Snapshot date: **2026-12-16 (UTC)**
- 待审核 / Pending: **287**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **47**
- Star 异常增长 / Star-growth alerts: **3** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-15** / vs previous snapshot **2026-12-15**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **3**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20284 | +327 | 698 | 124d | 日增百星 | 日增 +327★；已不进榜单 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 98819 | +250 | 2861 | 82d | 日增百星 | 日增 +250★；已不进榜单 |
| ⚠️ [byteuser1977/ColaMD-themes](https://github.com/byteuser1977/ColaMD-themes) | 已核准 / approved | 105 | +103 | 2 | 207d | 日增百星 | 日增 +103★ |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `4444wjt/dsh-plugin-veriscope` → `wjt-dev/dsh-plugin-veriscope` — owner changed — transfer needs review
- `qing-gu-web/dsh-prompt-expansion` → `Zy219233/dsh-prompt-expansion` — owner changed — transfer needs review
- `rocco623/dsh-codex-memory` → `rocca623/dsh-codex-memory` — owner changed — transfer needs review
- `zjj869849885/dsh-mold` → `baihui3311/dsh-mold` — owner changed — transfer needs review
- `violet-amethyst/meeting-crew` → `amethyst-cosmos/meeting-crew` — owner changed — transfer needs review
- `yaoqinran/lead-model-orchestrator` → `keiran-yao/lead-model-orchestrator` — owner changed — transfer needs review
- `1653880804-gif/dsh-prompt-enhancer` → `Guo-CongCong/dsh-prompt-enhancer` — owner changed — transfer needs review
- `xiaobu573040026/dsh-memory-nexus` → `xiaobu573040026/dsh-toolbox` — target slug already exists with different data — needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [AIpRoBuilder/Utter](https://github.com/AIpRoBuilder/Utter) | 458 | 2026-08-05 | 2026-12-16 | The execution layer for AI agent capabilities. Turn complex procedures into interactive, executable workflows that agents can build, invoke, reuse, and evolve. Build once. Invoke anywhere. Evolve through use. |
| 2 | [wdcjx/Embedded-programming](https://github.com/wdcjx/Embedded-programming) | 90 | 2026-10-18 | 2026-12-16 | 面向 AI Agent 的 STM32 开发技能：SPL/HAL × 裸机/FreeRTOS 四轨代码生成，带引脚分配表、接线表、工程结构检测器与静态纪律检查器。53 篇文档 / 114 条实测坑，覆盖 CANopen 移植、STM32WB 双核 BLE、OTA 安全差分、低功耗 STOP 电池节点；validator 五档密度域（F1/F4/L0）；CI：31 项静态回归 + 15 条规则级单测 + arm-gcc 真实编译；13 条行为契约经无上下文冷测试。 |
| 3 | [hffjjfjfqcxkxjxj-glitch/laowu-pojia](https://github.com/hffjjfjfqcxkxjxj-glitch/laowu-pojia) | 66 | 2026-12-06 | 2026-12-16 | 老王破甲：整合市面主流 DSH 破甲方案做的整合增强版（gen/armor/purge/jailbreak 四层） |
| 4 | [Yunado/dsh-local-qol](https://github.com/Yunado/dsh-local-qol) | 32 | 2026-09-01 | 2026-12-16 | DeepSeek Harness QoL plugin for the local Qwen3.8 line (27B/Flash-Next): per-request thinking budgets, a compaction backend that stops burning the output cap on thinking, and a settings tab. 本地 Qwen3.8 线的 DSH QoL 插件：逐请求 thinking 预算、不再把输出帽烧在 thinking 上的压缩后端、设置 tab。 |
| 5 | [Lunat0c/Dsh-Purge-Optimized](https://github.com/Lunat0c/Dsh-Purge-Optimized) | 19 | 2026-12-15 | 2026-12-16 | Dsh-purge 优化版（衍生分支）：在上游 1.1.90 基础上恢复技能库 23 个技能、POC/EXP 知识库与本地靶场白名单，并补齐 nuclei 模板类目筛选与翻页。Derivative of dsh-purge — restores the skill library, knowledge base an… |
| 6 | [Dawncoral/wallaby-memory](https://github.com/Dawncoral/wallaby-memory) | 15 | 2026-09-13 | 2026-12-16 | AI remembers, you find. One command, uvx or npx wallaby-memory init, sets up file-based long-term memory for AI coding agents: the memory files, a Memory MCP server and the project config of each client it finds, plus a zero-dependency governance CLI for change conduction, premise checks and contradiction history. |
| 7 | [nexu-io/opentv](https://github.com/nexu-io/opentv) | 6 | 2026-12-14 | 2026-12-16 | 🎬 Open-source, local-first LibTV &amp; Higgsfield alternative — AI video, short drama &amp; motion comic studio. 🤖 22 BYOA agents (Codex, Claude Code, DeepSeek DSH) + 🧊 Rust Sculta 3D &amp; HappyWan V2V. 💸 $0 Local MiniMax H3 &amp; 1/10-cost cloud models. 💻 Desktop app, DSH plugin, FFmpeg &amp; headless MCP. |
| 8 | [wdcjx/easyesp](https://github.com/wdcjx/easyesp) | 6 | 2026-11-06 | 2026-12-16 | 面向 AI Agent 的 ESP32 开发技能：ESP-IDF 5.3 / Arduino 双轨 + MicroPython 商用范式，为 ESP32/S3/C3 生成完整可编译固件。50 份领域文档 · 423 条实战坑清单 · 症状速查 · 静态检查器。Claude Code / DSH 等 agent 可直接安装 |
| 9 | [Yaemikoreal/dsh-bili-tidewatch](https://github.com/Yaemikoreal/dsh-bili-tidewatch) | 4 | 2026-10-21 | 2026-12-16 | DSH plugin「dsh-tidewatch」— let AI agents actually use Bilibili: search, subtitles, comments, likes, dynamics. Local-first, credentials stay on your machine. |
| 10 | [luckyzhou666/dsh-voiceover](https://github.com/luckyzhou666/dsh-voiceover) | 3 | 2026-12-15 | 2026-12-16 | Codex-style process narration for DeepSeek Harness: enforced visible progress updates, compact execution-chain presentation, and a clean final report. |
| 11 | [magic-cucumber/dsh-plugin-codex-computer-use](https://github.com/magic-cucumber/dsh-plugin-codex-computer-use) | 3 | 2026-12-15 | 2026-12-16 | 让 DeepSeek 使用 Codex 的 Computer Use 能力。 |
| 12 | [ReuHomi/dsh-uxml-preview](https://github.com/ReuHomi/dsh-uxml-preview) | 3 | 2026-12-02 | 2026-12-16 | A Step 0 prototype for Unity UXML preview in DeepSeek Harness |
| 13 | [yjh051108/dsh-advisor](https://github.com/yjh051108/dsh-advisor) | 3 | 2026-12-15 | 2026-12-16 | ADVISOR for DeepSeek Harness — one mind writes, a second one catches. Workflow design borrows from MiniMax Code's Expert Mode (Advisor). On-demand, periodic and pre-delivery reviews with default/follow-main advisor selection. |
| 14 | [BOlantha/dsh-composer-beam](https://github.com/BOlantha/dsh-composer-beam) | 2 | 2026-12-16 | 2026-12-16 | 为 DSH 消息输入框添加流动的边框流光与模型品牌小图标。 |
| 15 | [Kraionix/dsh-workspace-view-tools](https://github.com/Kraionix/dsh-workspace-view-tools) | 2 | 2026-12-15 | 2026-12-16 | Read-only Workspace sidebar enhancements for DeepSeek Harness |
| 16 | [oddeye4649/dsh-lab-assistant](https://github.com/oddeye4649/dsh-lab-assistant) | 2 | 2026-10-30 | 2026-12-16 | 面向高校实验课程的 DSH 桌宠式实验流程插件：实验档案、经验库、报告引擎、桌面教学指引 |
| 17 | [Verisw/dsh-skydive](https://github.com/Verisw/dsh-skydive) | 2 | 2026-12-16 | 2026-12-16 | Skydive-style real-time desktop pilot for DeepSeek Harness — 鲸鱼娘帮你干活 |
| 18 | [weiyudubai/dsh-podcast-notes](https://github.com/weiyudubai/dsh-podcast-notes) | 2 | 2026-11-13 | 2026-12-16 | DeepSeek Harness 左侧栏插件：播客 RSS 追更、一键逐字稿、可编辑可高亮的专家访谈笔记 |
| 19 | [18477514055/dsh-isolated-workspaces](https://github.com/18477514055/dsh-isolated-workspaces) | 1 | 2026-12-14 | 2026-12-16 | DeepSeek Harness 多工作空间白名单隔离插件：单窗口多标签页、真插件卸载隔离、共享 MCP 池、双层只读凭据、Windows 零补丁多根沙箱、两层上下文、三层自扩展与双向独立 App 设置同步 |
| 20 | [54dsb1/dsh-context-compaction](https://github.com/54dsb1/dsh-context-compaction) | 1 | 2026-12-15 | 2026-12-16 | Zero-model, deterministic, retrievable context compaction backend for DeepSeek Harness (DSH 0.2.2 / 0.3.0) |
| 21 | [98xxliu/dsh-content-Bohrium](https://github.com/98xxliu/dsh-content-Bohrium) | 1 | 2026-12-15 | 2026-12-16 | \[Unofficial\] 玻尔Bohrium (Bohrium) model-gateway provider for DeepSeek Harness — multi-account pool, photon balance popover, per-turn photon cost, model multipliers, per-model settings, and Chinese error messages. Not affiliated with Bohrium, SciX or DeepSeek. |
| 22 | [AiranFS/dsh-design-reference](https://github.com/AiranFS/dsh-design-reference) | 1 | 2026-12-15 | 2026-12-16 | Offline design reference gallery for DeepSeek Harness. Search by brand, color or style, copy design tokens as JSON, and read DESIGN.md sections on demand. Multilingual UI and optional project preferences. |
| 23 | [Archmonger/dsh-antigravity-native](https://github.com/Archmonger/dsh-antigravity-native) | 1 | 2026-12-15 | 2026-12-16 | Antigravity Native provider for DeepSeek Harness, wrapping the Google Antigravity CLI (agy) headless ACP and stream-json protocols with a generic OpenAI wire bridge for host middleware. |
| 24 | [ClO3-Lab/awesome-btw](https://github.com/ClO3-Lab/awesome-btw) | 1 | 2026-10-21 | 2026-12-16 | DSH side-question plugin: /btw answers from the main session context and can carry the answer into the next turn. |
| 25 | [Cloud07Man/dsh-balance-badge](https://github.com/Cloud07Man/dsh-balance-badge) | 1 | 2026-12-16 | 2026-12-16 | Shows the live DeepSeek account balance directly in the left sidebar, warns when it drops below a configurable threshold, and keeps it fresh. |
| 26 | [DawnFz/dsh-antigravity-theme](https://github.com/DawnFz/dsh-antigravity-theme) | 1 | 2026-12-15 | 2026-12-16 | Google Antigravity inspired light/dark UI theme plugin for DeepSeek Harness (DSH) |
| 27 | [DrizzleGig/agent-beat](https://github.com/DrizzleGig/agent-beat) | 1 | 2026-12-15 | 2026-12-16 | Local decision history, human review and risk-based checks for AI agents. |
| 28 | [eomecon/rhizome](https://github.com/eomecon/rhizome) | 1 | 2026-12-16 | 2026-12-16 | DeepSeek Harness (DSH) plugin monorepo. Includes dsh-session-workspace-migration: move a session's complete history to another workspace from the sidebar and archive the original session. |
| 29 | [fanmao87/dsh-followup](https://github.com/fanmao87/dsh-followup) | 1 | 2026-12-15 | 2026-12-16 | DSH web plugin: left-select follow-up questions with session context in a sidebar panel or floating windows |
| 30 | [fjyfyj/dsh-providers-jy](https://github.com/fjyfyj/dsh-providers-jy) | 1 | 2026-11-19 | 2026-12-16 | 聚合一些可以每天薅积分，免费使用额度的渠道，有路由模式可以把不同渠道的同种模型或者不同模型串在一起，而且在界面上会有友好的显示积分额度的机制，路由模式选择模型时，会按照积分的是否积累或者当天重置来优先选择模型，不会浪费积分 |
| 31 | [Guo-CongCong/dsh-prompt-enhancer](https://github.com/Guo-CongCong/dsh-prompt-enhancer) | 1 | 2026-12-15 | 2026-12-16 | DeepSeek Harness 提示词增强插件：把一句话扩成可执行任务书，支持本地规则与 BYOK 云端增强 |
| 32 | [Hankxu-316/dsh-aliyun-voucher](https://github.com/Hankxu-316/dsh-aliyun-voucher) | 1 | 2026-12-15 | 2026-12-16 | 在 DSH 输入框下方显示阿里云代金券余额，含官方每日账单 7 天用量图、到期提醒和应用内 AccessKey 设置。 |
| 33 | [huangyu8675-oss/dsh-chrome-bridge](https://github.com/huangyu8675-oss/dsh-chrome-bridge) | 1 | 2026-12-15 | 2026-12-16 | DSH browser provider driving a real Google Chrome over CDP; agent and human share one window. |
| 34 | [iTraceur/dsh-wechat-mp-search](https://github.com/iTraceur/dsh-wechat-mp-search) | 1 | 2026-08-29 | 2026-12-16 | 零配置抓取搜狗微信搜索（weixin.sogou.com）的 Deepseek-Harness (dsh) 插件，用于检索微信公众号文章列表并抓取正文，同时提供同构的 MCP Server 入口。 |
| 35 | [KillIsLeakedLove/smoother-dsh](https://github.com/KillIsLeakedLove/smoother-dsh) | 1 | 2026-12-16 | 2026-12-16 | 把 DeepSeek Harness 的输入框调成顺手的样子：模型菜单、图片标注与输入框高度。 |
| 36 | [liu-657667/dsh-github-pr-report](https://github.com/liu-657667/dsh-github-pr-report) | 1 | 2026-12-09 | 2026-12-16 | A read-only GitHub pull request dashboard for DeepSeek Harness. / DSH 公开 PR 状态看板 |
| 37 | [lllle1yh/dsh-aquarium](https://github.com/lllle1yh/dsh-aquarium) | 1 | 2026-12-16 | 2026-12-16 | Transparent ASCII aquarium background plugin for DeepSeek Harness (click-through sharks + fish, theme-aware ink) |
| 38 | [misakadengdeng/DSH-Parallax](https://github.com/misakadengdeng/DSH-Parallax) | 1 | 2026-12-15 | 2026-12-16 | ✨ 许愿式编程（Wish-driven Coding）｜让 AI 主动探索你的真实需求。基于信息熵与风险优先级的 DeepSeek Harness 插件，从一句天马行空的愿望开始，逐步明确可执行的开发目标。你只需要说人话，剩下的交给 AI。 |
| 39 | [nk6tnyvw2z-pixel/dsh-raccoon-connect](https://github.com/nk6tnyvw2z-pixel/dsh-raccoon-connect) | 1 | 2026-12-16 | 2026-12-16 | 让 DeepSeek Harness 使用商汤小浣熊（xiaohuanxiong.com）Token 积分作为模型供应商的插件 |
| 40 | [ParsonByte/dsh-damping](https://github.com/ParsonByte/dsh-damping) | 1 | 2026-12-15 | 2026-12-16 | A blue-violet stardust reasoning slider and model selector plugin for DeepSeek Harness. |
| 41 | [Prorejm/dsh-escrcpy](https://github.com/Prorejm/dsh-escrcpy) | 1 | 2026-12-14 | 2026-12-16 | DeepSeek Harness (DSH) plugin: control Android devices through Escrcpy's bundled madb MCP server and manage Escrcpy Copilot model providers. |
| 42 | [qikairo7/dsh-reach](https://github.com/qikairo7/dsh-reach) | 1 | 2026-12-13 | 2026-12-16 | DeepSeek Harness 的搜索与抓取插件：保留 web_search 与 web_fetch，背后接多家来源，免密钥即可开始 |
| 43 | [Sycun/dsh-prompt-assist](https://github.com/Sycun/dsh-prompt-assist) | 1 | 2026-12-16 | 2026-12-16 | DeepSeek Harness 输入框助手，支持当前会话感知、Tab 预测与续写、提示词改写预览。 |
| 44 | [Uiochj/dsh-video-essayoffline](https://github.com/Uiochj/dsh-video-essayoffline) | 1 | 2026-12-10 | 2026-12-16 | A DeepSeek harness plugin can be deployed locally offline to generate text-based summaries of local video files. |
| 45 | [vesense/dsh-web-image-viewer](https://github.com/vesense/dsh-web-image-viewer) | 1 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin: automatically see images from web pages and show relevant pictures in answers. |
| 46 | [wcf0712/dsh-update-confirm](https://github.com/wcf0712/dsh-update-confirm) | 1 | 2026-12-15 | 2026-12-16 | 面向 DSH Desktop 的轻量更新提示插件：显示目标版本，下载前二次确认；支持中文“新版本”和英文“Update”界面。非官方插件。 |
| 47 | [xiong356/dsh-glass](https://github.com/xiong356/dsh-glass) | 1 | 2026-12-15 | 2026-12-16 | Glassmorphism theme plugin for DeepSeek Harness (DSH): two highlight modes, per-mode panel &amp; input opacity/blur, three procedural backdrops, custom images. |
| 48 | [xiu2331/dsh-plan-board](https://github.com/xiu2331/dsh-plan-board) | 1 | 2026-12-15 | 2026-12-16 | 枝线 · BRANCHLINE：时间是笔直的轴，计划是可以分叉的树。DeepSeek Harness 的时间树计划看板插件——今日计划、多主线、无限分叉与拖拽排程。 |
| 49 | [Yan-W-u/dsh-purge-0.2.1](https://github.com/Yan-W-u/dsh-purge-0.2.1) | 1 | 2026-11-27 | 2026-12-16 | dsh-purge 适配 dsh 0.2.1 / 0.2.2：修掉 {{cwd}} 导致的整轮失败、新增补丁 #90、修密封包死锁并附一键安装器；内置 56 个红队 MCP 工具 + 23 个技能 + 红队模式预设。One-click ZIP install, no git or Node needed. |
| 50 | [YXpy86/us-travel-team-dsh-agent](https://github.com/YXpy86/us-travel-team-dsh-agent) | 1 | 2026-12-15 | 2026-12-16 | 美国旅行团专家团 — DeepSeek Harness 多 Agent 旅行规划预设（1 位总指挥 + 8 位专项 Agent，随包技能与 CLI） |
| 51 | [Zy219233/dsh-prompt-expansion](https://github.com/Zy219233/dsh-prompt-expansion) | 1 | 2026-11-16 | 2026-12-16 | A DSH prompt optimizer for software development and visual design |
| 52 | [1207627875/dsh-deepseek-usage](https://github.com/1207627875/dsh-deepseek-usage) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Open Platform-style usage and balance panel for DeepSeek Harness (DSH). |
| 53 | [1360690/dsh-philosophical-annals](https://github.com/1360690/dsh-philosophical-annals) | 0 | 2026-12-16 | 2026-12-16 | Interactive philosophy dictionary and philosopher-dialogue plugin for DeepSeek Harness (哲学年鉴). |
| 54 | [1360690/dsh-philosophical-annals-preset](https://github.com/1360690/dsh-philosophical-annals-preset) | 0 | 2026-12-16 | 2026-12-16 | Optional 哲学年鉴 agent preset bundle for DeepSeek Harness. |
| 55 | [74sharlock/dsh-soul-shaper](https://github.com/74sharlock/dsh-soul-shaper) | 0 | 2026-12-16 | 2026-12-16 | 给每个对话一个长期角色：DSH 角色卡插件。每个会话独立选角，聊多少轮都不漂移，改卡和切换下一轮即生效。 |
| 56 | [777676773/dsh-memo](https://github.com/777676773/dsh-memo) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness 插件：银河麒麟 / UKUI 桌面小窗口备忘录（Win+M 呼出、多条备忘、到期/提醒时间、置顶、完成划线、托盘常驻） |
| 57 | [7nian173/dsh-safe-restart](https://github.com/7nian173/dsh-safe-restart) | 0 | 2026-12-15 | 2026-12-16 | DSH 安全重启插件：授权门禁 → 全量体检 → 倒计时 → 重启 → 会话续跑 → 留痕（Windows 桌面版 DSH 0.3.0-rc.2） |
| 58 | [ABI-ZTROS/Make-Big-Fish-Great-Again](https://github.com/ABI-ZTROS/Make-Big-Fish-Great-Again) | 0 | 2026-12-15 | 2026-12-16 | Make Big Fish Great Again - 7 token gears + real-time CoT brakes for DeepSeek Harness. Zero dependencies. |
| 59 | [abrua/dsh-plugin-upgrade-assistant](https://github.com/abrua/dsh-plugin-upgrade-assistant) | 0 | 2026-12-16 | 2026-12-16 | DSH plugin upgrade repair: detect incompatible plugins after a DSH upgrade, update them via Plugin Manager, and re-enable previously used plugins. |
| 60 | [ajajdgsjajwf-wq/dsh-android-root-shell](https://github.com/ajajdgsjajwf-wq/dsh-android-root-shell) | 0 | 2026-12-15 | 2026-12-16 | DSH Cordis plugin: a persistent, reviewed Android root channel for AI, with A-channel auto-deploy, strict/loose/none review, brick and payment guards. |
| 61 | [akaicyou260/dsh-read-aloud](https://github.com/akaicyou260/dsh-read-aloud) | 0 | 2026-12-16 | 2026-12-16 | Read DeepSeekRuntime assistant replies aloud with Microsoft Edge TTS: per-reply play buttons, seekable progress bar, resume, long-text chunking. Free, no API key. |
| 62 | [Alang1995/dsh-desktop-notify](https://github.com/Alang1995/dsh-desktop-notify) | 0 | 2026-12-15 | 2026-12-16 | iOS style desktop notifications for DeepSeek Harness |
| 63 | [alei37/dsh-weaveflow](https://github.com/alei37/dsh-weaveflow) | 0 | 2026-12-15 | 2026-12-16 | 织流 WeaveFlow — 多会话协作工作流画布：把工作区里的 Markdown 流程实时映射成可拖拽、可审批、可让 AI 精准改局部的 DSH 右侧边栏画布。 |
| 64 | [alen-hh/dsh-markdown-notes](https://github.com/alen-hh/dsh-markdown-notes) | 0 | 2026-12-15 | 2026-12-16 | Markdown notebook in the DeepSeek Harness right sidebar: edit/preview, quote into chat, export TXT/MD, and a notes tool. |
| 65 | [Aliarrrrr/dsh-pi-catalog-refresh](https://github.com/Aliarrrrr/dsh-pi-catalog-refresh) | 0 | 2026-12-15 | 2026-12-16 | Refresh built-in DSH pi-ai model names and capacities from the provider's live model listing. |
| 66 | [alphaaaaa001/dsh-sola-inbox](https://github.com/alphaaaaa001/dsh-sola-inbox) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin: local HTTP inbox that turns external events / Alertmanager webhooks into prompts for a fixed DSH session (bound by sessionId). |
| 67 | [amethyst-cosmos/meeting-crew](https://github.com/amethyst-cosmos/meeting-crew) | 0 | 2026-11-04 | 2026-12-16 | Meeting Crew is an AI meeting assistant for DeepSeek Harness with live transcription, reply suggestions, and summaries. |
| 68 | [aniu66y-source/dsh-tool-call-guard](https://github.com/aniu66y-source/dsh-tool-call-guard) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness 工具调用防护插件，在工具调用编号或工具名为空时自动拦截并重试，减少 AI 任务中断。 |
| 69 | [ashtina980-arch/dsh-ai-girl-office](https://github.com/ashtina980-arch/dsh-ai-girl-office) | 0 | 2026-12-15 | 2026-12-16 | AI娘事务所 · AI Girl Office — 四套像素桌面主题、十二个可选场景与模型联动双立绘 (DeepSeek Harness theme plugin) |
| 70 | [atlas-pad/dsh-plugin](https://github.com/atlas-pad/dsh-plugin) | 0 | 2026-12-16 | 2026-12-16 | AtlasPad plugin for DeepSeek Harness (dsh): live local MCP App whiteboard in the right sidebar. |
| 71 | [AZEX000/dsh-endfield-theme](https://github.com/AZEX000/dsh-endfield-theme) | 0 | 2026-12-15 | 2026-12-16 | Endfield-flavoured industrial theme for the DeepSeek Harness Web UI. |
| 72 | [baihui3311/dsh-mold](https://github.com/baihui3311/dsh-mold) | 0 | 2026-11-22 | 2026-12-16 | DSH AI Mold (personal edition) plugin for DeepSeek Harness — zero-dependency, local node:sqlite, offline-ready. 中文：单文件本地模具管理，零外部依赖，断网可用，支持局域网多端扫码访问。 |
| 73 | [blmugknj/dsh-lazy-tools-lite](https://github.com/blmugknj/dsh-lazy-tools-lite) | 0 | 2026-12-15 | 2026-12-16 | Per-agent deferred tool loading for DeepSeek Harness (DSH) |
| 74 | [Boredom-blue/dsh-cnki](https://github.com/Boredom-blue/dsh-cnki) | 0 | 2026-12-16 | 2026-12-16 | 知网（CNKI）文献检索与全文下载 — DeepSeek Harness 插件：cnki-mcp 检索与题录 + cnki_download 全文下载 |
| 75 | [Bswy-shuchi/dsh-attention-notify](https://github.com/Bswy-shuchi/dsh-attention-notify) | 0 | 2026-12-16 | 2026-12-16 | Pops one Windows notification per pending confirmation card — one toast per card, never collapsed into one — and clicking it jumps back to the session that asked. |
| 76 | [chengshi0213-gif/dsh-context-governor](https://github.com/chengshi0213-gif/dsh-context-governor) | 0 | 2026-11-28 | 2026-12-16 | Zero-dep Node.js working-memory &amp; context governance kernel for DeepSeek Harness: Generational Freezing (89.5% prefix stability), Failed-Attempt Ledger, MVCC asOf, ACT-R, MDL diff &amp; 0.07ms BM25 recall. |
| 77 | [cheso-ai-platform/dsh-cheso-translate](https://github.com/cheso-ai-platform/dsh-cheso-translate) | 0 | 2026-12-15 | 2026-12-16 | Translate PDF files, images, Markdown and HTML in DeepSeek Harness with Cheso |
| 78 | [civen-cn/dsh-skydive](https://github.com/civen-cn/dsh-skydive) | 0 | 2026-12-16 | 2026-12-16 | DSH voice phone plugin: interruptible main agent + background worker subagents (Windows) |
| 79 | [cnhemiya/dsh-note](https://github.com/cnhemiya/dsh-note) | 0 | 2026-12-15 | 2026-12-16 | dsh-plugin note. dsh 便笺 |
| 80 | [Cokecodeclass/dsh-fish-tank](https://github.com/Cokecodeclass/dsh-fish-tank) | 0 | 2026-12-16 | 2026-12-16 | 电子鱼缸 · Fish Tank for DeepSeek Harness — an interactive aquarium with 11 aquascapes and a water level that shows remaining context. |
| 81 | [CyrusAurora/dsh-subscriptions-lite](https://github.com/CyrusAurora/dsh-subscriptions-lite) | 0 | 2026-12-16 | 2026-12-16 | Grok, Cursor and OpenCode subscriptions plus free API models as providers, in a plugin for DeepSeek Harness |
| 82 | [D-HSR/dsh-api-balance-plugin](https://github.com/D-HSR/dsh-api-balance-plugin) | 0 | 2026-12-13 | 2026-12-16 | DeepSeek Harness plugin: account balance badge in the session header, with host-side automatic refresh. |
| 83 | [dabangui/dsh-connect-dumate-pro](https://github.com/dabangui/dsh-connect-dumate-pro) | 0 | 2026-12-15 | 2026-12-16 | 百度搭子 DuMate 接入 DeepSeek Harness：自动读取本机桌面端登录态、毛玻璃设置页、tools 转发与账号池。fork 自 danniod/dsh-connect-dumate（MIT），保留原作者署名。 |
| 84 | [dabangui/dsh-session-account-router](https://github.com/dabangui/dsh-session-account-router) | 0 | 2026-12-15 | 2026-12-16 | 为 DeepSeek Harness 的每个会话固定一个 WorkBuddy 账号：会话之间互不干扰，绑定后该会话所有请求串行走同一账号，不随全局账号池排程漂移。依赖 dsh-connect-workbuddy，不修改它的任何代码。 |
| 85 | [daiyun169/dsh-xiaokeai-pet](https://github.com/daiyun169/dsh-xiaokeai-pet) | 0 | 2026-12-16 | 2026-12-16 | 小可爱 · An animated unicorn companion for DeepSeek Harness. |
| 86 | [danniod/dsh-model-cascader](https://github.com/danniod/dsh-model-cascader) | 0 | 2026-12-15 | 2026-12-16 | A cascading model selector for the DSH composer's model menu. |
| 87 | [disassassin/dsh-warmbly-mcp](https://github.com/disassassin/dsh-warmbly-mcp) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness bundle that connects Warmbly over remote MCP with OAuth sign-in and a configurable endpoint URL. |
| 88 | [Ditey0303/dsh-review-gate](https://github.com/Ditey0303/dsh-review-gate) | 0 | 2026-12-15 | 2026-12-16 | 独立复核门：DSH 插件，按改动分级（成本闸门）、证据可核验的复核账本、回读回执。 |
| 89 | [dongasai/dsh_tools_viewer](https://github.com/dongasai/dsh_tools_viewer) | 0 | 2026-12-16 | 2026-12-16 | Read-only viewer for the tools and prompt sections a DSH session's model actually sees |
| 90 | [dongasai/dsh-git-task](https://github.com/dongasai/dsh-git-task) | 0 | 2026-12-16 | 2026-12-16 | Gitea / GitHub / GitLab issues + PR for DeepSeek Harness (planning) |
| 91 | [EAMZ3K/dsh-screenshot](https://github.com/EAMZ3K/dsh-screenshot) | 0 | 2026-12-15 | 2026-12-16 | A WeChat-style screenshot plugin for the DeepSeek Harness Web UI: outline camera button beside the model picker, keep-or-hide capture modes, shapes/pen/text annotations, and PNG drafts dropped straight into the chat composer. |
| 92 | [edwardashcombe-design/dsh-interactive-ui](https://github.com/edwardashcombe-design/dsh-interactive-ui) | 0 | 2026-12-15 | 2026-12-16 | Interactive checklists and progress bars for DeepSeek Harness chat messages |
| 93 | [erlingmijiang/dsh-plugin-manager-enhancer](https://github.com/erlingmijiang/dsh-plugin-manager-enhancer) | 0 | 2026-12-15 | 2026-12-16 | DSH 插件页增强：为内置与实验性插件分组加入折叠开关，为已安装插件加入按名称、关键词和子工具检索的搜索框，并附带原生补丁的备份/替换/复原脚本。 |
| 94 | [F7kyyy/dsh-islandsui-modelselector](https://github.com/F7kyyy/dsh-islandsui-modelselector) | 0 | 2026-12-15 | 2026-12-16 | dsh-islands-ui with dsh-model-quick-selector |
| 95 | [flying-viber/dsh-scenes](https://github.com/flying-viber/dsh-scenes) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness (DSH) 场景预设提示词插件：支持场景管理与拖拽排序、主对话框按会话选择或锁定、占位词动态替换及发送前静默注入预设提示词。 |
| 96 | [GADCA/dsh-speakdive](https://github.com/GADCA/dsh-speakdive) | 0 | 2026-12-15 | 2026-12-16 | dsh-speakdive — Windows always-on voice computer-use assistant: local wake word + DeepSeek Harness CUA + Edge-TTS replies. (community, MIT) |
| 97 | [Gauss-long/dsh-chat-cleaner](https://github.com/Gauss-long/dsh-chat-cleaner) | 0 | 2026-12-15 | 2026-12-16 | A conversation cleaner for deepseekharness(一个DSH的对话删除插件) |
| 98 | [GLSYCOSMIC/dsh-plugin-suite](https://github.com/GLSYCOSMIC/dsh-plugin-suite) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness plugin suite: balance &amp; usage dashboard, sidebar toolkit with native screenshot and one-click restart. ｜ DeepSeek Harness 插件套件：额度与消耗面板 + 侧栏工具条（原生截图、一键重启） |
| 99 | [gnoul4869/dsh-windows-notifier](https://github.com/gnoul4869/dsh-windows-notifier) | 0 | 2026-12-15 | 2026-12-16 | Windows toast notifications and alert sounds for DeepSeek Harness: permission requests, user questions, completed responses, interruptions, and failures. |
| 100 | [greenscallionfish/dsh-behavioural-intelligence](https://github.com/greenscallionfish/dsh-behavioural-intelligence) | 0 | 2026-12-05 | 2026-12-16 | 【赤石科技】这个插件将让你的deep seek harness学会GPT一样的防御性编程 |
| 101 | [Guyatop/GYT-Video-Blooper-Check](https://github.com/Guyatop/GYT-Video-Blooper-Check) | 0 | 2026-12-16 | 2026-12-16 | GYT 光影探 · DeepSeek Harness plugin: sample frames from generated videos, list continuity bloopers (穿帮镜头), and rewrite the prompt. |
| 102 | [hanlin-luo/dsh-card-atelier](https://github.com/hanlin-luo/dsh-card-atelier) | 0 | 2026-12-15 | 2026-12-16 | Card Atelier — AI-assisted, knowledge-grounded card design studio for DeepSeek Harness (DSH) |
| 103 | [He-Baiquan/dsh-optics-bench](https://github.com/He-Baiquan/dsh-optics-bench) | 0 | 2026-12-15 | 2026-12-16 | Optical bench for single-pixel projection layouts: 3D table, 2D x-y axis handles, source-driven DMD reflection and scene transmit/diffuse ray tracing. |
| 104 | [Hmission/siqqis-pet](https://github.com/Hmission/siqqis-pet) | 0 | 2026-12-16 | 2026-12-16 | 硅炁桌宠：住进桌面的开源 AI 伙伴——IDE / 桌面 AI 状态播报 · 形象衣橱 · 形象生成 · 本地 0 帧静息 |
| 105 | [houlemon0130/dsh-fleet-doctor](https://github.com/houlemon0130/dsh-fleet-doctor) | 0 | 2026-12-16 | 2026-12-16 | Native DeepSeek Harness plugin to audit local skills, plugins, and rules with reversible snapshots and optional host-model deep checks |
| 106 | [howtomakeaname/dsh-skydive](https://github.com/howtomakeaname/dsh-skydive) | 0 | 2026-12-16 | 2026-12-16 | DSH plugin for faster computer use in DeepSeek Harness. Stream commands and batch actions in an authorized window. |
| 107 | [hprike1993-star/dsh-nikki-widget](https://github.com/hprike1993-star/dsh-nikki-widget) | 0 | 2026-12-15 | 2026-12-16 | 暖暖挂件：参考 dsh-whale-widget-plus（作者：aploses）开发的 DSH 美化插件，四态角色立绘、暖暖主题气泡与玫瑰配色、原创台词与提示音。 |
| 108 | [hpx502766238/dsh-read-image-plus](https://github.com/hpx502766238/dsh-read-image-plus) | 0 | 2026-11-27 | 2026-12-16 | Replace DSH's built-in read_image: read several images at once (local paths or http(s) URLs), and optionally answer a prompt about them in a separate model call. 替换内置 read_image：一次读多张图，支持在线 URL，可选 prompt 做 VQA。 |
| 109 | [hu-p/hp-dsh-agent](https://github.com/hu-p/hp-dsh-agent) | 0 | 2026-12-14 | 2026-12-16 | 丽迅deepseekagent工具 |
| 110 | [huaiyi255/dsh-session-output-search](https://github.com/huaiyi255/dsh-session-output-search) | 0 | 2026-12-15 | 2026-12-16 | Cross-session search over assistant outputs for DeepSeek Harness (DSH) |
| 111 | [huandc/dsh-dev-env](https://github.com/huandc/dsh-dev-env) | 0 | 2026-12-16 | 2026-12-16 | Development environment dashboard plugin for DeepSeek Harness (DSH): zero-dependency host probe plus a full Settings/sidebar dashboard with localized health findings. |
| 112 | [huangyu8675-oss/dsh-chrome-bridge-extension](https://github.com/huangyu8675-oss/dsh-chrome-bridge-extension) | 0 | 2026-12-15 | 2026-12-16 | Chrome MV3 toolbar extension that toggles DSH browser take-control via a local bridge. |
| 113 | [huangyu8675-oss/dsh-page-qa](https://github.com/huangyu8675-oss/dsh-page-qa) | 0 | 2026-12-16 | 2026-12-16 | DSH web side-panel plugin that sends page text/screenshots read-only for Q&amp;A |
| 114 | [huoshenwa/dsh-rmb-cost-meter](https://github.com/huoshenwa/dsh-rmb-cost-meter) | 0 | 2026-12-15 | 2026-12-16 | 每一轮花多少钱，一眼看清。DeepSeek Harness 原生人民币费用仪表：实时逐轮与会话费用、官方峰谷价区、节假日规则、零运行时依赖。 |
| 115 | [hyizhou/dsh-overhaul](https://github.com/hyizhou/dsh-overhaul) | 0 | 2026-12-16 | 2026-12-16 | 小鲸鱼大修 — DeepSeek Harness 增强工具箱 |
| 116 | [iceship-wheels/dsh-npu-monitor](https://github.com/iceship-wheels/dsh-npu-monitor) | 0 | 2026-12-16 | 2026-12-16 | DSH 插件：Ascend NPU 看板（npu-smi AICore/HBM + SGLang /server_info、/metrics、/flush_cache） |
| 117 | [iiins0mn1a/dsh-cr-tree](https://github.com/iiins0mn1a/dsh-cr-tree) | 0 | 2026-12-15 | 2026-12-16 | Checkpoint/Restore tree for DeepSeek Harness sessions: workspace + context snapshots as a branching tree |
| 118 | [ikunops/dsh-model-quick-controls](https://github.com/ikunops/dsh-model-quick-controls) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness Desktop plugin: replaces the composer model selector with a quick menu — reasoning-effort slider and agent-teamwork switch in the root menu. |
| 119 | [ikunops/dsh-prompt-polish](https://github.com/ikunops/dsh-prompt-polish) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness Desktop plugin: a Polish prompt button in the composer — restructure the draft into a task brief and write it back, with undo. |
| 120 | [Iophinie/dsh-windows-notify](https://github.com/Iophinie/dsh-windows-notify) | 0 | 2026-12-15 | 2026-12-16 | Уведомления Windows для DeepSeek Harness: системный тост со звуком, когда инструмент просит разрешение, агент задаёт вопрос или ответ в чате готов. |
| 121 | [iridyne/replica](https://github.com/iridyne/replica) | 0 | 2026-12-04 | 2026-12-16 | Zero-dependency personal voice library compiler, BYOK LLM voice runner (OpenAI/DeepSeek/Anthropic/Ollama), and deterministic anti-AI-slop outbound gate. |
| 122 | [iterxlab/dsh-plugin-iterx](https://github.com/iterxlab/dsh-plugin-iterx) | 0 | 2026-12-15 | 2026-12-16 | IterxAI for DeepSeek Harness · Hardware tools for component selection, wiring, firmware builds and simulation · 硬件选型、接线、编译与仿真 |
| 123 | [jacksoncai001/research-dialogue](https://github.com/jacksoncai001/research-dialogue) | 0 | 2026-12-16 | 2026-12-16 | 调研助手 · 在 DeepSeek Harness 里用日常语言提问，查阅网络资料和论文，按需生成有出处的调研报告。 |
| 124 | [janzhen/dsh-session-inbox](https://github.com/janzhen/dsh-session-inbox) | 0 | 2026-10-15 | 2026-12-16 | Draggable bottom-right inbox for sessions that still need attention — a DSH client plugin. |
| 125 | [JHPatchouli/dsh-wechat-gateway-compat](https://github.com/JHPatchouli/dsh-wechat-gateway-compat) | 0 | 2026-12-16 | 2026-12-16 | Compatibility snapshot of dsh-wechat-gateway for DeepSeek Harness 0.3.0-rc.2 (archived, not maintained) |
| 126 | [JianxiangChan/dsh-prompt-vault](https://github.com/JianxiangChan/dsh-prompt-vault) | 0 | 2026-12-16 | 2026-12-16 | Prompt Vault: local prompt template library for the DeepSeek Harness composer with categories, search, preview, caret insertion, and AI polish-and-file for prompts copied from the web. |
| 127 | [jiezhou9/dsh-voice-chat](https://github.com/jiezhou9/dsh-voice-chat) | 0 | 2026-12-16 | 2026-12-16 | Call-style hands-free voice mode for the DeepSeek Harness composer: interrupt thinking or replies by voice, transcribe, submit, read replies aloud, and lower reasoning effort while chatting. |
| 128 | [JinSheng-oam/dsh-compaction-follow-selection](https://github.com/JinSheng-oam/dsh-compaction-follow-selection) | 0 | 2026-12-15 | 2026-12-16 | 让 DeepSeek Harness 会话压缩跟随当前菜单选中的模型 |
| 129 | [jipika/dsh-agy-skill-sync](https://github.com/jipika/dsh-agy-skill-sync) | 0 | 2026-12-13 | 2026-12-16 | Sync DSH per-preset filesystem skills into agy skill root and account pool |
| 130 | [jipika/dsh-image-to-chat](https://github.com/jipika/dsh-image-to-chat) | 0 | 2026-12-13 | 2026-12-16 | 图片右键菜单新增「添加到对话框」一键附加入输入框 |
| 131 | [jipika/dsh-psd-preview](https://github.com/jipika/dsh-psd-preview) | 0 | 2026-12-16 | 2026-12-16 | Minimal PSD/PSB preview plugin for DeepSeek Harness right sidebar |
| 132 | [jipika/dsh-speckit-auto](https://github.com/jipika/dsh-speckit-auto) | 0 | 2026-12-13 | 2026-12-16 | Speckit 自动模式与会话规格进度展示插件 |
| 133 | [jipika/dsh-writing-studio](https://github.com/jipika/dsh-writing-studio) | 0 | 2026-12-13 | 2026-12-16 | DSH 写作工作台右侧栏插件（章节、大纲与资料双向同步） |
| 134 | [june84709-netizen/dsh-codex-work-trace](https://github.com/june84709-netizen/dsh-codex-work-trace) | 0 | 2026-12-15 | 2026-12-16 | Prompt guidance that makes DeepSeek Harness agents narrate their work as visible, user-facing progress updates. |
| 135 | [justZcc/dsh-project-deliverables](https://github.com/justZcc/dsh-project-deliverables) | 0 | 2026-12-16 | 2026-12-16 | Project Organizer: organize DeepSeek Harness sessions, deliverable folders, and project groups. |
| 136 | [jy2881/dsh-locust-loadbench](https://github.com/jy2881/dsh-locust-loadbench) | 0 | 2026-12-16 | 2026-12-16 | Locust load-testing workbench in the DSH right sidebar: natural-language API intake, task composition, local/distributed runs and reports. DSH 右侧栏 Locust 压测工作台插件。 |
| 137 | [kabuda2004/dsh-daily-review](https://github.com/kabuda2004/dsh-daily-review) | 0 | 2026-12-16 | 2026-12-16 | Floating button for quick notes and a daily three-question review, saved as local files. |
| 138 | [kabuda2004/dsh-handsfree-call](https://github.com/kabuda2004/dsh-handsfree-call) | 0 | 2026-12-16 | 2026-12-16 | Talk to your own DSH hands-free: speak, it sends, reads the reply aloud, and listens again. |
| 139 | [keiran-yao/lead-model-orchestrator](https://github.com/keiran-yao/lead-model-orchestrator) | 0 | 2026-12-03 | 2026-12-16 | LMO: DeepSeek Harness plugin for lead-worker model collaboration, source evidence, isolated code patches and live model activity. Includes Python CLI / MCP support. |
| 140 | [kevin93127/dsh-rule-context](https://github.com/kevin93127/dsh-rule-context) | 0 | 2026-12-16 | 2026-12-16 | 为 DeepSeek Harness 提供用户级规则 L0/L1 分级管理、按需加载与首次下载自动初始化。 |
| 141 | [KexinZhangResearch/dsh-plugin-deepdive](https://github.com/KexinZhangResearch/dsh-plugin-deepdive) | 0 | 2026-12-16 | 2026-12-16 | Control your Mac by voice or text from DeepSeek Harness (dsh). A native floating panel with push-to-talk, hands-free commands, and on-screen guidance. |
| 142 | [Kirakila7/dsh-persistent-work](https://github.com/Kirakila7/dsh-persistent-work) | 0 | 2026-12-16 | 2026-12-16 | Harness-level persistent work mode for DeepSeek Harness: same-turn continuation, a 24-hour deadline context, and local clock/sleep tools. |
| 143 | [Kirakila7/dsh-skydive-lite](https://github.com/Kirakila7/dsh-skydive-lite) | 0 | 2026-12-16 | 2026-12-16 | A Skydive-style companion bar, agent tools, command, and skill for DeepSeek Harness Computer Use. |
| 144 | [Kook543/dsh-session-trash](https://github.com/Kook543/dsh-session-trash) | 0 | 2026-12-16 | 2026-12-16 | Windows-only DeepSeek Harness plugin: delete a session to the Windows Recycle Bin from its sidebar menu, behind a native confirmation dialog. |
| 145 | [kuchaguangjie/dsh-date-clock](https://github.com/kuchaguangjie/dsh-date-clock) | 0 | 2026-12-15 | 2026-12-16 | Date, weekday, live clock, and Chinese holiday indicator for the DSH Web session header. |
| 146 | [kukafeiii/dsh-powerhub](https://github.com/kukafeiii/dsh-powerhub) | 0 | 2026-12-15 | 2026-12-16 | dsh-powerhub - DSH restart, shutdown and Windows sign-in startup |
| 147 | [KunWu1980/dsh-daily-news](https://github.com/KunWu1980/dsh-daily-news) | 0 | 2026-12-16 | 2026-12-16 | 此刻热点 · DSH 中文热点速报插件：国内热榜（知乎/百度/微博）+ 21 家国际媒体 + 每日 60 秒要闻融合成一张榜单，国际标题自动译中，可按关注话题置顶；零 key 开箱即用，自带每日定时与开机补跑、按源学习限流、缓存降级与 webhook 投递。 |
| 148 | [kw-96/dsh-pr-tower](https://github.com/kw-96/dsh-pr-tower) | 0 | 2026-12-15 | 2026-12-16 | PR 防护塔：自动监测合入 PR，在隔离工作区创建 DSH 会话完成审查、优化、修复与 50 轮接力 |
| 149 | [Lang1073/dsh-image-annotate](https://github.com/Lang1073/dsh-image-annotate) | 0 | 2026-12-15 | 2026-12-16 | Annotate draft and chat-history images in the DeepSeek Harness Web GUI. |
| 150 | [Lang1073/terminal-deck](https://github.com/Lang1073/terminal-deck) | 0 | 2026-12-16 | 2026-12-16 | 手机插上 USB 线 = 电脑的信息仪表盘 + 外置摄像头；拔线 = 普通手机。Terminal Panel for Android + Windows. |
| 151 | [lczment/dsh-theme-endfield](https://github.com/lczment/dsh-theme-endfield) | 0 | 2026-12-15 | 2026-12-16 | Arknights: Endfield themed UI and Watch command hub for DeepSeek Harness |
| 152 | [LebedkaX/dsh-liquid-glass](https://github.com/LebedkaX/dsh-liquid-glass) | 0 | 2026-12-16 | 2026-12-16 | Two switchable liquid-glass themes for the DeepSeek Harness web interface: Ice and Warm Charcoal. |
| 153 | [leeyuchen4073/dsh-lingyu-bot](https://github.com/leeyuchen4073/dsh-lingyu-bot) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness 的 QQ 机器人插件（OneBot 11，兼容 NapCat / SnowLuma） |
| 154 | [leinian114514/dsh-memory-nexus](https://github.com/leinian114514/dsh-memory-nexus) | 0 | 2026-11-12 | 2026-12-16 | DSH 自托管记忆插件：四层 SQLite 记忆库 + BM25 中文检索 + 首轮与命中注入 + 项目核心 + 方案清单 + 时间轴还原 + 冲突治理 + 侧栏面板。零运行时依赖。 |
| 155 | [leoainc-ops/dsh-opencode-sdk](https://github.com/leoainc-ops/dsh-opencode-sdk) | 0 | 2026-12-15 | 2026-12-16 | Planning project for dsh-opencode-sdk: embedded OpenCode SDK subagent for DeepSeek Harness, with per-task model selection and quota-aware fallback. |
| 156 | [Lh1314-China/dsh-shore](https://github.com/Lh1314-China/dsh-shore) | 0 | 2026-12-15 | 2026-12-16 | 随身岸 2.0：DSH 手机 H5 远程控制台（配对/权限、SSE 实时、发图、审批、E2EE、Web Push、PWA、工作区只读文件） |
| 157 | [Lh1314-China/dsh-yuexi](https://github.com/Lh1314-China/dsh-yuexi) | 0 | 2026-12-15 | 2026-12-16 | 月汐：DSH 侧栏底部按钮，向当前会话发送请求开放 / 收回二级权限的申请消息（全权，120 分钟 / 30 次）。 |
| 158 | [LingF/dsh-conversation-overview](https://github.com/LingF/dsh-conversation-overview) | 0 | 2026-10-23 | 2026-12-16 | An Overview tab beside Chat/Trajectory plus a matching right-sidebar page for DeepSeek Harness |
| 159 | [Linkus97/dsh-stock-monitor](https://github.com/Linkus97/dsh-stock-monitor) | 0 | 2026-12-15 | 2026-12-16 | A-share stock monitor plugin for DeepSeek Harness: scheduled reports, daily watchlist picks, holding P&amp;L, and QQ position commands. |
| 160 | [LinXueyuanStdio/dsh-invest](https://github.com/LinXueyuanStdio/dsh-invest) | 0 | 2026-10-05 | 2026-12-16 | 让 DeepSeek Harness 创造财富 |
| 161 | [LISHUANGXI1412/dsh-toolgate](https://github.com/LISHUANGXI1412/dsh-toolgate) | 0 | 2026-12-16 | 2026-12-16 | Per-session tool gate for DeepSeek Harness: choose which external plugin tools are injected, and see the token cost |
| 162 | [Liu-BQ/dsh-session-rescan](https://github.com/Liu-BQ/dsh-session-rescan) | 0 | 2026-12-16 | 2026-12-16 | Host-only dsh (DeepSeek Harness) plugin: sessions written by other dsh processes (headless runs, another terminal) show up in the running web/desktop UI without a restart and open live while the other process is still writing. |
| 163 | [liu-ganghao/dsh-pet-next](https://github.com/liu-ganghao/dsh-pet-next) | 0 | 2026-12-16 | 2026-12-16 | DSH 桌宠（fork 维护版）：适配 DSH 0.3，托盘控制面板（显示/隐藏、语音朗读、音色、打开 DSH、重启、退出），修复 Windows 关机卡住；保留语音输出/闲聊/记忆库/人格/B站/QQ 人设。fork 自 flhy666/dsh-chatting-pet |
| 164 | [liuhange789/dsh-clean](https://github.com/liuhange789/dsh-clean) | 0 | 2026-12-16 | 2026-12-16 | Reclaim the disk your plugins left behind: old generations, duplicate modules, caches, logs, oversized sessions. |
| 165 | [liuhange789/dsh-doctor](https://github.com/liuhange789/dsh-doctor) | 0 | 2026-12-16 | 2026-12-16 | Read-only DSH profile scan: package, tool-name and route collisions, out-of-range engines, missing bundle patches and orphaned installs. |
| 166 | [liuhange789/dsh-explain](https://github.com/liuhange789/dsh-explain) | 0 | 2026-12-16 | 2026-12-16 | Paste a DSH, Node or pnpm error and get plain language: what broke, why, the one command that fixes it. |
| 167 | [liuhange789/dsh-export-check](https://github.com/liuhange789/dsh-export-check) | 0 | 2026-12-16 | 2026-12-16 | Pre-send checks for .docx/.pptx/.xlsx/.pdf: missing fonts, stale TOC, dangling media, margins, broken formulas. |
| 168 | [liuhange789/dsh-first-run](https://github.com/liuhange789/dsh-first-run) | 0 | 2026-12-16 | 2026-12-16 | Guided first hour in DSH: verify the runtime, pick a provider, run one safe demo that writes a file, unlock six pinned plugins. |
| 169 | [liuhange789/dsh-l5](https://github.com/liuhange789/dsh-l5) | 0 | 2026-12-16 | 2026-12-16 | Validate a DSH plugin against the publish contract before a registry tells you that you did not. |
| 170 | [liuhange789/dsh-permit](https://github.com/liuhange789/dsh-permit) | 0 | 2026-12-16 | 2026-12-16 | See what a plugin can touch before you install it: files, env keys, hosts, processes, with file:line evidence. |
| 171 | [liuhange789/dsh-pick](https://github.com/liuhange789/dsh-pick) | 0 | 2026-12-16 | 2026-12-16 | At most three DSH plugins for what you actually do, chosen from your local profile and session history. |
| 172 | [liuhange789/dsh-run-story](https://github.com/liuhange789/dsh-run-story) | 0 | 2026-12-16 | 2026-12-16 | Export one DSH session as a single offline HTML page with keys, emails and absolute paths stripped. |
| 173 | [liuhange789/dsh-source-check](https://github.com/liuhange789/dsh-source-check) | 0 | 2026-12-16 | 2026-12-16 | Open every citation in an answer and grade it: supported, partial, unsupported, dead or unreachable. |
| 174 | [liuhanyang0929-ui/dsh-remaining-balance](https://github.com/liuhanyang0929-ui/dsh-remaining-balance) | 0 | 2026-12-15 | 2026-12-16 | Shows the current account's remaining balance next to token usage below the composer and refreshes it automatically. |
| 175 | [lixynhay/dsh-ru-ai-gateways](https://github.com/lixynhay/dsh-ru-ai-gateways) | 0 | 2026-12-15 | 2026-12-16 | RU AI Gateways: six Russian AI API gateways for DeepSeek Harness — catalogs, balances, DSH routes and a setup wizard |
| 176 | [ljin92760-commits/dsh-conversation-find](https://github.com/ljin92760-commits/dsh-conversation-find) | 0 | 2026-12-15 | 2026-12-16 | Search the current conversation for every message containing a keyword and jump to a matched message. |
| 177 | [ljl0425/dsh-agent-team](https://github.com/ljl0425/dsh-agent-team) | 0 | 2026-12-16 | 2026-12-16 | DSH Web 多 Agent 团队插件：团队画布、模型供应商、总指挥/子 Agent 协作与受控权限。 |
| 178 | [luoy-oss/dsh-chat-history-editor](https://github.com/luoy-oss/dsh-chat-history-editor) | 0 | 2026-12-16 | 2026-12-16 | Edit sent user messages in place in DeepSeek Harness: reuse the composer, keep original attachments, add new attachments, and replace later conversation in the same Session. |
| 179 | [lushiyu5945/dsh-turn-rail-right](https://github.com/lushiyu5945/dsh-turn-rail-right) | 0 | 2026-12-15 | 2026-12-16 | Moves the DeepSeek Harness conversation turn-navigation rail to the right edge of the chat. |
| 180 | [lx00924-lx/dsh-speaker-hail](https://github.com/lx00924-lx/dsh-speaker-hail) | 0 | 2026-12-15 | 2026-12-16 | DSH 喇叭喊人插件：call_user 用电脑喇叭把话大声念出来、stop_hailing 停掉；轮数/间隔可调，可一直喊到你有反应 |
| 181 | [lx00924-lx/dsh-type-text](https://github.com/lx00924-lx/dsh-type-text) | 0 | 2026-12-15 | 2026-12-16 | DSH 用户插件：注册 type_text 工具，用 SendInput + KEYEVENTF_UNICODE 往当前前台窗口输入文字（中文/emoji 不依赖输入法、不碰剪贴板） |
| 182 | [lyoko-233/dsh-gundam-startup](https://github.com/lyoko-233/dsh-gundam-startup) | 0 | 2026-12-16 | 2026-12-16 | dsh高达开机动画｜为 DeepSeek Harness 加入自由高达启动短片。支持分段播放、调速、四种转场和本地片库，附 4K 60 帧视频。 |
| 183 | [lzhengxue/wishful-pm](https://github.com/lzhengxue/wishful-pm) | 0 | 2026-12-15 | 2026-12-16 | Wishful PM (许愿式编程项目经理): a wishful-programming project manager agent preset + project panel for DeepSeek Harness. Install: dsh plugin --profile &lt;profile&gt; add wishful-pm |
| 184 | [maers1789-beep/dsh-spend-meter](https://github.com/maers1789-beep/dsh-spend-meter) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek and Polza spend in RUB (and CNY) with the current DeepSeek peak/off-peak tariff for DeepSeek Harness |
| 185 | [markweioss/dsh-temp-guard](https://github.com/markweioss/dsh-temp-guard) | 0 | 2026-12-16 | 2026-12-16 | Task-scoped temp-file guard for DeepSeek Harness - refuses temporary artifacts written into a workspace root and routes them to _tmp/&lt;YYYYMMDD&gt;_&lt;task&gt;/. |
| 186 | [martin-wang996/dsh-btw](https://github.com/martin-wang996/dsh-btw) | 0 | 2026-12-16 | 2026-12-16 | DSH最最干净的/btw 旁路问答插件：不打断任务、不写历史、不建分支、上下文占用不增加 |
| 187 | [me9rez/dsh-alma-preset](https://github.com/me9rez/dsh-alma-preset) | 0 | 2026-12-06 | 2026-12-16 | Alma agent preset for DeepSeek Harness - a companion persona backed by DSH's real tools |
| 188 | [me9rez/dsh-better-fonts](https://github.com/me9rez/dsh-better-fonts) | 0 | 2026-11-28 | 2026-12-16 | 给 DeepSeek Harness Web 界面打包一套可变字体：Schibsted Grotesk（界面）、Noto Sans SC（中文）、JetBrains Mono（代码），由插件本地提供，不联网、不用装系统字体。 |
| 189 | [me9rez/dsh-retitle-command](https://github.com/me9rez/dsh-retitle-command) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness plugin: /retitle command and session context-menu item that regenerate the session title |
| 190 | [MichailLis/dsh-rust-guidelines](https://github.com/MichailLis/dsh-rust-guidelines) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin that turns the Microsoft Pragmatic Rust Guidelines into agent behavior, with a searchable reference panel. |
| 191 | [misakadengdeng/DSH-ChatGPT-SIWC](https://github.com/misakadengdeng/DSH-ChatGPT-SIWC) | 0 | 2026-12-15 | 2026-12-16 | Unofficial DSH LLM provider using Sign in with ChatGPT for eligible ChatGPT plan usage. |
| 192 | [Miss-Mr/dsh-layered-memory](https://github.com/Miss-Mr/dsh-layered-memory) | 0 | 2026-12-15 | 2026-12-16 | Global and per-project layered long-term memory for DeepSeek Harness agents, with a Web memory panel. |
| 193 | [mozijian11/dsh-hero-wallpapers](https://github.com/mozijian11/dsh-hero-wallpapers) | 0 | 2026-12-15 | 2026-12-16 | Honor of Kings hero wallpapers for DeepSeek Harness |
| 194 | [mtr587/dsh-ssh-hosts](https://github.com/mtr587/dsh-ssh-hosts) | 0 | 2026-12-16 | 2026-12-16 | A native DSH SSH server management plugin with bilingual UI, security policies, file transfer, background jobs and a persistent shell. |
| 195 | [mujahidul1slam/dsh-multi-pc](https://github.com/mujahidul1slam/dsh-multi-pc) | 0 | 2026-12-15 | 2026-12-16 | Cross-platform multi-PC sync &amp; live remote workspace plugin for DeepSeek Harness |
| 196 | [NBZ668/dsh-memory-recall-lite](https://github.com/NBZ668/dsh-memory-recall-lite) | 0 | 2026-12-15 | 2026-12-16 | Keyword recall for DSH memory: match the user turn against memory/index.md and inject the hits as pointers. |
| 197 | [NeptuneKai/dsh-session-cost](https://github.com/NeptuneKai/dsh-session-cost) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness（DSH）会话花费插件：按峰谷价格统计输入、缓存命中、输出 token 费用，显示每轮回答花费与累计/每轮趋势折线图，自动计入原生网页搜索 token。DeepSeek 费用统计 · token 用量监控 · DSH 中文插件 |
| 198 | [NF000/dsh-delete-center](https://github.com/NF000/dsh-delete-center) | 0 | 2026-12-15 | 2026-12-16 | Permanently delete DeepSeek Harness (DSH) sessions and workspaces with explicit confirmation. A local Cordis plugin with no agent-facing deletion tools. |
| 199 | [NF000/dsh-skills-atlas](https://github.com/NF000/dsh-skills-atlas) | 0 | 2026-12-05 | 2026-12-16 | A focused Skills manager for DeepSeek Harness (DSH): list user and workspace skills, search, enable/disable, and permanently delete user-installed skills. |
| 200 | [Ni-ShuWu/dsh-sans](https://github.com/Ni-ShuWu/dsh-sans) | 0 | 2026-12-09 | 2026-12-16 | System fonts for the DeepSeek Harness interface and sidebar terminal |
| 201 | [NintendoFanboy-854/dsh-opencode-tui](https://github.com/NintendoFanboy-854/dsh-opencode-tui) | 0 | 2026-12-16 | 2026-12-16 | Full-host-parity terminal user interface profile bundle for deepseek-harness |
| 202 | [NithinSGowda/dsh-skyfall](https://github.com/NithinSGowda/dsh-skyfall) | 0 | 2026-12-15 | 2026-12-16 | Deepseek Skyfall - live voice sessions for DeepSeek Harness - Open source Skydive alternative - Any model any provider |
| 203 | [noire113-dev/dsh-opencode-go-status](https://github.com/noire113-dev/dsh-opencode-go-status) | 0 | 2026-12-15 | 2026-12-16 | Minimalist OpenCode Go quota status ring and Usage popover for DeepSeek Harness (DSH) |
| 204 | [OneOfJuly/dsh-ax-computer-use](https://github.com/OneOfJuly/dsh-ax-computer-use) | 0 | 2026-11-21 | 2026-12-16 | AX-first universal computer use for DSH — window, tree, read, act, shot, consent and relaunch tools across macOS, Windows and Linux. |
| 205 | [osman3n/dsh-rush](https://github.com/osman3n/dsh-rush) | 0 | 2026-12-16 | 2026-12-16 | Rush: cost-no-object multi-agent modes for DeepSeek Harness (Rush fast, Race judged variants, Fuse synthesis). Also /rush, /race and /fuse. |
| 206 | [osman3n/powerful-plan](https://github.com/osman3n/powerful-plan) | 0 | 2026-12-15 | 2026-12-16 | Headless, host-enforced plan mode for DeepSeek Harness: revision-bound approval, one active step, and host-run checks. |
| 207 | [phpvery/dsh-install-root](https://github.com/phpvery/dsh-install-root) | 0 | 2026-12-16 | 2026-12-16 | Unified install root for software DSH downloads, unpacks or installs on its own: system-prompt policy, DSH_INSTALL_ROOT, package-manager env, install_root tool and settings page. |
| 208 | [phpvery/dsh-phpstudy-mcp](https://github.com/phpvery/dsh-phpstudy-mcp) | 0 | 2026-12-16 | 2026-12-16 | MCP bridge for phpStudy Pro on Windows: services, sites, logs and diagnostics as DSH tools. |
| 209 | [POmuda/dsh-balance-monitor](https://github.com/POmuda/dsh-balance-monitor) | 0 | 2026-12-15 | 2026-12-16 | DSH plugin: provider balance strip in the sidebar footer, plus a full balance / billing panel. |
| 210 | [programmerLikeDirector/dsh-film-premieres](https://github.com/programmerLikeDirector/dsh-film-premieres) | 0 | 2026-12-16 | 2026-12-16 | 获取今日首映电影的插件 |
| 211 | [qeggs-dev/dsh-session-status](https://github.com/qeggs-dev/dsh-session-status) | 0 | 2026-12-15 | 2026-12-16 | Animated session status cards for the DeepSeek Harness sidebar |
| 212 | [qinmanjiang1/harness-checkup](https://github.com/qinmanjiang1/harness-checkup) | 0 | 2026-12-15 | 2026-12-16 | AI coding harness checkup CLI &amp; ultra-lean DSH plugin — measure resident context tax, plugin overlaps, config health, anonymous SVG cards &amp; 5D benchmark radar. |
| 213 | [QivLabs/deepseek-harness-workflow-kit](https://github.com/QivLabs/deepseek-harness-workflow-kit) | 0 | 2026-12-15 | 2026-12-16 | Undo one file. Keep the fix. An unofficial toolkit for DeepSeek Harness with selective undo, task continuity, and verification reminders. Try the offline demo without an API key. |
| 214 | [qq111987654321/dsh-emberwick](https://github.com/qq111987654321/dsh-emberwick) | 0 | 2026-12-15 | 2026-12-16 | Burn old tool results in a DeepSeek Harness session into one-line summaries, keeping recent outputs and every conversation message intact. |
| 215 | [qqlll2prime/dsh-blender-mcp](https://github.com/qqlll2prime/dsh-blender-mcp) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness (DSH) bundle that connects to the official Blender Lab MCP add-on on port 9876. |
| 216 | [qqtt8848/dsh-plugin-cowork](https://github.com/qqtt8848/dsh-plugin-cowork) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness 协同工作插件：在同一会话里临时使用另一台已配对 Windows 设备上的文件、搜索和 PowerShell 环境。 |
| 217 | [qunny0/dafeiyu-effort-forms](https://github.com/qunny0/dafeiyu-effort-forms) | 0 | 2026-12-15 | 2026-12-16 | Show reasoning effort levels in the DSH model selector as different forms of the blue fat fish. |
| 218 | [rainfu/dsh-cooder](https://github.com/rainfu/dsh-cooder) | 0 | 2026-12-15 | 2026-12-16 | Deepseek harness remote client for mobile and desktop |
| 219 | [rex25415/dsh-unrestricted](https://github.com/rex25415/dsh-unrestricted) | 0 | 2026-12-15 | 2026-12-16 | Operator-first unrestricted content standard for DeepSeek Harness official Agents (unofficial community plugin) |
| 220 | [RichardDou0607/dsh-plugins](https://github.com/RichardDou0607/dsh-plugins) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness (DSH) 插件合集：Agent 预设、输入框增强、团队模型；每个子目录都是可直接安装的自包含 bundle。Self-contained DSH plugin bundles under presets/ composer/ teams/, installable by subdirectory or per-plugin branch. |
| 221 | [RichardDou0607/dsh-team-model](https://github.com/RichardDou0607/dsh-team-model) | 0 | 2026-12-16 | 2026-12-16 | Team model, per-type teammate routing and team size for DeepSeek Harness Agent Teams · 设置 › 团队模型：团队默认模型、类型分流、成员上限、自动压缩阈值 |
| 222 | [rocca623/dsh-codex-memory](https://github.com/rocca623/dsh-codex-memory) | 0 | 2026-10-23 | 2026-12-16 | Codex's V2 memory pipeline for DeepSeek Harness: two-stage extraction, SQLite job table, git baseline gating, citation feedback. |
| 223 | [ruiflm/dsh-chain-launch](https://github.com/ruiflm/dsh-chain-launch) | 0 | 2026-12-15 | 2026-12-16 | Chain Launch (链式启动): cross-project, session-based task dispatch and relay for DeepSeek Harness (DSH). |
| 224 | [sanfenbai2023-bit/dsh-whale-overview-patch](https://github.com/sanfenbai2023-bit/dsh-whale-overview-patch) | 0 | 2026-12-15 | 2026-12-16 | 为小鲸鱼记账增加跨设备、同账号的官方 API 历史用量总览。 |
| 225 | [SDCS-Zyx/dsh-session-manager](https://github.com/SDCS-Zyx/dsh-session-manager) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness（DSH）非官方插件：只读实时会话管理面板，展示存活会话的预设、权限、模型路由、思考链和最近动作。 |
| 226 | [seventqiyan/dsh-opencode-cache-router](https://github.com/seventqiyan/dsh-opencode-cache-router) | 0 | 2026-11-30 | 2026-12-16 | OpenCode Go account pool, quota failover and cache-aware routing for DeepSeek Harness |
| 227 | [shenzh21/dsh-zh-thinking-toggle](https://github.com/shenzh21/dsh-zh-thinking-toggle) | 0 | 2026-12-15 | 2026-12-16 | A per-conversation Chinese-thinking switch beside the DSH composer. Default off, state persisted in the session log, with a required user-role runtime context. |
| 228 | [shi01485/answer-me-with-md](https://github.com/shi01485/answer-me-with-md) | 0 | 2026-12-16 | 2026-12-16 | DSH local plugin: turn an answer into a structured Markdown document on disk (skill + zero-dependency CLI). |
| 229 | [ShirasuMizuyuki/dsh-ran-scope](https://github.com/ShirasuMizuyuki/dsh-ran-scope) | 0 | 2026-12-15 | 2026-12-16 | 蓝镜（Ran Scope）：上下文占用、每轮缓存命中、压缩与历史摘要、项目记忆、向量检索、Token 用量与费用明细的 DSH / DSH Go 插件 |
| 230 | [shulidong/dshp-share](https://github.com/shulidong/dshp-share) | 0 | 2026-12-16 | 2026-12-16 | Share installed DeepSeek Harness plugins as .dshp files: export a plugin set, preview version compatibility, missing dependencies and config, then install in one click. |
| 231 | [sldgtr/dsh-goal-tools](https://github.com/sldgtr/dsh-goal-tools) | 0 | 2026-12-15 | 2026-12-16 | Native DeepSeek Harness (DSH) Cordis plugin adding goal_* convenience tools and wall-clock deadlines over GoalService |
| 232 | [sldgtr/dsh-gui-pilot](https://github.com/sldgtr/dsh-gui-pilot) | 0 | 2026-12-15 | 2026-12-16 | Native DeepSeek Harness (DSH) Cordis plugin for Windows desktop automation via GUI Pilot Host |
| 233 | [sldgtr/dsh-qq-group-files](https://github.com/sldgtr/dsh-qq-group-files) | 0 | 2026-12-15 | 2026-12-16 | Zero-dependency native DeepSeek Harness (DSH) Cordis plugin for browsing and downloading QQ group files via OneBot v11 |
| 234 | [sldgtr/goal-tools](https://github.com/sldgtr/goal-tools) | 0 | 2026-12-15 | 2026-12-16 | Cross-harness autonomous goal toolkit for OpenCode, Codex (MCP), Claude Code (Stop Hook), and DeepSeek Harness (DSH) |
| 235 | [smalltat/dsh-openkodo-quota](https://github.com/smalltat/dsh-openkodo-quota) | 0 | 2026-12-15 | 2026-12-16 | Show OpenKodo plan credits and usage in DeepSeek Harness, with per-API-key quota cards, optional console-sourced spend, Team usage and live model catalog sync. |
| 236 | [snowy-nightlegend/dsh-schedule-assistant](https://github.com/snowy-nightlegend/dsh-schedule-assistant) | 0 | 2026-12-15 | 2026-12-16 | Hourly personal calendar plugin for DeepSeek Harness with manual editing and AI-assisted scheduling. |
| 237 | [Spenf710/dsh-mengshi-projects](https://github.com/Spenf710/dsh-mengshi-projects) | 0 | 2026-12-16 | 2026-12-16 | Project cockpit for DeepSeek Harness: a Markdown ledger is the single source of truth, with a one-screen today view, panorama/domain views, AI-assisted project creation, assets, todos and sessions. |
| 238 | [sxdeng-hepyrion/better-session-sidebar](https://github.com/sxdeng-hepyrion/better-session-sidebar) | 0 | 2026-12-15 | 2026-12-16 | DSH sidebar session management: activity-ordered workspace groups with a restorable manual order, permanent session deletion, batch archive/delete by workspace, and a red unread-completion marker. |
| 239 | [sxdeng-hepyrion/dsh-scratch](https://github.com/sxdeng-hepyrion/dsh-scratch) | 0 | 2026-12-15 | 2026-12-16 | Disposable scratch workspace for DeepSeek Harness: its session logs and files are removed at every Host start, so throwaway questions and one-off scripts never accumulate in real projects. |
| 240 | [TheStreamCode/deepseek-harness-theme-abyssal-whale](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale) | 0 | 2026-12-15 | 2026-12-16 | Unofficial DeepSeek Harness plugin and theme: a static, OLED-first, true-black pixel-art dark theme for DSH with original cobalt whale art. Install the DeepSeek Harness theme plugin from GitHub. Includes a transparent seabed chat backdrop and Free Search palette bridge. |
| 241 | [Tunging/dsh-tailscale-remote](https://github.com/Tunging/dsh-tailscale-remote) | 0 | 2026-12-16 | 2026-12-16 | DSH plugin: publish the existing DeepSeek Harness Web UI to phones on your Tailscale network over Tailscale Serve HTTPS. |
| 242 | [tuoyanzhengzhuanzhi/meme3d-studio](https://github.com/tuoyanzhengzhuanzhi/meme3d-studio) | 0 | 2026-12-15 | 2026-12-16 | 表情包/照片 → 多彩 3D 打印冰箱贴、钥匙扣、挂件。Local pixel-relief studio + Agent Skill + DSH plugin for Bambu Studio / OrcaSlicer 3MF. |
| 243 | [UTwelve/dsh-st-api-panel](https://github.com/UTwelve/dsh-st-api-panel) | 0 | 2026-12-15 | 2026-12-16 | ST API 面板 · DeepSeek Harness 插件，支持余额查询、用量统计、模型价格、会话诊断、缓存分析及模型通道导入。 |
| 244 | [WangDai1/dsh-session-admin](https://github.com/WangDai1/dsh-session-admin) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness plugin: move sessions between workspaces and permanently delete sessions. |
| 245 | [Wayen-QX/dsh-wsc](https://github.com/Wayen-QX/dsh-wsc) | 0 | 2026-12-03 | 2026-12-16 | DSH Workspace Control (dsh-wsc):  Lazy tool loading, progressive tool disclosure, MCP tool management, context token optimization, per-workspace settings and Skills management for DeepSeek Harness. |
| 246 | [WayneChan404/dsh-codex-model-sync](https://github.com/WayneChan404/dsh-codex-model-sync) | 0 | 2026-12-15 | 2026-12-16 | GPT model sync for DSH: align ChatGPT Link's model list with the local Codex client. Prompts when an update is available; writes only after confirmation. |
| 247 | [weedlu/dsh-conversation-finder](https://github.com/weedlu/dsh-conversation-finder) | 0 | 2026-12-15 | 2026-12-16 | Find text in the current DeepSeek Harness conversation with a literal find bar. |
| 248 | [weiwei286576/dsh-breeze-read-aloud](https://github.com/weiwei286576/dsh-breeze-read-aloud) | 0 | 2026-12-15 | 2026-12-16 | 把 Breeze TTS 接入 DSH 的社区朗读插件：读取账号音色、调节语速/音量/情感，手动或自动朗读助手回复。Breeze TTS read-aloud for DSH. |
| 249 | [WenqingZong/dsh-cost-sidebar](https://github.com/WenqingZong/dsh-cost-sidebar) | 0 | 2026-12-15 | 2026-12-16 | Workspace and session API cost totals in the DeepSeek Harness sidebar |
| 250 | [wingpuiLaw/dsh-password-manager](https://github.com/wingpuiLaw/dsh-password-manager) | 0 | 2026-12-15 | 2026-12-16 | Encrypted password manager for the DSH in-app browser with saved-password autofill and Chrome CSV import. |
| 251 | [wjt-dev/dsh-plugin-veriscope](https://github.com/wjt-dev/dsh-plugin-veriscope) | 0 | 2026-10-17 | 2026-12-16 | VeriScope 离线门禁重放 · DSH 插件 |
| 252 | [wzq-xzwj/crewline](https://github.com/wzq-xzwj/crewline) | 0 | 2026-12-16 | 2026-12-16 | Crewline — 独立团队项目 Hub + DeepSeek Harness Runner：账号、团队、项目、流水线、人工确认、文档与 Agent 执行。 |
| 253 | [xdedss/dsh-nav-shortcuts](https://github.com/xdedss/dsh-nav-shortcuts) | 0 | 2026-11-18 | 2026-12-16 | DSH bundle adding three keyboard commands: session.next and session.previous walk the left sidebar's displayed order (with a catalog fallback), and composer.focus restores focus to the message input. |
| 254 | [xiaobu573040026/dsh-skill-mcp-manager](https://github.com/xiaobu573040026/dsh-skill-mcp-manager) | 0 | 2026-12-15 | 2026-12-16 | DSH 技能 MCP 管理 v0.5.2 · 实测 DSH 0.3.0-rc.2 / Windows 11 — 技能 / MCP / 规则 统一管理器：规则只读，技能与 MCP 可发现、分类、搜索、安装、卸载；内置/第三方分区、图标平铺卡片。 |
| 255 | [xiaocxiaohai666/dsh-prompt-board](https://github.com/xiaocxiaohai666/dsh-prompt-board) | 0 | 2026-12-13 | 2026-12-16 | DSH 插件：在页面里点选提示词词条填进正向/负向，把工作流交给本机 ComfyUI 跑，不离开应用。含 1440 条词库与解禁机制说明。 |
| 256 | [xiaokuoluo1993/DSH-ideal-studio](https://github.com/xiaokuoluo1993/DSH-ideal-studio) | 0 | 2026-12-15 | 2026-12-16 | Local-first ideal designer workbench for DeepSeek Harness: Liquid Glass, adaptive context dock, original icon, six local snapshots. |
| 257 | [xiaozhizi220/dsh-session-subagent-manager](https://github.com/xiaozhizi220/dsh-session-subagent-manager) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness 插件：清理冷会话消息、回收站式删除会话，并用可视化面板查看、停止和移除子代理树。 |
| 258 | [xin96536129-art/dsh-video-downloader](https://github.com/xin96536129-art/dsh-video-downloader) | 0 | 2026-12-16 | 2026-12-16 | Video download plugin for DeepSeek Harness: quality-first download panel, Bilibili/Douyin/Xiaohongshu + yt-dlp, native folder picker. |
| 259 | [xkk6663/kharon-ide](https://github.com/xkk6663/kharon-ide) | 0 | 2026-11-22 | 2026-12-16 | Kharon IDE workspace toolchain |
| 260 | [XLCFC/dsh-cfc-minimal-balance-topup](https://github.com/XLCFC/dsh-cfc-minimal-balance-topup) | 0 | 2026-12-15 | 2026-12-16 | Minimal DeepSeek Harness sidebar balance with a one-click in-app top-up page. |
| 261 | [xuanyuanyixing/dsh-strata-radar](https://github.com/xuanyuanyixing/dsh-strata-radar) | 0 | 2026-12-15 | 2026-12-16 | Watches local Strata inference servers from the DSH composer dock: state, speeds, expert residency, PCIe/disk. |
| 262 | [xx-hub/dsh-sidebar-folders](https://github.com/xx-hub/dsh-sidebar-folders) | 0 | 2026-12-15 | 2026-12-16 | Read-only Folders tab for the DeepSeek Harness Web right Sidebar: browse any local directory, open files in the shipped preview. |
| 263 | [Xxxhite/dsh-compact-layout](https://github.com/Xxxhite/dsh-compact-layout) | 0 | 2026-12-15 | 2026-12-16 | Compacts the sidebar and composer and adds four Catppuccin themes to DeepSeek Harness. |
| 264 | [xyonium/dsh-mcp-client-elicitation](https://github.com/xyonium/dsh-mcp-client-elicitation) | 0 | 2026-12-16 | 2026-12-16 | MCP form elicitation for DeepSeek Harness: community fork of @deepseek-ai/dsh-mcp-client routing MCP elicitation through ctx.userQuestions |
| 265 | [xyonium/dsh-web-firecrawl](https://github.com/xyonium/dsh-web-firecrawl) | 0 | 2026-10-02 | 2026-12-16 | Firecrawl as the web backend for DeepSeek Harness: query routing, on-demand enrichment, credit budgets and failure memory for web_search/web_fetch. Zero dsh peer dependencies, so it survives dsh upgrades. |
| 266 | [Y-q-g/dsh-image-quick](https://github.com/Y-q-g/dsh-image-quick) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness 文生图插件，OpenAI 兼容 images/generations，默认硅基流动 |
| 267 | [yangyangxia2-lab/dsh-wallpaper-engine](https://github.com/yangyangxia2-lab/dsh-wallpaper-engine) | 0 | 2026-12-16 | 2026-12-16 | Local-only Wallpaper Engine gallery and video wallpaper playback for DeepSeek Harness. |
| 268 | [YingZheng213/YingZheng-SuperAgent-Hub](https://github.com/YingZheng213/YingZheng-SuperAgent-Hub) | 0 | 2026-11-12 | 2026-12-16 | Home for my DeepSeek Harness (DSH) plugins — one command to install, zero runtime dependencies. |
| 269 | [yinlb3/dsh-policy-guard](https://github.com/yinlb3/dsh-policy-guard) | 0 | 2026-12-15 | 2026-12-16 | Guard tool calls and run user event hooks in DeepSeek Harness, with policy packs, path rules, and audit logs. |
| 270 | [yinlb3/dsh-project-python](https://github.com/yinlb3/dsh-project-python) | 0 | 2026-12-16 | 2026-12-16 | Expose a project's Python interpreter to DSH shell calls as DSH_PYTHON and shim python, pip, and console tools. |
| 271 | [YoakeLight/dsh-preset-pure](https://github.com/YoakeLight/dsh-preset-pure) | 0 | 2026-12-03 | 2026-12-16 | DSH 纯聊模式预设插件：添加「纯聊模式」Agent 预设，只保留联网与识图能力。 |
| 272 | [yubowang-universe/dsh-boot-animation](https://github.com/yubowang-universe/dsh-boot-animation) | 0 | 2026-12-16 | 2026-12-16 | Dual boot animations for DeepSeek Harness: the Contact cinematic and the pixel universe. |
| 273 | [yurin7/dsh-fastsh](https://github.com/yurin7/dsh-fastsh) | 0 | 2026-12-15 | 2026-12-16 | Install fastsh automatically and use it as native DeepSeek Harness tools, without MCP. |
| 274 | [YZ-max0/dsh-workspace-creator](https://github.com/YZ-max0/dsh-workspace-creator) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin: browse, pick, or create a workspace folder directly from the Add workspace dialog. |
| 275 | [yzyz2022/dsh-conversation-browser](https://github.com/yzyz2022/dsh-conversation-browser) | 0 | 2026-12-16 | 2026-12-16 | Per-conversation Chrome/Edge automation for DSH over CDP: each conversation gets an on-demand isolated profile, debug port and marker tab, with eight cdp_* tools for batch steps, saved scripts, page JS, screenshots, pixel/DOM/JS assertions and conversation-scoped tabs. Failed CDP calls are logged to cdp-errors/ incidents for AI analysis. |
| 276 | [yzyz2022/dsh-session-cost](https://github.com/yzyz2022/dsh-session-cost) | 0 | 2026-12-16 | 2026-12-16 | Adds a cost pill to the composer dock showing cumulative session spend (turns, compaction waves, subagents) priced at DeepSeek V4.1-Flash off-peak rates, with a click-to-expand per-turn breakdown and list/donut views; a host half folds the full log to include compaction and subagent usage the client projection misses. |
| 277 | [zengjin666/tongfengqi](https://github.com/zengjin666/tongfengqi) | 0 | 2026-12-15 | 2026-12-16 | 同风起 · 青年圆桌 — 给年轻人的多视角规划（考研/就业/实习/选专业）。DSH 插件，11 位人物视角 + 主持人小结 + 本地规划档案。 |
| 278 | [ZenithRo/dsh-wordmaster-test](https://github.com/ZenithRo/dsh-wordmaster-test) | 0 | 2026-12-15 | 2026-12-16 | PC 微信词达人测试自动答题 DSH 插件（Windows）。 |
| 279 | [zhangmengweimuscle/dsh-api-meter](https://github.com/zhangmengweimuscle/dsh-api-meter) | 0 | 2026-12-16 | 2026-12-16 | Token-traffic and provider-balance monitor for the DeepSeek Harness Web UI: sidebar panel, /usage command, and api_meter tool. |
| 280 | [ZHAOPENGqin/dsh-context-cleaner](https://github.com/ZHAOPENGqin/dsh-context-cleaner) | 0 | 2026-12-15 | 2026-12-16 | Context cleaner for DeepSeek Harness (DSH): clean a session's model context by turn and fork a clean session from a completed turn. |
| 281 | [ZHAOPENGqin/dsh-red-point](https://github.com/ZHAOPENGqin/dsh-red-point) | 0 | 2026-12-15 | 2026-12-16 | dsh小红点插件,再也不会错过提示啦 |
| 282 | [ZhouGongChiMeng/dsh-desktop-quick-restart](https://github.com/ZhouGongChiMeng/dsh-desktop-quick-restart) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness Desktop: a Restart button next to the title-bar Edit menu, with confirmation and deferral until running tasks finish. |
| 283 | [zhoumingxuan86/dsh-conversation-visually](https://github.com/zhoumingxuan86/dsh-conversation-visually) | 0 | 2026-12-15 | 2026-12-16 | DSH可视化插件，把讲解、解释、什么是 X、原理、对比等各类知识类回答，渲染成对话内嵌的可交互画布：矢量图层图、对比表格与要点卡片。基于 OpenUI 规范实现，触发面广，纯本地运行。 |
| 284 | [ZIJG-W/dsh-appshot](https://github.com/ZIJG-W/dsh-appshot) | 0 | 2026-12-15 | 2026-12-16 | DeepSeek Harness Windows 应用快照插件 · 预览窗口截图与界面文字，再加入对话草稿 |
| 285 | [zoglmk/dsh-session-deletion](https://github.com/zoglmk/dsh-session-deletion) | 0 | 2026-12-16 | 2026-12-16 | Session deletion plugin for DeepSeek Harness: confirmed single/batch deletion with attachment cleanup and hardening. |
| 286 | [ZortexHQ/dsh-zortex](https://github.com/ZortexHQ/dsh-zortex) | 0 | 2026-12-16 | 2026-12-16 | Official DeepSeek Harness (dsh) plugin for Zortex: search your personal vault across authorized apps and run verified cross-app actions via OAuth 2.1 or local Zortex Desktop. |
| 287 | [zzc775/CoMakeAI-MCP](https://github.com/zzc775/CoMakeAI-MCP) | 0 | 2026-12-16 | 2026-12-16 | DeepSeek Harness plugin that exposes CoMake AI (sigmaStar technical Q&amp;A) as an agent tool. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- 1653880804-gif/dsh-prompt-enhancer
- 4444wjt/dsh-plugin-veriscope
- adamcjm/dsh-workspace-visibility
- Ainkom/llm-rate-pacer
- AIpRoBuilder/FlowX
- alibaba/loongsuite-pilot
- Ariakage/dsh-claude-effort-slider
- asxiuxiu/dsh-quick-open
- curo22/dsh-wb400-guard
- demacia1314/dsh-airdrop
- demacia1314/dsh-remote-deliver
- dsh-plugin-natural/dsh-auto-review-default
- flywalker68/dsh-memory-keeper
- hu-p/lesoon-dsh-agent
- hyhmrright/brooks-lint
- JAKE1266/dsh-doubao-ui
- JAKE1266/dsh-kimi-ui
- JAKE1266/dsh-nailong-ui
- jcaiagent7143-ui/linkdigest-mcp
- John-20260101/zgs-ppt
- leinian114514/dsh-memory
- mostcat1992-code/dsh-phone-link
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- NingYuanLee/dsh-personal-system-rules
- qing-gu-web/dsh-prompt-expansion
- QiuXu-Tech/memex
- RDYRD/dsh-imagegen
- ReachGa0/dsh-desktop
- rocco623/dsh-codex-memory
- Sakayorilove/dsh-laurel
- Skeltx/dsh-moduleapi
- sluminositys/dsh-artifactloop
- ther000/dsh-skill-easy
- Violet-Amethyst/meeting-crew
- wednesday-solutions/chime-scheduler
- wyin77/dsh-plugin-prompt-optimizer
- Yaemikoreal/BilibiliPlayer
- Yaemikoreal/dsh-plugin-obsidian
- yaoqinran/lead-model-orchestrator
- YoakeLight/dsh-preset-chat
- Yunado/dsh-qwen-local-qol
- zer0zio-stack/dsh-opencode-go-quota
- zilliztech/memsearch
- zjj869849885/dsh-mold
- zrk222/code-factory
