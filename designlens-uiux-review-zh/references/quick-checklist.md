# 检查入口与加载指南

本文件只负责加载和覆盖索引；具体检查项、例外、证据与发现类型以对应规则为准，不维护第二份判定文案。读取适用规则的完整子项，不能仅凭索引判错。规则代号只用于工作记录，报告使用问题主题名称。

按下表读原文。也可用 `node scripts/capture_flow.mjs --rules` 查章节键，接键名读完整正文（如英文 Web 的 `--rules C5 D-C5`）。输出被截断时分段读完。审查页提示只帮助定位，按实际画面补读未提示的适用章节。

## 1. 按任务加载

| 时机 | 文件与范围 |
|---|---|
| 第1–2步确定输入与平台，第4步落实标准 | `input-modes.md`；`platform-routing.md`；`evidence-and-severity.md` |
| 第3步选状态及第6步复核 | 先读 `task-walkthrough.md`、`ui-page-rules.md` §0.4 和相关组件状态。按 `ux-principles.md` 和适用的 `interaction-containers.md` 分析走查结果 |
| 第5步 UI | `ui-foundation-rules.md` F1–F12；`ui-component-rules.md` 0节、实际组件对应C/CX子项和所选平台附录；`ui-page-rules.md` 适用P条目；有画面时读 `geometry-check.md` |
| Web或桌面 | `platform-web-wcag.md` A组及C组触发条件；有DOM/执行条件时查B组，完整模式按该文件扩展；桌面另读 `platform-desktop.md` |
| 原生iOS/Android | 只读对应 `platform-ios-hig.md` / `platform-android-material3.md`；需取得画面时读 `native-capture.md` |
| Apple设备浏览器/Apple服务按钮 | 按实际需要读 `web-apple-hig.md`，不替代Web基线 |
| 落地页 | C通用及适用Web项，包括C5-7/8、C12；P1–P4、P6–P9按实际内容，表单/列表/结果区加对应P5，已有页面状态加P10；不套后台结构 |
| 第7步风格 | `ai-taste-rules.md` 0节、AI1–7及按类型AI8–9或AI10–11；`aesthetic-creativity.md`。整体改版按 `repair-reference.md` 选例并通读 Extended，依用户范围跳过时注明 |
| 第8–11步 | `finding-taxonomy.md`、`evidence-and-severity.md`、`report-template.md`；生成标注页时读 `redline-page.md` |
| 第11步写修法 | `repair-reference.md`；资源类型不清查 `repair-routing.md`，查目录时读 `repair-resource-catalog.md` 相关用途及所选原记录；组件部位查 `ui-component-reference.md`，整体改版按模板在 `DESIGN.md` 标明实施前须通读的 Extended 原文，实施与复核查 `repair-execution.md`；复用已有选择，不新增审查步骤 |
| 核查来源 | `standards.md`，其历史摘要不覆盖现行官方原文 |

## 2. UI主题覆盖索引

| 主题 | 主要判断位置 | 执行重点 |
|---|---|---|
| 对齐、间距、内边距与尺寸比例 | F4/F5/F10、C12、G1–G8 | 角色和布局参照；对象A/B、差异、证据与结论；合理光学/内容/密度差异 |
| 视觉层级与主次操作 | F2、C1/C4/C6、P1/P2/P3、G9 | 正常尺寸看任务顺序与视觉顺序；包括局部弹窗、操作栏及反馈 |
| 布局分组、信息密度与容器 | F4/F10、P4/P6/P9、C3 | 阅读/比较距离、归属和可达性；任务容器选型引用IC，不重复判断 |
| 小字号与文字排版 | F1/F3/F8/F12 | 逐角色与实例，覆盖弹层、数值、图表标签；截图不反推字号 |
| 状态、图标与非文字区分 | F7/F9、C2/C5/C9、平台非文字要求 | 复用成对/连续状态；分别核对图标、边线、填充、图例；按适用范围及豁免判断 |
| 操作暗示与点击热区 | C1、C6/F9/P3入口、平台目标要求 | 暗示、实际行为、实际热区、相邻误触分开核对；外观大小不等于热区 |
| 组件样式与排列一致性 | F6、C6/C7/C12、P9 | 同角色跨页/跨区块比较，匹配状态、主题、密度和变体 |

## 3. 规则责任与复用

- F：F1字号、F2主次、F3文字对比、F4间距分组、F5对齐、F6一致性、F7语义及非文字区分、F8正文排版、F9图标、F10版心、F11数字格式、F12溢出。
- C：C1按钮/热区、C2状态、C3弹层、C4反馈、C5表单、C6卡片列表、C7导航、C8表格、C9图表、C10空加载错误、C11徽标、C12内部结构；CX按实际内容。
- P：P1目的焦点、P2扫读、P3操作位置、P4分区、P5典型结构、P6密度、P7首屏滚动、P8适配、P9区块关系、P10整页状态。
- G是比较方法，平台文件提供阈值；证据、计数和归因共用一次。第5步补齐第3步记录，不因多条规则指向同一处而重跑/重复报告。
- 覆盖附件保留实际范围、参照、证据和通过/问题/不适用/未检查，格式见 `report-template.md`；主报告只摘要和链接。

## 4. 风格与判断边界

配色与主题冲突、原生组件未适配、无意义装饰按 `finding-taxonomy.md` 的三项判据归 UI规范问题。纯风格偏好仍是建议。 每条有明确对象、理由和改法的审美或 AI 味建议同时进入主发现清单与修复清单，标 Suggestion，共用一个 ID。风格评估展开依据与取舍。若同一根因已归 UI 问题，风格区引用它，不重复生成建议。

常规审查中，仅代码或标记层的无障碍发现只进折叠细项。已观察到的可见或操作障碍进主清单。完整审计按独立发现计数。 尺寸、8点体系、等宽等高、单一主操作和组件库默认值均按适用边界核对。
