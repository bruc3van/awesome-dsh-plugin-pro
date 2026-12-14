# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-14**
- 快照日期 / Snapshot date: **2026-12-13 (UTC)**
- 待审核 / Pending: **14**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **18**
- Star 异常增长 / Star-growth alerts: **4** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **15**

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

对比上一份快照 **2026-12-12** / vs previous snapshot **2026-12-12**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **4**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) | 待审 / pending | 1529 | — | 140 | 25d | 待审高星 | 核准即榜 #23 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 97735 | +348 | 2826 | 79d | 日增百星 | 日增 +348★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20506 | +285 | 713 | 121d | 日增百星 | 日增 +285★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 13663 | +163 | 1488 | 1118d | 日增百星 | 日增 +163★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `imaused/dsh-kb-lite` → `gmzybzc/dsh-kb-lite` — owner changed — transfer needs review
- `imaused/dsh-mcp-bridge` → `gmzybzc/dsh-mcp-bridge` — owner changed — transfer needs review
- `imaused/dsh-memory-archiver` → `gmzybzc/dsh-memory-archiver` — owner changed — transfer needs review
- `lifenrir/dsh-external-task-context` → `Zero-chixu/dsh-external-task-context` — owner changed — transfer needs review
- `lifenrir/dsh-selection-quote` → `Zero-chixu/dsh-selection-quote` — owner changed — transfer needs review
- `lifenrir/dsh-video-preview` → `Zero-chixu/dsh-video-preview` — owner changed — transfer needs review
- `menglian001/dsh-token-usage` → `shuhe-ya/dsh-token-usage` — owner changed — transfer needs review
- `yixin2021/dsh-skill-manager` → `xintrace/dsh-skill-manager` — owner changed — transfer needs review
- `zackhng/dsh-token-speed-pill` → `mad-rat-lab/dsh-token-speed-pill` — owner changed — transfer needs review
- `aeroflot2021/dsh-chat-cleanup` → `Sonnet360/dsh-chat-cleanup` — owner changed — transfer needs review
- `Aeroflot2021/dsh-market-ru` → `Sonnet360/dsh-market-ru` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `zackhng/dsh-claude-overrides` → `mad-rat-lab/dsh-claude-overrides` — owner changed — transfer needs review
- `dshfast/dshfast` — identity change: repository id 1490419331 → 1493759006 under the same slug — approval needs review
- `yuchen-wj/dsh-auto-answer` — identity change: repository id 1491748726 → 1494488355 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [zhiyuanvision-lang/ai-humanizer-chinese-rewrite-plaintone](https://github.com/zhiyuanvision-lang/ai-humanizer-chinese-rewrite-plaintone) | 0 | 2026-12-13 | 2026-12-13 | AI humanizer and Chinese rewrite: flag sentences with machine-written patterns in Chinese text, say why, rewrite only those while numbers, quotes and names are checked, and export Word with tracked changes. Detection runs on your computer. |
| 2 | [zhiyuanvision-lang/citation-reference-checker-citeproof](https://github.com/zhiyuanvision-lang/citation-reference-checker-citeproof) | 0 | 2026-12-13 | 2026-12-13 | Citation and reference checker: look up every reference in Crossref, OpenAlex and Semantic Scholar, match DOI, title, authors and year, and flag retracted, missing or wrong references. Your manuscript is parsed locally. |
| 3 | [zhiyuanvision-lang/exam-paper-quiz-builder-exampress](https://github.com/zhiyuanvision-lang/exam-paper-quiz-builder-exampress) | 0 | 2026-12-13 | 2026-12-13 | Exam paper maker and quiz builder: pick questions from your own bank by topic and difficulty, lay them out as an A3 two-column Word paper with binding line and page numbers, plus answer page and blueprint table. Runs on your computer. |
| 4 | [zhiyuanvision-lang/gongwen-official-document-format-redmast](https://github.com/zhiyuanvision-lang/gongwen-official-document-format-redmast) | 0 | 2026-12-13 | 2026-12-13 | Official document format and gongwen check: turn a Markdown or Word draft into the GB/T 9704 layout with masthead, document number, imprint and page numbers, or check an existing .docx clause by clause. Files are parsed locally. |
| 5 | [zhiyuanvision-lang/grade-analysis-student-comments-gradenote](https://github.com/zhiyuanvision-lang/grade-analysis-student-comments-gradenote) | 0 | 2026-12-13 | 2026-12-13 | Grade analysis and student comments: import a class score sheet, get averages, pass rates, score bands and progress, and draft an end-of-term comment for each student from your keywords. Stats stay local; your model never sees names. |
| 6 | [zhiyuanvision-lang/invoice-duplicate-expense-report-invosift](https://github.com/zhiyuanvision-lang/invoice-duplicate-expense-report-invosift) | 0 | 2026-12-13 | 2026-12-13 | Duplicate invoice check and expense report: read Chinese e-invoices in PDF, OFD and XML from a folder, list number, date and amount, flag duplicate claims, and fill your company's expense Excel template. Parsed locally; no verification. |
| 7 | [zhiyuanvision-lang/payslip-payroll-split-payslice](https://github.com/zhiyuanvision-lang/payslip-payroll-split-payslice) | 0 | 2026-12-13 | 2026-12-13 | Payslip generator and payroll split: split a payroll sheet into one payslip per employee, protect each with its own password, draft one email per person, and check headcount and totals. Salary data stays local, never sent to the AI. |
| 8 | [zhiyuanvision-lang/resume-optimizer-jd-match-cvtailor](https://github.com/zhiyuanvision-lang/resume-optimizer-jd-match-cvtailor) | 0 | 2026-12-13 | 2026-12-13 | Resume optimizer and JD match: compare your resume with a job description line by line, show the proof for each requirement or mark it missing, and suggest edits that never invent experience, as tracked changes in your Word file. |
| 9 | [zhiyuanvision-lang/shenlun-essay-grading-scorelens](https://github.com/zhiyuanvision-lang/shenlun-essay-grading-scorelens) | 0 | 2026-12-13 | 2026-12-13 | Shenlun essay grading: extract scoring points from the given materials with sources, mark each hit, partial or missed, check word count and structure, comment in Word, and log lost points locally. Reference scoring for civil service exams. |
| 10 | [zhiyuanvision-lang/tender-bid-checker-bidmatch](https://github.com/zhiyuanvision-lang/tender-bid-checker-bidmatch) | 0 | 2026-12-13 | 2026-12-13 | Tender compliance and bid checker: extract starred mandatory clauses, qualification and scoring items from a tender, find each response in your bid with page or section refs, and flag omissions and deviations. Parsed locally. |
| 11 | [zhiyuanvision-lang/thesis-format-word-template-thesisfit](https://github.com/zhiyuanvision-lang/thesis-format-word-template-thesisfit) | 0 | 2026-12-13 | 2026-12-13 | Thesis format and Word template fitting: apply your school's thesis template, build the table of contents, chapter headers, figure captions, and format references to GB/T 7714 (2015 or 2025). Your .docx files are processed on your computer. |
| 12 | [zhiyuanvision-lang/token-cost-budget-limit-tokenlid](https://github.com/zhiyuanvision-lang/token-cost-budget-limit-tokenlid) | 0 | 2026-12-13 | 2026-12-13 | Token cost estimate and budget limit: estimate a task's cost before it runs from past sessions, add up spend with DeepSeek peak, off-peak and cache rates, warn at 80% and stop tool calls at 100% in DeepSeek Harness and Claude Code. |
| 13 | [zhiyuanvision-lang/undo-delete-file-snapshot-undovault](https://github.com/zhiyuanvision-lang/undo-delete-file-snapshot-undovault) | 0 | 2026-12-13 | 2026-12-13 | Undo delete and file snapshot: before an AI agent deletes, moves or overwrites files, snapshot them; restore with a one-click rollback from a timeline. Automatic in Claude Code, Cursor, Codex and DeepSeek Harness; snapshots stay local. |
| 14 | [zhiyuanvision-lang/wechat-markdown-article-format-welayout](https://github.com/zhiyuanvision-lang/wechat-markdown-article-format-welayout) | 0 | 2026-12-13 | 2026-12-13 | WeChat markdown and article format: turn Markdown or Word into WeChat Official Account HTML with inline styles, lists and code the editor keeps, links as notes and a check for stripped markup. Preview, then copy in one click. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- alibaba/loongsuite-pilot
- curo22/dsh-wb400-guard
- deemo0666/pallas-phone-control
- flywalker68/dsh-memory-keeper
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
