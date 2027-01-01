# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2027-01-01。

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
| [everyinfra/everyinfra-agent-plugins](https://github.com/everyinfra/everyinfra-agent-plugins) | 2617 | no install command extracted; no package.json | dsh plugin add bundle ( package.json + - insert: cordis.patch.yml ), \[7-Language Online Generator\](https://everyinfra.github.io/everyinfra-browser-extension/deepseek-harness-dsh-mcp-config-generator.h |
| [Stella-Mira/mira_miloco](https://github.com/Stella-Mira/mira_miloco) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add link:/path/to/PluginDSH/mira_miloco |
| [xiaoneil/dsh-plugins](https://github.com/xiaoneil/dsh-plugins) | 1 | no install command extracted; no package.json |  |
| [justbyteadmin/dsh-vibe-board](https://github.com/justbyteadmin/dsh-vibe-board) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [nurzanjefry/dsh-slacker](https://github.com/nurzanjefry/dsh-slacker) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [poznik/dsh-mods](https://github.com/poznik/dsh-mods) | 0 | no install command extracted; no package.json |  |
| [q2216150776/dsh-voice-bridge](https://github.com/q2216150776/dsh-voice-bridge) | 0 | no install command extracted; no package.json |  |
| [qcasda/dsh-video-read](https://github.com/qcasda/dsh-video-read) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [qing-yylx/DSH-550W-Theme](https://github.com/qing-yylx/DSH-550W-Theme) | 0 | no install command extracted; no package.json |  |
| [qingshanjiluo/dsh-plugin-craft](https://github.com/qingshanjiluo/dsh-plugin-craft) | 0 | no install command extracted; no package.json |  |
| [qm654246695-source/dsh-glm-fanzhuo](https://github.com/qm654246695-source/dsh-glm-fanzhuo) | 0 | no install command extracted; no package.json |  |
| [qzz19970504/dsh-cloak](https://github.com/qzz19970504/dsh-cloak) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [r-ayin/dsh-weneed-bootstrap](https://github.com/r-ayin/dsh-weneed-bootstrap) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [randomGGo/dsh-ai-one-person-company](https://github.com/randomGGo/dsh-ai-one-person-company) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [ratio-dd/dsh-compaction-instruct](https://github.com/ratio-dd/dsh-compaction-instruct) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [raydiodroid/PocketUse](https://github.com/raydiodroid/PocketUse) | 0 | no install command extracted; no package.json |  |
| [Re02VClife/PCBpaint](https://github.com/Re02VClife/PCBpaint) | 0 | no install command extracted; no package.json |  |
| [realpkuasule/dsh-model-routing](https://github.com/realpkuasule/dsh-model-routing) | 0 | no install command extracted; no package.json |  |
| [Red-Rayux/dsh-plugin-jetson](https://github.com/Red-Rayux/dsh-plugin-jetson) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [RJ2045-PRC/ManuScript](https://github.com/RJ2045-PRC/ManuScript) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [rrrrrredy/agent-memory-system](https://github.com/rrrrrredy/agent-memory-system) | 0 | no install command extracted; no package.json |  |
| [rsagacom/dsh-ajw](https://github.com/rsagacom/dsh-ajw) | 0 | no install command extracted; no package.json | dsh plugin add "github:owner/repo" / git clone / npx ），一键复制粘贴给 Agent 即可安装 |
| [rubyzhao666/dsh-plugins-market](https://github.com/rubyzhao666/dsh-plugins-market) | 0 | no install command extracted; no package.json |  |
| [S3K926/dsh-agent-skills](https://github.com/S3K926/dsh-agent-skills) | 0 | no install command extracted; no package.json |  |
| [sabishii-me/dsh-happenings](https://github.com/sabishii-me/dsh-happenings) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [safroigor/dh_picker](https://github.com/safroigor/dh_picker) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile desktop add "$PWD/packages/deepseek-harness-element-picker" |
| [sagedeng/dsh-plugins](https://github.com/sagedeng/dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin add ：后者只装包，不会把 bundle 选进 dsh.profile.bundles 。 |
| [sakurazaka/dsh-anima-fovenda](https://github.com/sakurazaka/dsh-anima-fovenda) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [SDCS-Zyx/dsh-stale-session-sweeper](https://github.com/SDCS-Zyx/dsh-stale-session-sweeper) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [seanchen88/dsh-pluginHive](https://github.com/seanchen88/dsh-pluginHive) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin add ./packages/mcp-panel |
| [SeireiA/dsh-plugin-rtk](https://github.com/SeireiA/dsh-plugin-rtk) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Senti100/dsh-oidc](https://github.com/Senti100/dsh-oidc) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add --save-exact command, boots the published DSH 0.2.0-rc.2 Web profile, and exercises synthetic OIDC/TLS plus the shipped Caddy example with the real frontend, API, upload,  |
| [ShihaoYin-ui/dsh-welcome-antigravity](https://github.com/ShihaoYin-ui/dsh-welcome-antigravity) | 0 | no install command extracted; no package.json |  |
| [shiliantao/dsh-token-usage-panel](https://github.com/shiliantao/dsh-token-usage-panel) | 0 | no install command extracted; no package.json |  |
| [Shimatu373/dsh-live2d-companion](https://github.com/Shimatu373/dsh-live2d-companion) | 0 | no install command extracted; no package.json |  |

