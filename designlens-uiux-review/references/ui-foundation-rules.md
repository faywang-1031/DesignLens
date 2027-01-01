# UI Foundation Rules (F1–F12)

Layer 1 of the Step 5 objective UI audit: type size, emphasis, contrast, spacing, alignment, consistency, colour, readability, icons, content width, number formats, overflow. Component layer: `ui-component-rules.md`; page layer: `ui-page-rules.md`.

- Platform hard floors (target size, minimum text size, contrast) come from `platform-*.md` and are not repeated here.
- Basis tiers (①–④), how to write tier ② findings, merging and finding types: `evidence-and-severity.md`.

Values verified 2026-11-06. Sources at the end.

---

## 0. How to use

### 0.1 Check all 12 every time

F1–F12 are checked in every review; they decide whether the page is legible, whether its hierarchy reads, and whether it looks orderly.

- No relevant content means Not applicable and may be omitted. Applicable checks lacking material or execution are Not checked; explain gaps that affect coverage.
- Sub-items marked "code only" are checked only with code or computed styles; skip them in screenshot mode — they are not findings.

### 0.2 Reference baseline

Chosen per `platform-routing.md` → Design baseline; quick-reference tables at the end of this file:

| Design baseline | Table |
|---|---|
| Ant Design (Chinese-language web products) | §A |
| IBM Carbon (English-language web products) | §B |
| iOS / Android apps | platform file (①) + §C |
| Native Mac apps | `platform-desktop.md` §11.3 (Apple HIG) + §C |
| Landing pages, other | §C typography principles |

### 0.3 Evidence from screenshots

Screenshots establish relative relationships. Estimate geometry under `geometry-check.md` with “about”; even a known scale does not establish font size from glyph bounds. Label declared values as code declarations and distinguish computed/measured values. Colour and type evidence boundaries follow `input-modes.md`.

---

## Rules (F1–F12)

### F1 Type scale

Inspect text roles on each page, overlay and local block; a coherent type scale does not excuse isolated unreadable text.

- **Check:** headings, body, key values, button/input text, labels/metadata, table text and chart axes/legends at the target display scale. Consider size, weight, rendered font and density for isolated or systematic small text and unjustified scale differences. Overpowering headings go to F2/G9; leading, paragraph spacing and wrapping go to F8/F12.
- **Reference:** use the selected platform file for type sizes/units. Web has no universal minimum font size. Ant/Carbon 12px small-text styles are contextual references; neither falling below them nor using more than 3–5 sizes automatically fails. Prioritize project type roles; display headings may have a separate scale.
- **Heading semantics:** heading levels express document structure, not prescribed visual sizes. Adjust visual weight for the task while preserving correct semantics; do not change heading levels merely to shrink text. Screenshots cannot establish HTML heading structure.
- **Evidence and records:** read at normal display size, enlarge to locate causes, and retain every anomalous location when merging a cause. In code, check inheritance, fallback and computed font size. Do not derive exact sizes or unverified “two steps smaller” claims from screenshots; unclear images remain To verify.
- **Decision:** Evidenced reading friction is an Issue; being below a library default alone is not a failure.

### F2 Hierarchy of emphasis

Determine which information or action the current task prioritizes, then judge combined size, weight, colour, position and spacing. Check page and local hierarchy, reusing G9 comparisons; do not assume prices, headings or buttons always take priority.

- **Check**
  1. **Inverted:** where task priorities are clear, secondary content outweighs primary content and disrupts the intended attention order.
  2. **Flat:** information or actions needing different emphasis are hard to prioritize. Some visual dimensions can establish hierarchy; size, weight and colour need not all decrease together.
  3. **Over-emphasis:** competing emphasis obscures task priorities locally or across the screen. Combining bold, colour and size is not automatically wrong; equally important or neutral choices may have equal emphasis.
