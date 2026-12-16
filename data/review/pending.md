# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-16**
- 快照日期 / Snapshot date: **2026-12-15 (UTC)**
- 待审核 / Pending: **0**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **18**
- Star 异常增长 / Star-growth alerts: **13** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **17**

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

对比上一份快照 **2026-12-14** / vs previous snapshot **2026-12-14**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **13**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [BotHarness/DeepSeekBot](https://github.com/BotHarness/DeepSeekBot) | 待审 / pending | 1110 | — | 83 | 89d | 待审高星 | 核准即榜 #34 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 98569 | +532 | 2855 | 81d | 日增百星 | 日增 +532★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 9808 | +282 | 141 | 120d | 日增百星 | 日增 +282★ |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 14014 | +196 | 1522 | 1120d | 日增百星 | 日增 +196★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 112310 | +145 | 12611 | 230d | 日增百星 | 日增 +145★；已不进榜单 |
| ⚠️ [dsh-market/dsh-market](https://github.com/dsh-market/dsh-market) | 已核准 / approved | 14803 | +132 | 583 | 122d | 日增百星 | 日增 +132★；已不进榜单 |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 78176 | +104 | 2852 | 447d | 日增百星 | 日增 +104★；已不进榜单 |
| ⚠️ [alchaincyf/nuwa-skill](https://github.com/alchaincyf/nuwa-skill) | 已核准 / approved | 40496 | +103 | 5102 | 253d | 日增百星 | 日增 +103★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 19945 | +103 | 2001 | 217d | 日增百星 | 日增 +103★；已不进榜单 |
| ⚠️ [helloHub1212/dsh-windows-mcp](https://github.com/helloHub1212/dsh-windows-mcp) | 已核准 / approved | 3761 | +103 | 25 | 64d | 日增百星 | 日增 +103★；★/fork 150.4；已不进榜单 |
| ⚠️ [Devin-AXIS/iPolloWork](https://github.com/Devin-AXIS/iPolloWork) | 已核准 / approved | 7510 | -106 | 1113 | 476d | 单日大幅掉星 | 单日 -106★，疑似批量清号回收（此前或为刷星）；已不进榜单 |
| ⚠️ [bowenliang123/dsh-context](https://github.com/bowenliang123/dsh-context) | 已核准 / approved | 5615 | -177 | 271 | 122d | 单日大幅掉星 | 单日 -177★，疑似批量清号回收（此前或为刷星） |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 19957 | -719 | 694 | 123d | 单日大幅掉星 | 单日 -719★，疑似批量清号回收（此前或为刷星）；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `decarbonizedglucose/dsh-memory-note` → `caelum-z/dsh-memory-note` — owner changed — transfer needs review
- `nsswkj/dsh-typewriter-blip` → `NyachiQWQ/dsh-typewriter-blip` — owner changed — transfer needs review
- `1095314734/dsh-qq-notice` → `Qian0318/dsh-qq-notice` — owner changed — transfer needs review
- `zhuanglaihong/dsh-hydrosystem` → `iHeadWater/dsh-hydrosystem` — owner changed — transfer needs review
- `libertywing/endless-math-physics` → `endless-frontic/endless-math-physics` — owner changed — transfer needs review
- `libertywing/endless-memory` → `endless-frontic/endless-memory` — owner changed — transfer needs review
- `vibeinging/dsh-neigong` → `neigong-ai/dsh-neigong` — owner changed — transfer needs review
- `haven-hvn/openfilebot` → `openfilebot/openfilebot` — owner changed — transfer needs review
- `gc233402-blip/dsh-pec-cg` → `CG-2334/dsh-pec-cg` — owner changed — transfer needs review
- `dawangjiaowolaixunshan-dot/dsh-image-video-canvas-bslab` → `bslab-cn/dsh-image-video-canvas-bslab` — owner changed — transfer needs review
- `dawangjiaowolaixunshan-dot/dsh-compact-preview-bslab` → `bslab-cn/dsh-compact-preview-bslab` — owner changed — transfer needs review
- `xieshzai233/dsh-focus-break` → `xiezai-777/dsh-focus-break` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `libertywing/endless-plugins` → `endless-frontic/endless-plugins` — owner changed — transfer needs review
- `dawangjiaowolaixunshan-dot/dsh-go-effort` → `bslab-cn/dsh-quota-gemini-bslab` — owner changed — transfer needs review
- `dawangjiaowolaixunshan-dot/dsh-quota-gemini-bslab` → `bslab-cn/dsh-quota-gemini-bslab` — owner changed — transfer needs review
- `MWDLH/kaleidosec-dsh` — identity change: repository id 1492384045 → 1496100945 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |


## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- alibaba/loongsuite-pilot
- curo22/dsh-wb400-guard
- flywalker68/dsh-memory-keeper
- GeoSyntax/dsh-plugin-time-machine
- hyhmrright/brooks-lint
- JAKE1266/dsh-doubao-ui
- JAKE1266/dsh-kimi-ui
- JAKE1266/dsh-nailong-ui
- jcaiagent7143-ui/linkdigest-mcp
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- QiuXu-Tech/memex
- Sakayorilove/dsh-laurel
- sluminositys/dsh-artifactloop
- wednesday-solutions/chime-scheduler
- zilliztech/memsearch
- zrk222/code-factory
