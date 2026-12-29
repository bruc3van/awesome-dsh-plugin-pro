# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-29**
- 快照日期 / Snapshot date: **2026-12-28 (UTC)**
- 待审核 / Pending: **1**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **0**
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
| 1 | [Pondsi/renyu](https://github.com/Pondsi/renyu) | 0 | 2026-12-22 | 2026-12-29 | 人语 (renyu): an output-contract gate that makes AI-delivered text read like a person wrote it — chat replies, code comments, and Markdown/Word/PPT/PDF/Excel prose. Zero config, bounded repair, safety rules never waived. WArmy core + dsh plugin. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- （无 / none）
