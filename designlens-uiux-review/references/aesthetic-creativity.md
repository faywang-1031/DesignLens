# Aesthetic Style and Creativity Assessment

This assessment owns pure colour/style fit, asset quality/product tone and visual creativity/overall quality. Maintain concrete redundant-decoration/template observations in 7.1 and reference their results here. Route identifiable legibility, state-recognition or operation barriers to their UI rule once; do not promote pure preferences to defects. Route theme conflicts, unadapted native controls and purposeless decoration to UI Issues using the three tests in `finding-taxonomy.md`. Pure preferences remain Suggestions. Put each actionable aesthetic or AI-taste proposal with a target and rationale in both main findings and fixes as one Suggestion with one shared ID. Explain the rationale and trade-offs in the style assessment. Cross-reference the same UI cause instead of duplicating it as a Suggestion.

Step 7.2, after the AI-taste assessment (7.1). Do not give the whole design a defect rating; retain concrete actionable observations in the review report and fix list:
- no score, grade, or overall issue grade; actionable directions become Suggestion items in the fix list, referenced by short title;
- aesthetic judgements here are tier ④, not requirements; objective display defects found during asset inspection go under the relevant UI rules, separately from aesthetic suggestions;
- it never overrides usability or accessibility findings, and its directions must not break them.

It answers three questions:

1. **Originality:** is the page its own, or a template and AI default look: overall palette and style, layout, elements?
2. **Fit:** do its aesthetic and creative choices suit the product's business domain and the style its users tend to prefer?
3. **Distinctiveness and overall quality:** do composition, materials, information presentation or feedback convey the product's core content and character, with coherent local detail and page-wide visual language?

Directions for improvement are given for questions 2 and 3 only (§5). Question 1 is answered with evidence and points to the AI-taste fixes.

**When to run it:** by default, together with the AI-taste assessment. Skip it when the user says it isn't needed, and say so in one line. If the user or a brand guideline specifies a style, judge how well the page carries out that style, not whether the style is right.

---

## 0. Why it matters, and its limits

- **Aesthetics changes how products are judged.** People rate attractive interfaces as easier to use (the aesthetic-usability effect, Kurosu & Kashimura 1995; NN/g). Visual design is one of the main things people use to judge whether a site is credible: "make it look professional, or appropriate for your purpose" (Stanford Guidelines for Web Credibility, Fogg 2002).
- **But taste is subjective,** and it varies by region, culture, age, and segment. So this note:
  - describes and reasons;
  - names its assumptions about the audience;
  - recommends checking directions with real users (a preference test, or a 5-second first-impression test), not taking them as verdicts.
- **Three levels of response** (Norman, *Emotional Design*, 2004) frame questions 2 and 3:
  - **visceral:** first look and feel;
  - **behavioral:** how it feels to use, including feedback and motion;
  - **reflective:** what it says about the product and about the user who chooses it.
- **Delight is not decoration.** Apple HIG's Delight principle asks for defining moments that show what the product stands for, and warns: "Don't mistake delight for decoration" (HIG: Design principles).

## 1. Collect the context first

Without context, aesthetic judgement is just personal taste. Before judging, write down:

| Item | Where it comes from |
|---|---|
| **Business domain and market** (e.g. food delivery in mainland China; B2B security software in the US) | Step 2; the product name, copy, and features |
| **Audience** (age range, expertise, usage situation: hurried, relaxed, at work, at home) | Step 2 |
| **Positioning** (premium or value; serious or playful; mass or niche) | user, brief, pricing and copy on the page |
| **Brand traits** (2–3 concrete words; a brand guideline if one exists) | user or brand guide; otherwise inferred from the name, logo, and copy, and stated as an assumption |
| **Product materials** (what this product is made of: its content, units, objects, places, people) | the page content: dishes and restaurants, coins and receipts, routes, heart-rate curves, member avatars… |
| **User-specified style** (e.g. "cute, macaron palette") | the brief; this becomes the target, not something to question |

