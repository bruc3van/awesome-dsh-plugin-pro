# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-12。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **56**
- 待裁决总计 / total review: **56**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（56）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [dshanpi/dsh-lynx-releases](https://github.com/dshanpi/dsh-lynx-releases) | 6 | unsupported source url:https://github.com/dshanpi/dsh-lynx-releases/releases/download/v0.1.2/dsh-lynx-0.1.2.tgz; unsupported source url:https://github.com/dshanpi/dsh-lynx-releases/releases/download/v0.1.2/dsh-lynx-0.1.2.tgz; no package.json | dsh plugin --profile web add https://github.com/dshanpi/dsh-lynx-releases/releases/download/v0.1.2/dsh-lynx-0.1.2.tgz |
| [FGCGDroid/dsh-forge](https://github.com/FGCGDroid/dsh-forge) | 1 | no install command extracted; no package.json |  |
| [PandaColour/dsh-im-bot-plugin](https://github.com/PandaColour/dsh-im-bot-plugin) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add file:/absolute/path/to/packages/bot-lark |
| [SearSuite/searsuite-agent-plugins](https://github.com/SearSuite/searsuite-agent-plugins) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [suanlv/dsh-local-compute-pool](https://github.com/suanlv/dsh-local-compute-pool) | 1 | no install command extracted; no package.json |  |
| [sudoun/memo_harness](https://github.com/sudoun/memo_harness) | 1 | no install command extracted; no package.json |  |
| [Sun-L1/DSH-WhaleMaid-Companion](https://github.com/Sun-L1/DSH-WhaleMaid-Companion) | 1 | no install command extracted; no package.json | dsh plugin --profile web add link:&lt;repo&gt;\\plugin —— bundle 层在启动时读取，所以这条路径需要重启 dsh。 |
| [TheCarey/Dsh-astrbot-memory-bridge](https://github.com/TheCarey/Dsh-astrbot-memory-bridge) | 1 | no install command extracted; no package.json |  |
| [TOBYCAI/image-mcp](https://github.com/TOBYCAI/image-mcp) | 1 | no install command extracted; no package.json |  |
| [tq04qom/dsh-multirole](https://github.com/tq04qom/dsh-multirole) | 1 | no install command extracted; no package.json |  |
| [uchiha086/dshremote](https://github.com/uchiha086/dshremote) | 1 | no install command extracted; no package.json |  |
| [usamoilov/dsh-model-settings](https://github.com/usamoilov/dsh-model-settings) | 1 | no install command extracted; no package.json | dsh plugin add (it forwards to pnpm). |
| [utiwaaaaaien/DeepSeekDesign](https://github.com/utiwaaaaaien/DeepSeekDesign) | 1 | no install command extracted; no package.json | dsh plugin --profile web add /绝对路径/deepseek-design-1.1.0.tgz |
| [v587d/dsh-icons-viewer](https://github.com/v587d/dsh-icons-viewer) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [valuelesser/pipeline-mode](https://github.com/valuelesser/pipeline-mode) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [vector-c-li/dsh-plugins](https://github.com/vector-c-li/dsh-plugins) | 1 | no install command extracted; no package.json |  |
| [vicfei/dsh-freqtrade](https://github.com/vicfei/dsh-freqtrade) | 1 | no install command extracted; no package.json |  |
| [vicfei/dsh-hummingbot](https://github.com/vicfei/dsh-hummingbot) | 1 | no install command extracted; no package.json |  |
| [vicfei/dsh-nautilus_trader](https://github.com/vicfei/dsh-nautilus_trader) | 1 | no install command extracted; no package.json |  |
| [vicfei/dsh-QuantLib](https://github.com/vicfei/dsh-QuantLib) | 1 | no install command extracted; no package.json |  |
| [vuldin/yapa](https://github.com/vuldin/yapa) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [wcnz-coder/dsh-kb-notebook](https://github.com/wcnz-coder/dsh-kb-notebook) | 1 | no install command extracted; no package.json |  |
| [webcatevan/aiwork-editor-knowledgegraph](https://github.com/webcatevan/aiwork-editor-knowledgegraph) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [weft-audit/dsh-audit](https://github.com/weft-audit/dsh-audit) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [weft-audit/dsh-checkpoint](https://github.com/weft-audit/dsh-checkpoint) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [weft-audit/dsh-dod](https://github.com/weft-audit/dsh-dod) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [weft-audit/dsh-judgement](https://github.com/weft-audit/dsh-judgement) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [weft-audit/dsh-ledger](https://github.com/weft-audit/dsh-ledger) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [weiiiiis/dsh-cost-plugins](https://github.com/weiiiiis/dsh-cost-plugins) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile desktop add "&lt;repo&gt;\\packages\\dsh-turn-cost" |
| [weiweisudo/juzi-remote-shell](https://github.com/weiweisudo/juzi-remote-shell) | 1 | no install command extracted; no package.json |  |
| [windwhiterain/dsh-history-access](https://github.com/windwhiterain/dsh-history-access) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add ./dsh-history-access |
| [windwhiterain/dsh-skill-gate](https://github.com/windwhiterain/dsh-skill-gate) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add ./dsh-skill-gate |
| [Woaichina123/guitar-tab-maker](https://github.com/Woaichina123/guitar-tab-maker) | 1 | no install command extracted; no package.json |  |
| [writeCasually/deepseek-harness-plugins](https://github.com/writeCasually/deepseek-harness-plugins) | 1 | no install command extracted; no package.json |  |
| [wsj895490208/dsh-conversation-bridge](https://github.com/wsj895490208/dsh-conversation-bridge) | 1 | no install command extracted; no package.json | dsh plugin --profile desktop add .\\dsh-conversation-bridge-0.2.0.tgz --ignore-scripts |
| [x-mug/dsh-plugins](https://github.com/x-mug/dsh-plugins) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [xinghailvzhe/memory-brain-graph-](https://github.com/xinghailvzhe/memory-brain-graph-) | 1 | no install command extracted; no package.json |  |
| [yanggaihao5-sys/dsh-sci-figures](https://github.com/yanggaihao5-sys/dsh-sci-figures) | 1 | no install command extracted; no package.json |  |
| [yellpoliovirusvaccine37/dsh-launcher](https://github.com/yellpoliovirusvaccine37/dsh-launcher) | 1 | README unreachable on main |  |
| [yesterday06/dsh-Ycp](https://github.com/yesterday06/dsh-Ycp) | 1 | no install command extracted; no package.json | dsh plugin --profile desktop 安装，必须 pnpm add + 改 bundles。 |
| [yoobinkim541/dsh-figma-mcp](https://github.com/yoobinkim541/dsh-figma-mcp) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Yves11923331/dsh-go-march7th](https://github.com/Yves11923331/dsh-go-march7th) | 1 | no install command extracted; no package.json |  |
| [zdjmrq/dsh-text-open-source](https://github.com/zdjmrq/dsh-text-open-source) | 1 | no install command extracted; no package.json |  |
| [zhanghaoyudeyouxiang-sketch/dsbot-antigravity-bridge](https://github.com/zhanghaoyudeyouxiang-sketch/dsbot-antigravity-bridge) | 1 | no install command extracted; no package.json |  |
| [zhinuorao-ship-it/dsh-ascii-binary](https://github.com/zhinuorao-ship-it/dsh-ascii-binary) | 1 | no install command extracted; no package.json |  |
| [Zhucy123/dsh-delegation](https://github.com/Zhucy123/dsh-delegation) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [zhuyeqi/dsh-plugin](https://github.com/zhuyeqi/dsh-plugin) | 1 | no install command extracted; no package.json | dsh plugin --profile web add github:zhuyeqi/dsh-plugin/&lt;插件目录&gt; |
| [ZIRAN456/dsh-plugins](https://github.com/ZIRAN456/dsh-plugins) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [zjlgy610/dsh-memory-plugins](https://github.com/zjlgy610/dsh-memory-plugins) | 1 | no install command extracted; no package.json |  |
| [137qufh/dsh-ctxpatch](https://github.com/137qufh/dsh-ctxpatch) | 0 | npm package dsh-ctxpatch does not exist; package.json declares no dsh bundle | dsh plugin add dsh-ctxpatch |
| [15926719006/dsh-plugins-market](https://github.com/15926719006/dsh-plugins-market) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [1x1-lab/dsh-start](https://github.com/1x1-lab/dsh-start) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [2073493463-crypto/dsh-splash-animation-setup](https://github.com/2073493463-crypto/dsh-splash-animation-setup) | 0 | no install command extracted; no package.json |  |
| [22225555wwwww/dsh-exec-trace](https://github.com/22225555wwwww/dsh-exec-trace) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [222406569/dsh-uitest](https://github.com/222406569/dsh-uitest) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [334456777/dsh_plugins](https://github.com/334456777/dsh_plugins) | 0 | no install command extracted; no package.json |  |

