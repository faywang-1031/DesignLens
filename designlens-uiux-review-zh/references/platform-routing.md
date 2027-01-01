# 平台、UI 标准与页面类型

适用性、例外和发现类型以 `evidence-and-severity.md` 为统一入口。平台文件中的组件模式/推荐值不等于硬要求；项目体系优先，适用的无障碍要求仍需核对。运行环境分流优先于组件附录的外观例子。

第1–2步用运行环境信号选择取证路线并记录平台假设；第4步沿用结论，落实设计基线与页面类型。仅新证据改变判断时更新，不重复询问。第5步前确定以下三项：

| 维度 | 决定什么 | 本文件章节 |
|---|---|---|
| 1. 平台 | 用哪个平台文件、哪些平台惯例 | 分流表、决策 |
| 2. UI 标准 = 设计基线 + 无障碍底线 | 设计基线:视觉、组件、页面结构的对照(③ 级);无障碍底线:点击区域、最小字号、对比度等硬性要求(① 级) | 分流表、设计基线 |
| 3. 页面类型 | 页面层 P5 用哪套典型结构、AI 味审查查哪些条目 | 页面类型 |

**每个界面只用一套 UI 标准,三层规则的所有判断都对照它。** iOS 和 Android 应用的设计基线和无障碍底线都来自平台规范;Web 和桌面应用由**设计基线(Ant Design / IBM Carbon / 排版原理;原生 Mac 应用用 Apple HIG)+ WCAG 2.2 AA** 共同组成,不能只按 WCAG 审查。网页上,Apple HIG 中适用于网页的部分作为补充的 ③ 级参考(`web-apple-hig.md`)。

UX 原则(`ux-principles.md`)对所有平台通用,不变。

## 分流表

| 平台 / 技术 | UI 标准:设计基线 + 无障碍底线 | 加载文件 |
|---|---|---|
| **iOS / iPadOS 应用**(原生,或在 iPhone/iPad 上运行的跨平台应用) | Apple 人机界面指南(HIG),两部分都由 HIG 提供 | `platform-ios-hig.md` |
| **Android 应用**(原生,或在 Android 上运行的跨平台应用) | Material Design 3,两部分都由 M3 提供 | `platform-android-material3.md` |
| **Web**(桌面网站、移动网站、响应式 Web 应用、浏览器中的 PWA) | 设计基线(中文界面 Ant Design / 英文界面 IBM Carbon / 落地页排版原理)+ WCAG 2.2 AA;Apple HIG 网页参考作为补充 | `platform-web-wcag.md`(需要时加 `web-apple-hig.md`)+ 三层规则中的【Web】条目 |
| **桌面应用**——用 Web 技术构建(Electron、Tauri 及其他 WebView 外壳,运行于 macOS、Windows 或 Linux),或原生 Mac 应用(AppKit、以 macOS 为目标的 SwiftUI、Mac Catalyst) | 设计基线(Web 技术:按界面语言选 Ant Design / IBM Carbon;原生 Mac:Apple HIG)+ 桌面惯例 + WCAG 2.2 AA | `platform-web-wcag.md` + `platform-desktop.md` + 三层规则中的【Web】条目 |

规则:
- 按**在哪里运行、用什么构建**分流,而不是按看起来像什么。仿 iOS 风格的移动网页属于 **Web**(设计基线 + WCAG)。仿原生 Mac 风格的 Electron 应用属于**用 Web 技术构建的桌面应用**(Ant / Carbon + 桌面惯例 + WCAG)。照抄 iOS 风格的 Android 应用属于 **Android → Material 3**(是否构成问题按实际识别/操作影响判断)。
- 阈值和规范**只**从所选平台文件中取。绝不跨平台混用阈值(例如用 iOS 的 44 pt 判 Android,用 Material 的 48 dp 判网页,用 iOS 的 17 pt 正文判 Mac 应用)。
- 基础层、组件层、页面层规则(`ui-foundation-rules.md`、`ui-component-rules.md`、`ui-page-rules.md`)适用于所有平台;① 级数值和平台惯例由平台文件提供,③ 级对照由所选设计基线提供。
- 每条 UI 发现都引用所选标准。如果所选标准没有覆盖某个需要的判断,要明确说明,并将该发现标为"推理得出",而不是借用其他平台的数值。

## 决策:平台是否已知?

**是 — 用户已说明,或输入能证明 →** 按分流表执行。

从输入中判断平台的依据(已观察证据):