- **Labels and values:** prioritize by the data-reading task: labels should scan easily when locating a field; values may lead when reading or comparing results. Merge or simplify redundant labels only when format and context already communicate meaning. Retain units, subjects, time ranges and necessary qualifiers; do not apply display-label simplification to form-field instructions (C5).
- **Fix direction:** distinguish insufficient primary emphasis from excessive surrounding competition. If primary content is already clearly readable, consider reducing secondary backgrounds, borders, decoration or weight before enlarging it. Preserve secondary readability, action cues and necessary state distinctions (F3/F7).
- **Basis:** ② in-page comparison; ③ Ant three text-colour levels (primary 88% black, secondary 65%, disabled 25%); ③ Butterick "use bold and italic as little as possible, and not together".
- **From a screenshot:** yes. Write "X should be more prominent than Y; the reverse is true".

### F3 Text contrast

If it can't be seen, nothing else matters. Follows the platform file (WCAG 1.4.3 / HIG / M3), tier ①.

- **Additional requirements**
  - Measure broadly: body, helper text, table headers, labels, text inside inputs, button text, the same kinds of text in dark mode. Don't stop after a few spots.
  - Merge one root cause into one finding (e.g. "all grey helper text too light"), listing all locations.
- **From a screenshot:** report obvious illegibility as Observed; other low-contrast suspicions stay To verify. Calculate ratios from reliable foreground/background values, distinguishing code declarations from runtime measurements; never guess a ratio from the image.
- **Decision:** Judge actual readability and applicable thresholds; describe difficulty or complete unreadability. Count one root cause once with all locations.
- **F3 sequence** Determine applicable platform threshold and exemptions for normal text, large text and non-text states separately. Verify rendered backgrounds, composited opacity and each state, including the covered part of gradients or images. Never invent ratios. Compare unrounded values and display enough digits to avoid implying a pass.
- For normal text subject to 4.5:1, ≥4.5 passes this check. For readable text at 4.0 ≤ ratio < 4.5 keep an Issue, state the measured shortfall as a secondary effect, “readable, slightly below threshold”. Below 4.0 or where difficulty is observed describe the actual gap and impact. Never infer illegibility from the ratio alone. No severity field.
- When size also fails, lead with size, retain contrast and retest both. Combine shared causes and fixes once, preserving locations and ratios. Link distinct causes separately.


Group contrast evidence by text role and actual background. Before reusing a token result, check opacity, compositing, state and theme; equal colour values do not ensure equal contrast. Use platform exemptions; helper text is not pure decoration.

For text over images, inspect the local light/dark areas and texture behind the actual text; an image average or one sample cannot represent a whole passage. Reuse available responsive crops, carousel and dynamic views, recording observed states and coverage; mark unavailable states uninspected. Do not require uniform contrast across the entire image or infer ratios from screenshots.

### F4 Grouping and spacing

Spacing expresses content relationships: padding protects content inside containers; margins and layout gaps separate elements and modules. Usually keep related elements closer than separate groups, considering headings, fills and borders rather than distances alone.

- **Check**
  1. **Unclear spatial grouping:** related content is too dispersed or groups too close, and other grouping cues still fail to clarify ownership or suggest the wrong group. Equal gaps alone are not a defect.
  2. **Inconsistent padding:** corresponding areas of same-role cards, buttons, dialogs or list items differ without reason within the same size and density variant; allow differences required by content, state or optical correction.
  3. **Content touches edges:** text, button contents, or highlight fills lack needed space; contents meant to be centred lean to one side without reason. Unequal left/right or top/bottom space alone is not a defect.
  4. **Borders disrupt grouping:** report borders that obscure relationships or crowd content. Purely decorative excess or template styling goes to 7.1; being replaceable by whitespace is not a defect.
  5. **Targets crowded together:** adjacent buttons, icons, links with almost no gap — easy to mis-tap.
  6. **Inconsistent spacing system (code or computed styles only):** check in-scope padding, margin, gap and their tokens against the project spacing scale. For an 8-point system, check steps such as 8, 16, 24 and 32 and justified exceptions. Without a scale, look for repeated unexplained differences among same-role elements; nonmultiples of 8 and responsive computed values are not automatically defects.
