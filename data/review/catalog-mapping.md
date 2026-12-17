# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-17。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **13**
- 待裁决总计 / total review: **13**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（13）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [c137650/dsh-game-studio](https://github.com/c137650/dsh-game-studio) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [federicobuilds/dsh-workbench](https://github.com/federicobuilds/dsh-workbench) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [fishingninja/ds-harness-notice-QQlike](https://github.com/fishingninja/ds-harness-notice-QQlike) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Fivezy2005/dsh-ever-autoupdater](https://github.com/Fivezy2005/dsh-ever-autoupdater) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;name&gt; add &lt;spec&gt;）。 |
| [gifts1912/ai-humanizer-chinese-rewrite-plaintone](https://github.com/gifts1912/ai-humanizer-chinese-rewrite-plaintone) | 0 | npm dsh-ai-humanizer-chinese-rewrite-plaintone declares no repository (authorship unproven); no package.json | dsh plugin --profile web add dsh-ai-humanizer-chinese-rewrite-plaintone |
| [gifts1912/gongwen-official-document-format-redmast](https://github.com/gifts1912/gongwen-official-document-format-redmast) | 0 | npm dsh-gongwen-official-document-format-redmast declares no repository (authorship unproven); no package.json | dsh plugin --profile web add dsh-gongwen-official-document-format-redmast |
| [gifts1912/resume-optimizer-jd-match-cvtailor](https://github.com/gifts1912/resume-optimizer-jd-match-cvtailor) | 0 | npm dsh-resume-optimizer-jd-match-cvtailor declares no repository (authorship unproven); no package.json | dsh plugin --profile web add dsh-resume-optimizer-jd-match-cvtailor |
| [gifts1912/tender-bid-checker-bidmatch](https://github.com/gifts1912/tender-bid-checker-bidmatch) | 0 | npm dsh-tender-bid-checker-bidmatch declares no repository (authorship unproven); no package.json | dsh plugin --profile web add dsh-tender-bid-checker-bidmatch |
| [gifts1912/thesis-format-word-template-thesisfit](https://github.com/gifts1912/thesis-format-word-template-thesisfit) | 0 | npm dsh-thesis-format-word-template-thesisfit declares no repository (authorship unproven); no package.json | dsh plugin --profile web add dsh-thesis-format-word-template-thesisfit |
| [GLSYCOSMIC/dsh-plugin-suite](https://github.com/GLSYCOSMIC/dsh-plugin-suite) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [kjx372124896/HSD-work-table](https://github.com/kjx372124896/HSD-work-table) | 0 | no install command extracted; no package.json |  |
| [LeiGuangTianYi/agent-beacon](https://github.com/LeiGuangTianYi/agent-beacon) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [wzq-xzwj/crewline](https://github.com/wzq-xzwj/crewline) | 0 | no install command extracted; package.json declares no dsh bundle |  |

