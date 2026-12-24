# CSwithRajnath · Saffron & Ink · Logo 106

Open **[preview.html](preview.html)** after extracting the full folder. Use the moon or sun in the navbar to switch themes. Narrow the window to see the mobile menu beside the full brand name. The preview works offline. Use **Next step** to run the binary search example.

## Choose the right file

| Placement | Asset |
| --- | --- |
| Light navbar | [CSwithRajnath-light.svg](public/brand/CSwithRajnath-light.svg) |
| Dark navbar | [CSwithRajnath-dark.svg](public/brand/CSwithRajnath-dark.svg) |
| Standalone symbol | [mark-light.svg](public/brand/mark-light.svg) or [mark-dark.svg](public/brand/mark-dark.svg) |
| Transparent, 3104 × 416px | [Light PNG](exports/CSwithRajnath-light.png) or [dark PNG](exports/CSwithRajnath-dark.png) |
| Transparent, 1024 × 1024px | [Light mark](exports/mark-light.png) or [dark mark](exports/mark-dark.png) |
| Profile picture | [avatar.png](exports/avatar.png) with a navy background |
| Both themes in one image | [CSwithRajnath-preview.png](exports/CSwithRajnath-preview.png) |
| Browser and app icons | [public/](public/) contains SVG, six-size ICO, Apple Touch and 192px and 512px PNGs |

The theme suffix describes the background. The light version uses black lettering for **CSwith**. The dark version uses white. The dot and **Rajnath** change from burnt orange to gold. The second chevron changes from saffron to orange. Both files include the symbol on the left and the full outlined name on the right.

## Install on the website

If you already use logo 106, replace both SVG variants, the icon files and the shared stylesheet together. The asset paths stay the same.

1. Merge the contents of the kit's `public/` folder into your public assets. The navbar expects the two full logo SVGs at `/brand/`.
2. Import `brand.css` once in your application root. Keep the files in `components/` together. Use `Navbar` for a complete responsive header or `CSwithRajnathLogo` for the home link in an existing header. The logo includes its own anchor.
3. Apply the saved theme on the HTML element before first paint. Use the contents of `init-theme.js` from the kit, or have your existing theme provider own initialization and pass its toggle handler to `Navbar`.
4. Supply your navigation links. See [design.md](design.md) for the React example, HTML markup, theme tokens and Tailwind settings.

### Icons for a plain HTML site

```html
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 64x64 128x128 256x256">
<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">
```

Use `icon-192.png` and `icon-512.png` for the corresponding entries in an app manifest. The icon files carry their own navy background for reliable contrast.

## Artwork and fonts

The SVGs are flat vector paths and circles drawn from the selected mockup. They scale without a font dependency. Load Poppins and JetBrains Mono separately for website text and code. For offline viewing, the preview includes Poppins Regular and Bold with their SIL Open Font License in the preview-fonts folder. It uses your local JetBrains Mono or a system monospace fallback.
