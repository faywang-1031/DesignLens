# Web & desktop apps — WCAG 2.2 (accessibility floor) + Apple HIG web references

The UI standard for web and desktop apps has two parts: the **design baseline** (Ant Design for Chinese UIs, IBM Carbon for English UIs, typography principles for landing pages; Apple HIG for native Mac apps) covers visuals, components, and page structure; **WCAG 2.2 AA** in this file covers the accessibility floor. Use them together — never review by this file alone (see `platform-routing.md`). `web-apple-hig.md` adds the parts of **Apple HIG that apply to web pages**: design principles, Apple-device behaviour in the browser, and Apple Pay / Sign in with Apple on websites.

Applies to websites / web apps (desktop or mobile browser), to desktop apps built with web technology — Electron, Tauri, or another web-view shell — on macOS, Windows or Linux, and to native Mac apps (AppKit, SwiftUI macOS target, Mac Catalyst; `platform-desktop.md`). Apply together with the foundation, component, and page rules (`ui-foundation-rules.md`, `ui-component-rules.md`, `ui-page-rules.md`).

In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings. Retain applicable WCAG minima and three evidence layers.

The default check target is **WCAG 2.2 AA**.

## Two modes

Both standard and full web reviews include the two WC8 checks, including desktop-targeted pages. Native and standalone desktop apps use platform minimum-window and font-scaling rules, not CSS-pixel assumptions.

| Mode | When | What changes |
|---|---|---|
| **Standard review** (default) | Any ordinary UI/UX review | Check Group A fully. Keep code-only Group B findings folded only. Group C follows its triggers; both WC8 checks are always included. Apply the scope notes in Group D. Test at target device widths (desktop 1440 / mobile 390 CSS px unless the user names other widths). |
| **Full accessibility audit** | The user explicitly asks for an accessibility / WCAG / compliance audit, or names a legal requirement (e.g. ADA, EN 301 549, Section 508) | Check Groups A–C fully and classify Issues or Suggestions; accessibility details still count as independent findings; apply the scope notes in Group D; reuse WC8 evidence from the standard review. |

## Units
- Thresholds use **CSS px**. Screenshots are device pixels; CSS px = device px ÷ devicePixelRatio. Convert only when DPR is known (label "estimated"); otherwise no px values.

---

## Group A (WA1–WA5) — keep: visible problems that affect most users

**Mapping to the three rule layers:** every Group A item has a counterpart in the rule layers — WA1 → F3, WA2 → F7, WA3 → F7, C2, C5, C9, WA4 → C5-2, C5-3, WA5 → F12, P8. Report under the layer's rule ID, cite the WCAG criterion under "Rule & basis", and don't report it twice.

These can enter the main finding list. Use evidence to distinguish Issues from Suggestions, without grades.

- **WA1 Text contrast — SC 1.4.3 (AA):** ≥ **4.5:1** normal text; ≥ **3:1** large text (≥ 24 CSS px regular, or ≥ 18.66 CSS px / 14 pt bold). Incidental/disabled text and logos exempt.
  - **Evidence:** compute contrast and show inputs for established actual foreground/background values. Code-only values yield a declared-colour calculation under `input-modes.md`, not a runtime measurement. Suspected low contrast in screenshots stays To verify; obvious illegibility may be Observed, without a ratio. Report under F3.
  - **Merge:** all contrast failures sharing one cause (one grey token, one gradient background) are **one** finding listing every location.
  - **Decision:** report an Issue based on applicable thresholds and reading evidence, specifying the affected text and consequences.
  - **Fix:** darken text/background tokens until the ratio passes; overlay behind text on images.
