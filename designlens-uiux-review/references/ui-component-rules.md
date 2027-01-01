# UI Component Rules (C1–C12, CX1–CX3)

Layer 2 of the Step 5 objective UI audit: buttons, states, overlays, feedback messages, forms, cards, navigation, tables, charts, empty/loading/error, tags and badges. Basis tiers (①–④), writing tier ② findings, merging and finding types: `evidence-and-severity.md`; screenshot evidence: `input-modes.md`.

Font size, colour, spacing, alignment, and icon problems inside components are reported in the foundation layer (F IDs), not repeated here.

Values and citations verified 2026-11-06. Sources at the end.

---

## 0. How to use

### 0.1 Identify the platform, then the component library

| Platform tag | Applies to | Component library |
|---|---|---|
| 【iOS】 | Interfaces released as iOS/iPadOS apps; web imitations remain Web | Apple HIG components |
| 【Android】 | Interfaces released as Android apps; web imitations remain Web | Material 3 components |
| 【Web】Chinese pages | Web products — SaaS, admin, dashboards, tools, content sites — with Chinese UI | Ant Design components |
| 【Web】English pages | Same, with English UI | IBM Carbon components |
| Landing pages, marketing sites | Marketing/showcase pages | Inspect actual components under General and Web checks, including C5-7/8 and C12; no page-type exemption |
| Product with its own design system | Code or UI shows it's built on its own system, shadcn/ui, MUI, Element, Arco, TDesign, … | That system (tier ②); the table's library only as supplementary reference |

- Platform and design baseline per `platform-routing.md`. If they can't be determined, platform-specific findings are Hypotheses.
- Choose the web library by **main UI language**: navigation, buttons, and form labels mainly Chinese → Ant Design; mainly English → IBM Carbon. A little foreign text in content doesn't change this. Same as `platform-routing.md` → Design baseline.
- Native Mac apps are compared with Apple HIG components; Mac values and conventions in `platform-desktop.md` §11.3. Use appendix A (iOS) for the HIG component names, not its iOS sizes.
- Each core rule's main text holds the **【General】** checks (every platform), plus items tagged 【Web】 or several platforms. Single-platform comparisons (**【iOS】【Android】【Web·Chinese】【Web·English】**) are in **appendices A–D** at the end — read only the appendix for the platform selected in Step 4.
- **Core rules C1–C12:** checked for every component in the inventory (0.4). **Extended rules CX1–CX3:** checked as needed after the core rules.

### 0.2 How to "compare with the component library"

1. **Map first:** map each page element to its counterpart in the library (table 0.3). E.g. a centred confirmation pop-up maps to Ant's Modal on web and to an Alert on iOS.
2. **Then compare four things:**
   - Selection: should this component be used here at all;
   - Structure: are the component's expected parts all present;
   - States: are default, pressed, focus, selected, disabled, loading, error clear;
   - Consistency: do matched roles, states and densities follow the same variation rules (F6), rather than every instance having one look.
3. **Deviating from the library is not a defect.** Library practice is tier ③ convention. Confirm only when the deviation makes the component unrecognizable, causes mis-taps, hides its state, or creates in-page inconsistency; otherwise at most a Suggestion.
4. **Supplementary references:** when the selected library says nothing on a point, cite the other web library (Carbon for Chinese pages, Ant Design for English pages), shadcn/ui, W3C APG, or Nielsen's heuristics — also tier ③ (W3C APG accessibility requirements are tier ①). Label them "supplementary reference".


Appendix counts, positions, sizes and component combinations are library references. Except for verified applicable requirements, they do not override these decision limits. All same-kind comparisons use F6 role/state/density grouping.

Separate audit baseline from fix reference: the table chooses the audit baseline; Step 11 may select concrete examples matching product direction from `ui-component-reference.md` regardless of UI language, without changing that baseline.

### 0.3 Component mapping

