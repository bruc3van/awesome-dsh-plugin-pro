# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-13。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **30**
- 待裁决总计 / total review: **30**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（30）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [A-pei-lun/intelligent-ui](https://github.com/A-pei-lun/intelligent-ui) | 0 | unsupported source url:https://github.com/A-pei-lun/intelligent-ui/releases/download/v0.1.1/a-pei-lun-dsh-intelligent-ui-0.1.1.tgz; unsupported source url:git+https://github.com/A-pei-lun/intelligent-ui.git#path:/packages/dsh; package.json declares no dsh bundle | dsh plugin add https://github.com/A-pei-lun/intelligent-ui/releases/download/v0.1.1/a-pei-lun-dsh-intelligent-ui-0.1.1.tgz |
| [abadiegie/dsh-jetbrains](https://github.com/abadiegie/dsh-jetbrains) | 0 | no install command extracted; no package.json |  |
| [ad-vertly/adextract-mcp-server](https://github.com/ad-vertly/adextract-mcp-server) | 0 | no install command extracted; no package.json |  |
| [Ailirag/Plugins](https://github.com/Ailirag/Plugins) | 0 | no install command extracted; no package.json |  |
| [AION-Battlecruiser/dsh-worker-orchestrator](https://github.com/AION-Battlecruiser/dsh-worker-orchestrator) | 0 | no install command extracted; no package.json |  |
| [aix-plugin/ai-courses](https://github.com/aix-plugin/ai-courses) | 0 | no install command extracted; no package.json | dsh plugin --profile web add dsh-ai-courses |
| [AksuRedapple/dsh-paseo-provider](https://github.com/AksuRedapple/dsh-paseo-provider) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [akvi0921/dsh-build-progress](https://github.com/akvi0921/dsh-build-progress) | 0 | no install command extracted; no package.json |  |
| [alebgl77/dsh-plugin-otel-genai](https://github.com/alebgl77/dsh-plugin-otel-genai) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [aliez656/pre-optimization-audit](https://github.com/aliez656/pre-optimization-audit) | 0 | no install command extracted; no package.json |  |
| [Alih-b/fox-pet](https://github.com/Alih-b/fox-pet) | 0 | no install command extracted; no package.json |  |
| [alotherss/DeepSeekHarness-plugin](https://github.com/alotherss/DeepSeekHarness-plugin) | 0 | no install command extracted; no package.json | dsh plugin --profile web add dsh-pdf-tools |
| [Altermoe/fluent2-design-skills](https://github.com/Altermoe/fluent2-design-skills) | 0 | no install command extracted; no package.json |  |
| [alxraun/frostline](https://github.com/alxraun/frostline) | 0 | no install command extracted; no package.json |  |
| [AMap-Web/gaode-dsh-experts](https://github.com/AMap-Web/gaode-dsh-experts) | 0 | no install command extracted; no package.json | dsh plugin --profile web add "$(pwd)/dist/gaode-dsh-experts-0.1.6.tgz" |
| [amazing-fish/dsh-plugins](https://github.com/amazing-fish/dsh-plugins) | 0 | no install command extracted; no package.json |  |
| [amd47802574/dsh-auto-full-permission](https://github.com/amd47802574/dsh-auto-full-permission) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [amosogra/dsh-subscription-signin](https://github.com/amosogra/dsh-subscription-signin) | 0 | no install command extracted; no package.json |  |
| [analystsandeep/Chatgpt-DSH](https://github.com/analystsandeep/Chatgpt-DSH) | 0 | no install command extracted; no package.json | dsh plugin add &lt;path&gt; — see your DSH |
| [andrepontesmelo/moving-target](https://github.com/andrepontesmelo/moving-target) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;your-profile&gt; add file:/path/to/moving-target-0.1.5.tgz |
| [andrewngg/dsh-superagent-battlestar](https://github.com/andrewngg/dsh-superagent-battlestar) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [aorucshiea/dsh-omnipotent-preset](https://github.com/aorucshiea/dsh-omnipotent-preset) | 0 | no install command extracted; no package.json |  |
| [apherchin/dsh-websearch-tavily-keys-select](https://github.com/apherchin/dsh-websearch-tavily-keys-select) | 0 | no install command extracted; no package.json |  |
| [API4ward/ClaudeWorkspaceDSH](https://github.com/API4ward/ClaudeWorkspaceDSH) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [artemiroshnichenko/dsh-plugins](https://github.com/artemiroshnichenko/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Asukahimi/dsh-computer-use](https://github.com/Asukahimi/dsh-computer-use) | 0 | no install command extracted; no package.json |  |
| [Auron0901/CET_assistant](https://github.com/Auron0901/CET_assistant) | 0 | no install command extracted; no package.json |  |
| [aururo/dsh-tokenmonster](https://github.com/aururo/dsh-tokenmonster) | 0 | no install command extracted; no package.json |  |
| [axetroy/dsh-plugin-skills](https://github.com/axetroy/dsh-plugin-skills) | 0 | no install command extracted; no package.json |  |
| [ayst-z/dsh-history-migration](https://github.com/ayst-z/dsh-history-migration) | 0 | no install command extracted; no package.json |  |

