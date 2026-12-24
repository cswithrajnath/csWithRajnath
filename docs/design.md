# CSwithRajnath design system

**Saffron & Ink · Logo 106**

The sticky navbar always shows the dot and double chevron symbol on the left and **CSwithRajnath** immediately to its right, paired with the theme toggle and account entry on the right. Use the full horizontal SVG as a single home link on every screen, including phones. Keep the name on one line and keep the header free of standalone navigation links, search bars, notification bells or hamburger menus.

## Design personality and writing rules

CSwithRajnath should feel like a friendly, personal and thoughtfully designed Computer Science classroom, combining a clean editorial layout with an interactive educator’s notebook. Use the illustrated hero composition as the visual anchor for the entire website.

The visual identity should feel:
- Playful yet professional
- Friendly, personal and approachable
- Thoughtfully designed for curious Computer Science learners
- Modern with hand-drawn illustrations, subtle imperfections and educational doodles
- Restrained, readable and meaningful rather than over-engineered

### Rules for every page

- **Buttons and labels.** Use 8px corners (`rounded-sm`) on buttons, inputs and filters. Keep topic tags as plain text or small rectangles. Never use pill-shaped buttons, `rounded-full` or a 9999px radius.
- **Writing and copy.** Never use em dashes in website copy or documentation. Avoid generic AI-generated marketing slogans; let headings name the topic clearly and keep action labels concrete (such as **Explore Classes** or **Continue lesson**).
- **Page structure.** Lead with the topic and a useful example. Avoid excessive hero whitespace, nested cards and repetitive multi-column feature grids. For lesson or directory lists, use linked titles, thin dividers and clear visual distinction between available and upcoming sections while keeping planned copy readable.
- **Visual details and anti-AI rules.** Use flat colours, crisp borders and generous breathing room. Avoid generic AI-generated aesthetics, gradient blobs, gradient typography, frosted glassmorphism, excessive shadows, glow effects, floating badges, random sparkle icons, unnecessary badges and over-engineered interactions. Hand-drawn illustrations, subtle imperfections and purposeful micro-interactions are encouraged when they support clarity and learning.
- **Writing.** Use sentence case and everyday language. Never use em dashes in website copy. Split the sentence or use a comma. Skip generic marketing slogans like “Unlock your potential” and “Level up your skills.”
- **Action labels.** Say what happens next. In a binary search lesson, use **Trace the algorithm** or **Run the code**. Pair either action with a specific heading like **Why does binary search need a sorted array?**
- **Scope across pages.** Apply these principles across all pages, including school, courses, chapters, notes, practice questions and interactive modules. Keep educational reading pages visually quieter than the homepage, using illustrations only where they support learning, navigation or brand personality.

## 1. Logo and navbar

Use the exact casing **CSwithRajnath** in titles, metadata and accessible labels. The supplied SVG contains the lettering as vector outlines. It needs no font download and keeps the same spacing as the page loads.

| Element | Light theme | Dark theme |
| --- | --- | --- |
| Navbar background | Cream `#FFFAEE` | Dark navy `#12151F` |
| Dot | Burnt orange `#AC3800` | Gold `#FFBE18` |
| First chevron and **CSwith** | Black `#000000` | White `#FFFFFF` |
| Second chevron | Saffron `#FFB400` | Orange `#FF772C` |
| **Rajnath** | Burnt orange `#AC3800` | Gold `#FFBE18` |
| Full logo asset | `/brand/CSwithRajnath-light.svg` | `/brand/CSwithRajnath-dark.svg` |

### Placement

- Keep the symbol, gap and name together. The full artwork has a fixed **97∶13** aspect ratio. Set the width and allow height to follow automatically.
- Leave at least one quarter of the artwork height clear around it. Keep the home link at least 44px tall inside a sticky (`position: sticky; top: 0; z-index: 30`) compact **72px** desktop navbar (`64px` on mobile).
- Use the matching colours or file for the immediate background. A navy footer uses the dark version in both site themes.
- Keep the artwork flat and transparent. Avoid shadows, filters, stretching, stacking and extra text next to the supplied name. When using the inline vector logo, the two chevrons may step forward sequentially on hover (`150–250ms`) while keeping the lettering static.
- Reserve `mark-light.svg` and `mark-dark.svg` for small square placements such as avatars. The navbar always keeps the full name.

### Brand Identity and Favicon

- **Official mark**: Always use the CSwithRajnath double-chevron and saffron dot emblem across browser icons, web manifest entries, social images and headers.
- **No legacy branding**: Keep every asset, `<head>` icon link, manifest icon and SEO metadata free of unrelated or legacy identifiers (`apti22` or leftover template assets).
- **Theme-compatible favicon**: Serve the navy-backed mark (`/favicon.svg?v=cwr106` with `#12151F` tile, `#FFBE18` dot, `#FFFFFF` chevron and `#FF772C` chevron) paired with a 6-frame fallback `/favicon.ico?v=cwr106` (`16–256px`), `/apple-touch-icon.png?v=cwr106`, `/icon-192.png?v=cwr106` and `/icon-512.png?v=cwr106` so tabs remain crisp in both light and dark OS themes without conditional `media` gaps.
- **Server-rendered & cache-safe**: Declare `<link rel="shortcut icon">`, `<link rel="icon">`, `<link rel="apple-touch-icon">` and `/manifest.webmanifest` statically in root `<head>` metadata (`layout.tsx` and `manifest.ts`). Never rely on client-side JavaScript, hydration or `useEffect` to update icons after load.
- **Revalidation & versioning**: Version icon asset URLs (`?v=cwr106`) and configure `Cache-Control: public, max-age=0, must-revalidate` on icon and manifest routes (`next.config.ts`) so fresh visits, incognito tabs, nested routes (`/school`) and refreshes never paint stale cached icons from prior apps.

| Viewport | Bar height before divider | Logo width | Side padding | Right controls |
| --- | ---: | --- | ---: | --- |
| 320–639px | 64px | `min(50vw, 194px)` | 16px | Theme toggle and Sign In button or compact Profile Bar (avatar + chevron) |
| 640px and wider | 72px | 232px | 24px | Theme toggle and Sign In button or Profile Bar (avatar + first name + chevron) |

At 320px the logo is about 160 × 21px. The theme toggle and Sign In button or compact Profile Bar fit beside it without wrapping or horizontal overflow. Keep the navbar in a centred 1152px container (`max-w-6xl`).

### Minimal navbar, Sign In and User Profile Menu

Copy the contents of `public/` from the kit to the site's public directory, keeping the `brand/` subdirectory. Import `brand.css` once in the root layout. `SiteHeader` renders `Navbar` with `<CSwithRajnathLogo href="/" />` on the left and `.cwr-actions` on the right (`44 × 44px` `.cwr-theme` toggle beside `UserProfileMenu`). Never add standalone links (`School`), hamburger drawers, search fields or notification icons to the navbar.

- **Unauthenticated state**: When `user` is `null` or signed out, render a compact **Sign In** button (`.cwr-primary.cwr-signin-btn`, `42px` height, `8px` radius `--radius-sm`) in place of the profile bar while preserving theme switching and public lesson access. Do not fabricate demo accounts or hardcoded learning history when an auth provider is unavailable.
- **Authenticated Profile Bar (`.cwr-profile-trigger`)**:
  - Compact `42px`-tall trigger with `10px` radius, `1px solid var(--border)` border and `--bg-surface` background, shifting to `--brand-saffron` (`#FFBB0B`) border and `--bg-surface-alt` on hover, focus or when expanded.
  - Displays horizontally: `28px` circular user picture (or initials on `--lesson-panel` saffron fill with `#1C1812` ink contrast when absent), user first name (`hidden sm:inline max-w-[104px] truncate` so phones show only avatar and chevron), and a `14px` downward chevron rotating `180deg` over `200ms`.
  - Never display class, CBSE labels, subscription status or badges inside the profile bar.
