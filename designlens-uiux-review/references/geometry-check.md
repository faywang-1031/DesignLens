# Screenshot Geometry Check

Use in Step 5 to inspect grids and geometry: view the whole page, then enlarge blocks to compare alignment, spacing, sizes and local hierarchy. Reuse 3.3 code notes to verify suspicions; reconstructing a complete grid is not a prerequisite.

The check uses no new rules. Every finding is reported under the foundation, component, or page rule it breaks; this file only says **how to look**.

---

## 1. Prepare the images

1. **Retain a full-page screenshot for every in-scope page and state.** On Web use `fullPage:true` and record width, theme and capture scale; enlarged details are supplementary. Cover native or internal scrolling regions with consecutive images under `native-capture.md`. Missing or unverified views remain coverage gaps.
2. **Cut each screenshot into blocks** and zoom in:
   - **Web:** open original-scale crops from the review page. Thumbnails are for navigation.
   - **User screenshots:** `node scripts/capture_flow.mjs --tile-image <file.png> <out-dir>` cuts and enlarges them.
   - **Can't run scripts:** look at the screenshot region by region and say in the report that blocks were not enlarged.
   - **Native app screenshots** are in physical pixels at the device scale (e.g. iPhone 15 = 3): use `--tile-image` with `--scale 1`, since they are already sharp. Record the device scale (`native-capture.md`).
3. **Use natural blocks:**
   - header and navigation;
   - each section or card group;
   - each card;
   - each form;
   - each table;
   - each overlay;
   - the bottom bar.

   Check overlays and states as separately as default screens.

## 2. What to compare in each block

Inspect grid relationships through the geometry comparisons below: use content edges, gutters and module start/end lines to judge alignment, spacing and reading order. Compare with project grid specifications when available; otherwise use repeated same-role structures as references.

Screenshots establish visible relationships. Consult existing code notes only when column counts, spans or breakpoints need verification. Do not guess hidden structure or impose fixed column counts or 8px; allow justified local grids, full-bleed layouts and optical correction.

| # | Check | How to look | Report under |
|---|---|---|---|
| G1 | **Shared lines and grids** | Compare module starts, ends, spans and gaps within the same layout relationship. Distinguish container bounds from content edges after padding. Vertical reference lines guide reading starts; horizontal lines compare corresponding titles, images and actions. With different sizes or wrapping, compare roles and baselines rather than forcing boxes flush. | F5-1, F5-2, C6-5, P9 |
| G2 | **Centres and optical balance** | Within buttons, inputs, tabs, and navigation, check the icon-and-label group against its content area, then the parts against each other. Trace connectors and indicators to their targets. Compare the line axis or endpoint with the intended anchor in the same coordinate system. Use original pixels or rendered styles for pseudo-elements and background graphics. Judge irregular shapes by visual weight and negative space, allowing optical correction. | F5-3, F5-4, F9, C12-1 |
| G3 | **Padding and content position** | Compare cards, buttons and list items of the same role, size and density for padding, edge crowding and displacement. Measure visible text and icon insets on both sides in original screenshot pixels and compare with the content edges. Check whether leading or trailing icons intrude into reserved padding. With code, check F4-6 padding/margin/gap and tokens; for an 8-point scale check its steps and justified exceptions. Compare side balance only where centring is intended; allow icon reserves, indentation and optical correction. Inspect available hover/selection fills for adequate space. | F4-2, F4-3, F4-6, C6-1, C12-4, C12-6 |
| G4 | **Group and paragraph spacing** | Where spacing carries grouping, compare each label with its own and adjacent controls, each heading with its content and the preceding paragraph, and gaps within a multiline list item with the next item; also check group/module separation. Do not flag equal gaps when borders, fills or indentation already clarify ownership. Reuse F8 line-height and paragraph-spacing checks. | F4-1, F8, P4 |
| G5 | **Same-role sizes and list-row height** | Do same-role buttons, inputs, labels and avatars follow a consistent size rule? Check each list-row type for text line height, vertical padding and action space, allowing growth for wrapping. Compare equal widths, heights or distribution only where required by structure. Compare irregular icons optically, allowing correction. | C1-4, C5-5, C5-6, C6-6, F6, F9 |
| G6 | **Clipping and overflow** | Does clipping remove information needed to understand content, charts or images? Can truncated text be obtained in full? Does overflow obscure content/actions, and is focus still discernible? Preserve intentional crops, bleed layouts and harmless shadow clipping; an overflow declaration alone is not a defect. | F12, C9 |
| G7 | **Indicator placement** | Do arrows, clear buttons, badges, checkmarks, and counters belong to the right control, on the intended side, with a consistent edge or centre relationship across same-role instances? Do not move all icons after text. | C12-2, F5-1, F5-2, F5-4 |
| G8 | **Margins and full-bleed** | At the same container and target width, compare corresponding margins, nested origins and full-bleed extents. Under F10, check whether width constraints fit the content and intended centring matches rendering. Allow justified local differences and reuse P8 width checks rather than repeating the walkthrough. | F10, P8 |
| G9 | **Local information/action hierarchy** | In cards, dialogs, forms, action bars and success/error messages, compare task-priority order with actual visual order. Judge combined size, weight, colour, position and spacing at normal scale, then enlarge to locate causes; check feedback association with the action/object. Equally important choices may have equal emphasis; dimensions need not all decrease. | F1, F2, C1, C4, C6-3 |

