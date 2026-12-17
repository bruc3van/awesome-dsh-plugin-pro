# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --apply --write-report` 生成于 2026-12-17。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **18**
- 自动补充 / auto-applied: **18**（manifest 证据 7）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **13**
- 待裁决总计 / total review: **13**

## 自动补充 / Auto-applied（18）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| [cheso-ai-platform/dsh-cheso-translate](https://github.com/cheso-ai-platform/dsh-cheso-translate) | 0 | `npm:dsh-cheso-translate` | manifest@package.json (npm repository match) |
| [Elswer/dsh-world-clock](https://github.com/Elswer/dsh-world-clock) | 0 | `npm:dsh-world-clock` | README |
| [fengmingdian-2/dsh-pdf-translator](https://github.com/fengmingdian-2/dsh-pdf-translator) | 0 | `npm:@accellwind/dsh-pdf-translator` | README |
| [Glass-jar-Cc/dsh-progress-notifications](https://github.com/Glass-jar-Cc/dsh-progress-notifications) | 0 | `github:Glass-jar-Cc/dsh-progress-notifications` | README |
| [gnoul4869/dsh-windows-notifier](https://github.com/gnoul4869/dsh-windows-notifier) | 0 | `github:gnoul4869/dsh-windows-notifier` | manifest@package.json#dsh |
| [huaiyi255/dsh-session-output-search](https://github.com/huaiyi255/dsh-session-output-search) | 0 | `github:huaiyi255/dsh-session-output-search` | manifest@package.json#dsh |
| [jipika/dsh-image-to-chat](https://github.com/jipika/dsh-image-to-chat) | 0 | `npm:dsh-image-to-chat` | manifest@package.json (npm repository match) |
| [KE-RGB/dsh-win-notifier](https://github.com/KE-RGB/dsh-win-notifier) | 0 | `github:KE-RGB/dsh-win-notifier` | README |
| [kuchaguangjie/dsh-date-clock](https://github.com/kuchaguangjie/dsh-date-clock) | 0 | `npm:dsh-date-clock` | README |
| [Lang1073/dsh-image-annotate](https://github.com/Lang1073/dsh-image-annotate) | 0 | `github:Lang1073/dsh-image-annotate` | README |
| [lingsamuel/dsh-search-everywhere](https://github.com/lingsamuel/dsh-search-everywhere) | 0 | `npm:dsh-search-everywhere` | manifest@package.json (npm repository match) |
| [liuhange789/dsh-export-check](https://github.com/liuhange789/dsh-export-check) | 0 | `npm:dsh-export-check` | README |
| [me9rez/dsh-better-fonts](https://github.com/me9rez/dsh-better-fonts) | 0 | `github:me9rez/dsh-better-fonts` | README |
| [mxl447676280/dsh-theme-four-seasons](https://github.com/mxl447676280/dsh-theme-four-seasons) | 0 | `npm:dsh-theme-four-seasons`<br>`github:mxl447676280/dsh-theme-four-seasons` | README |
| [svkoh/dsh-desktop-sidebar-rail](https://github.com/svkoh/dsh-desktop-sidebar-rail) | 0 | `npm:@nanoai-dev/dsh-desktop-sidebar-rail`<br>`github:svkoh/dsh-desktop-sidebar-rail` | README |
| [tinb/dsh-theme-nier](https://github.com/tinb/dsh-theme-nier) | 0 | `github:tinb/dsh-theme-nier` | README |
| [WenqingZong/dsh-cost-sidebar](https://github.com/WenqingZong/dsh-cost-sidebar) | 0 | `github:wenqingzong/dsh-cost-sidebar` | manifest@package.json#dsh |
| [wunaihahage/dsh-fulltext-search](https://github.com/wunaihahage/dsh-fulltext-search) | 0 | `github:wunaihahage/dsh-fulltext-search` | manifest@package.json#dsh |

## 待裁决 / Needs review（13）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [ang-XWBWZ/Pwiki](https://github.com/ang-XWBWZ/Pwiki) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [seagoat/poe-copilot](https://github.com/seagoat/poe-copilot) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [explorer-exe-bilibili/PlugFoundry](https://github.com/explorer-exe-bilibili/PlugFoundry) | 0 | no install command extracted; no package.json |  |
| [fabulousnm/HiFairy](https://github.com/fabulousnm/HiFairy) | 0 | no install command extracted; no package.json |  |
| [fakeNihilist/dsh-plugins](https://github.com/fakeNihilist/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Fan-Yiheng/dsh-frame-id-photo](https://github.com/Fan-Yiheng/dsh-frame-id-photo) | 0 | no install command extracted; no package.json |  |
| [federicobuilds/dsh-workbench](https://github.com/federicobuilds/dsh-workbench) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [feiyu-whale-05/fusion-companion](https://github.com/feiyu-whale-05/fusion-companion) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add &lt;target&gt;/hosts/dshgo ，再在 App 插件页启用。 |
| [fengt8291-lab/dsh-first-principles](https://github.com/fengt8291-lab/dsh-first-principles) | 0 | no install command extracted; no package.json |  |
| [firehuzi/scalpel-downloadx](https://github.com/firehuzi/scalpel-downloadx) | 0 | no install command extracted; no package.json |  |
| [fishingninja/ds-harness-notice-QQlike](https://github.com/fishingninja/ds-harness-notice-QQlike) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Fishsb/DSH-Mana](https://github.com/Fishsb/DSH-Mana) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Fivezy2005/dsh-ever-autoupdater](https://github.com/Fivezy2005/dsh-ever-autoupdater) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;name&gt; add &lt;spec&gt;）。 |

