# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-10**
- 快照日期 / Snapshot date: **2026-12-09 (UTC)**
- 待审核 / Pending: **1**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **17**
- 改名/身份待复核 / Renames pending review: **20**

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
## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `2151649856sjs-create/joycode-proxy` → `jin-shuo/joycode-proxy` — owner changed — transfer needs review
- `2151649856sjs-create/qoder-proxy` → `jin-shuo/qoder-proxy` — owner changed — transfer needs review
- `dkjsiogu/dsh-file-path` → `dkjsiogu-lab/dsh-file-path` — owner changed — transfer needs review
- `dkjsiogu/dsh-path-browser` → `dkjsiogu-lab/dsh-path-browser` — owner changed — transfer needs review
- `huiliyi37/dsh-tianshu-tui` → `Primordial-Order/dsh-tianshu-tui` — owner changed — transfer needs review
- `Manbaout-08/dsh-purge` → `Jackson-118/dsh-purge` — owner changed — transfer needs review
- `mux9056-bot/dsh-theme` → `xiabanxueai/dsh-theme` — owner changed — transfer needs review
- `william-jin-cmu/dsh-artifact` → `williamjinq/dsh-artifact` — owner changed — transfer needs review
- `william-jin-cmu/dsh-companion` → `williamjinq/dsh-companion` — owner changed — transfer needs review
- `william-jin-cmu/dsh-evolve` → `williamjinq/dsh-evolve` — owner changed — transfer needs review
- `william-jin-cmu/dsh-global-launcher` → `williamjinq/dsh-global-launcher` — owner changed — transfer needs review
- `william-jin-cmu/dsh-native-runtimes` → `williamjinq/dsh-native-runtimes` — owner changed — transfer needs review
- `william-jin-cmu/dsh-screen` → `williamjinq/dsh-screen` — owner changed — transfer needs review
- `william-jin-cmu/dsh-stickers` → `williamjinq/dsh-stickers` — owner changed — transfer needs review
- `william-jin-cmu/dsh-vision` → `williamjinq/dsh-vision` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `william-jin-cmu/cetus` → `williamjinq/cetus` — owner changed — transfer needs review
- `Mvyvn/dsh-desktop-notify` → `YunAxis/dsh-desktop-notify` — owner changed — transfer needs review
- `qianyu0620/Privacy-Compliance-Checker` → `qianyu0620/Privacy-Policy-Checker` — rename detected, but no stored reference found — check manually
- `Smazinge/dsh-baidu-backup` — identity change: repository id 1478648973 → 1487898306 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [Rad-Weed/dsh-cua-driver](https://github.com/Rad-Weed/dsh-cua-driver) | 0 | 2026-12-08 | 2026-12-10 | Cua Driver computer-use plugin for DeepSeek Harness: 25 tools, element-first addressing, background-first input, CDP browser route. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- alibaba/loongsuite-pilot
- curo22/dsh-wb400-guard
- flywalker68/dsh-memory-keeper
- hyhmrright/brooks-lint
- jcaiagent7143-ui/linkdigest-mcp
- Meredith2328/dsh-sidebar-mode
- Meredith2328/dsh-sticky-note
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- QiuXu-Tech/memex
- Sakayorilove/dsh-laurel
- sluminositys/dsh-artifactloop
- wednesday-solutions/chime-scheduler
- xiaojiuop/dsh-wallpaper-studio
- zilliztech/memsearch
- zrk222/code-factory
