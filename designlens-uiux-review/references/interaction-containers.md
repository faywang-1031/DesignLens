# Interaction Container Choice (IC1–IC8)

**Boundary with UI checks:** choose containers based on actual task barriers. Device, length, count and recommended patterns here suggest alternatives, not automatic rejection of an effective container. Reuse C3/C4 structure/feedback evidence, adding task relationships without another execution pass. Apply applicability, existing-path and preservation checks from `evidence-and-severity.md`.

Where a piece of content or a sub-task opens:
- inline on the page;
- a popover or menu;
- a toast or banner;
- a dialog;
- a drawer or side sheet;
- a bottom sheet;
- a full-screen view;
- a new page or window.

The wrong choice interrupts people for nothing, hides what they need to see, squeezes a long task into a small box, or sends them away for a two-second edit.

## 0. Which domain, and how this file is used

- **Domain: UX (interaction design).** The choice depends on the task, not on looks:
  - must people respond before going on?
  - do they need to see the page underneath?
  - how long and complex is the content?
  - how often do they do it?
  - which device are they on?

  The container itself is a UI component, so the decision is made here and its visible execution is checked in the component layer (C3 structure, C12 internals, C4 feedback messages).
- **Choose the full topic path from the actual root cause** (`finding-taxonomy.md`). Rule IDs IC1–IC8. Basis tier ③ (design-system and platform guidance, NN/g research). Keyboard and screen-reader behaviour of overlays stays in C3-6 (tier ①).
- **When it runs: Step 6 UX review.** Walk the core task step by step. For each step that opens a container (or a new page), judge it in its interaction and scenario: what the person is doing, what they need to keep seeing, how often they do it, and on which device. The containers to look at come from the Step 5 component inventory and the Step 3 code sweep; a container known only from code is judged from its content and trigger, labelled "declared in code".
- **Relationship to C3-1:** reuse component structure and visual evidence, adding only missing task relationships. Cite an adequate existing conclusion; attribute the root cause to C3 or IC once without repeating evidence collection.
- **Evidence:** needs the opened state (screenshot or recording) and the task context. The container type and its content are Observed; the effect on the task is Reasoned. Confirm when both the content and the task need are visible; otherwise the finding is a Hypothesis.
- **Not here:**
  - The overlay's close button, title, and order → C3-2 to C3-4.
  - Overlay on overlay → C3-5.
  - Which feedback component for a message (toast vs dialog) → C4-1.

---

## 1. The containers

| Container | Blocks the page? | Holds | Typical names |
|---|---|---|---|
| **Inline** (expand in place, inline edit, accordion) | No | A few fields or details that belong to one row or section | — |
| **Popover / toggletip / menu** | No; closes on outside click | A small amount of information or a few related choices tied to one control | Ant Popover, Dropdown, Popconfirm · Carbon Popover, Toggletip · M3 Menu · HIG Popover, Menu |
| **Toast / snackbar / message** | No; disappears | A short result of an action, optionally one undo | Ant message · Carbon Toast · M3 Snackbar |
| **Banner / inline notification** | No; stays | A persistent, non-blocking notice about the page or a section | Ant Alert · Carbon Inline notification · M3 Banner |
| **Alert / confirmation dialog** | Yes | One decision: confirm, cancel, acknowledge | Ant Modal.confirm, Popconfirm · Carbon danger modal · M3 Dialog · HIG Alert, Confirmation dialog / Action sheet |
| **Modal dialog** | Yes | A short, focused sub-task that needs input before the flow goes on | Ant Modal · Carbon Modal · M3 Dialog · HIG Sheet (modal) |
| **Non-modal panel / drawer / side sheet** | No (standard) or yes (modal) | Details, filters, or settings that act on the page people keep looking at; a temporary sub-task inside the current one | Ant Drawer · Carbon for IBM Products Side panel · M3 Side sheet · HIG Panel (Mac), nonmodal Sheet (iOS) |
| **Bottom sheet** (phones) | Standard: no · Modal: yes | Choices, actions, or supporting content on a small screen | M3 Bottom sheet · HIG Sheet with medium / large detents |
| **Full-screen modal** | Yes | A complex or multistep task, or immersive media, started from the current page | M3 Full-screen dialog · HIG full-screen modal · Carbon for IBM Products Tearsheet |
| **New page / route** | — | Content people browse, compare, come back to, share, or bookmark; long or growing content; whole workflows | — |
| **New window** (desktop) | — | A self-contained task people work on alongside others, e.g. editing a document | HIG: separate window on Mac |

## 2. Select candidate containers by task

Combine relevant conditions; table order, device and content counts do not decide the form. Identify an observed task obstacle before comparing candidates. Sources describe design practices, not universal prohibitions.

