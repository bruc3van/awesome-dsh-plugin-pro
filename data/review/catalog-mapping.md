# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-10。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **24**
- 待裁决总计 / total review: **24**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（24）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [titanwings/distilly](https://github.com/titanwings/distilly) | 27088 | no install command extracted; package.json declares no dsh bundle |  |
| [foryourhealth111-pixel/Vibe-Skills](https://github.com/foryourhealth111-pixel/Vibe-Skills) | 3867 | no install command extracted; no package.json |  |
| [Alisa0808/vox-director](https://github.com/Alisa0808/vox-director) | 3514 | no install command extracted; package.json declares no dsh bundle |  |
| [MemTensor/memmy-agent](https://github.com/MemTensor/memmy-agent) | 2383 | no install command extracted; package.json declares no dsh bundle |  |
| [oceanbase/powercontext](https://github.com/oceanbase/powercontext) | 2088 | no install command extracted; no package.json |  |
| [agentrq/agentrq](https://github.com/agentrq/agentrq) | 1210 | command is not a concrete paste-safe \`dsh plugin\` invocation; no package.json | npx @deepseek-ai/dsh plugin --profile agentrq-&lt;workspace&gt; add @agentrq/dsh-plugin-agentrq |
| [vostride/agent-qa](https://github.com/vostride/agent-qa) | 836 | no install command extracted; package.json declares no dsh bundle |  |
| [xiaods/k8e](https://github.com/xiaods/k8e) | 520 | no install command extracted; no package.json |  |
| [SepineTam/mcp-for-stata](https://github.com/SepineTam/mcp-for-stata) | 285 | no install command extracted; no package.json |  |
| [Inference1/clarify-intent-and-establish-shared-understanding](https://github.com/Inference1/clarify-intent-and-establish-shared-understanding) | 205 | no install command extracted; no package.json |  |
| [JingxuanC/causal-memory](https://github.com/JingxuanC/causal-memory) | 112 | no install command extracted; no package.json | dsh plugin --profile web add "$PWD/dsh-plugin" (needs the |
| [lemonhall/asd-ste100-skill-zh](https://github.com/lemonhall/asd-ste100-skill-zh) | 108 | no install command extracted; no package.json |  |
| [dustinliang666-blip/lava-mcp](https://github.com/dustinliang666-blip/lava-mcp) | 100 | no install command extracted; no package.json |  |
| [phoenixlucky/zerotoken-skill](https://github.com/phoenixlucky/zerotoken-skill) | 20 | no install command extracted; package.json declares no dsh bundle |  |
| [Ralirael/dsh-life-planner](https://github.com/Ralirael/dsh-life-planner) | 10 | no install command extracted; no package.json |  |
| [bojansandhaus/tool-repair-skill-for-hermes-and-opencode](https://github.com/bojansandhaus/tool-repair-skill-for-hermes-and-opencode) | 3 | no install command extracted; no package.json |  |
| [Bowen-tagsys/dsh-research-kit](https://github.com/Bowen-tagsys/dsh-research-kit) | 2 | no install command extracted; no package.json | dsh plugin --profile desktop add . The installer therefore uses the built-in pnpm inside ~/.dsh/profiles/desktop and registers local plugins via symlink |
| [dafeiyu1342/anima-engine](https://github.com/dafeiyu1342/anima-engine) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [felix-lius/design-patent-views](https://github.com/felix-lius/design-patent-views) | 2 | no install command extracted; no package.json |  |
| [lnice/agent-gui-team](https://github.com/lnice/agent-gui-team) | 2 | no install command extracted; no package.json |  |
| [wula1223/dsh-plugin-dev](https://github.com/wula1223/dsh-plugin-dev) | 2 | no install command extracted; no package.json |  |
| [yangyanlu06/douyin-api-bypass](https://github.com/yangyanlu06/douyin-api-bypass) | 2 | no install command extracted; no package.json |  |
| [Yourtsao/Offical-paper-Wrighting--Chinese--skill](https://github.com/Yourtsao/Offical-paper-Wrighting--Chinese--skill) | 2 | no install command extracted; no package.json |  |
| [zuomeizuoyang/legado-reader](https://github.com/zuomeizuoyang/legado-reader) | 2 | no install command extracted; package.json declares no dsh bundle |  |

