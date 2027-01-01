# Native apps: automated capture (iOS / Android)

Load only for native iOS / Android apps. Section number continues from `input-modes.md` §1.3.

### 1.3a Native apps: automated capture

Retain the complete interface for each page/state. Add consecutive, position-labelled captures for long pages or internal scroll regions; do not stitch changing content into a fictitious instant. If full coverage is unavailable, state the limit rather than treating one viewport as the entire page.

Pick the first route that works where you are running. Every route keeps the same capture plan (§1.1, §1.2) and file names.

| Route | Platform | Needs | Changes the project? | What it gives |
|---|---|---|---|---|
| **A. Maestro flow** (preferred) | iOS simulator, Android emulator or device | Maestro CLI; iOS only on a Mac with Xcode; Android on macOS, Linux, or Windows with an emulator or device | No: the flow file lives in the output folder | Taps, typing, scrolling, back, and deep links per state, plus a screenshot per state. `maestro hierarchy` lists every element with its bounds |
| **B. Command line only** | iOS: `xcrun simctl` | Mac with Xcode | No | Screens reachable by deep link only (simctl can't tap) |
| | Android: `adb` | emulator or device | No | Taps, swipes, and text by coordinates, deep links, screenshots; `uiautomator dump` for element bounds |
| **C. JVM render** | Android Jetpack Compose | JDK, Gradle, Android SDK, network to download dependencies; runs on Linux, no emulator | **Yes:** do it in a copy of the project in the output folder, never in the user's repo | Each screen and state rendered as an image by Roborazzi or Paparazzi, on chosen devices, in dark mode, at large font scale |
| **D. Cloud Mac** | iOS without a Mac | A CI service with macOS machines, e.g. GitHub Actions; the project must be in a repository there | No changes to app code; adds one workflow file | Route A run on a hosted Mac; screenshots come back as a downloadable bundle. Template: `scripts/templates/ios-simulator-capture.yml` |
| **E. Manual** | any | the user | No | The user captures each state from the plan with the commands below |

**Route A in practice.** Write the capture plan as JSON with `"target": {"appId": …, "platform": "ios" | "android"}` (format in `scripts/plan_to_maestro.py`). Convert it with `python3 scripts/plan_to_maestro.py plan.json <out-dir>`. This writes one Maestro flow per theme plus `run.sh` with the commands that set the theme and run each flow. Every state starts from a fresh launch, like `capture_flow.mjs`. Run `maestro hierarchy` on each key screen, and save the result as `{page}-{state}-hierarchy.json`: element bounds for the component inventory and the code detail pass (Measured).

**Settings before capturing (routes A and B):**

| Setting | iOS simulator | Android emulator / device |
|---|---|---|
| Dark / light | `xcrun simctl ui booted appearance dark` | `adb shell cmd uimode night yes` |
| Large text | `xcrun simctl ui booted content_size extra-extra-large` | `adb shell settings put system font_scale 1.3` |
| Clean status bar | `xcrun simctl status_bar booted override --time 9:41 --batteryState charged --batteryLevel 100` | demo mode: `adb shell settings put global sysui_demo_allowed 1`, then the demo-mode broadcasts |
| Screenshot | `xcrun simctl io booted screenshot <name>.png` | `adb exec-out screencap -p > <name>.png` |
| Deep link | `xcrun simctl openurl booted <url>` | `adb shell am start -a android.intent.action.VIEW -d <url>` |
| Element bounds | `maestro hierarchy` | `maestro hierarchy`, or `adb shell uiautomator dump` then `adb pull /sdcard/window_dump.xml` |

Restore the settings you changed (theme, font scale, demo mode) when done.

**Units.** Simulator and device screenshots are in physical pixels. Divide by the device scale to get points or dp, for example iPhone 15: ÷3 = pt; Android: ÷ (`adb shell wm density` ÷ 160) = dp. Record the scale in the manifest. Geometry estimates then follow `geometry-check.md` §3: "about N pt", still labelled Observed (screenshot).

**System-component evidence:** open pickers, menus and overlays in the target environment and inspect the capture. Capture support depends on tools/rendering; disclose actual observed states under `input-modes.md` and C5-7.

**Read-only and safety:**
- Install and run only on simulators, emulators, or a test device the user names. Never install on the user's own phone without asking.
- Use the app's demo data. Never sign in with real accounts, pay, post, or send messages.
- Route C adds test files to a project copy. Route D needs the project in a CI repository: tell the user in one sentence what will be uploaded and where. Don't push or create a repository yourself unless the user explicitly asks you to; otherwise hand them the workflow file and the steps.

**Where you are running decides the route:**
- **In a cloud container without a Mac or emulator:** route C for Android Compose. Otherwise route D, run by the user, or route E.
- **On the user's computer** (a linked computer with a shell): routes A and B work if the simulator or emulator is installed — iOS needs a Mac.
- **No route works:** use route E. Give the user the state list from the plan and the screenshot command for their platform. Ask for a screen recording too if they can make one.
