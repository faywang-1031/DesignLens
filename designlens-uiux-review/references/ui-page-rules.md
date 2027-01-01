# UI Page Rules (P1–P10)

Layer 3 of the Step 5 objective UI audit. The foundation layer (F) looks at single elements and the component layer (C) at single components; **the page layer (P) looks at how the whole page is organized**: can you tell at a glance what the page is for, where the eye lands first, whether the core action is easy to find, whether the layout structure suits this kind of page, whether density and the first screen are right, and whether the structure still holds at the target widths.

Basis tiers (①–④), writing tier ② findings, merging and finding types: `evidence-and-severity.md`; screenshot evidence: `input-modes.md`.

Values and citations verified 2026-11-06. Sources at the end.

---

## 0. How to use

### 0.1 What the page layer checks and doesn't

| Belongs to | Example | Report in |
|---|---|---|
| A single element's size, colour, spacing values, alignment, icons | heading sizes inconsistent; unequal card padding | Foundation F |
| A single component's choice, structure, states | dialog without a title; table header not fixed | Component C |
| **The whole page's focus, hierarchy, sections, layout structure, density, first screen, adaptation** | three blocks competing for main focus; a form page in three columns; core button below the first screen | **Page P** |
| Flows, steps, and navigation across pages | no way forward after submitting; unnecessary steps | UX layer (`ux-principles.md`) |

Report each problem in one layer: **the layer of its root cause**. E.g. "primary button not prominent": if the button style is wrong, C1; if the button sits in a corner while surrounding elements are louder, P3.

### 0.2 Identify the page type first

The page type decides which typical structure P5 compares against. A page of several types (e.g. "list + detail") is checked against each structure.

| Page type | Typical examples | Main references |
|---|---|---|
| List / query page | order list, user management, query table | 【Web·Chinese】Ant list page; 【Android】M3 list-detail; 【Web·English】Carbon as supplement |
| Detail page | order detail, profile, approval form | Ant detail page |
| Form / settings page | create project, edit profile, system settings | Ant form page; HIG Entering data, Settings |
| List-detail (two panes) | mail, messages, file management | M3 list-detail |
| Main content + supporting pane | document + comments, map + results, editor + properties | M3 supporting pane |
| Feed / card browsing | product grid, portfolio, news feed | M3 feed |
| Dashboard / workspace | operations dashboard, personal workspace | Shneiderman's information-seeking mantra; Stephen Few on dashboards |
| Search and results | site search, filtered results | HIG Searching; Ant search list |
| Result / exception page | submitted, payment failed, 404, no permission | Ant result and exception pages |
| Sign-in / sign-up / onboarding | sign-in, first-run onboarding | HIG Managing accounts, Onboarding |
| Reading page | article, help documentation | NN/g scanning research; foundation F8 |
| Landing page / marketing site | Product/campaign pages | Inspect P1–P4 and P6–P9 against actual content; add relevant P5 for forms/lists/results and P10 for existing loading/empty/error states. Pure style goes to Step 7; do not impose admin layouts. |

If the type can't be determined, write "inferred as X page" and make P5 findings Hypotheses.

### 0.3 Platform tags

As in `ui-component-rules.md` 0.1: 【General】 on every platform; 【iOS】【Android】【Web·Chinese】【Web·English】 only on that platform and UI language; items tagged only 【Web】 apply to both languages.

### 0.4 Four evidence passes for the page layer

Reuse Step 3 observations and existing screenshots, filling gaps through four perspectives without repeating capture or full audit passes.
1. **Overall focus:** inspect key information/actions at normal size or with a squint. Blur is auxiliary, not proof of legibility or a real user's gaze path.
2. **Task order:** compare what should be read, compared and acted on with actual visual order. Name the objects and mismatch; an expert's first glance is not a user study.
3. **First screen/placement:** at a known viewport check entries, continuation cues and feedback location; preserve P7's normal-scrolling boundary.
4. **Grouping/density:** scan headings, fields and data; compare related-content distances, containers and action associations. Identify comprehension/comparison friction in context of brand expression, content differences and state changes; equal heights or the existing grid do not exempt a layout from revision.

Reuse F/G/C evidence for the same relationships; add only page-structure conclusions and missed locations to the working attachment.

### 0.5 Using principles: ISO presentation principles, Laws of UX, Gestalt

