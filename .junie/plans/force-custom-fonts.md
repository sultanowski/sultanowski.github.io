---
sessionId: session-261114-093229-9wo3
---

# Current State & Drawbacks

### Current Implementation

The site already uses **Inter**, **Inter Tight**, and **JetBrains Mono** via Astro's built-in Fonts API with the Fontsource provider:

- **`astro.config.mjs`** — declares all three fonts with `fontProviders.fontsource()` and CSS variables (`--font-inter`, `--font-intertight`, `--font-mono`).
- **`src/layouts/MainLayout.astro`** — loads fonts with `<Font preload />` for each CSS variable.
- **`src/styles/global.css`** — defines the CSS variables with generic fallbacks:
  - `--font-inter: "Inter", sans-serif;`
  - `--font-intertight: "Inter Tight", sans-serif;`
  - `--font-mono: "JetBrains Mono", monospace;`
- Fonts are applied via `@apply font-inter` (body), `@apply font-intertight` (headings), and `@apply font-mono` (buttons, badges, inputs, etc.).

The `@fontsource-variable/*` packages are installed in `package.json`, so fonts are self-hosted (downloaded at build time to `dist/_astro/fonts/`).

### What "force" means

Currently, if a font fails to load (network issue, ad blocker, etc.), the browser falls back to `sans-serif` or `monospace` system fonts. "Forcing" the fonts means removing these generic fallbacks so the custom fonts are always used.

### Drawbacks

1. **Flash of unstyled text (FOUT)** — Without fallback fonts, users may see blank text until the font files download. On slow connections this can be noticeable. The `preload` attribute helps but doesn't eliminate it.

2. **Ad blockers / privacy extensions** — Some blockers interfere with font loading from CDNs. Since the fonts are self-hosted via Fontsource (served from `/_astro/fonts/`), this risk is minimal, but aggressive blockers targeting `@font-face` could still block them.

3. **Accessibility** — Users with very slow connections or data caps will experience longer wait times before seeing readable text. System fonts are instant.

4. **No graceful degradation** — If the font files are missing from the build (e.g. a broken deploy), text may not render at all instead of falling back to a system font.

5. **CLS (Cumulative Layout Shift)** — When fonts finally load and replace blank text, the layout may shift. Astro's optimized fallbacks (which generate a modified system font to match metrics) help reduce this, but removing fallbacks entirely removes that protection.

### Recommended approach

Instead of completely removing fallbacks (which is risky), the best approach is to:

1. **Remove generic fallbacks** (`sans-serif`, `monospace`) from the CSS variables in `global.css` — this ensures the custom fonts are always the primary choice.
2. **Keep Astro's optimized fallbacks** — Astro automatically generates optimized fallback fonts that match the metrics of the target font, minimizing CLS. This is controlled by `optimizedFallbacks` in the font config (defaults to `true`).
3. **Keep `preload`** on all `<Font>` components to prioritize font loading.
4. **Set `font-display: block`** via font options if available — this forces the browser to wait for the font before showing text (no fallback shown), but it's the most aggressive option and may cause FOUT.

The safest "force" strategy is option 1+2: remove generic fallbacks from CSS but keep Astro's optimized fallbacks active. This gives the strongest preference to the custom fonts while still providing a metrics-matched fallback during loading.

# Delivery Steps

### ✓ Step 1: Remove generic fallbacks from CSS font variables
Update `src/styles/global.css` to remove `sans-serif` and `monospace` fallbacks from the font CSS variables, making the custom fonts the sole family names.

### ✓ Step 2: Configure font-display and optimized fallbacks in Astro config
Update `astro.config.mjs` to set `optimizedFallbacks: false` and remove explicit `fallbacks` arrays (if any) for all three fonts, ensuring Astro does not inject system font fallbacks into the generated `@font-face` declarations. Verify that `<Font preload />` remains in `MainLayout.astro`.