| Rule | 【iOS】Apple HIG | 【Android】Material 3 | 【Web·Chinese】Ant Design | 【Web·English】IBM Carbon |
|---|---|---|---|---|
| C1 Buttons | Buttons | Buttons (filled, tonal, elevated, outlined, text), FAB | Button (primary, default, dashed, text, link) | Button (primary, secondary, tertiary, ghost, danger) |
| C2 States | Toggles, Segmented controls | Switch, Checkbox, Radio, Segmented buttons, Chips | Switch, Checkbox, Radio, Segmented | Toggle, Checkbox, Radio button, Content switcher |
| C3 Overlays | Sheets, Alerts, Action sheets, Popovers | Dialogs (basic, full-screen), Bottom sheets, Menus | Modal, Drawer, Popover, Popconfirm | Modal (passive, transactional, danger, acknowledgement, progress), Popover |
| C4 Feedback | No toast component; inline feedback, Alerts when needed | Snackbar | message, notification, Alert | Notification (inline, toast, actionable), Callout |
| C5 Forms | Text fields, Pickers, Pop-up buttons, Toggles | Text fields, Menus, Date pickers, Segmented buttons, Chips | Form, Input, Select, DatePicker, Switch, Checkbox, Radio | Text input, Dropdown, Combo box, Date picker, Toggle, Checkbox, Radio button |
| C6 Cards & lists | Lists and tables | Cards, Lists | Card, List | Tile, Structured list |
| C7 Navigation | Tab bars, Toolbars, Sidebars | Navigation bar, Navigation rail, Navigation drawer, Top app bar | Menu, Tabs, Breadcrumb | UI shell (header, side nav), Tabs, Breadcrumb |
| C8 Data tables | Lists and tables | No data-table component; use Lists and supplementary references | Table, Pagination | Data table, Pagination |
| C9 Charts | Charts | No chart component; use supplementary references | Use supplementary references (Carbon data visualization) | Data visualization |
| C10 Empty, loading, error | Progress indicators | Progress indicators | Empty, Skeleton, Spin, Result | Empty states, Skeleton, Loading |
| C11 Tags & badges | No standalone tag component; badges under Tab bars | Badges, Chips | Tag, Badge | Tag |
| C12 Component internals | All components (anatomy and spacing inside one control) | All components | All components | All components |

- **Unseen states** are Not checked; code branches support declared behaviour only. Create To verify findings for specific suspicions, not missing screenshots or unsuccessful keyword searches. Open native panels follow C5-7.

### 0.4 Component inventory (Step 5, before the rules)

Rules are run per component, not per page, so that no component is skipped because nothing about it caught the eye.

1. **List every component instance** on the captured screens, by type: button groups, icon buttons, tabs and segmented controls, inputs and text areas, dropdowns and comboboxes, date/time pickers, checkboxes, radios and switches, cards and list rows, tables, charts, tags and badges, overlays (dialogs, drawers, sheets, popovers, menus), toasts and alerts, navigation (top bar, side nav, tab bar, breadcrumb), empty/loading/error blocks.
2. **Add the system-default components** found in the Step 3 code sweep (`input-modes.md` §2), even when their open state was never captured.
3. **For each row, record:** page/block, actual instance range and count, observed or code-only states. Reuse screenshots, task logs and geometry evidence, retaining compared objects, references and evidence locations. Identify type/task role/part in this same record; resolve ambiguity with `component-glossary.md` and retain composite parent/child relationships. Check shell, text, icons, targets and state changes per instance using geometry-check coverage.
4. **Run the rule** for each row: all numbered checks of its C rule plus C12; compare states under `input-modes.md` §1.2. Record an issue short title, Pass, N/A or Not checked with a reason. Passed checks must also trace to actual inspected instances.
5. Reuse the inventory and evidence as the working attachment in `report-template.md`; the main report carries only a summary and link. Same-kind instances may share a row listing inspected locations and exceptions, but one representative cannot establish that all passed.

---

## Core rules (C1–C12)

### C1 Button hierarchy

Users must find the primary action at a glance and tell what is clickable.

- **【General】Check**
  1. **Competing action priorities:** an action group has a clear priority, but it is indistinguishable from or outweighed by secondary actions, obscuring the next step. Equally important or neutral choices may have equal emphasis.
  2. **Core button not prominent:** the core action remains obscured by surrounding information when position, spacing, size, weight and colour are considered together. Use F2/G9; enlarging the button is not a universal fix.
  3. **Buttons confused with non-buttons:** button styling shared with non-clickable tags, badges, or map markers; or non-clickable information styled as a button.
  4. **Inconsistent sizing rules:** same-role/variant buttons violate an established sizing rule. Compare under G5; allow label length, responsive sizing and justified variants rather than equal width everywhere.
  5. **Insufficient protection for destructive actions:** accidental activation risks/consequences lack effective confirmation, undo, preview or other safeguards. Judge risk and reversibility after checking existing paths; not every deletion requires confirmation.
  6. **Save far from the edit:** after editing, the user can't see the save or submit entry and must scroll back to the top or go a long way round (Fitts's law; Nielsen #7 flexibility and efficiency). Judge only distance and visibility; don't prescribe a position.
- **Platform comparisons:** see appendix A §C1 / B §C1 / C §C1 / D §C1.


**Affordance and hit area (reuse existing walkthroughs):** check four distinct aspects: (1) normal-state appearance, labels and context communicate the action; hover is supplementary; (2) authorized execution matches the cue; (3) actual hit area covers the expected target, including associated labels, transparent padding, overlays and child-action events; (4) adjacent targets avoid accidental activation. Keep object, action/measurement, result and limits in existing inventory/task notes. A DOM bounding box is not automatically a hit area, and a small visible icon does not establish a small target. Use only selected-platform sizes, spacing and exceptions; keyboard focus joins the accessibility display group. C6, F9 and P3 reuse this method.

### C2 States are distinguishable

Users must see: what is selected, whether it's clickable, whether changes are unsaved, whether something is in progress.

