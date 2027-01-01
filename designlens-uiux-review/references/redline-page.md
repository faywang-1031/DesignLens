# Redline Page (animated issue annotations)

When delivering the report in Step 11, also produce a **redline page**: one self-contained web page, opened by double-click, that draws red boxes one by one over screenshots of what the user actually sees — marking Confirmed Issues, AI-taste hits and locatable pure-aesthetic Suggestions — with a list of findings, their explanations, and fixes beside it.

It does only two things: **show where each problem is** and **say what it is**. It never shows the fixed version, never compares before and after, and never modifies the user's files.

---

## 1. When to produce it

| Situation | What to do |
|---|---|
| Rendered screenshots (code or URL) and boxes placed from the DOM with `locate_boxes.mjs` | **Produce it by default** |
| Screenshots only — boxes must be estimated by eye | Ask the user whether they want it; if yes, or if the user isn't there to ask, produce it with `"approximate": true` on the screen, which shows an "estimated positions" notice on the page |
| No screen at all, Python unavailable, or the user doesn't want it | Skip it; say why in one line under "Not checked" |

Annotate Confirmed Issues, AI-taste hits and locatable pure-aesthetic Suggestions. Aesthetic items need a concrete object, observation and action on an existing screen and remain Suggestion; location does not turn them into defects. Do not box overall assessments, new proposals without an original screen, or Hypotheses; retain them in the report.

## 2. What the page looks like

- Use a white background. Keep the title, description, playback controls and filters at the top, alongside the English / 中文 switch.
- The original screenshot plays annotations in list order, showing finding type and short titles. Internal keys associate records but are not user-facing labels.
- List UI standards, UX flows, Visual aesthetics and Product functionality in order. Give each finding a bold title, then a grey subtype in parentheses on its own line. Place a left-aligned type badge beside a blue topic tag below. Use pale grey for Suggestions, a red outline for Issues and a dark fill for AI taste. Put muted field labels above the text.
- With several screens (e.g. desktop and mobile), screen tabs appear at the top.
- Line styles: 1px red outlines and corner marks; solid unfilled boxes for Issues, dashed for Suggestions. AI taste is a Suggestion with an additional AI-taste tag.
- **Measurement overlays** (§3.3) appear when a finding about spacing, padding, margins, gaps, alignment, size, or corner radius is focused. They are drawn the way design-inspection tools such as Gridray mark a layout: 1px lines, hatched spacing areas with an end-ticked measure line and a small value pill, dashed outlines with a "W × H" pill, and an arc at the corner with an "r N" pill. Blue shows the related values; red shows the value at fault. Other findings fade while a measured finding is focused, and its tag shrinks to the finding type word so it doesn't cover the numbers.
- The footer always says: red boxes are annotations that point at problems, not measurements; screenshots are the original screens, unmodified.

Show counts and a collapse button on each initially open group. Collapsing hides only its list. Preserve choices across filters and language changes. Playback and image selection can reveal the group and locate a finding. Only the user opens its details.

## 3. How to produce it

### 3.1 Write a JSON file
Use `lang` for the initial language. Supply the other language in `translations.zh` or `translations.en` for the title, subtitle, screen names and every nonempty text field. Key screens by screen ID and marks by occurrence `id` in `issues` or `ai_taste`. The builder translates controls and categories. Preserve original images, numbers, coordinates and evidence meaning. Missing legacy translations fall back to the original with a notice.

```json
{
  "title": "DesignLens redline — {page name}",
  "subtitle": "Desktop 1440 · standard review",
  "lang": "en",
  "translations": {"zh": {
    "title": "DesignLens 问题标注 — {页面名}", "subtitle": "桌面 1440 · 常规审查",
    "screens": {"desktop": "桌面 1440"},
    "marks": {
      "R1": {"title": "同一组数字格式不统一", "rule": "同语义数据采用一致显示格式，保留业务精度", "where": "“本月已付”与“收入”两张卡片的主数字", "impact": "一个是整数,一个带两位小数,并排比较更费劲。", "fix": "确认业务精度后统一显示格式，保留原值。"},
      "R2": {"title": "有一行的下内边距比其他行大", "rule": "同一列表内间距应一致", "where": "第二行成员", "impact": "列表看起来高低不齐", "fix": "内边距和圆角改成和其他行一样的 12。"},
      "AI1": {"title": "渐变填充的标题文字", "note": "大标题用紫粉渐变填充", "fix": "改为单一文字色。"}
    }
  }},
  "screens": [
    {"id": "desktop", "name": "Desktop 1440", "image": "desktop.png", "approximate": false}
  ],
  "issues": [
    {"id": "R1", "finding_type": "Issue", "category": "UI standards → Visual and content expression → Data, charts and units", "title": "Number formats differ within one group",
     "rule": "Like data uses consistent formatting while preserving required precision", "screen": "desktop",
     "boxes": [[518, 212, 142, 46], [518, 364, 202, 44]],
     "where": "the main figures on the 'Paid this month' and 'Revenue' cards",
     "impact": "one is an integer and one has two decimals, so comparing them takes extra effort",
     "fix": "Confirm required precision before unifying display formatting; preserve values."},
    {"id": "R2", "finding_type": "Issue", "category": "UI standards → Visual and content expression → Layout, grouping and density", "title": "One row has a taller bottom padding than the others",
     "rule": "spacing should be the same inside one list", "screen": "desktop",
     "boxes": [[296, 408, 960, 152]],
     "measures": [
       {"type": "gap", "box": [296, 408, 960, 24], "label": "12"},
       {"type": "gap", "box": [296, 520, 960, 40], "label": "20", "bad": true},
       {"type": "radius", "box": [296, 408, 960, 152], "corner": "tr", "r": 16, "label": "r 8", "bad": true}
     ],
     "where": "the second member row", "impact": "the list looks uneven",
     "fix": "Use the same 12 padding and corner radius as the other rows."}
  ],
  "ai_taste": [
    {"id": "AI1", "category": "Visual aesthetics → Visual quality and aesthetics → AI-taste review", "title": "Gradient-filled heading text", "screen": "desktop",
     "boxes": [[508, 88, 444, 50]], "note": "the main heading is filled with a purple-pink gradient", "fix": "Use one solid text colour."}
  ]
}
```

