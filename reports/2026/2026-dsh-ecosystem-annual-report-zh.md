# 2026 DSH 生态年度报告

> **副标题**：基于 `awesome-dsh-plugin-pro` 持续维护快照与官方公开数据的首年演进、治理审计与年度评选
> 
> **研究声明与数据来源**：本报告由社区研究与插件市场项目 DSH Market Pro（官网 [`dsh-market-pro.com`](https://dsh-market-pro.com/) · DSH 插件 [`dsh-market-pro`](https://www.npmjs.com/package/dsh-market-pro)）独立出品。分析基于 `awesome-dsh-plugin-pro` 持续维护的每日收录与审核记录，结合 `deepseek-ai/deepseek-harness` 官方仓库、GitHub、npm 与 npmmirror 公开数据整理统计。
> **统计周期**：官方仓库 `2026-06-10 → 2026-12-31` · 全网插件生态 `2026-08-13 → 2026-12-31`（共 141 天完整全年）
> **基准快照**：`awesome-dsh-plugin-pro @ 17e99c3d`（`2026-12-31` 全年快照，2027-01-01 复核发布） · **作者与关注**：[𝕏 @bruc3van](https://x.com/bruc3van) · **版权所有**：© 2026–2027 𝕏 @bruc3van · DSH Market Pro（底层数据与脚本 MIT 开放）

![DSH Icon](assets/official/dsh-icon.svg) ![DSH Market Pro](assets/official/dsh-market-pro.svg)

---

## 第 0 章：摘要与 141 天大事记

| 核心指标 | 核实数值 | 统计口径说明 |
| :--- | ---: | :--- |
| 官方仓库 Stars / Forks | 303,532 / 38,261 | `deepseek-ai/deepseek-harness`（2026-08-13 公开发布） |
| 官方总提交数 / 贡献者 | 33,282 / 64 | 含发布前 64 天内部研发期（2026-06-10 起） |
| 官方 `@deepseek-ai/dsh` 累计下载 | 15,607,684 | npm 1266.0 万 + npmmirror 294.8 万（镜像占 18.89%） |
| GitHub `dsh-plugin` 原始 / 核实仓 | 44,397 / 40,110 | 未归档活跃仓 39,544（98.6%） |
| 独立作者 / 组织数 | 24,654 | 人均 1.63 个；发布 ≥2 个插件的作者占 24% |
| 可直装核实仓 / 发现页索引 | 29,881（74.5%） / 3,587 | 作者规范声明 18,073 + 目录回填 11,805 |
| 年末净有效社区周下载 | 8,196,358 | 2026-12-24 至 12-30 截面，经五层防刷榜审计剥离 29.1% 噪音 |
| 治理排除与解耦总仓数 | 3,157 | 含 557 桌面壳/客户端、533 套娃市场、675 蹭标签等 |

### 核心发现

01. **141 天突破 4 万个核实仓库与 2.47 万 独立作者，增长呈双峰结构**：deepseek-ai/deepseek-harness 于 2026-08-13 公开发布后，次日单日诞生 1,571 个核实原生插件仓；全年经历 8 月首发爆发（10,554）、9 月回落消化（3,554）、10–11 月二次扩张（7,922 → 10,201）与 12 月收敛（7,367）。
02. **9 月回落期立项仓库的长期留存率反超 8 月首波 12.2 个百分点**：全量核实仓中有 24.2% 生命周期不足 1 小时、37.2% 不足 24 小时；但 9 月分群 30 天持续维护率达 45.6%、12 月活跃率达 28.7%，显著高于 8 月首波的 33.4% 与 15.8%。
03. **注意力极度集中（Gini 0.9839），但 386 个低星包实现周下载破 2,000**：全目录累计 1,129,186 Stars 中，前 1%（402 仓）集中 91.27%，21,480 仓为 0 Star。剥离刷榜噪音后，仍有 386 个不足百星的实用组件周下载超过 2,000 次。
04. **五层 NPM 防刷榜审计剥离 29.1% 下载噪音，剔除 50 个疑似刷榜包**：原始周下载表合计 1155.9 万，经既有扫包去噪（-112.3 万）、23 例下游误领上游包剥离、50 个疑似刷榜包剔除（-119.4 万）与 5 例放大/不对称校准（-91.7 万），净有效周下载收敛至 819.6 万。
05. **被排除层揭示第二产品生态：桌面壳 557 仓、套娃市场 533 仓**：三类排除与解耦池去重合计 3,157 仓。独立桌面/移动/TUI/多 Bot 载体与 533 个插件市场项目并行演化，说明用户对“脱离浏览器的完整入口”和“面向逾 4 万长尾插件的全量检索与精选分发”存在持续需求。

![图 1：官方提交与社区建仓双轨共振时间轴](assets/charts/fig01-host-vs-ecosystem-timeline.svg)

---

## 第 1 章：宿主本体复盘——`deepseek-ai/deepseek-harness` 的研发节奏与生态牵引

官方仓库 `deepseek-ai/deepseek-harness` 首次提交记录于 `2026-06-10`（SHA `b67e81ac`）。在 2026-08-13 公开发布前的 64 天内部研发期，周提交曲线累计达到 11,838 次，并于 `2026-07-26` 当周触及 **3,666** 次峰值。公开发布后的 141 天内，仓库继续完成 19,822 次提交，维持平均每 **2.39 天** 发布一个 GitHub Release（共 57 个）的迭代频率。

![图 2：官方宿主双通道下载量与核心团队贡献集中度](assets/charts/fig02-host-downloads-and-contributors.svg)

### 1.1 宿主关键版本发布对社区供给的拉动效应

对齐官方里程碑版本发布日与其前后各 7 天的社区原生插件日均新建数，能够清晰观测平台能力开放对社区的直接牵引：

| 官方版本标签 | 发布日期 | 发布前 7 天日均新建 | 发布当日新建 | 发布后 7 天日均新建 | 变化幅度 |
| :--- | :---: | ---: | ---: | ---: | ---: |
| `dsh-v0.1.0-rc.7` | 2026-08-17 | 1091.5 | 896 | 536.6 | -50.8% |
| `dsh-v0.2.1-rc.2` | 2026-10-17 | 176.3 | 243 | 346.3 | +96.4% |
| `dsh-v0.2.2-rc.1` | 2026-11-04 | 374.6 | 473 | 419.1 | +11.9% |
| `dsh-v0.3.0-rc.4` | 2026-12-17 | 219.1 | 332 | 281.4 | +28.4% |
| `dsh-v0.4.0-rc.1` | 2026-12-26 | 275.4 | 254 | 247.4 | -10.2% |

其中 `dsh-v0.2.1-rc.2`（引入自定义插件市场与官方发现页订阅能力）发布后 7 天，社区日均新建量由 176.3 跃升至 346.3（**+96.4%**）；`dsh-v0.2.2-rc.1`（原生凭据库等安全能力）发布当日录得 473 个新建仓，成为 11 月单日峰值。

### 1.2 全生态四层架构

![图 3：DSH 生态四层架构示意图](assets/charts/fig03-ecosystem-architecture-diagram.svg)

---

## 第 2 章：生态增长波形、开发者群像与分群留存

在全量 40,110 个核实目录仓库中，**39,622 个**创建于 2026-08-13 及之后（原生 DSH 生态），另有 **488 个**创建于发布日前（多为既有开源工具后续补打 `dsh-plugin` 标签接入生态）。月度新建曲线并未单调爬坡，而是在 8 月集中创建后进入 9 月消化期，随后于 10–11 月形成二次扩张高峰，并在 12 月增速趋缓。

![图 4：月度新建波形与 73 个 Git 快照日累计总量曲线](assets/charts/fig04-growth-waves-and-snapshots.svg)

### 2.1 按立项月份划分的 Cohort 维护留存矩阵

对比各月立项仓库的生命周期分布，能够区分首波情绪驱动建仓与后续理性工程投入：

| 立项分群 | 立项仓数 | `<1h` 结束 | `<24h` 结束 | `≥30d` 持续 | `≥60d` 持续 | 12 月活跃 | `≥10★` 达成率 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2026-08 | 10,554 | 27.6% | 41% | 33.4% | 25% | 15.8% | 10.9% |
| 2026-09 | 3,554 | 15.2% | 25.6% | 45.6% | 32.8% | 28.7% | 7.9% |
| 2026-10 | 7,922 | 20.9% | 33.3% | 33.3% | 19.1% | 28.5% | 5% |
| 2026-11 | 10,201 | 23.2% | 36.1% | 24.9% | 未满 | 37.8% | 2.4% |
| 2026-12 | 7,367 | 30% | 45.4% | 未满 | 未满 | 99.9% | 0.9% |

**关键反差**：9 月回落期虽然立项规模降至 3,554 仓，但其 `<1h` 结束比例（15.2%）为全周期最低，`≥30d` 持续维护率（**45.6%**）与 `≥60d` 持续维护率（**32.8%**）均为全年最高。整体来看，全生态有 **9,719 仓（24.2%）** 最后推送距建仓不足 1 小时，反映 AI 辅助编码大幅降低了原型交付成本，同时也放大了一次性工具仓的比例；而 12 月在新建总量收敛的背景下，年末仍涌现 `SenmuuuuW/dsh-Grind`（12-25 立项，6 天 812★ / 6,319 周下载）等面向具体学习与交互场景的破圈新作。

![图 5：按立项月份划分的 Cohort 留存热力矩阵](assets/charts/fig05-cohort-retention-heatmap.svg)

### 2.2 开发者产出金字塔与跨品类迁徙

全部 24,654 名独立作者中，仅发布 1 仓的开发者占 76.0%（18,738 人）；发布 ≥2 个插件的多插件作者达 **5,916 人（24%）**，其中 5–9 仓作者 613 人、10 仓以上高产作者 178 人。在这些多插件作者中，**82%** 跨越了多个功能分类，最主流的演进路径是从「界面与体验」切入后向「Agent 工作流」（465 人）和「开发者工具」（348 人）拓展。

![图 6：独立作者产出金字塔与跨品类迁徙路径](assets/charts/fig06-builders-and-migration.svg)

---

## 第 3 章：生态横截面——开发者作息、造轮子指数与双语文化

### 3.1 东八区 24 小时生物钟与星期节律

将社区原生插件创建时间换算至东八区（UTC+8）后，全天建仓高峰出现在 **23:00（2,570 仓）** 与 **22:00（2,490 仓）**，清晨 5:00（375 仓）至 6:00（375 仓）处于谷底。星期分布上，**周五（7,008 仓）** 显著领先其他工作日，较周二低点高出 41%。

![图 7：官方提交与社区建仓东八区作息及星期节律](assets/charts/fig07-circadian-rhythm-clock.svg)

### 3.2 16 大痛点与亚文化「造轮子指数」

基于仓库名称与描述关键词聚类（允许单仓命中多主题），排名靠前的重复建设集中指向宿主早期能力空白：**上下文压缩/回退/会话管理（8,236 仓，20.5%）**、**多模型路由/中转（5,746 仓，14.3%）**、**用量/余额/计费面板（4,007 仓，10%）** 与 **浏览器/联网搜索（3,478 仓，8.7%）**。与此同时，情感陪伴与个性化表达形成鲜明社区文化：主题/皮肤/玻璃 UI（1,897 仓）、桌面宠物/大肥鱼挂件、游戏与娱乐类插件在全网持续涌现。

![图 8：16 大痛点与亚文化造轮子指数排序](assets/charts/fig08-wheel-reinvention-index.svg)

### 3.3 命名习惯、双语外衣与既有项目跨生态迁徙

- **强生态标识命名**：**89.8%**（36,020 仓）在仓库名中显式包含 `dsh`。
- **英文描述占比高于中文**：虽然东八区作息与 npmmirror（占官方下载 19.05%、社区净下载 19.3%）证实了庞大的华语开发者基数，但仓库描述中 **纯英文占 52.4%**，含中文占 47.6%，反映开源作者普遍面向全球受众撰写简介的习惯。
- **既有老仓接入潮**：共有 **488 个**创建于 2026-08-13 之前的成熟开源项目（如 `tw93/Mole`、`Tencent/BrowserSkill`、`zilliztech/memsearch`、`kenryu42/cc-safety-net`、`liustack/modlens`）接入 DSH 插件接口。

---

## 第 4 章：功能版图演进、注意力幂律与 NPM 防刷榜审计

### 4.1 统一口径下的十大功能分类演进

本报告使用 2026-11-19 重校后的统一分类规则与年末人工覆盖表（28,054 条），对 8–12 月全部原生插件执行回溯重算以消除规则切换断层。全量来看，**界面与体验（9,988，24.9%）**、**Agent、自动化与工作流（6,757，16.8%）** 与 **开发者工具（6,318，15.8%）** 合计占全生态 **57.5%**。

![图 9：十大功能分类全景与统一口径月度占比迁移](assets/charts/fig09-taxonomy-evolution.svg)

### 4.2 注意力极端长尾与「关注度 × 采用度」四象限

全目录 40,110 个仓库累计获得 1,129,186 Stars，**Gini 系数高达 0.9839**：前 1%（402 仓）占据 **91.27%** 的 Star，前 0.1%（41 仓）占据 70.63%，而 **21,480 仓（53.6%）为 0 Star**。将 Star 与清洗后的年末 npm 周下载量交叉绘制四象限（阈值 100★ / 2,000 周下载）：

- **共识标杆（高星高下载）**：**147 仓**，如 `dsh-context`、`DSH-better-sidebar`、`billion-context`、`dsh-im`；
- **隐形基础设施（低星高下载）**：**386 仓**，如 `zhu1090093659/dsh-skins`（50★ / 2.71 万周下载）、`xrn1997/dsh-session-delete`（56★ / 1.23 万周下载）、`STARDUSTLC666/dsh-ppt`（97★ / 1.94 万周下载）；
- **高星低 npm 转化**：**132 仓**（多采用纯 Git 安装、跨端安装包分发或处于展示验证阶段）。

![图 10：Star 洛伦兹曲线与 Star × 净周下载四象限散点图](assets/charts/fig10-lorenz-and-quadrant.svg)

### 4.3 五层 NPM 防刷榜审计与典型异常机制

为防止刷榜与统计放大扭曲年度评选，本报告对全网 9,175 个 npm 包执行了五层审计，并对头部及高疑点 209 个包完成了 60 天日下载曲线与全版本分布实时取证，最终剥离了 **29.1%** 的原始下载噪音：

![图 11：NPM 五层防刷榜清洗瀑布图与典型异常机制](assets/charts/fig11-npm-antigaming-waterfall.svg)

| 异常/校准类别 | 涉及规模 | 周下载处置量 | 典型取证案例 |
| :--- | :--- | ---: | :--- |
| L1 既有版本扫包与镜像暴涨 | 25 npm + 32 mirror | -1,123,344 | 历史旧版本均匀扫包与单边镜像尖峰自动截断 |
| L2 前置依赖误归属阻断 | 23 个下游仓 | 消除重复计数 | `C163q/dsh-bili-upstream-proxy-patch`（误挂 `billion-context`）、`Hyna-hla/dsh-doc-atlas`（误挂 `dsh-better-sidebar`） |
| L3–5 疑似刷榜剔除 | 50 个包（含 2 个同步刷量作者） | -1,193,888 | `drscrewdriver/*` 与 `data-ai-platform/*` 多包同步高平台、`cheso-ai-platform/*`（2–3★ + 扫包）、`Arata08/dsh-vibe-study`（5.68 万/周机械平顶）、`beacon-ai-labs/dsh-explore`（15 天 79★/1 Fork/10.3 万下载/镜像 0.6%） |
| L5 非恶意高频放大与不对称校准 | 4 个不对称封顶 + 1 个版本号放大 | -916,906 | `billion-context`（13,181 版本触发爬虫放大，按前 3 主版本净值 26.0 万/周计分）；`WNLUO/dsh-mobile-plugin`（12-01 单日 914 万脉冲）、`flymysql/dsh-remote`（1.6% 镜像）等按镜像锚定保守折算，不作恶意指控 |

---

## 第 5 章：工程成熟度、分发鸿沟与宿主兼容成本

截至年末，全网核实仓库可直装率已达 **74.5%（29,881 仓）**，较 11 月末（53.2%）大幅上升。但拆解验证来源可见：**18,073 仓（45.1%）** 来自作者在 README 中的规范声明，另有 **11,805 仓（29.4%）** 依赖目录侧自动回填，仍有 **10,229 仓（25.5%）** 缺乏标准直装映射。

![图 12：直装来源拆分、开发栈与发现页兼容诊断分布](assets/charts/fig12-engineering-and-compatibility.svg)

- **技术栈与协议**：共覆盖 **47 种**编程语言，JavaScript（74.6%）与 TypeScript（17.9%）合计占 **92.5%**，Python 占 3.6%。许可证高度向宽松协议收敛：**MIT 占 80.3%**、Apache-2.0 占 3.6%，另有 **7.7%（3,098 仓）** 尚未声明开源许可。
- **Profile 分布与占位符脏值**：`web`（23,220）、`default`（3,772）、`desktop`（3,060）居前三，多 Profile 兼容仓达 579 个；同时发现 110 处将 README 示例占位符（如 `demo` 69 次、`your-profile` 14 次、`YOUR_PROFILE` 6 次）直接写入安装命令的工程缺陷。
- **宿主高频迭代带来的兼容成本**：在 `DISCOVERY_HOST_VERSIONS` 涵盖的 8 个基线宿主版本（`0.2.1-rc.2 → 0.4.0-rc.2`）实测中，官方发现页构建触发 **854 条** 兼容回退补充、**394 条** tarball 格式不支持、**292 条** 重复包冲突、**207 条** 私有包误提交、**51 条** 非合法 DSH Bundle 及 **10 条** 非法 `engines.dsh` 区间。

---

## 第 6 章：被排除的生态——桌面壳浪潮、套娃市场与治理漏斗

普通目录报告通常只统计核准清单，忽略了被排除层所携带的结构信息。本仓库采用“榜单排除（`leaderboard_exclusions`）”与“市场排除（`market_exclusions`）”双轨解耦机制，三类排除池去重合计 **3,157 仓**，清晰折射出生态外延需求与灰产边界：

![图 13：生态治理漏斗与被排除层分流桑基示意图](assets/charts/fig13-governance-sankey-funnel.svg)

| 治理池 / 形态 | 仓数 | 核心生态含义与代表特征 |
| :--- | ---: | :--- |
| 桌面壳 / 独立客户端 / 跨端载体 | 557（市场排除） | 社区强烈需要脱离浏览器标签页的独立桌面/移动/TUI 与企业私有化载体（头部代表 `dsh-Go` 8.60 万★、`anywhere-labs/dsh-desktop` 3.84 万★、`dataelement/dsh-desktop` 1.93 万★、`dsh-TUI` 9,984★，以及开源企业级桌面与私有化管理平台 `dsmatrix`） |
| 套娃插件市场 / 商店 / 目录 | 533（市场排除） | 141 天内涌现逾 500 个分发入口项目，折射海量长尾插件检索困难、整包静态索引拉取摩擦与社区策展入口竞争 |
| 无关蹭标签（`excluded_repos`） | 675（硬排除） | 与 DSH 无实质关联但附带 `dsh-plugin` 主题的高噪音项目，拉低平台泛搜信噪比 |
| 空仓 / 占位 / 测试模板 | 105（硬排除） | 无 README 或仅含脚手架占位文件的未完成仓库 |
| 星数异常 / 既有高星蹭标签 | 129（榜单排除） | 异常星数激增或存量高星通用项目补打标签；其中可用插件仍保留在市场中供用户安装 |

---

## 第 7 章：2026 DSH 生态年度评选与颁奖大赏

本年度评选参照影视奖项机制设立“主竞赛综合大奖 + 专业技术单项奖 + 特色发现奖 + 平行赛道特别奖 + 建设者/组织奖”共 **13 个奖项**。评分采用 100 分制：**85 分完全由公开脚本复算客观遥测指标**（真实采用度 25 + 社区共识度 20 + 工程成熟度 20 + 维护健康度 15 + 文档与体验 5），**15 分基于 68 个入围候选仓的 README 与源码结构实测评审**（问题原创性 5 + 技术架构深度 5 + 生态不可替代性 5）。

- **反作弊门禁**：共取消 62 个仓库参评资格（含疑似刷榜包、同步刷量作者及星数异常排除仓）；主榜 Top 10 单一作者限入围 2 项，全部评分脚本与证据日志公开可复现。

![图 14：2026 年度最佳插件 Top 10 六维得分全景](assets/charts/fig14-awards-top10-radar-board.svg)

### 01. 2026 年度最佳插件（Top 10）（主竞赛综合大奖）

*主竞赛原生插件赛道（2026-08-01 后立项、可直装、排除独立桌面壳与刷榜包）六维 DSH-Score 综合前 10；单一作者限入围 2 项。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/bowenliang123__dsh-context.webp" width="24" height="24" alt="bowenliang123/dsh-context"> | [`bowenliang123/dsh-context`](https://github.com/bowenliang123/dsh-context) | **97.88** | 5,857★ / 305,059 | 将黑盒上下文窗口转化为可观测的时间线、Token 构成与成本仪表盘，成为长会话调优事实标准。（v0.102.0；具备完整 tests/CI/locale/docs 目录；package.json 显式声明跨 0.2.0 至 0.4.0 多代 engines.dsh 兼容区间。） | [GitHub](https://github.com/bowenliang123/dsh-context) · [市场](https://dsh-market-pro.com/?q=bowenliang123%2Fdsh-context) |
| **获奖** | <img src="assets/logos/omdsh-dev__dsh-better-sidebar.svg" width="24" height="24" alt="omdsh-dev/DSH-better-sidebar"> | [`omdsh-dev/DSH-better-sidebar`](https://github.com/omdsh-dev/DSH-better-sidebar) | **97.7** | 5,614★ / 164,112 | 不仅整合文件编辑、终端、Git 与子代理面板，还提供第三方扩展 Tab 注册底座，重构 DSH 侧边工作台形态。（v0.37.0（1,521+ PR）；含完整 tests/CI/i18n/docs；声明 engines.dsh >=0.4.0-rc.1 <0.5.0 且提供发现页内嵌图标。） | [GitHub](https://github.com/omdsh-dev/DSH-better-sidebar) · [市场](https://dsh-market-pro.com/?q=omdsh-dev%2FDSH-better-sidebar) |
| **获奖** | <img src="assets/logos/dingminhua__dsh-connect-workbuddy.webp" width="24" height="24" alt="dingminhua/dsh-connect-workbuddy"> | [`dingminhua/dsh-connect-workbuddy`](https://github.com/dingminhua/dsh-connect-workbuddy) | **94.8** | 3,139★ / 114,706 | 高规范度模型账号桥接代表，提供账号切换、只读额度概览与严格跨版本兼容护栏。（v5.43.12；含 tests/CI/locale/docs/native/evidence 目录；engines.dsh 覆盖 >=0.1.7-rc.1 <0.5.0-0，工程分满分 20。） | [GitHub](https://github.com/dingminhua/dsh-connect-workbuddy) · [市场](https://dsh-market-pro.com/?q=dingminhua%2Fdsh-connect-workbuddy) |
| **获奖** | <img src="assets/logos/liguobao__ds-harness-remote.webp" width="24" height="24" alt="liguobao/ds-harness-remote"> | [`liguobao/ds-harness-remote`](https://github.com/liguobao/ds-harness-remote) | **94.55** | 5,427★ / 63,781 | 通过端到端加密 P2P 网络实现免公网 IP 的多端远程工作区接管，兼顾安全与易用性。（v0.6.13；含 CI/i18n/docs；5,403★/403 Forks，持续优化宿主冷启动延迟与移动交互。） | [GitHub](https://github.com/liguobao/ds-harness-remote) · [市场](https://dsh-market-pro.com/?q=liguobao%2Fds-harness-remote) |
| **获奖** | <img src="assets/logos/xmanrui__dsh-im.webp" width="24" height="24" alt="xmanrui/dsh-im"> | [`xmanrui/dsh-im`](https://github.com/xmanrui/dsh-im) | **94.32** | 4,269★ / 65,293 | 单插件打通飞书、微信、钉钉、企业微信、QQ、Slack、Telegram 等九类 IM 通道，把 DSH 接入日常协作流。（v5.16.3；含 tests/CI/locale/docs/integrations 目录；28.1% 镜像占比体现稳定中文社区真实装机量。） | [GitHub](https://github.com/xmanrui/dsh-im) · [市场](https://dsh-market-pro.com/?q=xmanrui%2Fdsh-im) |
| **获奖** | <img src="assets/logos/elysia395__dsh-wallpaper-engine.webp" width="24" height="24" alt="elysia395/dsh-wallpaper-engine"> | [`elysia395/dsh-wallpaper-engine`](https://github.com/elysia395/dsh-wallpaper-engine) | **93.59** | 11,678★ / 61,876 | 以 1.15 万 Star 登顶原生插件关注度榜首，支持动态场景、视频、音频频谱与液态玻璃定制。（v1.5.6（664+ PR）；含 tests/CI/i18n/docs；显式兼容 0.1 至 0.4 全版本线。） | [GitHub](https://github.com/elysia395/dsh-wallpaper-engine) · [市场](https://dsh-market-pro.com/?q=elysia395%2Fdsh-wallpaper-engine) |
| **获奖** | <img src="assets/logos/ranxianglei__billion-context.png" width="24" height="24" alt="ranxianglei/billion-context"> | [`ranxianglei/billion-context`](https://github.com/ranxianglei/billion-context) | **92.32** | 9,876★ / 247,490 | 首创模型驱动的按需上下文压缩机制，在有限窗口下支撑超长单会话连续执行。（9,852★/802 Forks（9,765+ PR）；含 tests/CI；已按 S8 规则剥离 13,181 版本号爬虫放大，仅计前 3 主版本净下载 26.0 万/周。） | [GitHub](https://github.com/ranxianglei/billion-context) · [市场](https://dsh-market-pro.com/?q=ranxianglei%2Fbillion-context) |
| **获奖** | <img src="assets/logos/shanliuling__dsh-image-gen.webp" width="24" height="24" alt="shanliuling/dsh-image-gen"> | [`shanliuling/dsh-image-gen`](https://github.com/shanliuling/dsh-image-gen) | **92.16** | 2,256★ / 75,407 | 在对话流内整合多模型生图、编辑、对比画廊与 ComfyUI 工作流，补齐原生视觉创作闭环。（v0.16.0（267+ PR）；含 tests/CI/docs；7.8 万/周双通道干净下载量。） | [GitHub](https://github.com/shanliuling/dsh-image-gen) · [市场](https://dsh-market-pro.com/?q=shanliuling%2Fdsh-image-gen) |
| **获奖** | <img src="assets/logos/omdsh-dev__dsh-mnemon.svg" width="24" height="24" alt="omdsh-dev/dsh-mnemon"> | [`omdsh-dev/dsh-mnemon`](https://github.com/omdsh-dev/dsh-mnemon) | **91.94** | 1,395★ / 92,109 | 构建常驻偏好、项目文档与长期事实三层可审计记忆控制面，每轮透明呈现读写溯源。（v1.0.12（941+ PR）；含 tests/CI/i18n/docs；显式兼容 0.2.0 至 0.4.1-alpha.1 全代际宿主版本。） | [GitHub](https://github.com/omdsh-dev/dsh-mnemon) · [市场](https://dsh-market-pro.com/?q=omdsh-dev%2Fdsh-mnemon) |
| **获奖** | <img src="assets/logos/ysr666__dsh-vision-router.svg" width="24" height="24" alt="ysr666/dsh-vision-router"> | [`ysr666/dsh-vision-router`](https://github.com/ysr666/dsh-vision-router) | **90.02** | 1,342★ / 27,900 | 以 10 个像素级视觉工具与五模型匿名兜底链补齐纯文本模型视觉能力，并显式前置外发隐私风险提示。（v3.8.2（1,043+ PR）；含 tests/CI/docs/quality 目录；工程分 20/20，显式声明多代 engines.dsh 兼容区间。） | [GitHub](https://github.com/ysr666/dsh-vision-router) · [市场](https://dsh-market-pro.com/?q=ysr666%2Fdsh-vision-router) |
| 提名 | <img src="assets/logos/meteornox__deepseek-balance-whale-widget.webp" width="24" height="24" alt="MeteorNOX/DeepSeek-Balance-Whale-Widget"> | [`MeteorNOX/DeepSeek-Balance-Whale-Widget`](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) | **89.87** | 7,813★ / 74,256 | 以可拖拽小鲸鱼气泡结合实时余额、今日消耗与全渠道 Token 统计，成为社区极具辨识度的标志挂件。（v0.4.3（319+ PR）；7,803★，7.4 万/周下载（25.0% 镜像占比），带发现页内嵌图标。） | [GitHub](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) · [市场](https://dsh-market-pro.com/?q=MeteorNOX%2FDeepSeek-Balance-Whale-Widget) |
| 提名 | <img src="assets/logos/nanmicoder__dsh-agent-teams.webp" width="24" height="24" alt="NanmiCoder/dsh-agent-teams"> | [`NanmiCoder/dsh-agent-teams`](https://github.com/NanmiCoder/dsh-agent-teams) | **88.43** | 3,540★ / 18,643 | 在单次会话中引入多角色子代理分工、任务依赖拆分与结果汇聚机制，代表多 Agent 编排前沿实践。（v0.1.34；含 CI/i18n；3,527★/300 Forks，2.35 万/周双通道下载。） | [GitHub](https://github.com/NanmiCoder/dsh-agent-teams) · [市场](https://dsh-market-pro.com/?q=NanmiCoder%2Fdsh-agent-teams) |
| 提名 | <img src="assets/logos/pc2005-cloud__dsh-pet.jpg" width="24" height="24" alt="PC2005-cloud/dsh-pet"> | [`PC2005-cloud/dsh-pet`](https://github.com/PC2005-cloud/dsh-pet) | **89.32** | 7,540★ / 85,830 | 提供百余个透明动画、多开漫游、会话事件联动与视频自制宠物能力，引领 3,000+ 桌宠插件亚文化。（v0.4.15；7,519★/724 Forks，7.8 万/周双通道下载（32.3% 镜像占比）。） | [GitHub](https://github.com/PC2005-cloud/dsh-pet) · [市场](https://dsh-market-pro.com/?q=PC2005-cloud%2Fdsh-pet) |
| 提名 | <img src="assets/logos/omdsh-dev__dsh-genui.svg" width="24" height="24" alt="omdsh-dev/dsh-genui"> | [`omdsh-dev/dsh-genui`](https://github.com/omdsh-dev/dsh-genui) | **89.61** | 1,209★ / 27,154 | 将文本回复升级为内联可交互图表、表单、流程图与 3D 场景，并把用户操作事件回传模型形成闭环。（v0.23.1（585+ PR）；含 tests/CI/docs；显式兼容 0.2.0 至 0.5.0-0 全版本段。） | [GitHub](https://github.com/omdsh-dev/dsh-genui) · [市场](https://dsh-market-pro.com/?q=omdsh-dev%2Fdsh-genui) |
| 提名 | <img src="assets/logos/michengai__dsh-skills-manager.svg" width="24" height="24" alt="MichengAI/dsh-skills-manager"> | [`MichengAI/dsh-skills-manager`](https://github.com/MichengAI/dsh-skills-manager) | **88.12** | 713★ / 55,523 | 统一管理本机与项目技能，提供更新预览、备份回退与回收站机制，工程规范度极高。（v1.5.30；含 tests/CI/6 语种 i18n；显式声明 >=0.2.2-rc.1 <0.5.0-0。） | [GitHub](https://github.com/MichengAI/dsh-skills-manager) · [市场](https://dsh-market-pro.com/?q=MichengAI%2Fdsh-skills-manager) |

### 02. 年度最佳工程架构奖（专业技术单项奖）

*表彰在底层架构抽象、跨版本兼容与工程质量上达到标杆水准的原生插件。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/omdsh-dev__dsh-better-sidebar.svg" width="24" height="24" alt="omdsh-dev/DSH-better-sidebar"> | [`omdsh-dev/DSH-better-sidebar`](https://github.com/omdsh-dev/DSH-better-sidebar) | **97.7** | 5,614★ / 164,112 | 不仅整合文件编辑、终端、Git 与子代理面板，还提供第三方扩展 Tab 注册底座，重构 DSH 侧边工作台形态。（v0.37.0（1,521+ PR）；含完整 tests/CI/i18n/docs；声明 engines.dsh >=0.4.0-rc.1 <0.5.0 且提供发现页内嵌图标。） | [GitHub](https://github.com/omdsh-dev/DSH-better-sidebar) · [市场](https://dsh-market-pro.com/?q=omdsh-dev%2FDSH-better-sidebar) |
| **获奖** | <img src="assets/logos/ranxianglei__billion-context.png" width="24" height="24" alt="ranxianglei/billion-context"> | [`ranxianglei/billion-context`](https://github.com/ranxianglei/billion-context) | **92.32** | 9,876★ / 247,490 | 首创模型驱动的按需上下文压缩机制，在有限窗口下支撑超长单会话连续执行。（9,852★/802 Forks（9,765+ PR）；含 tests/CI；已按 S8 规则剥离 13,181 版本号爬虫放大，仅计前 3 主版本净下载 26.0 万/周。） | [GitHub](https://github.com/ranxianglei/billion-context) · [市场](https://dsh-market-pro.com/?q=ranxianglei%2Fbillion-context) |
| 提名 | <img src="assets/logos/omdsh-dev__dsh-mnemon.svg" width="24" height="24" alt="omdsh-dev/dsh-mnemon"> | [`omdsh-dev/dsh-mnemon`](https://github.com/omdsh-dev/dsh-mnemon) | **91.94** | 1,395★ / 92,109 | 构建常驻偏好、项目文档与长期事实三层可审计记忆控制面，每轮透明呈现读写溯源。（v1.0.12（941+ PR）；含 tests/CI/i18n/docs；显式兼容 0.2.0 至 0.4.1-alpha.1 全代际宿主版本。） | [GitHub](https://github.com/omdsh-dev/dsh-mnemon) · [市场](https://dsh-market-pro.com/?q=omdsh-dev%2Fdsh-mnemon) |
| 提名 | <img src="assets/logos/bowenliang123__dsh-context.webp" width="24" height="24" alt="bowenliang123/dsh-context"> | [`bowenliang123/dsh-context`](https://github.com/bowenliang123/dsh-context) | **97.88** | 5,857★ / 305,059 | 将黑盒上下文窗口转化为可观测的时间线、Token 构成与成本仪表盘，成为长会话调优事实标准。（v0.102.0；具备完整 tests/CI/locale/docs 目录；package.json 显式声明跨 0.2.0 至 0.4.0 多代 engines.dsh 兼容区间。） | [GitHub](https://github.com/bowenliang123/dsh-context) · [市场](https://dsh-market-pro.com/?q=bowenliang123%2Fdsh-context) |
| 提名 | <img src="assets/logos/ysr666__dsh-vision-router.svg" width="24" height="24" alt="ysr666/dsh-vision-router"> | [`ysr666/dsh-vision-router`](https://github.com/ysr666/dsh-vision-router) | **90.02** | 1,342★ / 27,900 | 以 10 个像素级视觉工具与五模型匿名兜底链补齐纯文本模型视觉能力，并显式前置外发隐私风险提示。（v3.8.2（1,043+ PR）；含 tests/CI/docs/quality 目录；工程分 20/20，显式声明多代 engines.dsh 兼容区间。） | [GitHub](https://github.com/ysr666/dsh-vision-router) · [市场](https://dsh-market-pro.com/?q=ysr666%2Fdsh-vision-router) |
| 提名 | <img src="assets/logos/perrylink__dsh-auto-review.svg" width="24" height="24" alt="PerryLink/dsh-auto-review"> | [`PerryLink/dsh-auto-review`](https://github.com/PerryLink/dsh-auto-review) | **77.05** | 265★ / 3,487 | 引入第二模型只读审查子代理执行默认失败关闭（fail-closed）的审批链复核，推进 Agent 安全治理。（v0.17.4；含 CI/i18n/docs；显式兼容 >=0.3.0-rc.4 <0.5.0-0。） | [GitHub](https://github.com/PerryLink/dsh-auto-review) · [市场](https://dsh-market-pro.com/?q=PerryLink%2Fdsh-auto-review) |

### 03. 年度最佳交互与工作台奖（专业技术单项奖）

*表彰在 Web UI 交互、侧边工作台扩展与生成式界面呈现上表现最突出的插件。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/omdsh-dev__dsh-genui.svg" width="24" height="24" alt="omdsh-dev/dsh-genui"> | [`omdsh-dev/dsh-genui`](https://github.com/omdsh-dev/dsh-genui) | **89.61** | 1,209★ / 27,154 | 将文本回复升级为内联可交互图表、表单、流程图与 3D 场景，并把用户操作事件回传模型形成闭环。（v0.23.1（585+ PR）；含 tests/CI/docs；显式兼容 0.2.0 至 0.5.0-0 全版本段。） | [GitHub](https://github.com/omdsh-dev/dsh-genui) · [市场](https://dsh-market-pro.com/?q=omdsh-dev%2Fdsh-genui) |
| **获奖** | <img src="assets/logos/elysia395__dsh-wallpaper-engine.webp" width="24" height="24" alt="elysia395/dsh-wallpaper-engine"> | [`elysia395/dsh-wallpaper-engine`](https://github.com/elysia395/dsh-wallpaper-engine) | **93.59** | 11,678★ / 61,876 | 以 1.15 万 Star 登顶原生插件关注度榜首，支持动态场景、视频、音频频谱与液态玻璃定制。（v1.5.6（664+ PR）；含 tests/CI/i18n/docs；显式兼容 0.1 至 0.4 全版本线。） | [GitHub](https://github.com/elysia395/dsh-wallpaper-engine) · [市场](https://dsh-market-pro.com/?q=elysia395%2Fdsh-wallpaper-engine) |
| 提名 | <img src="assets/logos/omdsh-dev__dsh-better-sidebar.svg" width="24" height="24" alt="omdsh-dev/DSH-better-sidebar"> | [`omdsh-dev/DSH-better-sidebar`](https://github.com/omdsh-dev/DSH-better-sidebar) | **97.7** | 5,614★ / 164,112 | 不仅整合文件编辑、终端、Git 与子代理面板，还提供第三方扩展 Tab 注册底座，重构 DSH 侧边工作台形态。（v0.37.0（1,521+ PR）；含完整 tests/CI/i18n/docs；声明 engines.dsh >=0.4.0-rc.1 <0.5.0 且提供发现页内嵌图标。） | [GitHub](https://github.com/omdsh-dev/DSH-better-sidebar) · [市场](https://dsh-market-pro.com/?q=omdsh-dev%2FDSH-better-sidebar) |
| 提名 | <img src="assets/logos/meteornox__deepseek-balance-whale-widget.webp" width="24" height="24" alt="MeteorNOX/DeepSeek-Balance-Whale-Widget"> | [`MeteorNOX/DeepSeek-Balance-Whale-Widget`](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) | **89.87** | 7,813★ / 74,256 | 以可拖拽小鲸鱼气泡结合实时余额、今日消耗与全渠道 Token 统计，成为社区极具辨识度的标志挂件。（v0.4.3（319+ PR）；7,803★，7.4 万/周下载（25.0% 镜像占比），带发现页内嵌图标。） | [GitHub](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) · [市场](https://dsh-market-pro.com/?q=MeteorNOX%2FDeepSeek-Balance-Whale-Widget) |
| 提名 | <img src="assets/logos/han-1413141__dsh-cost-meter.jpg" width="24" height="24" alt="Han-1413141/dsh-cost-meter"> | [`Han-1413141/dsh-cost-meter`](https://github.com/Han-1413141/dsh-cost-meter) | **87.39** | 887★ / 125,995 | 覆盖词元用量、费用估算、预算预警与套餐额度统计的高频日常工具，迭代活跃度极高。（v1.9.147（803+ PR）；含 tests/CI/i18n/docs；11.7 万/周双通道稳定下载。） | [GitHub](https://github.com/Han-1413141/dsh-cost-meter) · [市场](https://dsh-market-pro.com/?q=Han-1413141%2Fdsh-cost-meter) |
| 提名 | <img src="assets/logos/nwflower__dsh-claude-style.svg" width="24" height="24" alt="Nwflower/dsh-claude-style"> | [`Nwflower/dsh-claude-style`](https://github.com/Nwflower/dsh-claude-style) | **84.97** | 954★ / 24,705 | 完整复刻 Claude Code Desktop 排版与深浅双主题交互体验，满足跨工具迁移用户的审美偏好。（v0.25.0；含 tests/CI/i18n/docs；951★/128 Forks，2.20 万/周下载。） | [GitHub](https://github.com/Nwflower/dsh-claude-style) · [市场](https://dsh-market-pro.com/?q=Nwflower%2Fdsh-claude-style) |

### 04. 年度最佳工作流与自动化奖（专业技术单项奖）

*表彰在上下文治理、跨会话持久记忆、多 Agent 协作与长周期任务管理中提效最显著的插件。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/bowenliang123__dsh-context.webp" width="24" height="24" alt="bowenliang123/dsh-context"> | [`bowenliang123/dsh-context`](https://github.com/bowenliang123/dsh-context) | **97.88** | 5,857★ / 305,059 | 将黑盒上下文窗口转化为可观测的时间线、Token 构成与成本仪表盘，成为长会话调优事实标准。（v0.102.0；具备完整 tests/CI/locale/docs 目录；package.json 显式声明跨 0.2.0 至 0.4.0 多代 engines.dsh 兼容区间。） | [GitHub](https://github.com/bowenliang123/dsh-context) · [市场](https://dsh-market-pro.com/?q=bowenliang123%2Fdsh-context) |
| **获奖** | <img src="assets/logos/omdsh-dev__dsh-mnemon.svg" width="24" height="24" alt="omdsh-dev/dsh-mnemon"> | [`omdsh-dev/dsh-mnemon`](https://github.com/omdsh-dev/dsh-mnemon) | **91.94** | 1,395★ / 92,109 | 构建常驻偏好、项目文档与长期事实三层可审计记忆控制面，每轮透明呈现读写溯源。（v1.0.12（941+ PR）；含 tests/CI/i18n/docs；显式兼容 0.2.0 至 0.4.1-alpha.1 全代际宿主版本。） | [GitHub](https://github.com/omdsh-dev/dsh-mnemon) · [市场](https://dsh-market-pro.com/?q=omdsh-dev%2Fdsh-mnemon) |
| 提名 | <img src="assets/logos/nanmicoder__dsh-agent-teams.webp" width="24" height="24" alt="NanmiCoder/dsh-agent-teams"> | [`NanmiCoder/dsh-agent-teams`](https://github.com/NanmiCoder/dsh-agent-teams) | **88.43** | 3,540★ / 18,643 | 在单次会话中引入多角色子代理分工、任务依赖拆分与结果汇聚机制，代表多 Agent 编排前沿实践。（v0.1.34；含 CI/i18n；3,527★/300 Forks，2.35 万/周双通道下载。） | [GitHub](https://github.com/NanmiCoder/dsh-agent-teams) · [市场](https://dsh-market-pro.com/?q=NanmiCoder%2Fdsh-agent-teams) |
| 提名 | <img src="assets/logos/michengai__dsh-archive-manager.svg" width="24" height="24" alt="MichengAI/dsh-archive-manager"> | [`MichengAI/dsh-archive-manager`](https://github.com/MichengAI/dsh-archive-manager) | **86.47** | 480★ / 56,511 | 不仅支持归档会话浏览恢复，还内置受损会话日志诊断与修复能力。（v1.12.4；含 tests/CI/6 语种 i18n；5.41 万/周下载，136 天维护。） | [GitHub](https://github.com/MichengAI/dsh-archive-manager) · [市场](https://dsh-market-pro.com/?q=MichengAI%2Fdsh-archive-manager) |
| 提名 | <img src="assets/logos/tranquillitatis-lab__dsh-live-compact.svg" width="24" height="24" alt="Tranquillitatis-Lab/dsh-live-compact"> | [`Tranquillitatis-Lab/dsh-live-compact`](https://github.com/Tranquillitatis-Lab/dsh-live-compact) | **83.14** | 625★ / 16,247 | 提出“边做边压”实时上下文压缩方案，并附带对齐论文口径的评测基准，11 月新品中技术完成度突出。（v1.4.1；含 CI/双语文档；显式兼容 0.2.0 至 0.4.1-alpha.1；57 天获 618★、1.66 万/周下载。） | [GitHub](https://github.com/Tranquillitatis-Lab/dsh-live-compact) · [市场](https://dsh-market-pro.com/?q=Tranquillitatis-Lab%2Fdsh-live-compact) |
| 提名 | <img src="assets/logos/michengai__dsh-agency-agents.svg" width="24" height="24" alt="MichengAI/dsh-agency-agents"> | [`MichengAI/dsh-agency-agents`](https://github.com/MichengAI/dsh-agency-agents) | **85.01** | 332★ / 24,694 | 内置 335 位领域专家角色与 5 套专家团协作模板，探索多角色并行评审范式。（v1.6.7；含 tests/CI/6 语种 i18n；2.27 万/周下载，137 天维护。） | [GitHub](https://github.com/MichengAI/dsh-agency-agents) · [市场](https://dsh-market-pro.com/?q=MichengAI%2Fdsh-agency-agents) |

### 05. 年度最佳多模态与连接奖（专业技术单项奖）

*表彰在视觉理解、生图创作、浏览器操控、IM 渠道与远程接入方向拓展 DSH 外部连接能力的作品。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/xmanrui__dsh-im.webp" width="24" height="24" alt="xmanrui/dsh-im"> | [`xmanrui/dsh-im`](https://github.com/xmanrui/dsh-im) | **94.32** | 4,269★ / 65,293 | 单插件打通飞书、微信、钉钉、企业微信、QQ、Slack、Telegram 等九类 IM 通道，把 DSH 接入日常协作流。（v5.16.3；含 tests/CI/locale/docs/integrations 目录；28.1% 镜像占比体现稳定中文社区真实装机量。） | [GitHub](https://github.com/xmanrui/dsh-im) · [市场](https://dsh-market-pro.com/?q=xmanrui%2Fdsh-im) |
| **获奖** | <img src="assets/logos/shanliuling__dsh-image-gen.webp" width="24" height="24" alt="shanliuling/dsh-image-gen"> | [`shanliuling/dsh-image-gen`](https://github.com/shanliuling/dsh-image-gen) | **92.16** | 2,256★ / 75,407 | 在对话流内整合多模型生图、编辑、对比画廊与 ComfyUI 工作流，补齐原生视觉创作闭环。（v0.16.0（267+ PR）；含 tests/CI/docs；7.8 万/周双通道干净下载量。） | [GitHub](https://github.com/shanliuling/dsh-image-gen) · [市场](https://dsh-market-pro.com/?q=shanliuling%2Fdsh-image-gen) |
| 提名 | <img src="assets/logos/liguobao__ds-harness-remote.webp" width="24" height="24" alt="liguobao/ds-harness-remote"> | [`liguobao/ds-harness-remote`](https://github.com/liguobao/ds-harness-remote) | **94.55** | 5,427★ / 63,781 | 通过端到端加密 P2P 网络实现免公网 IP 的多端远程工作区接管，兼顾安全与易用性。（v0.6.13；含 CI/i18n/docs；5,403★/403 Forks，持续优化宿主冷启动延迟与移动交互。） | [GitHub](https://github.com/liguobao/ds-harness-remote) · [市场](https://dsh-market-pro.com/?q=liguobao%2Fds-harness-remote) |
| 提名 | <img src="assets/logos/ysr666__dsh-vision-router.svg" width="24" height="24" alt="ysr666/dsh-vision-router"> | [`ysr666/dsh-vision-router`](https://github.com/ysr666/dsh-vision-router) | **90.02** | 1,342★ / 27,900 | 以 10 个像素级视觉工具与五模型匿名兜底链补齐纯文本模型视觉能力，并显式前置外发隐私风险提示。（v3.8.2（1,043+ PR）；含 tests/CI/docs/quality 目录；工程分 20/20，显式声明多代 engines.dsh 兼容区间。） | [GitHub](https://github.com/ysr666/dsh-vision-router) · [市场](https://dsh-market-pro.com/?q=ysr666%2Fdsh-vision-router) |
| 提名 | <img src="assets/logos/omdsh-dev__dsh-ego-browser.webp" width="24" height="24" alt="omdsh-dev/dsh-ego-browser"> | [`omdsh-dev/dsh-ego-browser`](https://github.com/omdsh-dev/dsh-ego-browser) | **85.75** | 683★ / 15,673 | 面向自动化任务的“看得见的 Chromium 浏览器”，提供语义快照、定位点击与 CDP 控制。（v0.18.0；含 tests；139 天持续维护，1.52 万/周下载（30.3% 镜像占比）。） | [GitHub](https://github.com/omdsh-dev/dsh-ego-browser) · [市场](https://dsh-market-pro.com/?q=omdsh-dev%2Fdsh-ego-browser) |
| 提名 | <img src="assets/logos/yu-tao-li__dsh-computer-use-win.jpg" width="24" height="24" alt="Yu-tao-Li/dsh-computer-use-win"> | [`Yu-tao-Li/dsh-computer-use-win`](https://github.com/Yu-tao-Li/dsh-computer-use-win) | **84.44** | 1,344★ / 23,703 | 提供 25 个 Windows 真实桌面与后台内置浏览器操控工具，兼顾前台无打扰与 Esc 紧急熔断。（v0.7.4；含 tests/CI/docs/extension/mcp 多端架构；显式兼容 >=0.1.0-0。） | [GitHub](https://github.com/Yu-tao-Li/dsh-computer-use-win) · [市场](https://dsh-market-pro.com/?q=Yu-tao-Li%2Fdsh-computer-use-win) |

### 06. 年度最佳新锐 / 黑马奖（特色发现奖）

*仅限 2026-10-01 后新建的 Q4 原生项目，综合日均增速、社区共识与工程完成度评选。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/fei-craft__ds-bot.png" width="24" height="24" alt="Fei-Craft/DS-Bot"> | [`Fei-Craft/DS-Bot`](https://github.com/Fei-Craft/DS-Bot) | **88.53** | 11,240★ / 28,223 | 10 月立项 84 天即突破 1.12 万 Star 与 1,154 Forks，以常驻多 Bot 群聊与私信协同拓展 DSH 协作形态。（4,387+ PR；含 CI/docs；2.72 万/周下载（31.8% 镜像占比），跨 Web/Desktop/Mobile/Docker。） | [GitHub](https://github.com/Fei-Craft/DS-Bot) · [市场](https://dsh-market-pro.com/?q=Fei-Craft%2FDS-Bot) |
| **获奖** | <img src="assets/logos/t-auto__dsh-ops.jpg" width="24" height="24" alt="T-Auto/dsh-ops"> | [`T-Auto/dsh-ops`](https://github.com/T-Auto/dsh-ops) | **85.43** | 6,622★ / 53,558 | 直击 Windows 终端痛点，结合自带 Bash 与原生 Rust 低 Token 文件读取工具大幅降低上下文消耗。（v0.5.13（1,391+ PR）；含 tests/CI/i18n/docs；10 月 8 日立项获 6,623★、5.3 万/周下载。） | [GitHub](https://github.com/T-Auto/dsh-ops) · [市场](https://dsh-market-pro.com/?q=T-Auto%2Fdsh-ops) |
| 提名 | <img src="assets/logos/uumit-ai__dsh-uumit-remote.webp" width="24" height="24" alt="uumit-ai/dsh-uumit-remote"> | [`uumit-ai/dsh-uumit-remote`](https://github.com/uumit-ai/dsh-uumit-remote) | **83.69** | 4,446★ / 4,723 | 10 月中旬上线两个月即突破 4,200 Star，工程规范度达到满分区间。（v0.2.8；含 tests/CI/i18n；engines.dsh >=0.2.1-rc.2，镜像占比 37.4%。） | [GitHub](https://github.com/uumit-ai/dsh-uumit-remote) · [市场](https://dsh-market-pro.com/?q=uumit-ai%2Fdsh-uumit-remote) |
| 提名 | <img src="assets/logos/tranquillitatis-lab__dsh-live-compact.svg" width="24" height="24" alt="Tranquillitatis-Lab/dsh-live-compact"> | [`Tranquillitatis-Lab/dsh-live-compact`](https://github.com/Tranquillitatis-Lab/dsh-live-compact) | **83.14** | 625★ / 16,247 | 提出“边做边压”实时上下文压缩方案，并附带对齐论文口径的评测基准，11 月新品中技术完成度突出。（v1.4.1；含 CI/双语文档；显式兼容 0.2.0 至 0.4.1-alpha.1；57 天获 618★、1.66 万/周下载。） | [GitHub](https://github.com/Tranquillitatis-Lab/dsh-live-compact) · [市场](https://dsh-market-pro.com/?q=Tranquillitatis-Lab%2Fdsh-live-compact) |
| 提名 | <img src="assets/logos/modelgo__dsh-modelgo-provider.webp" width="24" height="24" alt="modelgo/dsh-modelgo-provider"> | [`modelgo/dsh-modelgo-provider`](https://github.com/modelgo/dsh-modelgo-provider) | **81.69** | 1,573★ / 13,188 | 11 月 20 日立项 40 天即达 1,572 Star，支持多模型并排对比回答与完整多语言工程支持。（v0.15.1（101+ PR）；含 tests/CI/4 语种文档；显式覆盖 0.2.1 至 0.5.0-0。） | [GitHub](https://github.com/modelgo/dsh-modelgo-provider) · [市场](https://dsh-market-pro.com/?q=modelgo%2Fdsh-modelgo-provider) |
| 提名 | <img src="assets/logos/c1overzz__dsh-bili-scroll.jpg" width="24" height="24" alt="c1overzz/dsh-bili-scroll"> | [`c1overzz/dsh-bili-scroll`](https://github.com/c1overzz/dsh-bili-scroll) | **81.44** | 1,539★ / 7,005 | 垂直中文内容场景代表新锐，将 B 站浏览与信息提取流程插件化，获社区 1,538 Star 认可。（v2.5.5（215+ PR）；含 test/tools/prompts 目录；engines.dsh >=0.1.7-rc.1。） | [GitHub](https://github.com/c1overzz/dsh-bili-scroll) · [市场](https://dsh-market-pro.com/?q=c1overzz%2Fdsh-bili-scroll) |

### 07. 年度幕后基础设施奖（低星高实用）（特色发现奖）

*面向 Star < 150、经 Canonical 与防刷榜校验周下载 ≥ 2,000 且双通道健康、工程扎实的实用组件。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/zhu1090093659__dsh-skins.webp" width="24" height="24" alt="zhu1090093659/dsh-skins"> | [`zhu1090093659/dsh-skins`](https://github.com/zhu1090093659/dsh-skins) | **82.25** | 50★ / 27,567 | 以 50 Star 实现 2.71 万/周双通道稳定下载（24.9% 镜像占比），成为众多社区主题的公共皮肤中心底座。（v0.4.45；含 tests/CI/i18n/docs/contracts/evidence；显式适配 >=0.4.0-rc.2。） | [GitHub](https://github.com/zhu1090093659/dsh-skins) · [市场](https://dsh-market-pro.com/?q=zhu1090093659%2Fdsh-skins) |
| **获奖** | <img src="assets/logos/xrn1997__dsh-session-delete.svg" width="24" height="24" alt="xrn1997/dsh-session-delete"> | [`xrn1997/dsh-session-delete`](https://github.com/xrn1997/dsh-session-delete) | **78.77** | 58★ / 12,620 | 仅 56 Star 却达 1.23 万/周下载（20.9% 镜像占比），为 DSH 补齐可恢复的本机对话回收站刚需。（v0.26.1；含 e2e/tests/CI/locale/docs 完整工程套件；显式声明 >=0.2.2-rc.2 <0.5.0-0。） | [GitHub](https://github.com/xrn1997/dsh-session-delete) · [市场](https://dsh-market-pro.com/?q=xrn1997%2Fdsh-session-delete) |
| 提名 | <img src="assets/logos/stardustlc666__dsh-ppt.webp" width="24" height="24" alt="STARDUSTLC666/dsh-ppt"> | [`STARDUSTLC666/dsh-ppt`](https://github.com/STARDUSTLC666/dsh-ppt) | **80.72** | 98★ / 20,510 | 不到百星却持续收获 1.94 万/周真实下载（24.9% 镜像占比），深耕对话内 PPT 生产高频办公场景。（v1.3.6；含 tests/CI/docs；135 天持续维护，显式声明 >=0.2.2-rc.3。） | [GitHub](https://github.com/STARDUSTLC666/dsh-ppt) · [市场](https://dsh-market-pro.com/?q=STARDUSTLC666%2Fdsh-ppt) |
| 提名 | <img src="assets/logos/michengai__dsh-btw.svg" width="24" height="24" alt="MichengAI/dsh-btw"> | [`MichengAI/dsh-btw`](https://github.com/MichengAI/dsh-btw) | **80.24** | 76★ / 10,540 | 精准切中“当前会话旁问不触发执行”的微交互痛点，76 Star 对应 9,471/周干净下载。（v1.6.3；含 tests/CI/6 语种 i18n；114 天持续迭代，显式声明 >=0.2.2-rc.1 <0.5.0-0。） | [GitHub](https://github.com/MichengAI/dsh-btw) · [市场](https://dsh-market-pro.com/?q=MichengAI%2Fdsh-btw) |
| 提名 | <img src="assets/logos/songoao25__dsh-bottom-info-bar.jpg" width="24" height="24" alt="songoao25/dsh-bottom-info-bar"> | [`songoao25/dsh-bottom-info-bar`](https://github.com/songoao25/dsh-bottom-info-bar) | **74.83** | 68★ / 26,716 | 68 Star 实现 3.04 万/周下载，137 天持续维护每日价格表校验，承担轻量级底栏状态展示职责。（v1.47.5；含 tests/CI/i18n/docs；自 8 月 15 日持续更新至 12 月 30 日。） | [GitHub](https://github.com/songoao25/dsh-bottom-info-bar) · [市场](https://dsh-market-pro.com/?q=songoao25%2Fdsh-bottom-info-bar) |

### 08. 年度常青维护奖（特色发现奖）

*表彰 2026 年 8 月立项、生命周期 ≥ 110 天且横跨 0.2→0.4 多代宿主持续高频迭代至 12 月末的项目。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/bowenliang123__dsh-context.webp" width="24" height="24" alt="bowenliang123/dsh-context"> | [`bowenliang123/dsh-context`](https://github.com/bowenliang123/dsh-context) | **97.88** | 5,857★ / 305,059 | 将黑盒上下文窗口转化为可观测的时间线、Token 构成与成本仪表盘，成为长会话调优事实标准。（v0.102.0；具备完整 tests/CI/locale/docs 目录；package.json 显式声明跨 0.2.0 至 0.4.0 多代 engines.dsh 兼容区间。） | [GitHub](https://github.com/bowenliang123/dsh-context) · [市场](https://dsh-market-pro.com/?q=bowenliang123%2Fdsh-context) |
| **获奖** | <img src="assets/logos/dingminhua__dsh-connect-workbuddy.webp" width="24" height="24" alt="dingminhua/dsh-connect-workbuddy"> | [`dingminhua/dsh-connect-workbuddy`](https://github.com/dingminhua/dsh-connect-workbuddy) | **94.8** | 3,139★ / 114,706 | 高规范度模型账号桥接代表，提供账号切换、只读额度概览与严格跨版本兼容护栏。（v5.43.12；含 tests/CI/locale/docs/native/evidence 目录；engines.dsh 覆盖 >=0.1.7-rc.1 <0.5.0-0，工程分满分 20。） | [GitHub](https://github.com/dingminhua/dsh-connect-workbuddy) · [市场](https://dsh-market-pro.com/?q=dingminhua%2Fdsh-connect-workbuddy) |
| 提名 | <img src="assets/logos/liguobao__ds-harness-remote.webp" width="24" height="24" alt="liguobao/ds-harness-remote"> | [`liguobao/ds-harness-remote`](https://github.com/liguobao/ds-harness-remote) | **94.55** | 5,427★ / 63,781 | 通过端到端加密 P2P 网络实现免公网 IP 的多端远程工作区接管，兼顾安全与易用性。（v0.6.13；含 CI/i18n/docs；5,403★/403 Forks，持续优化宿主冷启动延迟与移动交互。） | [GitHub](https://github.com/liguobao/ds-harness-remote) · [市场](https://dsh-market-pro.com/?q=liguobao%2Fds-harness-remote) |
| 提名 | <img src="assets/logos/xmanrui__dsh-im.webp" width="24" height="24" alt="xmanrui/dsh-im"> | [`xmanrui/dsh-im`](https://github.com/xmanrui/dsh-im) | **94.32** | 4,269★ / 65,293 | 单插件打通飞书、微信、钉钉、企业微信、QQ、Slack、Telegram 等九类 IM 通道，把 DSH 接入日常协作流。（v5.16.3；含 tests/CI/locale/docs/integrations 目录；28.1% 镜像占比体现稳定中文社区真实装机量。） | [GitHub](https://github.com/xmanrui/dsh-im) · [市场](https://dsh-market-pro.com/?q=xmanrui%2Fdsh-im) |
| 提名 | <img src="assets/logos/xiajiajun516__dsh-config-manager.svg" width="24" height="24" alt="xiajiajun516/dsh-config-manager"> | [`xiajiajun516/dsh-config-manager`](https://github.com/xiajiajun516/dsh-config-manager) | **83.87** | 474★ / 12,206 | 覆盖宿主配置、插件、MCP 与技能的一键备份、迁移与多机同步，补齐工程运维关键拼图。（v0.20.0；含 tests/CI/i18n/docs；显式兼容 >=0.1.0-rc.6 <0.5.0-0。） | [GitHub](https://github.com/xiajiajun516/dsh-config-manager) · [市场](https://dsh-market-pro.com/?q=xiajiajun516%2Fdsh-config-manager) |
| 提名 | <img src="assets/logos/michengai__dsh-skills-manager.svg" width="24" height="24" alt="MichengAI/dsh-skills-manager"> | [`MichengAI/dsh-skills-manager`](https://github.com/MichengAI/dsh-skills-manager) | **88.12** | 713★ / 55,523 | 统一管理本机与项目技能，提供更新预览、备份回退与回收站机制，工程规范度极高。（v1.5.30；含 tests/CI/6 语种 i18n；显式声明 >=0.2.2-rc.1 <0.5.0-0。） | [GitHub](https://github.com/MichengAI/dsh-skills-manager) · [市场](https://dsh-market-pro.com/?q=MichengAI%2Fdsh-skills-manager) |

### 09. 年度创意与文化奖（特色发现奖）

*表彰在桌面宠物、大肥鱼图腾、小游戏工坊与互动视觉等领域展现强烈社区辨识度与创造力的作品。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/pc2005-cloud__dsh-pet.jpg" width="24" height="24" alt="PC2005-cloud/dsh-pet"> | [`PC2005-cloud/dsh-pet`](https://github.com/PC2005-cloud/dsh-pet) | **89.32** | 7,540★ / 85,830 | 提供百余个透明动画、多开漫游、会话事件联动与视频自制宠物能力，引领 3,000+ 桌宠插件亚文化。（v0.4.15；7,519★/724 Forks，7.8 万/周双通道下载（32.3% 镜像占比）。） | [GitHub](https://github.com/PC2005-cloud/dsh-pet) · [市场](https://dsh-market-pro.com/?q=PC2005-cloud%2Fdsh-pet) |
| **获奖** | <img src="assets/logos/zseven-w__dsh-game-studio.svg" width="24" height="24" alt="ZSeven-W/dsh-game-studio"> | [`ZSeven-W/dsh-game-studio`](https://github.com/ZSeven-W/dsh-game-studio) | **78.62** | 1,377★ / 1,933 | 通过 15 个专用 Agent 工具实现侧边栏即点即玩的 2D/3D 小游戏工坊，拓展了 DSH 交互创作想象力。（v0.1.0-rc.14；含 tests/CI/i18n/docs/skills/plugins；1,369★，附在线 10 款可玩演示墙。） | [GitHub](https://github.com/ZSeven-W/dsh-game-studio) · [市场](https://dsh-market-pro.com/?q=ZSeven-W%2Fdsh-game-studio) |
| 提名 | <img src="assets/logos/meteornox__deepseek-balance-whale-widget.webp" width="24" height="24" alt="MeteorNOX/DeepSeek-Balance-Whale-Widget"> | [`MeteorNOX/DeepSeek-Balance-Whale-Widget`](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) | **89.87** | 7,813★ / 74,256 | 以可拖拽小鲸鱼气泡结合实时余额、今日消耗与全渠道 Token 统计，成为社区极具辨识度的标志挂件。（v0.4.3（319+ PR）；7,803★，7.4 万/周下载（25.0% 镜像占比），带发现页内嵌图标。） | [GitHub](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) · [市场](https://dsh-market-pro.com/?q=MeteorNOX%2FDeepSeek-Balance-Whale-Widget) |
| 提名 | <img src="assets/logos/dream-num__dsh-univer-office.png" width="24" height="24" alt="dream-num/dsh-univer-office"> | [`dream-num/dsh-univer-office`](https://github.com/dream-num/dsh-univer-office) | **82.44** | 830★ / 30,199 | 由开源办公引擎 Univer 官方团队打造，在对话内提供表格、文档、幻灯片与画布联动办公环境。（v0.8.3；含 tests/CI/docs；136 天持续维护，3.09 万/周双通道下载（27.4% 镜像占比）。） | [GitHub](https://github.com/dream-num/dsh-univer-office) · [市场](https://dsh-market-pro.com/?q=dream-num%2Fdsh-univer-office) |
| 提名 | <img src="assets/logos/fourzkw__dsh-drawai.png" width="24" height="24" alt="fourzkw/dsh-drawai"> | [`fourzkw/dsh-drawai`](https://github.com/fourzkw/dsh-drawai) | **81.19** | 1,302★ / 8,967 | 面向海报与视觉设计的 AI 原生创作画布工作台，提供在线试改体验。（v0.5.5（77+ PR）；含 CI/docs；1,291★，跨 0.1 至 0.4 多版本兼容声明。） | [GitHub](https://github.com/fourzkw/dsh-drawai) · [市场](https://dsh-market-pro.com/?q=fourzkw%2Fdsh-drawai) |
| 提名 | <img src="assets/logos/yuuyuko-uu__dsh-fish-memory.png" width="24" height="24" alt="Yuuyuko-uu/dsh-fish-memory"> | [`Yuuyuko-uu/dsh-fish-memory`](https://github.com/Yuuyuko-uu/dsh-fish-memory) | **76.7** | 580★ / 7,448 | 以“会随时间淡忘的鱼的记忆”切入长会话记忆衰退机制，兼具创意叙事与实用价值。（v1.7.0；含 tests/CI；581★，第一时间适配 DSH 0.4 timer API 变更。） | [GitHub](https://github.com/Yuuyuko-uu/dsh-fish-memory) · [市场](https://dsh-market-pro.com/?q=Yuuyuko-uu%2Fdsh-fish-memory) |

### 10. 年度中文生态人气奖（特色发现奖）

*综合 npmmirror 镜像占比、中文工作流场景契合度与双通道真实装机量评选。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/dingminhua__dsh-connect-workbuddy.webp" width="24" height="24" alt="dingminhua/dsh-connect-workbuddy"> | [`dingminhua/dsh-connect-workbuddy`](https://github.com/dingminhua/dsh-connect-workbuddy) | **94.8** | 3,139★ / 114,706 | 高规范度模型账号桥接代表，提供账号切换、只读额度概览与严格跨版本兼容护栏。（v5.43.12；含 tests/CI/locale/docs/native/evidence 目录；engines.dsh 覆盖 >=0.1.7-rc.1 <0.5.0-0，工程分满分 20。） | [GitHub](https://github.com/dingminhua/dsh-connect-workbuddy) · [市场](https://dsh-market-pro.com/?q=dingminhua%2Fdsh-connect-workbuddy) |
| **获奖** | <img src="assets/logos/xmanrui__dsh-im.webp" width="24" height="24" alt="xmanrui/dsh-im"> | [`xmanrui/dsh-im`](https://github.com/xmanrui/dsh-im) | **94.32** | 4,269★ / 65,293 | 单插件打通飞书、微信、钉钉、企业微信、QQ、Slack、Telegram 等九类 IM 通道，把 DSH 接入日常协作流。（v5.16.3；含 tests/CI/locale/docs/integrations 目录；28.1% 镜像占比体现稳定中文社区真实装机量。） | [GitHub](https://github.com/xmanrui/dsh-im) · [市场](https://dsh-market-pro.com/?q=xmanrui%2Fdsh-im) |
| 提名 | <img src="assets/logos/shaobeichen__dsh-pocket.jpg" width="24" height="24" alt="shaobeichen/dsh-pocket"> | [`shaobeichen/dsh-pocket`](https://github.com/shaobeichen/dsh-pocket) | **87.31** | 3,475★ / 10,874 | 单包零繁琐配置实现手机扫码远程同步电脑 DSH 会话，35.0% 镜像下载占比印证中文用户高黏性。（v2.16.4；含 tests/CI/docs；3,464★/144 Forks，137 天持续维护。） | [GitHub](https://github.com/shaobeichen/dsh-pocket) · [市场](https://dsh-market-pro.com/?q=shaobeichen%2Fdsh-pocket) |
| 提名 | <img src="assets/logos/tencent-connect__dsh-qqbot.svg" width="24" height="24" alt="tencent-connect/dsh-qqbot"> | [`tencent-connect/dsh-qqbot`](https://github.com/tencent-connect/dsh-qqbot) | **84.66** | 702★ / 12,997 | 面向中文高频即时通讯场景的 QQ 私聊/群聊接入插件，镜像下载占比高达 45.1%。（v0.5.6；含 tests/i18n；126 天维护跨度，1.31 万/周双通道下载。） | [GitHub](https://github.com/tencent-connect/dsh-qqbot) · [市场](https://dsh-market-pro.com/?q=tencent-connect%2Fdsh-qqbot) |
| 提名 | <img src="assets/logos/pc2005-cloud__dsh-pet.jpg" width="24" height="24" alt="PC2005-cloud/dsh-pet"> | [`PC2005-cloud/dsh-pet`](https://github.com/PC2005-cloud/dsh-pet) | **89.32** | 7,540★ / 85,830 | 提供百余个透明动画、多开漫游、会话事件联动与视频自制宠物能力，引领 3,000+ 桌宠插件亚文化。（v0.4.15；7,519★/724 Forks，7.8 万/周双通道下载（32.3% 镜像占比）。） | [GitHub](https://github.com/PC2005-cloud/dsh-pet) · [市场](https://dsh-market-pro.com/?q=PC2005-cloud%2Fdsh-pet) |
| 提名 | <img src="assets/logos/saya-ch__dsh-mobile.webp" width="24" height="24" alt="saya-ch/dsh-mobile"> | [`saya-ch/dsh-mobile`](https://github.com/saya-ch/dsh-mobile) | **86.03** | 1,194★ / 14,617 | 同步提供 Android 原生 App 与 Windows 客户端配套的移动远程控制方案。（v0.9.24；含 CI/docs；1,192★，1.40 万/周下载，137 天维护。） | [GitHub](https://github.com/saya-ch/dsh-mobile) · [市场](https://dsh-market-pro.com/?q=saya-ch%2Fdsh-mobile) |

### 11. 年度跨端生态基建奖（平行赛道特别奖）

*独立于纯插件赛道，表彰拓展 DSH 至移动端、桌面端、终端 TUI 与多 Bot 平台的重量级跨端载体。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/ccch1mneyyy__dsh-go.jpg" width="24" height="24" alt="ccch1mneyyy/dsh-Go"> | [`ccch1mneyyy/dsh-Go`](https://github.com/ccch1mneyyy/dsh-Go) | **77.21** | 87,263★ / 非 npm | 以 8.60 万 Star 与 4,644+ PR 领跑全生态移动端，覆盖 Android/iOS/HarmonyOS 及三大桌面端。（app/runtime/sdk/market 全栈架构；66 天高速迭代至 12 月 30 日，构成 DSH 移动化核心载体。） | [GitHub](https://github.com/ccch1mneyyy/dsh-Go) · [市场](https://dsh-market-pro.com/?q=ccch1mneyyy%2Fdsh-Go) |
| **获奖** | <img src="assets/logos/anywhere-labs__dsh-desktop.png" width="24" height="24" alt="anywhere-labs/dsh-desktop"> | [`anywhere-labs/dsh-desktop`](https://github.com/anywhere-labs/dsh-desktop) | **78.06** | 38,422★ / 非 npm | 以“桌面本身也是插件”的 Cordis 融合架构获 3.84 万 Star，成为个人桌面客户端核心代表。（2,005+ PR；多包架构含 dsh-community-fabric/market/desktop-next，自 8 月 13 日首发日维护至今。） | [GitHub](https://github.com/anywhere-labs/dsh-desktop) · [市场](https://dsh-market-pro.com/?q=anywhere-labs%2Fdsh-desktop) |
| **获奖** | <img src="assets/logos/ccch1mneyyy__dsh-tui.jpg" width="24" height="24" alt="ccch1mneyyy/dsh-TUI"> | [`ccch1mneyyy/dsh-TUI`](https://github.com/ccch1mneyyy/dsh-TUI) | **87.31** | 9,999★ / 23,093 | 将 DSH 完整工作流压缩进高性能低占用终端界面，融合鼠标交互与像素鲸鱼设计，获近万 Star。（v0.22.2（2,341+ PR）；含 CI/i18n/docs 与 Windows 一键安装包；2.25 万/周下载。） | [GitHub](https://github.com/ccch1mneyyy/dsh-TUI) · [市场](https://dsh-market-pro.com/?q=ccch1mneyyy%2Fdsh-TUI) |
| 提名 | <img src="assets/logos/dataelement__dsh-desktop.png" width="24" height="24" alt="dataelement/dsh-desktop"> | [`dataelement/dsh-desktop`](https://github.com/dataelement/dsh-desktop) | **75.02** | 19,292★ / 非 npm | 集成本地运行环境、图形化插件入口与 Office 三件套工作台，获 1.93 万 Star 关注。（v0.17.0（1,045+ PR）；含 test/CI/docs；自 8 月 13 日持续迭代至年末。） | [GitHub](https://github.com/dataelement/dsh-desktop) · [市场](https://dsh-market-pro.com/?q=dataelement%2Fdsh-desktop) |
| 提名 | <img src="assets/logos/fei-craft__ds-bot.png" width="24" height="24" alt="Fei-Craft/DS-Bot"> | [`Fei-Craft/DS-Bot`](https://github.com/Fei-Craft/DS-Bot) | **88.53** | 11,240★ / 28,223 | 10 月立项 84 天即突破 1.12 万 Star 与 1,154 Forks，以常驻多 Bot 群聊与私信协同拓展 DSH 协作形态。（4,387+ PR；含 CI/docs；2.72 万/周下载（31.8% 镜像占比），跨 Web/Desktop/Mobile/Docker。） | [GitHub](https://github.com/Fei-Craft/DS-Bot) · [市场](https://dsh-market-pro.com/?q=Fei-Craft%2FDS-Bot) |
| 提名 | <img src="assets/logos/devin-axis__ipollowork.jpg" width="24" height="24" alt="Devin-AXIS/iPolloWork"> | [`Devin-AXIS/iPolloWork`](https://github.com/Devin-AXIS/iPolloWork) | **71.58** | 7,655★ / 非 npm | 基于 DSH 构建面向人与多 Agent 协同的企业级协作平台，探索组织级落地路径。（v1.0.25（617+ PR）；含 CI/i18n/docs/integrations/services。） | [GitHub](https://github.com/Devin-AXIS/iPolloWork) · [市场](https://dsh-market-pro.com/?q=Devin-AXIS%2FiPolloWork) |
| 提名 | <img src="assets/logos/dsh-tauri__deepseek-harness-desktop.png" width="24" height="24" alt="dsh-tauri/deepseek-harness-desktop"> | [`dsh-tauri/deepseek-harness-desktop`](https://github.com/dsh-tauri/deepseek-harness-desktop) | **69.23** | 3,778★ / 非 npm | 主打免环境配置与轻量化打包的跨平台 Tauri 桌面壳代表，获 3,766 Star。（自 8 月 14 日持续维护至 12 月 29 日（138 天），提供预置组件改善新手门槛。） | [GitHub](https://github.com/dsh-tauri/deepseek-harness-desktop) · [市场](https://dsh-market-pro.com/?q=dsh-tauri%2Fdeepseek-harness-desktop) |

### 12. 年度跨生态桥接奖（平行赛道特别奖）

*表彰 2026-08-01 前既已存在的成熟开源项目，通过高质量官方/原生插件成功接入 DSH 生态的代表作。*

| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |
| :--- | :---: | :--- | ---: | :--- | :--- | :--- |
| **获奖** | <img src="assets/logos/liustack__modlens.jpg" width="24" height="24" alt="liustack/modlens"> | [`liustack/modlens`](https://github.com/liustack/modlens) | **92.44** | 5,249★ / 49,643 | 将既有视觉理解引擎平滑桥接至 DSH，输出 OCR/版面/语义结构化证据，获 5,244 Star 与近 5 万周下载。（v3.28.1；含 tests/CI/docs；2026-02 立项并在 DSH 生态实现高黏性落地。） | [GitHub](https://github.com/liustack/modlens) · [市场](https://dsh-market-pro.com/?q=liustack%2Fmodlens) |
| **获奖** | <img src="assets/logos/tw93__mole.webp" width="24" height="24" alt="tw93/Mole"> | [`tw93/Mole`](https://github.com/tw93/Mole) | **90.82** | 79,561★ / 10,610 | 7.95 万 Star 跨平台系统清理工具通过官方 dsh-mole 插件接入 DSH，践行“先预览、经确认再执行”的 Agent 安全范式。（含 CI/docs 与发现页内嵌图标；1.10 万/周 DSH 专属插件下载（23.3% 镜像占比）。） | [GitHub](https://github.com/tw93/Mole) · [市场](https://dsh-market-pro.com/?q=tw93%2FMole) |
| **获奖** | <img src="assets/logos/tencent__browserskill.png" width="24" height="24" alt="Tencent/BrowserSkill"> | [`Tencent/BrowserSkill`](https://github.com/Tencent/BrowserSkill) | **89.31** | 11,299★ / 18,994 | 腾讯出品的真实已登录浏览器桥通过官方 npm 插件原生接入 DSH，独立 Agent 窗口不打断用户日常浏览。（961+ PR；1.13 万★/852 Forks；1.92 万/周下载（24.6% 镜像占比）。） | [GitHub](https://github.com/Tencent/BrowserSkill) · [市场](https://dsh-market-pro.com/?q=Tencent%2FBrowserSkill) |
| 提名 | <img src="assets/logos/kenryu42__cc-safety-net.png" width="24" height="24" alt="kenryu42/cc-safety-net"> | [`kenryu42/cc-safety-net`](https://github.com/kenryu42/cc-safety-net) | **87.92** | 2,337★ / 107,972 | 在工具调用前解析命令行为并拦截破坏性 Git、文件系统与敏感密钥操作，周下载达 10.9 万次。（v2.12.7；含 CI/docs；2,331★，跨编程 Agent 生态通用的安全护栏代表。） | [GitHub](https://github.com/kenryu42/cc-safety-net) · [市场](https://dsh-market-pro.com/?q=kenryu42%2Fcc-safety-net) |
| 提名 | <img src="assets/logos/zilliztech__memsearch.png" width="24" height="24" alt="zilliztech/memsearch"> | [`zilliztech/memsearch`](https://github.com/zilliztech/memsearch) | **89.73** | 3,137★ / 21,220 | Zilliz 出品的 Markdown + Milvus 混合语义持久记忆层，为 DSH 与多款编程助手提供统一记忆后端。（含 tests/CI/docs/evaluation；3,135★/347 Forks，2.11 万/周下载。） | [GitHub](https://github.com/zilliztech/memsearch) · [市场](https://dsh-market-pro.com/?q=zilliztech%2Fmemsearch) |
| 提名 | <img src="assets/logos/liustack__modsearch.jpg" width="24" height="24" alt="liustack/modsearch"> | [`liustack/modsearch`](https://github.com/liustack/modsearch) | **86.26** | 1,133★ / 24,975 | 为纯文本模型提供免配置网页与 X 平台检索及带引用结构化证据抓取。（v5.10.19；含 CI/docs；1,132★，2.18 万/周下载（30.4% 镜像占比）。） | [GitHub](https://github.com/liustack/modsearch) · [市场](https://dsh-market-pro.com/?q=liustack%2Fmodsearch) |
| 提名 | <img src="assets/logos/ikalus1988__misakanet.svg" width="24" height="24" alt="Ikalus1988/MisakaNet"> | [`Ikalus1988/MisakaNet`](https://github.com/Ikalus1988/MisakaNet) | **79.82** | 549★ / 714 | 跨会话知识网络与图谱沉淀项目成功接入 DSH 生态，带发现页图标与 1.16 万/周稳定下载。（v3.66.0；含 CI；549★/236 Forks，持续维护至 12 月 31 日。） | [GitHub](https://github.com/Ikalus1988/MisakaNet) · [市场](https://dsh-market-pro.com/?q=Ikalus1988%2FMisakaNet) |

### 13. 年度建设者 / 开源组织奖（人物与组织奖）

*综合旗下合规有效插件总分、12 月持续活跃率、跨品类深度与社区口碑评选（过滤疑似刷榜作者）。*

| 奖项状态 | Logo | 建设者 / 组织 | 综合指数 | 合规仓数 | 累计 Stars | 净周下载 | 12 月活跃 | 评语 |
| :--- | :---: | :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| **获奖** | <img src="assets/logos/builder__omdsh-dev.png" width="24" height="24" alt="omdsh-dev"> | [`omdsh-dev`](https://github.com/omdsh-dev) | 331.47 | 53 | 9,952 | 311,367 | 34% | 2026 年最具系统化影响力的社区开源组织，打造出 DSH-better-sidebar、dsh-mnemon、dsh-genui、dsh-ego-browser 等多款品类标杆。 |
| **获奖** | <img src="assets/logos/builder__michengai.png" width="24" height="24" alt="michengai"> | [`michengai`](https://github.com/michengai) | 333.29 | 11 | 2,289 | 205,206 | 100% | 工程规范度标杆作者，旗下 11 款插件保持 100% 12 月活跃度、全套测试与 6 语种国际化标准。 |
| **获奖** | <img src="assets/logos/builder__ccch1mneyyy.jpg" width="24" height="24" alt="ccch1mneyyy"> | [`ccch1mneyyy`](https://github.com/ccch1mneyyy) | 239.68 | 2 | 97,262 | 23,093 | 100% | 跨端交互形态开拓者，以 dsh-Go（移动端/全平台）与 dsh-TUI（终端界面）双代表作聚合 9.59 万 Star 跨端用户群。 |
| 提名 | <img src="assets/logos/builder__dingminhua.png" width="24" height="24" alt="dingminhua"> | [`dingminhua`](https://github.com/dingminhua) | 298.25 | 6 | 3,685 | 141,851 | 66.7% | 高规范度模型连接器作者，以严格版本兼容与完备测试体系服务 13 万+ 周下载用户群。 |
| 提名 | <img src="assets/logos/builder__zseven-w.png" width="24" height="24" alt="zseven-w"> | [`zseven-w`](https://github.com/zseven-w) | 287.11 | 9 | 2,706 | 6,521 | 88.9% | 跨界场景探索代表作者，陆续打造小游戏工坊、真机 Android/iOS 模拟器控制与多 Agent 协作工具。 |
| 提名 | <img src="assets/logos/builder__yuuyuko-uu.png" width="24" height="24" alt="yuuyuko-uu"> | [`yuuyuko-uu`](https://github.com/yuuyuko-uu) | 282.01 | 7 | 1,757 | 21,505 | 100% | 兼具社区文化表达与快速宿主兼容响应的独立作者，围绕大肥鱼记忆、情绪与语音构建特色作品群。 |
| 提名 | <img src="assets/logos/builder__stardustlc666.jpg" width="24" height="24" alt="stardustlc666"> | [`stardustlc666`](https://github.com/stardustlc666) | 292.46 | 22 | 398 | 76,494 | 100% | 聚焦演示文稿与视频创作的垂直生产力作者，22 个仓库全部保持 12 月活跃与高周下载转化。 |
| 提名 | <img src="assets/logos/builder__perrylink.png" width="24" height="24" alt="perrylink"> | [`perrylink`](https://github.com/perrylink) | 310.85 | 188 | 2,450 | 217,695 | 100% | 高产实验与安全治理探索者，批量孵化 187 个工具插件并在第二模型审批（dsh-auto-review）等方向形成代表作。 |

> **年末场景新星观察（未满主评周期）**：[`SenmuuuuW/dsh-Grind`](https://github.com/SenmuuuuW/dsh-Grind)（「DSH 白板导师：圈选提问 + 费曼复述」）于 2026-12-25 立项，因未满年度评选维护周期未纳入主奖评分池；但截至 12-31 仅 6 天即斩获 **812★** 与 **6,319** 双通道周下载（npmmirror 镜像占 **32.4%**），代表 DSH 插件正从“通用效率工具”向“具象教育与交互场景”破圈。

> **一键检索与安装上述获奖与提名插件**：在 DSH 左侧「插件」页输入 `dsh-market-pro` 安装并启用，即可全量检索、一键安装与执行只读 AI 安全审查。

---

## 第 8 章：2027 生态趋势研判与分角色行动建议

| 趋势编号 | 2027 趋势研判 | 2026 数据依据 | 2027 年底可验证指标 |
| :---: | :--- | :--- | :--- |
| T1 | **宿主能力收编引发基础补丁洗牌** | 上下文治理（8,236）、用量计费（4,007）与多模型路由（5,746）高度拥挤，主要填补宿主早期空白 | 宿主进入 `0.5.x–1.0` 后，基础用量/压缩类新增占比显著下降，存活项目向深度工作流收敛 |
| T2 | **生态从数量扩张转向长期维护分化** | 12 月新建量较 11 月回落（10,201 → 7,367），而 9 月分群 30 天留存（45.6%）远高于 8 月首波（33.4%） | `<1h` 实验仓占比下降，CI 发布与多宿主兼容维护能力向头部 5% 作者集中 |
| T3 | **跨端化与企业级治理构成第二增长曲线** | 桌面壳/客户端已达 557 仓，移动端 `dsh-Go`（8.60 万★）、桌面端 `dsh-desktop`（3.84 万★）与开源企业级桌面与私有化管理平台 `dsmatrix` 共同验证独立载体与企业内网治理需求 | 企业私有网关、权限审计、凭据托管与多端协同平台成为高价值增量赛道 |
| T4 | **分发标准化与安全审查转为硬门槛** | 25.5% 核实仓暂缺直装映射、394 项 tarball 不支持、51 项非合法 bundle，且高权限操控类插件增多 | npm 规范发布率、`engines.dsh` 显式声明率与安装前静态安全检查覆盖率成为准入基线 |
| T5 | **从纯粹工具走向垂直场景与多 Agent 爆发** | 12 月末白板学习导师 `dsh-Grind`（6 天 812★ / 6,319 周下载 / 32.4% 镜像）与 `DS-Bot`、`dsh-game-studio`、`dsh-univer-office` 共同印证场景化高溢价 | 教育辅导、办公、设计、硬件调试及多智能体协同成为新锐最密集赛道，插件从“通用补丁”转向“具象工作与学习场景” |
| T6 | **反刷榜与 Canonical 归属成为目录基础设施** | 原始周下载表含约 29.1% 噪音与 23 例误归属，单纯依赖 GitHub Star 或原始下载量已无法代表真实采用度 | 多源交叉验真（双通道镜像比 + 曲线形态 + 版本分布 + 所有权映射）成为生态榜单标配 |

### 分角色行动建议

- **面向 DSH 宿主团队**：稳定 `engines.dsh` 语义化兼容窗口以降低生态兼容回退税（当前 854 次）；为发现页订阅协议引入服务端分页或增量分片拉取（替代整份静态 JSON 全量下载），降低超大规模目录的网络与解析开销；在官方脚手架中内置规范 `package.json`、`LICENSE` 与基础校验命令。
- **面向插件作者**：优先发布 Canonical npm 包并显式声明 `engines.dsh` 与 `repository` 字段；杜绝在 README 中残留 `your-profile`/`YOUR_PROFILE` 等占位符；对涉及联网外发或本机高权限操作的插件前置风险披露。
- **面向个人与企业用户**：优先选用通过 `readme-verified`、双通道健康下载且具备活跃维护周期的插件；对 0–1 Star 的早期实验仓或高权限操控/模型代理类插件执行源码与权限检查后再启用。

---

## 附录：方法论、数据边界与开放复现包

### 统计窗口与边界（集中披露）
1. 2026 生态完整观测窗口为 2026-08-13（DeepSeek Harness 发布日）至 2026-12-31（共 141 天）；官方仓库含发布前 64 天内部研发期（2026-06-10 起）。
2. 社区 npm 下载量主表来自 2026-12-24 至 2026-12-30 年末 7 天截面，并经五层防刷榜与 Canonical 归属清洗；头部 200 个高疑点/重点包额外具备 60 天日下载曲线与版本分布取证。
3. 10 大功能分类月度演进统一采用年末重校口径回溯计算，消除 2026-11-19 分类规则迁移断层。
4. 直装率同时拆解作者规范声明（readme-verified）与目录侧自动回填（repo-fallback），不混同治理回填与原生增长。
5. 公开平台数据不包含企业内网私有插件、客户端本地卸载率，以及作者使用 AI 辅助编写代码的具体比例。

### 可复现脚本与冻结数据
- 数据采集与清洗：`scripts/annual-report/fetch-official-dsh.mjs`、`audit-npm-antigaming.mjs`、`refine-npm-antigaming.mjs`
- 指标复算与评分：`scripts/annual-report/analyze-ecosystem.mjs`、`score-awards.mjs`、`fetch-candidate-readmes.mjs`、`build-awards-slate.mjs`
- 图表与排版编译：`scripts/annual-report/fetch-award-logos.mjs`、`generate-charts.mjs`、`build-report.mjs`、`render-html.mjs`、`render-pdf.py`
- 冻结基准数据：`reports/2026/data/`（仓库 Commit `17e99c3d`，`MIT Open Data`）

### 在生态中检索与安装本报告涉及的全部插件
- **推荐 · DSH 内置插件市场**：在 DSH 左侧「插件」页输入 `dsh-market-pro` 安装并启用（[`npm: dsh-market-pro`](https://www.npmjs.com/package/dsh-market-pro)），即可检索全量 40,110 核实插件、一键安装/批量更新并执行安装后只读 AI 安全审查。
- **官方「发现」页订阅源**：[`https://dsh-market-pro.com/index.json`](https://dsh-market-pro.com/index.json)（无需安装插件，直连精选插件）
- **在线全量目录与双通道指标**：[`https://dsh-market-pro.com/`](https://dsh-market-pro.com/)
- **开源数据仓库（MIT）**：[`https://github.com/bruc3van/awesome-dsh-plugin-pro`](https://github.com/bruc3van/awesome-dsh-plugin-pro)
- **关注作者**：[`𝕏 @bruc3van`](https://x.com/bruc3van)（获取后续生态月报、年度榜单与开源工具更新）

### 版权与授权说明
© 2026–2027 [`𝕏 @bruc3van`](https://x.com/bruc3van) · DSH Market Pro. 版权所有。报告正文、图表与版式欢迎署名转载与引用（请注明出处：DSH Market Pro / `dsh-market-pro.com`），未经许可不得用于商业转售或去署名再分发；底层聚合数据与复现脚本遵循 MIT 协议开放。
