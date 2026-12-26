# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-26。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **47**
- 待裁决总计 / total review: **47**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（47）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [xsnj-9527/plugins](https://github.com/xsnj-9527/plugins) | 1 | unsupported source url:git+https://github.com/xsnj-9527/plugins.git#main&amp;path:/dsh-swarm; no package.json | dsh plugin --profile desktop add ./infinite-canvas ；OpenCode 等走 MCP + skills/ \| |
| [cherrchen/dsh-fusion-preset](https://github.com/cherrchen/dsh-fusion-preset) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add /path/to/repo/packages/bundle |
| [Curreg/audit-fast](https://github.com/Curreg/audit-fast) | 0 | no install command extracted; no package.json |  |
| [dc165015/dsh-plugins](https://github.com/dc165015/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;profile&gt; add dsh-session-queue-badge |
| [Electra-Pleiades/crystal-ice-cursors](https://github.com/Electra-Pleiades/crystal-ice-cursors) | 0 | no install command extracted; no package.json |  |
| [HAjmYA/dsh-shell-pool](https://github.com/HAjmYA/dsh-shell-pool) | 0 | no install command extracted; no package.json | dsh plugin --profile &lt;profile&gt; add &lt;repo&gt;/packages/dsh-shell-pool |
| [iona095/DSH_Addy-Agent](https://github.com/iona095/DSH_Addy-Agent) | 0 | no install command extracted; no package.json |  |
| [Islamify-ai/islamify-deepseek-plugin](https://github.com/Islamify-ai/islamify-deepseek-plugin) | 0 | no install command extracted; no package.json |  |
| [ixww/dsh-plugins](https://github.com/ixww/dsh-plugins) | 0 | command is not a concrete paste-safe \`dsh plugin\` invocation; no package.json | dsh plugin --profile &lt;profile&gt; add ./dsh-scapi-media |
| [jack-chai-work/dsh-work-window](https://github.com/jack-chai-work/dsh-work-window) | 0 | no install command extracted; no package.json |  |
| [jackiezyj0623-sudo/dsh-memory-audit](https://github.com/jackiezyj0623-sudo/dsh-memory-audit) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [janosseaworthy466/dsh-diagram](https://github.com/janosseaworthy466/dsh-diagram) | 0 | README unreachable on main |  |
| [Jegozhou/dsh-scale-commander](https://github.com/Jegozhou/dsh-scale-commander) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Jensen-Yao/dsh-deepexcel](https://github.com/Jensen-Yao/dsh-deepexcel) | 0 | no install command extracted; no package.json |  |
| [jeremytenjo/dsh-plugin-infinite-split-tabs](https://github.com/jeremytenjo/dsh-plugin-infinite-split-tabs) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin add package. |
| [jiawood2006/construction-project-management](https://github.com/jiawood2006/construction-project-management) | 0 | no install command extracted; no package.json |  |
| [jiawood2006/de-ai-writer](https://github.com/jiawood2006/de-ai-writer) | 0 | no install command extracted; no package.json |  |
| [jiawood2006/doc-ocr](https://github.com/jiawood2006/doc-ocr) | 0 | no install command extracted; no package.json |  |
| [jiawood2006/ecommerce-material-studio](https://github.com/jiawood2006/ecommerce-material-studio) | 0 | no install command extracted; no package.json |  |
| [jiawood2006/video-to-text](https://github.com/jiawood2006/video-to-text) | 0 | no install command extracted; no package.json |  |
| [jinghoor/dsh-remote-workspaces](https://github.com/jinghoor/dsh-remote-workspaces) | 0 | no install command extracted; no package.json |  |
| [Jinleichuangshi/dsh-normalization](https://github.com/Jinleichuangshi/dsh-normalization) | 0 | README unreachable on main |  |
| [jinlinhu77-maker/dsh-qinglan-skin](https://github.com/jinlinhu77-maker/dsh-qinglan-skin) | 0 | no install command extracted; no package.json |  |
| [JJDonald/dsh-telegram-login-approval](https://github.com/JJDonald/dsh-telegram-login-approval) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [joe214214/harness-upgrade](https://github.com/joe214214/harness-upgrade) | 0 | no install command extracted; no package.json |  |
| [Johnetordoff/osf-open](https://github.com/Johnetordoff/osf-open) | 0 | no install command extracted; no package.json |  |
| [jonah791/dsh-agent-ask-timeout](https://github.com/jonah791/dsh-agent-ask-timeout) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-context-steward](https://github.com/jonah791/dsh-agent-context-steward) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-emotion](https://github.com/jonah791/dsh-agent-emotion) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-lifecycle](https://github.com/jonah791/dsh-agent-lifecycle) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-memsample](https://github.com/jonah791/dsh-agent-memsample) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-nodeforge](https://github.com/jonah791/dsh-agent-nodeforge) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-preflight](https://github.com/jonah791/dsh-agent-preflight) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-reflection](https://github.com/jonah791/dsh-agent-reflection) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-repair](https://github.com/jonah791/dsh-agent-repair) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-skill-lifecycle](https://github.com/jonah791/dsh-agent-skill-lifecycle) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-speculate](https://github.com/jonah791/dsh-agent-speculate) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-toolface](https://github.com/jonah791/dsh-agent-toolface) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-trigger](https://github.com/jonah791/dsh-agent-trigger) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-watchdog](https://github.com/jonah791/dsh-agent-watchdog) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-ask-evidence-gate](https://github.com/jonah791/dsh-ask-evidence-gate) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-closure-ledger](https://github.com/jonah791/dsh-closure-ledger) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-download-pro](https://github.com/jonah791/dsh-download-pro) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-durable-task](https://github.com/jonah791/dsh-durable-task) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-evidence-router](https://github.com/jonah791/dsh-evidence-router) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-evolution-core](https://github.com/jonah791/dsh-evolution-core) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-experience-policy](https://github.com/jonah791/dsh-experience-policy) | 0 | no install command extracted; package.json declares no dsh bundle |  |

