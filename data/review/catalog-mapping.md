# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-25。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **44**
- 待裁决总计 / total review: **44**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（44）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [baihui3311/dsh-mrp](https://github.com/baihui3311/dsh-mrp) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [ganglier/dsh-brigade](https://github.com/ganglier/dsh-brigade) | 0 | command is not a concrete paste-safe \`dsh plugin\` invocation; no package.json | dsh plugin --profile &lt;profile&gt; add github:ganglier/dsh-brigade#path:/packages/dsh-brigade |
| [hardcandydemoralisation573/dsh-xiaoyao-skins](https://github.com/hardcandydemoralisation573/dsh-xiaoyao-skins) | 0 | no install command extracted; no package.json |  |
| [HarryKong824/fde-copilot](https://github.com/HarryKong824/fde-copilot) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Harrypotttttttter/agent-skills-showcase](https://github.com/Harrypotttttttter/agent-skills-showcase) | 0 | npm package @Harrypotttttttter/agent-skills-showcase does not exist; no package.json | npx -y @deepseek-ai/dsh plugin add @Harrypotttttttter/agent-skills-showcase |
| [hccccc01333/dsh-report-card](https://github.com/hccccc01333/dsh-report-card) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add dsh-client-ui-report-panel |
| [henry1996-yl/dsh-work-notes](https://github.com/henry1996-yl/dsh-work-notes) | 0 | README unreachable on main |  |
| [hero-jianghaojie/research-paper-style](https://github.com/hero-jianghaojie/research-paper-style) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add "&lt;本仓库路径&gt;\\plugin" |
| [HHH84h/deepseek-harness-side-chat](https://github.com/HHH84h/deepseek-harness-side-chat) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [HHpetra/dsh-hk-craft](https://github.com/HHpetra/dsh-hk-craft) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile craft-smoke add ./packages/dsh-hk-craft |
| [hinanawiQ-hys/dsh-amadeus-pet](https://github.com/hinanawiQ-hys/dsh-amadeus-pet) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [hiqishen/dsh-plugins](https://github.com/hiqishen/dsh-plugins) | 0 | unsupported source url:git+https://github.com/hiqishen/dsh-plugins.git#install/dsh-webref; package.json declares no dsh bundle | dsh plugin --profile web add 'git+https://github.com/hiqishen/dsh-plugins.git#install/dsh-webref' |
| [hiyisen/dsh-plugin](https://github.com/hiyisen/dsh-plugin) | 0 | no install command extracted; no package.json |  |
| [HKYukina/dsh-star-pet](https://github.com/HKYukina/dsh-star-pet) | 0 | no install command extracted; no package.json |  |
| [holderlink/blue-fat-fish-toolkit](https://github.com/holderlink/blue-fat-fish-toolkit) | 0 | github target holderlink/fishclick is not this repository; github target holderlink/dsh-video-preflight is not this repository; github target holderlink/dsh-plugin-release is not this repository; no package.json | dsh plugin --profile desktop add github:holderlink/fishclick |
| [hoogte-oile/gh-gitlab](https://github.com/hoogte-oile/gh-gitlab) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [hsajdh/dsh-codearts-task-queue](https://github.com/hsajdh/dsh-codearts-task-queue) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [huangye0623-creator/dsh-web-search-router](https://github.com/huangye0623-creator/dsh-web-search-router) | 0 | no install command extracted; no package.json |  |
| [huangzhilin-hzl/dsh-web-search-searxng](https://github.com/huangzhilin-hzl/dsh-web-search-searxng) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add link:/path/to/dsh-web-search-searxng |
| [huanlanmie/dsh-era](https://github.com/huanlanmie/dsh-era) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add "link:$(pwd)/plugin" |
| [huanlin-labs/dsh-policy-validator](https://github.com/huanlin-labs/dsh-policy-validator) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [HuayiDudu/Pixel-agent-studio](https://github.com/HuayiDudu/Pixel-agent-studio) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [hugo2046/dsh-ascii-sharks-skin](https://github.com/hugo2046/dsh-ascii-sharks-skin) | 0 | no install command extracted; no package.json |  |
| [huihui4399/dsh-ssh-explorer](https://github.com/huihui4399/dsh-ssh-explorer) | 0 | no install command extracted; no package.json |  |
| [huiyaoxingkong/dsh-privacy-mode](https://github.com/huiyaoxingkong/dsh-privacy-mode) | 0 | no install command extracted; no package.json |  |
| [hvdxxx/deepseek-harness-ru](https://github.com/hvdxxx/deepseek-harness-ru) | 0 | no install command extracted; no package.json | dsh plugin add сам подключает его к профилю |
| [hy-sde/dsh-llm-slots](https://github.com/hy-sde/dsh-llm-slots) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin add is not an |
| [hy-sde/dsh-openwiki](https://github.com/hy-sde/dsh-openwiki) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin add route: install both as plain dependencies (the tool |
| [hyssshnbbis/dsh-local-model-supervisor](https://github.com/hyssshnbbis/dsh-local-model-supervisor) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add link:&lt;this repo&gt;/plugin |
| [hZsFN/dsh-image-bridge](https://github.com/hZsFN/dsh-image-bridge) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [hzzzcyn/dsh-notice-helper](https://github.com/hzzzcyn/dsh-notice-helper) | 0 | no install command extracted; no package.json | dsh plugin add 接的是本地路径或 git 地址，裸包名会去 npm registry 找。 |
| [iamvinico/dsh](https://github.com/iamvinico/dsh) | 0 | command is not a concrete paste-safe \`dsh plugin\` invocation; no package.json | dsh plugin --profile &lt;name&gt; add @iamvinico/dsh |
| [ibz13145210/dsh-plugin-package](https://github.com/ibz13145210/dsh-plugin-package) | 0 | README unreachable on main |  |
| [ICE03E/dsh-ecosystem-audit](https://github.com/ICE03E/dsh-ecosystem-audit) | 0 | README unreachable on main |  |
| [icrefin/dsh-mcp-mgr](https://github.com/icrefin/dsh-mcp-mgr) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [ihodorchenko/dsh-futuristic-themes](https://github.com/ihodorchenko/dsh-futuristic-themes) | 0 | no install command extracted; no package.json |  |
| [iibyteCoder/dsh-plugins](https://github.com/iibyteCoder/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;name&gt; add link:D:\\myprojects\\code\\dsh-plugins\\packages\\control-hub |
| [ikomom/dsh-a-share-assistant](https://github.com/ikomom/dsh-a-share-assistant) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [ilharp/dsh-im-more](https://github.com/ilharp/dsh-im-more) | 0 | npm @deepseek-ai/dsh-im-bundle belongs to deepseek-ai/deepseek-harness; package.json declares no dsh bundle | dsh plugin --profile web add @deepseek-ai/dsh-im-bundle dsh-im-more &lt;平台插件&gt; |
| [imcaibaicai/outbox](https://github.com/imcaibaicai/outbox) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [imwhatiam/dsh-plugins](https://github.com/imwhatiam/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [inficc/xiaohan-desktop-companion](https://github.com/inficc/xiaohan-desktop-companion) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add "link:./pet" |
| [InformationDS/DSHAIKanBan](https://github.com/InformationDS/DSHAIKanBan) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [invu1318/dsh-pet-ko](https://github.com/invu1318/dsh-pet-ko) | 0 | no install command extracted; no package.json |  |