**Across blocks and pages:** reuse F6 role/state/density grouping. Page and dialog buttons may have valid variants; identical appearance is not required.

## 3. Reading distances

- **Compare first, then estimate.** Most findings need only a comparison: "the button text sits higher than the icon", "the card's bottom padding is about twice its top padding". Add a distance only when it makes the difference clearer.
- **Units:** distances read off the image are screenshot pixels. Write **"about N screenshot px"**. When the capture scale is known (your own capture, or the user states the device scale), you may add **"about N CSS px"** (or pt / dp): divide by the scale factor, still marked "about". For native apps, divide by the device scale for pt (iOS) or dp (Android).
- **Ignore anti-aliasing:** differences of one or two screenshot pixels are not findings. Report a difference only when it is visible at normal zoom, or is part of a consistent pattern (every card in the list).
- **Screenshot estimates are not Measured.** Use DOM/runtime tools to verify actual boxes or padding as Measured. Source-only values are Code declarations, not actual geometry. Reuse measurements per instance.

## 4. Writing a geometry finding

Each finding states:
1. **Where:** page, state, block, and the elements compared.
2. **What differs:** in plain words, with "about N" if useful.
3. **Evidence label:** distinguish Observed (screenshot), runtime Measured and Code declaration.
4. **Classification:** trace to the F / C / P rule above and keep the finding topic path; do not display a per-finding basis-tier field.
5. **Fix:** reuse an existing instance only when it is correct, fits the overall direction and solves the problem. Otherwise propose a better layout relationship; label new values as design proposals.

Example: *“Order card, payment-complete screen: the item count sits above the baseline it should share with the price. Observed (screenshot); UI规范 → Visual and content expression → Layout, grouping and density. Fix: align the item count and price to a shared text baseline.”*

**Decision:** located inconsistency, misreading, misactivation or missed information is an Issue; pure aesthetic preference is a Suggestion.

## 5. Coverage

Reuse existing component and coverage notes as the working attachment in `report-template.md`. For each in-scope page, state and natural block, retain specific compared objects, reference, existing image crop or actual measurement location, and conclusion. Passed checks must also be traceable; mark inapplicable comparisons N/A and missing states, clear images or required scale as Not checked with a reason. “All blocks checked” alone is not completion.

**Component evidence** Inventory every instance per page, viewport and state. Inspect the page, then enlarge original-scale blocks and inspect every repeated item. Compare shell/content edges, baselines, icon centres, peer gaps and targets across applicable selected, populated, expanded and error states and narrow/wide layouts. Record peer or token, actual value, delta, location and effect. Exclude intended optical shifts, rounding and different hierarchies. No universal tolerance.
The plan calls `measureRendered` per viewport. Extend selectors, parts, scrolling and states in the plan. Check pixel insets and SVG per instance including passes. Paths are N/A without SVG and unavailable for screenshots. Crop notes use document coordinates, JSON boxes use viewport coordinates. Δ is the line axis minus a nearby centre in CSS px. Verify the relationship visually.

Confirm grouping and references visually. Crop notes show in-flow child spacing, with full details in JSON `groups`. Offsets are object minus reference, positive right on X and down on Y. SVG centres use bounding boxes. Check optical balance visually. Proximity or a nonzero offset alone cannot establish a defect.
pixels estimates horizontal foreground insets in CSS px from the middle half of each control. Check original pixels for occlusion, complex backgrounds and uncovered areas. svg reports viewBox, shape bounds and transformed centre offsets from the frame excluding strokes. Check missing evidence against original images or source, otherwise mark unchecked. Compare gaps only along the relevant peer axis. Verify baselines separately. Use `candidates` as leads. Thresholds only filter noise.

Reconcile total = checked + unchecked + N/A by instance and state. Verify whether missing parts are required. Reveal hidden, collapsed or virtualized instances or record unchecked. Compare matches with the inventory. Disclose unknown totals and limit coverage claims.

Repeated structures may share a record that lists inspected locations and exceptions. Grouped reporting does not replace per-instance inspection; do not mechanically fill G1–G9 for every block. The main report keeps only a coverage summary, unchecked items and an attachment link, without a new registry step.