- **Starting points for fixes:** reuse project tokens first; suggest an 8-point scale if none exists. For ordinary web cards, try 16px padding, 8–16px within groups and 32–48px between groups, adapting to content, density and width. These are examples, not universal minima; buttons, compact lists and native components use their own size variants and platform units.
- **Basis**
  - ② in-page comparison;
  - ③ Ant "proximity": base unit 8, commonly 8 / 16 / 24;
  - ③ Carbon: related elements close, unrelated apart; more important content gets more space; spatial grouping can replace lines and dividers; spacing tokens 2 / 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 80 / 96 / 160;
  - Target size, spacing, applicable minima and recommendations live in the platform files; verify actual hit areas under C1.
- **From a screenshot:** judge 1–5 with comparison locations; 6 needs code or computed styles. Screenshots show spatial relationships, not exact 8-point compliance or whether a visible gap comes from margin or padding.
- **Decision:** Locatable inconsistency or reading barriers from spacing, grouping or proportions are Issues; preferences or optional system improvements are Suggestions. Use applicable platform target requirements.

### F5 Alignment

Choose the reference from the content relationship before judging an offset. Use the four perspectives below for row structure, reading starts, focal content, and irregular objects; name the axis or reference line to avoid confusing line direction with movement direction.

- **Check**
  1. **Horizontal alignment (X position, shared vertical line):** do titles, descriptions, images, lists, and fields follow a sensible content edge and a continuous reading path? Choose the leading edge for the reading direction; retain indentation that conveys hierarchy.
  2. **Vertical alignment (Y position, shared horizontal line):** do corresponding titles, images, copy, or actions in adjacent modules share an appropriate top, bottom, or text baseline? With different type sizes, compare baselines and roles rather than demanding equal boxes. Wrapping, different content, and deliberate staggered layouts are not automatically defects.
  3. **Centre alignment (shared centre line):** are focal headings, images, empty states, and control contents balanced around their intended centre? Inspect each group as a whole, then check how its parts meet at intended centres, edges or connection points. Flag centred prose, forms, or lists only when shifting reading starts create a specific scanning problem, not for centring alone.
  4. **Object alignment (optical balance):** do icons, logos, or irregular images balance with their neighbours, without unintended swings in negative space? Compare contours, visual weight, and surrounding space, not just bounding boxes. Allow positional or size corrections; do not force all objects to be centred or equally sized.
  5. **Data and forms:** align comparable numeric columns to a shared right edge or decimal point; use consistent label placement within a form group. Place content and action icons according to purpose and platform conventions, not a universal rule to put icons after text.
- **Basis:** same-role comparisons within the product first; Apple HIG Layout / Icons, Ant alignment, and the selected platform's typesetting guidance as references (`standards.md`).
- **From a screenshot:** identify the compared objects, the edge/baseline/centre used, and the visible offset or reading impact. Inspect blocks with `geometry-check.md`, reusing comparisons already completed.
- **Exclude:** meaningful indentation, optical corrections, and content-driven adaptation; browser chrome outside the page is outside product scope; in-page native controls still follow C5-7. An eight-unit spacing scale does not require every coordinate to snap to one 8px grid.
- **Decision:** A located inconsistency or reading effect is an Issue; a layout preference alone is a Suggestion.

### F6 Same-kind consistency

Consistency means the same role follows a coherent variation system, not one appearance for every component.