- **Profile Dropdown (`.cwr-profile-dropdown`)**:
  - Aligned beneath the right edge of the profile bar (`width: min(296px, calc(100vw - 32px))`), rendered with `--bg-surface`, `1px solid var(--border)`, `14px` radius (`--radius-md`), subtle `--dropdown-shadow` and `z-index: 35` above the announcement bar and hero.
  - Enters over `180ms cubic-bezier(0.22, 1, 0.36, 1)` via opacity fade and `-6px` slide, disabled under `prefers-reduced-motion`.
  - Exact item order:
    1. **Profile Header**: `40px` circular avatar/initials, full name, smaller secondary email (`text-secondary`) and right-side pencil icon button (`Edit profile`) opening an accessible modal (`20px` radius `--radius-lg`) to update supported profile details. Zero class or CBSE text.
    2. **Continue Learning**: Saffron-tinted surface (`--profile-continue-bg`, `--profile-continue-border`, `10px` radius), small saffron bookmark ribbon (`11 × 14px`), `"Continue learning"` label (`--link`), actual last-accessed lesson title + `→` (falling back to `"Start learning"` targeting `/#start-heading` when no history exists).
    3. **Menu Group 1** (consistent outline `16px` icons): `Saved Items` (bookmark icon) and `Subscription` (credit card icon, keeping pricing and payment UI excluded until configured).
    4. Thin horizontal divider (`1px solid var(--border)`).
    5. **Menu Group 2**: `School` (graduation cap icon -> `/school`) and `Beyond School` (monitor/code icon + inline muted plain `"Coming soon"` text, marked `aria-disabled="true"` with no pill badge or broken link).
    6. Thin horizontal divider.
    7. **Sign Out**: Log-out icon + `"Sign Out"`, always placed last, rendered in subtle error red (`--status-error`) with `--signout-hover-bg` hover highlight.
- **Exclusions & Interactions**: Exclude My Progress, Switch Class, Profile & Settings, class/CBSE tags, and status pills. Toggle on bar click, close on outside `pointerdown`, focus exit or `Escape` (restoring trigger focus), support `ArrowDown`/`ArrowUp`/`Home`/`End` and `Tab` focus movement, and keep actionable menu controls interactive under the Debug ladybug cursor.

### Plain HTML

Place this link first in the header and load `brand.css`. The link supplies one accessible name. The empty image alt attributes prevent duplicate announcements.

```html
<a class="cwr-home" href="/" aria-label="CSwithRajnath home">
  <img class="cwr-light" src="/brand/CSwithRajnath-light.svg" alt="" width="388" height="52">
  <img class="cwr-dark" src="/brand/CSwithRajnath-dark.svg" alt="" width="388" height="52">
</a>
```

The essential logo rules below are already included in `brand.css`. Theme selection happens on the page, so it works when the visitor chooses a theme that differs from their device setting.

```css
.cwr-home {
  display: inline-flex;
  align-items: center;
  width: min(56vw, 194px);
  min-height: 44px;
  min-width: 0;
}
.cwr-home img,
.cwr-home svg { display: block; width: 100%; height: auto; }
.cwr-home .cwr-dark { display: none; }
:root[data-theme="dark"] .cwr-home .cwr-light { display: none; }
:root[data-theme="dark"] .cwr-home .cwr-dark { display: block; }
@media (min-width: 640px) {
  .cwr-home { width: 232px; }
}
```

## 2. Colour tokens and themes

Use the cream or navy page as a quiet reading surface. Give saffron a specific job in a lesson. It frames the example that changes as the student works. On reading and directory pages, selective hand-drawn saffron underlines, highlight tints and subtle hover surfaces provide warmth without overwhelming content.

| Role | Light theme | Dark theme |
| --- | --- | --- |
| Page and navbar | Cream `#FFFAEE` | Dark navy `#12151F` |
| Headings and body | Ink `#1C1812` | Cream `#FFFAEE` |
| Primary button | Ink background, cream text | Saffron `#FFBB0B` background, ink text |
| Worked example | Saffron `#FFBB0B` | Deep saffron `#F4AB08` |
| Text on either saffron panel | Ink `#1C1812` | Ink `#1C1812` |
| Current step | Ink bar, yellow `#FFDF71` value | Ink bar, yellow `#FFDF71` value |
| Other values | Pale gold `#FFEFBE` bars, ink text | Pale gold `#FFEFBE` bars, ink text |
| Links and subject labels | Burnt orange `#AC3800` | Gold `#FFBE18` |

The primary action and the example panel have separate tokens. Use `--accent` for primary buttons and `--lesson-panel` for the large saffron area. The logo has its own exact shades. Keep them in the supplied SVGs or matching CSS token variables.

### Theme initialization

Start with `<html lang="en" data-theme="light">`. Run the kit's `init-theme.js` in the document head before the first paint. If storage is blocked or the saved setting is invalid, the page starts in light mode. A provider should read `document.documentElement.dataset.theme` when it starts and update both the attribute and `cswithrajnath_theme` on a user choice.

```js
/* Run before the first paint. */
(function () {
  let theme = "light";
  try {
    if (localStorage.getItem("cswithrajnath_theme") === "dark") theme = "dark";
  } catch {}
  document.documentElement.dataset.theme = theme;
})();
```

### Global CSS

The kit's `brand.css` defines the following tokens, numeric utility and component rules. Keep the same semantic variable names across both themes.

