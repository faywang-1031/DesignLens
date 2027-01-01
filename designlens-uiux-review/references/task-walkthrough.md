# Task Walkthrough

Step 3.2 (walk the tasks) and Step 6 (analyse the walk). The aim is to use the product the way its target user would:
- with a goal;
- seeing only the screen;
- one action at a time;
- then report where they would get stuck.

**What this is and isn't.** This is an expert walkthrough. It combines the **cognitive walkthrough** (four questions at every step; Wharton, Rieman, Lewis & Polson, 1994) with task-based inspection. It approximates how a first-time user would get on; it is **not a usability test**:
- AI doesn't hesitate, misread, or get tired like a person;
- AI may already know from the code what a button does.

So the report always recommends checking the task failures it finds with a few real target users. Five users per round is the usual starting point (Nielsen, "Why You Only Need to Test with 5 Users").

---

## 1. Roles and tasks (from Step 2)

Reuse Step 2 roles and tasks without reconfirming them. Ask only about new assumptions that affect conclusions; retain unconfirmed dependencies as assumptions.

**Roles (1–2):** for each:
- who it is;
- what they want;
- how much they know (first-time or returning, expert or not);
- device and situation, e.g. "a restaurant owner checking yesterday's sales on a phone between orders, first week using the app".

**Tasks (3–5):**
- **Core task:** always included.
- **Add the tasks the product exists for:** the first-use task (onboarding, first entry), a frequent task, and a recovery task (fix a mistake, undo, cancel).
- **For each task, write:**
  - the role;
  - the goal in the user's words ("find out whether my order is on its way");
  - the starting point (screen and state);
  - the **completion criterion**: what on screen proves it's done;
  - any data it needs (demo data; never real accounts or payment).

**Step comparison:** record observed steps; compare the shortest path only among verified routes, otherwise write Unknown. Label a proposed shorter flow as a design proposal.

## 2. How to walk

Use the first route that works:

| Route | When | How |
|---|---|---|
| **A. Web** | Runnable page | Use only `capture_flow.mjs`. Inspect the starting view and extend the plan from what is visible. Replay to each target per `input-modes.md` §1.3. |
| **B. Unsafe to replay** | State cannot be restored | Retain existing views and use supplied recordings or images, identifying unexecuted steps. |
| **C. Native app** | iOS simulator or Android emulator reachable (`native-capture.md`) | The same replay-and-extend with a Maestro flow (`scripts/plan_to_maestro.py`, one state), or the user follows the task on a device and records it |
| **D. Recording** | The user gives a screen recording of each task | Follow the recording frame by frame; you can't choose actions, so judge only the path shown |
| **E. Paper walkthrough** | Static screenshots only | Reason through the screens and label Not executed. Judge visible facts normally; behaviour becomes To verify only with specific clues, otherwise Not checked. |

**Rules while walking:**
- **Screen only.** Decide each action only from what is visible. When you know from the code what a control does, ignore that knowledge. Write what a first-time user in this role would expect from the control's look and label, and judge with that.
- **One action per step:** a tap, a typed field, a scroll, a back.
- **Use only what the user would use.** No typing URLs, no deep links, and no keyboard shortcuts unless the role would know them.
- **When stuck:**
  - If after two tries you can't find how to continue, or you have gone back three times, mark the step as a **failure point** and write what the user would probably do (give up, ask support, guess).
  - Then, as the reviewer, find the way on (you may now use your knowledge of the code) so the rest of the task can still be checked. Write "continued with reviewer knowledge" from that step.
- **Read-only:** demo data and local prototypes. On a live site, never submit, buy, post, delete, or sign in with real accounts. Stop the task before such a step and write "stopped before payment".
- **Capture during steps and reuse:** save newly reached views or material state changes as `{task}-{step}.png`; reference existing evidence under the same conditions instead of recapturing. Do not explore the whole task path first for capture. File names remain working notes.

## 3. Step log (working notes)

Keep one log per task. It is the evidence for Step 6; the report shows only the results (§7).

For state changes, reference before/after screens or recording positions in the existing See/Happened/Feedback fields and compare with expectations. Do not describe simultaneous static states as an executed transition. Link this log entry from the working attachment without copying it; see `input-modes.md` §1.2.