- Reuse the component inventory to compare same-role instances across in-scope pages, overlays and blocks: type/weight, colour roles, radii, borders, shadows, size variants, arrangement and entry position. Match role, priority, state, theme and density first; allow responsive changes, content length, danger/emphasis variants and optical correction.
- Retain objects A/B, context, shared reference and unjustified difference, linking existing screenshots/code. One page cannot establish site-wide consistency. Group locations in reports but inspect actual instances.
- Styling goes here; icons to F9, internals to C12, card structure to C6, block structure to P9 and navigation placement to C7/P3. Keep one root-cause finding and reference its evidence elsewhere.
- Basis: same-role comparisons and the project design system; library radii/border defaults are not universal thresholds. Proven inconsistency, misread meaning or operation barriers are Issues. Pure style preferences go to 7.2.

### F7 Colour meaning and strength

Check whether colours, borders, fills, icons and shapes communicate information and state. Pure colour harmony/product tone goes to 7.2.

1. **Meaning and priority:** look for unjustified changes to a semantic colour, contextually ambiguous reuse, and indistinguishable success/warning/error cues. Brand and semantic colours may overlap without confusion. Use F2 for emphasis; saturation or thicker borders alone are not defects.
2. **States and themes:** reuse paired records from `input-modes.md` §1.2 for selected/unselected, enabled/disabled and supported themes with identical content/state. Inspect text, icons, boundaries, fills and selection markers separately. Light surfaces in a dark theme do not automatically fail.
3. **Non-text distinction:** inspect necessary control cues, functional icons, chart series/legends and state indicators against adjacent backgrounds. Passing text contrast does not cover these. Web thresholds/exemptions follow WA3 and colour-only signals WA2. Do not require every before/after state-colour pair, or every decorative border, to reach 3:1.
4. **Evidence:** calculate ratios only from reliable foreground/adjacent background values. Screenshots can show indistinguishability without invented colours. An inactive-control contrast exemption does not prove enabled/disabled states are distinguishable; assess separately. Behaviour belongs to C2/task records; unavailable states remain Not checked.

Report one root cause across F7, C2, C5, C9 and platform criteria. Evidenced distinction friction, misreading or misoperation is an Issue. Keyboard focus findings join the accessibility display group.

### F8 Body readability

How tiring multi-line text is depends on line height, line length, and the typeface.

- **Check**
  1. **Line height too tight or too loose:** lines of body text nearly touching, or so loose they read as separate sentences.
  2. **Lines too long:** long body paragraphs where the eye loses the next line's start. Judge paragraphs only — not headings, tables, single lines.
  3. **Typeface hurts reading:** outlined, hairline, or highly decorative faces for body or information text; display faces on long text.
  4. **Poor paragraph separation:** paragraphs merge visually or excessive gaps break continuous reading; consider indentation and other paragraph markers rather than requiring extra whitespace in every style.
- **Starting points for fixes:** without an established body style, try line height around 1.5 times the font size and paragraph gaps of half to one line height; adapt to typeface, language, line length and density. On web, prefer unitless line height so text resizing does not crowd lines. Do not apply body ratios to headings or controls; different values alone are not defects.
- **Basis**
  - ③ Chinese: inter-line space 50%–100% of font size, i.e. line height about 1.5–2× (W3C *Requirements for Chinese Text Layout*); Ant body 14 / 22, about 1.57×.
  - ③ Latin: line height 120%–145% of font size (Butterick); line length 45–75 characters, 66 ideal (Bringhurst).
- **From a screenshot:** line length can be counted; line height only when clearly too tight or loose, exact ratios need reliable font-size and line-height values, labelled as declarations or measurements; typeface yes.

### F9 Icons

Inspect each in-scope functional/informational icon, reusing the component inventory, F6 cross-location comparisons and 7.2 asset notes.