- **Brand personality as a vocabulary:** Aaker's five brand-personality dimensions help turn traits into visual language: sincerity, excitement, competence, sophistication, ruggedness (Aaker 1997). E.g. *competence* leans towards clear structure, restrained colour, and precise data presentation; *excitement* towards saturated contrast, energetic type, and motion.
- **Missing context:** if the domain, audience, or brand traits are unknown and the user is present, ask one short question. Otherwise state the inferred context at the top of the note and keep conclusions tentative.
- **Select by context.** Inspect the original first. For a redesign, compare a real page for the same domain and task with a style brief per `repair-reference.md`. Prioritise user-approved examples. Choose a main direction, explain its effect on focus and product identity, and identify unsuitable details. Respect brand requirements and label assumed preferences.

## 2. Question 1: originality (template and AI-default look)

Start from the AI-taste result (7.1): intensity and items hit (AI1–AI11). Then add signals of a template look that the AI-taste list doesn't cover:

- **An untouched kit:** the page looks like a UI library's or template's default theme (component library demo look, unchanged default colours, radius, and shadows) with nothing changed for this product.
- **A stock structure:** the layout follows a familiar template step by step (e.g. hero with two buttons → logo strip → three feature cards → testimonials → three pricing tiers → FAQ) when the content would suit a different order or format.
- **Interchangeable visuals:** stock illustrations, abstract 3D shapes, or generic photos that would fit any product in any domain.
- **Nothing product-specific:** cover the logo and name — could this page belong to a competitor, or to a product in a completely different domain?

**Output:**
- one or two sentences of verdict, in words (e.g. "Largely a template look: AI-taste mild, 3 of 9, plus an unchanged component-library theme; nothing on the page is specific to food delivery");
- the evidence as short bullets with locations.

No levels, no numbers beyond the AI-taste count. Cite the AI-taste result in one phrase ("AI taste mild, 3 of 9") without listing its items again, and list as evidence only the template signals above that AI taste doesn't cover. The fixes for default traits are the AI-taste fixes in 7.1; don't repeat them here.

## 3. Question 2: fit with the domain and its users

Compare the page's **visual voice** with the user-specified style, brand requirements and approved references; use domain conventions as supporting context. When context is missing, retain the assumptions from §1 rather than treating personal taste as the product goal.

Within supplied, in-scope pages and materials, use these references to distinguish brand traits to retain from expression that may adapt to the task, platform or usage context. Marketing and work interfaces need not use identical brand-colour coverage, density or structure. Locate deviations from the goal rather than treating visual differences as faults or current styling as immutable brand policy. Reuse this judgment across contexts without extending the review to additional channels.

| Dimension | What to look at |
|---|---|
| Colour | Roles of backgrounds/surfaces, text/boundaries, brand/actions and semantic/data-category colours; temperature, lightness, saturation and area relationships between adjacent regions and comparable roles; see below |
| Typography | Type personality (geometric, humanist, rounded, serif, mono); weight contrast; how numbers look |
| Shape and density | Radius and corner language; spacing; how much is on one screen |
| Images | Inspect detail and display by asset type; compare purpose, group visual language and product fit, distinguishing source quality from display problems; see below |
| Motion and feedback | Lively or still; what responds to actions |
| Copy voice | Formal or casual; technical or plain; matching the audience |

Write each as: **location and observed appearance** → **reference goal and its source** → **fits / partly / does not fit**, with a brief reason. Existing screens establish appearance, not necessarily design intent. This is a description, not a score.

**Compare colour relationships:** identify roles from actual use, then compare matching roles and adjacent regions rather than judging the palette alone. Roles may overlap; semantic and data-category colours need not equal the brand colour. Do not prescribe numbers of primary colours, greys or shade steps.

