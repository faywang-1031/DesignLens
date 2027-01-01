# Finding topics: four domains, seven groups, 33 subtypes

Routing for this missed-finding theme review (without relabelling historical data or replacing the 33 subtypes):
- **UI review:** alignment/spacing/padding/proportions; visual hierarchy/action priority; grouping/density/containers; small text/typography; state/icon/non-text distinction; affordance/hit areas; component styling/arrangement consistency. Route theme conflicts, unadapted native controls and purposeless decoration to UI Issues using the three tests in `finding-taxonomy.md`. Pure preferences remain Suggestions.
- **Aesthetics 7.2** Colour preferences, asset quality, tone and creative quality.
- **AI taste 7.1** Template styling, repeated kits and placeholder copy. Count proven purposeless decoration only as a UI Issue.
Themes route inspection; classify individual findings by their actual effect below. Asset distortion/occlusion that impairs recognition and colours that obscure state still yield UI findings. Execution errors and recovery failures retain Product functionality or UX flow rather than being moved wholesale to UI.

Use in Steps 8–11. Label every finding **domain → topic group → subtype**, consistently in the report and fix list. Preserve the user's original seven categories as topic groups and the original 33 subtypes; IDs are internal mapping keys, not report labels. Chinese names in the table are the canonical source names.

## Domains and routing

- **UI standards**: visible presentation and control use: alignment, spacing, hierarchy, legibility, state distinction, click affordances, target size and adaptation.
- **UX flows**: task understanding, navigation, steps, feedback, recovery, control and service continuity.
- **Visual aesthetics**: asset quality, palette/style coherence, AI taste, originality, creativity and character. Subjective aesthetic findings are Suggestions.
- **Product functionality**: a missing capability needed for a task, incorrect business logic/calculation, or incorrect actual execution. An entrance absent from one screenshot does not prove a missing capability.

Select one domain from the actual failure, then the most specific subtype and its original topic group. The table is a default mapping, not a wholesale placement of each old group in one domain. Apply the boundary rules below for cross-domain cases. A group/subtype may serve different domains; each finding has only one primary path and is counted once. Rule families F/C/P/AI and finding type do not determine its topic.

## Default mapping of all 33 subtypes

### UI standards

| Original topic group | Subtype (internal ID) |
|---|---|
| Visual and content expression (视觉与内容表达) | 6. Visual hierarchy and attention (视觉层级与注意力) |
| Visual and content expression (视觉与内容表达) | 7. Layout, grouping and density (布局、分组与信息密度) |
| Visual and content expression (视觉与内容表达) | 8. Typography, colour and readability (字体、颜色与可读性) |
| Visual and content expression (视觉与内容表达) | 9. Copy and terminology (文案与术语) |
| Visual and content expression (视觉与内容表达) | 10. Data, charts and units (数据、图表与单位) |
| Interaction and efficiency (交互与操作效率) | 11. Discoverability and operability (可发现性与可操作性) |
| Interaction and efficiency (交互与操作效率) | 12. Consistency and conventions (一致性与惯例) |
| Interaction and efficiency (交互与操作效率) | 13. Forms and input (表单与输入体验) |
| User control and usage environment (用户控制与使用环境) | 24. Device and input adaptation (多设备与输入方式适配) |
| User control and usage environment (用户控制与使用环境) | 25. Localization and context (本地化与使用情境) |

### UX flows

| Original topic group | Subtype (internal ID) |
|---|---|
| User goals and information organization (用户目标与信息组织) | 2. Mental models and concepts (心智模型与概念理解) |
| User goals and information organization (用户目标与信息组织) | 3. Information architecture and classification (信息架构与分类) |
| User goals and information organization (用户目标与信息组织) | 4. Navigation and orientation (导航与位置感) |
| User goals and information organization (用户目标与信息组织) | 5. Search, filtering and sorting (搜索、筛选与排序) |
| Interaction and efficiency (交互与操作效率) | 14. Flow length and efficiency (流程长度与操作效率) |
| Interaction and efficiency (交互与操作效率) | 15. Cognitive and choice load (认知负担与选择负担) |
| States, feedback and error handling (状态、反馈与错误处理) | 16. System status and progress (系统状态与进度) |
| States, feedback and error handling (状态、反馈与错误处理) | 17. Action feedback and confirmation (操作反馈与结果确认) |
| States, feedback and error handling (状态、反馈与错误处理) | 18. States and edge cases (状态与边界场景完整性) |
| States, feedback and error handling (状态、反馈与错误处理) | 19. Error prevention (错误预防与误操作防护) |
| States, feedback and error handling (状态、反馈与错误处理) | 20. Error explanation and recovery (错误说明与恢复) |
| User control and usage environment (用户控制与使用环境) | 21. Cancel, undo and exit (取消、撤销与退出) |
| User control and usage environment (用户控制与使用环境) | 22. Interruptions and task continuity (中断与任务连续性) |
| User control and usage environment (用户控制与使用环境) | 23. Performance and waiting (性能与等待体验) |
| Trust, service and long-term experience (信任、服务与长期体验) | 26. Rules, fees and outcome transparency (规则、费用与结果透明度) |
| Trust, service and long-term experience (信任、服务与长期体验) | 27. Privacy, permissions and security experience (隐私、权限与安全体验) |
| Trust, service and long-term experience (信任、服务与长期体验) | 28. Autonomy and manipulative design (自主选择与诱导设计) |
| Trust, service and long-term experience (信任、服务与长期体验) | 29. Onboarding and help (新手引导与帮助) |
| Trust, service and long-term experience (信任、服务与长期体验) | 30. Service continuity and emotional experience (服务衔接与情绪体验) |