- **WA2 Colour not the only signal — SC 1.4.1 (A):** errors, required fields, status, chart series, and links inside body text must not rely on colour alone.
- **WA3 Non-text contrast — SC 1.4.11 (AA):** visual cues needed to identify controls/states or understand graphics require at least 3:1 against actual adjacent colours. Include necessary boundaries, functional icons, selected markers and meaningful chart elements, not every decorative border. Apply exemptions for inactive controls, unmodified user-agent appearance and essential graphical presentation. Establish applicability before measuring; before/after state colours need not universally contrast 3:1 with each other. Screenshots support obvious indistinguishability or a suspicion, never invented ratios. Report once under F7/C2/C5/C9.
- **WA4 Visible labels and error messages — SC 3.3.2 (A), 3.3.1 (A), 3.3.3 (AA):** input purpose has persistently available labels or instructions; use C5-2 to check before/after typing and after blur; disappearing placeholders without other sufficient cues still fail; an accessible name does not replace needed cues for sighted users; errors are described in text near the field and say how to fix it.
- **WA5 Layout at target widths:** at the device widths in scope (default desktop 1440 / mobile 390 CSS px), no clipped content, overlapping elements, or page-level horizontal scroll caused by fixed widths or long strings.

## Group B (WB1–WB7) — code-level semantics, grouped under Accessibility details

In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings. Mark semantics unavailable in screenshots Not checked.

- **WB1 Accessible names — SC 4.1.2 (A), 2.5.3 (A):** icon-only buttons have an accessible name (`aria-label` or visually hidden text); custom widgets expose role and state; visible label text is included in the name.
- **WB2 Images — SC 1.1.1 (A):** meaningful images have alt text; decorative images `alt=""`.
- **WB3 Structure in markup — SC 1.3.1 (A), 2.4.2 (A), 2.4.6 (AA):** headings, lists, tables, form relationships, and page title present in markup, not only visually.
- **WB4 Keyboard — SC 2.1.1 (A), 2.1.2 (A), 2.4.3 (A):** functionality reachable by keyboard, no trap, logical order; clickable `div`/`span` without role/tabindex/key handlers; positive `tabindex`.
- **WB5 Focus visible — SC 2.4.7 (AA):** `outline: none` / `outline: 0` without a `:focus-visible` replacement.
- **WB6 Status messages — SC 4.1.3 (AA):** success/error/loading messages announced (`role="status"`/`aria-live`) without moving focus.
- **WB7 Bypass blocks — SC 2.4.1 (A):** skip link or landmarks on pages with repeated navigation.
- **Fix (summary):** native `button`/`a`/form controls; `aria-label` on icon buttons; `:focus-visible` style meeting 3:1; `role="status"` for async messages.

## Group C (WC1–WC9) — conditional: check only when the trigger is present

A missing trigger means Not applicable and may be omitted. An applicable check lacking evidence is Not checked with a reason; only specific suspicious clues become To verify findings.

| Item | Trigger | Note |
|---|---|---|
| **WC1 Target size — SC 2.5.8 (AA)** | Pointer/touch targets appear small/crowded or their hit areas conflict with appearance; full audits cover all applicable targets | Check actual targets under C1. Use 24×24 CSS px, then assess 24px-diameter-circle spacing and equivalent-control, inline, unmodified-user-agent and essential-presentation exceptions. Screenshot crowding supports visible friction, not a measured-size failure. Keep visible target problems in the standard main list rather than folding them with keyboard/screen-reader details. |
| **WC2 Focus not obscured — SC 2.4.11 (AA)** | A sticky header, cookie banner, or chat widget exists and code/browser is available | Usually goes to the Accessibility details. |
| **WC3 Hover/focus content — SC 1.4.13 (AA)** | Tooltips/popovers that carry information | Also check nothing is reachable *only* by hover on touch devices. |
| **WC4 Error prevention — SC 3.3.4 (AA)** | Legal, financial, or data-deleting submissions | Evidenced error-prevention failures are Issues. |
| **WC5 Accessible authentication — SC 3.3.8 (AA)** | Login / sign-up pages | Allow paste into password fields; no cognitive puzzle without alternative. |
| **WC6 Redundant entry — SC 3.3.7 (A)** | Multi-step flows | Also a UX finding (ux-principles). |
| **WC7 Pause, stop, hide — SC 2.2.2 (A)** | Content that moves automatically for **more than 5 s** with no way to pause (auto carousels, marquees) | Observed inability to pause enters main findings. Route code-only clues by mode. Do not flag short entrance animations, loaders, or user-triggered motion. |
| **WC8 Reflow / text resizing (AA)** | Every web review | Run both, with separate evidence; see below. |
| **WC9 Text spacing — SC 1.4.12 (AA)**; **Orientation — SC 1.3.4 (AA)** | Full accessibility audit only | |

