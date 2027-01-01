# Report Template

Respond in the user's language. The report is read by non-designers first: show what is wrong and what to change, and keep everything else one click away.

For position or size changes, name the part, the reference and the relationships to preserve.

**No cap on findings** (`evidence-and-severity.md` → Number of findings). Length is controlled by layout, not by dropping items: one short visible block per problem, and the details folded under it.

## Reading order and layout rules

1. Main N = Issues I + Suggestions S, I = Confirmed C + To verify H. Deduplicate domains, main fixes and evaluation by finding_id. Standard detail-only count A stays outside N. In full audits details reference main IDs without recounting.
2. **Each finding shows:** its topic path, Issue/Suggestion label, one-sentence problem and one-sentence fix. Fold location, impact, evidence and the named standard.
3. **Then a one- or two-sentence summary** of the overall state.
4. **Everything else is folded:**
   - task walkthrough (how each task went);
   - style assessment (AI taste, aesthetic style, and creativity);
   - accessibility details;
   - fix list for coding agents;
   - scope and limits.

   Each folded section shows one line saying what it contains.
5. **Plain words, no codes.** The reader should never have to look anything up:
   - **No numbers or letters as labels:** no issue numbers (no "R1", "H2"), no rule codes, no checklist codes, no WCAG criterion numbers, no tier symbols (①–④). Refer to a problem by its short title.
   - **Type and status:** use Issue or Suggestion labels only; To verify is a separate evidence status, not a third type. Do not display or rank severity grades.
   - **Basis:** name the standard and applicable requirement, distinguishing minima, recommendations and project conventions, e.g. “same-density buttons follow the project height rule”. Use `finding-taxonomy.md`; omit rule codes and basis tiers.
   - **Evidence:** distinguish screenshot, measurement, declaration and inference. Link the matching state image or crop in the folded detail and describe what is visible. Give relevant values, units and comparisons. Use the existing inventory for reviewed scope and gaps.
   - **Your own working notes may use the skill's rule codes; the report doesn't.** The redline page uses an internal key for each item, but it shows only words.
6. **Folding:**
   - Use HTML `<details><summary>…</summary> … </details>` around each problem's details and around each folded section. Most Markdown viewers render it as click-to-open.
   - If the report is shown where these tags don't work (a plain-text reply, a chat that shows the tags literally), keep the visible list as it is. Move every problem's details into a final section, "Problem details", using the same short titles in the same order.
   - A redline page may carry mapped finding details; use the evidence/decision/acceptance mapping in `redline-page.md` §3.1. Still deliver the full repair list with the report; do not omit unmapped content because annotations exist.

## How to write fixes

The fix lines, the style-assessment directions, and the fix list for coding agents are all written this way.

1. **Lead with a design decision.** In details and fix items, briefly connect “observed condition and cause → intended relationship → concrete action”; mark uncertain causes for verification. Meeting a size threshold or removing decoration is not itself the design goal. Use one sentence per action; show only the main fix in the findings list and reuse existing evidence. Reuse the selection chain in `repair-reference.md` and consult only relevant resources.
2. **Say where.** Name the element: "the six entries in the left navigation", "the grey helper text under the email field" — not "some areas" or "certain buttons".
3. **Say what it becomes.** Follow the selected, applicable overall visual direction and project conventions, then choose a reference:
   - an existing correct instance matching that direction and role: "match the height of the Inbox row", "use the same size as the left card's title";
   - an applicable reference target with conditions and source; use 8-point increments when adopted, without treating sample spacing, default type or component sizes as universal minima;
   - otherwise a checkable criterion, e.g. “same-density rows use consistent padding while wrapping preserves content and reachable actions”.
   Do not invent mandatory values; label new design values as proposals and explain their role. Consult `repair-reference.md` when useful rather than copying source examples.
