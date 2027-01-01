# DesignLens

**Find UI problems, see the evidence, and give your coding agent a repair plan.**

DesignLens is a UI/UX review skill for Codex and Claude Code. Start with a screenshot, recording, URL, or local project. Get annotated screens, specific fixes, and criteria for checking the result.

[Download v0.9.56](https://github.com/faywang-1031/DesignLens/releases/download/v0.9.56/designlens-uiux-review-v0.9.56.zip) · [Quick start](#quick-start) · [Annotations](#visual-issue-annotations) · [Examples](#more-examples)

## Before & after

![Driftwood desktop before and after. A scenic illustration and slogan give way to a clear trip offer, a coastal photo and a labeled booking form.](assets/showcase/hero-comparison.png)

**Driftwood · Campervan rentals** — How many people can sleep in a van? What does a night cost? The redesign answers both questions above the photo and puts the fleet comparison one click away.

DesignLens v0.9.56 produced the reviews and repair plans. A coding agent applied the approved changes to separate copies of the demo projects.

## What DesignLens does

| Review area | What the review helps you do |
| --- | --- |
| Layout and components | Compare spacing, alignment, icon placement, text contrast, and control states across screen sizes. |
| User journeys | Follow a task from the first action through errors, recovery, and confirmation. |
| Visual identity | Identify generic styling, distracting decoration, and gaps between the brand and its typography, color, imagery, or graphics. |
| Evidence and priorities | Separate confirmed issues from design suggestions and flag anything that still needs a live check. |

## Visual issue annotations

Open the HTML report and select a finding. The page highlights the affected elements and shows the reasoning and suggested fix alongside them. Switch between screens or replay the review in English or Chinese.

![DesignLens highlights the three step markers and the connector on the Driftwood page. The selected finding appears in the side panel.](assets/showcase/annotation-overview.png)

## From findings to fixes

On Driftwood, the dashed line ran **21.5 px below the centers** of the three step markers. Expand **More details** to see the evidence and the acceptance criteria.

![The original connector grazes the bottom of the circles. The corrected connector runs through their centers. The evidence panel specifies a tolerance of one pixel.](assets/showcase/annotation-detail.png)

The fix positions the line halfway down each marker. Check that the centers line up within **1 px** on desktop and that the line disappears when the steps stack on mobile.

## More examples

### Bike fleet dashboard

QingRide gives the district map more space and moves the selected district’s figures beside it. The operator can inspect a district without covering its neighbors.

![QingRide before and after. A dark fleet dashboard with a floating map panel becomes a light workspace with a larger map and a separate district summary.](assets/showcase/dashboard-comparison.png)

### Staff scheduling

Shiftplan brings the staffing gap into the schedule header. The manager can see which day and shift need coverage without opening the reminder.

![Shiftplan before and after. The redesigned weekly schedule puts an open Saturday shift above the team grid and shows shift times as bars.](assets/showcase/saas-comparison.png)

### Coffee subscriptions

Shanye Coffee replaces the mountain illustration with a close view of the bag and tasting card. The opening copy now includes the bag size and grind options.

![Shanye Coffee before and after. The original landscape gives way to a bag of coffee, a tasting card and subscription details.](assets/showcase/ecommerce-comparison.png)

<details>
<summary><strong>See Driftwood on mobile at 390 px</strong></summary>

The form trades a compact row of date fields for full-width controls. The new layout takes more scrolling, but each date now has more room.

![Driftwood at 390 pixels before and after. The redesigned mobile screen shows pricing, a campervan photo and stacked booking fields.](assets/showcase/mobile-comparison.png)

</details>

*Screenshots come from demo projects. The dashboard, scheduling, and coffee examples were translated into English for display. The campervan image is AI-generated concept artwork.*

## How it works

1. **Set the task.** Describe who is using the interface and what they need to accomplish.
2. **Review the evidence.** DesignLens inspects the screens, measures the live interface when available, and checks the task against relevant design principles.
3. **Choose the scope.** Request focused repairs or a broader visual direction informed by design references.
4. **Verify the result.** Authorize a coding agent to work on a copy, then repeat the same task at the same screen sizes.

### What you get

| Deliverable | How to use it |
| --- | --- |
| Review report | Prioritize confirmed issues, open questions, and suggestions. |
| `designlens-redline.html` | Explore annotated screens and the evidence behind each finding. |
| Repair list | Give the implementer specific changes and acceptance criteria. |
| `DESIGN.md` | For a redesign, carry the chosen references, typography, colors, layout, and asset direction into implementation. |

## Quick start

[Download the English skill](https://github.com/faywang-1031/DesignLens/releases/download/v0.9.56/designlens-uiux-review-v0.9.56.zip) and unzip it. Copy the entire `designlens-uiux-review` folder, including `SKILL.md`, `references/`, and `scripts/`, into your project.

| Tool | Destination folder |
| --- | --- |
| Codex | `.agents/skills/designlens-uiux-review/` |
| Claude Code | `.claude/skills/designlens-uiux-review/` |

Reopen the project and start a new session. Attach a screenshot or point the agent to a local app. Replace the example task with your own.

**1. Request a review**

> Use designlens-uiux-review to review this rental site on desktop and mobile. A traveler needs to compare vans, select dates, and save a trip. Separate confirmed issues from suggestions and open questions. Deliver the report, annotated HTML, repair list, and a DESIGN.md for a redesign. Leave the source unchanged.

**2. Implement the changes you approve**

> Work on a copy of the project. Read DESIGN.md, the repair list, and the cited references. Follow the skill’s repair-execution.md guide and preserve the booking rules, prices, and core actions. Repeat the original task at the same viewport sizes. Show before-and-after screenshots and list anything you could not verify.

[Implementation guide](designlens-uiux-review/references/repair-execution.md) · [English source](designlens-uiux-review/SKILL.md) · [Chinese source](designlens-uiux-review-zh/SKILL.md) · [All v0.9.56 downloads](https://github.com/faywang-1031/DesignLens/releases/tag/v0.9.56)

## Requirements and limitations

- **Screenshots and recordings** support review of visible states. Provide a runnable project or URL to check interactions and measure live elements.
- **Browser checks** need Node.js, Playwright accessible to the scripts, and Chromium. Capturing native popups on Windows also requires Pillow and a foreground browser.
- **Annotated HTML** requires Python 3. Use sample data and check screenshots and local paths before sharing reports.
