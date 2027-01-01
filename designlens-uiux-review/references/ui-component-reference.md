# UI component repair reference library

Consult relevant sections when writing component fixes in Step 11; use `component-glossary.md` when the type is unclear. Connect identification, official examples and design decisions without adding audit steps. Step 4 still owns the audit baseline; these implementation practices inform fixes, not defects inferred from differences alone.

## Choose and adapt

1. **Locate:** reuse Step 5 type, task role, part, state and evidence; address the relevant level of composite components.
2. **Reuse selection:** use “From finding to repair” in `repair-reference.md`; carry forward a qualifying choice. The tables are common entries, not an exclusive list. Prefer an existing component only when correct, compatible with this round’s overall aesthetic direction and sufficient for the current problem.
3. **Decide:** give the direct component link and example/variant, adopted parts, structure, emphasis, states or visual details, and expected effect. Specific visual details or structure/behaviour may be borrowed across libraries, adapted to product colour, type, radius, spacing and states. Use a shared visual direction instead of patching together library defaults. “Make it shadcn-style” or a bare link is insufficient; a qualifying existing component needs no external replacement.
4. **Check:** reuse preservation and completion criteria. Retain data bindings, action semantics and core flows; check relevant states, narrow widths, real long content and tasks. A library swap is not proof of success; label unseen or untested effects unverified.

This is fix-selection guidance, not another page pass; retain overall-visual-before-local-UI implementation order. Read only the relevant example, anatomy and state documentation when first adopting it; verify the project's version before proposing APIs/code. If unavailable, label the reference unverified and still give an evidence-based design proposal. Proposed parameters and demo values are not universal requirements.

## Resource roles

