# UI 组件修复参考库

第11步写组件修法时按需查；类型不清先看 `component-glossary.md`。本库连接组件识别、官方示例和设计决策，不新增审查步骤。审查基线仍按第4步选定；这里的组件实践是修法参照，不能因与库不同就判错。

## 选择和使用

1. **确定对象。** 复用第5步的组件类型、任务角色、具体部位、状态和问题证据；复合组件只处理相关层级。
2. **复用选型。** 按 `repair-reference.md`“从发现到修复的选择链”确定来源，已有选择符合条件就直接沿用；下表是常用入口，其他已确认组件资源也可选。已有组件只有在本身正确、符合本轮整体审美方向且能解决当前问题时才优先。
3. **转成具体设计决策。** 给直接组件链接及示例/变体名称，写清借用的部位、结构、层级、状态或视觉细节及改后效果。跨库可借用明确的视觉细节或结构/行为，统一适配到产品的配色、字阶、圆角、间距和状态规则；通常围绕一套共同视觉方向，不拼接各库默认外观。不能只写“改成shadcn风格”或粘贴链接；符合条件的已有组件无需另找外部替代。
4. **核对保留和效果。** 复用修复前约束和完成标准；保持数据绑定、操作语义和核心流程，核对相关状态、窄屏、真实长内容与任务。不因换库就视为修好；没看见或没操作的效果标未验证。

这是写修法的选择顺序，沿用整体视觉先于局部UI的实施顺序，不要求额外跑一遍页面。只读相关组件文档；首次采用时看对应示例、结构及状态说明，给实现API或代码前核实项目版本。无法访问时如实标参考待核实，仍可依据已有证据给结构化设计提案。新参数标提案，示例数值不作通用硬标准。

## 三套资源各取什么

