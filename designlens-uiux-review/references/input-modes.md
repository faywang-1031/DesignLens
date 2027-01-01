# Input Modes and Getting the Screens

Used in Step 3 (capture, walkthrough screens, and the single code pass whose notes Step 5 applies). The input type decides *what can be proven*; the platform (Step 4, `platform-routing.md`) decides *which standard it is judged against*.

Always tell the user what their input type cannot show.

---

## 0. Principles: test like a person, look before reading

1. **Capture during tasks, then fill coverage gaps.** Steps 1–2 establish input capabilities, platform and scope; 3.1 inspects the starting view, 3.2 records new views/states during tasks, and 3.3 reads code and fills gaps. Steps 5–7 reuse this evidence, revisiting code or capture only for specific suspicions. Implementation intent does not override rendered results.

2. **In-scope pages and applicable states.** Plan against user scope and §1.2. A single image supports a static review, not a claim of flow coverage. Reuse evidence without forcing every combination.
3. **Use available input capabilities.** Capture within scope during tasks when possible; with screenshots/recordings, first complete the review they support. For a material suspicion, request the specific missing page/state and acquisition method together. If unavailable, disclose the limit rather than requiring a complete screenshot set first.
4. **Real conditions.**
   - Width: the device the user named; otherwise desktop 1440 CSS px, plus mobile 390 CSS px unless the product is clearly desktop-only (admin consoles, desktop tools) — when unsure, check mobile too. Web standard reviews also perform both WC8 checks: 320 CSS px reflow and 200% text resizing. These supplement normal target widths.
   - Theme: the light or dark theme the user actually uses; both if both are supported.
5. **Capture stable resources.** Wait for fonts, images and data; retry a loading failure at most once. Record missing resources and continue supported checks rather than waiting indefinitely or treating incomplete rendering as complete.
6. **Read-only audit.** Preserve original source, real accounts and business data. Write plans/evidence separately and adjust viewport/text temporarily in isolated browsers. Authorized resettable demo copies may execute task actions. Never submit, buy, delete or publish on live services; record unavailable states.

---

## 1. Task-based capture and applicable states

### 1.1 Plan the capture
Before capturing, write a short capture plan:
- **Pages:** the core-task path from Step 2, then the other pages and routes the user asked about (from the brief, the visible navigation, a recording, or the router in the code).
- **States:** select applicable task states from §1.2 and record them as reached; after the code pass, add only in-scope coverage gaps, not every combination in advance.
- **Widths and themes:** per §0.4.

### 1.2 State checklist