### Visual aesthetics

| Original topic group | Subtype (internal ID) |
|---|---|
| Visual quality and aesthetics (视觉品质与审美) | 31. Asset review (资产审查) |
| Visual quality and aesthetics (视觉品质与审美) | 32. AI-taste review (AI味审查) |
| Visual quality and aesthetics (视觉品质与审美) | 33. Visual creativity and overall quality (视觉创意与整体品质) |

### Product functionality

| Original topic group | Subtype (internal ID) |
|---|---|
| User goals and information organization (用户目标与信息组织) | 1. User goals and capability fit (用户目标与功能匹配) |


## Boundaries and counting

1. An ill-fitting palette/type style belongs to Visual aesthetics / Typography, colour and readability; unreadable text or indistinguishable selected states belong to UI standards / that subtype. Rough imagery belongs to Asset review; an ambiguous icon belongs to UI standards / Discoverability and operability, not aesthetics merely because it is an image.

**These three UI Issues take precedence over style routing.** Name the location, reference, mismatch and minimal fix. Verify theme, state and exceptions. An evidenced mismatch needs no separate task failure. Specific unresolved suspicions stay To verify.

- Theme conflict → Visual and content expression → Typography, colour and readability. Compare same-role tokens within the same theme, e.g. one selected control falls back to library purple among orange peers. Exclude semantic, co-brand and intentional sectional colours. Preferring less grey is aesthetic.
- Unadapted native control → Interaction and efficiency → Consistency and conventions. Compare trigger, observed open panel and equivalent adapted peers. Identify a visible default-style break. Keep coherent platform-native controls. A select tag alone cannot establish appearance.
- Purposeless decoration → Visual and content expression → Visual hierarchy and attention. Identify repeated content or occupied space and show that removal preserves information, actions, state, navigation and brand expression, e.g. duplicate translations above every card. Familiarity, low use or a non-interactive role alone is insufficient.

2. A button that does not look clickable or has a tiny target belongs to UI standards / Discoverability and operability; a hidden route that prevents finding a task belongs to UX flows / Navigation and orientation; a verified unimplemented necessary action belongs to Product functionality / User goals and capability fit. A blocked keyboard route belongs to UX flows / Device and input adaptation; indistinct focus styling belongs to UI standards.
3. Unclear number formats, units or chart encoding belong to UI standards / Data, charts and units; incorrect calculations/results belong to Product functionality / that same subtype. Unclear or difficult-to-clear filters default to UX flows / Search, filtering and sorting; a verified broken filter/sort algorithm belongs to Product functionality / the same subtype.
4. Poor visual state distinction belongs to UI standards / System status and progress or Action feedback and confirmation; feedback timing/recovery belongs to UX flows. Incorrect execution of save, cancel or permissions belongs to Product functionality with the corresponding subtype. Measured slow execution belongs to Product functionality / Performance and waiting; unclear waiting information belongs to UX flows.
5. A root cause crossing domains gets one primary path based on its main impact and fix; related themes may be mentioned without being counted again. Split only independently evidenced causes and fixes. Classification does not increase certainty or turn a confirmed usability defect into a Suggestion.
6. Topic, finding type and evidence status are separate. No per-finding basis-tier field is displayed; preserve evidence sufficiency and classify Issues or Suggestions.

## Presentation

Use the domain order UI standards, UX flows, Visual aesthetics, Product functionality. Within each domain group by the original topic groups and subtypes with findings, showing names and deduplicated counts. Each finding displays its full topic path, Issue/Suggestion label, observation and fix. Omit empty groups/subtypes. Show zero for a checked domain with no findings; show Not checked for an unreviewed domain.

Main N = Issues I + Suggestions S, I = Confirmed C + To verify H. Deduplicate domains, main fixes and evaluation by finding_id. Standard detail-only count A stays outside N. In full audits details reference main IDs without recounting.
