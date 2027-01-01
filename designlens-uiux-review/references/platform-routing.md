# Platform, UI Standard, and Page Type

Use `evidence-and-severity.md` for applicability, exceptions and finding types. Platform component patterns/recommendations are not hard requirements; prioritize the project system while checking applicable accessibility requirements. Runtime routing overrides visual examples in component appendices.

Steps 1–2 use runtime signals to select a capture route and record platform assumptions. Step 4 reuses that conclusion to establish the design baseline and page type; update only with new evidence, without asking again. Establish these three items before Step 5:

| Dimension | Decides | Section |
|---|---|---|
| 1. Platform | Which platform file and platform conventions apply | Routing table, decision |
| 2. UI standard = design baseline + accessibility floor | Design baseline: the reference for visuals, components, and page structure (tier ③); accessibility floor: hard requirements such as target size, minimum text size, contrast (tier ①) | Routing table, Design baseline |
| 3. Page type | Which typical structure page rule P5 compares against, and which AI-taste items apply | Page type |

**Each interface uses one UI standard, and every judgement in the three rule layers is made against it.** For iOS and Android apps both the design baseline and the accessibility floor come from the platform guidelines; for web and desktop apps the standard is **design baseline (Ant Design / IBM Carbon / typography principles; Apple HIG for native Mac apps) + WCAG 2.2 AA** — never WCAG alone. On web pages, the parts of Apple HIG that apply to the web are a supplementary tier ③ reference (`web-apple-hig.md`).

UX principles (`ux-principles.md`) apply to every platform unchanged.

## Routing table

| Platform / technology | UI standard: design baseline + accessibility floor | Load |
|---|---|---|
| **iOS / iPadOS app** (native, or cross-platform build running on iPhone/iPad) | Apple Human Interface Guidelines; HIG provides both parts | `platform-ios-hig.md` |
| **Android app** (native, or cross-platform build running on Android) | Material Design 3; M3 provides both parts | `platform-android-material3.md` |
| **Web** (desktop site, mobile site, responsive web app, PWA in a browser) | Design baseline (Ant Design for Chinese UIs / IBM Carbon for English UIs / typography principles for landing pages) + WCAG 2.2 AA; Apple HIG web guidance as a supplementary reference | `platform-web-wcag.md` (+ `web-apple-hig.md` when needed) + 【Web】 items in the three layers |
| **Desktop app** — built with web technology (Electron, Tauri, other web-view shells, on macOS, Windows or Linux) or a native Mac app (AppKit, SwiftUI macOS target, Mac Catalyst) | Design baseline (web technology: Ant Design / IBM Carbon by UI language; native Mac: Apple HIG) + desktop conventions + WCAG 2.2 AA | `platform-web-wcag.md` + `platform-desktop.md` + 【Web】 items in the three layers |

