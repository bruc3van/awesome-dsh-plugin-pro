# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-15。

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
| [Tianyichi123/redline](https://github.com/Tianyichi123/redline) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-sec-tools](https://github.com/jonah791/dsh-sec-tools) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [torfqy/dsh-paper-mode](https://github.com/torfqy/dsh-paper-mode) | 1 | no install command extracted; no package.json | dsh plugin --profile web add link:~/dsh-paper-mode/paper-mode |
| [vicfei/dsh-ai-hedge-fund](https://github.com/vicfei/dsh-ai-hedge-fund) | 1 | no install command extracted; no package.json |  |
| [18706/personal-plugins](https://github.com/18706/personal-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [ACTlost/dsh-plugins](https://github.com/ACTlost/dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add link:/绝对路径/packages/dsh-token-dashboard |
| [Blazinghands/paopaoHands](https://github.com/Blazinghands/paopaoHands) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [cherub0/dsh-workbench](https://github.com/cherub0/dsh-workbench) | 0 | no install command extracted; no package.json |  |
| [chou109/dsh-toolkit](https://github.com/chou109/dsh-toolkit) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;profile&gt; add /absolute/path/to/components/msgrail/plugin/dsh-msgrail |
| [chou109/dsh-workspace-launcher](https://github.com/chou109/dsh-workspace-launcher) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;profile&gt; add /absolute/path/to/plugin/dsh-workspace-launcher |
| [chrock-hyper/dsh-bundle-template](https://github.com/chrock-hyper/dsh-bundle-template) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile dev add ./packages/bundle |
| [chrock-hyper/dsh-hyper-mode](https://github.com/chrock-hyper/dsh-hyper-mode) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [chuyue-1/deepseek-harness-gamepad-cursor](https://github.com/chuyue-1/deepseek-harness-gamepad-cursor) | 0 | no install command extracted; no package.json | dsh plugin --profile web add ../deepseek-harness-gamepad-cursor/plugin |
| [Ck-epsilon/Aura](https://github.com/Ck-epsilon/Aura) | 0 | no install command extracted; no package.json | dsh plugin --profile aurafolio add "$r\\core" "$r\\cardea" "$r\\rail" "$r\\tools" "$r\\theme" "$r\\settings" "$r\\bundle" |
| [clawk2026/dsh-precheck](https://github.com/clawk2026/dsh-precheck) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [codeh007/mtmdsh](https://github.com/codeh007/mtmdsh) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [codeloki15/deepseek_SCP](https://github.com/codeloki15/deepseek_SCP) | 0 | no install command extracted; no package.json |  |
| [codesimplebird/dsh-plugins](https://github.com/codesimplebird/dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add "file:&lt;本仓库路径&gt;\\plugins\\dsh-turn-tps" |
| [coffee401/ftir-toolkit](https://github.com/coffee401/ftir-toolkit) | 0 | no install command extracted; no package.json |  |
| [colerehbein/dsh-hermes-kit](https://github.com/colerehbein/dsh-hermes-kit) | 0 | no install command extracted; no package.json |  |
| [ColorlessBoy/murdoku-teacher](https://github.com/ColorlessBoy/murdoku-teacher) | 0 | no install command extracted; no package.json |  |
| [conple/dsh-plugins](https://github.com/conple/dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add ./plugins/dsh-sky-tint |
| [constx1337/dsh-chat](https://github.com/constx1337/dsh-chat) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [cookie-zl/colony-dsh-plugins](https://github.com/cookie-zl/colony-dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin add /path/to/colony-dsh-plugins/packages/workspace-guard |
| [CoolrfulDARkness/resource-lease](https://github.com/CoolrfulDARkness/resource-lease) | 0 | no install command extracted; no package.json |  |
| [ctcbyzx/baizhi-cloud-browser](https://github.com/ctcbyzx/baizhi-cloud-browser) | 0 | no install command extracted; no package.json |  |
| [cute-aaa/dsh-fish-body](https://github.com/cute-aaa/dsh-fish-body) | 0 | command is not a concrete paste-safe \`dsh plugin\` invocation; no package.json | dsh plugin --profile &lt;profile&gt; add dsh-fish-body ， &lt;profile&gt; 按你在用的界面填—— dsh web 填 web ，桌面应用（Electron 版）填 desktop 。 |
| [cuteG41cute/dsh-screenshot](https://github.com/cuteG41cute/dsh-screenshot) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [dandandujie/My-Plugins](https://github.com/dandandujie/My-Plugins) | 0 | no install command extracted; no package.json |  |
| [Danreelkow/HDCS](https://github.com/Danreelkow/HDCS) | 0 | no install command extracted; no package.json |  |
| [dashitongzhi/dsh-config-webdav-sync](https://github.com/dashitongzhi/dsh-config-webdav-sync) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [datoucai0/dsh-plugins](https://github.com/datoucai0/dsh-plugins) | 0 | no install command extracted; no package.json | dsh plugin --profile web add "file:&lt;你的用户目录&gt;/dsh-plugins/packages/dsh-local-kit" |
| [deepseekmaid/dsh-link-guard](https://github.com/deepseekmaid/dsh-link-guard) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Dkan-Xian/ui-color-audit-skill](https://github.com/Dkan-Xian/ui-color-audit-skill) | 0 | no install command extracted; no package.json |  |
| [dkmnx/recollect](https://github.com/dkmnx/recollect) | 0 | command is not a concrete paste-safe \`dsh plugin\` invocation; no package.json | dsh plugin --profile &lt;name&gt; add dsh-recollect@latest |

