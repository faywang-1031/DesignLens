# 修复资源用途索引

按 `repair-reference.md` 先确定问题原因和资源类型，再查本索引相关章节，不要求通读。共90项，其中33项正式参考、34按需候选、10案例种子、13工具；一项一个主归属，允许跨主题使用。原shadcn/ui、Chakra UI及Radix独立见 `ui-component-reference.md`，不计入90项。用途类别不改变问题分类。

在 2026-12-04 目录上增补 Refero Styles，收录不等于逐例验证或工具可用；当前用途说明以本索引为准。采用前读取具体案例及状态，查询 `repair-resource-records.json` 中该名称的原始读取范围、访问限制和补充入口。原记录中的旧延期状态仅作历史来源，不能覆盖现行修复写法。正式/候选/种子/工具层级保持；Happy Hues未采用，Realtime Colors未确认，不自动补入。

## 按用途跳转

- [组件结构、变体与行为](#resources-1)
- [布局、层级与实现方法](#resources-2)
- [任务流程与交互模式](#resources-3)
- [整体风格、页面与品牌叙事](#resources-4)
- [色彩关系与实施](#resources-5)
- [字体与排版](#resources-6)
- [图标与插画](#resources-7)
- [摄影与人物素材](#resources-8)
- [动效与3D](#resources-9)
- [产品案例种子](#resources-10)
- [制作与验证工具](#resources-11)

<a id="resources-1"></a>

## 组件结构、变体与行为 · 10

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [The Component Gallery](https://component.gallery/?ref=ux-news.com) | 正式参考 | 按组件名称和同义词查找跨设计系统的对照示例，补充现有三套组件库的检索范围。 | 作为组件索引和比较入口；具体实现回到原设计系统最新文档，不把聚合文章作为唯一技术依据。 |
| [Tailwind Plus](https://tailwindcss.com/plus) | 正式参考 | 补充页面级表单、表格、弹窗、导航和应用布局的组合参考，连接现有基础组件与整页修法。 | 属于条件参照，不要求更换框架；付费代码须有实际访问权限，默认外观不等于产品最佳风格。 |
| [Tremor](https://www.tremor.so/) | 正式参考 | 补充仪表盘、图表、指标和筛选组件之间的组织关系，重点解决数据区层级、图例、数值格式和比较效率。 | 优先借鉴可查看的开源组件；付费 Blocks 单独核许可。示例数据与默认色板不直接照搬。 |
| [Nuxt UI](https://ui.nuxt.com/) | 正式参考 | 补齐现有参考库偏 React 的缺口，给 Vue/Nuxt 表单、数据表、弹层和页面布局提供同技术体系的参照。 | 按当前项目栈选用；不为引用示例要求项目迁移框架，也不把默认主题当品牌方案。 |
| [assistant-ui](https://www.assistant-ui.com/) | 正式参考 | 补充消息、输入区、附件、生成过程、工具调用和确认等对话界面组织参考。 | 仅在 AI 对话或代理产品中调用；页面示例不证明后端能力已经实现。 |
| [21st.dev](https://21st.dev/) | 按需候选 | 为首屏、导航、卡片和局部交互寻找有特色的组件方案。 | 社区案例逐个检查状态、响应式、代码依赖及产品适配；不默认引入光效、渐变或3D。 |
| [CodePen](https://codepen.io/?ref=producthunt) | 按需候选 | 查看可运行的CSS布局、局部交互及动效实现思路。 | 单个实验不等于完整生产组件；逐例检查状态、性能、输入方式及许可。 |
| [daisyUI](https://daisyui.com/?ref=producthunt) | 按需候选 | 已有Tailwind/daisyUI项目可参考组件结构及主题配置。 | 不把现成主题当高审美保证，也不为修问题强制换库；与三套既有库按项目取舍。 |
| [HeroUI](https://heroui.com/) | 按需候选 | 需要另一套组件主题或移动端组件参照时使用。 | 现有 shadcn/Chakra/Radix 已覆盖不少基础组件，按项目需要选择，避免混搭。 |
| [Flowbite](https://flowbite.com/figma/) | 按需候选 | 需要设计稿与 Tailwind 组件对应关系时使用。 | 不是新增统一基线；付费设计系统与开源代码范围分别确认。 |

<a id="resources-2"></a>

## 布局、层级与实现方法 · 5

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [Relume](https://www.relume.ai/) | 正式参考 | 为首屏、价值说明、案例、价格与行动入口等内容区提供可组合的结构参照，减少只有抽象审美方向、没有布局动作的问题。 | 限定组件与版式资源；避免整页套用同一模板。官网已从 .io 跳转 .ai，生成服务不自动接入。 |
| [Practical UI](https://www.practical-ui.com/) | 正式参考 | 作为解释层级、布局、间距、文字、表单和按钮修法的知识来源，帮助写清为什么这样改。 | 只引用已取得的公开内容；付费全书未读。示例行长、字号和间距不转成通用硬标准。 |
| [Octopus.do](https://octopus.do/sitemap/method) | 正式参考 | Content Brick将页面关系与页内内容块一起表达；适合把泛泛的布局建议落实到具体内容组织。 | 用于表达页面关系与内容块；不默认新增页面、重排核心业务流程或把方法当硬规范。 |
| [Tailwind CSS](https://tailwindcss.com/docs/theme) | 正式参考 | 借用主题变量、容器查询和布局实现方法，将已有设计决策稳定落地；不套默认配色、尺寸或断点。 | 匹配项目实际版本与技术栈；主题变量和响应式用来实现已确定的设计，不套默认数值或要求迁移技术栈。 |
| [Blocks](https://www.blocks.pm/) | 按需候选 | 用于先比较结构与信息优先级，避免过早绑死视觉风格；不把低保真块当成最终组件样式。 | 用于结构比较与低保真表达；未核验Figma文件及全部变体，不直接用作最终视觉组件。 |

<a id="resources-3"></a>

## 任务流程与交互模式 · 6

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [Mobbin](https://mobbin.com/) | 正式参考 | 真实应用的页面密度、内容组织及视觉连续性 | 应用案例须按当前账户可访问内容核对，不声称已读取完整付费流程 |
| [Refero](https://refero.design/?ref=producthunt) | 正式参考 | 补充按页面类型、UI元素和流程查找真实产品案例，适合表格、设置、空状态等修法。 | 与Mobbin按具体案例互补，不重复存同一页面；使用时核实访问权限、上下文及目标状态。 |
| [Growth.Design](https://growth.design/) | 正式参考 | 为引导、价值解释、选择负担、退出和订阅流程提供带原因的案例拆解。 | 案例推论不能当普适规律或效果保证；保留自主选择与透明度，不把转化率作为唯一目标。 |
| [Flowmapp](https://www.flowmapp.com/features/user-flow-diagram-examples) | 正式参考 | 注册、下单、头像修改和搜索等流程可作路径对照；用于明确入口、步骤与结果，保留现有业务约束。 | 按当前任务对照入口、步骤与结果；保留业务约束，示例不能证明异常分支完整。 |
| [ProtoPie](https://www.protopie.io/?ref=producthunt) | 按需候选 | 只取ProtoPie Gallery中相关交互原型作为连续状态和动效沟通参考。 | 社区原型不等于经过用户验证的最佳实践；不新增使用ProtoPie的强制流程。 |
| [Frigade Engage](https://engage-docs.frigade.com/overview) | 按需候选 | 参考引导、清单与产品提示的组织方式。 | 取所需的引导模式，不为每个页面强加导览或营销触达。 |

<a id="resources-4"></a>

## 整体风格、页面与品牌叙事 · 15

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [Landbook](https://land-book.com/design/website/design) | 正式参考 | 官网、落地页的整页构图与区块节奏 | 未逐站检验交互与响应式；部分高级功能受访问权限限制 |
| [Pentagram](https://www.pentagram.com/digital-experiences) | 正式参考 | 优先数字体验类目，仅用于创意和品牌叙事借鉴，尤其落地页；不泛化为常规后台组件规范 | 包含品牌/平面项目，需筛选数字界面适用部分；不照搬标志或定制字体 |
| [Refero Styles](https://styles.refero.design/) | 正式参考 | 整体改版在提案和实施前分别通读所选 Extended 正文，提取构图、图像、设计变量与组件关系。 | 与 Refero 的界面流程案例分开使用。按实际可见内容取材。 |
| [getdesign.md](https://getdesign.md/) | 正式参考 | 整体改版时补充风格表达和实施细节。 | 第三方分析，按本页品牌、内容与状态调整。 |
| [Awesome Marketing Websites](https://awesomemarketingwebsites.com/) | 正式参考 | 按整站、页面和区块查首屏、功能说明、CTA、价格和案例叙事。 | 针对落地页和营销内容；区块应服务具体信息，不拼成重复Bento模板，也不直接套到后台。 |
| [Framer Marketplace](https://www.framer.com/marketplace/templates/) | 正式参考 | 按行业比较字体、图文比例、页面节奏与整体风格，筛出与产品气质相符的视觉方向。 | 本次从 Notion 的 Framer 官网进一步定位官方模板目录；与 Landbook 互补，具体模板仍需检查响应式、内容适配和许可。 |
| [Made in Webflow](https://webflow.com/made-in-webflow) | 正式参考 | 补充可打开的网页与交互案例，用于核对真实滚动、内容展开和版式变化，而不只看静态缩略图。 | 本次从 Notion 的 Webflow 官网进一步定位官方案例目录；克隆资格与素材许可分开核查，不默认复制整站或重动效。 |
| [MotionSites](https://motionsites.ai/) | 按需候选 | 按行业寻找首屏、动效与布局方向。 | 现成提示词不作修复标准；可能放大模板化与无关动效。先选具体案例，再决定是否引用。 |
| [Duolingo Design](https://design.duolingo.com/resources#emoji) | 按需候选 | 借鉴跨页面统一层级、间距、品牌表达与组件细节的方法。 | 只提炼方法，不默认采用卡通形象或Duolingo配色；旧书签不能继续声称是已读取的完整品牌手册。 |
| [Dribbble](https://dribbble.com/?ref=producthunt) | 按需候选 | 用于构图、字体、插画和局部视觉创意探索。 | 概念展示与真实上线产品分开；不能从单张展示稿推导完整UX或状态规范。 |
| [Layers](https://layers.to/explore) | 按需候选 | 补充设计师作品、视觉表达及不同创意方向。 | 社区作品需筛选具体案例，不按流行度或网站名保证质量。 |
| [a-fresh](https://a-fresh.website/?ref=producthunt) | 按需候选 | 查找整站、区块、页面、弹窗与元素的视觉案例。 | 与Landbook和Awesome Marketing Websites重叠，作为找不到合适案例时的补充入口。 |
| [Wall of Portfolios](https://www.wallofportfolios.in/?company=All) | 按需候选 | 个人网站、工作室站点和案例叙事的专项参考。 | 不作为通用后台、表单或交易流程的默认来源。 |
| [Designment](https://www.designment.co/?ref=producthunt) | 按需候选 | 从具体工作室项目借鉴产品气质如何落实到品牌和页面。 | 工作室作品集不是通用设计标准；按相关行业和项目选例，避免复制品牌标识。 |
| [Superside](https://www.superside.com/our-work) | 按需候选 | Our Work可补品牌概念、动效和跨媒介表达；以具体案例为单位，不将服务商首页当作UI规范。 | 仅作品牌概念、动效和跨媒介案例入口；未逐案例视觉审计，不作为UI审查规范。 |

<a id="resources-5"></a>

## 色彩关系与实施 · 5

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [Adobe Color](https://color.adobe.com/) | 正式参考 | 配色探索、图像提色与方案比较 | 色板不直接等于完整UI状态色系 |
| [Wada Sanzō / A Dictionary of Color Combinations](https://sanzo-wada.dmbk.io/) | 正式参考 | 研究不同色相、明暗和强弱色之间的配合；包含深蓝、棕、橄榄、鲜艳和柔和色域 | 数字色值为屏幕参考，不证明与纸本原色完全一致；非完整UI语义色系 |
| [Color Lisa](https://colorlisa.com/) | 正式参考 | 从具名作品寻找浓郁、克制、自然或鲜明的色彩关系，拓宽模板之外的选择 | 艺术配色不直接等于可读性合格的UI配色；色值归属网站整理 |
| [Pigment by ShapeFactory](https://pigment.shapefactory.co/) | 正式参考 | 探索底色/强调色关系及明暗变化，含深色、大地色和强对比组合 | 生成或选出的双色只是起点，不能替代全站状态和数据配色 |
| [OKLCH Color Picker](https://oklch.com/) | 正式参考 | 在既定品牌色基础上比较明度、彩度和色相，帮助把配色方向落实成层次更稳定的色阶。 | 这是色彩调整工具，不是风格案例库；不能以 OKLCH 数值替代页面对比度与真实状态复核。 |

<a id="resources-6"></a>

## 字体与排版 · 3

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [Typewolf](https://www.typewolf.com/) | 正式参考 | 真实网页中的字体识别与搭配 | 案例字体需另核许可、字形覆盖及中文适配，不当作已取得字体文件 |
| [Fonts In Use](https://fontsinuse.com/in/2/formats/3/web) | 正式参考 | 按行业与媒介检索字体性格和排版表达 | 平面与品牌案例需按屏幕阅读条件再评估 |
| [Google Fonts](https://fonts.google.com/?ref=producthunt) | 正式参考 | 把字体气质参考落实到可取得的字体文件、语言覆盖和字重选择。 | 与Typewolf、Fonts In Use分工；逐字体核对中文覆盖、许可、回退字体和实际阅读效果。 |

<a id="resources-7"></a>

## 图标与插画 · 13

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [Iconoir](https://iconoir.com/?ref=producthunt) | 正式参考 | 为界面提供统一的线性图标与可调线重方案，减少同页混用图标。 | 与Heroicons择适合的一族；按实际显示尺寸核对光学大小和辨识度。 |
| [Streamline](https://home.streamlinehq.com/) | 正式参考 | 从成套图标与插画系列中选择统一的形状、线重和细节语言，改善资产品质。 | 选择具体系列后核对授权与可用资产；同一页面不拼接多个不相容系列。 |
| [Heroicons](https://heroicons.com/?ref=producthunt) | 正式参考 | 为通用Web界面提供同族SVG图标，修复图标混杂、线重和形状不一致。 | 优先沿用合理的既有图标系统；不是每个项目都必须更换成Heroicons。 |
| [Griddy Icons](https://griddyicons.com/) | 按需候选 | 用于需要鲜明实用气质的同族图标替换。 | 先与产品调性及现有线重比较；整族使用，不和其他库随意混搭。 |
| [Health Icons](https://healthicons.org/?ref=producthunt) | 按需候选 | 健康相关界面缺少准确图标时，查找行业图形和成对线性/填充表达。 | 按行业启用；图标语义需结合实际服务，不能用它替代专业内容核实。 |
| [Iconhub](https://iconhub.io/?ref=producthunt) | 按需候选 | 在主图标库缺少合适图形时补充备选。 | 与现有图标候选重叠；先确定整族样式再取用。 |
| [Thiings](https://www.thiings.co/things) | 按需候选 | 需要物件型3D资产时作为专项备选。 | 不作默认装饰；与产品调性吻合才启用，并逐项检查生成细节、透明边缘及统一性。 |
| [Feather](https://feathericons.com/?ref=producthunt) | 按需候选 | 适合已使用该图标族的项目保持连续性。 | 功能与Heroicons、Iconoir重叠，不为收录更多库而更换整站图标。 |
| [Blendicons](https://blendicons.com/?ref=producthunt) | 按需候选 | 补充主库没有覆盖的图形与特定样式。 | 大集合不等于全局一致；固定同一系列并核对单项来源。 |
| [Icons8](https://icons8.com/?ref=producthunt) | 按需候选 | 需要更广泛图标、插画或图片风格时的备选来源。 | 与Streamline、专门图标库重叠；按系列筛选，不以素材数量决定质量。 |
| [Font Awesome](https://fontawesome.com/?ref=producthunt) | 按需候选 | 现有项目已用该体系或需要广泛功能图标时沿用。 | 与其他图标库同角色重叠；按已有风格与工程条件选择。 |
| [Craftwork](https://craftwork.design/?ref=producthunt) | 按需候选 | 在具体产品风格下寻找成套插画、字体、UI套件或模板资产。 | 先筛选风格和系列；不用默认模板整体替换产品，不把付费包视为已取得。 |
| [Get Illustrations](https://getillustrations.com/?ref=producthunt) | 按需候选 | 为空状态、引导或功能解释寻找成套可编辑插画。 | 插画必须表达实际内容；筛除无关装饰与不适合产品的卡通风格，按具体包核对许可。 |

<a id="resources-8"></a>

## 摄影与人物素材 · 5

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [Unsplash](https://unsplash.com/) | 正式参考 | 为需要真实摄影质感的界面查找图片和构图方向，补足现有配色/字体资源。 | 不替换真实商品、客户案例或业务证据；素材适配、裁切与使用条件逐项核对。 |
| [Pexels](https://www.pexels.com/) | 正式参考 | 在现有 Unsplash 之外补充真实摄影与视频选材，服务首屏叙事、产品情境和资产替换。 | 与 Unsplash 二选一检索即可；具体资产再核许可、裁切与产品真实性，不把图库照片假称真实产品或客户。 |
| [UI Faces](https://uifaces.co/) | 按需候选 | 在原型与测试数据中补充风格一致的头像。 | 仅用于明确的模拟用户；不可替换真实用户、员工或客户评价头像。 |
| [Lummi](https://www.lummi.ai/) | 按需候选 | 缺少匹配的实拍素材时，按产品调性挑选图片、插画或3D素材。 | 不是默认素材来源；逐张排除生成瑕疵、模板化与过度卡通表达。 |
| [Generated Photos](https://generated.photos/) | 按需候选 | 仅在演示数据需要人物头像或全身素材时按需使用。 | 不能伪装成真实客户、用户或评价背书；另核具体许可。 |

<a id="resources-9"></a>

## 动效与3D · 4

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [LottieFiles](https://lottiefiles.com/) | 按需候选 | 用于明确有需求的加载、空状态、成功反馈或叙事动效。 | 风格需筛选；不把卡通动效变成默认方案，检查性能和减少动态效果。 |
| [Rive](https://rive.app/) | 按需候选 | 参考状态驱动的交互图形与品牌关键时刻。 | 案例参考与制作工具双角色分开；有产品价值才采用，不强制动画。 |
| [Spline](https://spline.design/) | 按需候选 | 适合有实体产品或空间叙事需求的首屏、产品展示。 | 不推广到普通后台；3D 并不自动代表更高品质，需考虑加载、输入方式和降级。 |
| [Three.js](https://threejs.org/examples/) | 按需候选 | 已有3D叙事需求时查官方examples与实现；目录可读但本次未实际运行具体效果。 | 仅在确有3D叙事需求时选具体示例；未运行示例，需另查性能、响应式及产品适配。 |

<a id="resources-10"></a>

## 产品案例种子 · 10

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [Linear](https://linear.app/) | 案例种子 | 优先查任务列表、状态、详情与局部操作的层级关系。 | 仅建议按所列主题筛选具体案例；不能以品牌知名度证明全产品优秀，也不能把官网展示当成完整真实任务流程。 |
| [Stripe](https://stripe.com/) | 案例种子 | 优先查多产品叙事、信息分组、界面示意与行动入口。 | 仅建议按所列主题筛选具体案例；不能以品牌知名度证明全产品优秀，也不能把官网展示当成完整真实任务流程。 |
| [Mercury](https://mercury.com/) | 案例种子 | 优先查账户概览、交易列表、指标与操作的组织；可继续查看官方 Demo。 | Demo 已定位，但本次文本工具未读取交互页面正文。 |
| [Wise](https://wise.com/) | 案例种子 | 优先查金额、币种、费用、预计结果与行动入口的关系。 | 仅建议按所列主题筛选具体案例；不能以品牌知名度证明全产品优秀，也不能把官网展示当成完整真实任务流程。 |
| [Airbnb](https://www.airbnb.com/) | 案例种子 | 优先查目的地、日期、人数以及结果卡片的组织。 | 首页部分内容依赖 JavaScript；未走完整预订流程。 |
| [Craft](https://www.craft.do/) | 案例种子 | 优先查长内容、文档、任务和阅读层级的表现。 | 仅建议按所列主题筛选具体案例；不能以品牌知名度证明全产品优秀，也不能把官网展示当成完整真实任务流程。 |
| [Todoist](https://www.todoist.com/) | 案例种子 | 优先查任务、日期、优先级和列表操作的渐进呈现。 | 仅建议按所列主题筛选具体案例；不能以品牌知名度证明全产品优秀，也不能把官网展示当成完整真实任务流程。 |
| [Raycast](https://www.raycast.com/) | 案例种子 | 优先查搜索结果、命令分组、动作提示和高效操作。 | 仅建议按所列主题筛选具体案例；不能以品牌知名度证明全产品优秀，也不能把官网展示当成完整真实任务流程。 |
| [Headspace](https://www.headspace.com/) | 案例种子 | 仅在温和、陪伴型产品中参考内容分组与品牌语气，不通用化其插画或配色。 | 仅建议按所列主题筛选具体案例；不能以品牌知名度证明全产品优秀，也不能把官网展示当成完整真实任务流程。 |
| [Pitch](https://pitch.com/) | 案例种子 | 优先查模板预览、内容展示和创作工具的品牌表达。 | 仅建议按所列主题筛选具体案例；不能以品牌知名度证明全产品优秀，也不能把官网展示当成完整真实任务流程。 |

<a id="resources-11"></a>

## 制作与验证工具 · 14

| 资源 | 层级 | 用途 | 适用边界 |
|---|---|---|---|
| [Subframe](https://www.subframe.com/) | 按需候选 | 作为可视化 UI 设计与代码衔接工具候选，参考其公开演示中的页面组织。 | 工具能力不等于设计标准，也不保证生成质量；先保留候选。 |
| [Kittl](https://www.kittl.com/) | 工具附件 | 制作品牌图形、营销素材和相关视觉内容。 | 用于执行素材制作，不是UI规范或效果依据；本轮不接入或使用生成工具。 |
| [Milanote](https://milanote.com/?ref=producthunt) | 工具附件 | 组织情绪板、设计方向和参考证据。 | 是组织资料的工具，不是被引用的设计知识来源；不新增强制审查步骤。 |
| [Arcade](https://www.arcade.software/?ref=producthunt) | 工具附件 | 产品落地页需要展示真实使用过程时，制作交互演示与产品叙事。 | 作为素材制作工具；演示不能代替真实功能或修复验证，不默认给每页添加演示。 |
| [Rotato](https://rotato.app/?ref=producthunt) | 工具附件 | 把已有真实页面制作成设备样机图或产品展示动画。 | 修饰呈现不等于修好了界面；审查与复核仍用原始页面画面。 |
| [Artboard Studio](https://artboard.studio/?ref=producthunt) | 工具附件 | 制作设备、品牌与包装样机，辅助落地页资产表达。 | 只作为表现制作工具，不能用展示图掩盖实际产品状态。 |
| [EdrawMax](https://www.edrawmax.com/online/en/) | 工具附件 | 需要解释结构或流程时绘制图示。 | 制图能力不等于UX方法依据，暂不进入核心修复来源。 |
| [Mockuuups Studio](https://mockuuups.studio/?ref=producthunt) | 工具附件 | 需要实拍场景的设备展示时制作样机。 | 与Rotato、Artboard Studio重叠，按素材形式选用，不把样机当验收证据。 |
| [Recraft](https://www.recraft.ai/) | 工具附件 | 可编辑矢量、自定义风格和成组资产有助于替换粗糙素材；需逐张审核，不能默认新增装饰。 | 输出仍需逐资产检查与风格适配；不默认增加装饰，也不因可生成矢量就认定品质合格。 |
| [Blender](https://www.blender.org/) | 工具附件 | 适合确需定制产品渲染或3D资产时使用；制作成本高，不是每个项目必用。 | 有定制3D资产需求时使用；官网直接访问受限，仅以官方搜索摘要补定位，未实测。 |
| [Runway](https://runwayml.com/) | 工具附件 | 用于明确需要动态主视觉的项目，制作短片或素材变体；不把电影感自动等同于更好的UI。 | 只在需要动态素材时使用；电影感不等于更好的UI，仍需复核内容与播放体验。 |
| [Midjourney](https://www.midjourney.com/home) | 工具附件 | 探索主视觉、材质和摄影气质；输出是待审核素材，不能代替真实商品、品牌事实或可运行界面。 | 输出是待审素材；不代替真实商品、品牌事实或可运行界面。 |
| [FLORA](https://flora.ai/techniques) | 工具附件 | 概念板、品牌方向和Technique Library可支持同一方向下的资产探索；不保证生成结果质量。 | 只作为品牌素材与创意工作流工具；未运行工作流，不保证生成品质或跨素材一致性。 |
| [Photoroom](https://www.photoroom.com/) | 工具附件 | 可为商品图处理背景、裁切和系列一致性；修复应保持商品形态、标识与事实准确。 | 编辑商品图片应保持形态、标识与事实准确；工具能力不能代替逐图复核。 |

“制作与验证工具”用途组含13个工具附件与Subframe候选；Rive、Spline等虽可制作，仍保留原候选身份，不重复计数。工具用法及输出验收见 `repair-execution.md`。