- `finding_type`, `title`, `rule`, `where`, `impact`, `fix` match the same problem in the report exactly, in the same plain words. `id` is an internal key that only links boxes to list items; the page never shows it (it shows the finding type word, or "AI taste"). Write `rule` as the basis in words, not a rule code.
- `boxes`: each box is `[x, y, width, height]` in **screenshot pixels**, origin at the screenshot's top-left. One finding can have several boxes (e.g. a tier ② consistency finding boxes both compared places).
- `screen` defaults to the first screen. `image` is relative to the JSON file. Set `"approximate": true` on a screen whose boxes were estimated from a screenshot.


**Report field mapping:** `finding_type` accepts only `Issue` or `Suggestion`; `status` is evidence status. Annotations accept only `Confirmed`; keep To verify in the report. `id` identifies an occurrence; use different `id` values and one `finding_id` across screens. Mark accessibility findings `accessibility_detail: true` for display grouping only; each independent finding has its own `finding_id`. After merging shared root causes and fixes, combine same-screen locations and share that identity across screens. Convert old grade-based data to the new type and evidence-status fields first. In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings. Do not mark appendix-only items. Put the three UI Issues in issues, without duplicate ai_taste entries.

| Report content | Plain-text annotation fields |
|---|---|
| Evidence type and content | `evidence_type`, `evidence` |
| Design decision and action | `design_decision`, `fix` |
| Specific example and adaptation | `reference`, `adaptation` |
| Preserved conditions and unresolved dependencies | `preserve`, `dependencies` |
| Implementation output and acceptance criteria | `implementation`, `acceptance` |
| Actual implementation/verification results (only after performed) | `implementation_result`, `verification_result` |

Show the basis, impact and proposed change directly. Group location, evidence type, evidence and acceptance criteria under More details. Hide them until the adjacent Expand button is pressed. Collapse hides them again. Use supported plain text only and omit empty fields. Legacy note is an observation. Deliver the full repair list with the report.

The builder checks domains, the seven-group/33-subtype relationship, status, unique identifiers and valid coordinates. Cross-domain classification still follows `finding-taxonomy.md`, not a forced default domain. Resolve validation errors in the data instead of bypassing checks.

### 3.2 Bind geometry to its screenshot

Prefer adding `findings` (known `id`, `selectors`, `measureSelectors` requests) to the target state in `capture_flow.mjs`, obtaining image and geometry together. `screen.image` and `screen.evidence` reference the image and `.evidence.json` in the manifest; finding requests must match those captured. The sidecar records image SHA256, state, viewport, DPR, scroll and coordinates. It is a machine-readable screenshot attachment, not a new review registry.

```json
{"id":"filter-open","steps":[{"click":"#filter"}],
 "expect":[{"selector":"#filter-panel","state":"visible"}],
 "findings":[{"id":"R1","selectors":["#filter-panel"],
   "measureSelectors":[{"type":"padding","selector":"#filter-panel","sides":"tb"}]}]}
```

- **Existing image:** the locator consumes matching evidence instead of replacing the image with a default-page capture. Changed/missing requests require manual estimated annotation on the original or a targeted capture of the same state, not coordinates from another state.
- **New default screen:** include `findings` in the capture plan too. The locator consumes existing images and sidecars offline.
- **Screenshot/manual boxes:** write `boxes` and `approximate:true`, combining locations of one finding. Mark only the visible part of an off-image object; reject negative sizes/out-of-bounds rectangles.
- **Repeat resolution:** replace generated coordinates, never append. Mismatch returns nonzero with `locateErrors`; resolve the cause or explicitly switch to reviewed manual annotation on the original, not merely clear errors.

Reuse adequate existing geometry. If the state cannot be restored, retain the image and limitation instead of reconstructing the page.

