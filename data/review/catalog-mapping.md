# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-24。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **15**
- 待裁决总计 / total review: **15**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（15）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [flufy3d/MemKernel](https://github.com/flufy3d/MemKernel) | 240 | no install command extracted; no package.json |  |
| [Jarcem/S.E.A.N.](https://github.com/Jarcem/S.E.A.N.) | 1 | no install command extracted; no package.json |  |
| [mono-kit/dsh-sidechat-enhancements](https://github.com/mono-kit/dsh-sidechat-enhancements) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add ./packages/sidechat-enhancements |
| [starpickerr/dsh-fudan-elearning](https://github.com/starpickerr/dsh-fudan-elearning) | 1 | no install command extracted; no package.json |  |
| [coco-moker/malfoy-desktop](https://github.com/coco-moker/malfoy-desktop) | 0 | unsupported source url:https://github.com/op7418/malfoy-desktop/releases/latest/download/dsh-malfoy-desktop.tgz; no package.json | dsh plugin --profile web add https://github.com/op7418/malfoy-desktop/releases/latest/download/dsh-malfoy-desktop.tgz |
| [copypasteltd/dsh-agent-wallet](https://github.com/copypasteltd/dsh-agent-wallet) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [fadhriza/dsh-plugin](https://github.com/fadhriza/dsh-plugin) | 0 | README unreachable on main |  |
| [HaiYu-22/dsh-session-purge](https://github.com/HaiYu-22/dsh-session-purge) | 0 | no install command extracted; no package.json |  |
| [HalcyonAzure/dsh-plugin-index](https://github.com/HalcyonAzure/dsh-plugin-index) | 0 | no install command extracted; no package.json |  |
| [hanfang5057-byte/co-space](https://github.com/hanfang5057-byte/co-space) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin add dsh-plugin-space@&lt;version&gt; （将 &lt;version&gt; 替换为\[官网\](https://cospace.hakov.cn/)或 npm 显示的版本；旧稳定版 0.2.5 仅支持 0.2.3-alpha.3 ）。 \| |
| [hanhan9999999999999999999/remote-connect-dsh](https://github.com/hanhan9999999999999999999/remote-connect-dsh) | 0 | no install command extracted; no package.json |  |
| [hanwang-ai/dsh-uml-drawio](https://github.com/hanwang-ai/dsh-uml-drawio) | 0 | README unreachable on main |  |
| [hanzhangzzz/dsh-computer-use](https://github.com/hanzhangzzz/dsh-computer-use) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [haohaiHuang/Design-Agent](https://github.com/haohaiHuang/Design-Agent) | 0 | no install command extracted; no package.json |  |
| [happyDABAI7/jiafang-plugins](https://github.com/happyDABAI7/jiafang-plugins) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;name&gt; add file:./jiafang-vision |

