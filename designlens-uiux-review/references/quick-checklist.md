# Inspection entry points and loading guide

This file routes loading and coverage only. Full checks, exceptions, evidence and finding types live in their rule files rather than a second copy here. Read applicable subchecks before deciding; the index alone is not a verdict. Rule IDs belong in working notes, while reports use topic names.

Read the sources below. Alternatively, list section keys with `node scripts/capture_flow.mjs --rules` and append keys for full text (e.g. `--rules C5 D-C5` for English web forms). Read truncated output in chunks. Review links are hints. Include applicable sections missing from the hints.

## 1. Load by task

| When | Files and scope |
|---|---|
| Steps 1–2 input/platform; Step 4 standards | `input-modes.md`, `platform-routing.md`, `evidence-and-severity.md` |
| Step 3 state selection and Step 6 review | Read `task-walkthrough.md`, `ui-page-rules.md` §0.4 and relevant component states before capture. Review outcomes with `ux-principles.md` and applicable `interaction-containers.md` rules |
| Step 5 UI | `ui-foundation-rules.md` F1–F12; `ui-component-rules.md` §0, applicable C/CX subchecks and selected-platform appendix; relevant P rules in `ui-page-rules.md`; `geometry-check.md` for screens |
| Web/desktop | `platform-web-wcag.md` Group A and Group C triggers; B with DOM/execution evidence, full mode as defined there; desktop also `platform-desktop.md` |
| Native iOS/Android | Only the corresponding `platform-ios-hig.md` / `platform-android-material3.md`; `native-capture.md` for capture |
| Apple browsers/service buttons | `web-apple-hig.md` when relevant, without replacing the Web baseline |
| Landing pages | General/applicable Web C checks, including C5-7/8 and C12; P1–P4 and P6–P9 for actual content, relevant P5 for forms/lists/results and P10 for existing page states; no imposed admin structure |
| Step 7 style | `ai-taste-rules.md` §0, AI1–7 plus AI8–9 or AI10–11 by page type; `aesthetic-creativity.md`. For redesigns select a case per `repair-reference.md` and read Extended in full. Disclose user-scoped omissions |
| Steps 8–11 | `finding-taxonomy.md`, `evidence-and-severity.md`, `report-template.md`; `redline-page.md` when delivering annotations |
| Writing fixes in Step 11 | `repair-reference.md`; use `repair-routing.md` for unclear types, relevant sections of `repair-resource-catalog.md` and selected source records for selection, `ui-component-reference.md` for parts, and `repair-execution.md` for implementation and verification. Link the Extended source in the redesign’s `DESIGN.md` for a full reread before editing. Reuse the selection and existing audit steps |
| Source verification | `standards.md`; historical summaries do not override current official sources |

## 2. UI-theme coverage index

| Theme | Decision location | Execution focus |
|---|---|---|
| Alignment/spacing/padding/proportions | F4/F5/F10, C12, G1–G8 | Role/layout reference; objects A/B, difference, evidence and conclusion; valid optical/content/density variation |
| Hierarchy/action priority | F2, C1/C4/C6, P1/P2/P3, G9 | Task order versus visual order at normal size, including local dialogs, action bars and feedback |
| Grouping/density/containers | F4/F10, P4/P6/P9, C3 | Reading/comparison distances, association and reachability; reuse IC for task-based container choice |
| Small text/typography | F1/F3/F8/F12 | Roles and instances including overlays, values and chart labels; no screenshot-derived font sizes |
| State/icon/non-text distinction | F7/F9, C2/C5/C9, platform non-text requirements | Reuse paired/sequential evidence; inspect icons, borders, fills and legends separately with applicable exemptions |
| Affordance/hit areas | C1; entries in C6/F9/P3; platform targets | Separate cues, actual behaviour, actual targets and adjacent misactivation; visible size is not hit area |
| Component styling/arrangement | F6, C6/C7/C12, P9 | Cross-page/block comparisons matched by role, state, theme, density and variant |

## 3. Rule ownership and reuse

- F: F1 type scale, F2 hierarchy, F3 text contrast, F4 spacing/grouping, F5 alignment, F6 consistency, F7 semantic/non-text distinction, F8 body typography, F9 icons, F10 content width, F11 number formats, F12 overflow.
- C: C1 buttons/targets, C2 states, C3 overlays, C4 feedback, C5 forms, C6 cards/lists, C7 navigation, C8 tables, C9 charts, C10 empty/loading/error, C11 badges, C12 internals; CX as applicable.
- P: P1 purpose/focus, P2 scanning, P3 action placement, P4 grouping, P5 typical structures, P6 density, P7 fold/scroll, P8 adaptation, P9 block relationships, P10 page states.
- G supplies comparison methods, platform files thresholds; share evidence, counting and attribution. Step 5 fills gaps in Step 3 records; multiple applicable rules do not require repeat execution/findings.
- The coverage attachment retains actual scope, reference, evidence and Pass/issue/N/A/Not checked under `report-template.md`. The main report keeps summary and links.

## 4. Style and decision boundaries

Route theme conflicts, unadapted native controls and purposeless decoration to UI Issues using the three tests in `finding-taxonomy.md`. Pure preferences remain Suggestions. Put each actionable aesthetic or AI-taste proposal with a target and rationale in both main findings and fixes as one Suggestion with one shared ID. Explain the rationale and trade-offs in the style assessment. Cross-reference the same UI cause instead of duplicating it as a Suggestion.

In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings. Specific suspicions with missing evidence are To verify; missing states without clues are Not checked. Apply context to sizes, 8-point scales, equal dimensions, primary actions and library defaults.