```css
/* CSwithRajnath · Saffron & Ink · Logo 106 */
:root {
  --brand-cream: #FFFAEE;
  --brand-ink: #1C1812;
  --brand-saffron: #FFBB0B;
  --brand-navy: #12151F;
  --brand-black: #000000;
  --brand-white: #FFFFFF;
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --font-ui: "Poppins", "Inter", system-ui, sans-serif;
  --font-code: "JetBrains Mono", ui-monospace, monospace;
  --highlight: #FFDF71;
  --highlight-contrast-text: var(--brand-ink);
  --lesson-ink: var(--brand-ink);
  --lesson-bar: #FFEFBE;
  --lesson-active: var(--brand-ink);
  --lesson-active-text: var(--highlight);
}

:root, :root[data-theme="light"] {
  color-scheme: light;
  --bg-page: var(--brand-cream);
  --bg-surface: var(--brand-white);
  --bg-surface-alt: #FFF2D5;
  --bg-header: var(--bg-page);
  --text-primary: var(--brand-ink);
  --text-secondary: #625B51;
  --border: #E4DAC6;
  --border-control: #806F56;
  --brand-mark: var(--brand-black);
  --brand-name: #AC3800;
  --brand-chevron: #FFB400;
  --lesson-panel: var(--brand-saffron);
  --accent: var(--brand-ink);
  --accent-hover: #352C20;
  --accent-contrast-text: var(--brand-cream);
  --link: var(--brand-name);
  --focus: var(--brand-ink);
  --status-success: #146443;
  --status-warning: #88510D;
  --status-error: #AF293F;
  --notebook-dot: rgba(128, 111, 86, 0.14);
  --scrollbar-track: #E0D7C3;
  --scrollbar-thumb: var(--brand-saffron);
  --scrollbar-thumb-hover: #FF9927;
  --scrollbar-ink: var(--brand-ink);
  --scrollbar-internal-thumb: rgba(128, 111, 86, 0.38);
  --button-primary-shadow: var(--brand-saffron);
  --button-secondary-shadow: var(--brand-ink);
  --illustration-accent: #D97706;
  --card-border-hover: #B5A07D;
  --announcement-bg: #FFF0C4;
  --announcement-text: #1C1812;
  --announcement-link: #AC3800;
  --announcement-border: #EDD076;
  --announcement-close-hover: rgba(28, 24, 18, 0.08);
  --dropdown-shadow: 0 12px 28px -8px rgba(28, 24, 18, 0.14), 0 4px 10px -4px rgba(28, 24, 18, 0.06);
  --profile-continue-bg: rgba(255, 187, 11, 0.16);
  --profile-continue-bg-hover: rgba(255, 187, 11, 0.24);
  --profile-continue-border: rgba(217, 119, 6, 0.34);
  --signout-hover-bg: rgba(175, 41, 63, 0.08);
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --bg-page: var(--brand-navy);
  --bg-surface: #1C2130;
  --bg-surface-alt: #2A3040;
  --bg-header: var(--bg-page);
  --text-primary: var(--brand-cream);
  --text-secondary: #C2C5D1;
  --border: #3A4153;
  --border-control: #96A1BB;
  --brand-mark: var(--brand-white);
  --brand-name: #FFBE18;
  --brand-chevron: #FF772C;
  --lesson-panel: #F4AB08;
  --accent: var(--brand-saffron);
  --accent-hover: #FFCE49;
  --accent-contrast-text: var(--brand-ink);
  --link: var(--brand-name);
  --focus: var(--brand-saffron);
  --status-success: #82DEB8;
  --status-warning: #FFCC7A;
  --status-error: #FF99A1;
  --notebook-dot: rgba(194, 197, 209, 0.09);
  --scrollbar-track: #42485C;
  --scrollbar-thumb: var(--brand-saffron);
  --scrollbar-thumb-hover: #FF9927;
  --scrollbar-ink: var(--brand-ink);
  --scrollbar-internal-thumb: rgba(194, 197, 209, 0.34);
  --button-primary-shadow: #D97706;
  --button-secondary-shadow: var(--brand-saffron);
  --illustration-accent: var(--brand-saffron);
  --card-border-hover: #5A6582;
  --announcement-bg: #26231C;
  --announcement-text: #FFFAEE;
  --announcement-link: #FFBB0B;
  --announcement-border: #4A3E1D;
}

.font-mono-nums {
  font-family: var(--font-code);
  font-variant-numeric: tabular-nums;
}
```

### Tailwind mapping

Map these keys in `theme.extend` when using a Tailwind configuration file. The CSS variables remain the source of truth for both themes.

```js
// tailwind.config.js · theme.extend
const extend = {
  colors: {
    page: "var(--bg-page)",
    surface: "var(--bg-surface)",
    "surface-alt": "var(--bg-surface-alt)",
    header: "var(--bg-header)",
    primary: "var(--text-primary)",
    secondary: "var(--text-secondary)",
    border: "var(--border)",
    control: "var(--border-control)",
    accent: "var(--accent)",
    "accent-hover": "var(--accent-hover)",
    "accent-contrast": "var(--accent-contrast-text)",
    highlight: "var(--highlight)",
    "highlight-contrast": "var(--highlight-contrast-text)",
    lesson: "var(--lesson-panel)",
    "lesson-ink": "var(--lesson-ink)",
    "lesson-bar": "var(--lesson-bar)",
    "lesson-active": "var(--lesson-active)",
    "lesson-active-text": "var(--lesson-active-text)",
    link: "var(--link)",
    focus: "var(--focus)",
    "status-success": "var(--status-success)",
    "status-warning": "var(--status-warning)",
    "status-error": "var(--status-error)",
  },
  fontFamily: { sans: ["var(--font-ui)"], mono: ["var(--font-code)"] },
  borderRadius: { sm: "var(--radius-sm)", md: "var(--radius-md)", lg: "var(--radius-lg)" },
}
```

| Role | Utility classes |
| --- | --- |
| Page and header | `bg-page text-primary`, `bg-header border-b border-border` |
| Cards | `bg-surface rounded-md border border-border` |
| Input | `bg-surface-alt text-primary border border-control rounded-sm` |
| Primary action | `bg-accent text-accent-contrast rounded-sm hover:bg-accent-hover` |
| Worked example | `bg-lesson text-lesson-ink` or the kit's `cwr-lesson` class |
| Active value | `bg-lesson-active text-lesson-active-text` with an arrow and step label |
| Selected topic | `bg-highlight text-highlight-contrast rounded-sm` plus a check or selected label |
| Text link | `text-link underline underline-offset-4` |
| Status message | `text-status-success`, `text-status-warning` or `text-status-error` with an icon and text |

## 3. Contrast and accessibility

Pair every saffron or yellow fill with ink text. On cream, use burnt orange for links and subject labels. Underline links in body copy. On dark navy, use gold for links. If a button is inside a saffron panel, always use ink with a cream label. The kit applies this override within `.cwr-lesson`.

| Foreground | Background | Contrast | Use |
| --- | --- | ---: | --- |
| Ink | Cream | 16.96∶1 | Light theme text |
| Cream | Dark navy | 17.49∶1 | Dark theme text |
| Cream | Ink | 16.96∶1 | Light theme primary button |
| Ink | Saffron | 10.40∶1 | Dark theme primary button and light theme example |
| Ink | Deep saffron | 8.98∶1 | Dark theme example |
| Yellow `#FFDF71` | Ink | 13.50∶1 | Current value |
| Burnt orange | Cream | 6.07∶1 | Light theme links |
| Gold `#FFBE18` | Dark navy | 10.96∶1 | Dark theme links |
| White | Saffron | 1.70∶1 | Avoid for text |
| Saffron | Cream | 1.63∶1 | Decorative highlights only |

- Aim for at least 4.5∶1 for ordinary text and 3∶1 for essential control outlines and focus indicators. Reserve `--border` for decorative dividers. Use `--border-control` when the boundary identifies an input.
- Use a 3px `--focus` outline with a 3px offset for keyboard focus. Retain a visible focus state on the home link, interactive doodles and menu.
- Keep interactive touch targets proportional (`42–44px` minimum), name icon buttons with clear `aria-label` values and maintain visible `:focus-visible` outlines across the home link, theme toggle, Sign In/Profile trigger, dropdown actions, announcement dismiss button and modal dialogs.
- Pair status colours with a message. Keep planned or upcoming section copy at full contrast so labels remain readable even when marked inactive.
- Preserve link underlines in body copy. Respect `prefers-reduced-motion` across all animations, transforms, parallax, underlines and logo chevron transitions.

## 4. Typography

Use **Poppins** at weights 400, 500, 600, 700 and 800 for navigation, prose, headings and controls. Use **JetBrains Mono** at 400, 500 and 700 for code and numeric displays. Use **Caveat** at weight 700 (`font-hand` via `--font-caveat`) for the handwritten `"Break That Loop."` signature tagline. Load the fonts through the site's font pipeline. The SVG wordmark has its own custom lettering.