| 平台 | 代码 / 工程信号 | 视觉信号(截图 / 录屏) |
|---|---|---|
| iOS / iPadOS | Swift、SwiftUI、UIKit、带 iOS 目标的 `.xcodeproj`、`Info.plist`;用户指明 iOS 目标的 React Native/Flutter | 带刘海/灵动岛的状态栏、Home 指示条、SF Pro、大标题导航、"‹ 返回"箭头、iOS 开关和操作表 |
| Android | Kotlin/Java、Jetpack Compose、XML 布局、`AndroidManifest.xml`、Material Components | Android 状态栏和导航栏、Roboto、FAB、顶部应用栏、水波纹/状态层、Android 返回箭头 |
| 桌面——原生 Mac | AppKit(`NSWindow`、`NSView`…)、以 macOS 为目标或使用 `.commands`/`Settings` 场景的 SwiftUI、Mac Catalyst、Xcode 构建的 `.app` | 标准 AppKit 控件和工具栏、带毛玻璃效果的系统侧边栏、菜单栏中带标准菜单的应用菜单、系统焦点环 |
| 桌面——Web 技术 | `package.json` 中有 `electron`、`BrowserWindow`、`tauri.conf.json`、`src-tauri/`、其他 WebView 外壳 | 窗口外框里是网页风格的控件、网页字体、用 HTML 绘制的自定义标题栏、网页式 hover 卡片;macOS 和 Windows 版本的菜单往往相似 |
| Web | HTML/CSS/JS、Web 框架(React、Vue、Next.js…)、一个 URL | 浏览器外框/地址栏、光标、滚动条、hover 效果、响应式断点 |

**仅凭截图通常很难区分原生 Mac 应用和 Web 技术桌面应用**——两者都有红黄绿窗口按钮和菜单栏。两者都走桌面路线,只是设计基线不同(Apple HIG 或 Ant / Carbon)。分不清时按 Web 技术的设计基线审查,依赖设计基线的发现标为假设。

**否 — 信号缺失、太弱或相互矛盾 →**
1. 复用第1–2步的平台结论；仅新增且影响结论的信息需要确认时，合并一次简短询问。没有回答也按下项继续。
2. 用户无法回答或不在场:根据信号选择最可能的平台,**在报告开头写明这是假设**及所用信号。依赖平台特定阈值或规范的发现一律标为**假设**;与平台无关的发现(文字被裁切、按钮样式不一致、死胡同)仍可确认。
3. 完全没有信号(例如裁剪过的单个组件、设计稿导出图):默认 **Web**(按界面语言选设计基线 + WCAG),写明为假设,适用同样的假设规则。

## 特殊情况

- **同一产品、多个平台**(例如同时发布 iOS 和 Android 的 Flutter 应用;同时支持 iOS 和 Mac 的 SwiftUI 应用):每个平台的页面按各自的标准审查,按平台分别报告。如果只给了一张截图,询问来自哪个平台;无法确定时按第 2 条处理。
- **内嵌 WebView 的原生应用**(iOS/Android/Mac 原生外壳中显示网页内容):原生外框 → 应用所在平台的标准;WebView 内的网页内容 → 同样按应用平台的标准,因为这是用户所处的使用情境。如果 WebView 边界造成不一致,要指出。(这与 Electron/Tauri 不同,后者整个界面都是网页。)
- **在 Mac 上运行的 iPad 应用**("为 iPad 设计"):属于 iPadOS 应用 → `platform-ios-hig.md`;Mac 上特有的不便标为假设。**Mac Catalyst** 应用属于原生 Mac 应用 → 桌面路线,`platform-desktop.md` 11.3。
- **在手机上浏览的响应式网页**:Web(设计基线 + WCAG)。按移动端目标宽度检查(默认 390 CSS px);触控目标间距是 WCAG 文件中的条件项。网页在常规审查中也执行WC8的320 CSS px重排与200%文字放大；两项都查，不替代正常目标宽度。
- **Windows 或 Linux 上的 Electron/Tauri**:与 macOS 上相同 → 设计基线 + WCAG(`platform-desktop.md`),快捷键修饰键换成该系统的(Ctrl)。
- **watchOS、visionOS、tvOS、原生 Windows(WinUI/WPF)、原生 Linux(GTK/Qt)、车机、电视**:未覆盖。要明确说明,回退到三层规则中标【通用】的条目 + 以 WCAG 作为通用无障碍参考,平台规范类发现标为假设。

## 无障碍底线对照

常规审查中,无障碍只做轻量的底线检查(见 SKILL.md 基本规则第 7 条)。下表列出各平台文件中对应的章节。

