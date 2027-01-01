# 组件识别与术语索引

在第5步已有组件清单中遇到类型或部位不清时查阅；第11步据此定位修法。依据用途、行为和结构识别，不只看形状或代码命名。组件类型描述“改哪里”，`finding-taxonomy.md` 描述“出了什么问题”；不改变四大类、7主题组、33子类，也不增加发现数或登记步骤。

读数先认部位。外框、内容区、图标框和实际图形各有边界。看内缩找父容器，看间距找相邻项，看对齐找共同基准。外框净距受布局分配影响，可见留白还受字形、图形留白影响，不能直接代作 CSS gap 或 padding。

## 识别到可修改部位

复用位置和状态记录，写成“组件类型／任务角色／具体部位”，例如“单选下拉／选择订单状态／触发器与选项行”。复合组件保留父子关系，如“弹窗→表单→字段→错误文字”，按根因修对应部位，不因嵌套重复报告。类型不确定时注明推断及所缺行为证据；截图不能证明选择模式、关闭行为或实现库。

## 按用途检索

下表提炼自用户 Notion 术语表，合并同义词，并由本 skill 补充规则映射；是检索索引，不是要求页面具备这些组件。

| 组件族 | 常用名称与识别线索 | 既有规则入口 |
|---|---|---|
| 操作按钮 | Button、Icon Button、FAB；主/次/弱是任务权重，危险是动作性质，不是独立组件 | C1、C12 |
| 文本与数值输入 | Input、Password、Search、Textarea、Number Input、Masked Input；定位标签、输入区、前后缀、说明及错误文字 | C5、C12 |
| 选项与开关 | Checkbox、Radio、Switch、Segmented Control、Select、多选下拉；先确定单/多选、立即生效或提交后生效 | C2、C5 |
| 范围与评分 | Slider、Range Slider、数值 Stepper、Rating；分辨连续值、区间、步长与评分语义 | C2、C5 |
| 全局与层级导航 | Top/App Bar、底部 Tab Bar、Sidebar/导航 Drawer、Breadcrumb、Back、逐级下钻；菜单图标只是入口 | C7 |
| 内容切换与翻页 | Tabs、分段标签、Pagination、Infinite Scroll；区分内容面板、参数选项和结果分页 | C7、C8 |
| 内容容器与折叠 | Card、Tile、Panel、List Item、Accordion、Expandable Panel/Disclosure；区分容器、触发器与内容 | C6、C12；涉及开合复用C3/IC |
| 弹层与遮罩 | Dialog/Modal、Sheet/Bottom Sheet、Popover、Overlay、Backdrop；容器、模态属性和遮罩分别识别 | C3、interaction-containers.md |
| 反馈与加载 | Toast/Snackbar、Alert、Notification、Banner、Spinner、Progress、Skeleton；Shimmer是效果，不是加载完成证据 | C4、C10 |
| 字段与流程 | Form、Field、Field Group、Wizard/流程 Stepper、Onboarding、Confirmation Dialog；辅助说明、校验和成功/错误/警告是字段或流程状态 | C5、C3、task-walkthrough.md |
| 标识与数据 | Label、Badge、Tag/Chip、Avatar、Thumbnail、Tooltip、List、Table、Tree View、Timeline、Chart、KPI/Stat Card | C6、C8–C11；图像品质走审美参考 |
| 布局与结构 | Grid、Row/Column、Stack、Container、Section、Separator、Spacer、Safe Area；布局关系不等于独立业务控件 | F4、F10、P及geometry-check.md |
| 系统与复杂入口 | Command Palette、Context Menu、Action Sheet、Empty/Error State、Permission Prompt、System Dialog | 按内部组件分解至C规则；权限/系统行为沿用平台与UX规则 |

## 容易错配的名称

- **Select / Dropdown Menu / Combobox**：先按选值、执行命令、输入并匹配建议区分。菜单也可能有勾选项，不能仅凭勾选图标判定；允许输入自由值、多选与搜索要由实际需求确认。Combobox是本次官方组件文档补充的检索词。
- **Tabs / Segmented Control / Tab Bar**：分别检查实际切换的是关联面板、参数/视图模式还是应用目的地；不因外观都像胶囊而互换语义。
- **Dialog / Popover / Tooltip**：核对任务是否阻断背景、是否需要交互、是否只是辅助解释；模态是行为，不是居中外观。Tooltip不承载必须点击的表单或关键错误恢复。
- **Badge / Chip / Button**：区分展示状态、可选择/可删除项、触发动作；相同圆角形状不意味着相同交互。
- **Stepper**：数值增减和多步流程同名，按上下文选择；**Drawer**既可承载导航也可承载任务表单，不凭位置决定规则。

## 来源与范围

UI Components Glossary UI 组件术语表（用户 Notion 知识库），2026-12-04通过已登录桌面应用读取组件正文，从基础交互到系统/高阶组件。仅保留必要术语及重组索引，不复制课程全文。原页后续含触发条件、动效与工程词汇，本轮只选读，不扩成新的动效审查规则；示例时长和帧率不作为硬门槛。悬停、聚焦、按下、禁用等复用已有状态对照。

选型辨析与规则映射为本 skill 综合；具体视觉与实现参照见 `ui-component-reference.md`。
