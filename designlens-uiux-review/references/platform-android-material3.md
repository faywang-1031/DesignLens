# Android — Material Design 3

**Use limits:** recommended patterns/defaults are comparisons, not automatic failures. Apply `evidence-and-severity.md` to applicability and actual impact; only verified applicable minima act as thresholds. Use F2/F6/C1 for hierarchy/variants, C2/C4 for feedback and C10 for empty states, reusing evidence. Pure aesthetics goes to 7.2, template decoration to 7.1.

UI standard when the interface ships as an Android app — Material Design 3 provides both the design baseline and the accessibility floor (see `platform-routing.md`). Apply together with the foundation, component, and page rules (`ui-foundation-rules.md`, `ui-component-rules.md`, `ui-page-rules.md`). Values are from Material Design 3 (m3.material.io) and Android accessibility guidance; when a finding hinges on an exact value, recommend checking the current M3 page named in the item.

## Units and measurement
- Layout sizes are in **dp**; text sizes in **sp** (scales with the user's font-size setting). Screenshots are device pixels: dp = px ÷ density (e.g. 2.625 on many phones). Convert only when the density is known; label "estimated". Otherwise give no dp values.
- Compose .dp/.sp and XML dp/sp are code declarations; verify actual dimensions and font scaling at runtime rather than labelling declarations Measured.

## 1. Touch targets
- **Target:** at least **48×48 dp** touch target for interactive elements (M3 Accessibility; Android accessibility guidelines). Icons may be 24 dp visually, with padding bringing the touch area to 48 dp.
- Check: icon buttons, chips, checkboxes/radios with tiny hit areas, close buttons, list item trailing actions, adjacent targets with no gap.
- **Fix:** `Modifier.minimumInteractiveComponentSize()` / `minimumTouchTargetSize`, `IconButton` instead of bare `Icon` with `clickable`, padding.

## 2. Layout & spacing
- **4 dp baseline grid**; spacing and component sizes in 4/8 dp increments.
- **Window size classes** (width): Compact < 600 dp, Medium 600–839 dp, Expanded ≥ 840 dp (M3 adds Large/Extra-large at larger widths). Layout and navigation should adapt by class.
- Margins on compact windows are typically 16 dp.
- **Edge-to-edge**: content draws behind system bars but interactive content respects **window insets** (status bar, navigation bar, display cutout, IME/keyboard).
- Check: content under the gesture bar, keyboard covering the focused field, phone layout stretched on tablets/foldables.

## 3. Navigation
- **Navigation bar** (bottom) for 3–5 top-level destinations on compact windows; **navigation rail** on medium/expanded; **navigation drawer** for many destinations or expanded layouts.
- **Top app bar** with title and actions; up/back arrow (←) on lower-level screens.
- **System Back** (gesture or button) must work predictably and support predictive back; no in-app dead ends that only an iOS-style "‹ Back" text link can escape.
- Avoid iOS patterns as primary navigation: iOS-style segmented tab bars, "‹ Back" text buttons, iOS switches and action sheets.

## 4. Typography
- M3 type scale roles: Display, Headline, Title, Body, Label — each Large/Medium/Small. **Body Large 16 sp**, **Body Medium 14 sp** (defaults; verify against the current M3 type scale page if exact values matter).
- Text sizes must be in **sp**, not dp, so they scale with user font settings (Android supports large font scaling, up to 200% on recent versions); layouts must not clip at large scales.
- Check (code): `dp` used for text, fixed heights on text containers, `maxLines = 1` on important text.
- **Fix:** use `MaterialTheme.typography` roles; `sp` for text; let containers wrap.

## 5. Colour & contrast
- Use M3 **colour roles** (primary/onPrimary, secondary, tertiary, surface/onSurface, surfaceVariant/onSurfaceVariant, error/onError, outline) so pairs keep contrast and support **dark theme** and **dynamic colour**.
- Contrast: M3 accessibility guidance follows WCAG — at least **4.5:1** for body text, **3:1** for large text and for essential UI component boundaries/icons.
- Don't rely on colour alone for state or meaning.
- Check: custom colours bypassing roles, low-contrast `onSurfaceVariant` text on tinted surfaces, text over images, missing dark theme.

## 6. Components & states
- **FAB**: for the single most important action on a screen; usually at most one; not for destructive or minor actions.
- **Buttons**: filled (highest emphasis) → tonal → elevated → outlined → text; one high-emphasis action per area.
- **Snackbar**: brief feedback, optionally with one action (e.g. Undo); not for critical errors that need a decision → use a **dialog**.
- **Dialogs**: for decisions that block progress; clear confirm/dismiss labels (verbs, not "OK/Cancel" when ambiguous).
- **Text fields**: filled or outlined, with persistent label, supporting text, error state with message.
- **State layers**: hover, focus, pressed, dragged shown as overlay opacity on the component; **ripple** on press. Disabled state visibly distinct.
- **Progress indicators** (linear/circular) for loading; empty states with explanation and action.

## 7. Accessibility (Android-specific)
- **TalkBack**: `contentDescription` (XML) / `contentDescription` semantics (Compose) on icon-only controls and meaningful images; decorative images set to null/cleared semantics; logical traversal order; merged semantics for list items.
- Font scaling and display size changes don't break layouts.
- Focus visible for keyboard/D-pad navigation (tablets, ChromeOS).
- Evidence: code can establish declared names, roles, states and other semantics. Actual screen-reader/focus behaviour needs runtime or interaction records. With screenshots only, mark Not checked; use To verify for specific suspicious clues. Group under Accessibility details, retaining each independent finding's evidence and fix. In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings.

## 8. Large screens & foldables
- Use adaptive layouts (list-detail, supporting pane) on medium/expanded widths; don't stretch a phone column across a tablet.
- Handle fold postures and configuration changes without losing state.

## Common defects in AI-generated Android UIs
- iOS patterns: "‹ Back" text links, iOS switches, bottom action sheets styled like iOS, SF-style large titles.
- Touch targets below 48 dp (bare clickable icons).
- Text sized in dp; fixed-height cards that clip at larger font scales.
- Multiple FABs or FAB used for a minor action.
- No ripple/state layers, so taps give no feedback.
- Hard-coded colours ignoring colour roles; no dark theme.
- Content hidden behind the navigation bar or keyboard (insets not handled).
