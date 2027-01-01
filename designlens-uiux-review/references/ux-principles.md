# UX Principles — Task-Centered Review Criteria

UI handoff: reuse F2/C1/C2/C5 for visible hierarchy/state/label cues. This file examines task outcomes without rejudging the same visual cause. Equally important choices may have equal emphasis; check purpose cues and recovery paths under component rules. Pure decoration/style preferences go to Step 7, not automatic flow defects under minimalism.

Use during Step 6, together with the task walkthrough log from Step 3.2 (`task-walkthrough.md`). The walkthrough shows where users get stuck; these questions and principles explain why and what to change. UX findings are usually **Reasoned** or **Observed**; they become Confirmed only when the evidence holds for the stated user and task (see `evidence-and-severity.md`). Always tie a UX finding to the **core task** from Step 2.

## The four review questions (in order)

### Q1. What does the user need to accomplish?
Write the core task as one sentence: "*[User]* wants to *[goal]* by *[key action]*." Break it into the steps the interface requires. If you cannot write this sentence, return to Step 2 — context is missing.

### Q2. Does the page clearly guide the next step?
- Are the next-step choices clear and appropriately emphasized? Do not force a single primary action when choices are equally important or should remain neutral.
- Do labels say what will happen ("Create invoice") rather than vague verbs ("Submit", "OK", "Continue" with no context)?
- Is the user's current position clear (progress indicator in multi-step flows, active nav item, page title)?
- After an action, does the interface say what happened and what to do next?
- Does each step open in the right container (inline, popover, dialog, drawer, sheet, full screen, new page)? Judge with `interaction-containers.md` IC1–IC8.

### Q3. Are there dead ends, unnecessary steps, or hidden functions?
- **Dead end:** a state with no way forward or back (empty state with no action, error with no recovery, success page with no next step, modal without close).
- **Unnecessary step:** repeated confirmations without risk or business justification, re-entering known data, forced account creation before value, extra screens that only show information.
- **Hidden function:** key actions only in hover menus, overflow "⋯" menus, gestures, or icons without labels; features reachable only by guessing.
- Count only observed or verified paths; leave unknown counts unknown and label proposed simplification separately.

### Q4. Does the information hierarchy support the core task?
> Layout-level hierarchy, grouping, first-screen and density problems are reported in the page layer (P1–P7); here, check only whether the order of information matches the task flow.

- Is task-critical information first and most prominent?
- Is secondary content (marketing, stats, decoration) competing with the task?
- Are related items grouped and ordered in the sequence the user needs them?
- Does progressive disclosure hide advanced options without hiding essentials?

---

## Principles (with sources)

### Task completion / effectiveness & efficiency
ISO 9241-11 defines usability as effectiveness, efficiency, and satisfaction for specified users, goals, and context. Ask: can the task be completed at all (effectiveness)? with reasonable effort (efficiency)? without frustration (satisfaction)? You cannot measure efficiency or satisfaction from a static review — speak to obstacles you can observe, and recommend user testing for the rest.

### Visibility of system status (Nielsen #1; ISO 9241-110 self-descriptiveness)
The user should always know what is happening: loading, saving, saved, failed, which step they're on, what's selected, filter state. Look for silent actions and spinners with no context.

### Match between system and the real world (Nielsen #2)
Use the user's language, not internal or developer terms (e.g. "null", "payload", status codes, database field names) — a common AI-generation leak.

### User control and freedom (Nielsen #3; ISO 9241-110 controllability)
Cancel, back, undo, close, edit after submit. Check that the user can exit any flow and reverse mistakes.

### Consistency and standards (Nielsen #4; ISO 9241-110 conformity with user expectations)
Same thing, same name, same place. Follow platform conventions.

### Error prevention (Nielsen #5; ISO 9241-110 error robustness)
Constraints (date pickers, masks, disabled-until-valid with explanation), sensible defaults, inline validation, confirmation or undo for destructive actions. WCAG SC 3.3.4 for legal/financial/data submissions.

### Recognition over recall (Nielsen #6)
Show options, recent items, and context instead of requiring memory; use C5 to verify persistent, on-demand or sufficiently contextual purpose cues; report disappearing placeholder-only labels when no other adequate explanation exists; don't make users carry information between screens.

### Flexibility and efficiency (Nielsen #7; ISO 9241-110 individualization)
Shortcuts and bulk actions for frequent users, without burdening newcomers.

### Aesthetic and minimalist design (Nielsen #8)
Every extra element competes with relevant ones. Particularly relevant to AI-generated pages that add decorative stat cards, testimonials, gradients, or redundant headings.

### Help users recognize, diagnose, recover from errors (Nielsen #9; WCAG 3.3.1, 3.3.3)
Error messages in plain language, located near the problem, explaining how to fix; input preserved after error.

### Help and documentation (Nielsen #10)
Contextual help where the task is non-obvious; not a substitute for clear design.

### Progressive disclosure
Show what most users need first; reveal advanced or rare options on demand. Failure modes: everything shown at once (overload) or essentials hidden (hidden function).

### Suitability for the task & learnability (ISO 9241-110)
The dialogue supports the task without unnecessary steps and is learnable by the target user.

### Cognitive load
Number of decisions per screen, competing choices, jargon, long forms without grouping. Judge relative to the target user — mark as Reasoned.

---

## Flow-specific checks (recordings, multi-screen inputs)
- Entry point: does the first screen make the purpose clear?
- Each transition: feedback present? state preserved on back?
- Forms: grouped, ordered logically, validation timing sensible, errors recoverable without data loss.
- Completion: clear success state and next step.
- Failure paths: network error, empty results, permission denied — shown or not checked?

## Writing UX findings
State: **the task step → what the user would experience → evidence → principle**. Example:
> On the checkout step, the only button reads "Next" and sits below the fold; a first-time buyer may not see how to continue. *(Observed: button position in screenshot. Reasoned: impact on first-time buyer.)* — Nielsen #1, ISO 9241-110 self-descriptiveness.
