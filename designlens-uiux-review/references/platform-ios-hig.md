# iOS / iPadOS — Apple Human Interface Guidelines

**Use limits:** recommended patterns/defaults are comparisons, not automatic failures. Apply `evidence-and-severity.md` to applicability and actual impact; only verified applicable minima act as thresholds. Use F2/F6/C1 for hierarchy/variants, C2/C4 for feedback and C10 for empty states, reusing evidence. Pure aesthetics goes to 7.2, template decoration to 7.1.

UI standard when the interface ships as an iOS or iPadOS app — Apple HIG provides both the design baseline and the accessibility floor (see `platform-routing.md`). Apply together with the foundation, component, and page rules (`ui-foundation-rules.md`, `ui-component-rules.md`, `ui-page-rules.md`).

**Source of values:** Apple HIG pages named in each section (Apple snapshot 2026-09-12), cross-checked against the `apple-hig` distillation (github.com/justinwetch/HIGAgentSkills, release 2026-09-27). Apple revises the HIG; when a finding hinges on an exact value, cite the page and suggest checking the live version.

Section 3 contrast sources were rechecked on 2026-12-04; this does not revalidate every historical snapshot value.

## Units and measurement
- iOS sizes are in **points (pt)**. Screenshots are device pixels at @2x or @3x. Convert only when the device (scale) is known: pt = px ÷ scale; label "estimated from screenshot at @{n}x". Otherwise give no pt values.
- SwiftUI/UIKit source layout values are pt declarations; check React Native/Flutter logical units for the target platform. Actual dimensions require runtime screens or layout measurements, not declarations labelled Measured.

## 1. Touch targets — HIG: Accessibility (Mobility), Buttons
| | Size |
|---|---|
| Recommended default control size | **44×44 pt** |
| Minimum control size | **28×28 pt** |

- Compare actual interactive regions. Check applicable minimum failures; below the recommended default but above the minimum is not an automatic defect without crowding, reach or misactivation evidence.
- Spacing: about **12 pt** around elements with a bezel (visible background/border) and about **24 pt** around the visible edges of borderless elements reduces accidental taps.
- Visual size can be smaller than the hit area (e.g. a small icon with padding).
- **Fix:** enlarge the hit area (`contentShape`, padding, `frame(minWidth:minHeight:)`), add spacing.

## 2. Typography & Dynamic Type — HIG: Typography, Accessibility (Vision)
| | Size |
|---|---|
| Default text size (Body at default Dynamic Type size "Large") | **17 pt** |
| Minimum text size | **11 pt** |

- Text enlargement: support at least **200%**, through Dynamic Type or custom UI.
- Use built-in **text styles** so text scales. Default (Large) sizes, size/leading in pt: Large Title 34/41 · Title 1 28/34 · Title 2 22/28 · Title 3 20/25 · Headline 17/22 (semibold) · Body 17/22 · Callout 16/21 · Subhead 15/20 · Footnote 13/18 · Caption 1 12/16 · Caption 2 11/13.
- Avoid light weights (Ultralight, Thin, Light), especially at small sizes; prefer Regular, Medium, Semibold, Bold. With a thin custom font, go larger than the minimums.
- Layout must adapt at all sizes, including accessibility sizes: horizontal groups may stack, rows grow, labels wrap; keep truncation minimal as size increases.
- Check (code): fixed `font(.system(size:))` / `UIFont.systemFont(ofSize:)` with no scaling; custom fonts without `UIFontMetrics`/relative sizing; fixed-height text containers; `lineLimit(1)` / `numberOfLines = 1` on important text.
- Check (screenshot): text that looks below caption size for important content; heavy truncation. Dynamic Type support can't be verified from one screenshot → Hypothesis.

## 3. Colour & contrast — HIG: Accessibility (Vision), Dark Mode, Color
Sources checked on 2026-12-04: the current [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility.md) table overlaps small text at all weights with bold text at all sizes. It does not support an unambiguous all-bold 3:1 shortcut. The following is this skill's disambiguation policy, not a claim that Apple revised its table.

