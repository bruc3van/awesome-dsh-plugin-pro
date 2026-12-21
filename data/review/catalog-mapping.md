# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-21。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **21**
- 待裁决总计 / total review: **21**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（21）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [MaloneTalk/DataAgent](https://github.com/MaloneTalk/DataAgent) | 87 | no install command extracted; no package.json |  |
| [rui93989663-arch/Codex-MCP-Center](https://github.com/rui93989663-arch/Codex-MCP-Center) | 2 | no install command extracted; no package.json |  |
| [song-110/src-studio](https://github.com/song-110/src-studio) | 2 | no install command extracted; no package.json |  |
| [1122438/We-Plugin3](https://github.com/1122438/We-Plugin3) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;profile&gt; add ./We-Plugin3/dsh-session-recycle-bin |
| [qidiai/dsh-contrib-topology](https://github.com/qidiai/dsh-contrib-topology) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [XueHua-s/dsh-bybit-ai-quant](https://github.com/XueHua-s/dsh-bybit-ai-quant) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [yuanmaster-long/bubble-isle](https://github.com/yuanmaster-long/bubble-isle) | 1 | no install command extracted; no package.json |  |
| [1chuxian1/embedded-agent-dsh](https://github.com/1chuxian1/embedded-agent-dsh) | 0 | npm package dsh-plugin-embedded-agent does not exist; no package.json | dsh plugin add &lt;tgz&gt; |
| [2kiss/dsh-browser-search](https://github.com/2kiss/dsh-browser-search) | 0 | no install command extracted; no package.json |  |
| [aA111111aa28/nightvoyage](https://github.com/aA111111aa28/nightvoyage) | 0 | no install command extracted; no package.json |  |
| [aidea-labs/dsh-365](https://github.com/aidea-labs/dsh-365) | 0 | README unreachable on main |  |
| [Aression/dsh-obsidian-workspace](https://github.com/Aression/dsh-obsidian-workspace) | 0 | no install command extracted; no package.json |  |
| [dwinidk/weibai-local](https://github.com/dwinidk/weibai-local) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add .\\release\\weibai-dsh-plugin-0.7.1.tgz |
| [fuqiang-lab/dsh-atom-memory](https://github.com/fuqiang-lab/dsh-atom-memory) | 0 | README unreachable on main |  |
| [fxxxysh-andy/dsh-office-mode](https://github.com/fxxxysh-andy/dsh-office-mode) | 0 | no install command extracted; no package.json | dsh plugin --profile web add ./packages/dsh-office-mode |
| [gausszhou/dsh-scavenger](https://github.com/gausszhou/dsh-scavenger) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [genen-s/dsh-plugins](https://github.com/genen-s/dsh-plugins) | 0 | no install command extracted; no package.json |  |
| [geyaovip/zhixing-ark-dsh-plugins](https://github.com/geyaovip/zhixing-ark-dsh-plugins) | 0 | no install command extracted; no package.json |  |
| [gimartynov/dsh-safety](https://github.com/gimartynov/dsh-safety) | 0 | no install command extracted; no package.json | dsh plugin add /path/to/packages/dsh-guard |
| [GIStudio/ai-companion-reading](https://github.com/GIStudio/ai-companion-reading) | 0 | no install command extracted; no package.json |  |
| [git-hub-cloud/workled](https://github.com/git-hub-cloud/workled) | 0 | README unreachable on main |  |

