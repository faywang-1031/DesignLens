# Apple HIG references for web pages

**Use limits:** recommended patterns/defaults are comparisons, not automatic failures. Apply `evidence-and-severity.md` to applicability and actual impact; only verified applicable minima act as thresholds. Use F2/F6/C1 for hierarchy/variants, C2/C4 for feedback and C10 for empty states, reusing evidence. Pure aesthetics goes to 7.2, template decoration to 7.1.

Supplementary tier ③ reference for web pages. Load only when the page shows Apple Pay or Sign in with Apple, when you review the mobile width for iPhone/iPad Safari behaviour, or when an HIG principle is needed to support a finding. Section numbers continue from `platform-web-wcag.md`.

## 12. Apple HIG references for web pages

Apple HIG is written for Apple platforms, but parts of it apply directly to web pages. Use them as **tier ③ references** alongside the selected design baseline:
- They never replace Ant Design, IBM Carbon, or the product's own design system. When they conflict on a component detail, the selected baseline wins.
- They never replace WCAG as the floor.
- Cite the HIG page by name ("HIG: Design principles").

### 12.1 Design principles (HIG: Design principles, June 2026)
Apple's eight principles give the direction for UX findings and fixes. They are not defect IDs: report under the F / C / P rule or the UX principle the problem breaks, and cite the HIG principle as support where it fits.

| HIG principle | What to check on a web page | Supports |
|---|---|---|
| **Purpose** — make something meaningful | the main task is readily identifiable and its combined visual weight matches its importance; area is only one possible means, and unrelated features do not compete for necessary attention | P1, P2 |
| **Agency** — let people do things their own way | People can skip or leave guided flows; every action can be undone or cancelled; the page says what is happening | C2-5, C10-5, UX error recovery |
| **Responsibility** — act in people's best interest | Permission prompts (location, notifications, camera) come with a reason, at the moment they're needed; forms ask only for what's needed | UX, F11 copy |
| **Familiarity** — build on what people know | Familiar web patterns (links look like links, standard form controls); one behaviour and look per element across the site; clear feedback after every action | F6, C1, C4 |
| **Flexibility** — adapt to diverse contexts | Works with touch, mouse, and keyboard; content and controls keep their positions across widths; transitions don't lose context | P8, WA5, WB4 |
| **Simplicity** — be clear and direct | Every element earns its place; concise wording; a clear hierarchy that shows where people are and what's next | P3, F2, F11 |
| **Craft** — care about every detail | Alignment, spacing, and wording are precise | geometry check, F4, F5 |
| **Delight** — make it human | Delight never gets in the way of the task; **don't mistake delight for decoration** | AI-taste rules |

### 12.2 Visual and content guidance that carries over to the web
- **Typography (HIG Typography):**
  - A few sizes and weights with clear steps.
  - Avoid thin and light weights at small sizes.
  - Text can be resized: rem or em units, so browser zoom and text-size settings work.
- **Colour and Dark Mode (HIG Color, Dark Mode):**
  - One colour keeps one meaning across the site.
  - Colour is never the only signal.
  - When the site follows the system appearance (`prefers-color-scheme`), the dark theme is designed, not inverted, and contrast passes in both themes.
- **Layout (HIG Layout):**
  - Group related items.
  - Keep essential content and actions where people look first.
  - Keep recurring controls in the same position on every page.
- **Motion (HIG Motion):**
  - Motion is brief and purposeful.
- **Writing (HIG Writing):**
  - Concise, consistent terms for the same thing.
  - Buttons say what they do.
  - Error messages name the field and what's expected.

### 12.3 Apple devices in the browser (iPhone, iPad, Mac)
Check these when the page targets mobile or Apple users, or the screenshots come from Safari on iPhone or iPad.
- **Touch targets on iPhone and iPad (HIG Accessibility):**
  - Apple recommends 44×44 pt for touch controls. On mobile web this is a tier ③ reference.
  - WCAG 2.5.8 (24×24 CSS px) stays the floor.
  - Targets between 24 and 44 CSS px are reported only when they are crowded or core actions (Issue), otherwise as Suggestions.
- **Safe areas (HIG Layout):**
  - Fixed headers, bottom bars, and floating buttons must not sit under the notch, Dynamic Island, or home indicator.
  - With `viewport-fit=cover`, the page needs `env(safe-area-inset-*)` padding on those elements.
  - Report clipped or covered controls under F12 / P8.
- **Hover:** there is no hover on touch. Anything reachable only by hover needs a tap path (also WC3).
- **Form fields on iPhone (Safari behaviour):** iOS Safari zooms the page when a focused input's font is smaller than 16 CSS px. On mobile web, report inputs below 16 px as an Issue (unexpected zoom and layout jump).
- **Mac browsers (HIG Keyboards, Pointing devices):**
  - Don't override standard ⌘ shortcuts (⌘F, ⌘S, ⌘W, ⌘R, ⌘C/⌘V).
  - Esc closes overlays.
  - Return triggers the default button; a destructive button is never the default.
  - Icon-only buttons show a tooltip on hover.

### 12.4 Apple Pay and Sign in with Apple on websites
HIG gives web-specific rules for these two buttons. When a page shows either one, these are **tier ① requirements of Apple's usage guidelines**: they are a condition of offering the service, not a style preference.

**Apple Pay (HIG: Apple Pay):**
- **The button:**
  - Use Apple's web API (Apple Pay on the Web); no custom-drawn or imitated Apple Pay buttons.
  - A custom button that starts payment must not show "Apple Pay" or the Apple Pay logo; show the Apple Pay mark or text elsewhere on the page.
  - The Apple Pay mark is not a button.
- **Size and position:**
  - The button is no smaller than other payment buttons and visible without scrolling.
  - Side by side, it goes to the right of Add to Cart; stacked, above it.
  - Minimum 100 pt wide (140 pt for "Buy / Check Out / Book / Donate / Subscribe with Apple Pay"), 30 pt tall.
  - Margin of at least 1/10 of the button height.
  - Corner radius may match other buttons.
- **Style:** black on light backgrounds, white on dark, white with outline on light backgrounds with low contrast.
- **Availability:**
  - Show Apple Pay only where it's supported.
  - Don't hide or grey out the button when an option is missing; point out the missing size or colour after the click.
- **Checkout:**
  - Don't require account creation before purchase; offer it on the confirmation page.
  - Avoid opening new windows during checkout.
  - Show a confirmation page afterwards.

**Sign in with Apple (HIG: Sign in with Apple):**
- **Size:** the button is no smaller than other sign-in buttons and visible without scrolling. Minimum 140 pt wide, 30 pt tall, margin of at least 1/10 of its height.
- **Wording:** "Sign in with Apple", "Sign up with Apple", or "Continue with Apple" only.
- **Colour:** logo and title in black or white only; black on light backgrounds, white on dark, outline on light backgrounds with low contrast.
- **Custom buttons:**
  - Instantly recognisable.
  - Rectangular with text, or square or circular logo-only.
  - Logo artwork from Apple only, never cropped.
  - At least 8% of the width between the title and the right edge.
- **Timing:** ask people to sign in only in exchange for value, as late as possible. Don't ask for a password afterwards.

Do not mix units: CSS 1pt = 4/3 CSS px; Apple native layout points are not CSS pt. For web service buttons use units in their Web API/official web usage guidance rather than unconditionally treating native pt as CSS px.