| Role | Tailwind classes | Example |
| --- | --- | --- |
| Page H1 | `text-2xl sm:text-3xl font-extrabold tracking-tight text-primary` | Computer Networks |
| Hero | `text-2xl sm:text-3xl font-bold leading-tight tracking-tight` | Computer Science / with Rajnath Prasad |
| Signature tagline | `font-hand text-[17px] sm:text-[25px] min-[900px]:text-[24px] lg:text-[27px]` | Break That Loop. |
| Section H2 and card H3 | `text-base sm:text-lg font-bold tracking-tight` | Binary search |
| Article body | `text-base leading-7 text-primary` | Explanations and examples |
| Intro or summary | `text-xs sm:text-sm leading-relaxed text-secondary` | A two-line introduction |
| Micro label | `text-[11px] font-semibold uppercase tracking-wider text-secondary` | Fundamentals |
| Topic tag | `text-[11px] font-medium` | Data structures |
| Button | `text-sm font-semibold` | Explore Classes |
| Code | `font-mono text-sm leading-6` | A complete function |
| Timer or counter | `font-mono-nums text-base sm:text-lg font-bold` | 03 / 12 |

Use one H1 per page. Keep long explanations near 70 characters per line. Apply `font-mono-nums` to changing numbers so digits stay aligned while a timer runs.

## 5. Illustrations, background, motion and cursors

### Illustration system

Use a consistent hand-drawn inline SVG style across content components, inspired by the illustrated hero artwork. Strokes should feel slightly imperfect with rounded endings (`stroke-linecap="round"`, `stroke-linejoin="round"`) and use existing Saffron & Ink semantic colour tokens.

Approved elements:
- Hand-drawn saffron underlines and selective heading emphasis strokes
- Class notebook, textbook, pencil, terminal, clock and retro computer illustrations
- Terminal prompts, code brackets, database cylinders and connected network nodes tied directly to subject cards
- The signature Debug ladybug cursor motif, Bookmark scrollbar ribbon and Telegram paper-plane icon

Distinguish clearly between three illustration categories:

| Category | Size | Opacity and colour | Placement and rules |
| --- | --- | --- | --- |
| Heading accents & UI icons | `16–22px` | `var(--illustration-accent)`, `var(--brand-saffron)` or `currentColor` | Paired tightly with an associated heading, announcement bar or status row (such as `"start"` emphasis strokes, Telegram paper-plane mark and `"Beyond school"` terminal and clock icons). |
| Content illustrations | `48–162px` | Full opacity using `--text-primary` / `--brand-ink` outlines with `--brand-saffron`, `--brand-white` and `--illustration-accent` details | Strictly placed inside relevant feature or lesson containers (Class 11 notebook, Class 12 computer/SQL/network art, School textbook). |
| Hero composition | Unified `1536 × 1024` composite artwork (`/images/rajnath-hero-illustrated.webp`), displayed up to `560px` wide on desktop (`484px` stacked) | Full colour on transparent background | Contains portrait, saffron circle, halftone dot texture, code window, hand-drawn loop and illustrations in a single composite asset. Do not separate or independently animate embedded elements. Keep complete shoulders and artwork visible and seat flush with the hero bottom edge (`object-contain object-bottom`). |

### Illustration Placement

- Place educational illustrations exclusively inside meaningful content blocks (hero artwork, Learning Path Cards, `"Beyond school"` row and worked examples).
- Avoid scattering stray doodles or decorative shapes inside empty page gutters or layout gaps.
- Keep handwritten accents tightly aligned with the exact words they emphasise (`"Rajnath Prasad"` underline in the hero, `"start"` underline plus top-right three-stroke emphasis in `"Where to start"`, and `"Break That Loop."` above the hero loop).

### Signature tagline

**"Break That Loop."** is the official brand tagline of CSwithRajnath.

- **Typography and placement**: Render as independent HTML text using **Caveat** Bold (`font-hand`), positioned alongside the hero portrait (top-right above the embedded loop on desktop, and scaled cleanly without overlapping the face on mobile).
- **Hand-drawn accents**: Include a subtle diagonal tilt (`-6deg`), a hand-drawn saffron highlight stroke beneath **"Loop."**, and a curved SVG arrow (`28 × 26` viewBox) pointing toward the loop inside the hero artwork.
- **Restrained motion**: Reveal quickly on load (`360ms`), draw the saffron highlight (`420ms`) and curved arrow (`300ms` + `200ms`), drift gently (`-3.5px` vertically and `-6deg` to `-3deg` rotation over a `4s` ease-in-out idle cycle) with a subtle `5.2s` arrow nudge (`(-3px, 3px)`), and respond to hover on **"Loop."** with a light `380ms` spring wobble and expanded highlight (`scaleX(1.1) scaleY(1.22)`). Under `prefers-reduced-motion`, hold static at `-6deg` with no idle float or draw animation.

### Background Design Guidelines

- **Halftone texture scope**: Halftone textures are reserved strictly for the composite hero artwork (`/images/rajnath-hero-illustrated.webp`) and must not be applied to individual learning cards or card illustrations.
- **Notebook dot background**: Use only the quiet dotted notebook grid (`24px` spacing via `.cwr-notebook-dots`) at restrained low opacity (`--notebook-dot`: `rgba(128, 111, 86, 0.14)` in light mode, `rgba(194, 197, 209, 0.09)` in dark mode, `opacity: 0.5` mobile / `0.72` desktop). Keep background layers visually quiet without floating margin doodles so content blocks and foreground illustrations carry the classroom personality.

### Motion Design Philosophy

Keep interactions playful, intentional and restrained, prioritising readability and learning above visual spectacle. Preserve generous breathing space and clear visual hierarchy.

- **Avoid**: Excessive multi-layer parallax, magnetic dot repulsion, unnecessary particle effects or cursor trails, continuous bouncing across UI blocks, floating margin animations and independently animating every illustration inside the hero artwork.
- **Prefer**: Interaction-triggered feedback that feels crisp, tactile and purposeful.
- **Stationary textures rule**: Decorative background textures, including the dotted page grid, must remain stationary during hover interactions. Only foreground illustrations and intentional emphasis strokes should animate.

Approved interactions:
- Learning Path Card hover border brightening (`200ms`) with subtle foreground illustration lift (`-4px`, `-2.5deg` via `.cwr-path-foreground`) and one-shot emphasis stroke pulse (`280ms`), keeping the cards themselves stationary
- Announcement bar link hover diagonal arrow shift (`2px` up-right in `150ms ease-out`)
- Tactile button lift (`translateY(-3px)` with crisp `0 5px 0 0` solid bottom shadow over `150ms ease-out`) and press collapse (`translateY(1px)` with `0 1px 0 0` shadow over `80ms ease-out`)
- Bookmark scrollbar hover (`14px` to `16px` width, `#FFBB0B` to `#FF9927` over `150ms`) and immediate 1:1 scroll dragging
- Subtle illustration rotations on hover (`3–4deg` tilt and spring back on standalone content icons such as the School textbook)
- Animated hand-drawn saffron underlines drawn via stroke-dashoffset when entering view (`"Rajnath Prasad"` in the hero draws immediately on load)
- Directional arrow movement (`3px` along pointing direction over `150ms ease-out`)
- Sequential forward nudge of the navbar logo chevrons on hover
- Smooth theme toggle rotation when switching themes
- Gentle section entrance reveals (`8–12px` upward fade) when scrolling into the viewport
- Subtle horizontal mouse-follow movement of the complete composite hero artwork (`max 5px`, `0px` vertical lift, `180ms cubic-bezier(0.22, 1, 0.36, 1)`) so the portrait remains flush with the hero baseline

