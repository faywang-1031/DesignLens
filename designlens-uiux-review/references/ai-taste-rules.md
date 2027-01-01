# AI-Taste Rules (AI1–AI11)

Step 7. After the foundation (F), component (C), and page (P) audit, assess the page's "AI taste" separately: whether a vague brief with no style constraints left the page on AI's most common default styles. Source IDs S1–S16 are listed at the end.

This review **looks for defaults, not defects**. Its output is an AI-taste intensity, the items hit, and directions for improvement. Its result is also the starting point of question 1 (originality) in the Step 7.2 aesthetic style and creativity assessment (`aesthetic-creativity.md`).

**When to run it:** by default on every page (this skill targets AI-generated interfaces). Skip it when the user says it isn't needed or the page is clearly not AI-generated, and say so in one line in the report.

---

## 0. How to use

### 0.1 Five judgement principles

1. **A default, not a choice:** a trait counts as AI taste only when it looks like the result of making no choice, not a decision made for this product. Blue-purple gradients, Inter, and large radii are not wrong in themselves (S2).
2. **Only when unrelated to the subject:** first confirm the product context (product, users, page goal from Step 2). A trait clearly tied to the subject doesn't count — e.g. a monospace face in a developer tool, broadsheet layout for newspaper or magazine content, a purple brand colour that really is purple.
3. **User-specified styles win:** if the user or brief explicitly asked for a style, it doesn't count even if it's on this list.
4. **Only in combination:** one trait proves nothing. Intensity is graded by the number of items hit (0.4); never conclude from a single trait.
5. **Judge by visible overall traits:** don't judge by specific colour values or font names. If a screenshot doesn't show the font name, write only "appears to be a common default sans-serif"; with code, name the declared font stack; verify the font actually used at runtime.

### 0.2 Keep "taste" and "use" apart

| Type | Meaning | How to report |
|---|---|---|
| Taste | Only looks generic or templated; functionally fine | Briefly listed as a Suggestion under Visual aesthetics, explained in this assessment; each actionable fix also enters the fix list, not as a confirmed defect |
| Use | Also affects usability (hard to read, hard to find, misunderstood) | Reported as an Issue under the matching F / C / P rule; this review only writes "see also X", without duplicate counting |

Each rule's "Related" line lists the rules where "use" problems may belong. For decorative removals, reuse P6 purpose and fix selection in `ui-page-rules.md`; secondary, infrequent or decorative status alone does not justify deletion or an additional AI-taste hit.

### 0.3 Items by page type

| Page type | Items |
|---|---|
| Landing page, marketing site, campaign page | General AI1–AI7 + landing-page AI8, AI9 |
| App page: SaaS, admin, dashboard, tool, settings, … | General AI1–AI7 + app-page AI10, AI11 |

Nine items for either type. Page type per `ui-page-rules.md` 0.2.

### 0.4 AI-taste intensity

An item counts as hit when at least one of its traits is present and unrelated to the subject; several traits within one item still count once.

| Items hit | Intensity | Meaning |
|---|---|---|
| 0–1 | Not evident | Doesn't read as default-generated |
| 2–4 | Mild | Some template feel; local adjustments are enough |
| ≥ 5 | Heavy | The whole page sits on default styles; set a design direction before changing details |

> The thresholds follow S6's grouping of 500 sites (0–1 / 2–4 / 5+). They are initial values and need calibrating with test cases.


Compute intensity from rule hits only. Keep locations, observations and actions separately. Route theme conflicts, unadapted native controls and purposeless decoration to UI Issues using the three tests in `finding-taxonomy.md`. Pure preferences remain Suggestions. Put each actionable aesthetic or AI-taste proposal with a target and rationale in both main findings and fixes as one Suggestion with one shared ID. Explain the rationale and trade-offs in the style assessment. Cross-reference the same UI cause instead of duplicating it as a Suggestion.

### 0.5 Evidence

- Most items can be judged from a screenshot; evidence is "Observed".
- AI6 motion needs a browser or recording; with screenshots only, skip the whole item and list it under "Not checked".
- AI10's "same skeleton on every page" needs several pages; with one page, judge only what that page shows.
- Identify current-value sources: code declarations, runtime measurements or geometry estimates. Label new targets as design proposals, not measurements.

