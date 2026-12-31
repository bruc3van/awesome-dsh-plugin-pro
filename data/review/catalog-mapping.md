# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-31。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **40**
- 待裁决总计 / total review: **40**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（40）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [jdbsh-AI/buildseek](https://github.com/jdbsh-AI/buildseek) | 2 | no install command extracted; no package.json |  |
| [OUMPi/Alog](https://github.com/OUMPi/Alog) | 2 | no install command extracted; no package.json |  |
| [Vocllum/ego-spaces](https://github.com/Vocllum/ego-spaces) | 1 | no install command extracted; no package.json | dsh plugin --profile web add "$pkg" |
| [ncouvin/dsh-web-search-duckduckgo](https://github.com/ncouvin/dsh-web-search-duckduckgo) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Nesarf/dgupb](https://github.com/Nesarf/dgupb) | 0 | no install command extracted; no package.json | dsh plugin --profile web add /root/workspace/dgupb/local-dsh-ime |
| [nevercanner/dsh-cdrive-guard](https://github.com/nevercanner/dsh-cdrive-guard) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Nikolors/dsh-eyes-ru](https://github.com/Nikolors/dsh-eyes-ru) | 0 | no install command extracted; no package.json |  |
| [Nikolors/dsh-local-voice](https://github.com/Nikolors/dsh-local-voice) | 0 | no install command extracted; no package.json |  |
| [nikomao/dsh-copilot](https://github.com/nikomao/dsh-copilot) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Nina0-0/dsh-persona-skill-kit](https://github.com/Nina0-0/dsh-persona-skill-kit) | 0 | no install command extracted; no package.json |  |
| [niushuanan/dsh-adaptive-update](https://github.com/niushuanan/dsh-adaptive-update) | 0 | no install command extracted; no package.json |  |
| [niushuanan/dsh-image-vision](https://github.com/niushuanan/dsh-image-vision) | 0 | no install command extracted; no package.json |  |
| [niushuanan/dsh-model-usage](https://github.com/niushuanan/dsh-model-usage) | 0 | no install command extracted; no package.json |  |
| [niushuanan/dsh-multi-window](https://github.com/niushuanan/dsh-multi-window) | 0 | no install command extracted; no package.json |  |
| [niushuanan/dsh-parallel-worktree](https://github.com/niushuanan/dsh-parallel-worktree) | 0 | no install command extracted; no package.json |  |
| [niushuanan/dsh-selection-memory](https://github.com/niushuanan/dsh-selection-memory) | 0 | no install command extracted; no package.json |  |
| [niushuanan/dsh-skill-manager](https://github.com/niushuanan/dsh-skill-manager) | 0 | no install command extracted; no package.json |  |
| [niushuanan/dsh-teamwork](https://github.com/niushuanan/dsh-teamwork) | 0 | no install command extracted; no package.json |  |
| [niushuanan/dsh-token-overview](https://github.com/niushuanan/dsh-token-overview) | 0 | no install command extracted; no package.json |  |
| [Nnnnazo/dsh-plugins](https://github.com/Nnnnazo/dsh-plugins) | 0 | no install command extracted; no package.json |  |
| [norfish/ink-dsh-plugins](https://github.com/norfish/ink-dsh-plugins) | 0 | unsupported source url:git+https://github.com/norfish/ink-dsh-plugins.git&amp;path:/packages/dsh-dock-notifications; unsupported source url:git+https://github.com/norfish/ink-dsh-plugins.git&amp;path:/packages/dsh-recent-sessions; unsupported source url:git+https://github.com/norfish/ink-dsh-plugins.git&amp;path:/packages/dsh-session-folders; package.json declares no dsh bundle | dsh plugin --profile web add @inkai/dsh-dock-notifications |
| [North40404/dsh-podbridge](https://github.com/North40404/dsh-podbridge) | 0 | no install command extracted; no package.json |  |
| [North40404/dsh-tick](https://github.com/North40404/dsh-tick) | 0 | no install command extracted; no package.json |  |
| [NutshellLee/dsh-agent-restart](https://github.com/NutshellLee/dsh-agent-restart) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Octo-o-o-o/dsh-self](https://github.com/Octo-o-o-o/dsh-self) | 0 | npm package dsh-self-studio does not exist; package.json declares no dsh bundle | dsh plugin --profile web add .dev/plugin-release/dsh-self-studio-0.1.0.tgz |
| [odin1024/zhibai-skills](https://github.com/odin1024/zhibai-skills) | 0 | no install command extracted; no package.json |  |
| [OldLiooooo/dsh-project-bench](https://github.com/OldLiooooo/dsh-project-bench) | 0 | no install command extracted; no package.json | dsh plugin add github:you/repo ，需要自包含的 prepare 构建）； |
| [OrinVoss/dsh-plugins](https://github.com/OrinVoss/dsh-plugins) | 0 | no install command extracted; no package.json |  |
| [ozcoco/HairDeck-Integrations](https://github.com/ozcoco/HairDeck-Integrations) | 0 | no install command extracted; no package.json |  |
| [PClO3/dsh-computer-use](https://github.com/PClO3/dsh-computer-use) | 0 | no install command extracted; no package.json |  |
| [PCP-SHOP/dsh-a6api-cost](https://github.com/PCP-SHOP/dsh-a6api-cost) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add &lt;path-to-unzipped-folder&gt; |
| [pddrwang/dsh-ddj](https://github.com/pddrwang/dsh-ddj) | 0 | no install command extracted; no package.json |  |
| [pengpengyi92/dsh-quant-ui](https://github.com/pengpengyi92/dsh-quant-ui) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [pengyonglei/dsh-plugins](https://github.com/pengyonglei/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle | pnpm dsh plugin --profile &lt;name&gt; add &lt;插件路径&gt; |
| [pfl20041018-creator/dsh-plugins](https://github.com/pfl20041018-creator/dsh-plugins) | 0 | command does not carry the source it installs; no package.json | dsh plugin --profile desktop add github:pfl20041018-creator/dsh-plugins/dsh-tool-shelf |
| [PHM-Audit/dsh-action-guard](https://github.com/PHM-Audit/dsh-action-guard) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [pianVei/seedvc-cover](https://github.com/pianVei/seedvc-cover) | 0 | no install command extracted; no package.json |  |
| [Piccolo123/url-manager-mcp](https://github.com/Piccolo123/url-manager-mcp) | 0 | no install command extracted; no package.json |  |
| [piggy00544/dsh-upgrade-kit](https://github.com/piggy00544/dsh-upgrade-kit) | 0 | no install command extracted; no package.json | dsh plugin --profile web add link:... 只会影响已重启的进程。还不行就确认 $DSH_HOME/profiles/web/cordis.patch.yml 里有 id: dsh-cost 段。 |
| [plants13/dsh-touch](https://github.com/plants13/dsh-touch) | 0 | no install command extracted; no package.json |  |