- **【General】Check**
  1. **Selected vs unselected indistinguishable:** tabs, filters, radios, checkboxes, "added / not added" toggles whose states barely differ or look identical.
  2. **Emphasis disrupts state recognition:** selection/active styling crowds content, causes unexplained movement or obscures task priorities. Disliking a thick border/colour alone goes to 7.2.
  3. **Enabled/disabled unclear:** combined colour, text, icons and interaction cues still mislead. Explain a disabled state when its reason is unclear and blocks progress; not every disabled control needs a separate tooltip.
  4. **Unsaved changes invisible:** editing lacks effective unsaved/saved status cues, suggesting changes are already saved. Clear text or other feedback can suffice; the button need not change colour or size.
  5. **In-progress invisible:** an asynchronous action has no perceptible processing feedback, or repeated interaction causes duplicate submission. Consider feedback inside and outside the button; an unchanged button alone is not a defect.
  6. **Unclear active conditions or recovery:** effective filters/sorting are unclear, or recovery remains difficult after checking clear, All, deselection and other existing paths. Report the actual barrier; clear-all is not universally required.
- **Platform comparisons:** see appendix A §C2 / B §C2.
- **Basis:** ② in-page comparison; Nielsen #1 (visibility of system status); colour-only state violates ① WCAG 1.4.1; low-contrast state indicators violate ① WCAG 1.4.11.
- **How to verify:** compare the same instance before/after or comparable states on one screen under `input-modes.md` §1.2. Reuse actions, evidence and actual results in task logs; notice unexplained layout jumps. Simultaneous states establish static distinguishability only. Transitions, saving and duplicate-submission prevention require execution or a recording; unexecuted cases without clues are Not checked; only specific suspicions with missing evidence are To verify. Keyboard/screen-reader issues join the accessibility display group.


Use F7/WA3 for colour and non-text cues with the same evidence; a colour change alone does not prove state clarity.

### C3 Overlay selection and structure

The wrong kind of dialog, sheet, or drawer leaves content that doesn't fit, no way out, or an interrupted user.

- **【General】Check**
  1. **Wrong type**
     - Browsing content is constrained by an overlay, making necessary information inaccessible or return difficult; compare more space, restructuring or another container under IC;
     - A trivial message in a dialog that must be closed manually;
     - A complex flow makes needed content/actions inaccessible or return paths unclear within the dialog;
     - An overlay with no real information or action.
     - **Doesn't count:** a side drawer for viewing or previewing details, or filtering; inserting a temporary sub-task into the current task.
     - **Task fit:** reuse Step 6 IC1–IC8 analysis of the task, visible context, frequency and device; add only component structure and visible issues here, without another walkthrough. Report the root cause once.
  2. **Exit path:** check a discoverable, effective exit that preserves necessary input for the container and its read-only, immediate-effect or explicit-submit semantics. Buttons, back navigation or applicable gestures may work; inspect existing paths first. Report occlusion or unjustified same-role inconsistency, not the absence of a fixed Cancel button.
  3. **Unclear purpose/name:** title or context fails to explain the overlay purpose. Check programmatic accessible naming separately under item 6; no separate visible heading does not establish a missing accessible name.
  4. **Wrong order:** global risks are not visible in time for the decision, or local warnings are separated from their fields/objects and easily missed; assess association and timing rather than requiring placement below the title; an entry pointing to itself, or duplicated titles or statuses inside the overlay.
  5. **Overlay on overlay:** opening a new overlay from an overlay; after closing, users don't know where they are.
  6. **Not usable by keyboard or screen reader (code or browser only):** no accessible name; focus doesn't move into the overlay on open, or Tab escapes it; Esc doesn't close it; focus doesn't return to the trigger on close (① WCAG 4.1.2, 2.4.3; W3C APG modal dialog).
- **Selection reference:** compare task conditions and candidate containers in `interaction-containers.md` §2; do not replace an effective container merely for its name, device or baseline example.
- **Platform comparisons:** see appendix A §C3 / B §C3 / C §C3 / D §C3.
- **【Web】** The close button is usually top-right (convention).
- **Phone container adaptation:** inspect available space, occlusion, reach and dismissal. Centred or anchored placement alone is not a defect. Reuse IC5 task assessment rather than another review pass.
- **Decision:** Proven occlusion or task barriers are Issues; keyboard/screen-reader subitems belong to the accessibility display group. In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings.

### C4 Feedback messages

Messages need the right type, the right position, and strength matching importance.

- **【General】Check**
  1. **Feedback does not fit the task:** important information disappears with no way to retrieve it, minor results interrupt work, or required choices and consequences are unclear. Use a modal dialog when a response is necessary before continuing.
  2. **Feedback is missed or obstructs work:** place it near its object or the user’s natural focus, visible in time and clear of essential content and next actions.
  3. **Strength mismatch:** success messages in large heavy colour; warning and success look alike (report under F7).
  4. **Competing message actions:** multiple actions obscure the result or next step, or impede the task. Judge action relationships and available space, not the presence of more than one button alone.