| Subcheck | Decision and limits |
|---|---|
| F9-1 Style | Unjustified shape/stroke differences for the same role/state; outline/filled selected states, brand marks and content categories may legitimately coexist. |
| F9-2 Size/stroke | At actual display size, compare perceived size, stroke and negative space by role; check for excessive weight, merging shapes or lost key detail after scaling. Compare original designs or size variants when available; SVG format alone does not establish suitability. Allow appropriate scaling and optical correction, without equal-box or logo-redrawing requirements; assess visual size separately from C1 effective hit areas. |
| F9-3 Colour | Confusing meaning or poor distinction goes to F7; pure disharmony to 7.2 and template coloured icon disks to 7.1. Not matching text colour alone is not a defect. |
| F9-4 Alignment | Compare each icon’s outline and visual centre with its peers. Check internal alignment in original pixels. Compare each available SVG’s paths, subshapes and viewBox, accounting for transforms, strokes and intentional optical correction. Route unjustified text drift from slots or gaps to F5/C12 and preserve meaningful indentation. |
| F9-5 Proportion | Compare optical weight with neighbouring text after accounting for role/shape; equal height is not required. |
| F9-6 Decoration | Apply the purposeless-decoration UI test. Keep meaningful recognition cues. Deduplicate occlusion or misleading cues by impact. |
| F9-7 Meaning | Compare symbol, label, context and actual action. Screenshots show visible expression only; action mismatch needs execution or code evidence. |
| F9-8 Affordance | Follow C1 for cues/behaviour/hit areas; static images do not establish clickability or actual targets. |

Use the project icon system, same-role comparisons and platform conventions. Geometry/colour evidence follows the corresponding rules. Evidenced UI inconsistencies or misoperation are Issues. Pure aesthetics/AI taste remains Suggestion. Reuse an existing icon system only when correct and aligned with the overall direction. Choose alternatives for product character and recognition, not a fixed outline or grey treatment.

Original unslop attribution remains in `standards.md`; this iteration limits its application by role, state and usability.

### F10 Content width and page margins

The width of the content area and the space around it decide whether the page feels stable and reads well.

- **Check**
  1. **Width allocation does not fit content:** assess fixed, flexible and minimum/maximum width constraints for sidebars, forms and main content. Check over-wide text/forms, squeezed core content and edge crowding. Using a grid does not require every region to scale proportionally; reuse P8 for behaviour across widths.
  2. **Inconsistent page margins:** corresponding content edges shift without reason within the same layout relationship and target width, or jump unexpectedly on switching. Exclude justified nesting, full-bleed and local independent layouts; compare with G8.
  3. **Full-bleed elements not full-bleed:** top navigation, banners meant to span the width don't, leaving gaps at the sides.
- **Fix direction:** constrain content width by purpose. An ordinary web content page can start around a centred 1200px maximum width, retaining usable side margins on small screens. Limit body line length separately under F8; allow appropriate widths for tables, dashboards and full-bleed regions rather than forcing one width or centring across the site.
- **Basis:** ② in-page consistency; ③ Ant: at page width 1440 the content area is 1208; between 1024 and 1440 keep 72 outer margin; grid gutter 16 or 24.
- **From a screenshot:** yes; "stretches without limit" needs screenshots at several widths, otherwise Hypothesis.

### F11 Numbers and data formats

Number formats may differ with business precision requirements. Check consistency only across comparable units, locales, data meanings and required precision; visual uniformity must not change actual values.

- **Check**
  1. **Misleading precision:** unjustified variation under the same business precision requirement, or precision that causes misreading; legitimate business precision differences may occur within one column.
  2. **Hard-to-read magnitude:** quantities suitable for grouping lack locale-appropriate separators or another clear representation; do not force grouping on identifiers or non-quantity data.
  3. **Inconsistent units and formats:** comparable data with the same unit, locale, meaning and required precision use unjustifiably different formats (e.g. "¥1,200" vs "1200 yuan"; "2026/10/13" vs "Oct 13").
- **Basis:** ② consistency of comparable data; ③ Ant number formats are references. Separators follow locale; monetary precision follows currency and business requirements, not a universal two-decimal rule.
- **From a screenshot:** yes.


Compare like units, required precision, locale and data meaning. Percentages, currencies, identifiers and variable precision may use different formats. Do not silently round values, remove decimals or change business data.