| Mutually exclusive condition (first exclude text explicitly exempt under the applicable standard) | Minimum contrast / handling |
|---|---|
| Verified as large-scale text under the selected standard | **3:1** |
| Verified as not large-scale text | **4.5:1** |
| Size, weight or unit mapping cannot establish either condition | Threshold unresolved; specific low-contrast suspicions stay To verify pending font/runtime evidence |

- **Large-scale text and units:** [WCAG 2.2 SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) uses at least 18 pt, or at least 14 pt AND bold, with equivalent sizing for CJK fonts. Web CSS pt convert to CSS px at 1:4/3; native iOS layout pt, screenshot pixels and CSS pt are not interchangeable. For native apps, consult the informative [WCAG2ICT](https://www.w3.org/TR/wcag2ict/#large-scale), actual fonts/weights/display settings and Accessibility Inspector runtime results; record the standard and tool version. Do not automatically classify native 14 pt bold as WCAG large text, or semibold as bold.
- **Unresolved cases:** 4.5:1 may be a conservative repair target, not an automatic HIG violation threshold. A ratio from 3:1 to below 4.5:1 with unresolved classification is neither a pass nor a failure. Applicable text below 3:1 fails both numeric tiers; reaching 4.5:1 establishes only this numeric condition, not overall accessibility. Reliable colours, applicability and evidence are still required; never round a ratio up to the threshold.
- **Exceptions and scope:** verify inactive, decorative or logotype exemptions under the applicable standard; do not apply text thresholds to icons or control boundaries. Clearly visible legibility defects may still be recorded, but screenshots cannot establish guessed exact font sizes, weights or ratios.

- For **custom colours**, strive for **7:1**, especially for small text (HIG Dark Mode).
- Check contrast in **both light and Dark Mode**; if defaults don't meet the minimum, provide a higher-contrast variant when **Increase Contrast** is on.
- Prefer system/semantic colours (`label`, `secondaryLabel`, `systemBackground`, `separator`…) which adapt to appearance and contrast settings; custom colours need light and dark variants (Color Set), not hard-coded values.
- Don't rely on colour alone (red-green and blue-orange are hard to distinguish); add shapes or icons.
- Follow system appearance by default; explicit product needs may justify an in-app override. Check synchronization with the selected/system appearance, clarity of the choice, and readability/state rendering in each theme; the setting's existence is not a defect.
- Evidence: compute ratios from reliable foreground/background values, separating declarations from runtime values. Suspected low contrast in screenshots stays To verify under F3; obvious illegibility may be Observed without a ratio.

## 4. Layout & safe areas — HIG: Layout, Designing for iOS
- Respect **safe areas** and system margins/layout guides: nothing important under the status bar, Dynamic Island, home indicator, or behind toolbars/tab bars.
- Choose layout by **size class**, not device type or orientation; keep functionality the same across size classes.
- Important content toward the top/leading side; related items aligned and grouped; progressive disclosure for secondary content.
- iPhone: middle and lower controls are easier to reach; support swipe-back and list-row swipe actions (Designing for iOS).
- Limit onscreen controls so primary content and tasks stay prominent.

## 5. Navigation — HIG: Tab bars, Toolbars, Sidebars, Modality, Sheets
- **Tab bar**: for navigation among top-level sections, **not for actions** (actions go in a toolbar). Keep it visible across sections; use as few tabs as needed; make destinations clear, preferably with icons and short labels. **Don't disable or hide unavailable sections** — explain an empty one instead. Badges only for critical new information.
- **Navigation bar / toolbar**: standard Back button retraces hierarchy; Close dismisses a modal; large titles help orientation at the top of a screen. Window/view titles stay short (under **15 characters**) and never just the app name. Group toolbar items, generally **no more than three groups**; only essential actions in the main area, the rest in More.
- **Sidebar** (iPad): for many sections; generally **no more than two hierarchy levels**. Tab bar first; `sidebarAdaptable` lets it convert.
- **Sheets**: one at a time from the main interface; provide a discoverable exit appropriate to read-only, immediate-effect or explicit-submit semantics, without requiring Done plus Cancel everywhere. Check swipe dismissal against the selected variant and protect unsaved input according to risk and existing recovery capability.
- **Modality**: keep modal tasks short; no "app within the app"; confirm before a dismiss could lose user content; never more than one alert at once.
- Imported patterns from other platforms (Android back arrow, FAB, web hamburger as primary navigation) are consistency findings.

## 6. Controls — HIG: Buttons, Toggles, Alerts, Action sheets
- **Buttons**: one or two **prominent** buttons is a platform reference pattern; assess style, size, position and spacing against task priority within the same action group, not button count alone; every custom button needs a **pressed state**; for actions that don't finish instantly, show an **activity indicator in the button** (optionally "Checkout" → "Checking out…").
- **Destructive**: use the destructive role to convey risk. Distinguish a main-page danger entry from a dedicated destructive confirmation; assess accidental activation, target/consequences, recoverability and existing safeguards under C1, not prominence alone.
- **Alerts**: use sparingly; avoid purely informational alerts and alerts at launch; common undoable actions usually need no additional alert; decide confirmation from risk, recovery capability and existing safeguards; titles say what happened (not just "Error").
- **Action sheets** (not alerts or menus) for choices related to an action the person initiated; destructive choice styled destructive and placed at the top; avoid scrolling sheets.
- **Toggles**: choose form and commit cues under C5; make on/off states clear without relying on colour alone.
- No hover-dependent UI on iPhone. iPad with pointer: hover effects are optional extras.

## 7. States & feedback — HIG: Loading, Feedback, Progress indicators
- Show progress for waits (activity indicator or progress view); empty states explain and offer an action; disabled controls look unavailable.
- Use C4 for feedback duration: allow time to read and act, and keep important information retrievable after dismissal.

## 8. Accessibility features — HIG: Accessibility, VoiceOver
- **VoiceOver**: every control and meaningful image described; icon-only buttons labelled; decorative images hidden.
- Respect **Bold Text, Reduce Motion** (reduce zoom/scale/peripheral motion; prefer fades), **Reduce Transparency, Increase Contrast**, Dynamic Type; test Voice Control labels, Full Keyboard Access, Switch Control.
- Offer a non-gesture alternative for core actions (e.g. a button as well as swipe-to-dismiss); avoid custom multi-finger gestures.
- Evidence: code can establish declared names, roles, states and other semantics. Actual screen-reader/focus behaviour needs runtime or interaction records. With screenshots only, mark Not checked; use To verify for specific suspicious clues. Group under Accessibility details, retaining each independent finding's evidence and fix. In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings.

## 9. iPadOS notes — HIG: Designing for iPadOS, Windows, Focus and selection
- Elevate content on the large display; minimise modals and full-screen transitions.
- Adapt to orientation, multitasking/windowed mode (window controls must not overlap toolbar items), Dark Mode, Dynamic Type.
- Support keyboard, trackpad and Apple Pencil where productivity matters; focus moves in reading order; rely on system focus effects.
- Tab bar sits near the top on iPad and can convert to a sidebar.

## Common defects in AI-generated iOS UIs
- Android or web patterns: FAB, ripple, Android back arrow, hamburger instead of a tab bar, Material text fields.
- Tab bar used for actions, or ambiguous icons obscure destinations; disabled/hidden tabs.
- Content or buttons under the home indicator or status bar.
- Fixed font sizes; text below 11 pt; thin weights at small sizes.
- Icon buttons below the 44×44 pt default (below 28×28 pt is a hard fail).
- Hard-coded colours that break in Dark Mode; low-contrast secondary text.
- Buttons compete despite clear task priorities; dangerous entry points create accidental-activation risk without effective safeguards.
- Repeated confirmations without risk justification; sheets with no discoverable, effective exit or with loss of necessary input on exit.