- **Platform comparisons:** see appendix A §C4 / B §C4 / C §C4 / D §C4.
- **Decision:** Items 1–4 with observable barriers are Issues; a preferred alternative layout without a barrier is a Suggestion.

### C5 Form controls

Inputs, dropdowns, and date pickers should belong to the page's design, be well chosen, and show clear states.

- **【General】Check**
  1. **Focus-state problems:** a focus ring far too thick, or overflowing and covering adjacent labels and text. Never remove focus states for looks (① WCAG 2.4.7).
  2. **Insufficient labels or purpose cues:** after typing removes the placeholder, users cannot identify the input purpose from persistent or available-on-request labels/instructions and clear context; inconsistent required markers; helper text far from its field. Check visible purpose cues separately from the programmatic name/association. A missing separate always-visible text label is not sufficient to fail a control, and `aria-label` does not replace needed cues for sighted users. For search and message composition, inspect before typing, after typing and after blur. Placeholder-only inputs without other sufficient instructions still fail.
  3. **Error identification/association insufficient:** colour alone replaces text, or errors cannot be linked to their fields. Labels, helper text and borders need not all turn red; clear local/summary errors linked to fields can suffice.
  4. **Poor control choice**
     - Options are hard to compare, find or select. Side-by-side choices aid comparison, dropdowns save space and search aids lookup; choose by task, not a fixed option count.
     - Commit timing contradicts the control’s cue. Prefer switches for immediate settings and checkboxes for choices submitted later; preserve business commit timing and adjust the control or explanation first.
  5. **Field width impairs recognition/editing:** content is hard to read, expected length is misleading or same-variant fields change without reason. Preserve grid alignment, expected length and responsive constraints; a short value in a wide field alone is not a defect.
  6. **Unclear segmented-control relationships:** arrangement, selection cues or mixed commands obscure choice meaning. Compare platform/project variants; equal width, filling the container and text-only/icon-only presentation are not universal requirements.
  7. **System-default pop-up panels that clash with the page** 【Web, including landing pages】: dropdown lists, date/time pickers, colour pickers, autocomplete lists or tooltips retain browser-default styling (native `<select>`, `<input type="date">` and similar, `<datalist>`, `title` tooltips, `alert/confirm/prompt`) that visibly conflicts with the page's typography, colours, borders/radii or spacing density. Styling the closed control does not mean the open panel is adapted: inspect both and identify the specific mismatch and in-page reference. Judge in-page consistency; form-heavy or mobile use does not exempt this check.
     - **Evidence:** code identifies native implementation and author styling, not the open appearance from `<select>` alone. For closed controls, measure native indicator spacing in original screenshot pixels and compare with the content edges under G3. Obtain the open state in the target environment; browser captures may omit system overlays, so use available system screenshots/recordings. Record missing open views as Not checked; only specific style-clash clues without sufficient evidence remain To verify; also check support for custom picker styling.
     - **Doesn't count:** a coherent native or minimal control style throughout the page; calling a design minimal does not excuse a visible clash. In real iOS and Android apps, review system pickers and menus as platform components (appendix A / B §C5). This rule applies to web pages and web prototypes, including prototypes that imitate phone apps.
  8. **Open panels and selection feedback:** inspect dropdowns, combo boxes and multiselects using states already collected in 3.1/3.2; reuse screenshots and walkthrough records.
     - **Placement and visibility:** the panel is clearly associated with its trigger and is not cropped by the viewport, container or overlays. Long lists indicate and allow access to further options. Reuse F5, F12 and C12; spacing and row height follow F4 and C6/G5 without new size thresholds.
     - **Options and displayed values:** clickable areas match row appearance; selected options are distinguishable from hover/focus, and choosing an option correctly updates the field or selected tags. Judge the expected single-select, multiselect or combo-box behaviour; do not require multiselects to close after each selection.
     - **Dismissal and continuity:** within read-only limits, observe closing, reopening and continuing selection for accidental dismissals, lost selections or repeated searching from the start. Outside-click dismissal is not a defect by itself; retaining temporary queries or scroll position is not universally required. Static screenshots cannot establish these behaviours; unexecuted cases are Not checked, with To verify reserved for specific suspicious clues. Keyboard/screen-reader issues join the accessibility display group.
- **Platform comparisons:** see appendix A §C5 / B §C5 / C §C5 / D §C5.
- **Decision:** Evidenced occlusion, error association, purpose confusion and observed native-panel style mismatch are Issues. Label-layout preferences alone are Suggestions. Unseen input/expanded states are Not checked; specific suspicions are To verify. Focus and screen-reader findings join the accessibility display group. In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings.

### C6 Cards and lists

Same-kind cards should look the same, card structure and hierarchy should be clear, and the clickable area should match the appearance.

