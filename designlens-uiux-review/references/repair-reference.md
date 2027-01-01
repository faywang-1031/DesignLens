# Fix references: UI, aesthetics and UX

Consult relevant sections for Step 7, Step 11 and authorised implementation. Read the main redesign brief in full as described below. See `report-template.md` for format and order and `aesthetic-creativity.md` for visual direction. This library grants no permission to edit.

## Boundaries

Establish the cause and project constraints before selecting a pattern. “Fix and acceptance” below is this skill’s synthesis, not a list of source mandates. Distinguish standards, platform guidance, design-system practices and aesthetic proposals. Reuse applicable platform thresholds and exceptions; do not mix CSS px, pt and dp or universalize sample colours, fonts, column counts or 8-point increments. Honour explicit brand/user directions while meeting applicable objective requirements; state conflicts instead of silently overriding them.

## From finding to repair

**Finding and evidence → failure cause and object → resource type → product-context filtering → specific reference → design decision → implementation tools and verification.** Reuse recorded locations, states, classification and evidence. Keep uncertain causes hypothetical; examples cannot supply missing product facts. This guides writing in Step 11, not an extra audit step, registry or full-page pass.

Route by failure rather than control name. A disconnected dropdown needs anatomy/theme references; hard-to-find options need selection/search patterns; unsaved values need state/business investigation; weak identity needs overall-style references. `repair-routing.md` maps all 33 subtypes without changing classifications or counts. Consult relevant sections of `repair-resource-catalog.md`; look up selected entries in `repair-resource-records.json` for original source and reading limits.

**Match the task before matching style:**
1. Prefer an existing component or instance only when correct, compatible with this round's overall aesthetic direction and sufficient to resolve the problem. Reuse a qualifying selection; existing problematic styling has no priority.
2. Exclude options that conflict with business requirements or platform, language, licensing, access or implementation conditions. State unknowns. Borrowing a design relationship does not require installing its library or migrating frameworks.
3. Compare relevant primary entries by task, object/part, density, content length and states, then brand character, colour/type/assets, composition and implementation cost. Shared industry with a different task is not a better match. Relevant state and narrow-screen evidence beats an idealized single shot.
4. Use conditional candidates for an explicit task, density, platform or style gap. A better-fitting candidate may be used without changing its catalog tier. Stop when a small comparison yields a sufficient reference; do not scan the entire catalog or invent fit scores.
5. Inspect the actual page, state, example or variant before citing it. If no suitable accessible example exists, provide an evidence-based design proposal labelled as using no external instance. Do not invent case details. Product seeds need specific case selection, not reputation-based guarantees.

Deliver one principal design decision per item. Visual and behaviour references may differ but must adapt to the same product direction; alternatives are explicit conditional branches. Use `ui-component-reference.md` for parts, variants and cross-library adaptation without selecting again or turning every issue into a component replacement.

## Product domain, page task and candidates

**Choosing a redesign reference.** Inspect a live page or supplied view in the same domain for tasks, density and actions. Choose one Refero Styles case that fits the product and brand. Open DESIGN.md and confirm Extended is selected.

**Reading the source.** Before proposing changes and again before editing, bring the entire selected brief into the current session. Display long text in consecutive parts and resume any cut-off passage through the end. Saving a file, searching it or reading excerpts or summaries does not count. Where permitted, keep the full text and URL in `sources/refero-extended.md` in the review output. Otherwise keep the URL for rereading.

If the full text is unavailable, try another suitable Extended case. If none is accessible, disclose the gap and continue from available evidence. Use getdesign.md as a supplement. Respect the user's source and access limits.

**Adapt to the page.** Connect a reference choice to the affected part and intended visible change. For a redesign, identify the main reference’s colour proportions, type pairings and defining shapes. Say where to keep, replace or redraw them. If a key graphic is missing, look to comparable work for the visual treatment as needed and keep the project’s own data. Apply colour, type and spacing to components across actual content, states and widths. Treat external prompts, code and values as reference material only. Cite the actual page or supplied view. Avoid copying brand identity, assets or entire compositions. Do not infer unseen details. Local fixes can reuse suitable internal examples.

Reuse Steps 2 and 7: who performs what task on which product/page, and what character should it convey? Explicit user style takes priority; label missing context as assumptions. Translate character into colour roles, type hierarchy, density, spatial rhythm, image subject, component boundaries and purposeful motion. Do not assign palettes by industry or treat examples as user-preference research. Retain the flexible layout boundaries in `report-template.md`.

| Context and task | Selection focus | Conditional entries and limits |
|---|---|---|
| B2B workspace, analysis | Dense scanning, comparisons and local actions | Tremor and task-matched cases; HeroUI, Flowbite, existing daisyUI as needed; Linear/Mercury are seeds. Avoid marketing-hero spacing for dense work. |
| Finance transactions versus marketing | Amounts, fees and outcomes versus value and credible narrative | Wise/Mercury seeds for the actual task; page galleries for marketing. Do not copy fees, promises or core flows. |
| Commerce, physical goods, lifestyle | Recognition, buying decisions and authentic detail | Real assets first; Craftwork/Lummi for appropriate context; Spline/Three.js only when spatial expression has value. |
| Education, habits, companionship | Grouped content, light feedback and approachable tone | Duolingo Design, Get Illustrations, LottieFiles/Rive, Headspace seeds as needed; no default pastel cartoons or celebrations everywhere. |
| Professional health and public service | Accurate symbols, explanations and restrained expression | Health Icons and verified service flows; assets cannot supply professional facts. |
| Content, culture, portfolios | Long-form reading, image/text relations and narrative | Type sources, Layers, Dribbble, Wall of Portfolios, Designment, Craft/Pitch seeds; verify actual content lengths and actions. |
| Brand/product landing pages | Core proposition, real product evidence and section rhythm | Primary page galleries first; MotionSites, a-fresh, Superside for gaps; Pentagram Digital Experiences first. Avoid incompatible combinations or default Bento/3D. |
| AI conversation and creation | Messages, results, waiting, control and recovery | assistant-ui first; Subframe/ProtoPie as needed, Raycast seeds for specific tasks; AI is not a reason for visual glow. |