| Step | Want to | See | Try, and why | Happened | As expected? | Feedback / wait | Four questions |
|---|---|---|---|---|---|---|---|
| 1 | open my latest order | order list, newest first | tap the top card, it looks tappable | order detail opens | yes | instant | all yes |
| 2 | see where the rider is | "Delivering" status, small "View route" text | tap "View route", it's the only route-like label | a sheet opens over the detail, showing the map | partly: expected a full screen | none, no loading indicator during about a 2-second blank | Q2 doubt: "View route" is small grey text |

## 4. Four questions at every step

| Question | A "no" usually means |
|---|---|
| **Will the user try to do the right thing?** Does their goal lead them to this action, or would they look for something else first? | The task needs a step users don't expect (e.g. must "activate" before using), wording is the system's not the user's |
| **Will they notice the right control is there?** | Hidden, too small, below the fold, behind an icon without a label, looks like decoration |
| **Will they connect the control with what they want?** | The label or icon doesn't say what it does, two controls look alike, the control does something different from its name |
| **After acting, will they see that they're getting closer?** | No feedback, slow without an indicator, the screen changes but the result isn't visible, they land somewhere unexpected |

Mark each question yes / doubt / no in the log. Every "doubt" or "no" becomes a candidate issue in Step 8.

These are inspection clues, not automatic failures. Normal scrolling, familiar unlabelled icons and equal emphasis for equal-priority actions can be appropriate. Judge against the task, existing paths and actual screens, reusing UI evidence.

## 5. Error and edge paths

Select applicable error and edge paths below according to task risk and available input. Execute only when safe, without a per-task quota. Reuse covered paths; record unexecuted paths as Not checked with reasons:
- **Invalid input:** wrong format, a required field left empty, too long.
- **Change of mind:** cancel midway; system or browser back; close an overlay with input in it.
- **Interruption:** refresh or leave and come back mid-task; a second tab.
- **Double action:** press the main button twice; slow network if it can be simulated.
- **Edge data:** empty list, no results, very long names, many items.
- **Permission or state:** a feature not available, an expired item, a finished order.

Write what happened and whether the user can recover, keeping what they entered.

## 6. Results per task

| Result | Meaning |
|---|---|
| **Completed** | Reached the completion criterion without a failure point |
| **Completed with difficulty** | Reached it, but with doubts, backtracking, or a detour |
| **Failed** | A failure point a first-time user in this role would likely not get past |
| **Not executed** | Paper walkthrough or recording only; judged from the screens |
| **Stopped** | Couldn't continue safely (payment, real account) |

Also record:
- observed steps vs the verified shortest path (Unknown when unverified);
- backtracks and dead ends;
- waits without feedback;
- the failure point and its cause.

Give durations only when supported by tool/recording timestamps or a visible clock; otherwise describe “blank screen without feedback while waiting”, without estimating seconds.

## 7. From the walk to the report

Before attributing a failed task to a missing entry or capability, apply the existing-path check in `evidence-and-severity.md` and record the entry, result and evidence mode; an untried route is not a verified failure.

- **Candidates:** every failure point and every "doubt" or "no" goes to Step 8 as a candidate. Evidence is the step's screenshot, Observed, plus the reasoning about the role, Reasoned.
- **Type and status:** proven failure points are Issues; describe difficulty, complete blockage or data loss without grading. Preferences are Suggestions. Visible UI facts sufficiently supported in paper walkthroughs may be confirmed; unexecuted behaviour is To verify only with specific clues, otherwise Not checked. Group keyboard, screen-reader and automatic-content pause details for display; route by audit mode. In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings.
- **Topic:** select a full path from `finding-taxonomy.md`: usually UX flows; a missing capability or incorrect execution belongs to Product functionality; a purely visual usability cause belongs to UI standards. Preserve the original topic group and subtype; count one finding once.
- **Report:** the folded section "Task walkthrough" (`report-template.md`) gives, per task:
  - the role;
  - the result;
  - observed steps vs verified shortest (Unknown when unverified);
  - where and why it got stuck, in words, referring to the problem's short title.

  If any task failed, the summary says so, and the report recommends a short test with real target users for those tasks.
- **Step logs and step screenshots:** save in the output folder and link from the working attachment in `report-template.md`; keep only the summary in the main report.

---

Sources and full attribution for this file: `standards.md` → Sources by file. Not needed during a review.