Rules:
- Route by **where it runs and how it's built**, not by how it looks. A mobile web page styled like iOS is **Web** (design baseline + WCAG). An Electron app styled like a native Mac app is a **desktop app built with web technology** (Ant / Carbon + desktop conventions + WCAG). An Android app that copied iOS styling is **Android → Material 3** (judge recognition/operation effects before reporting a defect).
- Load **only** the selected platform file for thresholds and conventions. Never mix thresholds across platforms (e.g. iOS's 44 pt on Android, Material's 48 dp on web, iOS's 17 pt body text on a Mac app).
- The foundation, component, and page rules (`ui-foundation-rules.md`, `ui-component-rules.md`, `ui-page-rules.md`) apply on every platform; the platform file supplies the tier ① numbers and platform conventions, and the selected design baseline supplies the tier ③ references.
- Every UI finding cites the selected standard. If the standard doesn't cover a needed criterion, say so and label the finding Reasoned rather than borrowing another platform's number.

## Decision: Is the platform known?

**Yes — user stated it, or the input proves it →** route by the table.

Proof from input (Observed evidence):

| Platform | Code / project signals | Visual signals (screenshot / recording) |
|---|---|---|
| iOS / iPadOS | Swift, SwiftUI, UIKit, `.xcodeproj` with iOS target, `Info.plist`; React Native/Flutter with an iOS target the user names | status bar with notch/Dynamic Island, home indicator, SF Pro, large navigation titles, "‹ Back" chevron, iOS switches and action sheets |
| Android | Kotlin/Java, Jetpack Compose, XML layouts, `AndroidManifest.xml`, Material Components | Android status and navigation bars, Roboto, FAB, top app bar, ripple/state layers, Android back arrow |
| Desktop — native Mac | AppKit (`NSWindow`, `NSView`…), SwiftUI with macOS target or `.commands`/`Settings` scenes, Mac Catalyst, `.app` built from Xcode | standard AppKit controls and toolbar, vibrant system sidebar, app menu in the menu bar with standard menus, system focus rings |
| Desktop — web technology | `package.json` with `electron`, `BrowserWindow`, `tauri.conf.json`, `src-tauri/`, other web-view shells | window chrome around web-styled controls, web fonts, custom title bar drawn in HTML, web-style hover cards; often similar menus across macOS/Windows builds |
| Web | HTML/CSS/JS, web frameworks (React, Vue, Next.js…), a URL | browser chrome/address bar, cursor, scrollbars, hover effects, responsive breakpoints |

**Native Mac vs web-technology desktop from a screenshot alone is often ambiguous** — both have the red/yellow/green window buttons and a menu bar. Both take the desktop route; only the design baseline differs (Apple HIG vs Ant / Carbon). If unclear, use the web-technology baseline and make baseline-specific findings Hypotheses.

**No — signals are missing, weak, or conflicting →**
1. Reuse Steps 1–2 platform information. Ask once only for new information that affects conclusions; without an answer, continue under the next rule.
2. If the user can't answer or isn't present: pick the most likely platform from the signals and **state it as an assumption at the top of the report** with the signals used. Findings that depend on platform-specific thresholds or conventions become **Hypotheses**; platform-agnostic findings (clipped text, inconsistent buttons, dead ends) can still be Confirmed.
3. No signals at all (e.g. a cropped component, a design export): default to **Web** (design baseline by UI language + WCAG), stated as an assumption, same Hypothesis rule.

## Special cases

- **One product, several platforms** (e.g. Flutter on iOS and Android; SwiftUI on iOS and Mac): review each platform's screens against its own standard; report findings per platform. If only one screenshot is given, ask which platform; if unknown, apply rule 2.
- **App with embedded web views** (native iOS/Android/Mac shell showing web content): native chrome → the app platform's standard; web content inside the view → also the app platform's standard, because that's the user's context. Note the boundary if it causes inconsistency. (This differs from Electron/Tauri, where the whole UI is web.)
- **iPad app running on Mac** ("Designed for iPad"): it's an iPadOS app → `platform-ios-hig.md`; note any Mac-specific friction as Hypotheses. A **Mac Catalyst** app is a native Mac app → desktop route, `platform-desktop.md` §11.3.
- **Responsive web viewed on a phone**: Web (design baseline + WCAG). Check at the mobile target width (default 390 CSS px); touch-target spacing is a conditional item in the WCAG file. Web standard reviews also perform both WC8 checks: 320 CSS px reflow and 200% text resizing. These supplement normal target widths.
- **Electron/Tauri on Windows or Linux**: same route as on macOS → design baseline + WCAG (`platform-desktop.md`), with that OS's shortcut modifier (Ctrl).
- **watchOS, visionOS, tvOS, native Windows (WinUI/WPF), native Linux (GTK/Qt), in-car, TV**: not covered. Say so, fall back to the 【General】 items of the three rule layers + WCAG as a general accessibility reference, and label platform-convention findings as Hypotheses.

## Accessibility floor map

In a standard review accessibility gets a light floor check (SKILL.md ground rule 8). The table points to the matching section of each platform file.

| Check | iOS (HIG) | Android (M3) | Web / desktop (WCAG) |
|---|---|---|---|---|
| Text contrast | §3 (verified large text 3:1, other applicable text 4.5:1; unresolved size/weight/units require verification) | §5 | WA1 |
| Non-text contrast (borders, icons, focus) | §3 | §5 | WA3 |
| Touch / click target size | §1 (44×44 pt default, 28×28 pt min) | §1 (48×48 dp) | WC1 conditional (24×24 CSS px AA); iPhone/iPad web: HIG 44 pt as reference (`web-apple-hig.md` §12.3); native Mac: 28 / 20 pt (§11.3) |
| Text size & scaling | §2 (17 pt default, 11 pt min, Dynamic Type) | §4 sp & font scaling | WA5 target widths; both WC8 checks required; native Mac: 13 pt default, 10 pt min (`platform-desktop.md` §11.3) |
| Screen reader names & semantics | §8 VoiceOver | §7 TalkBack | WA4 visible labels; WB1–WB3 → summary |
| Keyboard & focus | §9 iPad keyboard | §7 keyboard/D-pad focus | WB4–WB5 → summary; desktop `platform-desktop.md` §11.1–§11.2 |
| Colour not the only signal | §3 | §5 | WA2 |
| Motion | §8 Reduce Motion | system animation settings | WC7 conditional; Group D |

- Describe visible relationships in screenshots; geometry distances may be “about N” under `geometry-check.md`. Exact threshold conclusions need reliable values and units; never guess font sizes or contrast ratios.
- In fixes, state the target from the platform file and cite it (e.g. "≥ 48×48 dp — Material 3 Accessibility").

---

## Design baseline

The design baseline is the half of the UI standard that covers visuals, components, and page structure: type scale, spacing, alignment, component usage, and typical pages are all compared with it. Pick **one**:

| Platform and UI language | Design baseline |
|---|---|
| iOS / iPadOS app | Apple HIG components/patterns; web imitations retain the Web baseline |
| Android app | Material 3 components/layouts; web imitations retain the Web baseline |
| Native Mac app (desktop route) | Apple HIG (Mac values in `platform-desktop.md` §11.3) |
| Web product (SaaS, admin, dashboard, tool, content site) whose main UI language is Chinese | Ant Design |
| Web product whose main UI language is English | IBM Carbon |
| Supplementary for every web page | Apple HIG web guidance (`web-apple-hig.md`): design principles, Apple devices in the browser, Apple Pay / Sign in with Apple — tier ③; the baseline above wins on conflicts |
| Landing pages, marketing sites | Typography + F1–F12 + applicable C rules; P1–P4 and P6–P9, relevant P5/P10 for actual forms/lists/states, without admin structures |
| Other (watchOS, native Windows and other uncovered platforms) | Typography principles + 【General】 items |

- **Choose by main UI language:** navigation, buttons, and form labels mainly in Chinese → Ant Design; mainly in English → IBM Carbon. A little foreign text in content doesn't change this.
- **The product's own design system comes first.** If the code or interface shows the product is built on a design system (its own, or shadcn/ui, MUI, Element, Arco, TDesign…), that system is the baseline and deviations from its own tokens and components are tier ②; Ant Design or Carbon is then only a supplementary reference. Don't report "doesn't match Ant Design" for a product that was never built on it.
- **One baseline per page.** When the selected baseline says nothing on a point, the other may be cited as a "supplementary reference", still tier ③.
- **The baseline is a reference standard, not a compliance clause.** Every visual, component, and page judgement is compared with it, but strength follows the tiers: if the product doesn't use that design system, deviating from its values is tier ③ and confirmed only when it makes things hard to read, hard to find, mis-tapped, misread, or inconsistent within the page; if the code shows the product is built on it, deviating from its own tokens is tier ②.
- Per-layer details: foundation §A–§C baseline tables, component 0.3 mapping table, page 0.2 page-type table.

## Page type

The page type decides which typical structure P5 compares against and which AI-taste items apply. The type table is in `ui-page-rules.md` 0.2 (list, detail, form, dashboard, search, result, sign-in & onboarding, reading, landing page, …).

- **Landing / marketing pages:** use actual-content routing in `ui-page-rules.md` §0.2, without exempting grouping, density or consistency; Step 7 separately assesses AI taste/aesthetics.
- **App page:** all three layers apply; the AI-taste review uses the app-page items.
- If the type can't be determined, write "inferred as X page" and make P5 findings Hypotheses.

---

## Report
State in the report's "Input & limits" section: **Platform:** {iOS / Android / Web / Desktop (web technology or native Mac)} · **UI standard:** {Apple HIG / Material Design 3 / Ant Design + WCAG 2.2 / IBM Carbon + WCAG 2.2 / typography principles + WCAG 2.2} · **Page type:** {…} · **Source:** {stated by user / proven by input: list signals / assumed: list signals}.