**The six presentation principles of ISO 9241-112** give the page layer its direction. Each rule below names the principles it mainly serves:

| Principle | Meaning |
|---|---|
| Detectability | users see the information and actions they need, in time and where they expect them |
| Freedom from distraction | what users are reading or doing isn't interrupted by unrelated information |
| Discriminability | different information looks different, same-kind information looks the same, groups are clear |
| Interpretability | users won't misunderstand; wording, data, and states are unambiguous |
| Conciseness | users don't spend extra time reading or operating; no repetition or redundancy |
| Consistency | consistent within the page (styles alike, logic not contradictory) and with conventions users know |

- All three families are tier ③ "principles": **they explain a problem; they are not evidence on their own.** Every finding must state the observable consequence first — e.g. "statistic cards sit between the filter button and the table, so it isn't clear which table the filter applies to" — and only then "violates the law of proximity".
- Numbers in the laws are not thresholds. Don't call something a Miller's-law violation because it has "more than 7 items"; Hick's and Fitts's laws have no thresholds to apply either.
- Name principles in the report's language; when reporting in a language other than English, add the English name in parentheses on first mention.

---

## P1 Page purpose and first focus

At first glance users should see what this page is and what they're meant to do.

**Principles:** detectability, freedom from distraction.

- **【General】Check**
  1. **No page identity:** no page title, or the title is just the product name, so you can't tell which page this is.
     - Doesn't count: home pages and landing pages using the product name as title.
  2. **Wrong first focus:** when squinting, what jumps out first is a decorative image, a marketing banner, secondary data, or a saturated colour block — not the page's main content or core action (NN/g visual hierarchy; Von Restorff effect: what stands out is noticed first).
  3. **Competing focal points:** several focal points of equal strength (same size, same saturation, same shadows), so you can't tell what to look at first. NN/g's rule of thumb: no more than two large elements, and no more than three contrast treatments on complex pages (tier ③ reference, not a threshold).
  4. **Emphasis overused:** lots of text bold, red, or highlighted, so emphasis stops working (selective attention).
  5. **Interrupting the current task:** on entering the page or while operating, auto pop-ups, autoplaying media, or repeatedly flashing motion grab attention, unrelated to the task (freedom from distraction).
     - Doesn't count: feedback directly caused by the user's action, such as a result message after submitting.
- **From a screenshot:** yes; write "when squinting, X is seen first".


Judge focus by the current task. Brand storytelling and equally important choices may have multiple focal points. Pure decorative preferences go to 7.1/7.2; UI findings need identifiable competition/interference. Automatic opening/playback/flashing requires sequential or live evidence.

## P2 Visual hierarchy and scanning path

Users scan by headings and key information; the hierarchy must support that.

**Principles:** discriminability, interpretability.

- **【General】Check**
  1. **Sections without headings, or headings that don't say what's inside:** a long page split into sections with no subheadings, or subheadings like "Overview" or "More info" that carry nothing. Reading only the headings doesn't explain the page (NN/g layer-cake scanning).
  2. **Heading levels can't be told apart:** level-one, level-two headings and body text barely differ in size, weight, or colour, or levels jump (a subheading louder than its parent). Size values go under F1; here report only "the levels don't hold".
  3. **Walls of text:** explanatory content piled into blocks with no paragraphs, lists, or subheadings, forcing word-by-word reading (NN/g: F-pattern scanning is the least effective).
     - Doesn't count: articles, terms, and other content meant to be read through, as long as paragraphing and line length are reasonable (F8).
  4. **Key information not up front:** in list items, cards, and paragraphs, the key words (object name, status, amount) sit in the middle or at the end, invisible to scanners.
  5. **Reading order contradicts visual order:** the order implied by the layout (left to right, top to bottom) runs against the actual order of operation — e.g. what must be filled in first is in the bottom right.
  6. **Ambiguous wording or data:** one word means different things in different places, or different words mean the same thing; a block's numbers don't say what they are (missing units, time range, or definition), so users may misread them (interpretability). Single labels and icon meanings go under CX2, F9.

## P3 Placement of the core action

The core action belongs where users expect it, close to the object it acts on.

**Principles:** detectability, consistency (with conventions).

