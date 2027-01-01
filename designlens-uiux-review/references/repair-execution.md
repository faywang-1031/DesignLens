# Implementation handoff and verification

Consult in Step 11 when needed to specify outputs and acceptance for the implementer. This does not authorize page changes during a DesignLens audit. Reuse chosen decisions and `report-template.md` ordering: overall visuals, assets and composition before local UI when redesign is needed; semantics, feedback and recovery throughout. Resolve related functional dependencies first without blocking unrelated work on assets or external decisions.

## Scope of a visual redesign

For an authorised redesign, read the project’s `DESIGN.md` or inline brief and acceptance goals, then revisit the domain example. Before editing, reread all of `sources/refero-extended.md` in this session per `repair-reference.md`. If missing or incomplete, read Extended at the original URL. Compare the original UI and code. Use representative content in the hero or workspace to establish hierarchy, grouping, colour, type, key graphics and assets. Carry these choices across related regions, then refine component states and narrow layouts. Explain adaptations for project requirements, usability and accessibility.

Meet each issue’s goal and acceptance conditions. Adjust adjacent sections, components and narrow layouts within scope even if unlisted, or use a better solution for the same goal. Explain related changes with the relevant fixes without inventing findings. Preserve explicit brand constraints, business facts, functionality, data and core flows. Scope shared styles to avoid unintended changes elsewhere. When only local fixes were requested, keep broader redesign ideas as proposals.

## Choose tools by output

Decide whether the output is a runnable page, editable asset, prototype or presentation, then choose an available tool compatible with the project. Prefer existing source and assets when sufficient. A catalog URL does not mean a tool is installed, connected or callable. Check actual access, version, license and input/output conditions. If unavailable, name the missing deliverable or manual work, not a fictional tool action; named brands are options, not exclusive requirements.

| Output | Implementation and optional entries | Deliver and verify |
|---|---|---|
| Page layout, type, colour, components and states | Edit existing source, styles and theme; borrow necessary relationships from examples | Runnable page, relevant states and target widths; a mockup does not prove code changes. |
| Structure or interaction proposal | Existing design tools; Blocks/Subframe as needed, ProtoPie for complex transitions | Clear structure/state proposal followed by implementation; no mandatory design-file step. |
| Icons, vectors and brand graphics | Coherent asset family first; Recraft, Kittl or existing vector tools when custom work is needed | Editable assets with verified meaning, line weight, optical size and consistency. |
| Image crop, background, proportions and clarity | Investigate source and display code before processing with tools such as Photoroom | Check both the asset and real page; filters cannot hide incorrect cropping or product details. |
| New hero or style assets | Real assets first; available Midjourney, Recraft, FLORA or equivalent generation when appropriate | Coherent product-fitting assets without generation flaws or fabricated goods/customers/business facts. |
| 3D and interactive animation | Blender for custom modelling; Spline/Three.js for justified scenes, Rive/LottieFiles for graphics/states | Integrated loading, input, states and fallback; successful authoring is not page acceptance. |
| Video and real product demos | Appropriate video assets via Runway or equivalent; actual interactions via Arcade or equivalent | Explanatory assets, not substitutes for implementation or proof of real outcomes. |
| Mockup presentations | Rotato, Artboard Studio or Mockuuups Studio as appropriate | Presentation output; use the unwrapped page for acceptance. |
| Reference organization and diagrams | Milanote, EdrawMax or existing document tools | Necessary supporting material, without mandatory approval, registration or audit stages. |

Separate reference, asset and production roles for dual-purpose resources without duplicating catalog entries. Verify the project version before API/code recommendations; do not invent files, selectors or measurements. Actual user authorization determines implementation scope.

## Verify the design decision and new problems

Reuse each fix item's completion criteria without adding a registry. Audit handoff describes future checks; record results only after actual implementation and observation/operation:
- **Aesthetics.** Compare full pages and first screens in the original language with matching content, state and viewport. Inspect key areas at normal size. Against the brief and reference, assess how composition, colour, typography, graphics and assets each affect focus, reading order and product identity. Check which fonts rendered. Mark them unverified if only style declarations are available. If swapping imagery, moving elements, recolouring or removing decoration leaves a requested redesign short of its goal, revise the affected areas and look again. Verify each fix. Any loss of readability or usability also misses the goal.
- **UI and UX:** compare the same task/data at similar viewports where possible. Cover related open/selected/error states, target widths and real long content. Check new occlusion, overflow, competing emphasis, state ambiguity and task-path regressions.
- **Function and data:** verify bindings, calculations, submission and recovery against actual business expectations. Screenshots/prototypes cannot establish functional correctness.
- **Completion record:** distinguish implementation results from verification results. Unmet goals remain unresolved/partial; changes lacking evidence are “implemented, pending verification.” Record missing assets, business decisions and human research as related dependencies, not completed work or uniformly failed code. Locate new problems and failed conditions rather than declaring acceptance.

Tool output, successful builds and references do not substitute for evidence. Do not claim user-preference or conversion improvement without measurement. This guidance adds neither automatic repair rounds nor changes to historical evaluation semantics.
