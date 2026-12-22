# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-22。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **14**
- 待裁决总计 / total review: **14**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（14）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [Haobot/Projennial](https://github.com/Haobot/Projennial) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add &lt;仓库&gt;\\dsh-projennial |
| [macniu/DSH-ai-studio-lake-decoration](https://github.com/macniu/DSH-ai-studio-lake-decoration) | 1 | no install command extracted; no package.json |  |
| [1248331222/dsh-go-plugins](https://github.com/1248331222/dsh-go-plugins) | 0 | unsupported source url:https://github.com/1248331222/dsh-go-plugins/releases/download/v0.1.0/dsh-go-plugin-raccoon-0.1.0.tgz; no package.json | dsh plugin --profile web add https://github.com/1248331222/dsh-go-plugins/releases/download/v0.1.0/dsh-go-plugin-raccoon-0.1.0.tgz |
| [12yierye/dsh-plusgins](https://github.com/12yierye/dsh-plusgins) | 0 | no install command extracted; no package.json |  |
| [bandageok1223/dsh-skydive](https://github.com/bandageok1223/dsh-skydive) | 0 | unsupported source url:https://github.com/bandageok1223/dsh-skydive/releases/download/v1.7.4/dsh-skydive-1.7.4.tgz; package.json declares no dsh bundle | dsh plugin add https://github.com/bandageok1223/dsh-skydive/releases/download/v1.7.4/dsh-skydive-1.7.4.tgz |
| [dubykun888/dsh-markmap-editor](https://github.com/dubykun888/dsh-markmap-editor) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Github-CN-Ghost/dsh-film-resource-hunter](https://github.com/Github-CN-Ghost/dsh-film-resource-hunter) | 0 | no install command extracted; no package.json |  |
| [github-yousen/dsh-plugins](https://github.com/github-yousen/dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;profile&gt; add &lt;local path&gt; — a link install, so no GitHub |
| [gittuyn/dsh-trae-multi](https://github.com/gittuyn/dsh-trae-multi) | 0 | no install command extracted; no package.json |  |
| [gongyansong760-byte/dsh-dev-delivery](https://github.com/gongyansong760-byte/dsh-dev-delivery) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [grh-cb/excel2ppt-studio](https://github.com/grh-cb/excel2ppt-studio) | 0 | no install command extracted; no package.json |  |
| [grigri201/nacha-editor](https://github.com/grigri201/nacha-editor) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile desktop add ... ） |
| [guangxiangwu6-cmd/dsh-llm-failover](https://github.com/guangxiangwu6-cmd/dsh-llm-failover) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [guicaiyue/dsh-plugins](https://github.com/guicaiyue/dsh-plugins) | 0 | unsupported source url:https://github.com/guicaiyue/dsh-plugins/releases/download/dsh-plugin-updater-latest/dsh-plugin-updater.tgz; package.json declares no dsh bundle | dsh plugin add 一次只装一个。 |

