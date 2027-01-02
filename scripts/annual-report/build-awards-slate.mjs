#!/usr/bin/env node
// Assemble reports/2026/data/awards-slate.json and reports/2026/awards-draft-review.md
// by joining deterministic 85-pt objective scores (awards-candidates.json) with
// audited 15-pt README/source innovation rubric evaluations.
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ROOT = process.cwd()
const DATA_DIR = path.join(ROOT, 'reports', '2026', 'data')
const SLATE_JSON = path.join(DATA_DIR, 'awards-slate.json')
const REVIEW_MD = path.join(ROOT, 'reports', '2026', 'awards-draft-review.md')

const round2 = (v) => Number(v.toFixed(2))

// Audited 15-point Innovation & Architectural Craft rubric scores (originality 0-5, tech_depth 0-5, ecosystem_impact 0-5)
// grounded in inspected Temp/annual-report-2026/candidate-dossiers/*.json (README, package.json, directory layout, commits).
const RUBRIC = {
  'bowenliang123/dsh-context': {
    orig: 4.5, depth: 5.0, impact: 5.0,
    citation: '将黑盒上下文窗口转化为可观测的时间线、Token 构成与成本仪表盘，成为长会话调优事实标准。',
    evidence: 'v0.102.0；具备完整 tests/CI/locale/docs 目录；package.json 显式声明跨 0.2.0 至 0.4.0 多代 engines.dsh 兼容区间。',
  },
  'omdsh-dev/DSH-better-sidebar': {
    orig: 5.0, depth: 5.0, impact: 5.0,
    citation: '不仅整合文件编辑、终端、Git 与子代理面板，还提供第三方扩展 Tab 注册底座，重构 DSH 侧边工作台形态。',
    evidence: 'v0.37.0（1,521+ PR）；含完整 tests/CI/i18n/docs；声明 engines.dsh >=0.4.0-rc.1 <0.5.0 且提供发现页内嵌图标。',
  },
  'ranxianglei/billion-context': {
    orig: 5.0, depth: 4.8, impact: 4.9,
    citation: '首创模型驱动的按需上下文压缩机制，在有限窗口下支撑超长单会话连续执行。',
    evidence: '9,852★/802 Forks（9,765+ PR）；含 tests/CI；已按 S8 规则剥离 13,181 版本号爬虫放大，仅计前 3 主版本净下载 26.0 万/周。',
  },
  'omdsh-dev/dsh-mnemon': {
    orig: 4.8, depth: 4.8, impact: 4.6,
    citation: '构建常驻偏好、项目文档与长期事实三层可审计记忆控制面，每轮透明呈现读写溯源。',
    evidence: 'v1.0.12（941+ PR）；含 tests/CI/i18n/docs；显式兼容 0.2.0 至 0.4.1-alpha.1 全代际宿主版本。',
  },
  'xmanrui/dsh-im': {
    orig: 4.4, depth: 4.7, impact: 4.8,
    citation: '单插件打通飞书、微信、钉钉、企业微信、QQ、Slack、Telegram 等九类 IM 通道，把 DSH 接入日常协作流。',
    evidence: 'v5.16.3；含 tests/CI/locale/docs/integrations 目录；28.1% 镜像占比体现稳定中文社区真实装机量。',
  },
  'liguobao/ds-harness-remote': {
    orig: 4.6, depth: 4.8, impact: 4.6,
    citation: '通过端到端加密 P2P 网络实现免公网 IP 的多端远程工作区接管，兼顾安全与易用性。',
    evidence: 'v0.6.13；含 CI/i18n/docs；5,403★/403 Forks，持续优化宿主冷启动延迟与移动交互。',
  },
  'dingminhua/dsh-connect-workbuddy': {
    orig: 4.2, depth: 4.6, impact: 4.5,
    citation: '高规范度模型账号桥接代表，提供账号切换、只读额度概览与严格跨版本兼容护栏。',
    evidence: 'v5.43.12；含 tests/CI/locale/docs/native/evidence 目录；engines.dsh 覆盖 >=0.1.7-rc.1 <0.5.0-0，工程分满分 20。',
  },
  'elysia395/dsh-wallpaper-engine': {
    orig: 4.8, depth: 4.5, impact: 4.7,
    citation: '以 1.15 万 Star 登顶原生插件关注度榜首，支持动态场景、视频、音频频谱与液态玻璃定制。',
    evidence: 'v1.5.6（664+ PR）；含 tests/CI/i18n/docs；显式兼容 0.1 至 0.4 全版本线。',
  },
  'shanliuling/dsh-image-gen': {
    orig: 4.3, depth: 4.5, impact: 4.5,
    citation: '在对话流内整合多模型生图、编辑、对比画廊与 ComfyUI 工作流，补齐原生视觉创作闭环。',
    evidence: 'v0.16.0（267+ PR）；含 tests/CI/docs；7.8 万/周双通道干净下载量。',
  },
  'ysr666/dsh-vision-router': {
    orig: 4.8, depth: 4.9, impact: 4.4,
    citation: '以 10 个像素级视觉工具与五模型匿名兜底链补齐纯文本模型视觉能力，并显式前置外发隐私风险提示。',
    evidence: 'v3.8.2（1,043+ PR）；含 tests/CI/docs/quality 目录；工程分 20/20，显式声明多代 engines.dsh 兼容区间。',
  },
  'omdsh-dev/dsh-genui': {
    orig: 5.0, depth: 4.8, impact: 4.5,
    citation: '将文本回复升级为内联可交互图表、表单、流程图与 3D 场景，并把用户操作事件回传模型形成闭环。',
    evidence: 'v0.23.1（585+ PR）；含 tests/CI/docs；显式兼容 0.2.0 至 0.5.0-0 全版本段。',
  },
  'NanmiCoder/dsh-agent-teams': {
    orig: 4.7, depth: 4.5, impact: 4.6,
    citation: '在单次会话中引入多角色子代理分工、任务依赖拆分与结果汇聚机制，代表多 Agent 编排前沿实践。',
    evidence: 'v0.1.34；含 CI/i18n；3,527★/300 Forks，2.35 万/周双通道下载。',
  },
  'MeteorNOX/DeepSeek-Balance-Whale-Widget': {
    orig: 4.6, depth: 4.0, impact: 4.7,
    citation: '以可拖拽小鲸鱼气泡结合实时余额、今日消耗与全渠道 Token 统计，成为社区极具辨识度的标志挂件。',
    evidence: 'v0.4.3（319+ PR）；7,803★，7.4 万/周下载（25.0% 镜像占比），带发现页内嵌图标。',
  },
  'PC2005-cloud/dsh-pet': {
    orig: 4.8, depth: 4.2, impact: 4.8,
    citation: '提供百余个透明动画、多开漫游、会话事件联动与视频自制宠物能力，引领 3,000+ 桌宠插件亚文化。',
    evidence: 'v0.4.15；7,519★/724 Forks，7.8 万/周双通道下载（32.3% 镜像占比）。',
  },
  'MichengAI/dsh-skills-manager': {
    orig: 4.3, depth: 4.6, impact: 4.3,
    citation: '统一管理本机与项目技能，提供更新预览、备份回退与回收站机制，工程规范度极高。',
    evidence: 'v1.5.30；含 tests/CI/6 语种 i18n；显式声明 >=0.2.2-rc.1 <0.5.0-0。',
  },
  'Han-1413141/dsh-cost-meter': {
    orig: 4.0, depth: 4.4, impact: 4.4,
    citation: '覆盖词元用量、费用估算、预算预警与套餐额度统计的高频日常工具，迭代活跃度极高。',
    evidence: 'v1.9.147（803+ PR）；含 tests/CI/i18n/docs；11.7 万/周双通道稳定下载。',
  },
  'Fei-Craft/DS-Bot': {
    orig: 4.9, depth: 4.8, impact: 4.9,
    citation: '10 月立项 84 天即突破 1.12 万 Star 与 1,154 Forks，以常驻多 Bot 群聊与私信协同拓展 DSH 协作形态。',
    evidence: '4,387+ PR；含 CI/docs；2.72 万/周下载（31.8% 镜像占比），跨 Web/Desktop/Mobile/Docker。',
  },
  'T-Auto/dsh-ops': {
    orig: 4.6, depth: 4.8, impact: 4.6,
    citation: '直击 Windows 终端痛点，结合自带 Bash 与原生 Rust 低 Token 文件读取工具大幅降低上下文消耗。',
    evidence: 'v0.5.13（1,391+ PR）；含 tests/CI/i18n/docs；10 月 8 日立项获 6,623★、5.3 万/周下载。',
  },
  'uumit-ai/dsh-uumit-remote': {
    orig: 4.2, depth: 4.5, impact: 4.2,
    citation: '10 月中旬上线两个月即突破 4,200 Star，工程规范度达到满分区间。',
    evidence: 'v0.2.8；含 tests/CI/i18n；engines.dsh >=0.2.1-rc.2，镜像占比 37.4%。',
  },
  'Tranquillitatis-Lab/dsh-live-compact': {
    orig: 4.7, depth: 4.6, impact: 4.2,
    citation: '提出“边做边压”实时上下文压缩方案，并附带对齐论文口径的评测基准，11 月新品中技术完成度突出。',
    evidence: 'v1.4.1；含 CI/双语文档；显式兼容 0.2.0 至 0.4.1-alpha.1；57 天获 618★、1.66 万/周下载。',
  },
  'modelgo/dsh-modelgo-provider': {
    orig: 4.3, depth: 4.5, impact: 4.1,
    citation: '11 月 20 日立项 40 天即达 1,572 Star，支持多模型并排对比回答与完整多语言工程支持。',
    evidence: 'v0.15.1（101+ PR）；含 tests/CI/4 语种文档；显式覆盖 0.2.1 至 0.5.0-0。',
  },
  'c1overzz/dsh-bili-scroll': {
    orig: 4.5, depth: 4.1, impact: 4.0,
    citation: '垂直中文内容场景代表新锐，将 B 站浏览与信息提取流程插件化，获社区 1,538 Star 认可。',
    evidence: 'v2.5.5（215+ PR）；含 test/tools/prompts 目录；engines.dsh >=0.1.7-rc.1。',
  },
  'ZSeven-W/dsh-game-studio': {
    orig: 4.9, depth: 4.6, impact: 4.5,
    citation: '通过 15 个专用 Agent 工具实现侧边栏即点即玩的 2D/3D 小游戏工坊，拓展了 DSH 交互创作想象力。',
    evidence: 'v0.1.0-rc.14；含 tests/CI/i18n/docs/skills/plugins；1,369★，附在线 10 款可玩演示墙。',
  },
  'zhu1090093659/dsh-skins': {
    orig: 4.3, depth: 4.5, impact: 4.4,
    citation: '以 50 Star 实现 2.71 万/周双通道稳定下载（24.9% 镜像占比），成为众多社区主题的公共皮肤中心底座。',
    evidence: 'v0.4.45；含 tests/CI/i18n/docs/contracts/evidence；显式适配 >=0.4.0-rc.2。',
  },
  'STARDUSTLC666/dsh-ppt': {
    orig: 4.4, depth: 4.5, impact: 4.3,
    citation: '不到百星却持续收获 1.94 万/周真实下载（24.9% 镜像占比），深耕对话内 PPT 生产高频办公场景。',
    evidence: 'v1.3.6；含 tests/CI/docs；135 天持续维护，显式声明 >=0.2.2-rc.3。',
  },
  'xrn1997/dsh-session-delete': {
    orig: 4.5, depth: 4.7, impact: 4.2,
    citation: '仅 56 Star 却达 1.23 万/周下载（20.9% 镜像占比），为 DSH 补齐可恢复的本机对话回收站刚需。',
    evidence: 'v0.26.1；含 e2e/tests/CI/locale/docs 完整工程套件；显式声明 >=0.2.2-rc.2 <0.5.0-0。',
  },
  'MichengAI/dsh-btw': {
    orig: 4.6, depth: 4.5, impact: 4.1,
    citation: '精准切中“当前会话旁问不触发执行”的微交互痛点，76 Star 对应 9,471/周干净下载。',
    evidence: 'v1.6.3；含 tests/CI/6 语种 i18n；114 天持续迭代，显式声明 >=0.2.2-rc.1 <0.5.0-0。',
  },
  'songoao25/dsh-bottom-info-bar': {
    orig: 3.9, depth: 4.3, impact: 4.0,
    citation: '68 Star 实现 3.04 万/周下载，137 天持续维护每日价格表校验，承担轻量级底栏状态展示职责。',
    evidence: 'v1.47.5；含 tests/CI/i18n/docs；自 8 月 15 日持续更新至 12 月 30 日。',
  },
  'dream-num/dsh-univer-office': {
    orig: 4.8, depth: 4.7, impact: 4.6,
    citation: '由开源办公引擎 Univer 官方团队打造，在对话内提供表格、文档、幻灯片与画布联动办公环境。',
    evidence: 'v0.8.3；含 tests/CI/docs；136 天持续维护，3.09 万/周双通道下载（27.4% 镜像占比）。',
  },
  'Nwflower/dsh-claude-style': {
    orig: 4.2, depth: 4.3, impact: 4.2,
    citation: '完整复刻 Claude Code Desktop 排版与深浅双主题交互体验，满足跨工具迁移用户的审美偏好。',
    evidence: 'v0.25.0；含 tests/CI/i18n/docs；951★/128 Forks，2.20 万/周下载。',
  },
  'fourzkw/dsh-drawai': {
    orig: 4.6, depth: 4.3, impact: 4.1,
    citation: '面向海报与视觉设计的 AI 原生创作画布工作台，提供在线试改体验。',
    evidence: 'v0.5.5（77+ PR）；含 CI/docs；1,291★，跨 0.1 至 0.4 多版本兼容声明。',
  },
  'omdsh-dev/dsh-ego-browser': {
    orig: 4.5, depth: 4.7, impact: 4.3,
    citation: '面向自动化任务的“看得见的 Chromium 浏览器”，提供语义快照、定位点击与 CDP 控制。',
    evidence: 'v0.18.0；含 tests；139 天持续维护，1.52 万/周下载（30.3% 镜像占比）。',
  },
  'tencent-connect/dsh-qqbot': {
    orig: 4.1, depth: 4.4, impact: 4.4,
    citation: '面向中文高频即时通讯场景的 QQ 私聊/群聊接入插件，镜像下载占比高达 45.1%。',
    evidence: 'v0.5.6；含 tests/i18n；126 天维护跨度，1.31 万/周双通道下载。',
  },
  'shaobeichen/dsh-pocket': {
    orig: 4.3, depth: 4.4, impact: 4.4,
    citation: '单包零繁琐配置实现手机扫码远程同步电脑 DSH 会话，35.0% 镜像下载占比印证中文用户高黏性。',
    evidence: 'v2.16.4；含 tests/CI/docs；3,464★/144 Forks，137 天持续维护。',
  },
  'xiajiajun516/dsh-config-manager': {
    orig: 4.3, depth: 4.6, impact: 4.2,
    citation: '覆盖宿主配置、插件、MCP 与技能的一键备份、迁移与多机同步，补齐工程运维关键拼图。',
    evidence: 'v0.20.0；含 tests/CI/i18n/docs；显式兼容 >=0.1.0-rc.6 <0.5.0-0。',
  },
  'MichengAI/dsh-archive-manager': {
    orig: 4.2, depth: 4.5, impact: 4.1,
    citation: '不仅支持归档会话浏览恢复，还内置受损会话日志诊断与修复能力。',
    evidence: 'v1.12.4；含 tests/CI/6 语种 i18n；5.41 万/周下载，136 天维护。',
  },
  'MichengAI/dsh-agency-agents': {
    orig: 4.4, depth: 4.5, impact: 4.2,
    citation: '内置 335 位领域专家角色与 5 套专家团协作模板，探索多角色并行评审范式。',
    evidence: 'v1.6.7；含 tests/CI/6 语种 i18n；2.27 万/周下载，137 天维护。',
  },
  'Yu-tao-Li/dsh-computer-use-win': {
    orig: 4.6, depth: 4.6, impact: 4.2,
    citation: '提供 25 个 Windows 真实桌面与后台内置浏览器操控工具，兼顾前台无打扰与 Esc 紧急熔断。',
    evidence: 'v0.7.4；含 tests/CI/docs/extension/mcp 多端架构；显式兼容 >=0.1.0-0。',
  },
  'saya-ch/dsh-mobile': {
    orig: 4.2, depth: 4.4, impact: 4.2,
    citation: '同步提供 Android 原生 App 与 Windows 客户端配套的移动远程控制方案。',
    evidence: 'v0.9.24；含 CI/docs；1,192★，1.40 万/周下载，137 天维护。',
  },
  'PerryLink/dsh-auto-review': {
    orig: 4.6, depth: 4.6, impact: 4.1,
    citation: '引入第二模型只读审查子代理执行默认失败关闭（fail-closed）的审批链复核，推进 Agent 安全治理。',
    evidence: 'v0.17.4；含 CI/i18n/docs；显式兼容 >=0.3.0-rc.4 <0.5.0-0。',
  },
  'ccch1mneyyy/dsh-Go': {
    orig: 5.0, depth: 5.0, impact: 5.0,
    citation: '以 8.60 万 Star 与 4,644+ PR 领跑全生态移动端，覆盖 Android/iOS/HarmonyOS 及三大桌面端。',
    evidence: 'app/runtime/sdk/market 全栈架构；66 天高速迭代至 12 月 30 日，构成 DSH 移动化核心载体。',
  },
  'anywhere-labs/dsh-desktop': {
    orig: 4.8, depth: 4.9, impact: 4.9,
    citation: '以“桌面本身也是插件”的 Cordis 融合架构获 3.84 万 Star，成为个人桌面客户端核心代表。',
    evidence: '2,005+ PR；多包架构含 dsh-community-fabric/market/desktop-next，自 8 月 13 日首发日维护至今。',
  },
  'ccch1mneyyy/dsh-TUI': {
    orig: 4.8, depth: 4.8, impact: 4.8,
    citation: '将 DSH 完整工作流压缩进高性能低占用终端界面，融合鼠标交互与像素鲸鱼设计，获近万 Star。',
    evidence: 'v0.22.2（2,341+ PR）；含 CI/i18n/docs 与 Windows 一键安装包；2.25 万/周下载。',
  },
  'dataelement/dsh-desktop': {
    orig: 4.5, depth: 4.6, impact: 4.6,
    citation: '集成本地运行环境、图形化插件入口与 Office 三件套工作台，获 1.93 万 Star 关注。',
    evidence: 'v0.17.0（1,045+ PR）；含 test/CI/docs；自 8 月 13 日持续迭代至年末。',
  },
  'Devin-AXIS/iPolloWork': {
    orig: 4.5, depth: 4.6, impact: 4.4,
    citation: '基于 DSH 构建面向人与多 Agent 协同的企业级协作平台，探索组织级落地路径。',
    evidence: 'v1.0.25（617+ PR）；含 CI/i18n/docs/integrations/services。',
  },
  'dsh-tauri/deepseek-harness-desktop': {
    orig: 4.2, depth: 4.4, impact: 4.2,
    citation: '主打免环境配置与轻量化打包的跨平台 Tauri 桌面壳代表，获 3,766 Star。',
    evidence: '自 8 月 14 日持续维护至 12 月 29 日（138 天），提供预置组件改善新手门槛。',
  },
  'liustack/modlens': {
    orig: 4.8, depth: 4.8, impact: 4.8,
    citation: '将既有视觉理解引擎平滑桥接至 DSH，输出 OCR/版面/语义结构化证据，获 5,244 Star 与近 5 万周下载。',
    evidence: 'v3.28.1；含 tests/CI/docs；2026-02 立项并在 DSH 生态实现高黏性落地。',
  },
  'tw93/Mole': {
    orig: 4.6, depth: 4.8, impact: 4.9,
    citation: '7.95 万 Star 跨平台系统清理工具通过官方 dsh-mole 插件接入 DSH，践行“先预览、经确认再执行”的 Agent 安全范式。',
    evidence: '含 CI/docs 与发现页内嵌图标；1.10 万/周 DSH 专属插件下载（23.3% 镜像占比）。',
  },
  'Tencent/BrowserSkill': {
    orig: 4.7, depth: 4.8, impact: 4.8,
    citation: '腾讯出品的真实已登录浏览器桥通过官方 npm 插件原生接入 DSH，独立 Agent 窗口不打断用户日常浏览。',
    evidence: '961+ PR；1.13 万★/852 Forks；1.92 万/周下载（24.6% 镜像占比）。',
  },
  'kenryu42/cc-safety-net': {
    orig: 4.7, depth: 4.7, impact: 4.6,
    citation: '在工具调用前解析命令行为并拦截破坏性 Git、文件系统与敏感密钥操作，周下载达 10.9 万次。',
    evidence: 'v2.12.7；含 CI/docs；2,331★，跨编程 Agent 生态通用的安全护栏代表。',
  },
  'zilliztech/memsearch': {
    orig: 4.6, depth: 4.7, impact: 4.5,
    citation: 'Zilliz 出品的 Markdown + Milvus 混合语义持久记忆层，为 DSH 与多款编程助手提供统一记忆后端。',
    evidence: '含 tests/CI/docs/evaluation；3,135★/347 Forks，2.11 万/周下载。',
  },
  'liustack/modsearch': {
    orig: 4.4, depth: 4.5, impact: 4.4,
    citation: '为纯文本模型提供免配置网页与 X 平台检索及带引用结构化证据抓取。',
    evidence: 'v5.10.19；含 CI/docs；1,132★，2.18 万/周下载（30.4% 镜像占比）。',
  },
  'Ikalus1988/MisakaNet': {
    orig: 4.3, depth: 4.4, impact: 4.0,
    citation: '跨会话知识网络与图谱沉淀项目成功接入 DSH 生态，带发现页图标与 1.16 万/周稳定下载。',
    evidence: 'v3.66.0；含 CI；549★/236 Forks，持续维护至 12 月 31 日。',
  },
  'Yuuyuko-uu/dsh-fish-memory': {
    orig: 4.7, depth: 4.3, impact: 4.2,
    citation: '以“会随时间淡忘的鱼的记忆”切入长会话记忆衰退机制，兼具创意叙事与实用价值。',
    evidence: 'v1.7.0；含 tests/CI；581★，第一时间适配 DSH 0.4 timer API 变更。',
  },
}