- **【General】Check**
  1. **Unjustified card structure changes:** match role/state/content under F6; field order or action placement disrupts scanning/comparison. Optional fields, content types and emphasis variants do not automatically fail.
  2. **Unclear internal relationships:** content/action association or scanning is impaired; not every card requires a distinct header/body/footer or dividers.
  3. **Unclear hierarchy inside cards:** combined emphasis of titles, key values, descriptions, metadata and actions does not fit the current task. Report under F2/G9 at the specific card; do not require prices to lead or every dimension to decrease together.
  4. **Affordance and actual hit area disagree:** separate appearance, behaviour and target checks under C1. Partial hover styling does not establish a partial hit area; test the card action and child buttons separately.
  5. **Metric cards (dashboards):** icons, values, and sparklines in a row of metric cards not aligned; decimals and units inconsistent (report under F5, F11).
  6. **Insufficient list-row height or space:** inspect single-line, multi-line and action-bearing items for edge crowding, compression or overlap. Row height should accommodate text line height and vertical padding, with room for icons, badges and actions. Use consistent rules within a density variant and allow wrapped rows to grow; do not force all rows to equal height. Route clipping to F12 and target size to platform rules without duplicate findings.
- **【iOS】HIG Lists and tables; 【Android】M3 Cards, Lists; 【Web·Chinese】Ant Card, List; 【Web·English】Carbon Tile, Structured list:** use the library's default structure as reference for items 1 and 2.
- **Basis:** ② in-page consistency; Nielsen #4.

### C7 Navigation

Users must know where they are, navigation indicators must not mislead, and navigation patterns must fit the platform.

- **【General】Check**
  1. **Unclear current location:** the active location in one navigation level is ambiguous or fails to update. Highlighting parent and child together may legitimately communicate hierarchy.
  2. **Inconsistent or misleading indicators:** the selected indicator looks different on different items, or looks like an "unread" or "new" dot.
  3. **Duplicate entries confuse:** presentation implies different outcomes or crowds task space. Global/local navigation and repeated long-page actions can coexist; pure template redundancy goes to 7.1.
  4. **Horizontal overflow with no hint:** tab or filter bars wider than the screen with no fade, cut-off item, or arrow at the edge, so users don't know they can scroll (Nielsen #6 recognition over recall).
  5. **Entries disappear at some widths (needs code or screenshots at several widths):** at intermediate widths such as tablets or narrow windows, navigation entries are hidden with no alternative (whole-frame adaptation goes under P8).
- **Platform comparisons:** see appendix A §C7 / B §C7.
- **【Web·Chinese】Ant Menu, Tabs, Breadcrumb; 【Web·English】Carbon UI shell, Tabs, Breadcrumb:** judge by 【General】.
- **Main-section navigation:** verify discoverable destinations and current-location cues for the platform/window. Bottom bars, sidebars or other effective navigation depend on context; absence of a bottom bar alone does not fail.

### C8 Data tables

In admin tools and dashboards the table is the main content; how orderly and scannable it is decides the page's quality.

- **【General】Check**
  1. **Column alignment:** compare headers/content by reading direction, field type and F5. Keep correspondence clear without forcing RTL text left.
  2. **Unclear sorting/pagination relationships:** sortable cues obscure the active direction, or pagination/counts are hard to associate with/reach from the table. Multiple sort icons or non-bottom pagination alone are not defects.
  3. **Too many toolbar actions:** many actions in the table toolbar with no overflow.
  4. **Inconsistent row density rules:** unjustified padding differences for comparable content/density. Wrapped/expanded rows and distinct headers may have different heights; reuse C6-6/G5.
- **Wide tables on narrow screens:** local horizontal scrolling can preserve necessary two-dimensional comparison. Check scrolling cues, row/column association, headers/key fields and reachable actions. Lists/cards are contextual alternatives, not mandatory replacements.
- **Platform comparisons:** see appendix C §C8 / D §C8.
- **From a screenshot:** yes. Header and cell text size and contrast go under F1, F3.

### C9 Charts

A wrongly drawn chart makes users misread the data.

- **【General】Check**
  1. **Truncated value axis:** bar or area charts whose value axis doesn't start at 0, making small differences look large. Line and scatter charts may start elsewhere.
  2. **Inconsistent comparison basis:** bars compared side by side represent periods of different lengths; time-axis intervals change because data is missing.
  3. **Unclear labelling:** axes or values without units or descriptions; multiple series without a legend, or series colours hard to tell apart.
  4. **Title and content out of sync:** after switching metrics, the chart title, units, or axes still show the previous ones.
- **Platform comparisons:** see appendix A §C9 / D §C9.
- **【Android】【Web·Chinese】:** no corresponding component guidance; use the Carbon basis below as supplementary reference; the HIG principles above also serve as general tier ③ reference.
- **Basis:** ③ Carbon data visualization: bar-chart value axes should start at 0; a truncated Y axis distorts perception and makes small differences look significant; don't change time-axis intervals to accommodate missing data; label charts and axes with clear descriptions and metrics. Colour-only series violate ① WCAG 1.4.1.
- **From a screenshot:** axis origin, legend, and units yes; comparison-basis problems usually need code or data — Hypothesis from screenshots.

### C10 Empty, loading, error states