| Interaction type | Duration | Displacement / scale |
| --- | --- | --- |
| Tactile CTA buttons and directional arrows | `150ms` hover/focus, `80ms` press | `-3px` lift (`0 5px 0 0` shadow), `+1px` press (`0 1px 0 0` shadow), `3px` button arrow shift (`2px` diagonal on announcement link) |
| Card artwork hover | `200ms` (`280ms` sparks) | `-4px` / `-2.5deg` card art hover |
| Bookmark scrollbar hover, standard controls, logo chevrons | `150–250ms` | `+2px` bookmark widen (`14px` to `16px`), `2–4px` chevron nudge |
| Hero mouse follow | `180ms` | `max ±5px` horizontal displacement, `0px` vertical |
| Textbook hover tilt, underlines, section reveals, click ripple | `250–400ms` | `3–4deg` hover rotation, `8–12px` reveal, `24px` ring (`340ms`) |

Always disable animations, hover translations, click ripples, tagline motion, underline drawing and parallax under `@media (prefers-reduced-motion: reduce)`.

### Signature Debug cursor system

The saffron ladybug (`DebugCursor` / `DebugLadybug`) is the signature mouse cursor of CSwithRajnath.

- **Design (`30px` footprint in `40 × 40` viewBox)**: Saffron `#FFBB0B` wings, four black (`#1C1812`) wing spots, black head (`#1C1812`), tiny white (`#FFFFFF`) eyes, antennae and six ink legs, framed by a cream `#FFFAEE` outline halo so the cursor stays crisp across both cream light surfaces and dark navy surfaces. Oriented diagonally at `-40deg` facing the upper-left with the click hotspot at `(8, 7)` between the antennae tips.
- **Default state**: Wings closed (`0deg`), tracking the pointer immediately via `requestAnimationFrame` (`translate3d`) with zero per-frame React state updates.
- **Hover state** (`a`, `button`, `summary`, `select`, `label[for]`, `[role="button"]`, clickable inputs): Wings open `±15deg` around `(20px, 14.5px)` in `220ms`, antennae lift slightly (`-1.6px`), two small saffron excitement strokes appear, and the cursor scales gently to `1.08` (`280ms`).
- **Click state**: Wings close back to `0deg` and the bug compresses to `scale(0.85)` in `90ms`, emitting a brief `24 × 24px` `2px` saffron ring ripple (`340ms`), then springing smoothly back on release. Synchronises naturally with tactile CTA button presses (`80ms`).
- **Native cursor preservation**: Automatically hide the Debug ladybug (`opacity: 0`) and preserve native cursors over prose and headings (`p`, `h1`–`h6`, `pre`, `code`, `blockquote`, `li`), active text selections, non-button inputs, `textarea`, `[contenteditable="true"]`, `[draggable="true"]`, `:disabled` / `[aria-disabled="true"]`, specialised system cursors (`*-resize`, `grab`, `grabbing`, `move`, `all-scroll`, `copy`, `wait`, `progress`, `crosshair`, `zoom-in`, `zoom-out`), and while actively dragging the bookmark scrollbar.
- **Device scoping and reliability**: Enable custom cursors only on fine-pointer desktop devices (`(hover: hover) and (pointer: fine)`). Disable immediately on touch devices or touch input, restore the native cursor automatically if initialisation fails, and never add cursor trails or large following rings.

### Signature Bookmark Scrollbar

Along with the Debug ladybug cursor, the bookmark-style scrollbar (`BookmarkScrollbar`) reinforces CSwithRajnath’s classroom notebook identity while staying quiet for long study sessions.

- **Visual geometry and tokens**:
  - **Track**: Continuous `2px` vertical line centred inside a `22px` transparent right-edge rail (`--scrollbar-track`: `#E0D7C3` in light mode, `#42485C` in dark mode).
  - **Thumb**: `14px` wide Saffron `#FFBB0B` (`--scrollbar-thumb`) bookmark ribbon with a `1.5px` dark ink `#1C1812` (`--scrollbar-ink`) outline, `3px` rounded top corners, a `7px` inverted V-shaped ribbon notch at the bottom, and two `6 × 1.5px` horizontal ink grip lines (`3px` apart) optically centred above the notch.
  - **Sizing**: Height scales proportionally to scrollable document content `(viewportHeight / scrollHeight) * usableTrackHeight` with a `48px` minimum height and `8px` top/bottom travel padding.
- **Micro-interactions**:
  - **Default**: Saffron `#FFBB0B` ribbon resting cleanly on the `2px` track line with zero shadow, glow, gradient, bounce or floating animation.
  - **Hover**: Deepens to `#FF9927` (`--scrollbar-thumb-hover`) and widens `+2px` (`14px` to `16px`) horizontally centred over the track in a smooth `150ms ease` transition without any layout shift.
  - **Dragging**: Enforces a global `grabbing` cursor (`html[data-bookmark-dragging="true"]`), tracks pointer deltas 1:1 with `window.scrollTo({ behavior: "instant" })`, keeps the thumb in its `#FF9927` / `16px` active state, and maintains zero vertical transition lag.
  - **Debug cursor coordination**: Pressing/dragging on the scrollbar sets `data-bookmark-dragging="true"`, temporarily hiding the Debug ladybug cursor (`opacity: 0`) without emitting click ripples, and restoring it cleanly on release over the target element beneath the pointer.
- **Responsive, internal scope and fallback architecture**:
  - Implemented as a lightweight DOM-ref/rAF overlay (`BookmarkScrollbar`) synced via native `scroll`, `resize`, `ResizeObserver`, fonts-ready and route changes with zero React re-renders during scroll or resize.
  - Retains full native browser scrolling (mouse wheel, trackpad, keyboard `PageUp`/`PageDown`/`Space`/arrows/`Home`/`End`, pointer dragging and track clicking); hides standard root scrollbars only on desktop fine-pointer devices from `768px` up (`html[data-bookmark-scrollbar="active"]` at `(min-width: 768px) and (hover: hover) and (pointer: fine)`).
  - Automatically falls back to native OS scrollbars on mobile (`< 768px`), touch devices, forced high-contrast mode (`@media (forced-colors: active)`), or if client enhancement is inactive, without introducing any duplicate reading progress bar.
  - **Internal scrollables**: Keep scrollbars inside code blocks (`pre`), editors (`textarea`), selects (`select`) and compact panels (`[data-internal-scroll]`) simple and functional using thin `6px` native-style styling (`--scrollbar-internal-thumb`), never the bookmark ribbon shape.

### Tactile Button Interactions

Primary and secondary CTA buttons use crisp solid-offset shadows and direct vertical travel so clicks feel physically pressable without soft blurs, glows or scaling distortion.