const BUILDER_RUBRIC = {
  'omdsh-dev': {
    citation: '2026 年最具系统化影响力的社区开源组织，打造出 DSH-better-sidebar、dsh-mnemon、dsh-genui、dsh-ego-browser 等多款品类标杆。',
    evidence: '53 个合规仓库、累计 9,939★、30.3 万/周干净下载，覆盖工作台、记忆、生成式 UI 与浏览器四大底层方向。',
  },
  'michengai': {
    citation: '工程规范度标杆作者，旗下 11 款插件保持 100% 12 月活跃度、全套测试与 6 语种国际化标准。',
    evidence: '11 个合规仓库、累计 2,284★、19.6 万/周干净下载，涵盖技能管理、归档修复、多代理协作与旁问工具。',
  },
  'ccch1mneyyy': {
    citation: '跨端交互形态开拓者，以 dsh-Go（移动端/全平台）与 dsh-TUI（终端界面）双代表作聚合 9.59 万 Star 跨端用户群。',
    evidence: 'dsh-Go（8.60 万★）+ dsh-TUI（9,984★）持续高频迭代至 12 月 30 日。',
  },
  'dingminhua': {
    citation: '高规范度模型连接器作者，以严格版本兼容与完备测试体系服务 13 万+ 周下载用户群。',
    evidence: '6 个合规仓库、累计 3,651★、13.2 万/周下载（33.6% 镜像占比），代表作 dsh-connect-workbuddy/trae。',
  },
  'zseven-w': {
    citation: '跨界场景探索代表作者，陆续打造小游戏工坊、真机 Android/iOS 模拟器控制与多 Agent 协作工具。',
    evidence: '9 个合规仓库、累计 2,699★、88.9% 12 月活跃率，代表作 dsh-game-studio、dsh-android。',
  },
  'yuuyuko-uu': {
    citation: '兼具社区文化表达与快速宿主兼容响应的独立作者，围绕大肥鱼记忆、情绪与语音构建特色作品群。',
    evidence: '7 个合规仓库、100% 12 月活跃率、累计 1,759★，全线第一时间跟进 DSH 0.4 API 变动。',
  },
  'stardustlc666': {
    citation: '聚焦演示文稿与视频创作的垂直生产力作者，22 个仓库全部保持 12 月活跃与高周下载转化。',
    evidence: '22 个合规仓库、100% 12 月活跃率、7.33 万/周干净下载，代表作 dsh-ppt、dsh-hyperframes、dsh-remotion。',
  },
  'perrylink': {
    citation: '高产实验与安全治理探索者，批量孵化 187 个工具插件并在第二模型审批（dsh-auto-review）等方向形成代表作。',
    evidence: '187 个合规仓库、100% 12 月活跃率、累计 2,341★、20.0 万/周干净下载。',
  },
}