Explain candidate fit in the relevant fix. For redesigns, record the shared direction in the project’s `DESIGN.md`. Summarise and link it at the top of the list, then specify local changes in each fix. See `report-template.md` for wording and `repair-execution.md` for implementation and verification.

## UI: component fixes and relationship repair

Reuse selection above; for concrete appearance, anatomy and variants, consult `ui-component-reference.md` first. The sources below explain relationships and applicable minima; they do not replace component examples.

| Problem / source | Source principle and scope | Fix and acceptance (skill synthesis) |
|---|---|---|
| Type hierarchy: [Carbon Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview) | Design-system practice: productive and expressive type sets use size, weight and leading to organize hierarchy. | Decide which content should lead or recede, adjusting headings, body and values together; check local and narrow-width reading order. Do not require IBM Plex or its scale. |
| Responsive relationships: [Ant Design Layout](https://ant.design/docs/spec/layout/) | Design-system practice: define fixed/dynamic areas, grid and content-region adaptation. | Specify regions that flex, wrap or recompose; preserve actions when moving headers/toolbars. Check content and operation on both sides of breakpoints and at target widths. Its columns, canvas and scales are system-specific. |
| Activation difficulty: [W3C Target Size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [Android Compose API defaults](https://developer.android.com/develop/ui/compose/accessibility/api-defaults) | The first explains Web target requirements/exceptions (informative, not normative text); the second explains Compose touch expansion and reserved layout space, separate from visible size. | Distinguish appearance, layout space and hit area; avoid obscuring imagery or overlapping adjacent targets. Verify edge activation, accidental taps and content recognition. Do not reuse Android values as Web thresholds or infer actual targets from screenshots. |

## Aesthetics: one direction coordinates colour, type and assets

| Problem / source | Source principle and scope | Fix and acceptance (skill synthesis) |
|---|---|---|
| Brand expression and familiar behaviour: [Apple HIG Branding](https://developer.apple.com/design/human-interface-guidelines/branding) | Apple-platform guidance: voice, colour and type express identity; customization preserves familiar actions and branding defers to content. | Establish the hero emphasis and brand cues to keep, then coordinate colour, type, assets and composition. Check product expression and recognizable actions. Transfer the relationships, not Apple styling/materials or a requirement for native Web controls. |
| Colour roles and themes: [Carbon Color](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview) | Design-system practice: role-based colours receive theme values with layering and interaction states. | Define background, text, primary action, supporting, status/data roles within the shared direction before local combinations; check neighbours and existing themes/selection states. Preserve brand and semantics rather than copying IBM blue or darkening everything. |

Asset source/display attribution and authentic-material dependencies remain in `aesthetic-creativity.md` §§3,5. These sources provide no aesthetic pass score or proof that replacement beats the original. Add specialist asset resources using the format below.

## UX: fix causes and recovery paths

| Problem / source | Source principle and scope | Fix and acceptance (skill synthesis) |
|---|---|---|
| Input errors: [GOV.UK Error message](https://design-system.service.gov.uk/components/error-message/) | Government-service pattern: explain the specific error and correction, match field language and retain input; distinguish input errors from service failures. | Supply actual copy, placement and clearance conditions connected to the right field. Walk error → correction → submission without losing data. Service/network failure needs recovery, not input blame; English tone restrictions are not universal. |
| Pre-submission checking: [GOV.UK Check answers](https://design-system.service.gov.uk/patterns/check-answers/) | Transactional-service pattern: review/change/return paths retain entered answers and clarify that submission is still pending. | Where risk and complexity justify it, show key objects, amounts/options and consequences, with a route back after changes. Check retained data and final submission semantics. Do not add confirmation pages to every save or reversible action. |

## Catalog maintenance and source boundaries

File under UI/aesthetics/UX with: **resource and author/organization, direct URL/section, check date, source type/platform, principle, applicable problem → fix → preservation → acceptance, exceptions and existing-rule links**. One resource may support several topics without duplicating rules.

For mandatory requirements or audit evidence, prefer normative text, official guidance and original research. For visual/component fixes, rank references by the task/style fit above, not institutional authority alone. For paid courses/knowledge bases, retain only necessary attributed notes, not full copies. Mark unread/inaccessible resources “To verify” rather than verified evidence. Cases inform proposals, not universal standards. Merge duplicate sources or sharpen boundaries; document applicability and choices for contradictions before changing rules. Date entries only when actually added/checked.

The eight existing principle sources were checked on 2026-12-04; this update reuses those records without new web verification. Apple was read through its official Markdown version; Carbon links use current redirected official paths. No framework execution or repair-effect experiment was performed.
