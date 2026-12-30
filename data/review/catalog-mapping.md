# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-30。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **22**
- 待裁决总计 / total review: **22**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（22）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [rangwea/nicetool](https://github.com/rangwea/nicetool) | 63 | no install command extracted; no package.json |  |
| [Poplar477a/Concurrent-Pirten](https://github.com/Poplar477a/Concurrent-Pirten) | 2 | no install command extracted; no package.json |  |
| [9liuyun9/DSH-moneycount](https://github.com/9liuyun9/DSH-moneycount) | 0 | README unreachable on main |  |
| [Akazugi/dsh-memory-summary](https://github.com/Akazugi/dsh-memory-summary) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add &lt;发布包路径&gt;/dsh-memory-summary-0.1.2.tgz |
| [AoiNyanko/NekoTunnel](https://github.com/AoiNyanko/NekoTunnel) | 0 | unsupported source url:https://github.com/AoiNyanko/NekoTunnel/releases/download/v0.2.1/dsh-nekotunnel.tgz; package.json declares no dsh bundle | dsh plugin --profile web add https://github.com/AoiNyanko/NekoTunnel/releases/download/v0.2.1/dsh-nekotunnel.tgz |
| [enenlhh/dsh-plugins](https://github.com/enenlhh/dsh-plugins) | 0 | command is not a concrete paste-safe \`dsh plugin\` invocation; no package.json | dsh plugin --profile &lt;profile名&gt; add "github:enenlhh/dsh-plugins#path:/dsh-usage-state" |
| [flyer103/dsh-work](https://github.com/flyer103/dsh-work) | 0 | npm package @flyer103/dsh-work does not exist; package.json declares no dsh bundle | dsh plugin --profile desktop add @flyer103/dsh-work |
| [koiTAT/shared-memo](https://github.com/koiTAT/shared-memo) | 0 | no install command extracted; no package.json |  |
| [Mikefwj/dsh-ZhiBai-harness](https://github.com/Mikefwj/dsh-ZhiBai-harness) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile desktop add &lt;绝对路径&gt; 。三个包都带自己的 manifest、客户端、locale 与运行资产。已在 Windows DSH Desktop 0.3.0-rc.4 验证；DSH 处于快速迭代期，其他版本的兼容性由该版本插件 API 决定。 |
| [mindmuxai/mindmux-plugin](https://github.com/mindmuxai/mindmux-plugin) | 0 | no install command extracted; no package.json |  |
| [mjnhmd/dsh-zspace](https://github.com/mjnhmd/dsh-zspace) | 0 | no install command extracted; no package.json |  |
| [mm24trg2gy-star/dsh-plugin-publish](https://github.com/mm24trg2gy-star/dsh-plugin-publish) | 0 | no install command extracted; no package.json |  |
| [Molikailoveu/xianyu-im-assistant](https://github.com/Molikailoveu/xianyu-im-assistant) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [MonSp/dsh-onto](https://github.com/MonSp/dsh-onto) | 0 | no install command extracted; no package.json |  |
| [Morpho0610/dsh-memory](https://github.com/Morpho0610/dsh-memory) | 0 | no install command extracted; no package.json |  |
| [MorrisonEX/vega-memory-architecture](https://github.com/MorrisonEX/vega-memory-architecture) | 0 | no install command extracted; no package.json |  |
| [MosBot-AI/weave](https://github.com/MosBot-AI/weave) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add "$PWD/out/dsh-plugin-weave-0.2.0-rc.1.tgz" --ignore-scripts |
| [moshenspirit/dsh-superagent-windows-setup](https://github.com/moshenspirit/dsh-superagent-windows-setup) | 0 | no install command extracted; no package.json |  |
| [MPFF0104/dsh-plugin-dev-mpff](https://github.com/MPFF0104/dsh-plugin-dev-mpff) | 0 | no install command extracted; no package.json |  |
| [N5Tar/chonky-fish](https://github.com/N5Tar/chonky-fish) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [NachoGPT7007/dsh-plugin-defense](https://github.com/NachoGPT7007/dsh-plugin-defense) | 0 | no install command extracted; no package.json |  |
| [navasfj/dsh-voz-es](https://github.com/navasfj/dsh-voz-es) | 0 | no install command extracted; no package.json |  |