### 0.6 Reporting

Explain the observations in the report's folded **"Style assessment"** section (`report-template.md`), in words without item codes. Transfer every actionable fix and direction into individual **Suggestion** items in the fix list, following that template. Keep the same short titles for traceability; merge a repeated action with its existing UI/UX fix.

1. **Intensity:** not evident / mild / heavy, with "X of 9 items hit".
2. **Items hit:** a short list naming each trait in words ("default blue-purple gradient"), with what and where, evidence type, and why it's unrelated to the subject.
3. **Fix each hit:** specify location, design action and expected effect under the overall direction. Reuse existing styling only when correct and suitable; do not prescribe one colour, typeface or icon treatment. If removal weakens focus or hierarchy, say which content takes over, following the direction in 7.2 when available.
4. **Improvement directions:** 1–3 items. Principle: "spend your boldness in one place" (S2) — first find one distinctive direction from the product's own industry, materials, and users, then remove default decoration unrelated to the subject. When heavy, you may start with three direction lines to set the tone:
   - **Product:** what it does and for whom, in one sentence;
   - **Character:** two or three concrete words, like "calm, exact, a little warm". Not "clean, modern, sleek, minimal, premium" — they describe every template;
   - **Moments:** one or two pieces of content that deserve rich colour and detail (a carefully drawn chart, the real product view); the rest of the interface stays quiet.
5. **Decoration choices:** new decoration, materials or styles should support product expression and improve the whole. Avoid replacing one template with another without a product reason; do not invent functionality, data or claims.
6. With 0 hits, write "No evident AI-default styling" and add no invented fixes. With 1 hit, keep intensity "not evident", but retain that observed trait and its actionable Suggestion; low intensity must not suppress the fix.

---

## General items (all pages)

### AI1 Default palette

- **Check**
  1. **Blue-purple / indigo gradients:** blue-purple or purple-pink gradients on hero backgrounds, buttons, headings, cards (mentioned by 12 sources; S5 and S11 explain the origin).
  2. **Meaningless glow decoration:** blurred floating orbs, aurora blobs, glowing shadows in the background that express nothing.
  3. **Gradient-filled heading text.**
  4. **Primary colour everywhere:** the primary colour on too many surfaces (backgrounds, borders, icons, tags), leaving nothing for what really needs emphasis.
- **Boundary:** a purple/blue brand colour or a gradient with a clear data/state role is not a hit on appearance alone. For colour identifying AI features/content, first check its actual role and text, icons or other identifying cues (F7/WA2). Purple or gradients alone neither prove a template nor prescribe an AI style. An identifying role does not excuse colour overuse, visual competition or brand mismatch; assess under this rule, F2 or 7.2 respectively and deduplicate.
- **Direction:** derive the palette from the product and allocate emphasis by purpose. Remove gradients and glows that carry no information; preserve necessary brand, state and AI-feature identification when changing colours. Do not infer content reliability from colour.
- **Related:** gradients or glows under text making it hard to read → F3; primary colour overuse blurring hierarchy → F2, P1; confused states → F7.

### AI2 Default type and typographic ornaments

- **Check**
  1. **One default sans-serif everywhere:** headings and body in one common sans-serif (e.g. Inter, Roboto, system fonts), with no sign of a type decision. From a screenshot write only "appears to be"; code can confirm.
  2. **All-caps eyebrows:** a tracked-out, all-caps label above every section heading.
     - 【Chinese pages】an all-caps English eyebrow above Chinese headings when the product doesn't target English-speaking users.
  3. **One-word accent in headings:** one word in a heading italicized, bolded, or recoloured.
  4. **Fake sequence numbers:** 01 / 02 / 03 markers on content that isn't steps or a timeline.
  5. **Template punctuation:** metadata joined with middle dots ("A · B · C"); "→" appended to every button and link; small data labels always in monospace.
- **Doesn't count:** monospace in developer and terminal products; numbering for real steps; label styles defined by the product's design system.
- **Direction:** choose one or two faces that fit the product's character, with a clear type scale; use structural marks (numbers, labels, separators) only when they carry information.
- **Related:** all caps or wide tracking hurting reading → F8; fake numbers implying an order that doesn't exist → P2.