Reuse available pages, overlays, selected states and light/dark themes to compare temperature and lightness across backgrounds, cards, borders and key asset backgrounds, plus saturation, area and hierarchy within a colour family used for buttons, labels and notices. Greys may be cool, warm or neutral. Deliberate colour contrasts, white-backed assets or strong light/dark contrasts are not inherently wrong; locate the mismatch against the stated goal.

Judge shades in actual foreground/background combinations. With code, check the purpose and reuse of existing colour tokens; do not mandate HSL or a change of notation. Equal HSL increments do not imply equal visual steps, and themes cannot be validated by merely inverting lightness. Reuse F3/F7/F2 contrast, state-recognition and hierarchy results and existing records without duplicate checks or findings. Screenshots do not establish exact colour values, shade counts or contrast ratios; mark unavailable views Not checked. In the existing attachment, record aesthetic observations as “location and compared objects → difference and reference → adjustment direction”, not merely “muddy” or “not premium”.

**Inspect assets individually:** use the existing working attachment to identify locations, references when available and purposes of in-scope images, icons, illustrations, logos, information graphics and product visuals. At display size, check clarity, proportions, crop and content; enlarge suspect details. Select relevant checks by type below rather than applying every criterion to every asset. Reuse Step 5 F9 and F12/G6 results; neither overall impression nor another asset’s conclusion replaces inspecting each.

| Asset type | Detail focus |
|---|---|
| Icons, logos and line art | Contours, endpoints and joins, turns, stroke weight and negative space; locate unintended breaks, overlaps or local imbalance while preserving logo characteristics and intentional strokes; reuse F9-2 for optical suitability at the target size |
| Illustrations and 3D assets | Whether proportions, perspective, occlusion, lighting and materials are coherent within the chosen visual treatment; do not impose realism on exaggerated or flat styles |
| Photos, people, products and portfolio visuals | Clarity of the subject and key details, edge treatment, cropping and focal emphasis for the intended use; compare the subject and key features with supplied real materials when available, without inferring authenticity from appearance |
| Product screenshots | Establish whether the purpose is an overview, atmosphere or explanation of a specific feature, then check the relevant region and necessary text at actual display size. An overview need not make every small line readable. Reuse F1 and F12/G6 for reading or crop barriers, avoiding duplicate counts |
| Charts, maps and diagrams | Check contours, proportions, boundaries and line quality. Are colour encoding, labels and interactive states easy to distinguish? Preserve real data and essential spatial relationships. Judge the visual treatment by its purpose. |

Cropping, magnification or a real narrow-layout capture must preserve the context and authentic content needed for the screenshot’s purpose. Clearly identify simplified illustrations; they must not pose as actual interfaces or original review evidence, or imply nonexistent features, data or achievements.

Use brand requirements, approved references and asset purpose to compare group strokes, viewpoints, lighting and texture against the page’s tone. Explain why a difference does not suit the intended use; do not require identical angles, media or lighting, or assume photos are better than illustrations. Reuse the colour comparison above for background and theme fit.

First rule out screenshot compression, incomplete loading, scaling artefacts and intentional rough, pixel or hand-drawn treatments. Without originals or clear views, state when source quality cannot be established; do not invent resolution, AI-generation provenance or fraud conclusions. Reuse intrinsic-quality conclusions for the same source asset, but inspect scaling, crop, background and theme fit at each placement; inspect different assets separately. Retain all locations when merging a shared cause; an observation about another object cannot account for an uninspected one.

Use the existing attachment for location, asset reference and purpose, local evidence and reference goal, source-quality/display conclusions and limits. Link any shortcoming to its §5 fix and completion criterion rather than adding another asset table or only saying “rough” or “not premium”. Route objective crop, distortion or recognition barriers to their UI rules and deduplicate; purely aesthetic quality/fit observations become Suggestions in the shared fix list.

**Domain reference (starting hypotheses).** These are common expectations in each domain, to check against the product's own brand and users. They are not rules: a deliberate, well-carried-out break with the convention can be the product's strongest point.