AI-generated pages usually show only the "full of data" state; the others need a dedicated check.

- **【General】Check**
  1. **Empty state is a dead end:** users cannot understand why a list, table or search is empty and cannot find a usable next step or recovery path. Apply “Existing-path check before an absence claim” in `evidence-and-severity.md`, checking relevant existing clear-search, All, back or retry routes, not only the empty panel.
  2. **Insufficient explanation or recovery:** evaluate whether the current task makes the reason understandable and the next step discoverable, not whether a fixed inventory of title, description, image and button is present. If an existing discoverable route works, do not require another button or repeated instructions in the empty panel; images and separate buttons are optional. Distinguish first use, filtered zero results and errors; a small nonzero result set is not an empty state.
  3. **Three kinds of empty not distinguished:** first use (no data yet), no results after an action (search found nothing), and error (no permission, failed to load) all show the same text.
  4. **Insufficient loading feedback/stability:** waiting lacks understandable cues or the layout shifts without reason, established from sequential evidence. Choose skeleton/progress/spinner by task rather than failing every non-skeleton loader.
  5. **Error state with no way forward:** load failures show an error with no retry or alternative.
- **Compare with:** 【iOS】【Android】Progress indicators; 【Web·Chinese】Ant Empty, Skeleton, Spin, Result; 【Web·English】Carbon Empty states, Skeleton, Loading (the basis below comes from Carbon).
- **Basis:** ③ Carbon empty states: explain why there is no data, explain clearly how to fill the area, don't lead users into a dead end; ③ Carbon data table: when extra load time is expected, use a skeleton rather than a spinner; Nielsen #9 (help users recognize, diagnose, and recover from errors).
- **From a screenshot:** judge observed states; unavailable states are Not checked, with To verify reserved for concrete suspicious clues. Code confirms branch implementation, not successful runtime behaviour.

### C11 Tags, badges, and status indicators

Tags and badges are many and small; when their styling is messy the page looks cluttered, and when misused they cause misreading.

- **【General】Check**
  1. **Inconsistent tags of one kind:** tags with the same meaning (status, priority, category, announcement type) differ in size, colour, or shape on the page (② in-page consistency).
  2. **Repeated status causes interference:** report duplication that implies two events, adds needless scanning or crowds content. Helpful text/icon redundancy may remain; pure template repetition goes to 7.1.
  3. **Status tag far from its object:** a status tag on its own line or far from the title, so you can't tell what it belongs to (③ Gestalt proximity). Fixes usually put it on the title row, but any position works as long as ownership is clear.
  4. **Misused badges and dots:** dots or number badges used as decoration, or looking like the navigation's selected indicator, suggesting unread messages or the wrong current location.
- **Platform comparisons:** see appendix A §C11 / B §C11 / C §C11 / D §C11.
- **From a screenshot:** all items. Tags too small or too light go under F1, F3.

### C12 Component internals

How the parts inside one control sit together: the icon, the text, the indicator, the padding. Problems here are small one by one, but they repeat on every instance and make the whole page look unfinished. Check them in the geometry check (`geometry-check.md`, G2, G3, G5, G7).

- **【General】Check**
  1. **Unbalanced icon and text placement:** the icon-and-label group is off its intended centre, or its internal baselines/optical balance are wrong. Use F5 to distinguish geometric centring from optical alignment.
  2. **Indicator outside or off its control:** a dropdown arrow, chevron, clear button, checkmark, badge, or counter overlaps the control's edge, sticks out of it, or sits in a different place on same-kind controls.
  3. **Icon–label gap off:** the gap between an icon and its label is clearly larger than gaps elsewhere in the same control, so the icon reads as a separate element; or icon and text touch.
  4. **Padding and content placement off:** corresponding space differs without reason across same-role controls, content crowds an edge, or an intended centred group is displaced. Asymmetry for icon slots, indentation, or optical correction is not a defect.
  5. **Icon size out of proportion:** perceived icon size is out of balance with adjacent text or same-role icons; first exclude reasonable size corrections for irregular contours.
  6. **Hover, selected, or pressed fill without padding:** the highlight runs right up to the text or edge, or covers only part of the item.
  7. **Selection marks drawn inconsistently:** checkmarks, radio dots, done ticks, and toggle knobs differ in style between instances or don't match the page's icon style.
- **Platform comparisons:** each library's component anatomy (HIG, M3, Ant, Carbon) is the tier ③ reference; same-kind instances on the page (tier ②) come first.
- **Basis:** ② in-page comparison; ③ component anatomy of the selected design baseline; Gestalt proximity for item 3.
- **Screenshot/code boundary:** record visible relationships and estimates under `geometry-check.md` §3. Code confirms padding/alignment declarations or implementation differences only; visible displacement still needs matching imagery or runtime measurement.
- **Exclude:** standalone icons outside a component go under F9; page-level alignment goes under F5.

---


This is an internal-structure inspection entry, not another foundation-rule pass: spacing causes go to F4, alignment to F5, same-role style to F6 and icons to F9. Retain C12 for component anatomy/association issues; reuse geometry evidence and preserve all locations.