4. **Unify variation rules.** Match role, state, theme and density under F6 before choosing a reference; preserve content adaptation and valid variants rather than flattening all sizes, colours and structures.
5. **Plain words.** No "optimize the visual experience", "elevate the look", "consider adjusting as appropriate"; no exclamation marks; no hype words like seamless, supercharge, unlock; no rule codes.
6. **Copy fixes give the new copy.** E.g. "button text 'Submit' becomes 'Create invoice'", "'+12%!!' becomes '+12% vs last month'". Use only facts already on the page; for figures that can't be verified, suggest keeping them only if the user confirms they are real, otherwise removing them.
7. Route theme conflicts, unadapted native controls and purposeless decoration to UI Issues using the three tests in `finding-taxonomy.md`. Pure preferences remain Suggestions. Preserve brand expression.
8. **Don't invent features or content.** Fixes address only existing features and content; a missing capability is a Product function problem.
9. **Order fixes by dependency.** Establish tasks and preservation constraints first. When aesthetic changes are needed, realize the overall style, colour roles, type hierarchy, assets and main composition before refining UI alignment, spacing, sizing, legibility and component detail in that visual system; then recheck affected states, widths and tasks. UX action meanings, feedback and recovery constrain the work throughout; aesthetic work must not temporarily sacrifice usability. List missing materials or unconfirmed directions as dependencies without blocking unrelated UI/UX fixes. Without necessary aesthetic changes, proceed directly to UI/UX fixes and preserve correct work. This is implementation order, not a change to review steps, classification or finding order.
10. **Container changes** (dialog, drawer, sheet, new page…) follow `interaction-containers.md` "Writing the fix": what it becomes, why, what goes where, actions and closing, where people land, other widths.

| Weak | Good |
|---|---|
| Optimize the navigation's visual hierarchy and improve overall consistency | The six entries in the left navigation get one row height, matching the Inbox row; one gap between rows |
| Adjust number formatting | Confirm currency/precision requirements, then unify separators and display formatting for like values without changing the underlying numbers. |
| A small button needs a larger appearance | For activation difficulty, expand the effective target and reserve space around adjacent actions while retaining a light appearance and recognizable image; check edge activation, obstruction and accidental taps. |
| Make the heading feel more designed | Heading "Welcome back, Damir! 👋" becomes "October 2026", one size smaller, no emoji |

> Adapted from unslop (Damir Sokolovsky, CC BY 4.0) — its fix passes and its "Copy" and "Do not" sections; changes listed in the attribution at the end.

---

### Pre-fix constraint check

Before each fix, preserve only constraints directly relevant to the change and explicitly required by the user or supported by evidence: business rules, real data, target objects, existing capabilities and core flows. Distinguish known requirements, evidence of intent and unknown assumptions; the current design alone does not make it immutable.

Aim for clear reading order, meaningful grouping, balanced proportions and whitespace, natural visual rhythm, and accessible content and actions across widths and states. Side-by-side placement, equal heights, the existing grid and original hierarchy are not default invariants. Recompose containers, groups, order or proportions when rigid stretching, imbalanced voids, crowding or disrupted rhythm justify it; identify the location and effect rather than judging by oddness or personal taste. Evaluate intentional asymmetry and brand whitespace by their actual expression and usability.

When visual redesign is authorized, palette, type, layout, component styling and hero structure may change. A layout relationship genuinely required by explicit instructions or evidence does not require preserving its original pixel dimensions.

- Briefly include “Preserve: …; Done when: …” in the fix item; acceptance covers both resolving the problem and retaining those constraints. With no additional relevant constraints found, say so without claiming all unknown conditions were ruled out.
- If an unknown constraint affects the solution, state the condition to verify and the conditional fix, not an unconditional command based on an unconfirmed business rule. A proven missing capability may receive a Product functionality proposal, with change scope and unresolved business conditions; a recommendation is not implementation authorization.
- Do not mechanically compress containers because results are few, or retain imbalanced whitespace to enforce equal heights. Adapt to content and visual rhythm without duplicating effective entries. Choose preview, undo or confirmation according to risk/reversibility. Distinguish available real assets from assets still needed. Fix the cause without changing business behaviour merely to satisfy a preferred presentation.

