# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-16。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **28**
- 待裁决总计 / total review: **28**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（28）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [dmsobtl/dsh-agent-eval](https://github.com/dmsobtl/dsh-agent-eval) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [dmsobtl/dsh-cost-optimizer](https://github.com/dmsobtl/dsh-cost-optimizer) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [dmsobtl/dsh-replay-studio](https://github.com/dmsobtl/dsh-replay-studio) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [dmsobtl/dsh-skill-evolve](https://github.com/dmsobtl/dsh-skill-evolve) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [dmsobtl/dsh-tool-code-review](https://github.com/dmsobtl/dsh-tool-code-review) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [DoggyHU/dsh-sidebar-pin](https://github.com/DoggyHU/dsh-sidebar-pin) | 0 | README unreachable on main |  |
| [Dogwind221/Dw-LiveWorkbench](https://github.com/Dogwind221/Dw-LiveWorkbench) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [dongsheng123132/dsh-aigc-family](https://github.com/dongsheng123132/dsh-aigc-family) | 0 | npm dsh-song belongs to dongsheng123132/dsh-song; no package.json | dsh plugin add dsh-song |
| [dongsheng123132/waitread](https://github.com/dongsheng123132/waitread) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add "$PWD/adapters/dsh-waitread-tips" |
| [donk3major/dsh-plugins](https://github.com/donk3major/dsh-plugins) | 0 | no install command extracted; no package.json |  |
| [DreamPerday/dsh-team-toolkit](https://github.com/DreamPerday/dsh-team-toolkit) | 0 | no install command extracted; no package.json |  |
| [dsh-agent-roster/agent-teams](https://github.com/dsh-agent-roster/agent-teams) | 0 | no install command extracted; no package.json |  |
| [dsh-agent-roster/metagpt-company](https://github.com/dsh-agent-roster/metagpt-company) | 0 | no install command extracted; no package.json |  |
| [dsh-agent-roster/openmanus](https://github.com/dsh-agent-roster/openmanus) | 0 | no install command extracted; no package.json |  |
| [DshMarketPlace/dsh-plugin-validator](https://github.com/DshMarketPlace/dsh-plugin-validator) | 0 | no install command extracted; no package.json | dsh plugin add exits 0 even when nothing was installed. It did so on a |
| [dungsil/dsh-plugins](https://github.com/dungsil/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [eastyy/dsh-git](https://github.com/eastyy/dsh-git) | 0 | no install command extracted; no package.json | dsh plugin add github:eastyy/dsh-git/packages/&lt;插件名&gt; |
| [ebi233/dsh-feed-node](https://github.com/ebi233/dsh-feed-node) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile cloud add link:/path/to/dsh-feed-node/plugin |
| [eeyzs1/dsh-plugins](https://github.com/eeyzs1/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;profile&gt; add &lt;路径&gt; （dsh app 的 profile 是 desktop ，且只能用应用自带的 CLI，见 LOAD.md 第二节） \| |
| [eilyeee/dsh-browser-stride](https://github.com/eilyeee/dsh-browser-stride) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Elegy17/git-ssh-plugin](https://github.com/Elegy17/git-ssh-plugin) | 0 | no install command extracted; no package.json | dsh plugin add 自动装，必须手动放）。 |
| [elliotmasheal/dsh-provider-enhance](https://github.com/elliotmasheal/dsh-provider-enhance) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Elysianapostle/mcm-pilot-suite](https://github.com/Elysianapostle/mcm-pilot-suite) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [end876/dsh-mcl](https://github.com/end876/dsh-mcl) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [EquentR/dsh_plugins](https://github.com/EquentR/dsh_plugins) | 0 | no install command extracted; no package.json | dsh plugin --profile web add &lt;插件目录的绝对路径&gt; |
| [esyion/dsh-plugin-react](https://github.com/esyion/dsh-plugin-react) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add link:&lt;目录&gt; |
| [Ethan-decoy/QuestBranch-DSH](https://github.com/Ethan-decoy/QuestBranch-DSH) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [EthanWang-FYI/dsh-opencode-go-model-updater](https://github.com/EthanWang-FYI/dsh-opencode-go-model-updater) | 0 | no install command extracted; no package.json |  |

