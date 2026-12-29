# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-29。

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
| [vostride/vostride](https://github.com/vostride/vostride) | 848 | no install command extracted; package.json declares no dsh bundle |  |
| [XiaoleC05/dsh-harness-engines](https://github.com/XiaoleC05/dsh-harness-engines) | 1 | unsupported source url:https://github.com/XiaoleC05/dsh-harness-engines/releases/download/engines-v0.5.1/dsh-harness-bundle-0.5.1.tgz; package.json declares no dsh bundle | dsh plugin --profile desktop add -w "https://github.com/XiaoleC05/dsh-harness-engines/releases/download/engines-v0.5.1/dsh-harness-bundle-0.5.1.tgz" |
| [231g-sudo/DshTaskProgressOverlay](https://github.com/231g-sudo/DshTaskProgressOverlay) | 0 | no install command extracted; no package.json |  |
| [a-molecule-of-ATP/dsh-local-models](https://github.com/a-molecule-of-ATP/dsh-local-models) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [charlotte-lxy/dreamcatcher-dsh](https://github.com/charlotte-lxy/dreamcatcher-dsh) | 0 | no install command extracted; no package.json |  |
| [CM-idea/DeepSeek-DHP](https://github.com/CM-idea/DeepSeek-DHP) | 0 | no install command extracted; no package.json |  |
| [gintamamadao/dsh-session-spyglass](https://github.com/gintamamadao/dsh-session-spyglass) | 0 | command is not a concrete paste-safe \`dsh plugin\` invocation; package.json declares no dsh bundle | dsh plugin --profile &lt;profile&gt; add dsh-session-spyglass |
| [gintamamadao/dsh-voice-sayprompt](https://github.com/gintamamadao/dsh-voice-sayprompt) | 0 | command is not a concrete paste-safe \`dsh plugin\` invocation; package.json declares no dsh bundle | dsh plugin --profile &lt;profile&gt; add dsh-voice-sayprompt |
| [hobbescalvin414-tech/rehearsal](https://github.com/hobbescalvin414-tech/rehearsal) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [jack0752168/wenshucha-legal-skills](https://github.com/jack0752168/wenshucha-legal-skills) | 0 | no install command extracted; no package.json |  |
| [laglangyue/chat-prd-html](https://github.com/laglangyue/chat-prd-html) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Lijiajin95/ForgeLoop](https://github.com/Lijiajin95/ForgeLoop) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [lingda-ai/skyport-kit](https://github.com/lingda-ai/skyport-kit) | 0 | npm @lingda-ai/dsh-plugin-skyport-kit belongs to lingdawork/dsh-plugin-skyport-kit; package.json declares no dsh bundle | dsh plugin add @lingda-ai/dsh-plugin-skyport-kit |
| [lingsheng-master/dsh-yuniang-overlay](https://github.com/lingsheng-master/dsh-yuniang-overlay) | 0 | README unreachable on main |  |
| [lingsheng-master/dsh-yuniang-voice](https://github.com/lingsheng-master/dsh-yuniang-voice) | 0 | README unreachable on main |  |
| [Linmuzi9156/dsh-hybrid-shell](https://github.com/Linmuzi9156/dsh-hybrid-shell) | 0 | no install command extracted; no package.json |  |
| [Lionad-Morotar/dsh-plugins](https://github.com/Lionad-Morotar/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [lisongxuan/dsh-codex-workflow](https://github.com/lisongxuan/dsh-codex-workflow) | 0 | no install command extracted; no package.json |  |
| [litingyes/dsh-plugins](https://github.com/litingyes/dsh-plugins) | 0 | no install command extracted; no package.json |  |
| [little3tar/dsh-backup](https://github.com/little3tar/dsh-backup) | 0 | no install command extracted; no package.json |  |
| [liu203569820-cpu/dsh-hotspot-collector](https://github.com/liu203569820-cpu/dsh-hotspot-collector) | 0 | no install command extracted; no package.json |  |
| [liu203569820-cpu/solo-cockpit](https://github.com/liu203569820-cpu/solo-cockpit) | 0 | no install command extracted; no package.json |  |
| [liupengyang-1008/dsh-plugin-development](https://github.com/liupengyang-1008/dsh-plugin-development) | 0 | no install command extracted; no package.json | dsh plugin add 安装，也不进入任何 DSH profile；它帮你产出的那个 dsh.bundle 包，才是能装进 DSH 的东西。 |
| [liuyun847/dsh-coordinator-suite](https://github.com/liuyun847/dsh-coordinator-suite) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin add 并让它自动加入了 bundles ，重新跑一次安装器即可清理。 |
| [liuyun847/dsh-plugins](https://github.com/liuyun847/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [lolkekjopgargon/dsh-work-space](https://github.com/lolkekjopgargon/dsh-work-space) | 0 | no install command extracted; no package.json |  |
| [LOWRUI/google-rust-style](https://github.com/LOWRUI/google-rust-style) | 0 | no install command extracted; no package.json |  |
| [lplalbert/deepseekhermes-codex-bridge](https://github.com/lplalbert/deepseekhermes-codex-bridge) | 0 | no install command extracted; no package.json |  |
| [luckyunhao/dsh-memory-wbh](https://github.com/luckyunhao/dsh-memory-wbh) | 0 | no install command extracted; no package.json |  |
| [LuminariSoftwares/stack-guardian](https://github.com/LuminariSoftwares/stack-guardian) | 0 | no install command extracted; no package.json |  |
| [luoyukun3-oss/gh-my-posts](https://github.com/luoyukun3-oss/gh-my-posts) | 0 | no install command extracted; no package.json |  |
| [Lutra23/dsh-forge-context](https://github.com/Lutra23/dsh-forge-context) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [luxiaosen1995/dsh-zhiku](https://github.com/luxiaosen1995/dsh-zhiku) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin add 首次 exit 0（无需 exact-version 豁免）；② 崩溃遗留 job 在重启后首个 plan_batch / start_batch 前完成队列初始化（ await queue.init() + getActiveBatchBvids 防御性初始化），自动 key/计划正确排除在跑 BV，计划 empty 补 inFlightJobIds ；③ 插件侧  |
| [lvy-jsd/dsh-tool-ultra](https://github.com/lvy-jsd/dsh-tool-ultra) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add @lvy-jsd/dsh-tool-ultra-core @lvy-jsd/dsh-tool-ultra-classifier-rules |
| [lvzhuojun/dsh-companion-memory](https://github.com/lvzhuojun/dsh-companion-memory) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;你的 profile&gt; add ./dsh-her-life-&lt;版本&gt;.tgz |
| [LwaitY/labview-agent-plugin](https://github.com/LwaitY/labview-agent-plugin) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add "&lt;仓库绝对路径&gt;/dsh-plugin-labview" ，重启 DSH 并新开会话 → 见 \[dsh-plugin-labview/INSTALL.md\](dsh-plugin-labview/INSTALL.md) \| |
| [lwwwj/dsh-whale-widget-naiwa-role](https://github.com/lwwwj/dsh-whale-widget-naiwa-role) | 0 | no install command extracted; no package.json |  |
| [lx00924-lx/dsh-type-text](https://github.com/lx00924-lx/dsh-type-text) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [maanfa/dsh-plugins](https://github.com/maanfa/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [maburykh-gif/dsh-plugins](https://github.com/maburykh-gif/dsh-plugins) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [MapleAllen/Aura-Translation](https://github.com/MapleAllen/Aura-Translation) | 0 | no install command extracted; package.json declares no dsh bundle |  |
| [Matrevi/awesome-tdx-finance-toolbox](https://github.com/Matrevi/awesome-tdx-finance-toolbox) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add "$PWD/dist/dsh-tdx-finance-toolbox-1.0.0.tgz" |
| [MaxEvansLiuer/dsh-window-control](https://github.com/MaxEvansLiuer/dsh-window-control) | 0 | no install command extracted; no package.json |  |
| [MaybeMeibeMaybi/dsh-lan-remote-access](https://github.com/MaybeMeibeMaybi/dsh-lan-remote-access) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add "file:E:/dsh-vendor/dsh-entry-startup" |
| [mcsweb/dsh-plugin-team-chat](https://github.com/mcsweb/dsh-plugin-team-chat) | 0 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile team add &lt;путь&gt; . |
| [mengxiaoxian/lookover](https://github.com/mengxiaoxian/lookover) | 0 | no install command extracted; no package.json | dsh plugin --profile desktop add dsh-bubble@0.3.5 dsh-look@0.1.1 |
| [miaokingsoft/Doomsday-Game-ember-radio-skill](https://github.com/miaokingsoft/Doomsday-Game-ember-radio-skill) | 0 | no install command extracted; no package.json |  |