## Appendix: platform comparisons

Read only the section for the platform selected in Step 4. Each entry belongs to the core rule of the same ID; its Issue/Suggestion decision follows that rule.

### A. 【iOS】Apple HIG

#### A §C1 Button hierarchy
- **【iOS】Compare with HIG Buttons, Alerts**
  - One or two prominent buttons is a platform reference pattern. Within the same action group, compare style, size, position and spacing against task priority; count alone is not a defect.
  - Keep dangerous entry points on the main page from competing or being confused with frequent safe actions. A dedicated destructive confirmation may emphasize that action, with clear target and consequences; assess risk, recoverability and existing safeguards.
  - Use the selected platform and component variant for alert action order, checking reading direction, action roles and established consistency; do not impose one horizontal or vertical order on every group.
  - When a sheet provides Cancel/Done actions, arrange them by the selected navigation-bar variant and reading direction; their necessity follows C3 and commit semantics.
#### A §C2 States are distinguishable
- **【iOS】Compare with HIG Toggles**
  - The two states must differ clearly, not by colour alone.
#### A §C3 Overlay selection and structure
- **【iOS】Compare with HIG Sheets, Alerts, Action sheets**
  - Sheets support scoped tasks closely related to the current context; assess space, navigation and context under IC1–IC8.
  - Only one sheet over the main interface at a time; resizable sheets have a grabber and support swipe-down to dismiss.
  - Use alerts sparingly: not for information that needs no action; common undoable actions usually need no additional alert; first assess risk and existing undo or misactivation safeguards, rather than equating reversibility with no risk.
  - For several choices related to an action the person initiated, use an action sheet, not an alert.
  - Alerts have at most three buttons; the title says what happened, not just "Error".
#### A §C4 Feedback messages
- **【iOS】Compare with HIG Alerts**
  - iOS has no system toast. For information only, don't interrupt with an alert; show unobtrusive feedback in context.
#### A §C5 Form controls
- **【iOS】Compare with HIG Pickers, Toggles**
  - Prefer system-picker patterns in native apps. Keep the field and selection clearly related, with task continuity after dismissal or return; use C5 for control choice.
#### A §C7 Navigation
- **【iOS】Compare with HIG Tab bars**
  - Tab bars navigate between top-level sections, not for actions; actions on the current content go in a toolbar.
  - Keep the tab bar visible when switching sections; don't hide or disable tabs; if a section is temporarily empty, explain why.
  - Make destinations readily identifiable; prefer icons with short labels, especially for unfamiliar or ambiguous symbols.
  - Badges only for important information that needs attention.
#### A §C9 Charts
- **【iOS】Compare with HIG Charts, Charting data**
  - Prefer common chart types (bar, line); novel forms must teach users how to read them.
  - Don't overload a chart; let users expand for detail.
  - Use titles, subtitles, and annotations to point out what matters most.
  - Charts with similar purposes keep the same type and style; multiple charts of the same data use consistent types, colours, annotations, and descriptions.
#### A §C11 Tags, badges, and status indicators
- **【iOS】Compare with HIG Tab bars:** badges only for important information that needs attention.

### B. 【Android】Material 3

#### B §C1 Button hierarchy
- **【Android】Compare with M3 Buttons**
  - Emphasis from high to low: filled for the final action that completes a flow (Save, Confirm); tonal between filled and outlined; outlined for important but non-primary actions; text for the lowest priority, especially among several options.
  - Report under this rule when emphasis doesn't match the action's importance.
#### B §C2 States are distinguishable
- **【Android】【Web】:** judge by 【General】, using the library's default state styles as reference.
#### B §C3 Overlay selection and structure
- **【Android】Compare with M3 Dialogs, Bottom sheets**
  - Dialogs interrupt and should be used sparingly. Basic dialogs support urgent information, quick choices and confirmations; assess the actual container under IC1–IC8.
  - Bottom sheets mainly on mobile, as an alternative to menus or simple dialogs; on large screens prefer other approaches.
#### B §C4 Feedback messages
- **【Android】Compare with M3 Snackbar**
  - Snackbars provide brief feedback; assess placement, persistence and required actions under C4.
#### B §C5 Form controls
- **【Android】Compare with M3 Segmented buttons, Chips**
  - Segmented buttons aid side-by-side comparison; chips suit combinable choices. Use C5 to check selection meaning and efficiency.
#### B §C7 Navigation
- **【Android】Compare with M3 Navigation bar**
  - 3–5 destinations. With 3, show icons and labels for all; with 4–5, show icon and label for the selected item and preferably labels for the rest.
#### B §C11 Tags, badges, and status indicators
- **【Android】Compare with M3 Badges, Chips:** judge by 【General】.

### C. 【Web·Chinese】Ant Design