| Domain | Users usually expect | Creative material the domain offers | Common mismatches |
|---|---|---|---|
| Banking, investing, insurance | Trust, restraint, clarity; one brand colour; precise numbers; few surprises | Data stories, progress towards goals, clear security moments | Playful cartoons on core money screens; noisy gradients; hype copy |
| Personal bookkeeping and budgeting (consumer) | Light, encouraging, low anxiety; quick entry; friendly numbers | Coins, receipts, categories as small objects; saving progress; monthly "story" | Cold enterprise dashboards; alarming red everywhere |
| Healthcare and medical | Calm, legible, accessible; warm but professional; human | Body and care metaphors used gently; clear step guidance | Neon tech look; dense jargon; tiny text |
| Wellness, meditation, sleep | Slow, soft, quiet; low saturation; breathing room | Breath and time rhythms; natural light and sound; gentle transitions | High-energy saturated colours; busy screens; aggressive motion |
| Food delivery, restaurants | Appetite, warmth, speed; food first; clear status | Real dishes, steam, plates; the rider's journey; the kitchen-to-door timeline | Abstract illustrations instead of food; cold blue-grey palettes |
| E-commerce, retail | Products first; clear prices and promotions; trust signals | Product photography and use scenes; tactile "add to cart" feedback | Decoration competing with products; hidden prices |
| Luxury, fashion, beauty | Editorial, spacious, refined; strong photography; restrained type | Material, texture, craft details; campaign storytelling | Discount-store density; loud badges; stock imagery |
| Education (children) | Playful, rounded, bright but legible; rewards | Characters, progress journeys, celebration moments | Dense grey tables; adult corporate tone |
| Education and courses (adults) | Credible, encouraging, structured; teacher presence | Real instructors and work; learning paths; before/after outcomes | Over-cute styling; fake statistics |
| Social, community, interest groups | Expressive, people and content first; identity | Members' own content, avatars, shared moments; reactions | Interfaces that bury people under chrome; one-size templates |
| B2B SaaS, admin, internal tools | Efficient, calm, dense but orderly; consistency; keyboard | Domain objects shown precisely; status at a glance; real data | Marketing decoration inside work screens; oversized cards wasting space |
| Developer tools | Precise, technical, fast; code and terminal culture; dark themes common | Real code, real output, latency and performance shown live | Vague benefits without real examples; consumer-style cuteness |
| Consumer hardware (e.g. smartwatch) | Product-led, tactile, aspirational; detail and craft | The device in use, on the wrist; sensors and data made visible; scale and material | Generic tech gradients; floating abstract gadgets; specs without context |
| Travel and hospitality | Aspiration, place, ease; real photography | Places, maps, seasons, local colour | Generic stock beaches; booking friction hidden by imagery |
| Government and public services | Plain, accessible, trustworthy; no decoration | Clear steps and status; plain language | Marketing style; low contrast; decorative motion |

**Region and culture matter.** For example, Chinese consumer apps often accept higher information density and festive red and gold in promotional moments. Judge against the product's actual market.

## 4. Question 3: visual creativity and overall quality

Use the product goals, brand requirements and approved references from §1, together with first-glance evidence, UI and §3 results, to consider the first screen, key content and available completion states. Judge only the observed scope; do not run another inspection round. Judge colour, typography, graphics, assets and layout individually and together in the full composition. A standout element can mask weaknesses elsewhere.

Revisit the actual page. Does the first thing people see help them recognise the product, compare options or act? Identify what the composition downplays, independently of any hits in 7.1.

- At page scale, compare the area, position, spacing and rhythm of major regions. Does repetition give unequal content the same weight?
- At normal size, check how headlines frame the subject, how imagery, icons and product views communicate character and craft, and how type, colour and component details direct attention.
- Match the task. On a showcase, connect the claim to real product details. In a workspace, trace the path through frequent objects, comparisons and actions. Reuse the asset review from §3.

