# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-16。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **18**
- 待裁决总计 / total review: **18**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（18）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [ang-XWBWZ/Pwiki](https://github.com/ang-XWBWZ/Pwiki) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [jishi7/dsh-diagram-design](https://github.com/jishi7/dsh-diagram-design) | 1 | no install command extracted; no package.json |  |
| [seagoat/poe-copilot](https://github.com/seagoat/poe-copilot) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [evolution301/agent-control-tower](https://github.com/evolution301/agent-control-tower) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;name&gt; add ./packages/dsh-tower |
| [explorer-exe-bilibili/PlugFoundry](https://github.com/explorer-exe-bilibili/PlugFoundry) | 0 | no install command extracted; no package.json |  |
| [fabulousnm/HiFairy](https://github.com/fabulousnm/HiFairy) | 0 | no install command extracted; no package.json |  |
| [fakeNihilist/dsh-plugins](https://github.com/fakeNihilist/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Fan-Yiheng/dsh-frame-id-photo](https://github.com/Fan-Yiheng/dsh-frame-id-photo) | 0 | no install command extracted; no package.json |  |
| [fbzz/readproof](https://github.com/fbzz/readproof) | 0 | no install command extracted; no package.json | dsh plugin --profile web add ./integrations/deepseek-harness/dsh-plugin-readproof |
| [fdghdfghdfghd/dsh-github-publish-skill](https://github.com/fdghdfghdfghd/dsh-github-publish-skill) | 0 | no install command extracted; no package.json |  |
| [federicobuilds/dsh-workbench](https://github.com/federicobuilds/dsh-workbench) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [feely0208/dsh-scaffold](https://github.com/feely0208/dsh-scaffold) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [feiyu-whale-05/fusion-companion](https://github.com/feiyu-whale-05/fusion-companion) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add &lt;target&gt;/hosts/dshgo ，再在 App 插件页启用。 |
| [fengt8291-lab/dsh-first-principles](https://github.com/fengt8291-lab/dsh-first-principles) | 0 | no install command extracted; no package.json |  |
| [firehuzi/scalpel-downloadx](https://github.com/firehuzi/scalpel-downloadx) | 0 | no install command extracted; no package.json |  |
| [fishingninja/ds-harness-notice-QQlike](https://github.com/fishingninja/ds-harness-notice-QQlike) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Fishsb/DSH-Mana](https://github.com/Fishsb/DSH-Mana) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Fivezy2005/dsh-ever-autoupdater](https://github.com/Fivezy2005/dsh-ever-autoupdater) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;name&gt; add &lt;spec&gt;）。 |

