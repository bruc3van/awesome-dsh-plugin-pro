# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-11。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **26**
- 待裁决总计 / total review: **26**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（26）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [Piccolo123/url-manager](https://github.com/Piccolo123/url-manager) | 3 | no install command extracted; no package.json |  |
| [KXL946/dsh-multi-model-council](https://github.com/KXL946/dsh-multi-model-council) | 2 | no install command extracted; no package.json |  |
| [comeonzhj/dsh-recording-suite](https://github.com/comeonzhj/dsh-recording-suite) | 1 | no install command extracted; no package.json |  |
| [czlovelyq/plugscan](https://github.com/czlovelyq/plugscan) | 1 | no install command extracted; no package.json | dsh plugin --profile desktop add "&lt;clone&gt;/dsh-plugin" |
| [Hubert-hwk/dsh-loop-doctor](https://github.com/Hubert-hwk/dsh-loop-doctor) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [juliandzzz/dsh-ptc-kit](https://github.com/juliandzzz/dsh-ptc-kit) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [MagicalYuYu/vizreport](https://github.com/MagicalYuYu/vizreport) | 1 | no install command extracted; no package.json |  |
| [Maopk/dsh-termux-kit](https://github.com/Maopk/dsh-termux-kit) | 1 | no install command extracted; no package.json |  |
| [MarOrZou/qwen-video-skill](https://github.com/MarOrZou/qwen-video-skill) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [mermergi/TTS-Server-for-DSH](https://github.com/mermergi/TTS-Server-for-DSH) | 1 | no install command extracted; no package.json |  |
| [metabolism-tools/workspace-metabolism](https://github.com/metabolism-tools/workspace-metabolism) | 1 | no install command extracted; no package.json |  |
| [phoenixlucky/business-data-analyst-skill](https://github.com/phoenixlucky/business-data-analyst-skill) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [phoenixlucky/weiliaozi-skill](https://github.com/phoenixlucky/weiliaozi-skill) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [psychiiii/dsh-three-window](https://github.com/psychiiii/dsh-three-window) | 1 | no install command extracted; no package.json |  |
| [ReGMeIoN/cancer-meta-pipeline](https://github.com/ReGMeIoN/cancer-meta-pipeline) | 1 | no install command extracted; no package.json |  |
| [renpengfei1027/dsh-web-notify](https://github.com/renpengfei1027/dsh-web-notify) | 1 | no install command extracted; no package.json | dsh plugin --profile web add link:"$PWD/harness-notifier" |
| [retampweb/dsh-have-voice](https://github.com/retampweb/dsh-have-voice) | 1 | no install command extracted; no package.json |  |
| [sch246/dsh-warm-minimal](https://github.com/sch246/dsh-warm-minimal) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Sculptor815/scrna-seq-workbench](https://github.com/Sculptor815/scrna-seq-workbench) | 1 | no install command extracted; no package.json |  |
| [SDQ2006/dsh-teamo-effect](https://github.com/SDQ2006/dsh-teamo-effect) | 1 | no install command extracted; no package.json | dsh plugin --profile desktop add . |
| [Shelaghfahrenheit482/dsh-mini](https://github.com/Shelaghfahrenheit482/dsh-mini) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [shiyangjian6-code/dsh-new-chat](https://github.com/shiyangjian6-code/dsh-new-chat) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [simonwen-oss/windows-context-menu-cleanup](https://github.com/simonwen-oss/windows-context-menu-cleanup) | 1 | no install command extracted; no package.json |  |
| [sskkde/dsh-oh-my-agent](https://github.com/sskkde/dsh-oh-my-agent) | 1 | README unreachable on main |  |
| [SssoGin/MALTS](https://github.com/SssoGin/MALTS) | 1 | no install command extracted; no package.json |  |
| [StellarDX/DetailedInfoGen-AI-Ready](https://github.com/StellarDX/DetailedInfoGen-AI-Ready) | 1 | no install command extracted; no package.json |  |