// Explicit award slate definitions (winners + nominees)
const AWARD_SLATE_SPEC = [
  {
    id: '01_top10_overall',
    group: '主竞赛综合大奖',
    title_zh: '2026 年度最佳插件（Top 10）',
    rule_summary: '主竞赛原生插件赛道（2026-08-01 后立项、可直装、排除独立桌面壳与刷榜包）六维 DSH-Score 综合前 10；单一作者限入围 2 项。',
    winners: [
      'bowenliang123/dsh-context',
      'omdsh-dev/DSH-better-sidebar',
      'dingminhua/dsh-connect-workbuddy',
      'liguobao/ds-harness-remote',
      'xmanrui/dsh-im',
      'elysia395/dsh-wallpaper-engine',
      'ranxianglei/billion-context',
      'shanliuling/dsh-image-gen',
      'omdsh-dev/dsh-mnemon',
      'ysr666/dsh-vision-router',
    ],
    nominees: [
      'MeteorNOX/DeepSeek-Balance-Whale-Widget',
      'NanmiCoder/dsh-agent-teams',
      'PC2005-cloud/dsh-pet',
      'omdsh-dev/dsh-genui',
      'MichengAI/dsh-skills-manager',
    ],
  },
  {
    id: '02_best_architecture',
    group: '专业技术单项奖',
    title_zh: '年度最佳工程架构奖',
    rule_summary: '表彰在底层架构抽象、跨版本兼容与工程质量上达到标杆水准的原生插件。',
    winners: ['omdsh-dev/DSH-better-sidebar', 'ranxianglei/billion-context'],
    nominees: ['omdsh-dev/dsh-mnemon', 'bowenliang123/dsh-context', 'ysr666/dsh-vision-router', 'PerryLink/dsh-auto-review'],
  },
  {
    id: '03_best_ui_ux',
    group: '专业技术单项奖',
    title_zh: '年度最佳交互与工作台奖',
    rule_summary: '表彰在 Web UI 交互、侧边工作台扩展与生成式界面呈现上表现最突出的插件。',
    winners: ['omdsh-dev/dsh-genui', 'elysia395/dsh-wallpaper-engine'],
    nominees: ['omdsh-dev/DSH-better-sidebar', 'MeteorNOX/DeepSeek-Balance-Whale-Widget', 'Han-1413141/dsh-cost-meter', 'Nwflower/dsh-claude-style'],
  },
  {
    id: '04_best_workflow_automation',
    group: '专业技术单项奖',
    title_zh: '年度最佳工作流与自动化奖',
    rule_summary: '表彰在上下文治理、跨会话持久记忆、多 Agent 协作与长周期任务管理中提效最显著的插件。',
    winners: ['bowenliang123/dsh-context', 'omdsh-dev/dsh-mnemon'],
    nominees: ['NanmiCoder/dsh-agent-teams', 'MichengAI/dsh-archive-manager', 'Tranquillitatis-Lab/dsh-live-compact', 'MichengAI/dsh-agency-agents'],
  },
  {
    id: '05_best_multimodal_connect',
    group: '专业技术单项奖',
    title_zh: '年度最佳多模态与连接奖',
    rule_summary: '表彰在视觉理解、生图创作、浏览器操控、IM 渠道与远程接入方向拓展 DSH 外部连接能力的作品。',
    winners: ['xmanrui/dsh-im', 'shanliuling/dsh-image-gen'],
    nominees: ['liguobao/ds-harness-remote', 'ysr666/dsh-vision-router', 'omdsh-dev/dsh-ego-browser', 'Yu-tao-Li/dsh-computer-use-win'],
  },
  {
    id: '06_best_rising_star',
    group: '特色发现奖',
    title_zh: '年度最佳新锐 / 黑马奖',
    rule_summary: '仅限 2026-10-01 后新建的 Q4 原生项目，综合日均增速、社区共识与工程完成度评选。',
    winners: ['Fei-Craft/DS-Bot', 'T-Auto/dsh-ops'],
    nominees: ['uumit-ai/dsh-uumit-remote', 'Tranquillitatis-Lab/dsh-live-compact', 'modelgo/dsh-modelgo-provider', 'c1overzz/dsh-bili-scroll'],
  },
  {
    id: '07_best_hidden_infra',
    group: '特色发现奖',
    title_zh: '年度幕后基础设施奖（低星高实用）',
    rule_summary: '面向 Star < 150、经 Canonical 与防刷榜校验周下载 ≥ 2,000 且双通道健康、工程扎实的实用组件。',
    winners: ['zhu1090093659/dsh-skins', 'xrn1997/dsh-session-delete'],
    nominees: ['STARDUSTLC666/dsh-ppt', 'MichengAI/dsh-btw', 'songoao25/dsh-bottom-info-bar'],
  },
  {
    id: '08_best_evergreen',
    group: '特色发现奖',
    title_zh: '年度常青维护奖',
    rule_summary: '表彰 2026 年 8 月立项、生命周期 ≥ 110 天且横跨 0.2→0.4 多代宿主持续高频迭代至 12 月末的项目。',
    winners: ['bowenliang123/dsh-context', 'dingminhua/dsh-connect-workbuddy'],
    nominees: ['liguobao/ds-harness-remote', 'xmanrui/dsh-im', 'xiajiajun516/dsh-config-manager', 'MichengAI/dsh-skills-manager'],
  },
  {
    id: '09_best_creativity_culture',
    group: '特色发现奖',
    title_zh: '年度创意与文化奖',
    rule_summary: '表彰在桌面宠物、大肥鱼图腾、小游戏工坊与互动视觉等领域展现强烈社区辨识度与创造力的作品。',
    winners: ['PC2005-cloud/dsh-pet', 'ZSeven-W/dsh-game-studio'],
    nominees: ['MeteorNOX/DeepSeek-Balance-Whale-Widget', 'dream-num/dsh-univer-office', 'fourzkw/dsh-drawai', 'Yuuyuko-uu/dsh-fish-memory'],
  },
  {
    id: '10_best_zh_community',
    group: '特色发现奖',
    title_zh: '年度中文生态人气奖',
    rule_summary: '综合 npmmirror 镜像占比、中文工作流场景契合度与双通道真实装机量评选。',
    winners: ['dingminhua/dsh-connect-workbuddy', 'xmanrui/dsh-im'],
    nominees: ['shaobeichen/dsh-pocket', 'tencent-connect/dsh-qqbot', 'PC2005-cloud/dsh-pet', 'saya-ch/dsh-mobile'],
  },
  {
    id: '11_best_cross_form_ecosystem',
    group: '平行赛道特别奖',
    title_zh: '年度跨端生态基建奖',
    rule_summary: '独立于纯插件赛道，表彰拓展 DSH 至移动端、桌面端、终端 TUI 与多 Bot 平台的重量级跨端载体（出品方关联项目回避）。',
    winners: ['ccch1mneyyy/dsh-Go', 'anywhere-labs/dsh-desktop', 'ccch1mneyyy/dsh-TUI'],
    nominees: ['dataelement/dsh-desktop', 'Fei-Craft/DS-Bot', 'Devin-AXIS/iPolloWork', 'dsh-tauri/deepseek-harness-desktop'],
  },
  {
    id: '12_best_cross_ecosystem_bridge',
    group: '平行赛道特别奖',
    title_zh: '年度跨生态桥接奖',
    rule_summary: '表彰 2026-08-01 前既已存在的成熟开源项目，通过高质量官方/原生插件成功接入 DSH 生态的代表作。',
    winners: ['liustack/modlens', 'tw93/Mole', 'Tencent/BrowserSkill'],
    nominees: ['kenryu42/cc-safety-net', 'zilliztech/memsearch', 'liustack/modsearch', 'Ikalus1988/MisakaNet'],
  },
  {
    id: '13_best_builders_orgs',
    group: '人物与组织奖',
    title_zh: '年度建设者 / 开源组织奖',
    rule_summary: '综合旗下合规有效插件总分、12 月持续活跃率、跨品类深度与社区口碑评选（过滤刷榜作者并执行出品方回避）。',
    track: 'builders',
    winners: ['omdsh-dev', 'michengai', 'ccch1mneyyy'],
    nominees: ['dingminhua', 'zseven-w', 'yuuyuko-uu', 'stardustlc666', 'perrylink'],
  },
]