- **Reusable CSS tokens and classes**:
  - Light theme: `--button-primary-shadow: var(--brand-saffron)` (`#FFBB0B`), `--button-secondary-shadow: var(--brand-ink)` (`#1C1812`).
  - Dark theme: `--button-primary-shadow: #D97706` (burnt orange), `--button-secondary-shadow: var(--brand-saffron)` (`#FFBB0B`).
  - Shared button styling on `.cwr-primary` and `.cwr-secondary` reads `var(--button-hover-shadow)` cleanly so future CTA buttons inherit the exact states automatically:
    - **Default**: Existing button colours, `44px` minimum height, `8px` radius (`--radius-sm`), `transform: translateY(0)`, `box-shadow: 0 0 0 0 var(--button-hover-shadow)` (no visible shadow, clean colour transition).
    - **Hover (`150ms ease-out`, fine pointers)**: `transform: translateY(-3px)` and `box-shadow: 0 5px 0 0 var(--button-hover-shadow)` with zero blur and zero horizontal offset. An invisible pseudo-element hit-area stabiliser (`inset: -4px 0 -6px` while hovered/active) keeps the pointer inside bounds across the `-3px` lift and `+1px` press so bottom-edge hovering never flickers.
    - **Pressed (`80ms ease-out`, `:active`)**: `transform: translateY(1px)` and `box-shadow: 0 1px 0 0 var(--button-hover-shadow)`, collapsing the offset shadow downward and restoring hover lift smoothly on release.
    - **Disabled (`:disabled`, `[aria-disabled="true"]`)**: `opacity: 0.55`, `cursor: not-allowed`, zero vertical lift, zero offset shadow and no arrow movement.
- **Arrow micro-interactions**: Arrows inside active CTA buttons (`.cwr-arrow-shift`) glide `3px` in their pointing direction over `150ms ease-out` (`translate(3px, 0)` for right arrows like `SketchArrow`; `translate(2px, -2px)` via `.cwr-arrow-ne` for diagonal `↗` external links).
- **Debug cursor integration**: Hovering active `.cwr-primary` or `.cwr-secondary` controls opens the Debug ladybug wings (`±15deg`, scale `1.08`), while pressing synchronises the `90ms` wing-closure/squash animation and saffron click ripple with the `80ms` physical button depression without hover jitter.
- **Usage guidelines and exclusions**:
  - **Apply to**: Primary CTA buttons (`.cwr-primary`), secondary outlined buttons (`.cwr-secondary`), submit/action buttons (such as **Run** / **Clear**), and navigation CTA buttons (such as **School** / **Watch on YouTube** / **Back to home**).
  - **Exclude**: Inline prose links, header/footer text links, navbar links, icon-only controls, mobile menu trigger, disabled buttons, theme toggle and cards or informational containers.
- **Accessibility**: Keyboard focus (`:focus-visible`) applies both the `3px` `--focus` outline and the `-3px` lift / `0 5px 0 0` offset shadow. Hover lift is scoped to `(hover: hover) and (pointer: fine)` to prevent sticky hover on touch screens while preserving `:active` tap press feedback. Under `@media (prefers-reduced-motion: reduce)`, button and arrow `transform` displacement is disabled (`transform: none !important`) while keeping colour and solid contrast feedback intact.

### Signature lesson and navigation details

#### Worked examples

Open `preview.html` in the kit to see the binary search example, and keep interactive homepage or chapter exercises aligned with these rules:

1. Put the topic, one concrete goal and the run/step controls on the left. Put the diagram or live output on the right. Below `700–768px`, place the output under the controls.
2. Keep ink text on saffron or `--lesson-bar` surfaces in both themes. Highlight the active step clearly (`aria-current="step"` where stepped) and keep other values legible.
3. Announce dynamic step explanations or run output with `aria-live="polite"`. Animate numbered output items sequentially (`150–250ms` stagger) and display immediately when reduced motion is enabled.

#### Navigation motif

The dot and two forward chevrons identify CSwithRajnath. A pair of small rounded chevrons echoes the logo beside a single next-step link, such as **Explore Classes** or **Continue lesson**, shifting `2–4px` forward on hover. Use the link colour, hide the decoration from assistive technology and keep it out of copyable code.

```html
<a href="#next-lesson" class="inline-flex items-center gap-2 text-link underline">
  Continue lesson
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"
       fill="none" stroke="currentColor" stroke-linecap="round"
       stroke-linejoin="round" stroke-width="2">
    <path d="M2 4l4 4-4 4M8 4l4 4-4 4" />
  </svg>
</a>
```

## 6. Layout, visual hierarchy and page anatomy

Use a full-height flex column. Keep the header (`~72px` on desktop, `64px` on mobile) and footer aligned to the outer grid. Avoid excessive top whitespace above the hero; start main content cleanly below the navbar (`20–32px` top padding, `16px` side gutters on phones and `24px` from 640px up). Separate related items by `8–16px` and major sections by `24–32px`.

- **Homepage section order.** Keep the main homepage arranged cleanly from top to bottom:
  1. Sticky Navbar (`SiteHeader`)
  2. Telegram announcement bar (`TelegramAnnouncementBar`, slim full-width strip immediately below the navbar on the homepage only, scrolling away naturally in normal document flow)
  3. Hero section (`Computer Science with Rajnath Prasad` + `"Break That Loop."`)
  4. Where to start (`Class 11` and `Class 12` cards side by side + compact `"Beyond school"` row)
  5. Notebook Example (`InteractiveCodeExample`)
  6. Footer (`SiteFooter`)
- **Selective underlines.** Use hand-drawn saffron underlines selectively to emphasise a single key phrase (such as `"Rajnath Prasad"` in the two-line hero heading or `"start"` paired with three small saffron emphasis strokes in the homepage directory heading). Avoid decorating every section heading.
- **Hero portrait and tagline alignment.** Maintain balanced column proportions (`55:45` on desktop from `900px` up), keep the complete composite artwork unclipped inside an unpadded bottom container (`pb-0`) so the shirt meets the hero baseline cleanly, and keep the independent `"Break That Loop."` tagline positioned alongside the portrait without overlapping the face at any breakpoint.
- **Available vs upcoming states.** Keep available learning cards crisp with subtle theme-aware border brightening on hover and tactile CTA buttons. Present upcoming paths in a quiet, secondary borderless row separated by a subtle horizontal dashed divider with a plain `Planned` status label (clock icon + text, never lock icons, pills, or clickable hover states) while keeping copy at legible contrast.
- **Reading pages.** Keep chapter, note and topic reading views noticeably quieter than the homepage.

| Container | Width | Use |
| --- | ---: | --- |
| `max-w-6xl` | 1152px | Header, footer, homepage and wide grids |
| `max-w-5xl` | 1024px | Topic directories and resource lists |
| `max-w-4xl` | 896px | Topic pages, diagrams and worked examples |
| `max-w-[70ch]` | 70ch | Reading column |
| `max-w-md` or `max-w-lg` | 448–512px | Dialogs and short forms |

### Learning Path Cards

The `"Where to start"` section presents side-by-side CBSE class cards and a secondary row for upcoming content, matching the Saffron & Ink educator notebook aesthetic.

- **Section heading and hierarchy**: Keep `"Where to start"` left-aligned with the hero container in Poppins Bold (`22px` to `26px`, clearly subordinate to the `25px–36px` hero `<h1>`), accented by a hand-drawn saffron underline beneath `"start"` (`8px` height), three small hand-drawn emphasis strokes above `"start"` (`StartEmphasisStrokes`), and the plain subtitle `"Choose your CBSE Computer Science class."` underneath.
- **Two-column layout and card anatomy**:
  - **Grid**: Two equal-width columns from `768px` (`md:grid-cols-2`) with `20px–24px` gap (`gap-5 md:gap-6`) and consistent stretched heights (`h-full`).
  - **Card container (`.cwr-path-card`)**: Surface fill (`--bg-surface`), `1px` border (`--border`), `16px` corner radius (`rounded-[16px]`), `24px–32px` internal padding (`p-6 sm:p-7 lg:p-8`), staying completely stationary on hover.
  - **Split composition**: Text stack on the left (`Class 11` / `Class 12` title, concise single-sentence summary, and `.cwr-primary` `"Explore lessons"` CTA with `SketchArrow` pinned cleanly toward the card base) paired with a custom hand-drawn illustration occupying roughly `31%` of the card width (`100–162px`) on the right.
  - **Destinations**: Reuse the existing learning route without duplicating pages (Class 11 links to `/school#class-11`; Class 12 links to `/school#class-12`).
