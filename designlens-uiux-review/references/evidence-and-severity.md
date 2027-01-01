# Evidence & Finding Types

## Evidence types
Label every finding with one or more of these. If a finding combines types, label each part.

| Type | Meaning | Examples | Can support Confirmed? |
|---|---|---|---|
| **Measured** | Actual values obtained from computed styles, DOM, tools or reliable input | Contrast of actual foreground/background; runtime bounding boxes; recording timestamps | Yes, within the measured state and scope |
| **Code declaration** | Verifiable values, implementation or branches in source; not proof of execution | Declared font size, font stack, colour token or state branch | Can confirm declaration/implementation facts; presentation and behaviour need screens, runtime measurements or execution evidence |
| **Observed** | Directly visible or reproducible, without a number | Truncated text cannot be obtained in full; actual focus is invisible; an empty list does not explain the result; unjustified differences between matched button roles/states | Yes, subject to applicability and sufficiency below |
| **Observed (screenshot)** — geometry | A comparison of positions, gaps, or sizes read off a screenshot in the geometry check, optionally with an approximate distance | "the card's bottom padding is about twice its top padding"; "the label starts about 8 screenshot px (about 4 CSS px) right of the inputs below" | Yes, as Observed. The distances are estimates written "about N", never Measured |
| **Reasoned** | A judgement from UX principles applied to the stated user/task | "first-time users may not notice the action in the overflow menu" | Only when combined with Observed/Measured evidence and the context is stated by the user (not assumed) |

## Basis tiers

The tiers below explain internal judgement boundaries; no per-finding tier field is required or displayed. Each finding instead carries the topic path from `finding-taxonomy.md`. Evidence type, sufficiency and finding-type requirements remain.

| Tier | Meaning | Example | Strength |
|---|---|---|---|
| ① Hard floor | The minimum of the selected UI standard's accessibility floor (WCAG A/AA on the web; HIG, M3 minimums for native apps) | body text contrast fails; iOS control below 28×28 pt | Issue when supported by sufficient evidence |
| ② In-page consistency | The page compared with itself: same-role elements differ, hierarchy inverted, grouping looser inside a group than between groups, information contradicts itself | two cards of the same kind use different title sizes | Issue when supported by sufficient evidence |
| ③ Convention & baseline | The selected UI standard's design baseline (Ant Design, IBM Carbon, HIG, M3 component guidance), typography principles, typical page structures, NN/g research, Laws of UX and Gestalt principles | a form page laid out in three columns; body lines far too long | Issue for an observable barrier; when it merely differs from convention with no observable consequence, a Suggestion |
| ④ Aesthetic judgement | Style, character, AI taste | the palette looks cheap; the default purple gradient | Suggestion only |