## The report

````markdown
# Design review: {page or product name}

{One line: what was reviewed and against what — e.g. "Order list and order detail, 5 pages and 12 states · iOS app · against Apple Human Interface Guidelines". If the context was assumed, add: "Context assumed from the interface — see Scope and limits."}

## Findings

{Main N = Issues I + Suggestions S, I = Confirmed C + To verify H. Deduplicate domains, main fixes and evaluation by finding_id. Standard detail-only count A stays outside N. In full audits details reference main IDs without recounting.}

### UI standards · {n} (Issues {i}: Confirmed {c}, To verify {h}; Suggestions {s})
#### Visual and content expression · {n}
##### Typography, colour and readability · {n}

**Topic: UI standards → Visual and content expression → Typography, colour and readability**
**Issue** · {One-sentence problem}
Fix: {the main change}
<details><summary>Details</summary>

- **Where:** {page, state, element}
- **What users experience:** {impact}
- **Evidence:** {screenshot / measured / declared in code / reasoned, with specifics}
- **Existing-route check:** {for absence/inability claims: relevant entry → state/result → limits; identify tested vs supplied evidence}
- **Basis:** {named standard/principle and requirement, no tier}
- **Full fix:** {remaining actions}

</details>

{Other groups/subtypes use the same format. To verify findings also have a topic path, uncertainty and a concrete check.}

### UX flows · {n} (Issues {i}: Confirmed {c}, To verify {h}; Suggestions {s})
{Group by topic group and subtype, same format.}

### Visual aesthetics · {n} (Suggestion {s} · To verify {h})
#### Visual quality and aesthetics · {n}
##### AI-taste review · {n}
**Topic: Visual aesthetics → Visual quality and aesthetics → AI-taste review**
**Suggestion** · {short title and observation}
Fix: {actionable change; full actions in the fix list, rationale in the style assessment}
{Asset review, Visual creativity and overall quality and cross-domain topics follow the same format. Do not count their repeated presentation as new findings.}

### Product functionality · {n} (Issues {i}: Confirmed {c}, To verify {h}; Suggestions {s})
{Group missing capabilities or incorrect execution by topic group and subtype, same format.}

## Summary
{One or two sentences: the overall state and the relevant repair direction. If a task failed in the walkthrough, say which. No counts, already shown above.}

<details><summary><b>Task walkthrough</b> — {n} tasks: {k} completed, {m} with difficulty, {f} failed{, x not executed}</summary>

{Task walkthrough, below.}

</details>

<details><summary><b>Style assessment</b> — AI taste: {not evident / mild / heavy}; {one-sentence aesthetic verdict}</summary>

{AI taste and aesthetic style and creativity, below.}

</details>

<details><summary><b>Accessibility details</b> — {standard appendix A or already counted full-audit subtotal}</summary>

{Accessibility details, below.}

</details>

<details><summary><b>Fix list for coding agents</b> — {n} items, including {s} style Suggestions, ready to paste</summary>

{Fix list, below.}

</details>

<details><summary><b>Scope and limits</b> — context, roles and tasks, inputs, what wasn't checked, coverage</summary>

{Scope and limits, below.}

</details>

{If a redline page was made: "Also attached: {file name} — open it to see each problem marked on the screen; click a problem for its details."}
````

### Writing the problem list

- **Grouping:** each Confirmed Issue, Suggestion and Hypothesis has one primary path from `finding-taxonomy.md`, grouped under domain, original group and subtype; Hypotheses are To verify.
- In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings. Omit appendix-only records from main JSON, summaries and marks.
- **Within-subtype order:** retain page/task or record order, not grade or impact ranking; describe execution dependencies separately.
- **The problem sentence:** what is wrong, where in a few words, without jargon. E.g. "The Save button only appears at the top of a long form". Not "C1-6 save far from edit".
- **The fix sentence:** one concrete change (see "How to write fixes"). If the fix needs several changes, show the main one and put the rest under "Full fix".
- **Merging:** one problem per root cause, with every location listed in the details. Problems sharing a cause aren't listed twice. Refer from one to another by short title ("same cause as 'Helper text too light'").
- **Empty category:** show zero only for a checked domain with no findings; otherwise Not checked. Omit empty topic groups/subtypes.

