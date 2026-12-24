<div align="center">
  <a href="https://cswithrajnath.in">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./public/brand/CSwithRajnath-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="./public/brand/CSwithRajnath-light.svg" />
      <img alt="CSwithRajnath" src="./public/brand/CSwithRajnath-light.svg" width="320" />
    </picture>
  </a>

  <p><strong>Break That Loop.</strong></p>

  <p>
    Educational Computer Science platform by <strong>Rajnath Prasad</strong> for CBSE Class 11 &amp; Class 12 learners and curious programmers.
  </p>

  <p>
    <a href="https://cswithrajnath.in"><strong>cswithrajnath.in</strong></a>
    &nbsp;&middot;&nbsp;
    <a href="https://www.youtube.com/rajnathprasad">YouTube</a>
    &nbsp;&middot;&nbsp;
    <a href="https://t.me/CSwithRajnath">Telegram</a>
  </p>
</div>

---

## About CSwithRajnath

**CSwithRajnath** is being built as an approachable, interactive Computer Science classroom on the web, designed with our **Saffron &amp; Ink** educator notebook aesthetic.

- **School Curriculum (`/school`)**: Dedicated entry points for **CBSE Class 11** (Python basics and logic) and **CBSE Class 12** (Python, SQL, and Computer Networks).
- **Beyond School (Planned)**: Future tracks covering general programming, problem solving, and core Computer Science foundations.
- **Interactive Loop Walkthrough**: Hands-on step-by-step `for i in range(3):` notebook runner tied directly to the *Break That Loop.* tagline.
- **Signature Classroom Details**: Custom Debug ladybug pointer (`DebugCursor`), Bookmark ribbon scrollbar (`BookmarkScrollbar`), tactile solid-offset buttons, minimal sticky navbar with account-ready profile menu (`UserProfileMenu`), and a dismissible Telegram announcement strip.
- **Light &amp; Dark Themes**: Cream `#FFFAEE` / Ink `#1C1812` light mode and Navy `#12151F` / Saffron `#FFBB0B` dark mode with instant first-paint initialization.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components) |
| Language &amp; UI | TypeScript, React 19 |
| Styling | Tailwind CSS v4 + CSS design tokens (`Saffron & Ink`) |
| Typography | Poppins, JetBrains Mono, Caveat (`next/font/google`) |
| SEO &amp; Assets | Dynamic Open Graph / Twitter cards, JSON-LD, sitemap, web manifest |

## Repository Layout

```text
├── docs/
│   ├── design.md          # Single source of truth for UI, motion, tokens & checks
│   └── logo-kit/          # Official CSwithRajnath logo SVGs, theme init & specs
├── public/
│   ├── brand/             # Light/dark wordmarks, marks & Telegram vectors
│   ├── images/            # Composite hero artwork (rajnath-hero-illustrated.webp)
│   └── favicon.*          # Double-chevron icons & Apple touch icon
└── src/
    ├── app/               # Root layout, homepage (/), School (/school) & metadata routes
    ├── components/        # Navbar, UserProfileMenu, DebugCursor, BookmarkScrollbar, illustrations
    └── lib/               # Centralized site identity, URLs & auth TypeScript contracts
```

## Local Development

```bash
npm install      # Install dependencies
npm run dev      # Start local Next.js dev server on http://localhost:3000
npm run lint     # Run ESLint checks
npm run build    # Create optimized production build
npm run start    # Serve production build locally
```

## Community & Links

- Website: [cswithrajnath.in](https://cswithrajnath.in)
- YouTube: [youtube.com/rajnathprasad](https://www.youtube.com/rajnathprasad)
- Telegram Community: [t.me/CSwithRajnath](https://t.me/CSwithRajnath)