- **【General】Check**
  1. **Core action hard to find:** the primary action has a hard-to-discover entry or is indistinguishable from secondary actions, causing identification difficulty. A More menu or below-fold placement is only a lead; apply P7 task, viewport, cue and reachability checks before concluding.
  2. **Action far from its object:** an action on a row or block placed far from it (e.g. row actions in the page-top toolbar), so it's unclear what it acts on (proximity; Fitts's law: farther targets are harder to hit).
  3. **Page-level and item-level actions mixed:** page-wide actions (create, export, batch) and item actions (edit, delete) in the same row and style.
  4. **Against familiar positions:** logo, global search, user menu, cart, back, close placed differently from the convention of similar products (Jakob's law: users expect your product to work like the ones they already use).
  5. **No next step at the end of a flow:** at the bottom of a form, results area, or empty list, the next action users naturally need is missing.
  6. **Needed information appears too late:** information needed for a decision (cost, restrictions, input requirements, consequences) appears only after submitting or on the next step, so it isn't visible when deciding (detectability: timely presentation).
  7. **Actionable areas don't look actionable:** a whole card is clickable, a block draggable, content expandable, but nothing on the page hints at it (detectability). Single button and link styling goes under C1.
- **【Web·Chinese】Ant list page:** page-level batch actions affect the whole page and are recommended at the bottom of the page (tier ③ reference).
- **【iOS】:** per HIG, primary actions in the navigation bar's trailing side or the toolbar, destructive actions kept apart from primary ones.
- **【Android】:** in M3 the single most important action can be a floating action button (FAB), one per screen.

## P4 Sections and grouping (Gestalt)

F4/G4 inspect spatial relationships; P4 inspects block membership/structure. Reuse evidence and report a grouping root cause once.

**Principles:** discriminability.

- **【General】Check**
  1. **Related content split apart:** information about one thing (filters and the results they affect, a chart and its explanation) separated by other blocks (law of proximity).
  2. **Unrelated content boxed together:** unrelated content in one card or background block (law of common region).
  3. **Looks alike but isn't the same kind:** same-styled elements with different functions, or same-function elements styled differently, misleading grouping (law of similarity). Styling itself goes under F6; here report only "grouping is misread".
  4. **Boxes in boxes:** cards inside cards, borders inside borders — more grouping levels than content levels, so the page looks fragmented (NN/g: use borders and backgrounds sparingly; they add clutter).
  5. **Inconsistent grouping methods:** groups at the same level use cards in one place, dividers in another, whitespace in a third, for no reason.
- **【Web·Chinese】Ant detail-page grouping levels** (light to heavy, tier ③ reference): non-full-width dividers separate related content → full-width dividers split major parts → a card holds one topic → tabs are the top level. Report when a heavy method separates a light relationship, or the reverse.


Nested frames, varied grouping cues and large containers are clues: first check nested meaning, independent actions and comparison needs. Decorative redundancy without comprehension barriers goes to 7.1; pure spatial preferences go to 7.2.

## P5 Layout structure matches the page type

**Principles:** consistency (with conventions users know).

Determine the page type (0.2), then compare with that type's typical structure. **Differing from the typical structure is not a defect**; confirm only when it makes things hard to find, misread, or slower to do; otherwise at most a Suggestion.


Interpret the following layouts, counts and placements by task, not automatic failure for departing from a recommendation. Use P3/P6 for reachability/comparison and check existing paths before claiming absence. Clear success need not add causes/buttons; long forms do not universally need steps, reset and drafts.

### P5-1 List page

- **【General】**
  1. The key information that identifies an item (name, status) isn't prominent; you can't tell items apart at a glance.
  2. Many items but no search, filter, or sort; or filters exist but you can't see which are active.
  3. No total count or position (pagination, "all loaded").
  4. The entry from list to detail is unclear (whole row clickable, or only the name).
- **【Web·Chinese】Compare with Ant list page**
  - Single-column layout: filters at the top, filter first, then browse from overview to detail; with many filters and enough width, filters in a side panel (two-column layout).
  - Choice: query table for many fields and a well-defined query; standard list for an overview per item with click-through to detail; card list when order doesn't matter and a more attractive presentation is wanted; search list for finding vague targets by keyword. Report when the choice doesn't fit the content.
- **【Android】【iOS】**: details may use a page, expansion or panel according to task depth, space and return behavior. Reuse P5-4 for wide list-detail layouts; phones do not automatically require a new page.

### P5-2 Detail page

- **【Web·Chinese】Compare with Ant detail page** (tier ③ reference)
  1. Small amounts of information may be laid out directly. Disclosure on demand must keep clear entry points and access when needed. Report hidden task-essential information or undiscoverable entries causing actual comprehension or operation barriers, not collapsed important content alone.
  2. Group by relevance: related content close, weakly related content set apart.
  3. With a lot of content, split it with tabs, steps, or card sections; tabs act as secondary navigation.
- **【General】:** distinguish object-wide actions from local editing: group global actions in clear, stable, reachable locations; local editing and saving may stay near their content. Make object name and status identifiable without fixing every action or item in the header.

### P5-3 Form and settings pages

- Keep reading order clear and related fields together. A single column supports sequential entry; short related fields may share a row. Use sections or steps to reduce the burden of many fields.
- Make immediate changes and explicit saves distinguishable, keep submission easy to find and preserve necessary input on exit or interruption. Steps and drafts require existing business support; layout changes must not change commit timing.
- **【Web·Chinese】Ant form-page reference**: choose flat layouts, sections or cards by content relationships, not page length.
- **【iOS】HIG Entering data and Settings reference**: offer choices to reduce typing and make frequent settings easy to find in the app.

### P5-4 List-detail (two panes) 【Android】【Web】

- **Compare with M3 list-detail:** the list and the selected item's detail side by side.
  1. On wide screens only the list shows and clicking jumps to a full page, wasting horizontal space: Suggestion.
  2. In two-pane mode the list doesn't show which item is selected.
  3. On narrow screens the two panes are squeezed together instead of becoming "list → detail → back".
- **【iOS】:** on iPad compare with HIG split views; on iPhone, push navigation.

### P5-5 Main content + supporting pane 【Android】【Web】

- **Compare with M3 supporting pane:** supporting content only makes sense alongside the main content. On wide screens it sits beside the main content; on narrow screens it moves below or into an openable panel.
  1. The supporting pane is wider or louder than the main content — hierarchy inverted.
  2. On narrow screens the pane stays side by side and squeezes the main content into uselessness.

### P5-6 Feed / card browsing 【General】

- **Compare with M3 feed:** equally weighted items in a grid; columns increase with width; single column on narrow screens.
  1. Card sizes and structures in one grid differ with no content reason.
  2. On wide screens still a narrow single column with large empty margins; or on narrow screens still several columns, with cards squeezed illegible.

### P5-7 Dashboard / workspace 【General】

- **Compare with Shneiderman's information-seeking mantra** (overview first, zoom and filter, then details on demand) and **Stephen Few, *Information Dashboard Design*** (tier ③ reference):
  1. Key metrics conflict with task priorities in combined visual weight under F2/G9; not being top-left or using an equal font size alone is not a defect.
  2. The page opens with detail tables or many charts and no overview.
  3. Related metrics scattered in different places, impossible to compare.
  4. Modules use different time ranges or definitions without the page saying so (definition problems inside a chart go under C9).
  5. Decorative charts, large background images, or 3D effects take space without informing.

### P5-8 Search and results 【General】

- **Compare with HIG Searching, Ant search list:**
  1. The results page doesn't show what was searched or how many results there are.
  2. The search box disappears on the results page, so changing the query means going back.
  3. No results shows only "No data", with no suggestions for searching differently (empty-state component structure goes under C10).

### P5-9 Result and exception pages 【General】

- **Compare with Ant result and exception pages:** establish whether the outcome is clear. Where users need an explanation or continuation/recovery, check that information and existing routes. Report omissions that impede understanding or action; a clear completed outcome does not require an extra reason or button.

### P5-10 Sign-in, sign-up, and onboarding 【General】

- **Compare with HIG Managing accounts, Onboarding:**
  1. Registration or lots of information required before sign-in, when it isn't needed before using the core function.
  2. First-run onboarding with many pages that can't be skipped, or onboarding content that doesn't match the current interface.

- **Decision:** Departure from a typical structure without observable effects is at most a Suggestion; evidenced task delays, data misreading or hidden entries are Issues.

## P6 Information density and whitespace

**Principles:** conciseness, freedom from distraction.

Density should match the page type and users: admin and data tools can be compact; consumer and reading pages can be relaxed. Problems come from **the two extremes** and from **removing the wrong things**.

- **【General】Check**
  1. **Too dense:** Check whether crowded sections obscure priorities. Even without clipping or overlap, scan groups at normal text size. Compare spacing within and between groups to see whether labels, values and actions crowd each other or become hard to associate. For comfort alone, suggest where to free space. Keep compact groups that read comfortably.
  2. **Whitespace obstructs the task:** at a known target viewport and for a stated task, oversized headings, illustrations or empty space make core content hard to discover, compare or operate, with a located consequence. Whitespace, few results or content below the fold alone are not defects. Evaluate reading order, grouping, proportions and spatial rhythm; allow recomposition or resized containers while keeping content and actions accessible across states, rather than mechanically shortening cards or enforcing equal heights.
  3. **Too many options at one level:** many equally weighted options, entries, or filters laid flat at one level, with no grouping, default, or "More" (Hick's law; choice overload). Fix with progressive disclosure: common items first, advanced ones on demand.
  4. **Minimalism that removed necessary cues:** navigation text, button boundaries, table headers, or field labels removed to look "clean", or common functions hidden in icon menus, so users must guess (NN/g on minimalism: it must not cost discoverability).
  5. **Purpose and interference:** establish whether an element supports task understanding, operation, status, necessary explanation or grounded brand expression, then compare its space and visual weight with its interference with primary content. Secondary, infrequent or decorative does not mean useless; a brand purpose does not excuse actual interference. Pure aesthetic opinions are Suggestions; route located reading or operation impacts to UI findings. Route theme conflicts, unadapted native controls and purposeless decoration to UI Issues using the three tests in `finding-taxonomy.md`. Pure preferences remain Suggestions.
  6. **Repeated information:** the same number, explanation, or entry appears several times on the page without need, adding reading load (conciseness).
     - Doesn't count: a primary action at both the top and bottom of a long page; a deliberate comparison between a summary and its details.
- **From a screenshot:** only relative statements ("at desktop width the first screen shows only 3 rows of data, with a large empty area below"); no unmeasured numbers like "whitespace is X%".
- **Decision:** Departure from a typical structure without observable effects is at most a Suggestion; evidenced task delays, data misreading or hidden entries are Issues.


**Fix selection:** preserve necessary information and capabilities, then choose reduced emphasis, merging duplicates or disclosure on demand according to the cause; propose deletion only for genuinely purposeless redundancy. Progressive disclosure must keep a clear entry and access when needed, without hiding information required for the current decision. Infrequent use or a smaller audience alone does not justify removing recovery, safety, accessibility or other necessary capabilities. Functional removals remain subject to verified business constraints; visual simplification must not alter core flows.

Record task → reading/comparison objects → container/distance → specific consequence in existing coverage notes. Whitespace percentages or card counts do not replace judgment. Pure decorative observations belong to 7.1 without a duplicate UI defect.

## P7 First screen and scrolling

**Principles:** detectability.

- **【General】Check**
  1. **First screen lacks task cues:** at a known target viewport, the first screen neither explains the page purpose nor offers a core-task entry or clear continuation cue, causing an evidenced finding problem. Content, charts or actions below the fold are not failures when cues are clear and normal scrolling reaches them.
  2. **False floor:** the bottom of the first screen coincides with a complete full-width colour band or divider, so the page looks finished and users don't scroll (NN/g "illusion of completeness").
  3. **Important information styled like ads:** key notices or other important non-promotional information use banners, large colour blocks, or carousels that look like ads, or sit where ads usually appear (right side, very top), and get ignored (NN/g "banner blindness").
  4. **No orientation on long pages:** very long pages with no anchor index, section navigation, or back-to-top, so users don't know how much is left or where they are.
  5. **Fixed regions eat the screen:** sticky header, sticky bottom bar, and floating chat button together take most of the visible area at the mobile target width.
- **From a screenshot:** with a single full-page screenshot, estimate the first screen from the target viewport height and write "estimated first screen"; if the viewport height is unknown, P7-1 and P7-2 are Hypotheses.
- **Decision:** Departure from a typical structure without observable effects is at most a Suggestion; evidenced task delays, data misreading or hidden entries are Issues.

## P8 Page frame and width adaptation

**Principles:** consistency (with platform conventions), detectability.

The page frame (navigation, content and side panels) should fit the available width. C7 checks navigation components; this rule checks frame adaptation and internal proportions. Use 0.4 target widths, covering both sides of actual breakpoints and representative intermediate widths within scope. Verify column counts, spans, margins, reflow and overflow; for container queries or automatic wrapping, inspect actual container changes. Reuse captured screens and geometry notes; disclose untested widths.

When widths jump across a breakpoint, use F10 width allocation to assess readability, operation and layout stability. Preserve justified reflow and independent local layouts; non-monotonic width changes alone are not defects.

- **【General】Check**
  1. **Sizes or proportions do not adapt:** in existing target-width and actual-breakpoint captures, compare headings, body, icons, padding and action space separately (F1/F2, G5, C1); do not assume the whole group should scale uniformly. Report only when scaling or unsuitable reflow harms reading, hierarchy, wrapping or operation. Preserve appropriate independent type scales, density settings and component variants.
  2. **Wrong order after reflow:** after columns stack, the vertical order contradicts importance or reading order (e.g. secondary sidebar content placed above the main content).
  3. **Core content disappears at narrow widths:** core functions or data hidden to make it fit, with no other entry.
  4. **Frame doesn't fit the platform:** e.g. a phone-style bottom tab bar on desktop web; a desktop-style multi-level top menu in a phone app.
- **【Android】Compare with M3 window size classes** (by the app's available window width, not device type): compact < 600dp; medium 600–839dp; expanded 840–1199dp; large 1200–1599dp; extra-large ≥ 1600dp. Navigation by width: compact uses a bottom navigation bar; as width grows, a navigation rail or navigation drawer; list-detail is single-pane by default at medium width and can be two-pane at expanded and above.
- **【iOS】Compare with HIG:** iPhone uses tab bars or push navigation; wide iPad layouts can use sidebars and split views; content must not be covered by safe areas (notch, Home indicator).
- **【Web】:** prioritize the project's actual breakpoints and container rules. M3, Ant and Carbon provide layout references, not mandatory cross-product column counts, spacing or breakpoints. Content width and page margins go under F10.
- **Decision:** Departure from a typical structure without observable effects is at most a Suggestion; evidenced task delays, data misreading or hidden entries are Issues.


Common platform navigation patterns are references; discoverable, reachable, window-appropriate alternatives do not fail merely for looking like another platform.

## P9 Block consistency and grid

**Principles:** consistency (within the page).

Same-level blocks within one layout relationship should have consistent structure and grid references, allowing justified local independent layouts; information must not contradict itself.

- **【General】Check**
  1. **Same-level blocks structured differently:** e.g. some statistic cards with the title above and some below; some settings groups with a description and some without, for no content reason (tier ②; point to at least two same-level blocks).
  2. **Inconsistent block-grid relationships:** reuse G1/G8 references to compare same-level starts, ends, spans, gutters and nesting; flag deviations without a structural reason. Different type sizes, natural wrapping and justified independent layouts are not automatically defects. When a screenshot cannot establish the underlying grid, report only visible inconsistencies. Single elements go under F5.
  3. **Imbalanced block relationships:** same-role modules have placement, proportions or spacing that obstruct grouping and reading rhythm. Different heights alone are not defects; judge content variation, intentional asymmetry and responsive recomposition by their actual effects.
  4. **Contradictory information:** the same data or status differs between places on the page — e.g. the header says "3 to-dos" while the list has 2; the title says "Completed" while the status tag says "In progress" (consistency: logical consistency).
- **Decision:** Departure from a typical structure without observable effects is at most a Suggestion; evidenced task delays, data misreading or hidden entries are Issues.

## P10 Whole-page states

**Principles:** detectability, interpretability.

On first use, while loading, on error, and without permission, the page as a whole must still be clear. Component rule C10 checks single components' empty, loading, and error states; this rule checks **the whole page**.

- **【General】Check**
  1. **First use is an empty shell:** a new user sees a blank page or a pile of "0"s and empty tables, with no first step.
  2. **Layout jumps while loading:** content shifts a lot when loading finishes, buttons move; skeletons look very different from the real page (HIG Loading: the best loading experience finishes before people notice).
  3. **One module's error takes down the page:** one module fails and the whole page shows an error or blank, hiding modules that work.
  4. **No dedicated pages for no-permission or not-found:** just a blank or an error code. Check the structure under P5-9.
- **From a screenshot:** if these states aren't in the screenshot, list them under "Not checked"; don't conclude they're missing.
- **Decision:** Departure from a typical structure without observable effects is at most a Suggestion; evidenced task delays, data misreading or hidden entries are Issues.

---

Sources and full attribution for this file: `standards.md` → Sources by file. Not needed during a review.