### F12 Overflow, truncation, and clipping

When content doesn't fit, it gets cut off, breaks the layout, or covers other content. AI-generated pages often work only with placeholder text and break with real content.

- **Check**
  1. **Truncated with no way to see the rest:** text cut mid-word with no ellipsis and no way to view the full text.
  2. **Content breaks its container:** labels overflow buttons; long names, emails, or numbers break cards or tables; elements overlap.
  3. **Covered:** content hidden under sticky headers, bottom tab bars, system bars, or the keyboard.
  4. **Unwanted horizontal scrolling:** the whole page scrolls sideways (data tables, code blocks, and other regions that genuinely need it excepted).
- **Stress tests:** check long text, large numbers, empty values and the narrowest target width; native apps use in-scope font settings. Additional Web zoom and reflow checks follow the selected mode or explicit request.
- **From a screenshot:** 1–4 yes. If the screenshot holds idealized short content, you cannot conclude "it will overflow"; only recommend testing with long content (see also AI11).
- **Fix direction:** allow wrapping and auto height; ellipsis plus a way to view the full text; tables become lists on narrow screens or scroll locally; respect safe areas and sticky offsets.
- **Decision:** Describe actual clipping and occlusion effects; entirely unusable core information or actions are Issues, not optional visual enhancements.

---

## Baseline quick reference

### §A Ant Design (Chinese-language web SaaS, admin, dashboards)

| Item | Value |
|---|---|
| Base font size / line height | 14 / 22 |
| Type scale | 12, 14, 16, 20, 24, 30, 38, 46, 56, 68 (line height = (size + 8) ÷ size) |
| Heading sizes | 38 / 30 / 24 / 20 / 16 |
| Number of sizes | Follow F1 project type roles and scale; no universal count limit |
| Weights | usually 400, 500; 600 for English bold |
| Text colour (light) | primary #000000E0, secondary #000000A6, disabled #00000040 |
| Contrast recommendation | body and headings 7:1 or more against background |
| Spacing | base unit 8; vertical y = 8 + 8n; commonly 8 / 16 / 24; grid gutter 16 or 24 |
| Size tokens | 4 / 8 / 12 / 16 / 20 / 24 / 32 / 48 |
| Control height / radius / stroke | 32 / 6 / 1px |
| Alignment | headings and body share one visual starting edge; form colons right-aligned; align comparable numbers by reading direction and column structure, allowing business precision differences |
| Number format | Allow business precision differences; locale-specific grouping and currency/business-specific decimals; no forced grouping of identifiers |

### §B IBM Carbon (English-language or general web products)

| Item | Value |
|---|---|
| Productive body | body-01 14 / 20; short text (≤4 lines) body-compact-01 14 / 18 |
| Labels, helper text | label-01, helper-text-01 12 / 16 (not for body text) |
| Headings | heading-01 14 / 20 semibold; heading-03 20 / 28; heading-04 28 / 36; heading-05 32 / 40; heading-06 42 / 50; heading-07 54 / 64 |
| Expressive body | body-02 16 / 24 |
| Spacing tokens | 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160 |

### §C Typography principles (all pages)

| Item | Reference | Source |
|---|---|---|
| Latin line length | 45–75 characters, 66 ideal; multi-column 40–50 | Bringhurst |
| Latin line length (screen) | 45–90 characters | Butterick |
| Latin body size (web) | 15–25px (reading pages; productive UIs commonly 14) | Butterick |
| Latin line height | 120%–145% of font size | Butterick |
| Chinese line spacing | inter-line space 50%–100% of font size (line height about 1.5–2×) | W3C Requirements for Chinese Text Layout (editor's draft) |

---

Parts adapted from unslop (Damir Sokolovsky, CC BY 4.0, https://github.com/heydamir/unslop); changes listed in `standards.md`.

Sources and full attribution for this file: `standards.md` → Sources by file. Not needed during a review.