| Task condition | Candidates and trade-offs |
|---|---|
| Brief result or notification | Inline feedback, toast or banner; persistent information must remain available. Consider modality only when a response is needed. Reuse C4. |
| Confirm, discard or delete | Choose inline confirmation, a confirmation overlay or the existing flow by risk, recoverability and existing paths; do not add confirmation merely because an action is low risk. |
| Small amount of control-related content/options | Menu, popover or picker; compare a sheet when compact space or reach is inadequate. |
| Must compare with the current page | Inline expansion, a nonmodal panel or split view that retains needed context; details need not always leave the page. |
| Short focused subtask | Dialog or sheet with explicit submission, cancellation and return relationships. |
| Long, complex or growing content | Compare more space, grouping, a page or full-screen view when actual space/navigation/context obstructs the task; tabs/tables alone do not require a page. |
| Sharing, bookmarking or restoring a deep link | Addressable state and correct Back behavior, through a page or a routed overlay. |
| Frequent repeated operations | Compare inline editing, a persistent panel and existing overlays using actual task costs; preserve commit timing, permissions and recovery semantics. |

At target widths check space, occlusion, reach and exit. Centered, bottom and side placement are not fixed answers. Apply a platform hard requirement only when verified and applicable. Avoid irrelevant interruption and confusing nesting; nested menus/pickers are judged by clear hierarchy, closure and return, not overlay count.

## 3. Checks

| Rule | Concrete obstacle needed for confirmation |
|---|---|
| **IC1 Unnecessary interruption** | Optional notifications, promotions or feedback requests block the task; distinguish required notices and critical system alerts. |
| **IC2 Container cannot accommodate content** | Open-state evidence shows inaccessible content/actions, fragmented reading/comparison or confusing complex navigation; long forms, tabs and tables are cues, not defects. |
| **IC3 Required context is obscured** | The container hides objects needed for entry/decisions and available paths do not support effective comparison. |
| **IC4 Repeated opening for frequent work** | Observed repetition adds steps or position-recovery burden; do not confirm assumed frequency or context. |
| **IC5 Inadequate device adaptation** | Target width causes insufficient space, occlusion, poor reach or unclear dismissal; centered phone popovers or desktop bottom sheets are not inherently defective. |
| **IC6 Container breaks navigation** | Layered views break Back, lose position, or fail an explicit sharing/restoration need; routed overlays may satisfy these needs. |
| **IC7 Closing loses input** | Existing dismissal/Back unexpectedly loses uncommitted input without effective protection/recovery; inspect existing paths before proposing capabilities, and do not presume autosave is required. |
| **IC8 Small task loses context** | A page transition loses needed position, filters or comparison information and creates recovery burden; using a page for a small task is not itself a defect. |

Evidenced task barriers, failed recovery or data loss are Issues; describe actual consequences. Effective alternatives that are merely preferences are Suggestions. Group keyboard, screen-reader and pause details for display; route by audit mode. In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings.

## 4. Put the container decision in the existing fix item

Reuse the single item in `report-template.md` and `repair-reference.md`, not a second six-point checklist. Explain the trigger/task obstacle, retained or replacement container, organization of existing content, relevant commit/exit/return behavior and target-width result. Include only relevant details. Choose component examples through the common resource selection, not forced migration to the audit baseline's library.

Distinguish read-only previews, immediate settings and explicitly submitted forms; do not require Cancel/Save everywhere. Autosave, undo, steps and new routes depend on business capabilities. State unknowns and conditional proposals instead of assuming support; preserve required commit timing, permissions, data and core flow when changing containers.

| Observation and cause | Concrete fix example (requires matching evidence) |
|---|---|
| A member drawer squeezes the activity table into horizontal scrolling and prevents comparison with the list | Compare more usable width or a nonmodal split view while preserving list context. Use a detail page only when confirmed independent-browsing/deep-link needs cannot be met; define the return position. Tab count alone does not decide. |
| A phone date overlay obscures the input and confirmation action | Use a panel that fits the calendar and actions at the target width, retaining date constraints and commit timing. A bottom sheet is a candidate; verify visibility, reach and return. |
| A subscription modal interrupts article reading | Move the existing subscription entry to a relevant nonblocking area while retaining the capability; timing and dismissal memory follow existing requirements, not invented timings or storage support. |
| Frequent order-status editing repeatedly opens a single-field modal | Use inline editing while retaining Save/Cancel, permissions, validation and feedback. Propose save-on-selection plus Undo only if immediate submission and real recovery support are confirmed. |


---

Sources and full attribution for this file: `standards.md` → Sources by file. Not needed during a review.