### Task walkthrough (folded)

From `task-walkthrough.md` §6–§7. One row per task, in words:

| Task | Role | Result | Observed steps / verified shortest (or Unknown) | Where and why it got stuck |
|---|---|---|---|---|
| Check whether my order is on its way | office worker, phone, first week | Completed with difficulty | 4 / 2 | Had to guess that the small grey "View route" opens the map — see "Route entry is hard to notice" |
| Cancel an order I just placed | same | Failed | — | No cancel option on the order page; looked in the "…" menu and the help page — see "No way to cancel an order" |

Then:
- one line on error and edge paths: what was tried and whether the user could recover;
- the walk method: interactive browser / replay / recording / paper walkthrough, "not executed";
- tasks stopped for safety;
- if any task failed: "Recommended: test these tasks with about five target users before changing the flow; this walkthrough approximates a first-time user and is not a usability test."

### Style assessment (folded)

**AI taste** (`ai-taste-rules.md`):
- one line of intensity in words, e.g. "Mild: three of nine typical AI defaults found";
- the traits found, each with where it is and a one-sentence fix, as a short list. Name each trait in words ("default blue-purple gradient"), not by its code;
- if none was found, write "No evident AI-default styling"; with one hit, keep that intensity but retain its actionable Suggestion in the fix list.

**Aesthetic style and creativity** (`aesthetic-creativity.md`): an assessment note; its actionable moves must also become Suggestion items in the fix list below. Context used; originality (verdict, citing the AI-taste result in one phrase without repeating its items, plus any other template signals); fit with the domain and its users (the comparison table); product expression and overall quality (strengths to retain, specific shortcomings and limits); group needed changes under §5 of that file, without letting overview counts cap findings or actions or manufacturing changes when none are needed. If the user didn't want it, write one line.

### Accessibility details (folded)

In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings. Main N = Issues I + Suggestions S, I = Confirmed C + To verify H. Deduplicate domains, main fixes and evaluation by finding_id. Standard detail-only count A stays outside N. In full audits details reference main IDs without recounting. Example below for full audit or folded details only.

| Finding ID | Type / status | What | Topic | Where (all locations) | Evidence | Fix |
|---|---|---|---|---|---|---|
| a11y-name | Issue / Confirmed | Unnamed icon button | UX flows → User control and usage environment → Device and input adaptation | toolbar search | computed accessible name empty, speech untested | supply a matching name |

### Fix list for coding agents (folded)

Every fix item carries the full topic path matching the main list; style items still start “Suggestion · short title”. Group by domain, topic group and subtype, retaining page/task or record order within the subtype. Several actions from one finding share its source title; action counts are not finding counts.

In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings. Put each actionable aesthetic or AI-taste proposal with a target and rationale in both main findings and fixes as one Suggestion with one shared ID. Explain the rationale and trade-offs in the style assessment. Cross-reference the same UI cause instead of duplicating it as a Suggestion.
- **Visual redesign.** Deliver `DESIGN.md` with the fix list in the review output folder. Use the direction selected in Step 7. If only a summary remains in context, reread the full brief first. Link the Extended source and any saved copy, noting gaps. Adapt existing project guidance without overwriting it. Skip this brief for local fixes or when style assessment is omitted. If files cannot be delivered, put the same brief at the top of the list.
  - **Composition and assets.** Explain how the reference draws attention, how focus and the next action change here, which regions, proportions and assets to adjust, and what to omit for product constraints. For key graphics, specify the data and interactions to preserve and the changes to structure and labels.
  - **Styles and components.** Use actual content to show how large surfaces, primary actions and data use colour. Specify families, weights, scale and fallbacks for headings, body text and key figures. Cover spacing, component states and narrow layouts. Include only relevant choices and label new values as proposals.
  - **Scope and acceptance.** Specify adjacent areas that may change, constraints and observable differences under matching conditions.