| 检查项 | iOS(HIG) | Android(M3) | Web / 桌面应用(WCAG) |
|---|---|---|---|
| 文字对比度 | §3（核实大号文字3:1，其余适用文字4.5:1；字号/字重/单位不明则待确认） | §5 | WA1 |
| 非文字对比度(边框、图标、焦点) | §3 | §5 | WA3 |
| 点击区域尺寸 | §1(默认 44×44 pt,最低 28×28 pt) | §1(48×48 dp) | WC1 条件项(AA 24×24 CSS px);iPhone/iPad 网页:HIG 44 pt 作参考(`web-apple-hig.md` 12.3);原生 Mac:28 / 20 pt(11.3) |
| 字号与文字缩放 | §2(默认 17 pt,最低 11 pt,动态字体) | §4 sp 与字体缩放 | WA5 目标宽度;WC8两项必查;原生 Mac:默认 13 pt,最低 10 pt(`platform-desktop.md` 11.3) |
| 读屏名称与语义 | §8 VoiceOver | §7 TalkBack | WA4 可见标签;WB1–WB3 → 汇总 |
| 键盘与焦点 | §9 iPad 键盘 | §7 键盘/方向键焦点 | WB4–WB5 → 汇总;桌面 `platform-desktop.md` 11.1–11.2 |
| 不只用颜色传达信息 | §3 | §5 | WA2 |
| 动效 | §8 减弱动态效果 | 系统动画设置 | WC7 条件项;D 组 |

- 截图优先描述可见关系；几何距离可按 `geometry-check.md` 标“约N”。精确阈值结论须有可靠数值与单位，不从截图猜字号或对比度。
- 修复时写明平台文件中的目标值并引用来源(例如"≥ 48×48 dp — Material 3 无障碍")。

---

## 设计基线

设计基线是 UI 标准中负责视觉、组件和页面结构的那一半:字阶、间距、对齐、组件用法、典型页面都对照它。按下表选**一套**。

| 平台与界面语言 | 设计基线 |
|---|---|
| iOS / iPadOS 应用 | Apple HIG 组件与模式；仿外观的网页仍按 Web 基线 |
| Android 应用 | Material 3 组件与典型布局；仿外观的网页仍按 Web 基线 |
| 原生 Mac 应用(桌面路线) | Apple HIG(Mac 数值见 `platform-desktop.md` 11.3) |
| Web 产品(SaaS、后台、看板、工具、内容站),界面主要语言为中文 | Ant Design |
| Web 产品,界面主要语言为英文 | IBM Carbon |
| 所有网页的补充参考 | Apple HIG 网页参考(`web-apple-hig.md`):设计原则、Apple 设备的浏览器、Apple Pay /"通过 Apple 登录"——③ 级;与上面的设计基线冲突时以设计基线为准 |
| 落地页、官网、营销页 | 排版原理 + F1–F12 + 适用C项；P1–P4、P6–P9，按实际表单/列表/状态增加P5/P10，不套后台结构 |
| 其他(watchOS、原生 Windows 等未覆盖平台) | 排版原理 + 【通用】条目 |

- **按界面主要语言选**:导航、按钮、表单标签以中文为主用 Ant Design,以英文为主用 IBM Carbon。内容里夹杂少量外文不影响判断。
- **产品自己的设计系统优先。** 代码或界面显示产品基于某套设计系统搭建(自有设计系统,或 shadcn/ui、MUI、Element、Arco、TDesign 等)时,以它为设计基线,偏离它自己的 token 和组件算 ② 级;Ant Design 或 Carbon 只作补充参考。不要对一个本来就不是用 Ant Design 搭建的产品报"不符合 Ant Design"。
- **一页只用一套基线。** 所选基线没有相关说明时,可以引用另一套作为"补充参考",同样是 ③ 级。
- **基线是对照标准,不是合规条款。** 审查时每条视觉、组件、页面判断都要对照它,但判定强度按级别:产品没有使用这套设计系统时,偏离它的数值算 ③ 级,只有造成看不清、找不到、点错、看错或页面内不一致时才确认;代码显示产品就是用它搭建的,偏离它自己的 token 算 ② 级。
- 各层的具体对照见三个规则文件:基础层 §A–§C 基线速查、组件层 0.3 组件对照表、页面层 0.2 页面类型表。

## 页面类型

页面类型决定页面层 P5 用哪套典型结构,以及 AI 味审查查哪些条目。类型表见 `ui-page-rules.md` 0.2(列表页、详情页、表单页、看板、搜索、结果页、登录与引导、内容页、落地页等)。

- **落地页 / 官网 / 营销页**：按 `ui-page-rules.md` 0.2 的实际内容路由，不豁免分组、密度与一致性；第7步另评 AI 味和审美。
- **应用页**:三层规则全部适用;AI 味审查查应用页条目。
- 判断不了类型时,写明"按 X 类页面推断",P5 的发现标为假设。

---

## 报告
在报告"输入与局限"部分写明:**平台:** {iOS / Android / Web / 桌面应用(Web 技术或原生 Mac)} · **UI 标准:** {Apple HIG / Material Design 3 / Ant Design + WCAG 2.2 / IBM Carbon + WCAG 2.2 / 排版原理 + WCAG 2.2} · **页面类型:** {…} · **来源:** {用户说明 / 输入证明:列出信号 / 假设:列出信号}。
