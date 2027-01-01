# Component identification and terminology

Consult when a type or part is unclear in the existing Step 5 inventory, then reuse in Step 11 fixes. Identify purpose, behaviour and anatomy, not just shape or code names. Component type describes where to change; `finding-taxonomy.md` describes the failure. Keep the four domains, seven topic groups and 33 subtypes; add no findings or registry.

Identify the frame, content box, icon frame and artwork separately. Compare insets to the parent, spacing to neighbours and alignment to a shared reference. Layout distribution affects box spacing. Glyph and artwork margins affect visible space. Neither directly gives CSS gap or padding.

## Locate the editable part

Reuse location/state evidence as “type / task role / part”, e.g. “single select / order-status choice / trigger and option row”. Retain composite relationships such as dialog → form → field → error text, fixing the root cause without counting nested parts again. Mark uncertain types and missing behaviour evidence. Screenshots cannot prove selection mode, closing behaviour or implementation library.

## Purpose index

The index condenses the user's Notion glossary, merges synonyms and adds skill rule routing. It does not require every page to contain these components.

| Family | Names and identification cues | Existing rules |
|---|---|---|
| Actions | Button, Icon Button, FAB; primary/secondary/tertiary describe weight, destructive describes action semantics | C1, C12 |
| Text and number entry | Input, Password, Search, Textarea, Number Input, Masked Input; locate label, control, affixes, help and error text | C5, C12 |
| Choices | Checkbox, Radio, Switch, Segmented Control, Select, multi-select; establish selection mode and immediate versus submitted effect | C2, C5 |
| Range and rating | Slider, Range Slider, numeric Stepper, Rating; identify continuous values, intervals, steps and rating semantics | C2, C5 |
| Global and hierarchical navigation | Top/App Bar, bottom Tab Bar, Sidebar/navigation Drawer, Breadcrumb, Back, drill-down; a menu icon is a trigger | C7 |
| Content switching and paging | Tabs, segmented tabs, Pagination, Infinite Scroll; distinguish panels, parameters and result pages | C7, C8 |
| Containers and disclosure | Card, Tile, Panel, List Item, Accordion, Expandable Panel/Disclosure; separate container, trigger and content | C6, C12; reuse C3/IC for disclosure |
| Overlays | Dialog/Modal, Sheet/Bottom Sheet, Popover, Overlay, Backdrop; identify container, modality and scrim separately | C3, interaction-containers.md |
| Feedback and loading | Toast/Snackbar, Alert, Notification, Banner, Spinner, Progress, Skeleton; shimmer is an effect, not proof of completion | C4, C10 |
| Fields and flows | Form, Field, Field Group, Wizard/flow Stepper, Onboarding, Confirmation Dialog; help, validation and success/error/warning belong to fields or flows | C5, C3, task-walkthrough.md |
| Labels and data | Label, Badge, Tag/Chip, Avatar, Thumbnail, Tooltip, List, Table, Tree View, Timeline, Chart, KPI/Stat Card | C6, C8–C11; asset quality uses aesthetics references |
| Layout | Grid, Row/Column, Stack, Container, Section, Separator, Spacer, Safe Area; layout relationships are not separate business controls | F4, F10, P and geometry-check.md |
| System and complex entry points | Command Palette, Context Menu, Action Sheet, Empty/Error State, Permission Prompt, System Dialog | Decompose into C rules; retain platform/UX rules for system and permission behaviour |

## Common mismatches

- **Select / Dropdown Menu / Combobox:** distinguish value selection, commands, and input with suggestions. Menus may contain checked items; a checkmark alone is insufficient. Verify free text, multiple values and search needs. Combobox is an additional lookup term from this round's official docs.
- **Tabs / Segmented Control / Tab Bar:** inspect whether the action changes associated panels, a setting/view mode, or application destinations. Pill shapes do not make their semantics interchangeable.
- **Dialog / Popover / Tooltip:** establish background blocking, required interaction and supplemental explanation. Modality is behaviour, not centred placement. Do not put interactive forms or essential error recovery in tooltips.
- **Badge / Chip / Button:** distinguish status display, selection/removal and action; rounded outlines do not establish behaviour.
- **Stepper:** numeric increment and staged workflow share the name. **Drawer:** may contain navigation or a task form; placement alone does not determine rules.

## Source and scope

UI Components Glossary (user's Notion knowledge base), read through the signed-in desktop app on 2026-12-04: component sections from controls through advanced/system components. Retained necessary terms and a reorganized index, not the full course. Later trigger, motion and engineering sections were selectively read; no new motion audit rules or mandatory durations/frame rates were derived. Reuse existing paired-state checks for hover, focus, pressed and disabled states.

Disambiguation and rule mapping are skill synthesis. Concrete visual/implementation references: `ui-component-reference.md`.
