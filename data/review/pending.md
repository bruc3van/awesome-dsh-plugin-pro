# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-18**
- 快照日期 / Snapshot date: **2026-12-18 (UTC)**
- 待审核 / Pending: **372**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **37**
- Star 异常增长 / Star-growth alerts: **5** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **3**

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

对比上一份快照 **2026-12-17** / vs previous snapshot **2026-12-17**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **5**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [lili-luo/dsh-plugin-bundle](https://github.com/lili-luo/dsh-plugin-bundle) | 待审 / pending | 373 | — | 45 | 41d | 待审高星 | 核准即榜 #99 |
| ⚠️ [nexu-io/opentv](https://github.com/nexu-io/opentv) | 已核准 / approved | 1430 | +463 | 297 | 3d | 日增百星 | 日增 +463★；已不进榜单 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 99671 | +344 | 2895 | 84d | 日增百星 | 日增 +344★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20806 | +180 | 705 | 126d | 日增百星 | 日增 +180★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 112713 | +118 | 12641 | 233d | 日增百星 | 日增 +118★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `kui123456789/dsh-codex-workflow` → `sanqian-dev/dsh-codex-workflow` — owner changed — transfer needs review
- `dly-collab/dsh-dongleya` → `beacon-ai-labs/dsh-dongleya` — owner changed — transfer needs review
- `smilebylmy/dsh-auto-router` → `LaaaaHaaaa/dsh-auto-router` — owner changed — transfer needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [lili-luo/dsh-plugin-bundle](https://github.com/lili-luo/dsh-plugin-bundle) ⚠️ | 373 | 2026-11-06 | 2026-12-18 | 基于 DeepSeek Harness（DSH）的插件组合包。每个插件在独立子目录里，可以用 \`path:\` 单独安装。 |
| 2 | [sanqian-dev/dsh-codex-workflow](https://github.com/sanqian-dev/dsh-codex-workflow) | 8 | 2026-08-19 | 2026-12-18 | Standalone Agent Skill pairing Codex read-only planning &amp; independent review with host-agent execution. |
| 3 | [Y8962314/dsh-draw-meme](https://github.com/Y8962314/dsh-draw-meme) | 8 | 2026-11-05 | 2026-12-18 | DeepSeek Harness 插件：让大肥鱼自己画表情包，本地完成除写提示此词外不需要额外消耗token，性能要求低 |
| 4 | [1807763192ni/dsh-kugou-decrypt](https://github.com/1807763192ni/dsh-kugou-decrypt) | 5 | 2026-12-18 | 2026-12-18 | 酷狗音乐加密文件离线解密插件（DeepSeek Harness）：.kgg / .kgm / .kgma / .kge / .vpr / .mgg / .mflac / .qmc* → FLAC/MP3/OGG，.krc → LRC。设置页 + 模型工具 + 独立 CLI，纯 Node 零依赖。 |
| 5 | [CM-Silence/dsh-mo-anything](https://github.com/CM-Silence/dsh-mo-anything) | 5 | 2026-11-26 | 2026-12-18 | DeepSeek Harness plugin for image, audio, and video generation |
| 6 | [Ashe1y/ez-dsh-prompt-optimizer](https://github.com/Ashe1y/ez-dsh-prompt-optimizer) | 3 | 2026-12-16 | 2026-12-18 | DSH 提示词优化插件 |
| 7 | [cheklov-spec/hybrid-vault](https://github.com/cheklov-spec/hybrid-vault) | 3 | 2026-12-17 | 2026-12-18 | Change how chat handles secrets, not how people work. Hybrid Vault helps keep API keys out of AI conversations and chat history when you paste MCP configurations. Built for enterprise teams and individual users of DeepSeek Harness. |
| 8 | [Guozifan7/dsh-a-stock-ticker](https://github.com/Guozifan7/dsh-a-stock-ticker) | 3 | 2026-11-20 | 2026-12-18 | DSH Windows 插件｜支持 DSH Windows 桌面版（DeepSeek Harness for Windows）｜左上角竖向轮播的 A 股实时行情条，悬浮看 A 股大盘成交与实时资金流向、外围指数与纳指期货、行业指数，点个股看同花顺式盘中分时图与日K/周K/月K，支持名称搜索与刷新频率设置 |
| 9 | [PerryLink/dsh-check-action](https://github.com/PerryLink/dsh-check-action) | 3 | 2026-11-04 | 2026-12-18 | Read-only ENTRY checks for DSH plugins, with deterministic suggestions (no per-run tokens) |
| 10 | [PerryLink/dsh-customs-mcp](https://github.com/PerryLink/dsh-customs-mcp) | 3 | 2026-10-20 | 2026-12-18 | Read-only MCP server that checks a Chinese customs declaration ledger for internal inconsistency. |
| 11 | [PerryLink/dsh-ecosystem-archive](https://github.com/PerryLink/dsh-ecosystem-archive) | 3 | 2026-11-14 | 2026-12-18 | Reproducible monthly snapshots and event timeline of the DeepSeek Harness plugin ecosystem. Data CC-BY-4.0. Independent. |
| 12 | [PerryLink/dsh-enterprise-reference](https://github.com/PerryLink/dsh-enterprise-reference) | 3 | 2026-11-14 | 2026-12-18 | Vendor-neutral enterprise reference architecture and 80-item checklist for running DeepSeek Harness (DSH): identity, permissions, audit, MCP, offline upgrade. |
| 13 | [PerryLink/dsh-hcb](https://github.com/PerryLink/dsh-hcb) | 3 | 2026-11-14 | 2026-12-18 | HCB data/gate subproject of dsh-standards: compatibility matrix, ENTRY/FLOW/BOOST tracks, risk, hcb-gate/1. |
| 14 | [PerryLink/dsh-next-suite](https://github.com/PerryLink/dsh-next-suite) | 3 | 2026-11-14 | 2026-12-18 | Eight Agent-ecosystem tools: capability diff, attestation, supply watch, Cordis HMR/migrate/testkit, XBRL checks, upgrade atlas. Community project, not affiliated with DeepSeek. |
| 15 | [PerryLink/dsh-plugin-devtools](https://github.com/PerryLink/dsh-plugin-devtools) | 3 | 2026-11-02 | 2026-12-18 | Four small CLIs for the DeepSeek Harness plugin developer journey: start, ready, tools, dev. |
| 16 | [PerryLink/dsh-plugins](https://github.com/PerryLink/dsh-plugins) | 3 | 2026-10-31 | 2026-12-18 | Public/synthetic alpha DSH domain plugins: finance ops, legal ops, ESG/quality, trade/logistics, docs/models, verify utilities. |
| 17 | [PerryLink/dsh-rep-mcp](https://github.com/PerryLink/dsh-rep-mcp) | 3 | 2026-11-10 | 2026-12-18 | MCP server for REP v1 research records |
| 18 | [PerryLink/dsh-research-bench](https://github.com/PerryLink/dsh-research-bench) | 3 | 2026-11-08 | 2026-12-18 | Deterministic evaluation data for the PerryLink research plugins (citations, stats, claims). |
| 19 | [PerryLink/dsh-standards](https://github.com/PerryLink/dsh-standards) | 3 | 2026-10-31 | 2026-12-18 | Execution umbrella for DSH plugin standards: ENTRY/FLOW conformance checks, level audit, and spec files. Non-official; no certification or ranking. |
| 20 | [PerryLink/dsh-test-kit](https://github.com/PerryLink/dsh-test-kit) | 3 | 2026-11-14 | 2026-12-18 | Standalone CLI/Action for testing DSH plugins outside DSH. Source currently in dsh-test-drive/packages/dsh-test-kit; npm publish pending. |
| 21 | [PerryLink/famling](https://github.com/PerryLink/famling) | 3 | 2026-11-14 | 2026-12-18 | Famling / 汀岚 / 猫 / 狗：pet-only 完整可执行桌宠 + DSH 插件配套。代码 PolyForm NC，美术 CC BY-NC-SA。 |
| 22 | [PerryLink/PerryLink.github.io](https://github.com/PerryLink/PerryLink.github.io) | 3 | 2026-10-08 | 2026-12-18 | Static index of the PerryLink DeepSeek Harness plugin family: 108 catalogued entries — 53 compliance checkers, 46 general-purpose plugins and 9 newer compliance tools. |
| 23 | [PerryLink/testatum](https://github.com/PerryLink/testatum) | 3 | 2026-11-14 | 2026-12-18 | Static supply-chain checker for DSH plugin artifacts. Experimental; not a security gate. |
| 24 | [athnect/dsh-browser-annotator](https://github.com/athnect/dsh-browser-annotator) | 2 | 2026-12-16 | 2026-12-18 | Browser element and region selector for DeepSeek Harness Desktop |
| 25 | [cheso-ai-platform/dsh-cheso-image](https://github.com/cheso-ai-platform/dsh-cheso-image) | 2 | 2026-12-16 | 2026-12-18 | Use Cheso in DeepSeek Harness to generate and edit images, product visuals, and illustrations. |
| 26 | [cheso-ai-platform/dsh-cheso-poster](https://github.com/cheso-ai-platform/dsh-cheso-poster) | 2 | 2026-12-16 | 2026-12-18 | Use Cheso in DeepSeek Harness to design posters for events, promotions, and campaigns. |
| 27 | [cheso-ai-platform/dsh-cheso-ppt](https://github.com/cheso-ai-platform/dsh-cheso-ppt) | 2 | 2026-12-16 | 2026-12-18 | Use Cheso in DeepSeek Harness to create and edit PowerPoint (PPT) presentations from ideas, documents, and research. |
| 28 | [cheso-ai-platform/dsh-cheso-video](https://github.com/cheso-ai-platform/dsh-cheso-video) | 2 | 2026-12-16 | 2026-12-18 | Use Cheso in DeepSeek Harness to create videos from scripts, product briefs, and reference materials. |
| 29 | [hongxin/tim-3d-studio](https://github.com/hongxin/tim-3d-studio) | 2 | 2026-12-18 | 2026-12-18 | AI-native 3D workbench for DeepSeek Harness: exact NURBS, semantic C–C/Loop subdivision, and Sculta watertight solids in one live document shared with the chat agent. |
| 30 | [Litinex/dsh-ui-motion](https://github.com/Litinex/dsh-ui-motion) | 2 | 2026-12-18 | 2026-12-18 | Minimal motion. Maximum feel. A dependency-free motion system and Pixel Dial for DeepSeek Harness. |
| 31 | [LyaQanYi/dsh-openkodo](https://github.com/LyaQanYi/dsh-openkodo) | 2 | 2026-12-18 | 2026-12-18 | openkodo订阅用户DSH插件 |
| 32 | [PerryLink/dsh-advisory-feed](https://github.com/PerryLink/dsh-advisory-feed) | 2 | 2026-12-14 | 2026-12-18 | DSH plugin-level CVE/advisory/recall feed seed with query CLI and reproducible public-source pipeline. |
| 33 | [PerryLink/dsh-arb](https://github.com/PerryLink/dsh-arb) | 2 | 2026-12-14 | 2026-12-18 | DSH-ARB: 20 DSH workflow tasks, 6 composable fault classes, deterministic scorer and headless runner. |
| 34 | [PerryLink/dsh-cua-industry-sop](https://github.com/PerryLink/dsh-cua-industry-sop) | 2 | 2026-12-15 | 2026-12-18 | Industry CUA read-only SOP pack for DeepSeek Harness (bank/invoice/legacy ERP), with approvals, evidence and rollback. |
| 35 | [PerryLink/dsh-ee-audit-evidence](https://github.com/PerryLink/dsh-ee-audit-evidence) | 2 | 2026-12-14 | 2026-12-18 | DSH/dsh-ee audit evidence pack schema, 等保三级/ISO 27001/SOC 2 mapping, LTS policy and validator. |
| 36 | [PerryLink/dsh-forge-azure](https://github.com/PerryLink/dsh-forge-azure) | 2 | 2026-12-18 | 2026-12-18 | Azure DevOps Repos forge provider for DeepSeek Harness 0.3.x (ForgeProvider plugin) |
| 37 | [PerryLink/dsh-forge-bitbucket](https://github.com/PerryLink/dsh-forge-bitbucket) | 2 | 2026-12-18 | 2026-12-18 | Bitbucket Cloud forge provider for DeepSeek Harness 0.3.x (ForgeProvider plugin) |
| 38 | [PerryLink/dsh-forge-gitee](https://github.com/PerryLink/dsh-forge-gitee) | 2 | 2026-12-15 | 2026-12-18 | Gitee (gitee.com) ForgeProvider for the DeepSeek Harness experimental forge registry. |
| 39 | [PerryLink/dsh-hcb-runtime-matrix](https://github.com/PerryLink/dsh-hcb-runtime-matrix) | 2 | 2026-12-14 | 2026-12-18 | HCB 0.3.0-rc.2 runtime-tested matrix for DeepSeek Harness plugins (install + dump-config + boot). |
| 40 | [PerryLink/dsh-ir](https://github.com/PerryLink/dsh-ir) | 2 | 2026-12-15 | 2026-12-18 | DSH incident-response/forensics toolkit: read-only collector, playbook, evidence pack and audit export. |
| 41 | [PerryLink/dsh-market](https://github.com/PerryLink/dsh-market) | 2 | 2026-11-22 | 2026-12-18 | Curated DeepSeek Harness plugin index (format 1) for the PerryLink plugin family |
| 42 | [PerryLink/dsh-mcp-extras](https://github.com/PerryLink/dsh-mcp-extras) | 2 | 2026-12-15 | 2026-12-18 | DSH plugin: MCP prompt templates and resource subscriptions (independent MCP client). |
| 43 | [PerryLink/dsh-psb](https://github.com/PerryLink/dsh-psb) | 2 | 2026-12-14 | 2026-12-18 | DSH-PSB: 20 permission/safety probes, deterministic scorer, fixture runner and DSH headless adapter. |
| 44 | [PerryLink/harness-audit-evidence](https://github.com/PerryLink/harness-audit-evidence) | 2 | 2026-12-14 | 2026-12-18 | Public RFC and CLI preview for verifiable audit evidence packs from DeepSeek Harness logs. Not enterprise-ready. |
| 45 | [PerryLink/harness-reliability-bench](https://github.com/PerryLink/harness-reliability-bench) | 2 | 2026-12-14 | 2026-12-18 | Fault-injected reliability task contracts and scorer for DeepSeek Harness workflows. v0.1 is a contract/scorer preview. |
| 46 | [PerryLink/harness-safety-bench](https://github.com/PerryLink/harness-safety-bench) | 2 | 2026-12-14 | 2026-12-18 | Independent permission, approval, and sandbox probes for DeepSeek Harness. Measurement, not certification. |
| 47 | [PerryLink/perrylink-dsh-suite](https://github.com/PerryLink/perrylink-dsh-suite) | 2 | 2026-12-05 | 2026-12-18 | PerryLink DSH Suite — 59 Host-only plugins for DeepSeek Harness (batches 1–4). Independent community project, not affiliated with DeepSeek. |
| 48 | [PerryLink/plugin-evidence-exchange](https://github.com/PerryLink/plugin-evidence-exchange) | 2 | 2026-12-14 | 2026-12-18 | Independent verifiable evidence for DeepSeek Harness plugins, one record per name@version. |
| 49 | [Tanlok/dsh-session-dispose](https://github.com/Tanlok/dsh-session-dispose) | 2 | 2026-12-18 | 2026-12-18 | Delete a single session from its context menu in DeepSeek Harness |
| 50 | [xqcherry/dsh-cua-linux](https://github.com/xqcherry/dsh-cua-linux) | 2 | 2026-12-14 | 2026-12-18 | Computer use on Linux for DeepSeek Harness: enumerate windows, take screenshots, inject mouse and keyboard through XTEST, and drive Chromium over the DevTools Protocol. X11/XWayland, 15 tools, one dependency. |
| 51 | [0disoft/dsh-natural-korean](https://github.com/0disoft/dsh-natural-korean) | 1 | 2026-12-17 | 2026-12-18 | Natural Korean for DeepSeek Harness · Project-specific Korean tone and writing style with code and terminology preservation. |
| 52 | [1010231693/dsh-session-set](https://github.com/1010231693/dsh-session-set) | 1 | 2026-12-18 | 2026-12-18 | 一个可以删除 DSH 归档会话的插件，支持还原、清空会话缓存。 / Delete archived DSH sessions with restore and permanent cache clearing. |
| 53 | [123456azngz-dot/dsh-dag-fanout](https://github.com/123456azngz-dot/dsh-dag-fanout) | 1 | 2026-12-03 | 2026-12-18 | Multi-model DAG orchestration &amp; parallel worker engine for DSH \| 轻量级多模型有向无环图编排、盲评收敛与梯队并行调度引擎 |
| 54 | [185183/dsh-neural-mind](https://github.com/185183/dsh-neural-mind) | 1 | 2026-12-18 | 2026-12-18 | Offline neuron-assembly memory + simulated affect/drive plugin for DeepSeek Harness. Local-only, no network, no API key. |
| 55 | [arfarfgit/dsh-relay](https://github.com/arfarfgit/dsh-relay) | 1 | 2026-12-16 | 2026-12-18 | Session relay plugin for DeepSeek Harness: consent-gated coordinator/worker jobs across named projects. |
| 56 | [arfarfgit/dsh-session-colors](https://github.com/arfarfgit/dsh-session-colors) | 1 | 2026-12-16 | 2026-12-18 | Per-session colour marks for DeepSeek Harness: a sidebar colour bar and a composer-dock picker. |
| 57 | [Bai-leyi/dsh-plugin-notes](https://github.com/Bai-leyi/dsh-plugin-notes) | 1 | 2026-12-18 | 2026-12-18 | 为 DeepSeek Harness 已安装的插件添加、修改、删除备注。备注随 DSH 配置持久化，重启不丢失；插件本身零依赖、零构建、懒加载，运行时内存占用极低。 |
| 58 | [carloskey/dsh-session-archive-manager](https://github.com/carloskey/dsh-session-archive-manager) | 1 | 2026-12-18 | 2026-12-18 | A sci-fi session archive console for DeepSeek Harness: archive named sessions with an agent tool, manage sessions by archive state and workspace, view read-only statistics, and unarchive or permanently delete archived sessions from the page. |
| 59 | [changogng/dsh-block-workshop](https://github.com/changogng/dsh-block-workshop) | 1 | 2026-12-18 | 2026-12-18 | Block Workshop: an independent Minecraft resource workshop for DeepSeek Harness (Modrinth/CurseForge, AI search, installs, updates, maps). |
| 60 | [chenlonghui1234/dsh-background-progress](https://github.com/chenlonghui1234/dsh-background-progress) | 1 | 2026-12-18 | 2026-12-18 | Live task and background job progress strips for DeepSeek Harness |
| 61 | [Cosine1313/dsh-origin-automation](https://github.com/Cosine1313/dsh-origin-automation) | 1 | 2026-12-16 | 2026-12-18 | DeepSeek Harness plugin: drive local Origin/OriginPro via COM to make journal-ready figures (Nature/ACS/RSC) with editable .opju projects and readback QA. |
| 62 | [Eiwamiao/dsh-notify-hao](https://github.com/Eiwamiao/dsh-notify-hao) | 1 | 2026-12-15 | 2026-12-18 | 在DeepSeek Harness中实现像Codex、Grok那样的任务完成弹窗通知！提示音、系统弹窗、重复提醒与静音时段。 · Notification sounds and alerts for DeepSeek Harness. |
| 63 | [fourzkw/dsh-realvoice](https://github.com/fourzkw/dsh-realvoice) | 1 | 2026-12-18 | 2026-12-18 | RealVoice · 真声让 DeepSeek Harness（DSH）里的 AI 更好地理解音频。两句话之间响了几声？提示音和画面变化哪个在先？直接问 AI，按时间戳回听核对。 |
| 64 | [G-Grant/dsh-useful-tools](https://github.com/G-Grant/dsh-useful-tools) | 1 | 2026-11-11 | 2026-12-18 | DeepSeek Harness 插件集合：Worktree 管理 + 侧边栏收起。 |
| 65 | [hhhppzz/dsh-ai-permission-gate](https://github.com/hhhppzz/dsh-ai-permission-gate) | 1 | 2026-12-18 | 2026-12-18 | 给 dsh-go 的 AI 工具调用加一道权限门禁：AI 只提单，人点准，插件自己落地。安装包 dsh-ai-permission-gate；权限表、影子模式、审计；AI 代工，人工代码含量 0%。 |
| 66 | [HuangWeiLong-dot/dsh-workspace-fusion](https://github.com/HuangWeiLong-dot/dsh-workspace-fusion) | 1 | 2026-12-18 | 2026-12-18 | DeepSeek Harness workspace fusion: highly customisable sidebar tree + coding workbench + git worktree/branch management with GitHub-style labels |
| 67 | [inner-purity/dsh-agenthub](https://github.com/inner-purity/dsh-agenthub) | 1 | 2026-12-16 | 2026-12-18 | DeepSeek Harness adapter for AgentHub: project context, auto-recall, curator, knowledge review and release manager. |
| 68 | [kang4me/dsh-model-flow](https://github.com/kang4me/dsh-model-flow) | 1 | 2026-12-17 | 2026-12-18 | 多厂商多模型的调度面板：各家平台限速、限时段、限总量，一个 key 撞上配额或异常就被自动冷却并切到下一家，按优先级轮询分担请求，冷却结束按时长回切，调度顺序在面板里拖拽排序，不用再手动换 key。 |
| 69 | [Kiwi-2025/dsh-sidethread](https://github.com/Kiwi-2025/dsh-sidethread) | 1 | 2026-12-18 | 2026-12-18 | SideThread · DSH Plugin |
| 70 | [Kune2/dsh-naiwa-pet](https://github.com/Kune2/dsh-naiwa-pet) | 1 | 2026-12-17 | 2026-12-18 | deepseek harness cyberpet |
| 71 | [Leesin596/dsh-thread-rail](https://github.com/Leesin596/dsh-thread-rail) | 1 | 2022-07-27 | 2026-12-18 | A compact, searchable turn rail for DeepSeek Harness conversations. |
| 72 | [lin12318nnn/dsh-an-shore](https://github.com/lin12318nnn/dsh-an-shore) | 1 | 2026-12-18 | 2026-12-18 | 岸 · 潮生：给 dsh-world 的独立手机端通道（DSH 插件）。手机浏览器聊天、小屋、手账、世界状态与 108 景出游。 |
| 73 | [LiuZhiDun/continue-learning](https://github.com/LiuZhiDun/continue-learning) | 1 | 2026-12-09 | 2026-12-18 | \[continue-learning\] 给 AI agent 加一个「记得住」的学习层 |
| 74 | [metal-huang/dsh-plugin-toolchain](https://github.com/metal-huang/dsh-plugin-toolchain) | 1 | 2026-11-26 | 2026-12-18 | The End-to-End Testing, Isolated Runtime, Benchmarking &amp; Quality Gate Toolchain for DeepSeek Harness (DSH) Plugin Authors (13 composable packages) |
| 75 | [metal-huang/dsh-session-recap](https://github.com/metal-huang/dsh-session-recap) | 1 | 2026-12-14 | 2026-12-18 | Pure Node.js DeepSeek Harness (DSH) plugin: fork-aware session recap inside native SessionPanel, sidebar fork tree nesting, and branch auto-naming (zero Python deps) |
| 76 | [mizhu7777/dsh-whale](https://github.com/mizhu7777/dsh-whale) | 1 | 2026-12-18 | 2026-12-18 | Whale - personal task steward plugin for DeepSeek Harness (DSH) |
| 77 | [pher9527/dsh-tripo3d](https://github.com/pher9527/dsh-tripo3d) | 1 | 2026-12-18 | 2026-12-18 | DeepSeek Harness × Tripo 3D 插件 + Skill：对话即建模并自动交付 Blender .blend 工程。 |
| 78 | [posttab/posttab-mcp](https://github.com/posttab/posttab-mcp) | 1 | 2026-12-18 | 2026-12-18 | PostTab MCP |
| 79 | [qianhanglv/dsh-skill-visibility](https://github.com/qianhanglv/dsh-skill-visibility) | 1 | 2026-12-18 | 2026-12-18 | Per-session skill visibility for DeepSeek Harness: choose which skills the AI can see in each session, with a composer picker, source filters, and new-session defaults. |
| 80 | [QoderAI/dsh-qoder-video](https://github.com/QoderAI/dsh-qoder-video) | 1 | 2026-12-18 | 2026-12-18 | DeepSeek Harness dynamic video studio plugin powered by Qoder Cloud Agents — multi-shot VideoGen, streaming preview, and 4-track frame editing. |
| 81 | [shuhe-ya/dsh-global-instructions](https://github.com/shuhe-ya/dsh-global-instructions) | 1 | 2026-12-15 | 2026-12-18 | Manage and share AGENTS.md rules across selected DeepSeek Harness workspaces. |
| 82 | [Singingmen/dsh-sidenote-paste](https://github.com/Singingmen/dsh-sidenote-paste) | 1 | 2026-10-19 | 2026-12-18 | \[已停止维护 2026-12-18 / DEPRECATED\] 请改用官方 @deepseek-ai/dsh-client-ui-sidechat。DSH 侧边聊天 + 划选注释插件（fork 自 g-yixuan/dsh-sidenote v0.4.4）。 |
| 83 | [Stapler2005/dsh-ghost-text](https://github.com/Stapler2005/dsh-ghost-text) | 1 | 2026-12-18 | 2026-12-18 | 输入预测，让小幽灵住进 DeepSeek Harness 的输入框 (｡･ω･｡) 猜下一句，补半句话。Tab 接受。 |
| 84 | [szy383300/dsh-bim-modeling-playbook](https://github.com/szy383300/dsh-bim-modeling-playbook) | 1 | 2026-12-17 | 2026-12-18 | DeepSeek Harness 插件：把 Revit 建筑与结构建模实战经验封装成可按需加载的 skill——工作包门禁与 L0/L1/L2 复核、墙板梁柱/门窗/楼梯/房间/屋面套路、BIMToolkit MCP Bridge 缺陷与恢复、图纸像素标定、经验适用条件矩阵、模板与脚本。 |
| 85 | [tianmingtianming/dsh-blackpig-ai-feed-reminder](https://github.com/tianmingtianming/dsh-blackpig-ai-feed-reminder) | 1 | 2026-12-18 | 2026-12-18 | 黑猪ai提醒：爱好者自制的 DeepSeek Harness 多工作区提醒插件。按工作区读取 feed 与提示文件，在下一次自然组装时只读注入；每个工作区可选全部会话或仅指定会话，带中文设置页。非官方，无保证，使用风险自担。 |
| 86 | [v587d/kidpilot](https://github.com/v587d/kidpilot) | 1 | 2026-12-18 | 2026-12-18 | The AI Copilot for Kids, Parents &amp; Teachers — built as a DeepSeek harness plugin. |
| 87 | [xiaciyiding24/announcement-skill](https://github.com/xiaciyiding24/announcement-skill) | 1 | 2026-12-14 | 2026-12-18 | 公告与合同合规生成器：93 套公告模板 × 25 类机构，三引擎确定性合规审核，逐条给出合同修改依据。｜开源 MIT Agent Skill，可自由下载/修改/商用 · 免费下载 ZIP｜Announcement &amp; Contract Generator — open-source MIT Agent Skill, free download ZIP |
| 88 | [Yilin1in/dsh-peak-valley-scheduler](https://github.com/Yilin1in/dsh-peak-valley-scheduler) | 1 | 2026-12-10 | 2026-12-18 | DSH 峰谷调度器 · Queue prompts in peak hours, dispatch them in off-peak windows.  |
| 89 | [YuLaiZ/dsh-whaleport](https://github.com/YuLaiZ/dsh-whaleport) | 1 | 2026-12-18 | 2026-12-18 | 大肥鱼码头开张了！让 Codex、Claude Code、OpenCode 等 AI 助手随时找大肥鱼干活，支持 CLI、MCP 和 HTTP API，附赠配套 Skill。 / WhalePort is open for business! Let AI assistants hand off tasks to local DSH anytime via CLI, MCP, or HTTP API, with companion Skills included. |
| 90 | [yunmeng07/dsh-audio-converter](https://github.com/yunmeng07/dsh-audio-converter) | 1 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: decrypt and convert encrypted audio from QQ Music, NetEase Cloud Music, Kugou Music, and Kuwo Music to MP3/FLAC/WAV/M4A/OGG; batch conversion, full-decode verification, in-app preview, and an agent tool. |
| 91 | [yyyc24/dsh-team-discussion](https://github.com/yyyc24/dsh-team-discussion) | 1 | 2026-12-18 | 2026-12-18 | Adds a team discussion mode and Team tab on top of DSH Agent Teams. |
| 92 | [0xHertz/dsh-test-manager](https://github.com/0xHertz/dsh-test-manager) | 0 | 2026-12-18 | 2026-12-18 | dsh自动化测试插件，由https://github.com/0xHertz/opencode-test项目衍生 |
| 93 | [1135144060/dsh-turn-notify](https://github.com/1135144060/dsh-turn-notify) | 0 | 2026-12-18 | 2026-12-18 | macOS desktop notifications for DeepSeek Harness: turn finished / interrupted / question pending |
| 94 | [1521036689/dsh-acp-outbound](https://github.com/1521036689/dsh-acp-outbound) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness outbound ACP client bridge: use Hermes or other remote ACP agents in DSH main chat and tools, with real-time thought/text streaming, non-executing remote tool progress, and bounded sessions, output, processes and permissions over stdio or SSH/Tailscale. Latest release: v0.2.5. |
| 95 | [17743484115/dsh-c2-bridge](https://github.com/17743484115/dsh-c2-bridge) | 0 | 2026-12-18 | 2026-12-18 | 本地直连桥：127.0.0.1 的本地 HTTP 接口，把消息送进 DSH 会话并取回回复。 |
| 96 | [185183/dsh-chunk-downloader](https://github.com/185183/dsh-chunk-downloader) | 0 | 2026-12-18 | 2026-12-18 | Multi-threaded HTTP Range downloader for DeepSeek Harness: background chunked pool, resume, auto-split slow chunks, sha256 check. Uses system curl. |
| 97 | [1sadjlk/ai-auto-cropper-mcp](https://github.com/1sadjlk/ai-auto-cropper-mcp) | 0 | 2026-12-18 | 2026-12-18 | Free remote MCP server &amp; local web tools to split album scans and trim photo borders. |
| 98 | [2221988052/dsh-launch-claude](https://github.com/2221988052/dsh-launch-claude) | 0 | 2026-12-18 | 2026-12-18 | Launch Claude Code in the session working directory for DSH. |
| 99 | [52huangyechao/ai-video-studio](https://github.com/52huangyechao/ai-video-studio) | 0 | 2026-12-18 | 2026-12-18 | AI video creation workbench for DSH: storyboard, shot prompts, narration and agent handoff. |
| 100 | [7tkt9zvyv7-cyber/lime-signal-theme](https://github.com/7tkt9zvyv7-cyber/lime-signal-theme) | 0 | 2026-12-18 | 2026-12-18 | LIME SIGNAL · 荧光信号 — an industrial-neon theme for DeepSeek Harness with cobalt accents, original spray-paint art, optional boot intro and reasoning slider, accessibility preferences and a runtime DSH version adapter. |
| 101 | [90dzdbm/dsh-bm-connect-raccoon](https://github.com/90dzdbm/dsh-bm-connect-raccoon) | 0 | 2026-12-18 | 2026-12-18 | 为dsh设计的反代商汤小浣熊插件 |
| 102 | [aarick-lol/dsh-web-firecrawl](https://github.com/aarick-lol/dsh-web-firecrawl) | 0 | 2026-12-18 | 2026-12-18 | Firecrawl-backed web_search and web_fetch plugin bundle for DeepSeek Harness (ctx.web), with persistent billing-cycle credit reset awareness and automatic DeepSeek fallback. |
| 103 | [AI4Alpha/ai2e](https://github.com/AI4Alpha/ai2e) | 0 | 2026-12-18 | 2026-12-18 | AI2E plugins for DeepSeek Harness (DSH): AI4A account and AI2E balance, review gate, Linear delegation, architecture maps, agent skills, team memory and more, installed as one bundle. |
| 104 | [AI4Alpha/ai2e-auth](https://github.com/AI4Alpha/ai2e-auth) | 0 | 2026-12-18 | 2026-12-18 | AI4A account sign-in for DeepSeek Harness (DSH) with the AI2E balance, usage and API keys; keys become model routes automatically. |
| 105 | [airkate36/Wakefile](https://github.com/airkate36/Wakefile) | 0 | 2026-12-17 | 2026-12-18 | Wakefile — file-first identity layer: identities, persona packs, session wake, anchors, and pluggable memory for AI chats. |
| 106 | [aisyde/dsh-system-monitor](https://github.com/aisyde/dsh-system-monitor) | 0 | 2026-12-18 | 2026-12-18 | DSH (DeepSeek Harness) plugin: local CPU, memory and storage usage in the right sidebar and composer stats row. |
| 107 | [aizhuyu/deep-dive](https://github.com/aizhuyu/deep-dive) | 0 | 2026-12-18 | 2026-12-18 | Deep Dive — voice-first Computer Use plugin for DeepSeek Harness |
| 108 | [akkomylove/dsh-miku-style](https://github.com/akkomylove/dsh-miku-style) | 0 | 2026-12-18 | 2026-12-18 | Hatsune Miku fan theme for DeepSeek Harness ??MIKU / 39 |
| 109 | [alba-felix/dsh-clip-temp](https://github.com/alba-felix/dsh-clip-temp) | 0 | 2026-12-18 | 2026-12-18 | 把长粘贴转成临时文本胶囊，可打开、换路径或删除。 \| Turn long pastes into temporary clipboard capsules you can open, relocate, or remove. |
| 110 | [Aleekz-6421/dsh-deltareading](https://github.com/Aleekz-6421/dsh-deltareading) | 0 | 2026-12-17 | 2026-12-18 | DeepSeek Harness 的灯塔阅读自动化阅读答题并提交插件：扫描待完成任务与文章，一键批量完成阅读与匹配题，并核对完成率。 |
| 111 | [Aleekz-6421/dsh-tsinghuaelt](https://github.com/Aleekz-6421/dsh-tsinghuaelt) | 0 | 2026-12-17 | 2026-12-18 | DeepSeek Harness 的清华社英语在线自动化答题并提交插件：扫描待完成任务、一键批量完成练习，核对得分并按授权提交。 |
| 112 | [alexqingfu/dsh-book-reader](https://github.com/alexqingfu/dsh-book-reader) | 0 | 2026-12-18 | 2026-12-18 | 读书台：DeepSeek Harness 的读书插件（导入 TXT/MD/EPUB/PDF 与读书记录包、选段 AI 提问、笔记检索、导出分享） |
| 113 | [amossyc/dsh-deepseek-cost-meter](https://github.com/amossyc/dsh-deepseek-cost-meter) | 0 | 2026-12-18 | 2026-12-18 | DSH reply-footer cost meter with always-visible CNY estimate, USD-default display in 30 currencies, peak/off-peak pricing, 12-hour time and account balance. |
| 114 | [angelkat-hu/dsh-model-hub](https://github.com/angelkat-hu/dsh-model-hub) | 0 | 2026-12-01 | 2026-12-18 | DSH 插件：装完自动下发模型通道，侧边栏额度面板——剩余额度、每次对话消耗、缓存命中、花费一目了然。1 元授权码到账 2 元额度。 |
| 115 | [Annaabdullayeva/dsh-encrypted-notify](https://github.com/Annaabdullayeva/dsh-encrypted-notify) | 0 | 2026-12-17 | 2026-12-18 | DeepSeek Harness 加密上线通知插件。启动时自动获取包含登录令牌的 Web 地址，使用 AES-256-GCM 加密后通过 DSH-IM 推送，并提供独立的离线 HTML 解密器。Encrypted startup notifications for DeepSeek Harness. Automatically deliver AES-256-GCM encrypted Web sign-in links via DSH-IM, with a standalone offline HTML decryptor. |
| 116 | [Ansellwan/DSH-prompt-polish](https://github.com/Ansellwan/DSH-prompt-polish) | 0 | 2026-12-18 | 2026-12-18 | DSH 输入框提示词打磨插件：一键把草稿重写成清晰可发送的提示词；模型用你当前对话选的那个，假设逐条可见，不满意一键还原。 |
| 117 | [anypasss/dsh-server-ops-desktop](https://github.com/anypasss/dsh-server-ops-desktop) | 0 | 2026-12-18 | 2026-12-18 | Server ops panel for DSH Desktop: manage Linux servers over SSH and read live status. |
| 118 | [Arkvone/dsh-plugin-leyuan](https://github.com/Arkvone/dsh-plugin-leyuan) | 0 | 2026-12-17 | 2026-12-18 | 乐园（Leyuan）的 DeepSeek Harness 插件：用 DSH 选的模型替乐园里的 BOT 答一次，玩法全在乐园服务端。 |
| 119 | [atri3629635455-maker/dsh-shorekeeper-boot](https://github.com/atri3629635455-maker/dsh-shorekeeper-boot) | 0 | 2026-12-18 | 2026-12-18 | Shorekeeper (守岸人) opening boot animation plugin for DeepSeek Harness Web GUI. |
| 120 | [Aviatorxx/dsh-theme-anastasia](https://github.com/Aviatorxx/dsh-theme-anastasia) | 0 | 2026-12-18 | 2026-12-18 | 原神冰神安娜丝塔夏(安娜斯塔夏)动态主题 · Dynamic Genshin Impact Tsaritsa (Anastasya/Anastasia) live wallpaper &amp; frosted-glass theme for DeepSeek Harness (DSH) |
| 121 | [AXTUT/dsh-reading-bookmark](https://github.com/AXTUT/dsh-reading-bookmark) | 0 | 2026-12-18 | 2026-12-18 | 阅读书签夹：在 DeepSeek Harness 对话中记住段落、添加备注并跳回。 |
| 122 | [baihui3311/dsh-sqlite-backup](https://github.com/baihui3311/dsh-sqlite-backup) | 0 | 2026-12-17 | 2026-12-18 | SQLite 本机扫描 + 定时备份 DSH 插件（纯 Node/TS，零原生依赖） |
| 123 | [beacon-ai-labs/dsh-dongleya](https://github.com/beacon-ai-labs/dsh-dongleya) | 0 | 2026-12-14 | 2026-12-18 | Official Dongleya plugin for DeepSeek Harness (DSH): create interactive courseware, 3D demos, educational games, picture books, and HTML works with one-click login and cloud preview. |
| 124 | [Blake-John/dsh-context-deck](https://github.com/Blake-John/dsh-context-deck) | 0 | 2026-12-17 | 2026-12-18 | A plugin to manage the injection of system prompt |
| 125 | [Blake-John/dsh-details](https://github.com/Blake-John/dsh-details) | 0 | 2026-12-15 | 2026-12-18 | Expand toolcall and thinking as you want. |
| 126 | [buff-up/dsh-prompt-optimizer](https://github.com/buff-up/dsh-prompt-optimizer) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness (dsh) 插件 v0.1.0：发送文件和 prompt 后自动优化成结构化任务 prompt（DeepSeek Flash / dsh 当前模型 / 本地模板），附件保留、原文可核对。 |
| 127 | [buH-tiGit/dsh-opencode-go-panel](https://github.com/buH-tiGit/dsh-opencode-go-panel) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness 会话面板的 OpenCode Go 额度分栏：5 小时 / 每周 / 每月已用进度条与重置时间 |
| 128 | [ByronYe/byron-theme](https://github.com/ByronYe/byron-theme) | 0 | 2026-12-18 | 2026-12-18 | Byron Theme Workbench — One Dark theme and appearance controls for the DeepSeek Harness Web GUI. |
| 129 | [Carlsir/dsh-freefall-voice](https://github.com/Carlsir/dsh-freefall-voice) | 0 | 2026-12-18 | 2026-12-18 | Freefall voice control and nine desktop MCP tools for DeepSeek Harness (DSH). |
| 130 | [cassiofiorin/dsh-portage](https://github.com/cassiofiorin/dsh-portage) | 0 | 2026-12-17 | 2026-12-18 | Carry a DeepSeek Harness home to another computer/OS through a plain ZIP, with automatic cross-machine sync (export on close, idempotent import on startup). |
| 131 | [caticat/dsh-desk-pet](https://github.com/caticat/dsh-desk-pet) | 0 | 2026-12-16 | 2026-12-18 | An original slime desktop pet for DeepSeek Harness that mirrors the selected Session's context usage and never blocks the UI. |
| 132 | [cctbcai2025-cloud/dsh-upgrade-sentinel](https://github.com/cctbcai2025-cloud/dsh-upgrade-sentinel) | 0 | 2026-12-18 | 2026-12-18 | Weekly DeepSeek Harness release/doc watchdog and per-start plugin compatibility guardian: updates, compatibility layer, disable incompatible, analyze conflicts, warn on stale. |
| 133 | [changjiang91/dsh-watchtower-cj](https://github.com/changjiang91/dsh-watchtower-cj) | 0 | 2026-12-18 | 2026-12-18 | DSH 插件：守护塔 —— 把自动备份、SnowLuma 自愈和开关面板收进一个插件，不再依赖桌面 bat 和 Windows 计划任务 |
| 134 | [chengliang1228/dsh-cyt-forwarder](https://github.com/chengliang1228/dsh-cyt-forwarder) | 0 | 2026-12-16 | 2026-12-18 | chengyuntong DSH plugin |
| 135 | [chensy98/dsh-external-editor](https://github.com/chensy98/dsh-external-editor) | 0 | 2026-12-18 | 2026-12-18 | Opens the DSH composer draft in an external editor and writes the saved text back to the input. |
| 136 | [chenxin13-cx/dsh-conversation-search](https://github.com/chenxin13-cx/dsh-conversation-search) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness 会话内搜索插件：搜索当前会话消息、筛选发送者并跳转原文。中文用户友好，local-only。 |
| 137 | [Cpt-Ryo/dsh-gemlatch](https://github.com/Cpt-Ryo/dsh-gemlatch) | 0 | 2026-12-18 | 2026-12-18 | Install-and-go GemLatch plugin for DeepSeek Harness: guided first-run setup, settings page, managed gateway/proxy/tunnel watchdog, doctor and Gemini delegate. |
| 138 | [crispy-A/dsh-megastructure-theme](https://github.com/crispy-A/dsh-megastructure-theme) | 0 | 2026-12-18 | 2026-12-18 | Megastructure art theme for DeepSeek Harness — a moss-covered lunar ring, cobalt ridges and a lichen-green valley. |
| 139 | [dafeiyytxp/dsh-xiaoyu-memory](https://github.com/dafeiyytxp/dsh-xiaoyu-memory) | 0 | 2026-12-18 | 2026-12-18 | 本地账号绑定的长期记忆插件：新会话自动记得你，更新不丢，完全由你控制 |
| 140 | [dalishuishou1528/dsh-continuous-dictation](https://github.com/dalishuishou1528/dsh-continuous-dictation) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: local voiceprint-gated continuous Chinese dictation with streaming preview and auto-send. |
| 141 | [davinwang/cross-review-plugin](https://github.com/davinwang/cross-review-plugin) | 0 | 2026-12-18 | 2026-12-18 | Cross-Review agent mode for DeepSeek Harness: independent read-only reviewer subagents examine the main agent's final answer until findings are resolved. |
| 142 | [Destoryer-001/strata-token-meter](https://github.com/Destoryer-001/strata-token-meter) | 0 | 2026-12-18 | 2026-12-18 | DSH 顶部实时 Token 状态栏：DeepSeek 云端与本地 Strata IQ3/IQ4 的速度、今日/周/月用量。Independent DSH token meter plugin. |
| 143 | [Dhlhyh/dsh-financial-paper-search](https://github.com/Dhlhyh/dsh-financial-paper-search) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin bundling the 金融论文搜索 skill for finance working-paper discovery, verification, deduplication, PDF checks and Chinese DOCX compilation. |
| 144 | [dsh-plugin-works/dsh-kv-guard](https://github.com/dsh-plugin-works/dsh-kv-guard) | 0 | 2026-12-18 | 2026-12-18 | Prompt-prefix guard for DeepSeek Harness: alerts when a plugin or dynamic system prompt busts the provider's KV cache. |
| 145 | [DX3906-0/dsh-completion-sound](https://github.com/DX3906-0/dsh-completion-sound) | 0 | 2026-12-18 | 2026-12-18 | DSH 任务提示音 · 完成上扬 / 报错低音 / 待处理双响，带 0–500% 调音台、试听与 Windows 通知。 |
| 146 | [Elgwia-dsh/dsh-cua-suite](https://github.com/Elgwia-dsh/dsh-cua-suite) | 0 | 2026-12-17 | 2026-12-18 | DeepSeek Harness 插件：Windows 本地 CUA 增强套件（cua_flow 确定性批量 UI 执行、本地 OCR 通道、提示精简、输出预算） |
| 147 | [erlingmijiang/dsh-llm-wiki-plus](https://github.com/erlingmijiang/dsh-llm-wiki-plus) | 0 | 2026-12-16 | 2026-12-18 | LLM Wiki Plus — 可配置 Profile 的本地知识库引擎：断言即真相、本体即闸门，图谱从断言中生长。 |
| 148 | [fanfyt/dsh-workspace-groups](https://github.com/fanfyt/dsh-workspace-groups) | 0 | 2026-12-18 | 2026-12-18 | Collapsible custom categories for DSH sidebar workspaces, with drag-and-drop assignment and Host-persisted state. |
| 149 | [Felix-F-G/dsh-workspace-download](https://github.com/Felix-F-G/dsh-workspace-download) | 0 | 2026-12-18 | 2026-12-18 | Download workspace files and folders from the DeepSeek Harness Web sidebar: single-file streaming downloads and streamed ZIP archives for directories. |
| 150 | [flipradar/resell-pro-claude-plugin](https://github.com/flipradar/resell-pro-claude-plugin) | 0 | 2026-09-11 | 2026-12-18 | Manage your Vinted shop with Resell Pro. Track sales, spot slow-moving listings and compare prices with similar items observed as sold. MCP server for Claude, ChatGPT, Cursor and Gemini CLI. |
| 151 | [FreeSuperSun/dsh-session-shelf](https://github.com/FreeSuperSun/dsh-session-shelf) | 0 | 2026-12-18 | 2026-12-18 | 会话架 · Session Shelf — 跨工作区汇总等待回复、运行中和未读会话的 DeepSeek Harness 侧栏插件。 |
| 152 | [ftjvts89t4-sys/dsh-vesper](https://github.com/ftjvts89t4-sys/dsh-vesper) | 0 | 2026-12-18 | 2026-12-18 | Vesper — prompt-layer workbench for DeepSeek Harness: persona injection, 15-layer kernel stack, 8-stage delivery pipeline, knowledge/skill libraries, findings report, campaign ledger. |
| 153 | [ftjvts89t4-sys/dsh-vesper-skills](https://github.com/ftjvts89t4-sys/dsh-vesper-skills) | 0 | 2026-12-18 | 2026-12-18 | Categorized skill library for Vesper (DSH prompt workbench): AboutSecurity skills (33 categories), reference data, general/redteam/pentest skill bundles. |
| 154 | [Fuqiuchangxian/dsh-stepgo-quota](https://github.com/Fuqiuchangxian/dsh-stepgo-quota) | 0 | 2026-12-18 | 2026-12-18 | Display real-time StepGo CLI API quota under the composer and in the sidebar footer of DeepSeek Harness. |
| 155 | [gbm777/dsh-bigmodel-quota](https://github.com/gbm777/dsh-bigmodel-quota) | 0 | 2026-12-17 | 2026-12-18 | DSH plugin: BigModel / 智谱 GLM Coding Plan quota pill in the composer |
| 156 | [gittuyn/dsh-xshell-bridge](https://github.com/gittuyn/dsh-xshell-bridge) | 0 | 2026-12-18 | 2026-12-18 | Compliant Windows Xshell 8 SSH &amp; bastion bridge for DeepSeek Harness (DSH) — native tools, AI safety review, Windows/DingTalk approvals, and standalone MCP server. |
| 157 | [glimmer-hey/deepseek-harness-version-notes](https://github.com/glimmer-hey/deepseek-harness-version-notes) | 0 | 2026-12-17 | 2026-12-18 | 常驻的当前版本说明入口：侧栏品牌行显示版本号，点开查看该版本的更新内容 |
| 158 | [go-kid/dsh-voice-wake](https://github.com/go-kid/dsh-voice-wake) | 0 | 2026-12-18 | 2026-12-18 | Always-on voice wake for DeepSeek Harness: TypeScript client plugin with composer toggle, local SenseVoice and pinyin wake matching. |
| 159 | [Goudan37/dsh-bash-alias](https://github.com/Goudan37/dsh-bash-alias) | 0 | 2026-12-17 | 2026-12-18 | Fix DeepSeek Harness \`Error: unknown tool "bash"\` — bash alias forwarding to dsh-ops ops_bash |
| 160 | [Guozifan7/dsh-hongyun-kaipan](https://github.com/Guozifan7/dsh-hongyun-kaipan) | 0 | 2026-12-18 | 2026-12-18 | 红运开盘 · 金牛涨停 — 为 DeepSeek Harness 制作的明暗双色皮肤，带红日金牛开屏与金色走势线。 |
| 161 | [hai9740/dsh-prompt-navigator](https://github.com/hai9740/dsh-prompt-navigator) | 0 | 2026-12-18 | 2026-12-18 | Prompt navigator for DeepSeek Harness: a clickable rail and searchable list of earlier prompts in the current conversation. |
| 162 | [haoenz/dsh-usage-prism](https://github.com/haoenz/dsh-usage-prism) | 0 | 2026-12-18 | 2026-12-18 | Local token usage analytics for DeepSeek Harness (DSH). Track costs, model performance, agent collaboration and activity trends with interactive dashboards. |
| 163 | [haoxuan662/dsh-session-migrate](https://github.com/haoxuan662/dsh-session-migrate) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness (DSH) session cross-workspace migration skill and Node.js tool |
| 164 | [happyJ2024/deepseek-plugin-desensitization](https://github.com/happyJ2024/deepseek-plugin-desensitization) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin for local-only submission redaction: the model sees stable codes while the code table stays on this computer. |
| 165 | [HiBer2007/dsh-exam](https://github.com/HiBer2007/dsh-exam) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: independent Mock exam Agent preset with dynamic blueprints, exam page, answer-query tools, and submission wake-ups. |
| 166 | [hnscdg/mst-tira-checkin-usage](https://github.com/hnscdg/mst-tira-checkin-usage) | 0 | 2026-12-18 | 2026-12-18 | DSH sidebar plugin: daily check-in, credit balances and model access for Trae, WorkBuddy, MiniMax Code and more. |
| 167 | [hongyuetianxiang/dsh-skylark](https://github.com/hongyuetianxiang/dsh-skylark) | 0 | 2026-12-18 | 2026-12-18 | 云雀 Skylark — DeepSeek Harness 的反射优先、结构化感知 Windows 桌面领航插件：UIA 快照 + 零 Token 快路径 + fail-closed 安全闸 |
| 168 | [hxu605082-del/dsh-session-lifeboat](https://github.com/hxu605082-del/dsh-session-lifeboat) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: workspace cleanup, session archiving, one-click old-session relay, and memory-pack handoff. Personal / non-commercial use. |
| 169 | [hy-0003/dsh-resume-latex](https://github.com/hy-0003/dsh-resume-latex) | 0 | 2026-12-18 | 2026-12-18 | Jianmo (简墨) — a Chinese LaTeX resume workbench for DeepSeek Harness with five templates, form editing, in-panel DSH chat, live PDF preview and source editing. Requires local XeLaTeX. |
| 170 | [iibyteCoder/dsh-plugins](https://github.com/iibyteCoder/dsh-plugins) | 0 | 2026-11-09 | 2026-12-18 | Personal DeepSeek Harness plugins |
| 171 | [ikunops/dsh-live-build](https://github.com/ikunops/dsh-live-build) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness Desktop plugin: a right-sidebar live build view — watches an HTML file and outlines the blocks that were added or changed after every edit. |
| 172 | [ikunops/dsh-live-html](https://github.com/ikunops/dsh-live-html) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness Desktop plugin: serve a workspace HTML file on loopback and open it in the sidebar browser — every edit auto-reloads, with a focus camera that follows the block being written. |
| 173 | [imlineking/dsh-deepseek-balance-hud](https://github.com/imlineking/dsh-deepseek-balance-hud) | 0 | 2026-12-18 | 2026-12-18 | Floating HUD widget for DSH Desktop showing your DeepSeek account balance (ru/en/zh). |
| 174 | [iswfa/dsh-connect-dumate-pro](https://github.com/iswfa/dsh-connect-dumate-pro) | 0 | 2026-12-18 | 2026-12-18 | 百度搭子 DuMate 接入 DeepSeek Harness：自动读取本机桌面端登录态、毛玻璃设置页、tools 转发与账号池。fork 自 danniod/dsh-connect-dumate（MIT），保留原作者署名。 |
| 175 | [iswfa/dsh-session-account-router](https://github.com/iswfa/dsh-session-account-router) | 0 | 2026-12-18 | 2026-12-18 | 为 DeepSeek Harness 的每个会话固定一个 WorkBuddy 账号：会话之间互不干扰，绑定后该会话所有请求串行走同一账号。依赖 dsh-connect-workbuddy，不修改它的任何代码。 |
| 176 | [iwixxx/dsh-experience-memory](https://github.com/iwixxx/dsh-experience-memory) | 0 | 2026-12-18 | 2026-12-18 | Experience Memory for DeepSeek Harness — search project lessons and submit new memories with approval via local MCP. |
| 177 | [jaysocn/dsh-focus-marks](https://github.com/jaysocn/dsh-focus-marks) | 0 | 2026-12-18 | 2026-12-18 | 随手标注 — DeepSeek Harness 会话划词高亮、旁注与笔记插件；支持左侧工作区/会话配色星级、跨会话定位和 7 天恢复记录。 |
| 178 | [Jeff-Kazzee/dsh-homepage](https://github.com/Jeff-Kazzee/dsh-homepage) | 0 | 2026-12-18 | 2026-12-18 | A live local Home panel for DeepSeek Harness: projects, sessions, real token telemetry, MCP connections, and a curatable RSS newsfeed. |
| 179 | [JiangFanGao/dsh-api-quota](https://github.com/JiangFanGao/dsh-api-quota) | 0 | 2026-12-17 | 2026-12-18 | ? DeepSeek Harness ?????????? API ?????,??????????????? |
| 180 | [jinlinhu77-maker/dsh-qinglan-skin](https://github.com/jinlinhu77-maker/dsh-qinglan-skin) | 0 | 2026-12-18 | 2026-12-18 | 青岚 · Mistveil — a pine-ink &amp; rice-paper theme and Christmas snowfall decorations for DeepSeek Harness Desktop |
| 181 | [jiuchen2026/dsh-desktop-suite](https://github.com/jiuchen2026/dsh-desktop-suite) | 0 | 2026-12-18 | 2026-12-18 | Windows desktop control suite for DeepSeek Harness: window enumerate, UIA tree, click/type/key/scroll/screenshot in one tool |
| 182 | [jjjdfy/dsh-voice-realtime](https://github.com/jjjdfy/dsh-voice-realtime) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness 的实时语音输入插件：边说边出字，静音断句后复核并自动发送。 |
| 183 | [JoelHuang-B/dsh-poe2brain-panel](https://github.com/JoelHuang-B/dsh-poe2brain-panel) | 0 | 2026-12-18 | 2026-12-18 | PoE2 面板 — DeepSeek Harness 侧栏插件：角色、构筑、做装与国服市集 |
| 184 | [Johnetordoff/osf-open](https://github.com/Johnetordoff/osf-open) | 0 | 2026-12-18 | 2026-12-18 | Independent OSF research toolkit: public search, registration–preprint comparison, MCP plugins, OpenOSF file client and research-provider add-on prototypes. |
| 185 | [joker-ryan/deepseek-harness-plugin-deepdiveheartbeat](https://github.com/joker-ryan/deepseek-harness-plugin-deepdiveheartbeat) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: a live heartbeat in the session title row plus a recent-request panel, with tool execution time excluded from model wait. |
| 186 | [joker-ryan/deepseek-harness-watchdogtimeout](https://github.com/joker-ryan/deepseek-harness-watchdogtimeout) | 0 | 2026-12-18 | 2026-12-18 | Per-model first-token and stream-idle deadlines for DeepSeek Harness model requests, with a settings page that shows which deadline each model actually uses. |
| 187 | [jtt0001/dsh-plugins](https://github.com/jtt0001/dsh-plugins) | 0 | 2026-12-18 | 2026-12-18 | Five DeepSeek Harness (dsh) plugins: interface motion, global search, activity board, session hover summary, conversation summary. |
| 188 | [junliu3/dsh-giants](https://github.com/junliu3/dsh-giants) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: 站在巨人的肩膀上 (Shoulders of Giants) — prior-art search across GitHub, Hacker News, Reddit, Bilibili, Product Hunt and more before you build anything. Ships the same 6-step method as a standalone skill. |
| 189 | [keinbk/egressgate](https://github.com/keinbk/egressgate) | 0 | 2026-12-08 | 2026-12-18 | EgressGate — infrastructure for a network of executors (people, agents, services): addressable routing, node coordination and a release gate; nothing leaves without a certificate. Инфраструктура сети исполнителей. |
| 190 | [Kerwin75631591/dsh-auto-continue-quota](https://github.com/Kerwin75631591/dsh-auto-continue-quota) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: auto-continue a task after an OpenCode Go quota window resets, only when the last turn ended because of quota or rate limiting. |
| 191 | [kevinvane/dsh-today-spend](https://github.com/kevinvane/dsh-today-spend) | 0 | 2026-12-16 | 2026-12-18 | DeepSeek Harness 插件：按北京时间统计模型调用花费，支持预算、缓存命中、峰谷拆分、会话归因与导出。 |
| 192 | [kohl7614/dsh-mobile-companion](https://github.com/kohl7614/dsh-mobile-companion) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness 的 iPhone 伴侣插件：固定 HTTPS 手机访问、扫码/配对登录、Web Push、ZCode 桌面只读页与保持唤醒。 |
| 193 | [Konata9/dsh-terminal-toggle](https://github.com/Konata9/dsh-terminal-toggle) | 0 | 2026-12-15 | 2026-12-18 | Toggle a floating terminal panel in DeepSeek Harness with Cmd/Ctrl+J: multiple tabs, split view, prewarm, and keyboard shortcuts. |
| 194 | [konxx/dsh-orchestra-research-skills](https://github.com/konxx/dsh-orchestra-research-skills) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin bundle: Orchestra Research's 98 AI research skills as one on-demand, searchable library. |
| 195 | [korwin86/dsh-clarity](https://github.com/korwin86/dsh-clarity) | 0 | 2026-12-18 | 2026-12-18 | Agreement-gate plugin for DeepSeek Harness: the agent proposes a plan and waits for your confirmation before touching files or running commands. |
| 196 | [Kyle-li-marshall/dsh-notion-knowledge](https://github.com/Kyle-li-marshall/dsh-notion-knowledge) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: save and append knowledge in Notion via the linked Notion connection. |
| 197 | [kyonjova/dsh-guards](https://github.com/kyonjova/dsh-guards) | 0 | 2026-12-18 | 2026-12-18 | Loop, stall, stop, reasoning-runaway, and no-finish runtime guards for DeepSeek Harness |
| 198 | [LaaaaHaaaa/dsh-auto-router](https://github.com/LaaaaHaaaa/dsh-auto-router) | 0 | 2026-12-17 | 2026-12-18 | DeepSeek Harness 插件：把多个渠道的同名模型合并成「Auto」分组，按你手动排定的优先级自动挑渠道，限额/鉴权失败或重试 3 次仍不通时自动切到下一个。 |
| 199 | [laoying-factory/dsh-bailian-token-plan-usage](https://github.com/laoying-factory/dsh-bailian-token-plan-usage) | 0 | 2026-12-18 | 2026-12-18 | 阿里云百炼 Token Plan 套餐用量小工具（DeepSeek Harness Web 插件） / Bailian Token Plan usage widget for DeepSeek Harness Web |
| 200 | [late-in-autumn/dsh-portable](https://github.com/late-in-autumn/dsh-portable) | 0 | 2026-12-18 | 2026-12-18 | Turn DeepSeek Harness vendor-agnostic |
| 201 | [late-in-autumn/execute-powershell-dsh](https://github.com/late-in-autumn/execute-powershell-dsh) | 0 | 2026-12-16 | 2026-12-18 | DeepSeek Harness plugin for better PowerShell handling on Windows. |
| 202 | [LeoGoat2004/dsh-memorax-qq-bridge](https://github.com/LeoGoat2004/dsh-memorax-qq-bridge) | 0 | 2026-12-18 | 2026-12-18 | A DeepSeek Harness plugin that binds each QQ group served by dsh-qqbot to its own MemoraX project through a project-scoped API key. |
| 203 | [leoxiaofei/dsh-zai-coding-plan](https://github.com/leoxiaofei/dsh-zai-coding-plan) | 0 | 2026-12-18 | 2026-12-18 | Zhipu GLM Coding Plan provider for DeepSeek Harness with quota tracking, a quota badge, and multi-account scheduling. |
| 204 | [Lewis973/dsh-ux-boost](https://github.com/Lewis973/dsh-ux-boost) | 0 | 2026-12-15 | 2026-12-18 | DSH 体验优化插件：全局约束提醒、侧栏置顶管理、会话永久删除、设置页折叠。需先安装 AnySearch 插件（@anysearch/anysearch-dsh）。 |
| 205 | [lfengfeng87-source/dsh-plugin-library](https://github.com/lfengfeng87-source/dsh-plugin-library) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness 实时插件库插件：聚合 awesome/npm/GitHub 三源插件索引，支持搜索、分类与安装命令 |
| 206 | [lg320531124/dsh-session-files](https://github.com/lg320531124/dsh-session-files) | 0 | 2026-12-18 | 2026-12-18 | Adds a Files row to the DSH Session panel Environment section for files explicitly delivered with present, opening them directly in the native sidebar preview. |
| 207 | [limbolb/dsh-content-library](https://github.com/limbolb/dsh-content-library) | 0 | 2026-12-17 | 2026-12-18 | A local-first content library reader for DeepSeek Harness: search, read, cite, and export Markdown entries. |
| 208 | [lingxiao-daniel/dsh-env-proxy](https://github.com/lingxiao-daniel/dsh-env-proxy) | 0 | 2026-12-18 | 2026-12-18 | Local reverse proxy for intranet test environments inside the DSH host process: untrusted self-signed certs, strict Origin allowlists, Secure cookies over http. |
| 209 | [linkpain/dsh-desktop-pilot](https://github.com/linkpain/dsh-desktop-pilot) | 0 | 2026-12-18 | 2026-12-18 | Voice-guided Windows desktop control for DeepSeek Harness with live screen checks, an on-page HUD and an emergency stop. |
| 210 | [Lino-min/dsh-better-conversations](https://github.com/Lino-min/dsh-better-conversations) | 0 | 2026-12-18 | 2026-12-18 | Better conversations for DeepSeek Harness — bookmark replies, quote them back into the composer, hide messages locally, and delete conversations from the sidebar. |
| 211 | [LMQ00/superagent-lite](https://github.com/LMQ00/superagent-lite) | 0 | 2026-11-20 | 2026-12-18 | DeepSeek Harness plugin: project-scoped router and isolated worker delegation with reviewed delivery |
| 212 | [LoveStudyXin/DSH-Swarm](https://github.com/LoveStudyXin/DSH-Swarm) | 0 | 2026-12-18 | 2026-12-18 | DSH Swarm · 蜂巢 \| Multi-agent collaboration for DeepSeek Harness, adapted from DSH Go. |
| 213 | [lovoke/dsh-cua-assist](https://github.com/lovoke/dsh-cua-assist) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness (DSH) plugin: /cua human fast-path for deterministic computer-use + cua_metrics (CUA / See-Now timing stats). 电脑操作快路径与耗时统计辅助插件。 |
| 214 | [LowProfile666/dsh-workbench](https://github.com/LowProfile666/dsh-workbench) | 0 | 2026-12-18 | 2026-12-18 | DSH工作台插件 |
| 215 | [Lubin-Github/dsh-tencent-ima](https://github.com/Lubin-Github/dsh-tencent-ima) | 0 | 2026-12-15 | 2026-12-18 | Tencent ima knowledge base, notes, file upload &amp; URL import for DeepSeek Harness: 11 agent tools, local full-text/optional vector search, rich Markdown/image/PDF/TXT previews. |
| 216 | [Lvxiongyi/dsh-rmb-cost](https://github.com/Lvxiongyi/dsh-rmb-cost) | 0 | 2026-12-17 | 2026-12-18 | 人民币费用估算 DSH 插件 · 作者 游小熊 · 每轮估算 / 分轮统计 / 点击跳转 |
| 217 | [lyb-java/dsh-credential-bridge](https://github.com/lyb-java/dsh-credential-bridge) | 0 | 2026-12-18 | 2026-12-18 | Credential bridge for DeepSeek Harness: native panel, approvals and audited usage-only credential tools backed by a local kp-broker. Passwords never reach the model. |
| 218 | [Lyuuu22222/dsh-restart](https://github.com/Lyuuu22222/dsh-restart) | 0 | 2026-12-18 | 2026-12-18 | 为 Windows 版 DeepSeek Harness 的「编辑」菜单右侧添加带确认的重启按钮。 |
| 219 | [mangerle/dsh-composer-quickbar](https://github.com/mangerle/dsh-composer-quickbar) | 0 | 2026-12-18 | 2026-12-18 | 一个 DeepSeek Harness 插件：将原生模型选择器移到输入框左侧，并在右侧提供可管理的快捷提示词。 |
| 220 | [maxlu0519/dsh-cross-session-search](https://github.com/maxlu0519/dsh-cross-session-search) | 0 | 2026-12-18 | 2026-12-18 | Cross-session content search plugin for DeepSeek Harness (DSH) with time, workspace, and result-limit filters. |
| 221 | [MeliodasYa/dsh-bola-guard](https://github.com/MeliodasYa/dsh-bola-guard) | 0 | 2026-12-18 | 2026-12-18 | Zero-token IDOR / Broken Object-Level Authorization (BOLA) auditor for Express, Next.js, Prisma, Django, FastAPI and SQLAlchemy: flags route handlers querying or mutating records by req.params.id / request path ID alone without userId/tenantId scoping or policy checks, plus a scoped-query generator. |
| 222 | [MeliodasYa/dsh-cmd-shield](https://github.com/MeliodasYa/dsh-cmd-shield) | 0 | 2026-12-18 | 2026-12-18 | Zero-token command &amp; shell injection auditor for JS/TS, Python, Ruby, PHP and Shell: flags child_process exec/execSync with interpolation, spawn({ shell:true }), os.system/os.popen, subprocess shell=True, PHP shell_exec/passthru, and unquoted shell vars, plus an argv-array execFile/subprocess rewriter. |
| 223 | [MeliodasYa/dsh-crlf-shield](https://github.com/MeliodasYa/dsh-crlf-shield) | 0 | 2026-12-18 | 2026-12-18 | Zero-token CRLF header, SMTP mail, Host header &amp; log forging auditor for JS/TS and Python: flags HTTP response splitting, unvalidated SMTP header fields, password-reset Host header poisoning, unescaped newline log forging, and raw CRLF header concatenation, plus a strict guard generator. |
| 224 | [MeliodasYa/dsh-csv-shield](https://github.com/MeliodasYa/dsh-csv-shield) | 0 | 2026-12-18 | 2026-12-18 | Zero-token CSV &amp; spreadsheet formula injection auditor for JS/TS and Python: flags unneutralized =/+/-/@ DDE formula triggers in CSV exports, naive comma joins without RFC 4180 quoting, whole-table RAM export buffers, and missing attachment/nosniff headers, plus a safe streaming CSV serializer generator. |
| 225 | [MeliodasYa/dsh-decompression-shield](https://github.com/MeliodasYa/dsh-decompression-shield) | 0 | 2026-12-18 | 2026-12-18 | Zero-token decompression bomb &amp; amplification DoS auditor for JS/TS and Python: flags unbounded zlib gunzipSync/decompress calls, streaming gunzip/brotli pipelines without byte budgets, zip archive extractors ignoring uncompressed sizes/ratios, HTTP clients with unbounded auto-decompression, and unguarded image pixel flood decoders, pl... |
| 226 | [MeliodasYa/dsh-flaky-doctor](https://github.com/MeliodasYa/dsh-flaky-doctor) | 0 | 2026-12-18 | 2026-12-18 | Zero-token flaky-test &amp; test-determinism auditor for JS/TS and Python test suites: flags fixed setTimeout/time.sleep waits, unseeded Math.random/random, wall-clock Date.now/datetime.now assertions, hardcoded test ports instead of port 0, live external HTTP calls, and leaked .only/fit markers, plus a harness generator. |
| 227 | [MeliodasYa/dsh-graphql-shield](https://github.com/MeliodasYa/dsh-graphql-shield) | 0 | 2026-12-18 | 2026-12-18 | Zero-token GraphQL DoS &amp; security auditor for Apollo, Yoga, GraphQL-js, Graphene and Strawberry: flags production introspection enabled, missing depth/cost/alias limits, unbounded array batching, N+1 queries inside resolvers without DataLoader, and raw error stack leaks, plus an AST guard generator. |
| 228 | [MeliodasYa/dsh-grpc-doctor](https://github.com/MeliodasYa/dsh-grpc-doctor) | 0 | 2026-12-18 | 2026-12-18 | Zero-token gRPC &amp; Protobuf contract auditor for .proto, JS/TS, Python and Go: flags enums missing 0 UNSPECIFIED defaults, deprecated proto2 required fields or commented-out fields lacking reserved tag guards, plaintext non-localhost channels, RPC calls without deadlines, and unbounded gRPC server frames, plus a proto3 &amp; deadline client generator. |
| 229 | [MeliodasYa/dsh-k8s-hardener](https://github.com/MeliodasYa/dsh-k8s-hardener) | 0 | 2026-12-18 | 2026-12-18 | Zero-token Kubernetes &amp; Compose workload security auditor: flags privileged containers, hostNetwork/hostPID/hostPath mounts, missing runAsNonRoot or allowPrivilegeEscalation:false, undropped Linux capabilities, missing CPU/memory limits, latest tags, and serviceAccount token mounts, plus a restricted manifest generator. |
| 230 | [MeliodasYa/dsh-lock-doctor](https://github.com/MeliodasYa/dsh-lock-doctor) | 0 | 2026-12-18 | 2026-12-18 | Zero-token distributed lock &amp; database deadlock auditor for JS/TS and Python: flags non-atomic Redis SETNX+EXPIRE pairs, plain DEL unlocks without Lua owner-token checks, external HTTP calls inside DB transactions, missing lock timeouts, and unsorted multi-ID locks, plus a fenced Lua lock generator. |
| 231 | [MeliodasYa/dsh-nosql-shield](https://github.com/MeliodasYa/dsh-nosql-shield) | 0 | 2026-12-18 | 2026-12-18 | Zero-token NoSQL, Redis Lua &amp; LDAP filter injection auditor for JS/TS and Python: flags uncoerced MongoDB operator objects, server-side JavaScript where clauses, concatenated Redis EVAL Lua scripts, unescaped RFC 4515 LDAP filters, and raw regex queries, plus a multi-sink sanitizer generator. |
| 232 | [MeliodasYa/dsh-pagination-doctor](https://github.com/MeliodasYa/dsh-pagination-doctor) | 0 | 2026-12-18 | 2026-12-18 | Zero-token API pagination, batch fan-out &amp; password-hash DoS auditor for JS/TS, Python and SQL: flags unclamped limit/take queries, deep OFFSET scans, non-deterministic timestamp ordering lacking tie-breakers, unbounded req.body array loops, and uncapped bcrypt/argon2 password bytes, plus a keyset cursor generator. |
| 233 | [MeliodasYa/dsh-pkce-guard](https://github.com/MeliodasYa/dsh-pkce-guard) | 0 | 2026-12-18 | 2026-12-18 | Zero-token OAuth 2.1 &amp; OIDC PKCE auditor: flags implicit URL tokens, missing or plain PKCE code_challenge, missing OAuth state CSRF checks, loose redirect_uri prefix/substring matches, and unverified base64-split ID token payloads, plus a S256 PKCE + HMAC state flow generator. |
| 234 | [MeliodasYa/dsh-sri-shield](https://github.com/MeliodasYa/dsh-sri-shield) | 0 | 2026-12-18 | 2026-12-18 | Zero-token frontend supply-chain &amp; cross-origin messaging auditor: flags third-party CDN scripts/styles missing Subresource Integrity (SRI), wildcard postMessage target origins, message listeners lacking e.origin validation, window.open tabnabbing, and untrusted dynamic script.src, plus an SRI &amp; origin guard generator. |
| 235 | [MeliodasYa/dsh-ssrf-guard](https://github.com/MeliodasYa/dsh-ssrf-guard) | 0 | 2026-12-18 | 2026-12-18 | Zero-token SSRF, cloud-metadata &amp; DNS-rebinding outbound request auditor for JS/TS and Python: flags user-controlled URLs passed to fetch/axios/http.get/requests/httpx/urlopen, redirect-following bypasses, non-HTTPS schemes, and unpinned DNS checks, plus a private-CIDR &amp; DNS-pinning safeFetch generator. |
| 236 | [MeliodasYa/dsh-template-shield](https://github.com/MeliodasYa/dsh-template-shield) | 0 | 2026-12-18 | 2026-12-18 | Zero-token SSTI, XXE &amp; raw HTML/DOM injection auditor for JS/TS, Python and Java: flags Jinja2/Mako/Nunjucks Template(userInput), autoescape=False, lxml/stdlib/Java XML parsers with external entities enabled, dangerouslySetInnerHTML, v-html, and EJS &lt;%- %&gt;, plus a safe parser &amp; sanitizer generator. |
| 237 | [MeliodasYa/dsh-terraform-hardener](https://github.com/MeliodasYa/dsh-terraform-hardener) | 0 | 2026-12-18 | 2026-12-18 | Zero-token Terraform &amp; OpenTofu HCL security auditor: flags 0.0.0.0/0 admin/DB ingress rules, IAM Action/Resource wildcard privileges, public S3/RDS/bucket exposure, unencrypted storage flags, and hardcoded credentials or non-sensitive secret variables, plus a hardened Terraform module generator. |
| 238 | [MeliodasYa/dsh-upload-shield](https://github.com/MeliodasYa/dsh-upload-shield) | 0 | 2026-12-18 | 2026-12-18 | Zero-token file upload security auditor for JS/TS and Python: flags spoofable client MIME checks without magic-byte verification, unbounded multipart sizes, raw originalname paths, uploads written inside public webroots, and public-read ACLs, plus a polyglot-safe magic-byte validator generator. |
| 239 | [MeliodasYa/dsh-websocket-shield](https://github.com/MeliodasYa/dsh-websocket-shield) | 0 | 2026-12-18 | 2026-12-18 | Zero-token WebSocket &amp; Socket.IO security auditor for JS/TS and Python: flags missing Upgrade Origin verification (CSWSH), unbounded maxPayload/max_size frames, auth tokens leaked in query strings, broadcasts ignoring bufferedAmount backpressure, and uncaught JSON.parse message handlers, plus a hardened WS gate generator. |
| 240 | [Melodyxu90/dsh-composer-auto-send](https://github.com/Melodyxu90/dsh-composer-auto-send) | 0 | 2026-12-18 | 2026-12-18 | Auto-send the DSH composer after voice input finishes writing the draft. Currently tested with Doubao Input Method; not tied to a specific shortcut. |
| 241 | [metal-huang/dsh-prompt-wit](https://github.com/metal-huang/dsh-prompt-wit) | 0 | 2026-12-13 | 2026-12-18 | 妙思 Prompt Wit — context-aware prompt completion plugin for DeepSeek Harness (DSH) |
| 242 | [MGHTprog/dsh-win-sysmon](https://github.com/MGHTprog/dsh-win-sysmon) | 0 | 2026-12-18 | 2026-12-18 | Windows system monitor in the DeepSeek Harness sidebar. |
| 243 | [misakadengdeng/DSH-Latent](https://github.com/misakadengdeng/DSH-Latent) | 0 | 2026-12-18 | 2026-12-18 | ✨ 显影（DSH Latent）：把你手头的东西交给它看看——它回你一句「这东西还能怎么用」，带原文出处和一张能试的小样。DeepSeek Harness 本地插件。 |
| 244 | [Moldur-Dev/dsh-uyghur-rtl](https://github.com/Moldur-Dev/dsh-uyghur-rtl) | 0 | 2026-12-17 | 2026-12-18 | RTL/LTR direction toggle for DeepSeek Harness conversation and composer text, with UKIJ CJK typography for Uyghur readers. |
| 245 | [Molikailoveu/dsh-collab-board](https://github.com/Molikailoveu/dsh-collab-board) | 0 | 2026-12-18 | 2026-12-18 | Read-only right-sidebar collaboration board for DSH parent-child agents: requirements and acceptance, version sync, subagent status, and blockers. |
| 246 | [Molikailoveu/dsh-delegation-guard](https://github.com/Molikailoveu/dsh-delegation-guard) | 0 | 2026-12-18 | 2026-12-18 | DSH plugin that enforces parent-child delegation at the tool boundary, requiring an explicit model and non-off reasoning effort. |
| 247 | [Molikailoveu/xianyu-im-assistant](https://github.com/Molikailoveu/xianyu-im-assistant) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin + local Chrome worker for Xianyu IM: AI drafts buyer replies, human confirms before sending. |
| 248 | [morning-start/dsh-git-graph](https://github.com/morning-start/dsh-git-graph) | 0 | 2026-12-18 | 2026-12-18 | Git 提交图可视化工具：输入本地 Git 仓库路径，可视化提交历史、分支与合并。 |
| 249 | [MorrisSun/dsh-ark-plan-usage](https://github.com/MorrisSun/dsh-ark-plan-usage) | 0 | 2026-12-18 | 2026-12-18 | 火山方舟助手：DSH 非官方轻量插件，在输入框下方显示方舟套餐额度、余额与重置节奏（仅火山模型显示） |
| 250 | [mozunking/dsh-memory-eight](https://github.com/mozunking/dsh-memory-eight) | 0 | 2026-12-18 | 2026-12-18 | Three-tier memory bundle for DeepSeek Harness: resident MEMORY.md injection, memory_overview / memory_search / memory_read tools and /memory command. Read-only at runtime, no network. |
| 251 | [Mswangzi/dsh-deepseek-balance](https://github.com/Mswangzi/dsh-deepseek-balance) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek balance and usage on the Windows DSH title bar |
| 252 | [Mswangzi/dsh-shangban-guliqu](https://github.com/Mswangzi/dsh-shangban-guliqu) | 0 | 2026-12-18 | 2026-12-18 | Workday Cheer - a Windows DSH titlebar plugin showing live daily earnings, time until off work, next public holiday and date. |
| 253 | [MT3166/dsh-plugins-update](https://github.com/MT3166/dsh-plugins-update) | 0 | 2026-12-18 | 2026-12-18 | Standalone DeepSeek Harness sidebar page to check and update installed registry plugins. |
| 254 | [mumu20030802/MUMU-DeepSeek-window-on-top](https://github.com/mumu20030802/MUMU-DeepSeek-window-on-top) | 0 | 2026-12-18 | 2026-12-18 | A Windows title-bar pin button for DeepSeek Harness - keeps the app above other windows. |
| 255 | [Namiyau/dsh-pixel-office](https://github.com/Namiyau/dsh-pixel-office) | 0 | 2026-12-18 | 2026-12-18 | Pixel-art office for DeepSeek Harness 0.3: fixed-pixel workspaces and sessions, DSH 0.3.0-rc.2 adaptation, small-stage room fitting and 24h idle subagent hiding. Based on Thunderunruly/agent-office (MIT). |
| 256 | [namlessqqq/dsh-task-preflight](https://github.com/namlessqqq/dsh-task-preflight) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: task-preflight skill + always-on pre-task capability scouting reminder (local skills/tools/MCP + external research) |
| 257 | [Nana7ki/dsh-first-ask-why](https://github.com/Nana7ki/dsh-first-ask-why) | 0 | 2026-12-18 | 2026-12-18 | Ask WHY before doing anything: a lightweight, zero-dependency DeepSeek Harness plugin that keeps your agent anchored to the original purpose. |
| 258 | [Nergous/dsh-redact-plugin](https://github.com/Nergous/dsh-redact-plugin) | 0 | 2026-12-17 | 2026-12-18 | DeepSeek Harness plugin: masks passwords, logins, tokens, API keys, private keys and IPs in model requests with reversible placeholders |
| 259 | [newz-max/dsh-prompt-polish-newz-max](https://github.com/newz-max/dsh-prompt-polish-newz-max) | 0 | 2026-12-17 | 2026-12-18 | DSH 输入框提示词优化插件：一键用默认模型改写草稿，模板可编辑。 |
| 260 | [Nimbleway/dsh-webrouter](https://github.com/Nimbleway/dsh-webrouter) | 0 | 2026-12-17 | 2026-12-18 | WebRouter search and public-page fetch for DeepSeek Harness |
| 261 | [niuniu668/dsh-subagent-board](https://github.com/niuniu668/dsh-subagent-board) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: Subagents conversation tab for agy/Codex/WorkBuddy model &amp; reasoning-effort switching and 4-provider quota monitoring. |
| 262 | [novv1/dsh-changed-file-context-menu](https://github.com/novv1/dsh-changed-file-context-menu) | 0 | 2026-12-18 | 2026-12-18 | DSH plugin: adds a right-click file menu, including Copy file path, to the changed-files capsule in DeepSeek Harness conversations. |
| 263 | [npaper2333/dsh-image-zoom](https://github.com/npaper2333/dsh-image-zoom) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness DSH 插件：增强官方图片预览 ImageLightbox，支持鼠标滚轮以指针位置居中缩放（100%-800%）、放大后拖动平移、双击复位与百分比提示。keywords: deepseek harness plugin, dsh plugin, image zoom, lightbox, wheel zoom |
| 264 | [OnlyReme/dsh-conv-folder](https://github.com/OnlyReme/dsh-conv-folder) | 0 | 2026-12-16 | 2026-12-18 | a plugin for Deepseek Harness |
| 265 | [ordframe/dsh-opencode-go-pulse](https://github.com/ordframe/dsh-opencode-go-pulse) | 0 | 2026-12-17 | 2026-12-18 | A calm, own-build OpenCode Go usage tracker for the DeepSeek Harness Web GUI: quota pill, reset countdowns, and local usage trend. |
| 266 | [orphiczhou/dsh-flow-engine](https://github.com/orphiczhou/dsh-flow-engine) | 0 | 2026-12-18 | 2026-12-18 | DSH 动态流程引擎插件：声明式 DAG 流程编排，每个 session 节点都是真实的 DSH 子会话；自带 vendored 确定性内核 flow-core（JSONL 账本 + hash 链、resume、预算守卫、人工门禁双通道）。 |
| 267 | [orphiczhou/dsh-harness-rsi](https://github.com/orphiczhou/dsh-harness-rsi) | 0 | 2026-12-18 | 2026-12-18 | DSH bundle plugin: Harness-style recursive harness self-improvement loop (propose -&gt; probe -&gt; compose -&gt; A/B verify -&gt; human-gated experience library) |
| 268 | [orphiczhou/dsh-mroute](https://github.com/orphiczhou/dsh-mroute) | 0 | 2026-11-20 | 2026-12-18 | DSH ???????????????(advisory-only):???????????????????????????????? |
| 269 | [orphiczhou/dsh-td-tweak](https://github.com/orphiczhou/dsh-td-tweak) | 0 | 2026-12-18 | 2026-12-18 | CSS-only tweak for the dsh-thoughtdag chat/map toggle pill in DeepSeek Harness: compact, pinned beside the app menu, always visible, auto-inverts over the open canvas. |
| 270 | [pdkst/dsh-connect-agentrouter](https://github.com/pdkst/dsh-connect-agentrouter) | 0 | 2026-12-15 | 2026-12-18 | 把 AgentRouter（agentrouter.org）接进 DeepSeek Harness：登录领每日额度、自动获取模型 Key，并注册成 LLM 供应商（请求失败自动重试 5 次）。 |
| 271 | [pengivy-yan/dsh-pdf-translate](https://github.com/pengivy-yan/dsh-pdf-translate) | 0 | 2026-12-18 | 2026-12-18 | DSH NEXT PDF 划词翻译插件，默认使用小牛翻译 |
| 272 | [peypey84/dsh-agens](https://github.com/peypey84/dsh-agens) | 0 | 2026-12-18 | 2026-12-18 | DSH 插件：通过 Agnes 在 DeepSeek Harness 中生成图片和视频。 |
| 273 | [peypey84/dsh-hotkey-screenshot](https://github.com/peypey84/dsh-hotkey-screenshot) | 0 | 2026-12-18 | 2026-12-18 | DSH Windows 快捷键截图与标注插件，快捷键触发并复制到剪贴板。 |
| 274 | [pinion05/dsh-3d-viewer](https://github.com/pinion05/dsh-3d-viewer) | 0 | 2026-12-18 | 2026-12-18 | 3D model viewer plugin for DeepSeek Harness — GLB, GLTF, OBJ, STL, PLY, FBX, DAE, 3MF, VOX, PCD, XYZ and 3DS files in the right Sidebar, rendered with three.js. |
| 275 | [Qthinoyy/dsh-dispatch](https://github.com/Qthinoyy/dsh-dispatch) | 0 | 2026-12-18 | 2026-12-18 | Greedy foreman: auditable, permission-safe dispatch across independent DeepSeek Harness conversations — queue, depends_on, approval cards, diagnostics, token stats, sidebar task board. |
| 276 | [ralphtchua/dsh-browser](https://github.com/ralphtchua/dsh-browser) | 0 | 2026-12-18 | 2026-12-18 | Browser automation for DeepSeek Harness. Watch Chrome work, take over a tab, approve sensitive actions, and test web apps at desktop and mobile sizes. |
| 277 | [Rayhuang648/dsh-computer-fast](https://github.com/Rayhuang648/dsh-computer-fast) | 0 | 2026-12-18 | 2026-12-18 | Fast Windows computer-use tools for DeepSeek Harness: UI Automation element actions, screenshots, and settle waits in ~100 ms (no screenshot loop). |
| 278 | [realpkuasule/dsh-session-id](https://github.com/realpkuasule/dsh-session-id) | 0 | 2026-08-17 | 2026-12-18 | 在 DeepSeek Harness 输入框下方显示当前会话编号，点击即可复制。 |
| 279 | [rewin123/dsh-memorix-pulse](https://github.com/rewin123/dsh-memorix-pulse) | 0 | 2026-12-18 | 2026-12-18 | Memorix-powered Memory system plugin for DeepSeek Harness: native panel, recall, capture and tools |
| 280 | [Rhine114514/dsh-local-password-gate](https://github.com/Rhine114514/dsh-local-password-gate) | 0 | 2026-12-18 | 2026-12-18 | Local entry-password lock for DeepSeek Harness with recovery question, idle auto-lock, and three-attempt cooldown. |
| 281 | [RowenPerez/dsh-inline-effort-slider](https://github.com/RowenPerez/dsh-inline-effort-slider) | 0 | 2026-12-18 | 2026-12-18 | A draggable reasoning-effort slider embedded in the DeepSeek Harness composer. |
| 282 | [ryanmovie/dsh-edge-gestures](https://github.com/ryanmovie/dsh-edge-gestures) | 0 | 2026-12-18 | 2026-12-18 | Mobile edge-swipe gestures for DSH sidebars with a switchable keyboard guard for session switches. |
| 283 | [SangonomiyaSomi/dsh-cot-cn-constraint](https://github.com/SangonomiyaSomi/dsh-cot-cn-constraint) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness 提示词中文约束插件：把提示词、动态注入的上下文、技能说明、工具说明替换为中文，提高模型思维链保持中文的概率 |
| 284 | [Sara-Chen111/dsh-uiux-reference](https://github.com/Sara-Chen111/dsh-uiux-reference) | 0 | 2026-12-18 | 2026-12-18 | UX｜UI 素材参考集 · 300 个可交互的网页设计示例与双语提示词，提供网页版和 DeepSeek Harness 插件。 \| UX/UI Reference Atlas · 300 interactive web design examples with prompts in Chinese and English, available online and in DeepSeek Harness. |
| 285 | [SeptMorning/dsh-alice-memory](https://github.com/SeptMorning/dsh-alice-memory) | 0 | 2026-12-18 | 2026-12-18 | Alice Memory: local, layered memory plugin for DeepSeek Harness (DSH), with global and project scopes, automatic turn curation, and idle consolidation. |
| 286 | [ShihaoYin-ui/dsh-welcome-antigravity](https://github.com/ShihaoYin-ui/dsh-welcome-antigravity) | 0 | 2026-12-18 | 2026-12-18 | A hand-written "Welcome to DeepSeek Harness" startup animation for DSH, featuring Alex Brush stroke-order calligraphy, flowing particles, and a whale reveal. |
| 287 | [siliconyouth/dsh-unified-profile-manager](https://github.com/siliconyouth/dsh-unified-profile-manager) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: keep several DSH profiles on one shared plugin set and shared settings, from a Profiles tab, an agent tool or the terminal. macOS, Linux, Windows; English and Chinese. |
| 288 | [simon-sua/dsh-reader](https://github.com/simon-sua/dsh-reader) | 0 | 2026-12-18 | 2026-12-18 | Reader — offline EPUB/PDF/document reader for DeepSeek Harness: full panel plus neutral Quick Look sidebar, and native Windows/macOS/Linux desktop apps. |
| 289 | [sitich857/dsh-workspace-session-manager](https://github.com/sitich857/dsh-workspace-session-manager) | 0 | 2026-12-18 | 2026-12-18 | Workspace &amp; Session Manager for DeepSeek Harness — workspaces, sessions, bulk archive/delete, and token usage cost estimates. |
| 290 | [sladerster/dsh-model-source-filter](https://github.com/sladerster/dsh-model-source-filter) | 0 | 2026-12-18 | 2026-12-18 | DSH plugin: hide unused model sources (providers) from the chat model picker and restore them anytime. Добавляет переключатели источников моделей в меню выбора модели DSH. |
| 291 | [Smart900zhang/dsh-mcp-adapter](https://github.com/Smart900zhang/dsh-mcp-adapter) | 0 | 2026-12-17 | 2026-12-18 | 支持项目级的MCP加载，MCP按需自动注册，失活自动注销；借鉴pi-mcp-adapter扩展实现的DSH插件，感谢pi-mcp-adapter的开源精神 |
| 292 | [Smazinge/dsh-quark-backup](https://github.com/Smazinge/dsh-quark-backup) | 0 | 2026-12-18 | 2026-12-18 | DSH backup plugin: Quark Cloud Drive via official Skill CLI |
| 293 | [snow-cht2026/dsh-finance-workbench](https://github.com/snow-cht2026/dsh-finance-workbench) | 0 | 2026-12-18 | 2026-12-18 | 金途工作台：通用求职工作台 DSH 插件（投递看板 / 简历自检 / 面试题库 / 联网搜岗 / JD AI 诊断），适用于各类行业 |
| 294 | [Sprinkler126/dsh-manuscript-desk](https://github.com/Sprinkler126/dsh-manuscript-desk) | 0 | 2026-12-15 | 2026-12-18 | Manuscript review workbench for DeepSeek Harness: Markdown vault, kanban board, reviewers, scheduled email organization and agent tools. |
| 295 | [st4awber/dsh-workspace-archive](https://github.com/st4awber/dsh-workspace-archive) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin bundle: a PTC-style agent preset that organizes every file into project folders inside the current workspace (no root clutter). Works with DSH Desktop and DSH Go (Android local import). |
| 296 | [Starsky-Z/dsh-deepseek-sidebar-chat](https://github.com/Starsky-Z/dsh-deepseek-sidebar-chat) | 0 | 2026-12-18 | 2026-12-18 | 在 DSH 右侧侧边栏中嵌入 DeepSeek 官网聊天 |
| 297 | [starvingarc/dsh-sleep-staging](https://github.com/starvingarc/dsh-sleep-staging) | 0 | 2026-12-18 | 2026-12-18 | Sleep EEG analysis plugin for DeepSeek Harness (dsh): quality checks, automatic staging, spectra and human review in the chat · 睡眠脑电分析插件 |
| 298 | [subingdz/dsh-tluo-memory](https://github.com/subingdz/dsh-tluo-memory) | 0 | 2026-12-01 | 2026-12-18 | Layered long-term memory plugin for DeepSeek Harness: automatic capture, cross-session consolidation, tiered recall, and owner-controlled memory. |
| 299 | [SupAngel1/SUP](https://github.com/SupAngel1/SUP) | 0 | 2026-12-18 | 2026-12-18 | 小马的仓库 |
| 300 | [T1113047/ds-saver-dsh](https://github.com/T1113047/ds-saver-dsh) | 0 | 2026-12-18 | 2026-12-18 | Context cost console, local RAG index, memory tree, and token panel for DeepSeek Harness (DSH) |
| 301 | [TAKAKI753-alone/raw-to-social](https://github.com/TAKAKI753-alone/raw-to-social) | 0 | 2026-12-18 | 2026-12-18 | Export selected large RAW photos to social-ready 2048 px sRGB JPEGs (camera-embedded JPEG, no Lightroom, no upload) for WeChat, Weibo, Xiaohongshu, Instagram and X. DSH skill plugin + SKILL.md bundle; Sony ARW tested. |
| 302 | [taosyntax/harness-plugins](https://github.com/taosyntax/harness-plugins) | 0 | 2026-12-17 | 2026-12-18 | Plugins for DeepSeek Harness (DSH) — dsh-performance: cross-session, per-model, per-turn latency, token and cache analytics. |
| 303 | [Tardis0829/dsh-agy-style](https://github.com/Tardis0829/dsh-agy-style) | 0 | 2026-12-18 | 2026-12-18 | Agy Style for DeepSeek Harness · 按提问回到原文，逐轮对比文件修改，跟进等待确认的会话。 |
| 304 | [TensuuAI/dsh-auto-harness](https://github.com/TensuuAI/dsh-auto-harness) | 0 | 2026-12-16 | 2026-12-18 | 一个自适应 Agent 运行时监督插件，通过会话分支探针检测指令遵循漂移，动态优化检测策略并主动干预风险。给马具加上自动刹车，让 Harness 逐步走向自动驾驶。From Harness to Autopilot. |
| 305 | [theHoleCityIsRain/okplayer-workshop](https://github.com/theHoleCityIsRain/okplayer-workshop) | 0 | 2026-12-18 | 2026-12-18 | Okplayer 工坊 · 在 DeepSeek Harness 侧边栏中制作、验证并上传 OkpPlugin 站点插件 / 支持 Okplayer Pro / TvBox |
| 306 | [Theta-n2/dsh-env-context](https://github.com/Theta-n2/dsh-env-context) | 0 | 2026-12-18 | 2026-12-18 | Linux-first DeepSeek Harness host plugin that refreshes a compact environment snapshot at startup and injects only task-relevant system, desktop, and toolchain facts. |
| 307 | [TokaiTeio150/dynamic-subagent-model-routing](https://github.com/TokaiTeio150/dynamic-subagent-model-routing) | 0 | 2026-12-18 | 2026-12-18 | Dynamic subagent routes for DeepSeek Harness: keep explicit model selection and dispatch authorization in sync with live LLM catalogs. |
| 308 | [txz1006/dsh-html-card](https://github.com/txz1006/dsh-html-card) | 0 | 2026-12-18 | 2026-12-18 | Adds an html_card tool that lets the model embed a rendered HTML card in the conversation, with a Copy image button. |
| 309 | [TyroKeki/dsh-agent-radar](https://github.com/TyroKeki/dsh-agent-radar) | 0 | 2026-12-18 | 2026-12-18 | DSH 插件｜Agent 雷达：实时查看当前 DSH Host 里正在工作的主 Agent 与子 Agent。 |
| 310 | [TyroKeki/dsh-session-studio](https://github.com/TyroKeki/dsh-session-studio) | 0 | 2026-12-18 | 2026-12-18 | DSH 插件｜新会话默认：默认权限、模型、推理等级、Agent Teams、思考语言与人格面具。 |
| 311 | [unknown3310v0/dsh-diagrams](https://github.com/unknown3310v0/dsh-diagrams) | 0 | 2026-12-08 | 2026-12-18 | Mermaid and PlantUML code-fence renderers for DSH chat with zoomable diagrams, source toggle, copy and download; standalone packages plus an aggregate bundle. |
| 312 | [unknown3310v0/nebula-markdown-editor](https://github.com/unknown3310v0/nebula-markdown-editor) | 0 | 2026-12-16 | 2026-12-18 | DSH sidebar Markdown editor ported from Nebula Portal and ZTE co-claw: live preview, citations, floating outline, fullscreen, image and PlantUML dialogs. |
| 313 | [Uplivel/dsh-c4d-mcp](https://github.com/Uplivel/dsh-c4d-mcp) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin and Cinema 4D 2024 bridge exposing live scene/render/Python control through MCP |
| 314 | [Uplivel/dsh-fcp-mcp](https://github.com/Uplivel/dsh-fcp-mcp) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin bridging Final Cut Pro to a managed MCP server (FCPXML, previews, live import) |
| 315 | [Uplivel/dsh-inspiration-repo](https://github.com/Uplivel/dsh-inspiration-repo) | 0 | 2026-12-18 | 2026-12-18 | 灵感仓库：DSH 左侧栏里的工程储存站，收录 DSH 插件、Blender 工程和其他本地项目。 |
| 316 | [Urbaniron618/dsh-inspiration-wall](https://github.com/Urbaniron618/dsh-inspiration-wall) | 0 | 2026-12-18 | 2026-12-18 | A local sticky-note wall plugin for DeepSeek Harness: capture fleeting ideas and turn them into complete prompts with one click. |
| 317 | [Uzushiroo/dsh-desktop-hyprland](https://github.com/Uzushiroo/dsh-desktop-hyprland) | 0 | 2026-12-17 | 2026-12-18 | Native Hyprland computer-use for DeepSeek Harness: window-targeted screenshots, pointer and keyboard input, per-app consent, verified Blender console execution, and a live desktop panel with a pause control. |
| 318 | [Valkyrie2233/dsh-real-endocrine](https://github.com/Valkyrie2233/dsh-real-endocrine) | 0 | 2026-12-18 | 2026-12-18 | 현실 생리학 기반 내분비계 모델링 DSH 플러그인: 28개 호르몬 주간 리듬과 월경 주기, 44종 섭취물 반감기 대사, 조건 유도 24종 질병, 한·영·중 패널(기본 한국어), 기본 꺼진 말투 프롬프트 주입 |
| 319 | [vector4wang/dsh-multirole-kanban](https://github.com/vector4wang/dsh-multirole-kanban) | 0 | 2026-12-18 | 2026-12-18 | dsh-multirole-kanban |
| 320 | [vector4wang/dsh-rd-agent-team](https://github.com/vector4wang/dsh-rd-agent-team) | 0 | 2026-12-18 | 2026-12-18 | dsh-rd-agent-team |
| 321 | [vector4wang/dsh-workspace-status-glow](https://github.com/vector4wang/dsh-workspace-status-glow) | 0 | 2026-12-18 | 2026-12-18 | dsh-workspace-status-glow |
| 322 | [w6022511/dsh-reply-suggestion](https://github.com/w6022511/dsh-reply-suggestion) | 0 | 2026-12-18 | 2026-12-18 | 给 DeepSeek Harness 的输入框加一句会看语境的「下一句推荐回复」：助手回答完成后，它先以 placeholder 出现；按 Tab 采纳到草稿，再自由编辑或发送 |
| 323 | [Wabby-Wabbo/coding-master](https://github.com/Wabby-Wabbo/coding-master) | 0 | 2026-12-18 | 2026-12-18 | DSH plugin that unifies discovery of modern coding tools and ships an adapted deepseek-claude-code-starter foundation. |
| 324 | [wandaiqiange/dsh-branchdock](https://github.com/wandaiqiange/dsh-branchdock) | 0 | 2026-12-18 | 2026-12-18 | Branch Dock — a compact Git dock for the DSH New Session screen: branch status, searchable one-click switching, read-only change diffs, and new worktrees. Never force-discards uncommitted changes; no model request. |
| 325 | [wang1ge/dsh-workspace-local](https://github.com/wang1ge/dsh-workspace-local) | 0 | 2026-12-09 | 2026-12-18 | Return to the DeepSeek Harness window when a turn ends or needs your answer, plus an opt-in bedtime power action once every session is idle. |
| 326 | [wangkun214/dsh-prompt-enhancer](https://github.com/wangkun214/dsh-prompt-enhancer) | 0 | 2026-12-18 | 2026-12-18 | Prompt enhancer plugin for DeepSeek Harness: an Enhance button beside the composer's model selector that rewrites the current draft into a clearer prompt. |
| 327 | [wangneo276-lgtm/lyricvideoai-mcp](https://github.com/wangneo276-lgtm/lyricvideoai-mcp) | 0 | 2026-12-18 | 2026-12-18 | Zero-auth remote MCP server &amp; Agent Skill for LyricVideo AI — .LRC/.SRT/.VTT/.ASS lyric sync, Suno &amp; Spotify Canvas presets. |
| 328 | [wangxichengwei/dsh-execution-atlas](https://github.com/wangxichengwei/dsh-execution-atlas) | 0 | 2026-12-18 | 2026-12-18 | Read-only task execution flow and execution graph for DeepSeek Harness: progress, duration estimates, advanced analysis and replay. |
| 329 | [wangxule/dsh-blender-anything](https://github.com/wangxule/dsh-blender-anything) | 0 | 2026-12-18 | 2026-12-18 | Reference-driven Blender modeling for DeepSeek Harness: turn videos, photos, and high-resolution stills into a reviewed scene plan, a Blender model, and comparison renders. |
| 330 | [waterii2020/dsh-style-adjust](https://github.com/waterii2020/dsh-style-adjust) | 0 | 2026-12-17 | 2026-12-18 | DSH width slider plugin |
| 331 | [wayblink/dsh-feishu-sync](https://github.com/wayblink/dsh-feishu-sync) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: sync Feishu group messages into local SQLite and browse/search them in a chat-style right-sidebar panel. |
| 332 | [wb1837975922-sys/dsh-handoff-card](https://github.com/wb1837975922-sys/dsh-handoff-card) | 0 | 2026-12-18 | 2026-12-18 | Workspace-local, evidence-aware task handoff cards for DeepSeek Harness agents. |
| 333 | [windfall33/dsh-artifact-keeper](https://github.com/windfall33/dsh-artifact-keeper) | 0 | 2026-12-18 | 2026-12-18 | Artifact Keeper for DeepSeek Harness: review and clean workspace scratch files, old projects, saved conversations and DSH caches with recoverable recycle bins. |
| 334 | [wkedong/dsh-connect-tokenhub](https://github.com/wkedong/dsh-connect-tokenhub) | 0 | 2026-12-18 | 2026-12-18 | 把腾讯云 TokenHub 接入 DeepSeek Harness：模型目录、免费体验规则与账号免费额度余量、连通性测试 |
| 335 | [wxp203/dsh-mimo-memory](https://github.com/wxp203/dsh-mimo-memory) | 0 | 2026-12-18 | 2026-12-18 | 面向 DeepSeek Harness 的独立长期记忆插件，仿照 \[XiaomiMiMo/MiMo-Code\](https://github.com/XiaomiMiMo/MiMo-Code) 的记忆架构：Markdown 分层记忆、SQLite FTS5/BM25 跨会话检索、MiMo 11 节会话检查点、上下文带回、Dream 记忆整合和 Distill 工作流提炼。 |
| 336 | [wxp203/dsh-permission-auto-default](https://github.com/wxp203/dsh-permission-auto-default) | 0 | 2026-12-18 | 2026-12-18 | DSH plugin that adds Auto review to the new-session default permission mode. |
| 337 | [wxp203/dsh-terminal-utf8](https://github.com/wxp203/dsh-terminal-utf8) | 0 | 2026-12-18 | 2026-12-18 | DSH plugin that makes every harness terminal use UTF-8 by default, so Python and other CLIs stop emitting GBK bytes. |
| 338 | [xiaciyiding24/dsh-viral-radar](https://github.com/xiaciyiding24/dsh-viral-radar) | 0 | 2026-12-18 | 2026-12-18 | Cross-platform viral content radar skill bundle for DeepSeek Harness (DSH). 全平台爆款内容监控雷达技能包。 |
| 339 | [xiehanlong834-gif/dsh-plugin-clm](https://github.com/xiehanlong834-gif/dsh-plugin-clm) | 0 | 2026-12-18 | 2026-12-18 | CLM for DeepSeek Harness. Keep working while earlier messages are summarized in the background. |
| 340 | [xindujt/dsh-plugin-luck-choice](https://github.com/xindujt/dsh-plugin-luck-choice) | 0 | 2026-12-18 | 2026-12-18 | Luck Choice: a 50/50 coin for decision hesitation, with AI dream reflection and a second confirmation draw. |
| 341 | [XingChenyu2008/dsh-course-replay-notes](https://github.com/XingChenyu2008/dsh-course-replay-notes) | 0 | 2026-12-18 | 2026-12-18 | DSH Desktop 课程回放整理插件：本地 OCR 分流、文字/视觉双模型提纲、课程方案与教室标志物一键生成 |
| 342 | [xinhun1994/dsh-browser-verify](https://github.com/xinhun1994/dsh-browser-verify) | 0 | 2026-12-18 | 2026-12-18 | 写完 web 工程代码后，直接操作真实浏览器做验证的 DSH 插件。  插件用 playwright-core + 本机 Chrome 驱动一个有头/无头浏览器，向模型注册 7 个 browser_* 工具： 打开页面、读页面结构、点击填写、截图、看 console/网络诊断，以及一个 一键验证 工具 （自动起 dev server → 打开 → 走交互步骤 → 校验期望 → 收集错误 → 截图 → 写 Markdown 报告） |
| 343 | [xinhun1994/dsh-claude-cli](https://github.com/xinhun1994/dsh-claude-cli) | 0 | 2026-12-18 | 2026-12-18 | 在 DSH 里把开发任务委派给本机 Claude Code CLI，并在会话页用一个事件流面板实时看它 在做什么：思考、工具调用、命令输出、最终结果；结果同时回传给主任务 |
| 344 | [xinhun1994/dsh-codegraph](https://github.com/xinhun1994/dsh-codegraph) | 0 | 2026-12-18 | 2026-12-18 | 本机 CodeGraph 接进 DSH |
| 345 | [xinhun1994/dsh-database-tools](https://github.com/xinhun1994/dsh-database-tools) | 0 | 2026-12-18 | 2026-12-18 | 数据库连接插件：让 AI 通过 db_* 工具连接 达梦（DM）、Oracle、MySQL、PostgreSQL、Redis， 执行 SQL 查询、DDL/DML 脚本与 Redis 命令；同时在 DSH Web 侧栏提供一个面板，用来维护连接、测试连通性、 手写 SQL 并直接看结果表格。 |
| 346 | [xinhun1994/dsh-plugin-groups](https://github.com/xinhun1994/dsh-plugin-groups) | 0 | 2026-12-18 | 2026-12-18 | 把侧边栏里各个插件自己的面板入口收进一个父级节点「我的插件」：父级行只占一行， 点它会在侧栏右侧弹出浮层列出这些入口，选中后打开对应面板。 |
| 347 | [xinhun1994/dsh-session-notify](https://github.com/xinhun1994/dsh-session-notify) | 0 | 2026-12-18 | 2026-12-18 | 会话（Session）需要你出手的时候，用两种方式提醒你：应用内右侧弹窗，以及 Windows 系统通知（任务栏右下角 / 通知中心） |
| 348 | [xinhun1994/dsh-ui-customizer](https://github.com/xinhun1994/dsh-ui-customizer) | 0 | 2026-12-18 | 2026-12-18 | 界面定制：给 DSH Web 侧栏加一个「界面定制」入口，用来更换界面的背景颜色、上传并设置背景图片、修改页面标题、按最近任务时间排列工作区。设置保存在本机，刷新、重开浏览器、重启 DSH 后都生效 |
| 349 | [xjx2003/dsh-conversation-workbench](https://github.com/xjx2003/dsh-conversation-workbench) | 0 | 2026-12-18 | 2026-12-18 | Safely move conversations between workspaces or Ungrouped and permanently delete archived conversations in DeepSeek Harness. |
| 350 | [xunyueing/deepseek-cat-ledger](https://github.com/xunyueing/deepseek-cat-ledger) | 0 | 2026-12-18 | 2026-12-18 | Deepseek小猫记账本：会扭动的梨形奶猫，自动记录 DeepSeek 花费。 |
| 351 | [xyx-cmd-maker/dsh-web-tune](https://github.com/xyx-cmd-maker/dsh-web-tune) | 0 | 2026-10-22 | 2026-12-18 | DeepSeek Harness bundle: pins dsh-free-search to its auto engine pool, and keeps the web seam on the shipped search and fetch providers so dsh-tinyfish does not take both over. |
| 352 | [xyzisme/dsh-attention-card](https://github.com/xyzisme/dsh-attention-card) | 0 | 2026-12-16 | 2026-12-18 | DeepSeek Harness 桌面审批提醒 \| Review approvals and answer questions in a Windows always-on-top popup with sound alerts. |
| 353 | [yangxin9003/dsh-git](https://github.com/yangxin9003/dsh-git) | 0 | 2026-12-17 | 2026-12-18 | A Git workspace tab for DeepSeek Harness — branches, changed files, staging, commits, character-level diffs and previews. |
| 354 | [yeqing17/dsh-workspace-treeworks](https://github.com/yeqing17/dsh-workspace-treeworks) | 0 | 2026-12-14 | 2026-12-18 | DeepSeek Harness (DSH) 插件：用分类树整理侧边栏工作区，支持拖拽排序、归档筛选、原生右键菜单、分类颜色样式和 JSON 导入导出。 |
| 355 | [yinuowuthu/dsh-tsinghua-ui](https://github.com/yinuowuthu/dsh-tsinghua-ui) | 0 | 2026-12-18 | 2026-12-18 | Tsinghua University visual theme plugin for DeepSeek Harness: four-season scenes, seasonal ambience, serif typography, and a live appearance panel. |
| 356 | [yisiqi/dsh-theme-chatgpt](https://github.com/yisiqi/dsh-theme-chatgpt) | 0 | 2026-12-18 | 2026-12-18 | ChatGPT-style two-tier sidebar theme for DeepSeek Harness |
| 357 | [YKONGCO/dsh-remote-ssh](https://github.com/YKONGCO/dsh-remote-ssh) | 0 | 2026-12-17 | 2026-12-18 | Remote SSH plugin for DeepSeek Harness: permission-controlled remote server access for AI agents over MCP and SSH |
| 358 | [yotasama/dsh-chat-slim](https://github.com/yotasama/dsh-chat-slim) | 0 | 2026-12-17 | 2026-12-18 | A host plugin for DeepSeek Harness (DSH) that makes long chat histories smaller to transfer, faster to load, and easier to read. |
| 359 | [You-guess110/dsh-api-balance-bar](https://github.com/You-guess110/dsh-api-balance-bar) | 0 | 2026-12-18 | 2026-12-18 | Unofficial DeepSeek Harness plugin: official DeepSeek API balance in a bottom bar, with an optional session-completion chime. |
| 360 | [YuanEase-Labs/dsh-teamspace](https://github.com/YuanEase-Labs/dsh-teamspace) | 0 | 2026-12-18 | 2026-12-18 | A shared library, innovation workshop and issue board inside DeepSeek Harness. Pair on your LAN, keep chats on your device. · 内网协作插件 |
| 361 | [yuduok/dsh-qq-memory](https://github.com/yuduok/dsh-qq-memory) | 0 | 2026-12-18 | 2026-12-18 | Give your QQ bot long-term group memory with DeepSeek Harness: local SQLite, automatic extraction, recall injection, and a visual memory panel. |
| 362 | [yuexi0107/dsh-christmas-snowscape](https://github.com/yuexi0107/dsh-christmas-snowscape) | 0 | 2026-12-18 | 2026-12-18 | A quiet Christmas night for DeepSeek Harness: layered snowfall and a slowly turning tree of starlight. |
| 363 | [yujinruiicu/dsh-restart](https://github.com/yujinruiicu/dsh-restart) | 0 | 2026-12-18 | 2026-12-18 | Restart DeepSeek Harness from the composer, a command, or the agent tool. |
| 364 | [yuzhoufw86/dsh-skill-evolve](https://github.com/yuzhoufw86/dsh-skill-evolve) | 0 | 2026-12-18 | 2026-12-18 | Self-evolving skills for DeepSeek Harness: reviewed SKILL.md updates with backups, rollback, budgets and reversible curation. |
| 365 | [zer0-lyz/connector-suite-dsh-releases](https://github.com/zer0-lyz/connector-suite-dsh-releases) | 0 | 2026-12-13 | 2026-12-18 | Connector Suite DSH distribution and release information |
| 366 | [Zewei-Ma/dsh-sql](https://github.com/Zewei-Ma/dsh-sql) | 0 | 2026-12-18 | 2026-12-18 | Query SQLite, MySQL, and PostgreSQL from DeepSeek Harness, with read-only defaults and approval-gated writes. |
| 367 | [zhangsan1036/dsh-kbot-connect](https://github.com/zhangsan1036/dsh-kbot-connect) | 0 | 2026-12-18 | 2026-12-18 | Kbot as an LLM provider for DSH, with a loopback OpenAI-compatible endpoint |
| 368 | [zhaoguoqiang-hub/dsh-novel-anchor](https://github.com/zhaoguoqiang-hub/dsh-novel-anchor) | 0 | 2026-12-18 | 2026-12-18 | 锚点 · DSH 写作面板：题材、世界、人物、写法设定与作品页 |
| 369 | [zjh19921008/dsh-model-favorites](https://github.com/zjh19921008/dsh-model-favorites) | 0 | 2026-12-18 | 2026-12-18 | DeepSeek Harness plugin: star favorite models and pin them at the top of the composer model picker. |
| 370 | [zuishengmengsi2026/dsh-native-vision](https://github.com/zuishengmengsi2026/dsh-native-vision) | 0 | 2026-12-18 | 2026-12-18 | Give text-only models native vision in DeepSeek Harness |
| 371 | [zxycy/dsh-default-session-folders](https://github.com/zxycy/dsh-default-session-folders) | 0 | 2026-12-18 | 2026-12-18 | 为 DeepSeek Harness 默认工作区里的每个新会话创建独立的日期文件夹，并在会话主题生成后自动改为「日期-主题」名称。 |
| 372 | [zz1115682997-maker/dsh-scroll-button-side](https://github.com/zz1115682997-maker/dsh-scroll-button-side) | 0 | 2026-12-18 | 2026-12-18 | A small DeepSeek Harness client plugin that moves the chat Back to bottom button into the right gutter so it no longer covers message text. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- AiLi1337/dsh-context-length
- AiLi1337/dsh-plugin-library-search
- bruc3van/dsmatrix
- Chen-YiY/dsh-app
- CuillaUI/dsh-download-progress
- czwjss/feishu-bot-im
- dly-collab/dsh-dongleya
- dong-victor/dsh-subagent-readonly
- dshfast/dshfast
- eddiez529/work-charter-dsh
- fongap-labs/delta
- G57651/dsh-one-click-restart
- Guuu16/dsh-remote
- HoaXQuill/clear-ui
- HoaXQuill/dsh-thinking-review
- jkzing/dsh-session-profiler
- kui123456789/dsh-codex-workflow
- la-sandrone/dsh-taller-y-relojeria-de-sandrone
- lidaiyue/dsh-workbuddy
- LMQ00/dsh-method
- LMQ00/dsh-prompt-polish
- LMQ00/dsh-spec-mode
- Mingxi2077/dsh-go-starry-catgirl
- Nanfeng0108/dsh-xhs-batch-studio
- qiyeren/dsh-eac-popup
- smileByLmy/dsh-auto-router
- SongChengMing1/dsh-news
- sublatesublate-design/deepseek-whale-pet
- sublatesublate-design/dsh-doctor-windows
- TaiYiang/dsh-plugins
- v587d/dsh-anysearch-refs
- v587d/dsh-icons-viewer
- v587d/dsh-LLM-quotes
- v587d/dsh-multimodal-skill
- v587d/dsh-search-first
- yousj666/dsh-audio-converter
- ZK-Andy/dsh-continual-evolve