| Group | States to capture |
|---|---|
| Overlays | every dialog, drawer, bottom sheet, popover, menu, and action sheet opened from the page; confirmation dialogs (open them, don't confirm destructive ones) |
| Pickers and lists | Every dropdown, combo box, date/time picker, sort and filter panel opened; autocomplete suggestions showing. Under C5-8 inspect panel visibility, cues for further options and current selection. Within read-only limits, 3.2 reuses or adds displayed-value, close/reopen and continued-selection observations; disclose unavailable states. |
| Control states | hover on buttons, rows, cards, menu items; keyboard focus on inputs and buttons; selected and unselected tabs, chips, toggles; disabled controls; loading buttons |
| Forms | empty, partly filled, invalid (each kind of error), submitted/success |
| Data | full data, empty (first use), no results after search/filter, load error, no permission, very long text |
| Feedback | toasts, inline alerts, banners, badges and unread dots |
| Page-level | top of page and scrolled (sticky headers, floating buttons), mobile width, dark mode |

**Paired state checks (reuse 3.1/3.2):** inspect existing, in-scope states together: the same instance before/after, or comparable states on one screen, such as unselected/selected, enabled/disabled, unchanged/edited and closed/open. Processing may need a sequence of before, pending and success/failure screens. Retain trigger, before/after evidence, expected change and actual result in the existing task log; check distinguishability and the resulting outcome without a separate log. Simultaneous states do not prove a transition, and one observed state does not establish that another passed or is missing. For light/dark comparisons, keep content and state consistent and separate them from action transitions.

Reuse walkthrough evidence for shared component logic, while inspecting visible styling in each different instance, page and theme. Cover applicable states, not every component×state×theme combination. Respect read-only limits and mark unavailable states Not checked with the reason; only concrete suspicious clues become To verify findings.

### 1.3 Capture
Retain a full-page image for every page/state; set `fullPage:true` in Web plans. Local or viewport images are supplementary. Cover native scrolling regions under `native-capture.md`; record unavailable coverage.
- **Runnable web** — use only `node scripts/capture_flow.mjs plan.json OUT --inventory`. Inspect the start first, then extend the plan from visible results. Include the full path per state. Use separate output folders for follow-ups. Contexts are isolated per state, server data persists. Set `allowLiveInteraction:true` only for authorized live actions.
  - Example (adapt screens, themes and widths):
    ```json
    {"target":{"file":"../demo/index.html"},"viewports":[{"name":"desktop","width":1440,"height":900},{"name":"mobile","width":390,"height":844}],"states":[{"id":"start"},{"id":"open","steps":[{"click":"#trigger"}],"expect":[{"selector":"#panel","state":"visible"}],"selector":".item","parts":{"icon":"svg"}}]}
    ```
  - One action per step. Use click, hover, focus, check, uncheck, waitFor, scrollIntoView with a selector. For fill, select, drag or scrollInside use [selector, text / value / destination selector / scroll top]. Use press with a key, back with true, scroll with a delta and wait with milliseconds. State selector adds measurement targets, parts identifies subparts. Use expect for visible or hidden changes with optional text. Extend only safely repeatable paths.
  - Read manifest status and warnings. observed is an initial view, verified means assertions passed. Inspect actual images. unverified retains diagnostic images and measures but needs observable expectations and replay. Check steps and permission for failed or skipped. None of these last three count as coverage. On exit 2 retain the successful states.
  - Inspect file for the overview and review or notes alongside original crops and JSON in views. Regular Windows foreground desktop runs attempt local crops of visible single-select menus and dates with Python + Pillow. Inspect each nativePopups image for actual expanded content. Mark missing, obscured or disabled (`--no-native-popups`) views unchecked. Capture custom panels as ordinary interaction states. Use same-shot file and evidence per `redline-page.md` §3.2.
  - Use `review.txt` or `review.html` to find matching viewports and positions. Only identical images share a preview. Inspect single entries too. Open originals and per-state measurements, keeping manifest status authoritative. Crops favour component boundaries. Return to the full viewport for split elements.
- Outputs stay outside the reviewed project. Local-file mode checks the file directory; URL mode cannot infer a project root, so choose the destination explicitly. Use short state/viewport identifiers without separators or `..`; read image/sidecar filenames from the manifest rather than guessing them.
- **Native apps (iOS / Android) →** automate the capture when you can; ask the user for manual screenshots only as the last resort. See `native-capture.md`.
- **Image references:** use the same manifest file and state description in the report and annotations.

### 1.3a Native apps: automated capture is in `native-capture.md` (§1.3a, load only for native apps).

### 1.4 Observe during capture (before reading implementation)
Inspect the starting view and each newly reached task view before acting. Note visible reading, finding, alignment and next-step suspicions for Steps 5–7. Do not repeat an existing observation pass; apply evidence/applicability checks before confirming and do not dismiss rendered effects based on code intent.

---

## 2. Code sweep: must-check states and system-default components

After the first look, read the code to find what the screenshots don't show. Search for the patterns below in the files that render the target pages.

| Look for | Web (HTML / JS / framework) | iOS (SwiftUI / UIKit) | Android (Compose / XML) |
|---|---|---|---|
| System-default pickers and menus | `<select>`, `<input type="date\|time\|datetime-local\|month\|week\|color\|file">`, `<datalist>` | `Picker`, `DatePicker`, `Menu`, `UIDatePicker`, `UIMenu` | `DropdownMenu`, `ExposedDropdownMenuBox`, `DatePicker`, `Spinner` |
| System dialogs and tooltips | `alert(`, `confirm(`, `prompt(`, `title="…"`, unstyled `<dialog>` | `.alert`, `.confirmationDialog`, `UIAlertController` | `AlertDialog`, `Toast.makeText` |
| Overlays and their triggers | modal / drawer / sheet / popover components, `open` / `visible` state, what sets it | `.sheet`, `.fullScreenCover`, `.popover` | `ModalBottomSheet`, `Dialog`, `Popup` |
| Feedback | toast / message / notification calls, snackbar | — | `Snackbar` |
| Data-state branches | `loading`, `empty`, `error`, `length === 0`, `catch`, permission checks, `disabled` conditions | same conditions in view code | same |
| Interaction styles | `:hover`, `:focus`, `:focus-visible`, `:active`, `:disabled`, `[aria-selected]`, `outline: none` | — | — |
| Adaptation | media queries and breakpoints, `prefers-color-scheme`, theme switches | size classes, `colorScheme` | `WindowSizeClass`, dark theme |

Then:
1. **Fill in-scope gaps:** compare relevant pages/instances/states found in code with the existing plan and evidence. Capture only missing views that can be reached safely; otherwise record Not checked and why. A code branch is not runtime verification.
2. **System-default components:** add each to the inventory. Under C5-7 distinguish implementation identified in code from observed open appearance. Browser captures may omit system overlays; use available target-environment screenshots/recordings. Missing views remain a limitation, not proven absence or style clash. Native app panels also need open-state inspection.
3. **In the same pass, take the code-detail notes** listed in §3.3 (sizes, colours and contrast, missing interaction styles, uncaptured branches). Step 5 applies them; reopen the code later only for a specific suspicion.

---

## 3. What each input can prove

### 3.1 Screenshot
**Can establish (Observed):** visible layout, alignment, spacing differences, truncation/clipping, overlap, visual inconsistency between on-screen components, hierarchy, density, copy problems, presence of visible labels, empty/error states if shown, AI-taste traits.

**Cannot establish:** exact colours (compression, scaling and anti-aliasing shift them), sizes in platform units — CSS px, iOS pt, or Android dp — unless the capture scale is known, hover/focus/active/disabled states not captured, motion, behaviour, responsiveness at other widths, semantics (heading levels, alt text, ARIA), keyboard support, font names.

**Rules:**
- **Review the screenshot directly; don't rebuild it as HTML first.** A rebuilt page carries font sizes, colours and spacing the original never had; measuring it would be fabricating evidence.
- **Geometry from screenshots is allowed as estimates** (`geometry-check.md`): "about N screenshot px", labelled "Observed (screenshot)". Convert to CSS px / pt / dp only when the capture scale is known (your own capture, or the user states the device scale), and still write "about".
- No numeric contrast or font-size claims from a screenshot. Use comparative language ("the grey helper text is noticeably lighter than the body text"). Contrast items are Hypotheses unless the failure is unmistakable — and even then, no ratio.
- Unavailable states are Not checked; only specific suspicions become To verify findings. Review code branches as declarations. An unseen screen alone does not establish a missing state.
- With several screenshots, order them by the flow and label each with its page and state.
- With a single full-page screenshot, estimate the first screen from the target viewport height and write "estimated first screen".

### 3.2 URL / Browser
**Can establish (Measured, if tools allow):** computed colours and font sizes, element bounding boxes, DOM semantics, keyboard focus order, hover/focus styles, behaviour on click, layout at different viewport widths, motion, console errors.

**Code details with a browser:** use computed styles for colours and sizes and compute contrast from them; read bounding boxes to confirm a geometry suspicion (then it becomes Measured); check the Accessibility-summary items (labels, button names, alt text, focus) lightly in a standard review (`platform-web-wcag.md`).

**Saved copies:** if the page loads slowly or changes on every visit, a saved copy can be measured repeatedly. Render the copy and compare it with a live screenshot first; use the copy only where they match, and treat the live page as authoritative where they differ. Content a copy won't keep (script-drawn animated backgrounds, video, signed-in content, live data) is described from the live page.

If the plan cannot run, review supplied material and request only critical missing views.

### 3.3 HTML / CSS / Code (including native app code: SwiftUI/UIKit, Compose/XML)
**Code can establish:** declared colours, type, layout, state branches and implementation. Label these as code declarations, not automatically rendered facts, reachability or click results. Numerical declarations are verifiable; runtime claims need screens, computed styles or execution.

**Code details (taken in the Step 3.3 code pass, applied in Step 5):** while reading the target pages' code, note what the visual passes can miss:
1. **Sizes and colours:** record declarations and available computed styles. Calculate rendered contrast only with established actual foreground/background values. Traceable solid declarations may yield a “declared-colour contrast” calculation, explicitly unverified in rendering rather than a runtime pass/fail. Gradients, images and transparency require the actual covered background.
2. **System-default components:** follow §2 and C5-7; a native tag alone does not establish a style clash.
3. **Uncaptured states:** branches found in §2 that still have no screenshot — review their markup and styles, label findings "declared in code".
4. **Interaction styles:** missing or removed hover, focus, disabled, selected styles; a focus ring removed with `outline: none` and nothing in its place.
5. **Layout and geometry:** use project specifications to note containers, columns/tracks, spacing scales, spans and responsive declarations for reuse. On web, use Grid/Flex overlays and computed styles to inspect rendered sizes, padding/margin/gap, body line height and paragraph gaps, list-row height and maximum content width. Compare like roles, size and density variants; distinguish tokens, declarations and rendered values to avoid errors from margin collapse or responsive layout. For native apps, use platform units, layout constraints and rendered screens. Declarations are not rendered facts or proof of good design.

**Rendered output is the primary evidence:** what the screenshot shows is "Observed"; values from computed styles are "Measured"; what is only written in code and not verified by rendering is "declared in code". Where they disagree, the rendered result wins; note it in the finding.

**If it cannot run:** review available screenshots/recordings and code first. With code alone, state not rendered and confirm implementation facts only. Visual checks without screens are Not checked; reserve To verify for specific suspicious clues and request minimal evidence under §0.3. Do not create a Hypothesis for every visual check.

**Limits:** the background behind text may come from an ancestor — trace it or mark contrast "unverified".

**Reminder:** reviewed source stays read-only. Quote small snippets as evidence and propose changes; write plans, reports and captures to a separate output directory.


Reuse C1 for interaction evidence: verify hit testing, occlusion and events, not just icon/DOM bounds. A missing pseudo-class selector does not establish absent feedback; inspect inheritance, libraries, state classes and native defaults. Contrast calculations reuse F3/F7 with actual adjacent backgrounds/compositing.

### 3.4 Screen recording / Flow
**Can establish (Observed):** step sequence, number of steps actually taken in the recording, feedback after actions, transitions and motion, waits without indication, dead ends, back-navigation behaviour, error recovery shown. Pause on frames and treat them as screenshots for the geometry check.

**Cannot establish:** paths not shown; exact durations unless a visible timestamp exists (then cite it as "from recording").

**Rules:** count steps only as shown. Don't claim "there is a faster path" unless you can point to it.

## 4. Multiple inputs

Compare evidence directly only for the same version, page, state, viewport and theme. Screens establish appearance; computed styles values; execution/recordings behaviour; code declarations. Do not rank user screenshots universally below code. Resolve conflicts by matching conditions and recording environment/version differences. If not reproducible, retain scoped observations and unknowns rather than overriding visible evidence with code intent or extrapolating to unseen states.

## 5. In the report

- **Input & limits:** where the screens came from (local render, live page, saved copy, user screenshots); widths and themes.
- **Coverage:** reuse the capture plan, component inventory, state comparisons and geometry/asset notes as the working attachment in `report-template.md`. Scope and limits keeps only a coverage summary, unchecked items and the attachment link.
- Save the screenshots to the output folder (not the user's project); Step 11 uses them for the redline page (`redline-page.md`).

---

Parts adapted from unslop (Damir Sokolovsky, CC BY 4.0, https://github.com/heydamir/unslop); changes listed in `standards.md`.

Sources and full attribution for this file: `standards.md` → Sources by file. Not needed during a review.