| Resource | Useful material | Limits |
|---|---|---|
| [shadcn/ui](https://ui.shadcn.com/docs), [index](https://ui.shadcn.com/docs/components), [theming](https://ui.shadcn.com/docs/theming) | Editable source, compositions and styled defaults; adapt parts/variants through project semantic tokens | Checked pages offer Base UI, React Aria and Radix UI branches; choose the matching implementation, not mixed APIs or an assumption that all use Radix. Default monochrome/rounding is not a brand direction |
| [Chakra UI index](https://chakra-ui.com/docs/components/concepts/overview) | Previews, anatomy, sizes, variants and theme recipes, especially forms/cards/stateful controls | Read v3 docs; match actual project versions. Apply role-level theme rules rather than universal pixel sizes |
| [Radix Themes](https://www.radix-ui.com/themes/docs/overview/getting-started), [theme/variants](https://www.radix-ui.com/themes/docs/theme/overview) | Styled components with coordinated colour, radius and scale configuration | Select for product context; default themes do not certify aesthetic quality |
| [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) | Anatomy, behaviour and state mechanisms for custom styling | Unstyled primitives; demo styling is an example. Adoption alone proves neither visual quality nor accessibility completion |

These are primarily Web/React resources. Transfer design relationships to other stacks without requiring framework migration, dependency installation or rewriting correct implementations; preserve native-platform behaviour. Implementation/library replacement needs separate authorization. Distinctive results come from direction, content and tailored details; libraries offer starting points, not guaranteed quality.

## Component entries from the confirmed library

Maintain complete entries and primary/conditional tiers in the component section of `repair-resource-catalog.md`. Reuse selection in `repair-reference.md` instead of maintaining a second catalog or selecting again. Specific component routes and inspected examples remain below.

## Component routing

Direct links below were read this round. The final column is skill synthesis for fixes, not new standards. For other family members use the official indexes; do not invent equivalent components.

| Identified component | Concrete reference | Specify in the fix |
|---|---|---|
| Action/icon button | [shadcn Button](https://ui.shadcn.com/docs/components/base/button), [Chakra Button](https://chakra-ui.com/docs/components/button), [Radix Themes Button](https://www.radix-ui.com/themes/docs/components/button) | Weight, icon/text relationship and loading/disabled states; distinguish appearance from hit area |
| Input, label, error | [Chakra Field](https://chakra-ui.com/docs/components/field) | Label/control/helper/error parts, actual copy and relationships, not only border colour |
| Value selection | [shadcn Select](https://ui.shadcn.com/docs/components/base/select), [Chakra Select](https://chakra-ui.com/docs/components/select), [Radix Primitives Select](https://www.radix-ui.com/primitives/docs/components/select) | Trigger, value, rows, grouping and scrolling; retain selected values and submission |
| Searchable choice | [shadcn Combobox](https://ui.shadcn.com/docs/components/base/combobox) | Input/suggestions, selection, clear and empty results; search/multiple choice only when needed, not a fixed option-count trigger |
| Action menu | [shadcn Dropdown Menu](https://ui.shadcn.com/docs/components/base/dropdown-menu) | Command groups, destructive distinction, submenus and existing entry points; do not substitute for a form value selector |
| Dialog | [Radix Themes Dialog](https://www.radix-ui.com/themes/docs/components/dialog) | Title, description, body and actions; adapt width with density. Preserve input on save failure rather than copying immediate demo closure |
| Card/composite content | [Chakra Card](https://chakra-ui.com/docs/components/card) | Header/body/footer and image/text layout; choose boundary treatment for grouping, not shadows everywhere |
| Tabs | [Chakra Tabs](https://chakra-ui.com/docs/components/tabs) | Triggers, indicator and panels; distinguish focus/selection and preserve narrow-width content access |
| Disclosure | [Chakra Accordion](https://chakra-ui.com/docs/components/accordion) | Trigger, indicator and body; simultaneous expansion depends on comparison needs, not tidiness |
| Navigation shell | [shadcn Sidebar](https://ui.shadcn.com/docs/components/base/sidebar) | Grouping, current destination and collapsed access; separate shell from local menus |
| Data table | [shadcn Data Table](https://ui.shadcn.com/docs/components/base/data-table) | Header, cells, row actions and existing sort/filter/page behaviour; a composition guide, not all capabilities delivered by a replacement component |
| Data graphics | [shadcn Chart](https://ui.shadcn.com/docs/components/base/chart) | Marks, legends, tooltips and colours retain actual metric meaning; no demo data substitution |
| Feedback | [Chakra Toast](https://chakra-ui.com/docs/components/toast) | Related action, message, persistence/closure; essential error recovery cannot live only in transient feedback |
| Upload | [Chakra File Upload](https://chakra-ui.com/docs/components/file-upload) | Entry point, chosen files and errors; preserve business/type/size limits, never infer backend completion |

Checkbox/Radio/Switch/Slider, Breadcrumb/Pagination, Popover/Tooltip, Badge/Avatar, Progress/Skeleton and Grid/Stack have entries in these indexes; route with `component-glossary.md`, then read the relevant page. System permission prompts, specialist charts and native gestures may need platform/specialist sources rather than visually similar Web substitutes.

## From checked examples to design decisions

These are conditional proposals: substitute actual objects and direction, not a fixed design template.

| Situation and reference | Decision and expected effect | Preservation and acceptance |
|---|---|---|
| Competing actions; shadcn Button default/outline/ghost or Chakra solid/subtle/outline | Use one variant system: a brand-weighted filled primary and lighter surface/border supporting actions, aligned by density; task importance determines hierarchy | Retain actions and legibility; check default, hover/focus, loading and disabled. Destructive semantics remain distinct |
| Disconnected dropdown; Chakra Select outline/subtle and anatomy | Match trigger type, border and radius to fields; coordinate popup surfaces, align labels and show selection clearly, so closed/open states belong to one system | Preserve single/multiple selection, values, validation and submission; verify clipping, long labels and narrow widths. Apply C5-7 to observed mismatch, not the native tag; do not reintroduce a form/mobile default recommendation for native select |
| Chaotic field messages; Chakra Field parts | Separate stable labels from values, place help nearby and specific correction text at the field, making ownership and errors clear | Preserve required/format guidance, input and validation timing; do not rely on colour or replace labels with placeholders |
| Scattered dialog content/actions; Radix Themes Dialog composition | Group by task, separate title/description/fields/actions through type and spacing, and adapt actions on narrow screens within the shared surface/radius system | Preserve cancel/save semantics; don't copy demo close behaviour that loses data on failure; long content scrolls with reachable actions |
| Overstyled cards; Chakra outline/subtle/elevated | Choose a dominant boundary treatment based on grouping needs, then organize title/body/actions and same-role spacing without competing border/shadow/fill | Preserve real content, data and actions across content lengths, imagery and narrow screens; no forced equal-height clipping |

## Existing fix-item handoff

Put component detail in the reference/adaptation field of `report-template.md`, reusing the same decision, constraints, output and completion criteria. Add no component report and attribute only adopted details, not whole-library conformance.

Extend the relevant row with sources/examples/applicability, check date, version/implementation branch, reading scope and exceptions. Avoid three copies of equivalent code; mark unread resources unverified.

Checked 2026-12-04: official indexes and the direct component text/example explanations linked above. Not every variant was examined; no components were installed/run and no repair effects were tested. The external Chakra Button Recipe source could not be accessed; no conclusions rely on that source. Official implementation docs/examples supply references; selection, brand adaptation and acceptance are skill synthesis.