| 资源 | 用途 | 使用边界 |
|---|---|---|
| [shadcn/ui](https://ui.shadcn.com/docs) · [组件目录](https://ui.shadcn.com/docs/components) · [主题](https://ui.shadcn.com/docs/theming) | 可修改的组件源码、组合范例和带样式的默认方案；适合具体到控件结构与变体，再用语义颜色等项目令牌改出产品风格 | 核查时组件页有Base UI、React Aria、Radix UI入口；按项目实现选对应页，不假设全部基于Radix或混用API。默认黑白/圆角不是品牌方向 |
| [Chakra UI组件目录](https://chakra-ui.com/docs/components/concepts/overview) | 从预览、部位结构、尺寸/变体和主题配方中提取成套关系；适合表单、卡片与多状态控件 | 当前所读文档为v3；具体props与配方须匹配项目版本。主题调整应贯穿同角色组件，不把某个size当统一像素要求 |
| [Radix Themes](https://www.radix-ui.com/themes/docs/overview/getting-started) · [主题与变体](https://www.radix-ui.com/themes/docs/theme/overview) | 带样式组件及成套颜色、圆角、尺度配置，用于建立协调的视觉体系 | 按产品挑选主题和变体，不把默认主题视为“高审美”证明 |
| [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) | 需要自定义外观时参考组件部位、交互与状态机制 | 无预设视觉风格；文档演示样式是示例。不能单凭采用底层库就声称视觉或无障碍已经验收 |

这些主要是Web/React资源。其他技术栈可借设计关系，不要求迁移框架、安装依赖或重写正确实现；原生平台继续遵循原平台行为。具体换库需用户另行实施授权。品牌特色来自整体方向、内容和细节定制；组件库提供可靠起点，不能保证独特性或修复质量。

## 已确认资源库的组件入口

完整入口及正式/候选层级统一在 `repair-resource-catalog.md`“组件结构、变体与行为”中维护；复用 `repair-reference.md` 的选择链，不重复维护或选型。下面保留具体组件路由和已读示例。

## 常用组件路由

链接直达本轮读取的官方组件页；右列是本skill针对修法的综合，不是新增规范。未展开的同族组件从上方官方目录按名称查，不虚构一对一替代。

| 识别对象 | 具体参考 | 写修法时明确什么 |
|---|---|---|
| 主次/图标按钮 | [shadcn Button](https://ui.shadcn.com/docs/components/base/button)、[Chakra Button](https://chakra-ui.com/docs/components/button)、[Radix Themes Button](https://www.radix-ui.com/themes/docs/components/button) | 选哪种权重、图文关系、加载/禁用状态；分别处理可见尺寸与热区 |
| 输入、标签与错误 | [Chakra Field](https://chakra-ui.com/docs/components/field) | 定位label/control/helper/error部位，给新文案及显示关系，不只改边框颜色 |
| 下拉选值 | [shadcn Select](https://ui.shadcn.com/docs/components/base/select)、[Chakra Select](https://chakra-ui.com/docs/components/select)、[Radix Primitives Select](https://www.radix-ui.com/primitives/docs/components/select) | 触发器、已选值、选项行、分组和滚动的关系，默认/展开/选中/禁用；保留值和提交行为 |
| 可搜索选择 | [shadcn Combobox](https://ui.shadcn.com/docs/components/base/combobox) | 输入与建议、已选内容、清除和无结果呈现；仅在任务需要时采用搜索/多选，不凭选项数量硬切换 |
| 操作菜单 | [shadcn Dropdown Menu](https://ui.shadcn.com/docs/components/base/dropdown-menu) | 命令分组、危险操作的区别、子菜单及现有入口；不把命令菜单当表单选值控件 |
| 对话框 | [Radix Themes Dialog](https://www.radix-ui.com/themes/docs/components/dialog) | 标题、说明、主体和操作区；宽度与内部密度一起适配。保存失败时保留输入，不照抄演示的立即关闭行为 |
| 卡片与复合内容 | [Chakra Card](https://chakra-ui.com/docs/components/card) | header/body/footer角色及图文布局；按分组需要选边线、轻背景或层次，避免全部卡片加同样阴影 |
| 标签页 | [Chakra Tabs](https://chakra-ui.com/docs/components/tabs) | 触发器、指示器与面板对应；选中与聚焦分别表达，窄屏行为保留内容访问 |
| 折叠内容 | [Chakra Accordion](https://chakra-ui.com/docs/components/accordion) | 触发区、指示器、展开正文；是否多项同时展开取决于比较任务，不能为整齐藏掉必需内容 |
| 导航框架 | [shadcn Sidebar](https://ui.shadcn.com/docs/components/base/sidebar) | 分组、当前入口和折叠后可达性；应用壳与局部菜单分开，保持导航目的地 |
| 数据表格 | [shadcn Data Table](https://ui.shadcn.com/docs/components/base/data-table) | 表头、单元格、行操作及现有排序/筛选/分页；该页是组合指南，非换一个组件即可拥有全部功能 |
| 数据图形 | [shadcn Chart](https://ui.shadcn.com/docs/components/base/chart) | 图形、图例、提示及颜色与真实指标含义对应；不为套示例替换数据或图表任务 |
| 反馈提示 | [Chakra Toast](https://chakra-ui.com/docs/components/toast) | 对应操作、消息内容与持续/关闭行为；重要错误与恢复入口不只放瞬时提示 |
| 上传控件 | [Chakra File Upload](https://chakra-ui.com/docs/components/file-upload) | 入口、已选文件与错误提示的结构；现有类型、大小及业务限制保持，不虚构后端上传完成 |

Checkbox/Radio/Switch/Slider、Breadcrumb/Pagination、Popover/Tooltip、Badge/Avatar、Progress/Skeleton、Grid/Stack等常见组件已在三套目录中定位；按 `component-glossary.md` 路由后再读对应页。系统权限、专业图表、原生手势等没有直接等价项时保留现有平台/专用资源，不用外观近似的Web控件冒充。

## 已核查示例怎么转为明确修法

以下均为条件提案，需换成被审查页面的实际对象和方向，不作为固定设计模板。

| 场景与参照 | 设计决策及预期效果 | 保留与完成条件 |
|---|---|---|
| 主操作与辅助按钮同样抢眼；shadcn Button的default/outline/ghost，或Chakra的solid/subtle/outline | 选择同一套变体，用品牌主操作色承载实心主按钮，辅助操作采用较轻表面或描边；同密度对齐图文与高度，让任务主次可见。具体选择以原任务重要性为准 | 保留所有动作及可读性；检查默认、悬停/聚焦、加载、禁用，不把危险操作套成普通主色 |
| 下拉面板与页面割裂；Chakra Select的outline/subtle与部位结构 | 让触发器承接现有表单字阶、边线和圆角，展开面板采用同主题表面，选项文字对齐并给已选项明确指示；效果应是收起与展开属于同一套组件 | 保留单/多选、值、校验和提交；展开内容不截断，长文可读，窄屏可选。实际割裂按C5-7记录，不因原生标签本身判错，不恢复“表单/移动端默认推荐原生select” |
| 局部表单提示凌乱；Chakra Field的label/helper/error部位 | 把固定标签与输入值分层，辅助说明就近放置，错误写到对应字段并说明纠正方式；视觉效果是归属清楚、错误易找 | 保留必填/格式说明、输入和校验时机；不只靠颜色，也不以占位符替代标签 |
| 弹窗内容与底部动作散乱；Radix Themes Dialog的标题/说明/内容/操作组合 | 按任务分组正文，以字阶和留白分出标题、说明、字段及操作区；共同主题控制圆角与表面，窄屏重排操作而不强套演示宽度 | 保留取消/保存语义；数据或保存失败不得随演示关闭逻辑丢失；长内容可滚动且操作可达 |
| 卡片样式堆叠；Chakra Card的outline/subtle/elevated | 先判断边界需描边、轻表面还是层次，再选一种主表达；按内容组织标题、主体和动作，统一同角色卡片的部位间距，避免边框/阴影/色块同时争抢 | 保留真实内容、关键数据及操作；不同内容长度、图片比例与窄屏仍可读，不强行等高裁掉内容 |

## 写入现有修复项

组件细节写入 `report-template.md` 的“参考与适配”字段；沿用同一设计决策、约束、执行输出及完成标准，不新增组件报告。仅归因被借用部分，不宣称整页满足该库全部规范。

扩充时在相应行补资源、示例与适用差异即可；保留核查日期、版本/实现分支、读取范围和例外。相同模式不重复存三份代码，未读资源标待核查。

核查日期：2026-12-04。已读三套目录及本页直链的正文/示例说明；未遍历全部变体、未安装运行组件，也未验证真实修复效果。Chakra Button的外链Recipe源码访问失败，未据该源码作结论。来源为官方实现文档和范例；选型、品牌适配和验收为本skill综合。