### 3.3 Measurement overlays

Add `measures` to a finding whenever the problem is a **number in the layout**: uneven spacing or padding, margins, gaps between items, misalignment, size differences between same-type elements, inconsistent corner radii. Show the values that make the problem visible: the value at fault (`"bad": true`) **and** the value it should match. Keep to six or fewer per finding.

| `type` | Fields | Draws |
|---|---|---|
| `gap` (or `padding`) | `box` = the spacing area `[x, y, w, h]`; `dir` `"x"` or `"y"` (optional; defaults to the shorter side) | hatched area, 1px measure line with end ticks, value pill |
| `size` | `box` = the element | 1px dashed outline, filled "W × H" pill below |
| `radius` | `box` = the element, `corner` `tl`/`tr`/`br`/`bl`, `r` = radius in screenshot px | arc at that corner, "r N" pill outside it |
| `line` | `from` `[x, y]`, `to` `[x, y]` | 1px dashed guide (for alignment edges), optional pill |

Every measure takes a `label` and an optional `"bad": true`. Coordinates are screenshot pixels, like `boxes`.

**Where the numbers come from — never invent them:**
- **From the same DOM capture:** collect `measureSelectors` in the target state under §3.2. Coordinates and arc radii use screenshot pixels; labels use CSS px. Percentage/elliptical radii are supported. Margin is a computed-style value, not actual separation; use `gap` for the latter. Unsupported transforms/zoom, out-of-image geometry or layout changes during capture produce warnings, not false precision.
  - `{"type": "padding", "selector": ".card", "sides": "tb"}` — inner padding areas (`t`, `r`, `b`, `l`);
  - `{"type": "margin", "selector": ".title", "sides": "b"}` — outer margin areas;
  - `{"type": "gap", "selectors": [".a", ".b"]}` — space between two elements;
  - `{"type": "size", "selector": ".btn"}` and `{"type": "radius", "selector": ".card", "corner": "tr"}`.

  Add `"index": n` to pick the nth match and `"bad": true` to mark the value at fault. Mark only the side that is wrong: write one entry for the correct side and one with `bad` for the wrong side.
- **From a screenshot only:** draw the measures by hand from the geometry check, and write every label with "≈" ("≈24", "≈97 × 32") in screenshot pixels, or in CSS px only when the capture scale is known. The evidence is Observed (screenshot), the same as in the report. If you can't read a value reliably, draw the hatched area or guide line without a number.

The labels must agree with the numbers in the report.

### 3.4 Run

```bash
# Run first for selectors or measureSelectors (Node)
node <skill folder>/scripts/locate_boxes.mjs findings.json out/findings.resolved.json
# build the single-file page (Python 3 standard library only)
python3 <skill folder>/scripts/build_redline.py out/findings.resolved.json out/designlens-redline.html
```

- With screenshots and hand-written `boxes` only, skip the first command and run the second on findings.json.
- Write all intermediate files and output to a separate output folder — **never into the user's project**.
- Screenshots are embedded as data URIs, so the output opens offline and can be sent to others as is.

### 3.5 Check

Open the page once after building (take a screenshot if you can): does every box and measurement land on its element, and do tags or pills cover key content? If not, check image/state binding; correct manual `boxes`, or recapture same-state geometry for changed selectors and rebuild, at most twice; drop the box for anything still off, keep it in the list, and note it in the report. Switch languages and check screen names, findings and expanded text.

## 4. Delivery

- Deliver the standalone HTML. Explain how to locate a finding by its title or box, expand its details and switch languages at the top.
- The report is primary and the redline page supports it: everything on the page must appear in the report, and the page must never introduce findings the report doesn't have.

---

Parts adapted from unslop (Damir Sokolovsky, CC BY 4.0, https://github.com/heydamir/unslop); changes listed in `standards.md`.

Sources and full attribution for this file: `standards.md` → Sources by file. Not needed during a review.

Keep `category` identical to the report’s full topic path and write the rationale in `rule`. Put locatable pure-aesthetic Suggestions in existing `issues`, using `finding_type: "Suggestion"`, the same internal finding `id`, and original-screen `screen`/`boxes`. Describe the expression-to-goal gap in `impact`, without inventing usability harm. The renderer already supports Suggestion filtering and dashed boxes; no new array is needed. Keep AI-taste items in `ai_taste` only; a shared UI/aesthetic/AI root cause gets one annotation, not one per action. Do not invent boxes for overall directions; if a locatable item cannot be boxed reliably, keep its list explanation and disclose the limit.

Counts cover finding entries in the current screen/filter, not boxes or fix actions; multiple boxes on one finding still count once. Retain all four groups with zero for empty groups; zero means no displayed entries, not a defect-free audit. `category` must be the complete domain → topic group → subtype path; missing paths or unknown domains must be completed before generation rather than inferred from finding type/AI labels. Preserve the seven groups and 33 subtypes from `finding-taxonomy.md`, allowing its cross-domain mappings.