### AI3 The uniform card kit

- **Check**
  1. **One large radius everywhere:** buttons, inputs, cards, images, badges all share one fairly large radius regardless of hierarchy (7 sources).
  2. **One soft shadow:** the same light grey shadow under every card, shadows stacked for "depth".
  3. **Stacked styling:** cards with shadow, border, and tinted background all at once.
  4. **Thick one-side colour border:** a thick coloured border on one side of a rounded card.
  5. **Purposeless glassmorphism:** frosted panels as pure decoration, with nothing behind them to show through.
  6. **Everything chopped into cards:** table or list content cut into individual cards.
- **Doesn't count:** a uniform radius defined by the component library or design system (e.g. an admin tool keeping Ant Design defaults); frosted panels floating over content that really needs to show through.
- **Direction:** vary radius and shadow by hierarchy (page containers, cards, and buttons need not match); use rows and tables for tabular content, not cards.
- **Related:** cards in cards, messy grouping → P4; frosted glass making text hard to read → F3.

### AI4 Default icons and illustration

- **Check**
  1. **Emoji as icons:** emoji instead of icons for feature entries, feature cards, or navigation (S3, S7, S13, S16).
  2. **Interchangeable outline icons:** a generic thin-line icon on top of every feature card, replaceable by any other without changing meaning.
  3. **Icons in coloured circles:** every icon set in a tinted or coloured circle.
  4. **Generic AI illustration:** look-alike flat people, abstract 3D shapes, illustrations unrelated to the product.
  5. **Fake device frames:** fake browser, phone, or code-editor frames drawn around screenshots.
- **Doesn't count:** products for children, social, or entertainment using emoji deliberately; icons that genuinely help tell entries apart.
- **Direction:** remove icons that add no information; when imagery is needed, use the product's real interface or images tied to the subject.
- **Related:** mixed icon libraries, inconsistent styles, unclear meaning → F9.

### AI5 Hollow and placeholder content

- **Check**
  1. **Hollow slogans:** after reading you still can't say what the product does — "Build faster. Ship smarter.", and words like streamline, unlock, supercharge, elevate.
     - 【Chinese pages】"赋能" (empower), "一站式" (one-stop), "全链路" (end-to-end), "智慧 XX 平台" (smart X platform), "降本增效" (cut costs and boost efficiency), "开启全新体验" (start a whole new experience), and similar.
  2. **No stated audience:** nothing on the page says who it is for or in what situation.
  3. **Suspected invented figures:** neat big numbers like "10,000+ users", "99.9% uptime", "47% more efficient" with no source on the page.
  4. **Placeholder names:** John Doe, Jane Smith, Acme, TechCorp; 【Chinese pages】张三, 李四, XX 科技.
  5. **Leftover placeholders:** lorem ipsum, "description text here", unreplaced placeholder images.
  6. **Fake status badges:** untrue "Live", "New", "Beta" tags and pulsing dots.
- **Doesn't count:** a clearly labelled prototype or demo where the user said content isn't final.
- **From a screenshot:** whether figures are invented can't be judged from the page; write only "no source on the page" and raise it as a Hypothesis for the user to confirm.
- **Direction:** use the product's real features, users, and data; copy says clearly "for whom, doing what".
- **Related:** vague button text → CX2; if invented figures are on a live page they may mislead users — prompt the user to confirm first.

### AI6 Templated motion (needs a browser or recording)

- **Check**
  1. **Every section fades up:** each section fades in and slides up on scroll in the same way.
  2. **One hover for everything:** all cards and buttons share one hover effect (lift, scale, shadow).
  3. **Bounce easing:** bouncy, elastic animation on buttons and icons.
  4. **Meaningless looping motion:** drifting blobs, pulsing cards, shimmering buttons, count-up numbers.
- **Doesn't count:** motion caused by user actions (expand, confirm, switch) that shows what changed (S2).
- **Direction:** keep at most one deliberately orchestrated piece of unprompted motion; other motion only responds to user actions.
- **Related:** motion interrupting the current task → P1-5; auto-moving content that can't be paused → WCAG WC7.

### AI7 Re-skinned "second-wave defaults"