### WC8 Reflow and text resizing

- **Reflow (1.4.10):** at an equivalent width of 320 CSS px, vertically scrolling web content retains information and functionality without back-and-forth horizontal scrolling for reading. Parts requiring two-dimensional layout, such as tables and maps, may retain two-dimensional scrolling. For horizontally scrolling content, check at an equivalent height of 256 CSS px.
- **Text resizing (1.4.4):** use browser-supported resizing to enlarge text up to 200%; check that text, controls and actions retain content and functionality. Apply the criterion's exceptions for captions and images of text.
- **Execution:** use `scripts/capture_flow.mjs` to capture both for runnable web pages; a full audit request is not required. 320 means CSS viewport width, not a resized image. Prefer native browser text/page resizing to 200%; when automation lacks it, use the script’s temporary text-style stress test and label its method, not as native zoom or certification.

- **Records and fallback:** retain separate images, viewport, resizing method and actual state coverage. Try available tools first. Static-only input or an actual tool/access failure needs a specific gap and minimal follow-up evidence, while other checks continue. Temporary text styles are layout stress evidence; functionality still needs task evidence.

## Group D (WD) — references as needed

Cite the following criteria only when content and evidence support them, reusing existing checks.

- 3.2.3 Consistent Navigation, 3.2.4 Consistent Identification, 3.2.6 Consistent Help — consistency is already covered by the visual/component consistency rules; don't cite these SCs for single-page reviews.
- 3.2.1 / 3.2.2 On Focus / On Input — report as a UX issue (unexpected change) when observed, not as a WCAG item.
- 2.3.1 Three Flashes — only if flashing content is actually present.

---

## 10. Web conventions (consistency checks, cite Nielsen #4)
- Links look like links; buttons look like buttons; browser Back works and doesn't lose form data unexpectedly; URLs reflect meaningful state (filters, tabs) where users would share or bookmark; Enter submits forms; hover states exist for pointer users.
- Responsive: check the target device widths — desktop (default 1440 CSS px) and mobile (default 390 CSS px) unless the product is clearly desktop-only; add tablet only when the product targets it. Mobile nav reachable; no fixed widths causing horizontal scroll.

## 11. Desktop apps: `platform-desktop.md` (§11, load only for desktop apps).

## 12. Apple HIG references for web pages: `web-apple-hig.md` (§12, load only when needed).

## Common defects in AI-generated web UIs
- Low-contrast grey text; text on gradients/hero images (WA1 — merge by root cause).
- Input purpose cues disappear after typing with no sufficient alternative (check C5-2 first); errors shown only by red borders (WA2, WA4).
- Layout breaks or horizontal scroll at the target mobile width (WA5).
- Hover-only menus/tooltips with no touch alternative (WC3).
- Missing loading/empty/error states (C10, P10).
- Code-level: `outline: none` without replacement, clickable divs, icon buttons without names (Group B → Accessibility details).
- On iPhone: fixed bottom bars under the home indicator, inputs below 16 px that make Safari zoom, hover-only actions (`web-apple-hig.md` §12.3).
- Hand-drawn imitations of Apple Pay or Sign in with Apple buttons, or a smaller Apple Pay button than the other options (`web-apple-hig.md` §12.4).