- Never present a ②③④ basis as a WCAG or platform requirement.
- If the basis is inferred (e.g. "small" inferred from a design system's smallest type step), say "inferred".
- **Deviating from a guideline is not a defect.** Design systems, typical structures, and laws/principles are tier ③: confirm only when the deviation makes something hard to read, hard to find, easy to mis-tap or misread, or causes in-page inconsistency; otherwise it is at most a Suggestion.
- **Principles explain; they are not evidence on their own.** When citing Laws of UX, Gestalt principles, or ISO presentation principles, first state the observable consequence. Numbers inside laws (e.g. "7±2") are not pass/fail thresholds.

### Writing tier ② findings
1. **Identify the reference.** Compare peers of the same role and level for consistency. For related parts explain the expected alignment between axes, edges or anchors and the visible difference.
2. **Consider intent.** Check whether hierarchy, state, emphasis or optical correction explains the difference.
3. **If unsure whether it is intentional**, make it a Hypothesis: "if not intentional, then …".

**Applicability precedes failure:** match role, state, theme, density, content, platform and user constraints, excluding valid variants. This boundary also governs convention wording such as “must/only” in platform appendices. Retain verified applicable requirements; do not promote recommended defaults, counts or positions into hard thresholds. Unavailable states are Not checked; create To verify findings only for specific locatable suspicions, not every missing screenshot.

Code proves declarations, not automatically runtime results; screenshot scale does not establish font size or actual hit areas. Use `input-modes.md` separately for appearance, state and behaviour evidence.

## No-fabrication rules
1. Do not invent existing values or outcomes: sizes, spacing, type, contrast, timing, steps and business results need input, measurement or a verifiable source. State the source and applicability of thresholds. Repairs may propose new design values, labelled as design proposals with purpose and verification conditions, not current measurements, proven improvement or universal requirements. Screenshot estimates follow item 3.
2. If you compute a value, show its inputs (e.g. "#767676 on #FFFFFF = 4.54:1"). If an input is uncertain (background from ancestor unknown), the result is not Measured.
3. From screenshots, use comparisons, not numbers: "smaller than the adjacent buttons", "lighter than body text". **Only exception:** the geometry check (`geometry-check.md`) may give distances read off the screenshot, always "about N screenshot px". Add "about N CSS px" (or pt / dp) only when the capture scale is known. These are labelled "Observed (screenshot)" and never presented as Measured. Font sizes and contrast ratios are never estimated from a screenshot.
4. Don't cite a standard number you are not sure of. If unsure of the SC number, name the principle instead.
5. Don't predict business outcomes ("will increase conversion by…").
6. When a measurement would settle the question, tell the user how to get it (browser devtools, a contrast checker, keyboard testing, a screen reader, a usability test).

## Sufficiency test (Step 8 decision)
A candidate is a **Confirmed Issue** only if ALL are true:
- **Located:** you can point to the specific element, screen, or step.
- **Evidenced:** supplied Measured/Observed evidence supports the claim; code declarations may establish implementation facts only, without extending them to rendered or behavioural conclusions.
- **Attributable:** it violates a named principle, standard, or clear functional expectation.
- **Context-independent or context-given:** it is a problem regardless of context (e.g. a contrast failure, a clipped label), or the user stated the context it depends on.

When confirmation is not supported, distinguish: a specific locatable suspicion with missing evidence is an Issue marked To verify; state the unknown, cause and smallest verification. Missing footage or unavailable interaction without a suspicious clue is Not checked, not a finding. Aesthetic directions, preferences and optional enhancements are Suggestions; do not disguise an unverified defect as a Suggestion.

To verify is an evidence status, not a third finding type. Visible defects sufficiently established by screenshots may be confirmed; unexecuted behaviour or flows cannot be confirmed from a paper walkthrough alone.

### Existing-path check before an absence claim

Before saying “missing”, “cannot”, “no recovery” or “unsupported”, or proposing a fix for that claim, check directly relevant existing routes: search clear, All, back, menus, cancel/undo, retry, existing edit or submit entries. Check related routes, not an exhaustive inventory of the product.
- Record briefly in the finding evidence: “entry checked → state/result → why it still fails the task”. Use authorized interaction when available; identify code, replay or screenshot evidence otherwise, without claiming hands-on testing.
- An entry absent from a partial screenshot, or a route not verified, means a named unknown and To verify, not proven missing functionality. If an effective route exists, report only evidenced discoverability/efficiency friction or a Suggestion, not absence.
- An alternative route completing the business goal does not automatically meet an explicitly required interaction or acceptance criterion. Record the two separately: assigning staff may advance a task without implementing explicitly required drag-and-drop. Unclear requirements remain To verify; do not invent capability requirements.

## Finding types (Step 10)

Use only Issue and Suggestion, without severity grades or impact-based ranking. An Issue is an evidenced defect; a specific suspected defect without sufficient evidence stays To verify. A Suggestion is an aesthetic direction, preference or optional enhancement without an established defect. Proven competing actions, blocked core tasks and failed recovery are Issues: describe the actual consequences rather than downgrading them to Suggestions.

Keep topic, type and evidence status separate: `finding_type` is `Issue` or `Suggestion`; `status` is `Confirmed` or `Unconfirmed` (To verify). Do not use a severity field. Explain the basis and dependencies of Suggestions; do not invent generic recommendations to fill the list.

Identify the object and testable expectation. Verify visual deviations against design rules, comparable peers or internal geometry. Task failure is not required. A located observation against an applicable requirement or like-for-like reference with a demonstrated mismatch is Issue / Confirmed. A specific suspected failure missing key evidence is Issue / Unconfirmed with a check to perform. A supported preference is a Suggestion. Confirmation applies to the observation, not assumed benefits. Missing evidence alone is Not checked.

### Merging, accessibility and counts

- Normally merge only a shared root cause and repair decision, preserving all locations. Same kind, topic or frequency alone does not justify merging. Keep independent causes separate; F/C/P/UX references to one finding do not add counts.
- In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings.
- Every deduplicated independent finding has its own `finding_id`, primary topic path, Issue/Suggestion type, evidence status, locations, impact and fix. Merge only a shared root cause AND repair decision; accessibility membership, multiple criteria or multiple screens do not change this rule. Confirm each independent finding separately; confirmation never propagates from one group member to another.
- Route each cause first. Semantics, naming, ARIA, focus code, skip links or live-region declarations alone, with no observed barrier, stay folded in standard mode even for confirmed declarations or suspected behaviour. Include location, evidence and brief fix only there. Exclude from summary, main list, repair JSON items, evaluation and redlines. Check other naming sources before inferring a missing name from absent aria-label.
- For the same cause, observed keyboard blockage, incorrect announcements or visible focus loss produce one main finding with code evidence, excluded from A. Measured contrast, target size and reflow remain eligible even when measured via DOM.
- Main N = Issues I + Suggestions S, I = Confirmed C + To verify H. Deduplicate domains, main fixes and evaluation by finding_id. Standard detail-only count A stays outside N. In full audits details reference main IDs without recounting.
- AI-taste intensity describes overall style, not issue severity; preserve the existing hit and intensity rules and count. Actionable style observations remain Suggestions.

## Number of findings

Report all evidenced Issues, specific To verify candidates and actionable Suggestions, without a cap. Control length through shared-root merging, accessibility display groups and folded detail, not deletion of independent findings. Use applicable platform thresholds; deviation from a recommended default is not automatically a defect, and missing evidence is not a pass.

**Before listing** classify code_only_accessibility explicitly for every deduplicated candidate. Optionally run python -X utf8 scripts/route_findings.py with intermediate JSON on stdin containing review_mode (standard default or full) and items with finding_id and that Boolean. Only main feeds main report and fixes. Use detail_only exclusively for folded details. Strip intermediate fields before final export. Apply the same rule manually without scripts.
