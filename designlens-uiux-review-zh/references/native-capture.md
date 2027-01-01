# 原生应用:自动截图(iOS / Android)

只在审查原生 iOS / Android 应用时加载。节号沿用 `input-modes.md` 1.3。

### 1.3a 原生应用:自动截图

每页每态保留完整界面。长页或内部滚动区域补连续截图，标明位置；动态内容不能拼成同一瞬间。无法覆盖全页时注明范围，不以单张视口图声称整页已查。

按运行环境选第一条走得通的路线。不论哪条路线,截图计划(1.1、1.2)和文件命名都不变。

| 路线 | 平台 | 需要什么 | 会不会改动项目 | 能得到什么 |
|---|---|---|---|---|
| **A. Maestro 流程**(首选) | iOS 模拟器、Android 模拟器或真机 | Maestro 命令行工具;iOS 只能在装了 Xcode 的 Mac 上跑;Android 可在 macOS、Linux、Windows 上配合模拟器或真机 | 不会:流程文件放在输出文件夹 | 每个状态按步骤点击、输入、滚动、返回、用链接直达,各截一张图;`maestro hierarchy` 列出每个元素及其位置尺寸 |
| **B. 只用命令行** | iOS:`xcrun simctl` | 装了 Xcode 的 Mac | 不会 | 只能截用链接直达的页面(simctl 不能点击) |
| | Android:`adb` | 模拟器或真机 | 不会 | 按坐标点击、滑动、输入,链接直达,截图;`uiautomator dump` 导出元素位置 |
| **C. 不开模拟器直接渲染** | Android Jetpack Compose | JDK、Gradle、Android SDK,以及下载依赖的网络;Linux 上也能跑,不需要模拟器 | **会:**只在输出文件夹里的项目副本上做,绝不改用户的仓库 | 用 Roborazzi 或 Paparazzi 把每个页面、每个状态渲染成图片,可指定机型、深色模式、大字号 |
| **D. 云端 Mac** | 没有 Mac 时的 iOS | 提供 macOS 机器的持续集成服务,例如 GitHub Actions;项目要放在那里的仓库中 | 不改应用代码,只加一个工作流文件 | 在云端 Mac 上跑路线 A,截图打包供下载。模板:`scripts/templates/ios-simulator-capture.yml` |
| **E. 手动** | 任何平台 | 用户 | 不会 | 用户按截图计划,用下表的命令逐个状态截图 |

**路线 A 的做法。** 把截图计划写成 JSON,`"target"` 写 `{"appId": …, "platform": "ios" | "android"}`(格式见 `scripts/plan_to_maestro.py`)。运行 `python3 scripts/plan_to_maestro.py plan.json <输出文件夹>`,会按主题各生成一份 Maestro 流程,外加一个 `run.sh`(设置主题、依次运行流程)。每个状态都从重新启动应用开始,和 `capture_flow.mjs` 一样。在每个关键画面运行 `maestro hierarchy`,结果存为 `{页面}-{状态}-hierarchy.json`,作为组件清单和代码细查的元素位置依据(已测量)。

**截图前的设置(路线 A、B):**

| 设置 | iOS 模拟器 | Android 模拟器 / 真机 |
|---|---|---|
| 深色 / 浅色 | `xcrun simctl ui booted appearance dark` | `adb shell cmd uimode night yes` |
| 大字号 | `xcrun simctl ui booted content_size extra-extra-large` | `adb shell settings put system font_scale 1.3` |
| 统一状态栏 | `xcrun simctl status_bar booted override --time 9:41 --batteryState charged --batteryLevel 100` | 演示模式:`adb shell settings put global sysui_demo_allowed 1`,再发送演示模式广播 |
| 截图 | `xcrun simctl io booted screenshot <名称>.png` | `adb exec-out screencap -p > <名称>.png` |
| 链接直达 | `xcrun simctl openurl booted <链接>` | `adb shell am start -a android.intent.action.VIEW -d <链接>` |
| 元素位置 | `maestro hierarchy` | `maestro hierarchy`,或 `adb shell uiautomator dump` 后 `adb pull /sdcard/window_dump.xml` |

截完把改过的设置(主题、字号、演示模式)恢复原样。

**单位。** 模拟器和真机截图是物理像素。除以设备缩放比例得到 pt 或 dp,例如 iPhone 15:÷3 = pt;Android:÷(`adb shell wm density` ÷ 160)= dp。把缩放比例记进截图清单。几何估计按 `geometry-check.md` 第 3 节写"约 N pt",证据仍标为"截图观察"。

**系统组件取证**：在目标环境中展开选择器、菜单和弹层后核对截图；截图能力依工具和渲染方式而异，按 `input-modes.md` 与 C5-7 标明实际取得的状态。

**只读与安全:**
- 只在模拟器或用户指定的测试设备上安装运行。没问过用户,绝不装到用户自己的手机上。
- 用应用的演示数据。不用真实账号登录,不付款,不发布,不发消息。
- 路线 C 会在项目副本里加测试文件。路线 D 需要把项目放进持续集成服务的仓库:用一句话告诉用户会上传什么、传到哪里。除非用户明确让你做,否则不要自己推送代码或创建仓库;只把工作流文件和操作步骤交给用户。

**运行环境决定走哪条路线:**
- **云端容器里,没有 Mac,也没有模拟器:** Android Compose 走路线 C;其他情况走路线 D(由用户运行)或路线 E。
- **在用户电脑上运行**(已连接电脑且能执行命令):装了模拟器就能走路线 A、B;iOS 需要 Mac。
- **哪条路线都走不通:** 走路线 E。把截图计划里的状态清单和对应平台的截图命令交给用户;能录屏的话也请一并提供。