| Area | Decision focus |
|---|---|
| Product expression | Do existing content, authentic materials and data help explain the product's purpose and character? Static composition, physical detail, information presentation or appropriate feedback can carry creativity; understanding everything without necessary copy is not required |
| Overall coherence | Do colour, type, assets, shapes and visual rhythm serve the same goal? Locate breaks between the first screen, content, local overlays or completion states; allow effective intentional variation rather than imposing identical styling everywhere |
| Detail execution | Reuse UI and individual-asset results to explain which details weaken the overall expression and which deserve preservation; passing individual checks does not by itself establish overall harmony |
| Interaction and motion | Where evidence is available, assess how existing feedback fits the task and product. No animation or use of established patterns does not imply missing creativity; reference 7.1 for generic motion or template findings without counting them again |

**Output:** briefly describe successful expression with locations, then turn broad impressions such as “not creative” or “unrefined” into “location/object → visible observation → goal and basis → preserve or adjust”. Give §5 actions for locatable, actionable observations. Keep unlocatable impressions or unspecified preferences as evaluation and limitations, without inventing defects or a missed opportunity. Retain all locations when merging a cause; cite existing UI/AI-taste items, splitting only where evidence and fixes are distinct.

Static expression can adequately convey product character; unprecedented design or a signature moment on every page is not required. Screenshots support visible composition and detail only; interaction/motion requires actual use or a recording. Mark unseen states uninspected, not missing. New business modules or process ideas are not aesthetic fixes; retain verified constraints on functionality, authentic data and core flows.

## 5. Writing directions for questions 2 and 3 (the main output)

These directions are the main output of this note. They must be **specific to this product, its domain, and its users**. A direction that would fit any product in any domain is not acceptable.

### 5.1 Format

When the user requests a substantial redesign, describe how the first impression should change. Choose a leading move that shapes the page, such as rebalancing product imagery and actions or reorganising a workspace around comparison. Explain how type, assets and adjacent areas support it. Respect explicit brand guidelines and retain effective brand cues and familiar interactions. Reconsider existing colours, typefaces and graphics in light of the goal.

Keep local changes consistent with the shared direction. Cover relevant dimensions and specify what changes or stays. Judge the result by product expression and the task experience.

Group needed changes into directions, most valuable first. An overview may use 1–3 directions with 3–5 representative moves each, but these are not limits on findings or fix actions. Report fewer or no needed changes honestly, without filling quotas or requiring every visual dimension. Each direction:

1. **Direction:** one sentence naming the domain, the audience, and the feeling, e.g. "a warm, appetising, fast feel for office workers ordering lunch".
2. **Character:** two or three concrete words, e.g. "warm, quick, homely". Banned: words that describe every template — modern, clean, sleek, minimal, premium, high-end, tech-feel — unless they're backed by a specific move.
3. **Why:** the domain, audience, or brand reason (§1–§3), in one or two clauses.
4. **Moves:** each “location and current condition → intended relationship under this direction → action → completion criterion”, selecting relevant dimensions from §3: colour, type, shape and density, imagery, motion, and copy voice. New colours, typefaces, or motion may be proposed here. Give them as **labelled examples** ("e.g. a tomato red around #E4572E for primary actions"), say what each one does, and check text contrast against WCAG 2.2 AA.
5. **Creative expression (when useful):** explain how authentic product content or newly designed visual assets support the goal through static composition, physical detail, data presentation or feedback on an existing action. State the location, what people see and its product relevance. Add trigger, duration and a reduced-motion alternative only for a worthwhile motion proposal; do not require a signature moment in each direction.
6. **Keep / avoid:** what stays as it is (whatever already works); what to avoid:
   - another AI default (the AI7 clusters);
   - anything that hurts readability or task speed;
   - new features, fake data, or claims.
7. **Check with users:** where useful, suggest human testing such as first-screen comprehension or preference checks. Label it a follow-up research dependency, separate from interface changes and observable acceptance. Do not claim unperformed research or make it the default gate for every coding fix.