async function main() {
  const [candidatesData, metricsData, npmAudit] = await Promise.all([
    readFile(path.join(DATA_DIR, 'awards-candidates.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'annual-metrics-2026.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'npm-anti-gaming-audit.json'), 'utf8').then(JSON.parse),
  ])

  // Index all candidate records across tracks
  const repoLookup = new Map()
  const builderLookup = new Map()
  for (const c of candidatesData.main_top400 || []) {
    if (!repoLookup.has(c.lower)) repoLookup.set(c.lower, c)
  }
  for (const cfg of Object.values(candidatesData.awards)) {
    if (cfg.track === 'builders') {
      for (const b of cfg.candidates) builderLookup.set(b.owner.toLowerCase(), b)
    } else {
      for (const c of cfg.candidates) {
        if (!repoLookup.has(c.lower)) repoLookup.set(c.lower, c)
      }
    }
  }
  // Some entries (e.g., ZSeven-W/dsh-game-studio, Yuuyuko-uu/dsh-fish-memory, PerryLink/dsh-auto-review) may rank below top-18 in a single slice;
  // check if any award item is missing from repoLookup and fetch it directly from candidates or throw clearly.
  const spoofSet = new Set(
    (npmAudit.flagged_packages || []).filter((x) => x.verdict === 'suspected_spoof').map((x) => x.repo.toLowerCase()),
  )
  const syncFarmAuthors = new Set(npmAudit.summary?.sync_farm_authors || [])

  // For any rubric repo not yet in the sliced award top-18s, compute its exact record using a fallback check from full catalog?
  // Better: verify all specified repos are present in repoLookup!
  const missingFromSlice = []
  for (const spec of AWARD_SLATE_SPEC) {
    if (spec.track === 'builders') continue
    for (const fn of [...spec.winners, ...spec.nominees]) {
      if (!repoLookup.has(fn.toLowerCase())) missingFromSlice.push(fn)
    }
  }
  if (missingFromSlice.length > 0) {
    throw new Error(`Repos missing from awards-candidates.json shortlists: ${missingFromSlice.join(', ')}`)
  }

  const awardsOut = []
  for (const spec of AWARD_SLATE_SPEC) {
    if (spec.track === 'builders') {
      const mapBuilder = (owner, role) => {
        const lower = owner.toLowerCase()
        if (lower === 'bruc3van') throw new Error('Publisher recusal violation')
        if (syncFarmAuthors.has(lower)) throw new Error(`Spoof author violation: ${owner}`)
        const b = builderLookup.get(lower)
        if (!b) throw new Error(`Builder missing: ${owner}`)
        const r = BUILDER_RUBRIC[lower]
        return {
          role,
          owner: b.owner,
          builder_score: b.builder_score,
          eligible_repos: b.eligible_repos,
          total_stars: b.total_stars,
          total_weekly_dl: b.total_weekly_dl,
          dec_active_pct: b.dec_active_pct,
          top_repos: b.top_repos,
          citation: r?.citation || '',
          evidence: r?.evidence || '',
        }
      }
      awardsOut.push({
        id: spec.id,
        group: spec.group,
        title_zh: spec.title_zh,
        track: 'builders',
        rule_summary: spec.rule_summary,
        winners: spec.winners.map((o) => mapBuilder(o, 'winner')),
        nominees: spec.nominees.map((o) => mapBuilder(o, 'nominee')),
      })
      continue
    }

    const mapRepo = (fullName, role) => {
      const lower = fullName.toLowerCase()
      if (lower.startsWith('bruc3van/')) throw new Error(`Publisher recusal violation: ${fullName}`)
      if (spoofSet.has(lower)) throw new Error(`Spoof repo violation: ${fullName}`)
      if (syncFarmAuthors.has(lower.split('/')[0])) throw new Error(`Sync farm author violation: ${fullName}`)
      const c = repoLookup.get(lower)
      const r = RUBRIC[fullName]
      if (!r) throw new Error(`Missing RUBRIC entry for ${fullName}`)
      const innovation15 = round2(r.orig + r.depth + r.impact)
      const total100 = round2(c.scores.objective_85 + innovation15)
      const sumCheck = round2(
        c.scores.adoption_25 + c.scores.consensus_20 + c.scores.engineering_20 + c.scores.maintenance_15 + c.scores.docs_5 + innovation15,
      )
      if (Math.abs(sumCheck - total100) > 0.02) {
        throw new Error(`Score sum mismatch for ${fullName}: ${sumCheck} vs ${total100}`)
      }
      return {
        role,
        full_name: c.full_name,
        owner: c.owner,
        category: c.category,
        category_zh: c.category_zh,
        stars: c.stars,
        forks: c.forks,
        weekly_dl: c.weekly_dl,
        mirror_share_pct: c.mirror_share_pct,
        created_at: c.created_at,
        pushed_at: c.pushed_at,
        lifespan_days: c.lifespan_days,
        has_icon: c.has_icon,
        npm_pkg: c.npm_pkg,
        dl_verdict: c.dl_verdict,
        scores: {
          adoption_25: c.scores.adoption_25,
          consensus_20: c.scores.consensus_20,
          engineering_20: c.scores.engineering_20,
          maintenance_15: c.scores.maintenance_15,
          docs_5: c.scores.docs_5,
          objective_85: c.scores.objective_85,
          innovation_15: innovation15,
          innovation_breakdown: { originality_5: r.orig, tech_depth_5: r.depth, ecosystem_impact_5: r.impact },
          total_100: total100,
        },
        citation: r.citation,
        evidence: r.evidence,
      }
    }

    const winners = spec.winners.map((fn) => mapRepo(fn, 'winner'))
    const nominees = spec.nominees.map((fn) => mapRepo(fn, 'nominee'))
    if (spec.id === '01_top10_overall') {
      winners.sort((a, b) => b.scores.total_100 - a.scores.total_100)
      const ownerCounts = {}
      for (const w of winners) {
        ownerCounts[w.owner] = (ownerCounts[w.owner] || 0) + 1
        if (ownerCounts[w.owner] > 2) throw new Error(`Author cap (>2) violated in Top 10 by ${w.owner}`)
      }
    }
    awardsOut.push({
      id: spec.id,
      group: spec.group,
      title_zh: spec.title_zh,
      track: spec.track || 'main',
      rule_summary: spec.rule_summary,
      winners,
      nominees,
    })
  }

  const slatePayload = {
    schema_version: 1,
    status: 'draft_for_user_signoff',
    generated_at: new Date().toISOString(),
    scoring_model: {
      total_scale: 100,
      objective_weight: 85,
      rubric_weight: 15,
      dimensions: [
        { key: 'adoption_25', label_zh: '真实采用度', max: 25 },
        { key: 'consensus_20', label_zh: '社区共识度', max: 20 },
        { key: 'engineering_20', label_zh: '工程成熟度', max: 20 },
        { key: 'maintenance_15', label_zh: '维护健康度', max: 15 },
        { key: 'docs_5', label_zh: '文档与体验', max: 5 },
        { key: 'innovation_15', label_zh: '创新与架构工艺（源码/README 实测评审）', max: 15 },
      ],
      integrity_gates: [
        '排除 excluded_repos、已归档/禁用仓与 star-anomaly 异常星数仓',
        '执行 npm Canonical 唯一归属校验（阻断 64 个下游 README 前置依赖误领上游下载量）',
        '剔除 46 个 suspected_spoof 疑似刷榜包及 2 个同作者多包同步刷量账号（drscrewdriver、data-ai-platform）',
        '对高星大流量单日脉冲/双通道极端不对称包做镜像锚定折算，对 13,181 版本号爬虫放大包按前 3 主版本净下载计分',
        '出品方利益冲突回避：bruc3van/* 关联仓库不参与任何竞争性奖项评选',
      ],
    },
    publisher_recusal_log: candidatesData.publisher_recusal_log,
    disqualified_count: candidatesData.disqualified_count,
    awards: awardsOut,
  }

  await writeFile(SLATE_JSON, JSON.stringify(slatePayload, null, 2) + '\n', 'utf8')

  // Generate clean Chinese Markdown review document: reports/2026/awards-draft-review.md
  const h = metricsData.headline
  const ns = npmAudit.summary
  const fmt = (n) => Number(n || 0).toLocaleString('en-US')
  const fmtWan = (n, d = 1) => `${(Number(n || 0) / 10_000).toFixed(d)} 万`
  const removedPct = (((ns.raw_table_total_downloads - ns.clean_effective_weekly_downloads) / ns.raw_table_total_downloads) * 100).toFixed(1)
  const mExcl = Object.fromEntries(metricsData.governance_and_exclusions.market_exclusions_breakdown.map((x) => [x.bucket, x.count]))
  const hExcl = Object.fromEntries(metricsData.governance_and_exclusions.excluded_repos_breakdown.map((x) => [x.bucket, x.count]))
  const vs = metricsData.engineering_and_compatibility.installability.by_verification_status

  const lines = [
    '# 2026 DSH 生态年度报告 — 阶段一数据核实与拟获奖清单评审稿',
    '',
    '> **状态**：2026 全年完整终稿同步 · **基准快照**：`2026-12-31`（仓库 Commit `' + metricsData.reproducibility.repo_head_sha.slice(0, 8) + '`） · **出品方**：DSH Market Pro Research（`dsh-market-pro.com`）',
    '> ',
    '> 本评审稿汇总阶段一已完成的全量核实数据、多层 NPM 防刷榜审计结果，以及基于客观遥测（85 分）与源码/README 实测（15 分）生成的 13 个奖项获奖与提名清单。',
    '',
    '---',
    '',
    '## 一、阶段一核心数据核实摘要（L1 官方仓库 + L2 全网生态）',
    '',
    '| 指标维度 | 指标名称 | 核实数值 | 说明 |',
    '| :--- | :--- | ---: | :--- |',
    `| L1 官方仓库 | \`deepseek-ai/deepseek-harness\` 累计 Stars / Forks | ${fmt(h.official_stars)} / ${fmt(h.official_forks)} | 2026-08-13 19:56 (UTC+8) 公开发布 |`,
    `| L1 官方仓库 | 总提交数 / 贡献者数 | ${fmt(h.official_commits)} / ${fmt(h.official_contributors)} | 含发布前 64 天内部研发期（2026-06-10 起） |`,
    `| L1 官方仓库 | GitHub Releases / npm 版本数 | ${fmt(h.official_releases)} / ${fmt(h.official_npm_versions)} | 宿主演进覆盖 \`0.0.1-rc.1\` → \`0.4.1-alpha.1\` |`,
    `| L1 官方宿主 | \`@deepseek-ai/dsh\` 累计双通道下载量 | ${fmt(h.official_combined_downloads)} | npm ${fmtWan(metricsData.official_host.npm_package.npm_total)} + npmmirror ${fmtWan(metricsData.official_host.npm_package.mirror_total)}（镜像占 ${metricsData.official_host.npm_package.mirror_share_pct}%） |`,
    `| L2 全网生态 | GitHub \`dsh-plugin\` 原始仓 / 核实目录仓 | ${fmt(h.raw_topic_repos)} / ${fmt(h.verified_catalog_repos)} | 未归档活跃仓 ${fmt(h.active_unarchived_repos)}（${h.active_unarchived_pct}%） |`,
    `| L2 全网生态 | 独立开发者/组织数 | ${fmt(h.unique_authors)} | 人均 ${metricsData.builders_and_cohorts.avg_repos_per_author} 个；发布 ≥2 个插件的作者占 ${metricsData.builders_and_cohorts.multi_plugin_authors_pct}% |`,
    `| L2 全网生态 | 可直装核实仓 / 发现页索引 / 编辑精选 | ${fmt(h.installable_repos)}（${h.installable_pct}%） / ${fmt(h.discovery_index_plugins)} / ${fmt(h.featured_plugins)} | 原生声明 ${fmt(vs['readme-verified'])} 仓 + 自动回填 ${fmt(vs['repo-fallback'])} 仓 |`,
    `| L2 社区下载 | 年末周净有效下载量（经防刷榜清洗） | ${fmt(h.clean_weekly_community_downloads)} | 原始表 ${fmtWan(ns.raw_table_total_downloads)}，合计剥离约 ${removedPct}% 刷榜与放大噪音 |`,
    `| L2 治理与排除 | 排除与解耦总仓数（去重） | ${fmt(h.unique_excluded_or_decoupled_repos)} | 含 ${mExcl.desktop_shell_client || 0} 桌面壳/客户端、${mExcl.nested_market_store || 0} 套娃市场、${hExcl.unrelated_topic_spam || 0} 蹭标签等 |`,
    '',
    '---',
    '',
    '## 二、NPM 多层防刷榜审计核心结果',
    '',
    `基于 \`scripts/annual-report/audit-npm-antigaming.mjs\` 与 \`refine-npm-antigaming.mjs\`，对全网 ${fmt(ns.total_packages_in_snapshot)} 个 npm 包实施 5 层清洗，并对头部及高疑点 ${npmAudit.live_audited_packages || 209} 个 Canonical 包完成了 60 天日下载曲线与全版本下载分布实时取证：`,
    '',
    '| 清洗层级 | 处置规模 | 剔除/校准周下载量 | 识别机制与典型案例 |',
    '| :--- | :--- | ---: | :--- |',
    `| Layer 1：既有全历史扫包与镜像去噪 | ${ns.existing_layer1_npm_denoised_count} npm + ${ns.existing_layer1_mirror_denoised_count} mirror | -${fmt(ns.existing_layer1_removed_downloads)} | \`data/npm-downloads.json\` 既有 \`npm_raw\` / \`mirror_raw\` 版本扫包与单边镜像暴涨截断 |`,
    `| Layer 2：Canonical 唯一归属去重 | 阻断 ${ns.duplicate_hijack_repos_blocked} 个误归属仓 | 消除跨仓重复计数 | 拦截下游补丁仓因 README 引用上游命令而继承流量（结合主库提交 \`5797e11e\` 已预先修复 39 例跨作者映射冲突） |`,
    `| Layer 3–5：疑似刷榜剔除（\`suspected_spoof\`） | ${ns.verdict_counts.suspected_spoof} 个包（含 ${(ns.sync_farm_authors || []).length} 个同步刷量作者） | -${fmt(ns.spoof_excluded_weekly_downloads)} | 捕获 \`drscrewdriver/*\`、\`data-ai-platform/*\` 多包同步农场、\`cheso-ai-platform/*\`（2–3★ + 扫包）、\`Arata08/dsh-vibe-study\`（机械平顶 CV<0.08）、\`beacon-ai-labs/dsh-explore\` 等 |`,
    `| Layer 5：非恶意高频放大与不对称校准 | ${ns.verdict_counts.asymmetry_capped} 个不对称封顶 + 1 个版本号放大 | -${fmt(ns.asymmetry_and_amplification_trimmed_downloads)} | \`ranxianglei/billion-context\` 因 13,181 个发布版本产生爬虫放大，按前 3 主版本净值计分；\`WNLUO/dsh-mobile-plugin\`、\`flymysql/dsh-remote\` 等按镜像锚定保守折算，不作恶意指控 |`,
    `| 最终净有效下载 | ${fmt(ns.verdict_counts.clean + ns.verdict_counts.high_velocity_verified + ns.verdict_counts.denoised_sweep + ns.verdict_counts.asymmetry_capped)} 个合规包 | **${fmt(h.clean_weekly_community_downloads)}** | 保留 ${ns.verdict_counts.high_velocity_verified} 个高社区共识真实高频包（\`dsh-context\`、\`DSH-better-sidebar\`、\`dsh-im\` 等） |`,
    '',
    '---',
    '',
    '## 三、评选规则与利益冲突回避声明',
    '',
    '- **评分公式（100 分制）**：真实采用度（25）+ 社区共识度（20）+ 工程成熟度（20）+ 维护健康度（15）+ 文档与体验（5）= **85 分公开脚本可复算客观分**；叠加 **15 分源码/README 实测评审分**（问题原创性 5 + 技术架构深度 5 + 生态不可替代性 5）。',
    `- **三大赛道隔离**：主竞赛原生插件赛道（2026-08-01 后立项，共 ${fmt(candidatesData.pool_summary.main_plugin_track_count)} 项）、跨端生态基建赛道（客户端/移动端/TUI/多 Bot，共 ${fmt(candidatesData.pool_summary.ecosystem_track_count)} 项）、跨生态桥接赛道（2026-08-01 前既有成熟开源项目接入 DSH，共 ${fmt(candidatesData.pool_summary.legacy_bridge_track_count)} 项）。`,
    `- **出品方回避**：本报告出品方关联仓库（\`bruc3van/dsh-market-pro\`、\`bruc3van/dsmatrix\`、\`bruc3van/awesome-dsh-plugin-pro\` 等共 ${candidatesData.pool_summary.publisher_recused_count} 项）全部主动回避，不参与任何竞争性奖项评选。`,
    `- **作弊与异常取消资格**：共取消 ${candidatesData.pool_summary.disqualified_count} 个仓库评选资格（含 ${ns.verdict_counts.suspected_spoof} 个疑似刷榜包、同步刷量作者旗下仓库及 \`star-anomaly\` 异常星数仓）。`,
    '',
    '---',
    '',
    '## 四、13 个奖项拟获奖与提名清单（供微调拍板）',
    '',
  ]

  for (const aw of awardsOut) {
    lines.push(`### ${aw.id.slice(0, 2)}. ${aw.title_zh}（${aw.group}）`)
    lines.push('')
    lines.push(`- **评选口径**：${aw.rule_summary}`)
    lines.push('')
    if (aw.track === 'builders') {
      lines.push('| 状态 | 建设者/组织 | 综合指数 | 合规仓数 | 累计 Stars | 净周下载 | 12 月活跃 | 代表作品与评语 |')
      lines.push('| :--- | :--- | ---: | ---: | ---: | ---: | ---: | :--- |')
      for (const b of [...aw.winners, ...aw.nominees]) {
        const badge = b.role === 'winner' ? '**拟获奖**' : '拟提名'
        lines.push(`| ${badge} | \`${b.owner}\` | ${b.builder_score} | ${b.eligible_repos} | ${fmt(b.total_stars)} | ${fmt(b.total_weekly_dl)} | ${b.dec_active_pct}% | ${b.citation}（${b.evidence}） |`)
      }
      lines.push('')
      continue
    }

    lines.push('| 状态 | 项目仓库 | 总分 | 客观 85（采用/共识/工程/维护/文档） | 评审 15 | Stars / 净周下载 | 源码与 README 评语依据 |')
    lines.push('| :--- | :--- | ---: | :--- | ---: | :--- | :--- |')
    for (const item of [...aw.winners, ...aw.nominees]) {
      const badge = item.role === 'winner' ? '**拟获奖**' : '拟提名'
      const s = item.scores
      const objStr = `${s.objective_85}（${s.adoption_25}/${s.consensus_20}/${s.engineering_20}/${s.maintenance_15}/${s.docs_5}）`
      const statStr = `${fmt(item.stars)}★ / ${item.weekly_dl > 0 ? fmt(item.weekly_dl) : '非 npm'}`
      lines.push(`| ${badge} | \`${item.full_name}\` | **${s.total_100}** | ${objStr} | ${s.innovation_15} | ${statStr} | ${item.citation}（${item.evidence}） |`)
    }
    lines.push('')
  }

  lines.push('---')
  lines.push('')
  lines.push('## 五、待拍板微调项')
  lines.push('')
  lines.push('1. **奖项名单微调**：如需调换任意奖项的拟获奖/拟提名名单（例如在主榜 Top 10、黑马奖、幕后基础设施奖或跨端基建奖中增删替换特定项目），直接告知调整清单即可同步更新 `reports/2026/data/awards-slate.json`。')
  lines.push('2. **不对称大流量包口径确认**：当前对 `WNLUO/dsh-mobile-plugin`（12-01 单日 914 万脉冲）、`flymysql/dsh-remote`（1.6% 镜像占比）与 `lijiaqi-AI-Product-Manager/dsh-agent-compare`（1.4% 镜像占比）采用保守镜像锚定折算、不作恶意定性且保留在生态统计中；如需改为直接剔除或维持现状，请一并确认。')
  lines.push('3. **阶段二交付启动**：确认上述清单后，立即执行阶段二——绘制全套高清矢量 SVG 图表与架构/时间轴示意图、批量集成官方与获奖插件 Logo、撰写九章完整 Markdown 正文与杂志级 HTML，并编译逐页视觉巡检通过的 `2026-dsh-ecosystem-annual-report-zh.pdf`。')
  lines.push('')

  await writeFile(REVIEW_MD, lines.join('\n'), 'utf8')
  console.log(`Built awards-slate.json (${awardsOut.length} awards) and awards-draft-review.md (${lines.length} lines).`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