- **Display and implementation.** Summarise the shared direction and link the brief if supplied separately. Retain topic grouping, actions and acceptance conditions. Implement the overall direction before details and choose between incompatible options. The brief adds no findings.
- **Item start:** each style item begins **Suggestion · {short title}**. Keep the title used in the assessment; no internal rule codes or issue numbers. Route theme conflicts, unadapted native controls and purposeless decoration to UI Issues using the three tests in `finding-taxonomy.md`. Pure preferences remain Suggestions.
- **Make it executable:** identify the page/state/element, how the current problem causes harm, the intended relationship and concrete action, with source direction and observable completion criteria; carry preservation conditions from the pre-fix check. Keep one independently actionable change per item and state dependencies between related actions. “Enlarge/darken/remove” without a design purpose, or “see style assessment”, is not a complete handoff.
- **Specific reference and adaptation:** reuse the selected page, case or component/variant; identify borrowed details, adaptation and expected effect within the shared direction. Use `ui-component-reference.md` for parts and the catalog for other types. For a local fix, a suitable internal instance needs no external source; pure code causes need no artificial visual case.
- **Pre-fix constraints:** each item states preservation conditions or material unknowns from the pre-fix check, alongside its topic path, source and completion criterion. Aesthetic completion criteria cover both realization of the design goal and absence of new problems in relevant UI, states and target widths; label unverified scope.
- **Carry constraints:** retain the direction's product/brand fit and relevant keep/avoid conditions. Label proposed colours/fonts as proposals, not measured defects. Record needed assets or missing input on the item; do not invent real photos, claims, data or paths. Label mutually exclusive alternatives rather than instructing an agent to apply all of them.
- **Deduplication:** normally merge shared causes and repair decisions, not independent same-kind problems; the same rule applies to accessibility findings. Usability defects remain Issues, pure aesthetics Suggestions; repeated display and multiple actions do not add counts.
- **Association, outputs and acceptance:** reuse existing finding keys, sources and locations without a registry. Hand off required outputs; distinguish implementation from verification and never treat unknowns as passes. Record asset, business and human-research dependencies, with owners when known. Follow `repair-execution.md` for tools, checks and status semantics; authoring or build success does not establish acceptance.
- **Check coverage before delivery:** every actionable style move maps to a fix item or an explicitly named duplicate/alternative. Count each item once in the fix-list total; show the number of style Suggestion items separately. Do not add those style-only items to the confirmed-defect count or change the AI-taste intensity count.
- **Scope:** including recommendations in the list does not authorize code changes. Honour the user's requested review scope, including an explicit decision to skip style assessment.

```text
{Issue or Suggestion} · {short title}
Topic: {existing domain → group → subtype}; location: {page/state/component/part}.
Design decision: {finding and known cause, or labelled hypothesis}; establish {relationship and goal}.
Reference and adaptation: {correct internal instance, or resource + direct page + specific case/variant}; borrow {details}, adapting to {product direction, task, content, density and platform} through {concrete actions}.
Preservation and dependencies: {relevant evidenced business conditions, prerequisites and material unknowns}; retain the flexible pre-fix layout boundaries.
Implementation handoff: {what changes in the current implementation; any required asset/tool output}.
Done when: {visible change}; {related states, widths, data and tasks verified without new problems}.
```

Internal references must be correct, fit this round's aesthetic direction and solve the problem; omit external links when sufficient. Do not force visual examples onto pure code causes or tool names onto work that needs none. Include only verified files, selectors, values and case details; label new design values as proposals. Reuse finding keys and sources without showing internal IDs in user-facing titles.