- **Custom illustration style and theme tokens**:
  - Draw bespoke, lightweight inline SVGs (`Class11NotebookIllustration` for Python notebook, bookmark ribbon, `</>` brackets and yellow pencil; `Class12SystemsIllustration` for retro `>_` computer monitor, saffron database cylinder and connected network nodes) with slightly imperfect rounded ink strokes (`stroke-linecap="round"`, `stroke-linejoin="round"`), visually centred within each card illustration slot. Halftone textures are reserved strictly for hero artwork and must not appear inside individual learning cards.
  - Use `--text-primary` outlines (dark ink `#1C1812` in light mode, warm cream-white `#FFFAEE` in dark mode) for structural shapes, `--brand-saffron` for filled notebook/ribbon accents, and `--illustration-accent` (`#D97706` burnt saffron in light mode for crisp contrast; `#FFBB0B` saffron in dark mode) for code symbols, monitor symbols, database lines, nodes and emphasis strokes. Avoid generic icon sets, gradients and 3D shading.
- **Hover and interaction behaviour**:
  - Decorative background textures, including dotted grids, must remain stationary during hover interactions. Only foreground illustrations (`.cwr-path-foreground`) and intentional emphasis strokes (`.cwr-card-sparks`) should animate.
  - Hovering over a card transitions only `--card-border-hover` (`#B5A07D` light, `#5A6582` dark) and smoothly lifts the foreground illustration `-4px` while rotating `-2.5deg` (under `3deg`) around its fill-box center over `200ms ease-out`, briefly pulsing the three emphasis strokes (`280ms`, non-continuous) in both light and dark modes.
  - Card CTAs inherit full `.cwr-primary` tactile solid-offset hover/press states, `+3px` arrow movement, and open-wing / squash-synced Debug cursor feedback.
  - All card hover/artwork motion disables cleanly under `@media (prefers-reduced-motion: reduce)`.
- **Responsive behaviour**:
  - Stack the two cards vertically (`grid-cols-1`) below `768px`. Keep card text left and proportionally smaller illustrations right (`w-[108px]`) from `380px` up, stacking vertically below `380px` (`320px` screens) so illustrations never overlap text or buttons.
- **Planned content row (`Beyond school`)**:
  - Place a compact, borderless row below a subtle horizontal dashed border (`border-t border-dashed border-border`).
  - Show a quiet hand-drawn terminal icon (`22 × 20px`), `"Beyond school"` title and `"Programming, problem solving and core CS."` description on the left, with a minimalist clock icon and `"Planned"` text on the right (wrapping cleanly on mobile).
  - Exclude lock icons, pill status badges, card borders and interactive hover styles.

### Topic page example

```tsx
<div className="flex min-h-screen flex-col bg-page font-sans text-primary">
  <Navbar links={links} currentPath={path} />
  <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
    <a href="/topics" className="mb-6 inline-flex text-sm text-link underline">
      ← Back to topics
    </a>
    <header className="mb-8">
      <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
      <p className="mt-1 max-w-[70ch] text-sm leading-relaxed text-secondary">{summary}</p>
    </header>
    <article className="max-w-[70ch] text-base leading-7">{children}</article>
  </main>
  <Footer />
</div>
```

### Community and Social Integrations

Community entry points keep CSwithRajnath learners connected to updates and peer discussion through a lightweight homepage announcement bar and a permanent footer link, without cards, modals or navbar clutter.

- **Centralised URL configuration**: Store social and community URLs (`YOUTUBE_URL`, `TELEGRAM_URL` for `https://t.me/CSwithRajnath`) inside `src/lib/site.ts` as the single source of truth across the website; the discussion group is already linked inside the channel.
- **Homepage-only dismissible Telegram announcement bar (`TelegramAnnouncementBar`)**:
  - **Placement & scroll behaviour**: Placed immediately beneath the sticky navbar (`position: sticky; top: 0; z-index: 30`) directly above `<main>` on the homepage (`src/app/page.tsx`) ONLY, never on secondary routes. Uses normal document flow (non-sticky, zero scroll event listeners) so it scrolls cleanly under the header as the user scrolls down and reappears naturally when returning to the top.
  - **Visual geometry & container alignment**: Full-width edge-to-edge horizontal strip approximately `36–40px` tall (`min-height: 38px`, `padding: 5px 16px` mobile / `5px 24px` `640px+`), bounded inside the `1152px` (`max-w-6xl`) inner grid. Uses a symmetric `32px 1fr 32px` grid from `480px` up so text stays dead-centre horizontally while a compact outline `X` close button (`32 × 32px`, `aria-label="Dismiss announcement"`, zero permanent circular fill, subtle `--announcement-close-hover` state) sits aligned cleanly with the right edge of the main content container. Uses Poppins `13px` on phones and `14px` from `640px` up, with zero rounded cards or drop shadows.
  - **Theme colour tokens**:
    - Light mode: `--announcement-bg: #FFF0C4`, `--announcement-text: #1C1812` (text, close icon & Telegram mark), `--announcement-link: #AC3800`, `--announcement-border: #EDD076`, and `--announcement-close-hover`.
    - Dark mode: `--announcement-bg: #26231C`, `--announcement-text: #FFFAEE` (text & close icon), `--announcement-link: #FFBB0B` (Telegram icon & link), `--announcement-border: #4A3E1D`, and `--announcement-close-hover`.
  - **Content, interaction & session dismissal**:
    - Renders the `16 × 16px` uncircled Telegram paper-plane mark (`/brand/telegram-mark.svg` in `#1C1812` light / `/brand/telegram-saffron.svg` in `#FFBB0B` dark via `.cwr-theme-swap`), `"Be part of our learning community."`, semibold underlined `"Join Telegram ↗"` text link (`href={TELEGRAM_URL}`, `target="_blank"`, `rel="noopener noreferrer"`), and outline `X` dismiss button on the far right.
    - Hovering `"Join Telegram ↗"` opens Debug ladybug wings smoothly and glides `↗` diagonally by `2px` (`translate(2px, -2px)` in `150ms ease-out`, disabled under `@media (prefers-reduced-motion: reduce)`), with zero continuous motion, blinking or marquee scrolling.
    - Clicking `"Dismiss announcement"` smoothly collapses height and bottom border (`grid-template-rows: 1fr -> 0fr` and opacity fade over `200ms ease-out`, immediate under reduced motion), unmounts the strip leaving zero empty space behind, and stores dismissal in `sessionStorage` (`cwr_telegram_announcement_dismissed`) so it remains hidden across the current browser session while appearing again in a new browser session.
  - **Responsive layout**: Below `480px`, hides the left balance spacer (`grid-template-columns: minmax(0, 1fr) auto`) so wrapped copy fits cleanly centered beside the right `X` button with zero overlap or horizontal overflow (`320px`, `390px`), keeping `"Join Telegram ↗"` together on one line (`white-space: nowrap`).
