# Desktop apps (web technology and native Mac)

**Use limits:** recommended patterns/defaults are comparisons, not automatic failures. Apply `evidence-and-severity.md` to applicability and actual impact; only verified applicable minima act as thresholds. Use F2/F6/C1 for hierarchy/variants, C2/C4 for feedback and C10 for empty states, reusing evidence. Pure aesthetics goes to 7.2, template decoration to 7.1.

Load only when the product is a desktop app (Electron, Tauri, other web-view shells, or a native Mac app). Used together with `platform-web-wcag.md`; section numbers continue from it.

## 11. Desktop apps (web technology and native Mac)
Review desktop apps at the app's default window size and its minimum window size, with the same WCAG groups as the floor. The W3C **WCAG2ICT** guidance on applying WCAG to non-web software supports this. The design baseline depends on how the app is built: web technology (Electron, Tauri, web-view shells) → Ant Design / IBM Carbon by UI language; native Mac app → Apple HIG (§11.3).

### 11.1 Adjustments to the WCAG groups
- **Window size:** the 320 CSS px reflow figure is not used.
- **Target size (2.5.8):** judge pointer use and applicable requirements; evidenced defects are Issues.
- **Keyboard (2.1.1, 2.4.7):** check access and focus, retain actual effects and evidence, and group for display under Accessibility details, routing by audit mode. In standard reviews, code-only accessibility findings stay in folded details. Visible or demonstrated barriers enter the main list. Full audits count independent findings.
- **Light and dark appearance:** if the app follows the OS theme, check contrast in both.

### 11.2 Desktop conventions (Nielsen #4; HIG Keyboards, Pointing devices, The menu bar, Windows as tier ③ references)
- **Standard shortcuts work and aren't repurposed:** copy, paste, undo/redo, select all, find, save, close window, settings, Esc to cancel. Use ⌘ on macOS, Ctrl on Windows/Linux.
- **Menus:** on macOS, commands are available in the app menu bar.
- **Pointer:**
  - right-click context menus where people expect them;
  - hover states;
  - tooltips for icon-only buttons.
- **Windows:** resizable; no mobile-only patterns on desktop (bottom tab bars, oversized touch layouts).
- **Custom title bars:** window controls stay visible and operable; drag regions don't swallow clicks on buttons.
- **Decision:** evidenced operation barriers are Issues; convention preferences alone are Suggestions.

### 11.3 Native Mac apps (AppKit, SwiftUI macOS target, Mac Catalyst)
Design baseline: Apple HIG. Values below are from the Apple HIG pages named (snapshot 2026-09-12); cite the page and suggest checking the live version when a finding hinges on a value. Sizes are **points (pt)**. Retina screenshots are usually @2x (pt = px ÷ 2); convert only when the scale is known, and write "about".
- **Text (HIG Typography):**
  - Body 13 pt, minimum 10 pt; macOS has no Dynamic Type.
  - Text styles: Large Title 26 · Title 1 22 · Title 2 17 · Title 3 15 · Headline 13 bold · Body 13 · Callout 12 · Subheadline 11 · Footnote and Captions 10.
  - Don't judge Mac body text against iOS's 17 pt or the web's 16 px.
- **Controls (HIG Accessibility, Buttons):** default size 28×28 pt, minimum 20×20 pt.
- **Colour:**
  - Same contrast floor as WA1. Strive for 7:1 with custom colours.
  - Use semantic system colours and honour the user's accent colour.
  - Check in light, dark, and Increase Contrast.
- **Windows:**
  - Resizable, with sensible minimum sizes.
  - No custom frames imitating the system.
  - No critical information or actions in a bottom bar.
- **Menu bar (HIG The menu bar):**
  - Standard menus in order: *AppName*, File, Edit, Format, View, app menus, Window, Help.
  - Every command, including every toolbar item, is in a menu.
  - Unavailable items are disabled, not hidden.
  - An ellipsis (…) on items that need more input.
- **Toolbars and sidebars:**
  - Toolbar items without bezels, generally no more than three groups.
  - Sidebar on the leading side, generally no more than two levels.
- **Buttons:** one or two prominent buttons is a platform reference pattern; assess task priority within the same action group rather than count alone; destructive actions use system red and are never the default.
- **Sheets and alerts:** sheets are attached to the window; assess exit, commit and necessary-input protection by read-only, immediate-effect or explicit-submit semantics, without universally requiring Done plus Cancel. Use alerts sparingly.
- **Focus:** system focus rings and Full Keyboard Access are kept; VoiceOver labels on all controls.
- **Common defects in AI-generated Mac UIs:**
  - iOS or web layouts transplanted (bottom tab bar, touch-sized controls, hamburger menu);
  - missing menu-bar commands;
  - broken standard shortcuts;
  - fixed-size windows;
  - body text sized for iOS.
