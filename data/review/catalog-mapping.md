# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-29。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **35**
- 待裁决总计 / total review: **35**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（35）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [76467153-design/shotask](https://github.com/76467153-design/shotask) | 1 | no install command extracted; no package.json |  |
| [ammife/dsh-session-progress-plugin](https://github.com/ammife/dsh-session-progress-plugin) | 1 | no install command extracted; no package.json |  |
| [DGAbbb/termlens](https://github.com/DGAbbb/termlens) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [hesanqing/dsh-plugins](https://github.com/hesanqing/dsh-plugins) | 0 | unsupported source url:git+https://github.com/hesanqing/dsh-plugins.git#token-ledger-v1.2.0&amp;path:/plugins/dsh-token-ledger; no package.json | dsh plugin --profile desktop add "git+https://github.com/hesanqing/dsh-plugins.git#token-ledger-v1.2.0&amp;path:/plugins/dsh-token-ledger" |
| [huang3292/deepseek-harness-restart-button](https://github.com/huang3292/deepseek-harness-restart-button) | 0 | README unreachable on master |  |
| [hutaifu/dsh-plugins](https://github.com/hutaifu/dsh-plugins) | 0 | README unreachable on main |  |
| [ichuifeng/guanzhao-mode-ask](https://github.com/ichuifeng/guanzhao-mode-ask) | 0 | no install command extracted; no package.json |  |
| [ichuifeng/guanzhao-mode-ask-pro](https://github.com/ichuifeng/guanzhao-mode-ask-pro) | 0 | no install command extracted; no package.json |  |
| [ichuifeng/guanzhao-mode-ask-ultra](https://github.com/ichuifeng/guanzhao-mode-ask-ultra) | 0 | no install command extracted; no package.json |  |
| [ichuifeng/redlight-engine](https://github.com/ichuifeng/redlight-engine) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [kormoran/dsh-locale-it](https://github.com/kormoran/dsh-locale-it) | 0 | no install command extracted; no package.json |  |
| [kyonasa-pmeng/grow-with-moe](https://github.com/kyonasa-pmeng/grow-with-moe) | 0 | no install command extracted; no package.json |  |
| [kysr04/dsh-pitfall-memory](https://github.com/kysr04/dsh-pitfall-memory) | 0 | no install command extracted; no package.json |  |
| [L1pm/dsh-plugins](https://github.com/L1pm/dsh-plugins) | 0 | no install command extracted; no package.json |  |
| [la-sandrone/mcp-melquiades](https://github.com/la-sandrone/mcp-melquiades) | 0 | no install command extracted; no package.json |  |
| [LAKSPROVI/dsh-tool-search](https://github.com/LAKSPROVI/dsh-tool-search) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [langify-org/deepseek-harness-plugins](https://github.com/langify-org/deepseek-harness-plugins) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;profile&gt; add @langify-org/dsh-&lt;name&gt; |
| [langli137/portable-memory](https://github.com/langli137/portable-memory) | 0 | no install command extracted; no package.json |  |
| [laoju188/dshoslink-connector](https://github.com/laoju188/dshoslink-connector) | 0 | no install command extracted; no package.json |  |
| [lcf2212dev/dsh-plugin-index](https://github.com/lcf2212dev/dsh-plugin-index) | 0 | no install command extracted; no package.json |  |
| [ldt321/dsh-reply-voice](https://github.com/ldt321/dsh-reply-voice) | 0 | npm package dsh-reply-voice does not exist; no package.json | dsh plugin --profile desktop add dsh-reply-voice |
| [Lee2277-t/awesome-lee2277](https://github.com/Lee2277-t/awesome-lee2277) | 0 | no install command extracted; no package.json | dsh plugin add &lt;仓库地址&gt; |
| [leeingo136-blip/dsh-plugin-cfl](https://github.com/leeingo136-blip/dsh-plugin-cfl) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [LeeKai233/dsh-whale-picks](https://github.com/LeeKai233/dsh-whale-picks) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;name&gt; add &lt;package&gt; |
| [lemoe-technology/dsh-plugins](https://github.com/lemoe-technology/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [lemonhall/birefnet-cutout-skill](https://github.com/lemonhall/birefnet-cutout-skill) | 0 | no install command extracted; no package.json |  |
| [lemonhall/dsh-skin-crt](https://github.com/lemonhall/dsh-skin-crt) | 0 | no install command extracted; no package.json |  |
| [lengrufeng2008/dsh-skill-packs](https://github.com/lengrufeng2008/dsh-skill-packs) | 0 | no install command extracted; no package.json | DSH_HOME=/tmp/dsh-packs-proof dsh plugin --profile web add "$(realpath "$f")" |
| [leoainc-ops/dsh-opencode-sdk](https://github.com/leoainc-ops/dsh-opencode-sdk) | 0 | no install command extracted; no package.json |  |
| [leonathan369-droid/qq-bridge](https://github.com/leonathan369-droid/qq-bridge) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [liangkw16/dsh-web-control](https://github.com/liangkw16/dsh-web-control) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [libolunm/dsh-worldbook](https://github.com/libolunm/dsh-worldbook) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [lichufeng123/dsh-public-qa-plugins](https://github.com/lichufeng123/dsh-public-qa-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [lidongJMX/DSH-plugins](https://github.com/lidongJMX/DSH-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [lihuabai629-star/deepseek-harness-openubmc](https://github.com/lihuabai629-star/deepseek-harness-openubmc) | 0 | no install command extracted; package.json declares no dsh bundle |  |