- **Permanent footer link**: Include `"Telegram ↗"` alongside `"School"` and `"YouTube ↗"` in `SiteFooter` across all pages, rendered with theme-adapted `/brand/telegram-light.svg` (`#AC3800`) and `/brand/telegram-dark.svg` (`#FFBE18`), `target="_blank"`, and `rel="noopener noreferrer"`. Never add Telegram links inside the navbar or as floating action buttons.

### Components

| Component | Design and behaviour |
| --- | --- |
| Cards | Learning Path Cards use `16px` radius, `24–32px` padding and `--card-border-hover` brightening while staying stationary; general list/info panels use surface fill, `1px` divider, `14px` radius and `16–24px` padding. |
| Primary action | Use `.cwr-primary` with 8px corners and a 44px minimum height. Cream on ink in light mode and ink on saffron in dark mode, with `-3px` / `0 5px 0 0` solid offset hover (`#FFBB0B` light, `#D97706` dark) and `1px` press collapse. |
| Secondary action | Use `.cwr-secondary` with surface fill, 8px radius, control border and primary text. Uses `--bg-surface-alt` on hover with `-3px` / `0 5px 0 0` solid offset shadow (`#1C1812` light, `#FFBB0B` dark) and `1px` press collapse. |
| Inputs | Visible label, control border, 8px radius and an error message tied to the field with `aria-describedby`. |
| Code | Use an alternate surface, 14px radius, 16px padding and local horizontal scrolling. Keep line numbers outside copied text. |
| Selected topic | Use a pale yellow fill, ink label and selection check. Keep other topics on the alternate surface. |
| Dialogs | Use a 20px radius with a title and visible close action. Move focus into the dialog and restore it when closed. |

## 7. Release checks

- [ ] Buttons and filters use 8px corners. No pill-shaped controls, gradients, glassmorphism, glows, excessive shadows, unnecessary badges, em dashes or generic marketing slogans appear.
- [ ] Each heading names a topic or question. Action labels describe the next step. Hand-drawn underlines are used selectively rather than on every heading.
- [ ] Minimal sticky navbar stays `72px` tall on desktop (`64px` on mobile), shows only the full **CSwithRajnath** logo on the left and the theme toggle plus **Sign In** button or compact Profile Bar on the right (no standalone School link, hamburger drawer, search or badges), displays avatar/initials + first name + rotating chevron cleanly, and opens a `296px`-max right-aligned dropdown in exact section order (Header + Edit, Continue Learning, Saved Items, Subscription, divider, School, Beyond School `"Coming soon"`, divider, red Sign Out).
- [ ] In dark mode, **CSwith** becomes white, **Rajnath** and the dot turn gold, and the second chevron turns orange.
- [ ] Composite hero artwork (`/images/rajnath-hero-illustrated.webp`, `1536 × 1024`) remains unified (embedded illustrations not separated or independently animated), sits flush on the bottom edge (`pb-0`) with full shoulders visible, and moves only horizontally within `±5px`.
- [ ] Hero headline highlights `"Rajnath Prasad"` with an animated saffron underline, and the `"Break That Loop."` Caveat Bold tagline (with saffron stroke and curved arrow) stays clear of the portrait face across desktop and mobile.
- [ ] Background uses only the quiet dotted notebook grid (`cwr-notebook-dots`, darkened gently per theme); zero floating decorative doodles (`{}`, binary, springs, paper planes, flowcharts) appear in page margins.
- [ ] Educational illustrations (`Class11NotebookIllustration`, `Class12SystemsIllustration`, School textbook, Hero composite artwork) sit strictly inside relevant content blocks; `"Where to start"` uses Poppins Bold with a saffron underline and three adjacent emphasis strokes on `"start"` plus `"Choose your CBSE Computer Science class."` below.
- [ ] Class 11 (`/school#class-11`) and Class 12 (`/school#class-12`) Learning Path Cards render side by side on desktop (`768px+`) and stacked on mobile (`320px`, `390px`) without overlap or overflow, keep cards stationary while shifting borders/artwork (`-4px` / `-2.5deg` in `200ms`) on hover, display the borderless `"Beyond school"` row (`BeyondSchoolTerminalIcon` + `PlannedClockIcon` `"Planned"`, zero lock or pill styling) beneath a horizontal dashed divider, and honour `prefers-reduced-motion` (holding the hero tagline static at `-6deg`).
- [ ] Signature Debug ladybug cursor (`30px`, Saffron `#FFBB0B` wings, cream `#FFFAEE` outline halo, calibrated hotspot `(8, 7)`) displays cleanly in light and dark modes, shows hover wings (`±15deg`) and excitement strokes, squashes (`0.85`) with a `24px` saffron click ripple, preserves native cursors for text/inputs/dragging/resizing/disabled states, hides while dragging the bookmark scrollbar, and disables cleanly on touch devices or init failure.
- [ ] Signature Bookmark Scrollbar renders a continuous `2px` track (`#E0D7C3` light, `#42485C` dark) on desktop fine-pointer viewports (`>= 768px`), displays a `14px` `#FFBB0B` bookmark ribbon with `1.5px` `#1C1812` outline, `3px` top corners, `7px` inverted V-cut, two centered grip lines and `>= 48px` height, transitions `14px` to `16px` / `#FF9927` on hover in `150ms`, drags cleanly with `grabbing` cursor, preserves native wheel/keyboard/trackpad/internal/mobile/forced-colors scrollbars, and causes zero layout shift.
- [ ] Primary and secondary CTA buttons (`.cwr-primary`, `.cwr-secondary`) lift `-3px` with solid `0 5px 0 0` bottom shadows (`#FFBB0B`/`#1C1812` in light mode, `#D97706`/`#FFBB0B` in dark mode) over `150ms ease-out`, press down `translateY(1px)` / `0 1px 0 0` over `80ms`, move directional arrows `3px`, resist bottom-edge hover flicker, leave nav/text links/theme toggle/disabled buttons untouched, and honour keyboard focus and `prefers-reduced-motion`.
- [ ] Slim full-width Telegram announcement bar appears ONLY on the homepage directly below the sticky navbar (`position: sticky; top: 0`) in normal document flow (`~38px` tall, zero cards/corners/shadows/scroll listeners), centres `"Be part of our learning community. Join Telegram ↗"` with the uncircled Telegram mark (`#1C1812` light, `#FFBB0B` dark), places an outline `X` dismiss button aligned cleanly with the `max-w-6xl` right edge without overlapping mobile text, collapses smoothly leaving zero dead space, persists dismissal across the browser session via `sessionStorage` while returning in fresh sessions, and keeps `"Telegram ↗"` permanently linked in the footer (`TELEGRAM_URL`, `target="_blank" rel="noopener noreferrer"`).
- [ ] A fresh visit opens in light mode. Switching the theme and reloading restores the choice.
- [ ] Tab reaches the home link, theme toggle, Sign In/Profile trigger, announcement dismiss button and learning controls; Arrow/Escape navigation closes open dropdowns or modal dialogs cleanly and restores focus.
- [ ] The layout works at 200% zoom without horizontal overflow. Code blocks scroll within their panels.
- [ ] CSwithRajnath double-chevron favicon (`?v=cwr106` SVG primary + 6-frame `.ico` + manifest icons + `must-revalidate` cache headers) renders in the initial server-rendered `<head>` across `/`, `/school` and `/_not-found` in light and dark tabs without client JS swaps or legacy `apti22` references. Check label contrast on primary buttons, planned copy and saffron panels.