**Colour fixes:** use F2 to distinguish insufficient emphasis from excessive surrounding competition. If a large dark fill on a secondary notice or badge competes with the task, consider a light tint with darker text. If shades look muddy or lose brand character, adjust hue, saturation and lightness together as needed, rather than always darkening or intensifying. Prefer existing project shades only when correct and aligned with the overall direction; specify location, colour role, action and completion criterion, labelling proposed values as examples. Recheck harmony in actual components, neighbouring regions and available states/themes, and verify text and necessary non-text cues under F3/F7 while preserving semantics and hierarchy.

**Asset fixes:** locate the cause first. For local source-quality shortcomings, specify what to redraw or retouch, which features to preserve and the target. If overall quality or tone is unsuitable, propose replacement with its purpose, subject, style reference and available material. If the source is sound but displayed poorly, adjust crop, proportions, clarity at display size, container or background rather than replacing it to solve a display problem. If the cause is uncertain, state which original or rendering condition needs checking; do not make both redraw and replacement mandatory. Each item needs a location, concrete action and observable completion criterion; recheck detail at the target size, group fit and all affected placements. State dependencies on unavailable real photos, products or portfolio materials without fabricating real people, product details or achievements. These remain written fixes, not authorization to generate or replace files.

### 5.2 Personalisation test (apply before writing each direction)

Every direction must pass all four:
- **Domain:** it names the business domain and uses its conventions or deliberately breaks one, saying why.
- **Audience:** it names who it is for and their situation.
- **Product basis:** connect existing content, materials, data or tasks to the goal. Exclusive assets are not required; state dependencies on missing authentic materials rather than adding features to manufacture individuality.
- **Swap test:** if a vague direction can be reused unchanged by swapping the product name, add specific objects, goals and rationale. General design techniques remain reusable; do not reject task-appropriate established patterns just to be unique.

### 5.3 Don't

- Don't give generic advice: "make it more modern", "add micro-interactions", "use the brand colours", "add some animation", "make it pop", "提升高级感", "增加科技感".
- New style or decoration needs a product rationale and should improve overall quality. Established techniques are welcome; changing style alone is not the goal.
- Don't let a direction cost usability or accessibility: adjustments must still meet applicable contrast and target requirements and preserve readability and task efficiency. Every motion has a reduced-motion fallback.
- New imagery, illustrations, type combinations and visual expression are allowed. Do not invent business facts, functionality, testimonials or data; state dependencies on missing authentic materials.
- When the user specified a style, propose how to carry it out better, not a different style.
- When customizing colour, type, shapes or content presentation, use the applicable platform and C1/C5/C7/F9 to check familiar action meanings, placement, navigation and feedback. Explain actual effects of departures rather than faulting customization itself. Familiar behaviour does not require native controls; retain C5-7 checks for stylistically disconnected native Web dropdowns.

## 6. In the report

Briefly present actionable aesthetic Suggestions in the main list using `finding-taxonomy.md`. Keep the rationale and product-specific direction in the folded "Style assessment" section (`report-template.md`). Convert each actionable move in §5 into a **Suggestion** item in the same fix list used for UI/UX changes. Follow that template for location, action, source direction and completion criterion; do not substitute an optional direction paragraph for the items. Preserve keep/avoid constraints and reduced-motion alternatives where relevant. Merge repeated actions and label mutually exclusive alternatives so they are not all applied together. The assessment does not authorize implementation. Locatable aesthetic Suggestions enter the redline page under `redline-page.md`, retaining Suggestion type; overall assessments get no boxes.

**Completion criteria:** state both how each design goal will be realized and which related UI, state, target-width behaviours and constraints must hold. Reuse the existing fix list and regression scope to check improved expression without new legibility, operation or layout problems. Mark unavailable views, materials or execution conditions unverified; a written proposal is not a completed fix.

---

Sources and full attribution for this file: `standards.md` → Sources by file. Not needed during a review.
