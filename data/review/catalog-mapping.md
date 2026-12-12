# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --apply --write-report` 生成于 2026-12-12。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **200**
- 自动补充 / auto-applied: **198**（manifest 证据 182）
- 本轮新增待裁决 / new review: **2**
- 结转待裁决 / carried forward: **57**
- 待裁决总计 / total review: **59**

## 自动补充 / Auto-applied（198）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| [xlennart/dsh-auto-review-jev](https://github.com/xlennart/dsh-auto-review-jev) | 1 | `github:xlennart/dsh-auto-review-jev` | manifest@package.json#dsh |
| [xling001/dsh-narrative-memory](https://github.com/xling001/dsh-narrative-memory) | 1 | `github:xling001/dsh-narrative-memory` | manifest@package.json#dsh |
| [xnn-08/dsh-mathpad](https://github.com/xnn-08/dsh-mathpad) | 1 | `github:xnn-08/dsh-mathpad` | manifest@package.json#dsh |
| [xoykor/dsh-searxng](https://github.com/xoykor/dsh-searxng) | 1 | `github:xoykor/dsh-searxng` | manifest@package.json#dsh |
| [xqe-bkflda/dshgo-ego-remote](https://github.com/xqe-bkflda/dshgo-ego-remote) | 1 | `npm:dshgo-ego-remote` | manifest@package.json (npm repository match) |
| [xsdao/dsh-workbuddy-token](https://github.com/xsdao/dsh-workbuddy-token) | 1 | `github:xsdao/dsh-workbuddy-token` | manifest@package.json#dsh |
| [xsllo425/dsh-persona-kit](https://github.com/xsllo425/dsh-persona-kit) | 1 | `github:xsllo425/dsh-persona-kit` | manifest@package.json#dsh |
| [xu881344-droid/dsh-balance-status](https://github.com/xu881344-droid/dsh-balance-status) | 1 | `github:xu881344-droid/dsh-balance-status` | manifest@package.json#dsh |
| [xuanke66/dsh-thinking-slider](https://github.com/xuanke66/dsh-thinking-slider) | 1 | `github:xuanke66/dsh-thinking-slider` | manifest@package.json#dsh |
| [xuanqing-lab/pipeline-xhs-harness-downloads](https://github.com/xuanqing-lab/pipeline-xhs-harness-downloads) | 1 | `github:xuanqing-lab/pipeline-xhs-harness-downloads` | manifest@package.json#dsh |
| [XuanzeTech/dsh-piano](https://github.com/XuanzeTech/dsh-piano) | 1 | `github:xuanzetech/dsh-piano` | manifest@package.json#dsh |
| [xubin0628/dsh-task-notifier](https://github.com/xubin0628/dsh-task-notifier) | 1 | `github:xubin0628/dsh-task-notifier` | manifest@package.json#dsh |
| [xuboboo/dsh-video](https://github.com/xuboboo/dsh-video) | 1 | `github:xuboboo/dsh-video` | manifest@package.json#dsh |
| [XuChenXinXc/dsh-plugin-daily-summary](https://github.com/XuChenXinXc/dsh-plugin-daily-summary) | 1 | `github:xuchenxinxc/dsh-plugin-daily-summary` | manifest@package.json#dsh |
| [xuexi-guiji/studio-forge](https://github.com/xuexi-guiji/studio-forge) | 1 | `github:xuexi-guiji/studio-forge` | manifest@package.json#dsh |
| [xueyingneko/qqbridge-plus](https://github.com/xueyingneko/qqbridge-plus) | 1 | `github:xueyingneko/qqbridge-plus` | manifest@package.json#dsh |
| [xujiakai2026/dsh-status-notifier](https://github.com/xujiakai2026/dsh-status-notifier) | 1 | `github:xujiakai2026/dsh-status-notifier` | manifest@package.json#dsh |
| [xujian519/dsh-annotator](https://github.com/xujian519/dsh-annotator) | 1 | `github:xujian519/dsh-annotator` | manifest@package.json#dsh |
| [xusuyang030218/dsh-session-viz](https://github.com/xusuyang030218/dsh-session-viz) | 1 | `github:xusuyang030218/dsh-session-viz` | manifest@package.json#dsh |
| [XuYuanDaWang/dsh-session-multiselect](https://github.com/XuYuanDaWang/dsh-session-multiselect) | 1 | `github:xuyuandawang/dsh-session-multiselect` | manifest@package.json#dsh |
| [xvxianjin/dsh-doc-pane](https://github.com/xvxianjin/dsh-doc-pane) | 1 | `npm:dsh-doc-pane` | manifest@package.json (npm repository match) |
| [xx529/dsh-terminal-panel](https://github.com/xx529/dsh-terminal-panel) | 1 | `github:xx529/dsh-terminal-panel` | manifest@package.json#dsh |
| [Xxsttb/dsh-model-endpoint](https://github.com/Xxsttb/dsh-model-endpoint) | 1 | `github:xxsttb/dsh-model-endpoint` | manifest@package.json#dsh |
| [xxxiii/dsh-fish-dream](https://github.com/xxxiii/dsh-fish-dream) | 1 | `npm:dsh-fish-dream` | manifest@package.json (npm repository match) |
| [xxxiii/dsh-jump-top](https://github.com/xxxiii/dsh-jump-top) | 1 | `npm:dsh-jump-top` | manifest@package.json (npm repository match) |
| [xxxxxs-ssdd/arknits-background-plugin](https://github.com/xxxxxs-ssdd/arknits-background-plugin) | 1 | `github:xxxxxs-ssdd/arknits-background-plugin` | manifest@package.json#dsh |
| [xxxxxs-ssdd/class_choice_system](https://github.com/xxxxxs-ssdd/class_choice_system) | 1 | `github:xxxxxs-ssdd/class_choice_system` | README |
| [Xyvanlabs/dsh-prompt-enhancer](https://github.com/Xyvanlabs/dsh-prompt-enhancer) | 1 | `github:xyvanlabs/dsh-prompt-enhancer` | manifest@package.json#dsh |
| [xyzOvO/dsh-selfnote](https://github.com/xyzOvO/dsh-selfnote) | 1 | `npm:dsh-selfnote` | manifest@package.json (npm repository match) |
| [xyzOvO/dsh-wiki-notes](https://github.com/xyzOvO/dsh-wiki-notes) | 1 | `npm:dsh-wiki-notes` | manifest@package.json (npm repository match) |
| [xyzYaeMiko/dsh-deepsleep-progress](https://github.com/xyzYaeMiko/dsh-deepsleep-progress) | 1 | `github:xyzyaemiko/dsh-deepsleep-progress` | manifest@package.json#dsh |
| [y1s2y3/dsh-whiteboard](https://github.com/y1s2y3/dsh-whiteboard) | 1 | `github:y1s2y3/dsh-whiteboard` | manifest@package.json#dsh |
| [yagami-lightzxy/edugraph-learning](https://github.com/yagami-lightzxy/edugraph-learning) | 1 | `github:yagami-lightzxy/edugraph-learning` | manifest@package.json#dsh |
| [yami0310/dsh-restart-button](https://github.com/yami0310/dsh-restart-button) | 1 | `github:yami0310/dsh-restart-button` | manifest@package.json#dsh |
| [yancanny/dsh-plugin-melete](https://github.com/yancanny/dsh-plugin-melete) | 1 | `npm:dsh-plugin-melete` | manifest@package.json (npm repository match) |
| [yang726turbo/dsh-plugin-folder-search](https://github.com/yang726turbo/dsh-plugin-folder-search) | 1 | `npm:dsh-plugin-folder-search` | manifest@package.json (npm repository match) |
| [yangdw2024/wbot-lab](https://github.com/yangdw2024/wbot-lab) | 1 | `npm:@yangdw2024/wbot-lab` | README |
| [yangjh0127/dsh-lumina](https://github.com/yangjh0127/dsh-lumina) | 1 | `github:yangjh0127/dsh-lumina` | README |
| [yangkaimiaoyy/dsh-todo-transfer](https://github.com/yangkaimiaoyy/dsh-todo-transfer) | 1 | `github:yangkaimiaoyy/dsh-todo-transfer` | manifest@package.json#dsh |
| [YangShen-SWE/dsh-plugin-simple-pet](https://github.com/YangShen-SWE/dsh-plugin-simple-pet) | 1 | `github:yangshen-swe/dsh-plugin-simple-pet` | manifest@package.json#dsh |
| [yanyan-shub/dsh-fishday](https://github.com/yanyan-shub/dsh-fishday) | 1 | `github:yanyan-shub/dsh-fishday` | manifest@package.json#dsh |
| [yaodongH/dsh-vscode-bridge](https://github.com/yaodongH/dsh-vscode-bridge) | 1 | `github:yaodongh/dsh-vscode-bridge` | manifest@package.json#dsh |
| [yaorenliang/dsh-session-card](https://github.com/yaorenliang/dsh-session-card) | 1 | `npm:@yaorenliang/dsh-session-card` | manifest@package.json (npm repository match) |
| [ybniaobu/dsh-3d-viewer](https://github.com/ybniaobu/dsh-3d-viewer) | 1 | `npm:dsh-3d-viewer` | manifest@package.json (npm repository match) |
| [ybytlai78-dev/dsh-pet-chat](https://github.com/ybytlai78-dev/dsh-pet-chat) | 1 | `github:ybytlai78-dev/dsh-pet-chat` | manifest@package.json#dsh |
| [yc5991/dsh-wechatbot](https://github.com/yc5991/dsh-wechatbot) | 1 | `github:yc5991/dsh-wechatbot` | manifest@package.json#dsh |
| [ycAlphi/dsh-labscript](https://github.com/ycAlphi/dsh-labscript) | 1 | `npm:dsh-labscript` | manifest@package.json (npm repository match) |
| [ydlstartx/dsh-pdf-reader](https://github.com/ydlstartx/dsh-pdf-reader) | 1 | `github:ydlstartx/dsh-pdf-reader` | manifest@package.json#dsh |
| [yeah9right/dsh-side-chat](https://github.com/yeah9right/dsh-side-chat) | 1 | `github:yeah9right/dsh-side-chat` | manifest@package.json#dsh |
| [yeah9right/dsh-traffic-light](https://github.com/yeah9right/dsh-traffic-light) | 1 | `github:yeah9right/dsh-traffic-light` | manifest@package.json#dsh |
| [yechen0515/dsh-memory-palace](https://github.com/yechen0515/dsh-memory-palace) | 1 | `github:yechen0515/dsh-memory-palace` | manifest@package.json#dsh |
| [yekai1024/dsh-in-browser](https://github.com/yekai1024/dsh-in-browser) | 1 | `github:yekai1024/dsh-in-browser` | README |
| [yekai1024/dsh-market-index-cache](https://github.com/yekai1024/dsh-market-index-cache) | 1 | `github:yekai1024/dsh-market-index-cache` | README |
| [yekai1024/dsh-open-in-zed](https://github.com/yekai1024/dsh-open-in-zed) | 1 | `npm:open-in-zed` | README |
| [yekai1024/dsh-plugin-tabs](https://github.com/yekai1024/dsh-plugin-tabs) | 1 | `github:yekai1024/dsh-plugin-tabs` | README |
| [yesang0924-beep/dsh-glass-skin](https://github.com/yesang0924-beep/dsh-glass-skin) | 1 | `github:yesang0924-beep/dsh-glass-skin` | manifest@package.json#dsh |
| [yeweiliang7063/dsh-tcm-xueli](https://github.com/yeweiliang7063/dsh-tcm-xueli) | 1 | `npm:dsh-tcm-xueli` | manifest@package.json (npm repository match) |
| [yezisorft/dsh-paper-mode](https://github.com/yezisorft/dsh-paper-mode) | 1 | `github:yezisorft/dsh-paper-mode` | manifest@package.json#dsh |
| [yezitotempeace/dsh-agent-team-roster](https://github.com/yezitotempeace/dsh-agent-team-roster) | 1 | `github:yezitotempeace/dsh-agent-team-roster` | manifest@package.json#dsh |
| [yfwu2020/dsh-recent-sessions](https://github.com/yfwu2020/dsh-recent-sessions) | 1 | `npm:@yfwu2020/dsh-recent-sessions` | manifest@package.json (npm repository match) |
| [ygzhang-lab/dsh-coding](https://github.com/ygzhang-lab/dsh-coding) | 1 | `npm:dsh-coding` | manifest@package.json (npm repository match) |
| [yhjes2019/dsh-pulsewright](https://github.com/yhjes2019/dsh-pulsewright) | 1 | `github:yhjes2019/dsh-pulsewright` | manifest@package.json#dsh |
| [yhPrime/dsh-exp-lib-provider](https://github.com/yhPrime/dsh-exp-lib-provider) | 1 | `github:yhprime/dsh-exp-lib-provider` | manifest@package.json#dsh |
| [yhPrime/dsh-session-delete](https://github.com/yhPrime/dsh-session-delete) | 1 | `github:yhprime/dsh-session-delete` | manifest@package.json#dsh |
| [yhy854/dsh-calc-tool](https://github.com/yhy854/dsh-calc-tool) | 1 | `npm:dsh-calc-tool` | manifest@package.json (npm repository match) |
| [yhy854/zhong-wen-thinks](https://github.com/yhy854/zhong-wen-thinks) | 1 | `npm:zhong-wen-thinks` | manifest@package.json (npm repository match) |
| [YHzed/dsh-zotero-flow](https://github.com/YHzed/dsh-zotero-flow) | 1 | `github:yhzed/dsh-zotero-flow` | manifest@package.json#dsh |
| [yib0601/dsh-session-insight](https://github.com/yib0601/dsh-session-insight) | 1 | `github:yib0601/dsh-session-insight` | manifest@package.json#dsh |
| [yichenbr1888-svg/linux-commander](https://github.com/yichenbr1888-svg/linux-commander) | 1 | `npm:dsh-linux-commander` | manifest@package.json (npm repository match) |
| [yijiezhong/dsh-output-setting](https://github.com/yijiezhong/dsh-output-setting) | 1 | `npm:dsh-output-setting` | manifest@package.json (npm repository match) |
| [yingchaoyi/dsh-air-sense](https://github.com/yingchaoyi/dsh-air-sense) | 1 | `github:yingchaoyi/dsh-air-sense` | manifest@package.json#dsh |
| [yinque91/dsh-live-narrator](https://github.com/yinque91/dsh-live-narrator) | 1 | `github:yinque91/dsh-live-narrator` | manifest@package.json#dsh |
| [yinsiyuan83/dsh-plugin-skill-library](https://github.com/yinsiyuan83/dsh-plugin-skill-library) | 1 | `npm:dsh-plugin-skill-library` | manifest@package.json (npm repository match) |
| [YIRC99/dsh-jev-context](https://github.com/YIRC99/dsh-jev-context) | 1 | `github:yirc99/dsh-jev-context` | manifest@package.json#dsh |
| [yishuiliufang/dsh-relaunch](https://github.com/yishuiliufang/dsh-relaunch) | 1 | `npm:@yishuiliufang/dsh-relaunch` | manifest@package.json (npm repository match) |
| [yishuiliufang/dsh-wsl-first](https://github.com/yishuiliufang/dsh-wsl-first) | 1 | `npm:dsh-wsl-first` | manifest@package.json (npm repository match) |
| [yixiuzhemu/Remote-Task](https://github.com/yixiuzhemu/Remote-Task) | 1 | `github:yixiuzhemu/remote-task` | manifest@package.json#dsh |
| [YizhouLouisLu/dsh-select-ask](https://github.com/YizhouLouisLu/dsh-select-ask) | 1 | `github:yizhoulouislu/dsh-select-ask` | manifest@package.json#dsh |
| [yjx838835684-maker/dsh-Gwen-wechat](https://github.com/yjx838835684-maker/dsh-Gwen-wechat) | 1 | `github:yjx838835684-maker/dsh-gwen-wechat` | manifest@package.json#dsh |
| [yl216/dsh-approval-alert](https://github.com/yl216/dsh-approval-alert) | 1 | `github:yl216/dsh-approval-alert` | manifest@package.json#dsh |
| [yloong0116-png/dsh-constellation-picker](https://github.com/yloong0116-png/dsh-constellation-picker) | 1 | `npm:dsh-constellation-picker` | manifest@package.json (npm repository match) |
| [ymwang92/dsh-refkeeper](https://github.com/ymwang92/dsh-refkeeper) | 1 | `npm:dsh-refkeeper` | manifest@package.json (npm repository match) |
| [yoinchen23-oss/dsh-message-branch](https://github.com/yoinchen23-oss/dsh-message-branch) | 1 | `github:yoinchen23-oss/dsh-message-branch` | manifest@package.json#dsh |
| [yomisix37/dsh-cite-ask](https://github.com/yomisix37/dsh-cite-ask) | 1 | `github:yomisix37/dsh-cite-ask` | manifest@package.json#dsh |
| [you112358/dsh-cache-cleaner](https://github.com/you112358/dsh-cache-cleaner) | 1 | `github:you112358/dsh-cache-cleaner` | manifest@package.json#dsh |
| [youyouiooi/dsh-mcp-skill-hub](https://github.com/youyouiooi/dsh-mcp-skill-hub) | 1 | `github:youyouiooi/dsh-mcp-skill-hub` | manifest@package.json#dsh |
| [yoyume374/dsh-agent-mail](https://github.com/yoyume374/dsh-agent-mail) | 1 | `github:yoyume374/dsh-agent-mail` | manifest@package.json#dsh |
| [YSwo-fei/dsh-api-heal](https://github.com/YSwo-fei/dsh-api-heal) | 1 | `github:yswo-fei/dsh-api-heal` | manifest@package.json#dsh |
| [yuan-source-666/dsh-ptc-discipline](https://github.com/yuan-source-666/dsh-ptc-discipline) | 1 | `github:yuan-source-666/dsh-ptc-discipline` | manifest@package.json#dsh |
| [yuan-xin-9997/dsh-config-transfer](https://github.com/yuan-xin-9997/dsh-config-transfer) | 1 | `github:yuan-xin-9997/dsh-config-transfer` | manifest@package.json#dsh |
| [yuan-xin-9997/dsh-global-session-search](https://github.com/yuan-xin-9997/dsh-global-session-search) | 1 | `github:yuan-xin-9997/dsh-global-session-search` | manifest@package.json#dsh |
| [yuanmu8/dsh-yuanmu-douyin-workbench](https://github.com/yuanmu8/dsh-yuanmu-douyin-workbench) | 1 | `github:yuanmu8/dsh-yuanmu-douyin-workbench` | manifest@package.json#dsh |
| [yubdey/daimeow-dsh](https://github.com/yubdey/daimeow-dsh) | 1 | `github:yubdey/daimeow-dsh` | manifest@package.json#dsh |
| [yuchen-wj/dsh-auto-answer](https://github.com/yuchen-wj/dsh-auto-answer) | 1 | `github:yuchen-wj/dsh-auto-answer` | manifest@package.json#dsh |
| [yuchenlogin/Folio-for-DeepSeek-Harness](https://github.com/yuchenlogin/Folio-for-DeepSeek-Harness) | 1 | `github:yuchenlogin/folio-for-deepseek-harness` | manifest@package.json#dsh |
| [yuexizhishang/dsh-ui-probe](https://github.com/yuexizhishang/dsh-ui-probe) | 1 | `npm:@yuexizhishang/dsh-ui-probe` | manifest@package.json (npm repository match) |
| [yuexushuang/dsh-geojson-map-viewer](https://github.com/yuexushuang/dsh-geojson-map-viewer) | 1 | `npm:@yuexushuang/dsh-geojson-map-viewer` | manifest@package.json (npm repository match) |
| [yueyexiayu/dsh-chrome](https://github.com/yueyexiayu/dsh-chrome) | 1 | `github:yueyexiayu/dsh-chrome` | manifest@package.json#dsh |
| [yueyexiayu/dsh-OAuth](https://github.com/yueyexiayu/dsh-OAuth) | 1 | `github:yueyexiayu/dsh-oauth` | manifest@package.json#dsh |
| [yugegezhenshuaia/dsh-plugin-desktop-control](https://github.com/yugegezhenshuaia/dsh-plugin-desktop-control) | 1 | `github:yugegezhenshuaia/dsh-plugin-desktop-control` | manifest@package.json#dsh |
| [yujh129/dsh-pre-work](https://github.com/yujh129/dsh-pre-work) | 1 | `npm:dsh-pre-work` | manifest@package.json (npm repository match) |
| [yujiashancheshen/dsh-runstat](https://github.com/yujiashancheshen/dsh-runstat) | 1 | `github:yujiashancheshen/dsh-runstat` | manifest@package.json#dsh |
| [YuKimCai/dsh-mattpocock-skill](https://github.com/YuKimCai/dsh-mattpocock-skill) | 1 | `github:yukimcai/dsh-mattpocock-skill` | manifest@package.json#dsh |
| [yuluguo57-lang/dsh-asset-migration](https://github.com/yuluguo57-lang/dsh-asset-migration) | 1 | `github:yuluguo57-lang/dsh-asset-migration` | manifest@package.json#dsh |
| [yunxiiQwQ/drool-whale-pet-for-dsh](https://github.com/yunxiiQwQ/drool-whale-pet-for-dsh) | 1 | `github:yunxiiqwq/drool-whale-pet-for-dsh` | manifest@package.json#dsh |
| [yusheng-zhu12/dsh-workspace-memory](https://github.com/yusheng-zhu12/dsh-workspace-memory) | 1 | `github:yusheng-zhu12/dsh-workspace-memory` | manifest@package.json#dsh |
| [yutingzhao1991/dsh-review](https://github.com/yutingzhao1991/dsh-review) | 1 | `github:yutingzhao1991/dsh-review` | manifest@package.json#dsh |
| [yuwang/dsh-draft-keepalive](https://github.com/yuwang/dsh-draft-keepalive) | 1 | `npm:dsh-draft-keepalive` | README |
| [yuwang/dsh-plugins-reload](https://github.com/yuwang/dsh-plugins-reload) | 1 | `npm:dsh-plugins-reload` | README |
| [yuyu867/dsh-plugin-agnes-video](https://github.com/yuyu867/dsh-plugin-agnes-video) | 1 | `github:yuyu867/dsh-plugin-agnes-video` | manifest@package.json#dsh |
| [Yuze-Edward/MAM-plugin](https://github.com/Yuze-Edward/MAM-plugin) | 1 | `github:yuze-edward/mam-plugin` | manifest@package.json#dsh |
| [yw5579358/dsh-computer-use-macos](https://github.com/yw5579358/dsh-computer-use-macos) | 1 | `github:yw5579358/dsh-computer-use-macos` | manifest@package.json#dsh |
| [yxccai/dsh-model-thinking](https://github.com/yxccai/dsh-model-thinking) | 1 | `github:yxccai/dsh-model-thinking` | manifest@package.json#dsh |
| [yxl170/dsh-ssh-otp](https://github.com/yxl170/dsh-ssh-otp) | 1 | `github:yxl170/dsh-ssh-otp` | manifest@package.json#dsh |
| [yxl826/dsh-surfcore-usage](https://github.com/yxl826/dsh-surfcore-usage) | 1 | `npm:dsh-surfcore-usage` | manifest@package.json (npm repository match) |
| [yxue301603/dsh-everyday-plugins](https://github.com/yxue301603/dsh-everyday-plugins) | 1 | `github:yxue301603/dsh-everyday-plugins` | manifest@package.json#dsh |
| [yya12123/dsh-notebook](https://github.com/yya12123/dsh-notebook) | 1 | `github:yya12123/dsh-notebook` | manifest@package.json#dsh |
| [yyds-dudu/dsh-novel-reader](https://github.com/yyds-dudu/dsh-novel-reader) | 1 | `npm:@yyds-dudu/dsh-novel-reader` | manifest@package.json (npm repository match) |
| [yyy2556/dsh-familiar](https://github.com/yyy2556/dsh-familiar) | 1 | `github:yyy2556/dsh-familiar` | manifest@package.json#dsh |
| [yzsuki-afk/ticklist-calendar](https://github.com/yzsuki-afk/ticklist-calendar) | 1 | `github:yzsuki-afk/ticklist-calendar` | manifest@package.json#dsh |
| [YZz-S/dsh-exit-guard](https://github.com/YZz-S/dsh-exit-guard) | 1 | `github:YZz-S/dsh-exit-guard` | README |
| [YZz-S/dsh-perf-monitor](https://github.com/YZz-S/dsh-perf-monitor) | 1 | `github:YZz-S/dsh-perf-monitor` | README |
| [z-axk/dsh-clipboard-history](https://github.com/z-axk/dsh-clipboard-history) | 1 | `github:z-axk/dsh-clipboard-history` | manifest@package.json#dsh |
| [z1roce/dsh-plugin-slide-studio](https://github.com/z1roce/dsh-plugin-slide-studio) | 1 | `npm:dsh-plugin-slide-studio` | README |
| [zakeluo/dsh-review-desk](https://github.com/zakeluo/dsh-review-desk) | 1 | `github:zakeluo/dsh-review-desk` | manifest@package.json#dsh |
| [zanechen6/dsh-assistant-skin](https://github.com/zanechen6/dsh-assistant-skin) | 1 | `github:zanechen6/dsh-assistant-skin` | manifest@package.json#dsh |
| [zarzy8/quiz-buddy](https://github.com/zarzy8/quiz-buddy) | 1 | `github:zarzy8/quiz-buddy` | manifest@package.json#dsh |
| [zcr-133/dsh-follow-edits](https://github.com/zcr-133/dsh-follow-edits) | 1 | `github:zcr-133/dsh-follow-edits` | manifest@package.json#dsh |
| [zdddrszj985/dsh-browser-cdp](https://github.com/zdddrszj985/dsh-browser-cdp) | 1 | `github:zdddrszj985/dsh-browser-cdp` | README |
| [zebbkira/dsh-browser-context](https://github.com/zebbkira/dsh-browser-context) | 1 | `github:zebbkira/dsh-browser-context` | manifest@package.json#dsh |
| [zeki520/dsh-download-nexus](https://github.com/zeki520/dsh-download-nexus) | 1 | `github:zeki520/dsh-download-nexus` | manifest@package.json#dsh |
| [zenghang25/dsh-session-delete](https://github.com/zenghang25/dsh-session-delete) | 1 | `github:zenghang25/dsh-session-delete` | manifest@package.json#dsh |
| [zengxiaolou/dsh-annotation](https://github.com/zengxiaolou/dsh-annotation) | 1 | `npm:dsh-annotation` | manifest@package.json (npm repository match) |
| [zengxiaolou/dsh-paste-chip](https://github.com/zengxiaolou/dsh-paste-chip) | 1 | `npm:dsh-paste-chip` | manifest@package.json (npm repository match) |
| [zengyuxiang0921/RemoteDSH](https://github.com/zengyuxiang0921/RemoteDSH) | 1 | `github:zengyuxiang0921/remotedsh` | manifest@package.json#dsh |
| [ZengZichao/dsh-micromamba-env](https://github.com/ZengZichao/dsh-micromamba-env) | 1 | `github:zengzichao/dsh-micromamba-env` | manifest@package.json#dsh |
| [zenro21/dsh-open-card](https://github.com/zenro21/dsh-open-card) | 1 | `npm:dsh-open-card` | README |
| [zenVibeCoding/dsh-newapi-provider](https://github.com/zenVibeCoding/dsh-newapi-provider) | 1 | `npm:dsh-newapi-provider` | manifest@package.json (npm repository match) |
| [zeranhub/dsh-context-shaping](https://github.com/zeranhub/dsh-context-shaping) | 1 | `github:zeranhub/dsh-context-shaping` | manifest@package.json#dsh |
| [Zero20230619/desktop-hand](https://github.com/Zero20230619/desktop-hand) | 1 | `github:zero20230619/desktop-hand` | manifest@package.json#dsh |
| [zeudh/dsh-ticker-overlay](https://github.com/zeudh/dsh-ticker-overlay) | 1 | `github:zeudh/dsh-ticker-overlay` | manifest@package.json#dsh |
| [zh666524/dsh-deskpilot](https://github.com/zh666524/dsh-deskpilot) | 1 | `github:zh666524/dsh-deskpilot` | manifest@package.json#dsh |
| [zhang-jiazhi/dsh-stats-panel](https://github.com/zhang-jiazhi/dsh-stats-panel) | 1 | `github:zhang-jiazhi/dsh-stats-panel` | manifest@package.json#dsh |
| [zhang66633/dsh-sprite-studio](https://github.com/zhang66633/dsh-sprite-studio) | 1 | `github:zhang66633/dsh-sprite-studio` | manifest@package.json#dsh |
| [zhangaiyu1996/dsh-glm-usage](https://github.com/zhangaiyu1996/dsh-glm-usage) | 1 | `github:zhangaiyu1996/dsh-glm-usage` | manifest@package.json#dsh |
| [zhangasdfr/codexskill](https://github.com/zhangasdfr/codexskill) | 1 | `github:zhangasdfr/codexskill` | manifest@package.json#dsh |
| [zhanghao3693/dsh-client-ui-model-clock](https://github.com/zhanghao3693/dsh-client-ui-model-clock) | 1 | `npm:dsh-client-ui-model-clock` | manifest@package.json (npm repository match) |
| [zhangmaorongXL/dsh-xl-free-model](https://github.com/zhangmaorongXL/dsh-xl-free-model) | 1 | `github:zhangmaorongxl/dsh-xl-free-model` | manifest@package.json#dsh |
| [zhangyuzhangyu233/dsh-windows-notification](https://github.com/zhangyuzhangyu233/dsh-windows-notification) | 1 | `npm:dsh-windows-notification` | manifest@package.json (npm repository match) |
| [zhangzhangco/dsh-llm-codex](https://github.com/zhangzhangco/dsh-llm-codex) | 1 | `github:zhangzhangco/dsh-llm-codex` | manifest@package.json#dsh |
| [zhanshenovo/dsh-brake-pedal](https://github.com/zhanshenovo/dsh-brake-pedal) | 1 | `github:zhanshenovo/dsh-brake-pedal` | manifest@package.json#dsh |
| [Zhanxueyou/deepseek-balance](https://github.com/Zhanxueyou/deepseek-balance) | 1 | `github:zhanxueyou/deepseek-balance` | manifest@package.json#dsh |
| [zhaoalex97-alt/dsh-coop-guide](https://github.com/zhaoalex97-alt/dsh-coop-guide) | 1 | `github:zhaoalex97-alt/dsh-coop-guide` | manifest@package.json#dsh |
| [zhaochunqi/dsh-magpie-route](https://github.com/zhaochunqi/dsh-magpie-route) | 1 | `npm:dsh-magpie-route` | manifest@package.json (npm repository match) |
| [zhefan-0/dsh-ui-style-lock](https://github.com/zhefan-0/dsh-ui-style-lock) | 1 | `github:zhefan-0/dsh-ui-style-lock` | manifest@package.json#dsh |
| [zhengjy01/dsh-cloudflare-mcp](https://github.com/zhengjy01/dsh-cloudflare-mcp) | 1 | `npm:dsh-cloudflare-mcp` | manifest@package.json (npm repository match) |
| [zheshiyigehenchang/dsh-chat-typography](https://github.com/zheshiyigehenchang/dsh-chat-typography) | 1 | `npm:@zheshiyigehenchang/dsh-chat-typography` | manifest@package.json (npm repository match) |
| [zhibo0502/dsh-zipfix](https://github.com/zhibo0502/dsh-zipfix) | 1 | `npm:dsh-zipfix` | manifest@package.json (npm repository match) |
| [zhiciyishuyicheng-dev/dsh-deepseek-cny-cost](https://github.com/zhiciyishuyicheng-dev/dsh-deepseek-cny-cost) | 1 | `github:zhiciyishuyicheng-dev/dsh-deepseek-cny-cost` | manifest@package.json#dsh |
| [zhimo777/local-collaborator](https://github.com/zhimo777/local-collaborator) | 1 | `github:zhimo777/local-collaborator` | manifest@package.json#dsh |
| [zhing99-hash/oss-workbench](https://github.com/zhing99-hash/oss-workbench) | 1 | `github:zhing99-hash/oss-workbench` | README |
| [zhongjiadeng-cmd/dsh-codex-appearance](https://github.com/zhongjiadeng-cmd/dsh-codex-appearance) | 1 | `github:zhongjiadeng-cmd/dsh-codex-appearance` | manifest@package.json#dsh |
| [zhoulei783/deepseek-plugin](https://github.com/zhoulei783/deepseek-plugin) | 1 | `github:zhoulei783/deepseek-plugin` | manifest@package.json#dsh |
| [zhp282515-wq/dsh-plugin-agnes-image](https://github.com/zhp282515-wq/dsh-plugin-agnes-image) | 1 | `github:zhp282515-wq/dsh-plugin-agnes-image` | manifest@package.json#dsh |
| [zhsilent0035/dsh-voyage-theme](https://github.com/zhsilent0035/dsh-voyage-theme) | 1 | `github:zhsilent0035/dsh-voyage-theme` | manifest@package.json#dsh |
| [zhuge886/DSH-pet-Deepseek-Official-Desktop](https://github.com/zhuge886/DSH-pet-Deepseek-Official-Desktop) | 1 | `github:zhuge886/dsh-pet-deepseek-official-desktop` | manifest@package.json#dsh |
| [Zhuideal/dsh-cite-inline](https://github.com/Zhuideal/dsh-cite-inline) | 1 | `github:zhuideal/dsh-cite-inline` | manifest@package.json#dsh |
| [zhuifengqug/dsh-quick-restart](https://github.com/zhuifengqug/dsh-quick-restart) | 1 | `github:zhuifengqug/dsh-quick-restart` | manifest@package.json#dsh |
| [ZhuoSir/dsh-note-taker](https://github.com/ZhuoSir/dsh-note-taker) | 1 | `github:zhuosir/dsh-note-taker` | manifest@package.json#dsh |
| [zhuran305-web/dsh-feedback-combined](https://github.com/zhuran305-web/dsh-feedback-combined) | 1 | `github:zhuran305-web/dsh-feedback-combined` | manifest@package.json#dsh |
| [zhuyuhan327/dsh-translation-reader](https://github.com/zhuyuhan327/dsh-translation-reader) | 1 | `github:zhuyuhan327/dsh-translation-reader` | manifest@package.json#dsh |
| [zhuzhubondbond/dsh-token-cost-report](https://github.com/zhuzhubondbond/dsh-token-cost-report) | 1 | `npm:dsh-token-cost-report` | manifest@package.json (npm repository match) |
| [zhyunran/dsh-subagent-parent-message](https://github.com/zhyunran/dsh-subagent-parent-message) | 1 | `github:zhyunran/dsh-subagent-parent-message` | manifest@package.json#dsh |
| [ziyuanlingo/dsh-session-manager](https://github.com/ziyuanlingo/dsh-session-manager) | 1 | `github:ziyuanlingo/dsh-session-manager` | README |
| [zjhaaa042-cloud/dsh-dashboard](https://github.com/zjhaaa042-cloud/dsh-dashboard) | 1 | `github:zjhaaa042-cloud/dsh-dashboard` | manifest@package.json#dsh |
| [zjhaaa042-cloud/dsh-mobile-notify](https://github.com/zjhaaa042-cloud/dsh-mobile-notify) | 1 | `github:zjhaaa042-cloud/dsh-mobile-notify` | manifest@package.json#dsh |
| [zjhWater/BigWater4Workers](https://github.com/zjhWater/BigWater4Workers) | 1 | `npm:dsh-stand-reminder` | manifest@package.json (npm repository match) |
| [zjking/dsh-model-picker](https://github.com/zjking/dsh-model-picker) | 1 | `github:zjking/dsh-model-picker` | manifest@package.json#dsh |
| [zlun-yan/dsh-python-manager](https://github.com/zlun-yan/dsh-python-manager) | 1 | `npm:@zlun-yan/dsh-python-manager` | manifest@package.json (npm repository match) |
| [Zm886/dsh-ruankao-essay](https://github.com/Zm886/dsh-ruankao-essay) | 1 | `github:zm886/dsh-ruankao-essay` | manifest@package.json#dsh |
| [zmaa0061-coder/feishu-publish](https://github.com/zmaa0061-coder/feishu-publish) | 1 | `github:zmaa0061-coder/feishu-publish` | manifest@package.json#dsh |
| [zman406986/dsh-bot](https://github.com/zman406986/dsh-bot) | 1 | `github:zman406986/dsh-bot` | manifest@package.json#dsh |
| [Zmang-Tech/dsh-gitlab-flow](https://github.com/Zmang-Tech/dsh-gitlab-flow) | 1 | `npm:dsh-gitlab-flow` | manifest@package.json (npm repository match) |
| [Zmang-Tech/dsh-pdu-controller](https://github.com/Zmang-Tech/dsh-pdu-controller) | 1 | `npm:dsh-pdu-controller` | manifest@package.json (npm repository match) |
| [Zmang-Tech/dsh-ssh-server](https://github.com/Zmang-Tech/dsh-ssh-server) | 1 | `npm:dsh-ssh-server` | manifest@package.json (npm repository match) |
| [Zmang-Tech/dsh-video-analyzer](https://github.com/Zmang-Tech/dsh-video-analyzer) | 1 | `npm:dsh-video-analyzer` | manifest@package.json (npm repository match) |
| [zmd12345/dsh-skill-dev-delivery-rules](https://github.com/zmd12345/dsh-skill-dev-delivery-rules) | 1 | `github:zmd12345/dsh-skill-dev-delivery-rules` | manifest@package.json#dsh |
| [zoe1nan/dsh-convoy](https://github.com/zoe1nan/dsh-convoy) | 1 | `github:zoe1nan/dsh-convoy` | manifest@package.json#dsh |
| [zouyao-andy/dsh-openui-studio](https://github.com/zouyao-andy/dsh-openui-studio) | 1 | `npm:dsh-openui-studio` | manifest@package.json (npm repository match) |
| [zpz8175-netizen/dsh-session-work-log](https://github.com/zpz8175-netizen/dsh-session-work-log) | 1 | `github:zpz8175-netizen/dsh-session-work-log` | manifest@package.json#dsh |
| [ztlovelsw/dsh-ui-picker](https://github.com/ztlovelsw/dsh-ui-picker) | 1 | `npm:dsh-ui-picker` | manifest@package.json (npm repository match) |
| [zuosus/dsh-decision-engine](https://github.com/zuosus/dsh-decision-engine) | 1 | `npm:dsh-decision-engine` | manifest@package.json (npm repository match) |
| [zwebzzz/almost-for-ever](https://github.com/zwebzzz/almost-for-ever) | 1 | `github:zwebzzz/almost-for-ever` | manifest@package.json#dsh |
| [zxl176463834/dsh-whale-senses](https://github.com/zxl176463834/dsh-whale-senses) | 1 | `github:zxl176463834/dsh-whale-senses` | manifest@package.json#dsh |
| [zycskylove520/dsh-engineering-craft](https://github.com/zycskylove520/dsh-engineering-craft) | 1 | `github:zycskylove520/dsh-engineering-craft` | manifest@package.json#dsh |
| [zyf2492313716-cloud/dsh-auto-image-optimizer](https://github.com/zyf2492313716-cloud/dsh-auto-image-optimizer) | 1 | `github:zyf2492313716-cloud/dsh-auto-image-optimizer` | manifest@package.json#dsh |
| [Zymjason/DSH_Git_Workbench](https://github.com/Zymjason/DSH_Git_Workbench) | 1 | `github:zymjason/dsh_git_workbench` | manifest@package.json#dsh |
| [Zymjason/DSH_VCG](https://github.com/Zymjason/DSH_VCG) | 1 | `github:zymjason/dsh_vcg` | manifest@package.json#dsh |

## 待裁决 / Needs review（59）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [ADkun/dsh-adg-compact](https://github.com/ADkun/dsh-adg-compact) | 1 | command is not a concrete paste-safe \`dsh plugin\` invocation; no package.json | dsh plugin add --profile &lt;profile&gt; 'github:ADkun/dsh-adg-compact#path:package' \| |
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
| [xixifu018/LyricDisplay](https://github.com/xixifu018/LyricDisplay) | 1 | no install command extracted; no package.json |  |
| [xu-jin-cs/dsh-skills](https://github.com/xu-jin-cs/dsh-skills) | 1 | no install command extracted; no package.json | dsh plugin add / the DSH Market. It installs by disk discovery only. See \[Xj-engine/README.md\](Xj-engine/README.md) for the engine itself. |
| [xzh123456-cmd/dsh-hina-plugins](https://github.com/xzh123456-cmd/dsh-hina-plugins) | 1 | unsupported source url:https://github.com/xzh123456-cmd/dsh-hina-plugins/releases/latest/download/dsh-hina-theme.tgz; unsupported source url:https://github.com/xzh123456-cmd/dsh-hina-plugins/releases/latest/download/dsh-hina-pet.tgz; package.json declares no dsh bundle | dsh plugin --profile desktop add https://github.com/xzh123456-cmd/dsh-hina-plugins/releases/latest/download/dsh-hina-theme.tgz |
| [yanggaihao5-sys/dsh-sci-figures](https://github.com/yanggaihao5-sys/dsh-sci-figures) | 1 | no install command extracted; no package.json |  |
| [yannikzz/narracat-dsh-workbench](https://github.com/yannikzz/narracat-dsh-workbench) | 1 | command is not a concrete paste-safe \`dsh plugin\` invocation; package.json declares no dsh bundle | dsh plugin --profile &lt;profile&gt; add narracat-dsh-workbench |
| [yellowbee686/agent-harness-plugin](https://github.com/yellowbee686/agent-harness-plugin) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [yellpoliovirusvaccine37/dsh-launcher](https://github.com/yellpoliovirusvaccine37/dsh-launcher) | 1 | README unreachable on main |  |
| [yesterday06/dsh-Ycp](https://github.com/yesterday06/dsh-Ycp) | 1 | no install command extracted; no package.json | dsh plugin --profile desktop 安装，必须 pnpm add + 改 bundles。 |
| [yeyuan98/bioresearcher-skills](https://github.com/yeyuan98/bioresearcher-skills) | 1 | no install command extracted; no package.json | dsh plugin --profile web add ./bioresearcher ). |
| [yoobinkim541/dsh-figma-mcp](https://github.com/yoobinkim541/dsh-figma-mcp) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Yves11923331/dsh-go-march7th](https://github.com/Yves11923331/dsh-go-march7th) | 1 | no install command extracted; no package.json |  |
| [zdjmrq/dsh-text-open-source](https://github.com/zdjmrq/dsh-text-open-source) | 1 | no install command extracted; no package.json |  |
| [zhanghaoyudeyouxiang-sketch/dsbot-antigravity-bridge](https://github.com/zhanghaoyudeyouxiang-sketch/dsbot-antigravity-bridge) | 1 | no install command extracted; no package.json |  |
| [zhinuorao-ship-it/dsh-ascii-binary](https://github.com/zhinuorao-ship-it/dsh-ascii-binary) | 1 | no install command extracted; no package.json |  |
| [zhong-1212/dsh-plugins](https://github.com/zhong-1212/dsh-plugins) | 1 | no install command extracted; no package.json |  |
| [zhouxiansheng-good/yunshu-harness](https://github.com/zhouxiansheng-good/yunshu-harness) | 1 | no install command extracted; no package.json |  |
| [Zhucy123/dsh-delegation](https://github.com/Zhucy123/dsh-delegation) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [zhuyeqi/dsh-plugin](https://github.com/zhuyeqi/dsh-plugin) | 1 | no install command extracted; no package.json | dsh plugin --profile web add github:zhuyeqi/dsh-plugin/&lt;插件目录&gt; |
| [ZIRAN456/dsh-plugins](https://github.com/ZIRAN456/dsh-plugins) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [zjlgy610/dsh-memory-plugins](https://github.com/zjlgy610/dsh-memory-plugins) | 1 | no install command extracted; no package.json |  |
| [zwh0714/dsh-window-fusion](https://github.com/zwh0714/dsh-window-fusion) | 1 | no install command extracted; no package.json |  |
| [zyf2492313716-cloud/dsh-session-hub](https://github.com/zyf2492313716-cloud/dsh-session-hub) | 1 | no install command extracted; no package.json | dsh plugin --profile web add ./plugin |