After actual execution only, record **Implementation: {changed/remaining/dependencies}; Verification: {observed/operated scope, passed/failed conditions and unverified scope}**. During audit handoff, specify expectations and checks, not prefilled passes. See `repair-execution.md` for output and verification boundaries.


```
- Save button only at the top of the long form · UX flows → Interaction and efficiency → Flow length and efficiency — In {file/component if known}, {change}. Preserve: {verified layout/business conditions or unknowns}. Done when: {the problem is resolved and constraints hold}.
- Issue · Duplicate eyebrows · UI standards → Visual and content expression → Visual hierarchy and attention. Remove eyebrows duplicating titles with no navigation or brand role. Preserve titles and anchors. Verify spacing and navigation on every card.
- Suggestion · Let the product example lead the hero · Visual aesthetics → Visual quality and aesthetics → Visual creativity and overall quality — Decoration outweighs the meeting result; the preview should lead. Reduce uninformative decoration and compose the existing readable preview, heading and primary action into a clear hierarchy, ordered for mobile reading. Source: “Make meeting outcomes clear”. Preserve: destinations and demo data. Done when: results and the next action are legible at both widths, colour and type work together, and the primary action is not displaced; removed-decoration counts do not prove quality.
```

Only include file names or selectors you actually saw; otherwise describe the element.

### Scope and limits (folded)

- **Context:** product, target user, page goal, the roles and tasks walked. Say whether they came from the user or were assumed, and which problems depend on the assumption.
- **What was reviewed:**
  - input type (screenshots, link, code, recording) and where the screens came from;
  - platform and the standard used, in words;
  - page type;
  - widths and theme;
  - review mode (standard review or full accessibility audit).
- **What the input couldn't show:** e.g. native pop-up panels (judged from code), states that need server data, other widths, exact colours, motion, keyboard behaviour.
- **Not checked:** what was out of scope or impossible with this input, and how to check it. E.g.:
  - "the task 'Change payment method' was not executed: no interactive access; send a screen recording of it";
  - "loading and error states: send a recording or a link where they can be triggered";
  - "Reflow/text resizing: list actual methods and images; explain the specific input or tool obstacle and follow-up evidence for any missing check";
  - "animations: need a browser or a recording".
- **Coverage:** the main report gives only the actual page/state, component, geometry and asset coverage summary, unchecked items and reasons, plus a working-attachment link. Report only coverage supported by records; “everything checked” is not evidence.

**Working attachment (reuse existing notes):** retain the component inventory, capture plan, geometry comparisons, state comparisons and asset notes here. Link existing task logs rather than copying them. This adds neither a registry nor an audit step; keep detailed tables out of the main report.

| Page/state/object range | Compared objects and reference, or asset purpose | Evidence location | Conclusion and limits |
|---|---|---|---|
| {specific block/component/asset and inspected instance range} | {edge/baseline/hierarchy; state-log link; or asset purpose and group comparison} | {existing screenshot and local position, measurement record or recording position} | {Pass, issue short title, N/A, or Not checked with reason} |

- Geometry follows `geometry-check.md` §5, states `input-modes.md` §1.2, and assets `aesthetic-creativity.md` §3; passed checks also retain actual comparisons and evidence.
- Repeated structures may share a record listing inspected locations and exceptions; do not extrapolate one representative to the whole page. Mark inapplicable comparisons N/A and missing necessary evidence Not checked. Do not mechanically create a rule×block matrix.
- State records retain the action, before/after evidence, expectation and outcome. Asset records distinguish source quality from each placement's rendering. Label code-only conclusions honestly, without claiming the open panel or behaviour was observed.

---

Parts adapted from unslop (Damir Sokolovsky, CC BY 4.0, https://github.com/heydamir/unslop); changes listed in `standards.md`.

Sources and full attribution for this file: `standards.md` → Sources by file. Not needed during a review.

Redline domain counts, below-title topic tags, collapse behavior and typography/spacing are owned by `redline-page.md`; this template does not redefine them.