After avoiding blue-purple gradients and Inter, AI often converges on the styles below (S1, S2, S10). Count them only when **unrelated to the subject**.

- **Check**
  1. Warm cream background + high-contrast serif display + terracotta or clay accent.
  2. Near-black background + a single bright accent (acid green, vermilion, neon).
  3. Broadsheet styling: hairline rules, zero radius, dense multi-column layout.
  4. Serif-italic accents, or a few recently fashionable "new default" font pairings.
- **Doesn't count:** broadsheet styling for content and publishing products; dark interfaces the product genuinely needs (media, developer tools); a brand guideline that specifies this style.
- **Direction:** as AI1 and AI2 — find a direction from the product itself rather than switching to another fashionable style.

---

## Landing-page items (landing pages, marketing sites)

### AI8 Templated first screen

- **Check**
  1. **Full-viewport centred hero:** a small badge, one big headline, one subheading, one (or a pair of) big buttons, centred, over a large gradient or blank area.
  2. **Generic hero:** the first screen would still work with any other product's name.
  3. **Default number treatment:** a big number with a small label and a gradient accent (S2 calls this the default treatment).
- **Doesn't count:** the first screen states the product clearly in one sentence, and its visuals relate to the subject.
- **Direction:** open with the most characteristic thing in the product's world: the real interface, a core demo, one image that makes the point, or one specific sentence.
- **Related:** first screen doesn't show the page's purpose → P7-1; headline lines too long → F8.

### AI9 Templated sections and order

- **Check**
  1. **Three equal feature cards:** icon + heading + a paragraph, three or four in a row (7 sources).
  2. **Fixed page order:** hero → features → testimonials → pricing (middle tier raised and marked "Most popular") → FAQ accordion → four-column link footer.
  3. **Everything centred:** every section, heading, paragraph, and button centre-aligned.
  4. **Equal heights and spacing:** every section has nearly the same height and vertical padding, with no rhythm.
  5. **Generic navigation:** logo left, a few links in the middle, one button right, full-width and sticky.
- **Doesn't count:** sections that genuinely correspond to what the product needs to say, not filled in to complete a template.
- **Direction:** first list what this product really needs to say, then decide the number, order, and layout of sections; left-align long text.
- **Related:** centred long text hurting reading → F5, F8; inconsistent section structure → P9.

---

## App-page items (SaaS, admin, dashboards, tools)

### AI10 The one-size dashboard skeleton

- **Check**
  1. **Same skeleton on every page:** whether the task is editing, reviewing, configuring, or making one decision, every page is "sidebar + top metric cards + chart + table" (S14). With a single page, judge whether that skeleton fits the page's core task.
  2. **Equal-weight metric cards:** a row of same-size metric cards where the most important number doesn't stand out (S12, S14).
  3. **Decorative charts:** charts that only fill the layout, unrelated to the page's task, or several charts showing much the same thing.
- **Doesn't count:** the page really is a data dashboard and its metrics have a clear hierarchy.
- **Direction:** choose the structure by the page's core task (page rule P5 typical structures); for dashboards, decide the single most important metric first.
- **Related:** structure doesn't match the page type → P5; equal-weight metrics → P5-7, P1.

### AI11 Idealized demo data

AI often builds only the "everything is fine" version, so you can't see whether the page holds up with real content (S8, S12).

- **Check**
  1. **Data too tidy:** every metric rising, every status green, numbers all round integers or tidy percentages.
  2. **Uniform content length:** names and descriptions in lists almost the same length, so you can't see whether long names or text would truncate or misalign.
  3. **Happy path only:** no examples of anomalies, pending items, failures, or empty data anywhere on the page.
- **From a screenshot:** judge only "demo data looks idealized", not missing states. Whether states are missing is handled under C10, P10; if not visible, list under "Not checked".
- **Direction:** check once with real or realistic data: long names, zero data, failure states, large volumes.
- **Related:** missing empty, loading, error states → C10, P10; long-text truncation → F12.

---

Parts adapted from unslop (Damir Sokolovsky, CC BY 4.0, https://github.com/heydamir/unslop); changes listed in `standards.md`.

Sources and full attribution for this file: `standards.md` → Sources by file. Not needed during a review.