#### C §C1 Button hierarchy
- **【Web·Chinese】Compare with Ant Button**
  - A primary button expresses a clear priority. Emphasizing one main action per group is a default reference; equally important or neutral choices may receive equal emphasis. Assess actual competition under C1.
  - Default button for a set of actions without hierarchy; text button for the most minor actions; link button to navigate elsewhere.
#### C §C3 Overlay selection and structure
- **【Web·Chinese】Compare with Ant Modal, Drawer, Popconfirm**
  - Modal: when users must handle something without leaving the page and breaking their workflow.
  - Drawer: an on-demand supplementary panel, or a temporary task inserted into the current flow.
  - Popconfirm: confirmation next to the target element, lighter than a centred confirmation modal. Use it when a light confirmation is enough.
#### C §C4 Feedback messages
- **【Web·Chinese】Compare with Ant message, notification, Alert**
  - Use message for brief results, notification for fuller notices and Alert for inline guidance; apply C4 to placement and duration.
#### C §C5 Form controls
- **【Web·Chinese】Compare with Ant Select, DatePicker, Segmented, Switch**
  - Segmented shows several options and selects one; the related area's content changes on switching.
#### C §C8 Data tables
- **【Web·Chinese】Compare with Ant Table, Pagination:** where Ant says nothing, use the Carbon items below as supplementary reference.
#### C §C11 Tags, badges, and status indicators
- **【Web·Chinese】Compare with Ant Tag, Badge:** badges usually sit at the top right of a notification icon or avatar, showing the number of items needing attention.

### D. 【Web·English】IBM Carbon

#### D §C1 Button hierarchy
- **【Web·English】Compare with Carbon Button**
  - Treat Carbon primary/secondary combinations as selected-variant references, assessed by task roles within one action group. Do not require one primary for the entire page or a primary beside every secondary. Ghost conveys lower emphasis; danger conveys destructive semantics.
  - Group actions that should be considered together. Compare sizes and arrangement for the same role and size tier, allowing content length, responsive layout and justified variants; count, unequal widths or differing sizes alone do not establish a defect.
  - Use the selected Carbon variant as a reference for modal-footer order, checking reading direction, action roles and project consistency rather than treating left/right position as the hierarchy test.
#### D §C3 Overlay selection and structure
- **【Web·English】Compare with Carbon Modal**
  - Modals for urgent information related to the current work, information needed to continue, or confirming a decision. Use sparingly.
  - Non-critical information may use a toast or inline notification; change containers only for evidenced space, navigation or context barriers under IC1–IC8.
  - Choose the modal type by purpose: passive (no actions), transactional (cancel + primary), danger (destructive or irreversible), acknowledgement (only "OK"), progress (several steps before it can close).
  - Titles are short verb phrases naming the task; a modal opened by a button may reuse the button text. The top-right close button closes without submitting data.
#### D §C4 Feedback messages
- **【Web·English】Compare with Carbon Notification, Callout**
  - Choose inline notifications, toasts or callouts by task. Use C4 for placement, dismissal and duration, and F7 for semantic colours within the project system.
#### D §C5 Form controls
- **【Web·English】Compare with Carbon Text input, Dropdown, Date picker**
  - Field labels, error messages, and helper text use label-01 and helper-text-01 (12 / 16); that size is not for body text; size problems go under F1.
#### D §C8 Data tables
- **【Web·English】Compare with Carbon Data table, Pagination**
  - Use the selected Carbon table variant as a reference; distinguish sortability from the active sort direction, without relying on hover alone for necessary action cues.
  - Pagination must clearly belong to its table and remain reachable at target widths; bottom placement is not mandatory.
  - Use toolbar action counts only as an organization reference; assess frequency, task relationships and actual crowding, without a hard limit of five.
  - Compare row heights within the same density and content role; headers, multiline and expanded rows may have justified different heights under C8.
  - Select loading feedback by wait duration, known structure and task continuity; skeletons and progress indicators are both options, not form-based pass/fail criteria.
#### D §C9 Charts
- **【Web·English】Compare with Carbon Data visualization:** see Basis.
#### D §C11 Tags, badges, and status indicators
- **【Web·English】Compare with Carbon Tag:** judge by 【General】.

---

## Extended rules (check as needed)

| ID | Component | Check | Basis | Finding type |
|---|---|---|---|---|
| CX1 | Buttons | Four or more side-by-side actions in one place with no hierarchy and no overflow | ③ Ant: with more than 3 actions, put the rest in a dropdown | Suggestion |
| CX2 | Buttons | Button text doesn't say what happens on click; one action named with different words; dialog buttons say "OK" without saying what they do | ③ Carbon: verb + noun; ③ Apple HIG Alerts: avoid "OK" except for purely informational alerts | Suggestion for wording preferences; Issue for unclear meaning or unjustified inconsistent wording |
| CX3 | Tables | In batch-selection mode, per-row actions remain clickable | ③ Carbon data table | Issue |

---

Some items draw on shadcn/ui conventions (MIT License, Copyright (c) 2023 shadcn), restated in our own words.

Sources and full attribution for this file: `standards.md` → Sources by file. Not needed during a review.
