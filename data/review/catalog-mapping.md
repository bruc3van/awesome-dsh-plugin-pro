# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-23。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **9**
- 待裁决总计 / total review: **9**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（9）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [ThinkArtWork/Print3D](https://github.com/ThinkArtWork/Print3D) | 18 | no install command extracted; no package.json |  |
| [sakuranoerii/forget-the-names](https://github.com/sakuranoerii/forget-the-names) | 9 | no install command extracted; no package.json |  |
| [haikuist/pressure-repair](https://github.com/haikuist/pressure-repair) | 3 | no install command extracted; no package.json |  |
| [3parr0w/dsh-plugins](https://github.com/3parr0w/dsh-plugins) | 1 | no install command extracted; no package.json | dsh plugin --profile &lt;profile&gt; add link:&lt;absolute-path-to-plugin&gt; |
| [hllsg/dsh-plugins](https://github.com/hllsg/dsh-plugins) | 1 | no install command extracted; no package.json |  |
| [Dangerous828/dsh-kt-rewind](https://github.com/Dangerous828/dsh-kt-rewind) | 0 | npm dsh-kt-rewind@0.3.0 pins a version that was never published; no package.json | dsh plugin --profile desktop add dsh-kt-rewind@0.3.0 （装完重启 DSH 桌面端）；或见 \[ plugin/README.md \](plugin/README.md#安装生产)。 |
| [dustonight/dsh-beyond7s-memory-plugin](https://github.com/dustonight/dsh-beyond7s-memory-plugin) | 0 | no install command extracted; no package.json |  |
| [guraul/self-dsh-plugins](https://github.com/guraul/self-dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin --profile web add ，装完重启 dsh web）+ Chrome 扩展 |
| [guytogay/dsh-addon-kit](https://github.com/guytogay/dsh-addon-kit) | 0 | no install command extracted; no package.json |  |

