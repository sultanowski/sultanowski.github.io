# Design System & Stylesheet Documentation

This document serves as both a design system reference and a **minimal blueprint index** to map where all styling files live, how BEM and Tailwind `@apply` are organized, and how to rapidly create new sections following project conventions.

---

## 1. Minimal Blueprint & File Mapping Index

The project uses an **ITCSS (Inverted Triangle CSS)** directory architecture inside [`src/styles/`](file:///Users/wez/Projects/sultanowski.com/src/styles). Styles are written as **pure BEM classes** backed by Tailwind utilities via `@apply`. Astro templates remain clean and declarative without long utility strings.

### 1.1 Stylesheet Directory Map

```text
src/styles/
├── global.css                     # Master manifest: imports Tailwind v4, @theme tokens, and partials
├── elements/                      # Foundational atoms, standalone HTML tags & micro-controls
│   ├── _buttons.css               # .btn, .btn--primary, .btn--outline, .btn--small, .btn--disabled
│   ├── _inputs.css                # .form-group, .input__label, .input__control, .input__control--error
│   └── _badges.css                # .badge, .badge--tag, .badge--tag-mobile, .badge--wip, .badge--coming-soon
├── layout/                        # Scaffolding, grid shells, headers & footers
│   ├── _container.css             # .fluid-container, .site-wrapper
│   ├── _navigation.css            # .site-header, .site-header__backdrop, .nav-brand, .site-nav
│   └── _footer.css                # .site-footer, .site-footer__contacts, .site-footer__social, .emblem-track
└── components/                    # High-level feature sections & interactive components
    ├── _hero.css                  # .hero-desktop, .hero-mobile, .hero__heading, .hero-slide, .hero-blob
    ├── _projects-slider.css       # .projects-slider, .projects-slider__main, .projects-slider__meta
    ├── _contact.css               # .contact, .contact__regular-grid, .contact__regular-topic-pill, .contact__booking
    ├── _legal-page.css            # .legal-page, .legal-page__section, .legal-page__summary
    └── _status-page.css           # .status-page, .status-page__code, .status-page__action
```

### 1.2 i18n & Internationalization

The site uses **Astro 7 native i18n** with **Polish (PL) as the default locale**.

```text
src/data/
├── i18n.ts                        # Translation dictionary (PL + EN) + t() helper
├── heroHeadline.ts                # Locale-aware hero headline dictionary
└── projects.ts                    # Locale-aware project data

src/pages/
├── index.astro                    # PL homepage (default, no prefix)
├── devlog.astro                   # PL devlog (default, no prefix)
├── privacy-policy.astro           # PL privacy policy draft
├── terms-of-service.astro         # PL terms of service draft
└── en/
    ├── index.astro                # EN homepage (/en/)
    ├── devlog.astro               # EN devlog (/en/devlog)
    ├── privacy-policy.astro       # EN notice linking to the Polish draft
    └── terms-of-service.astro     # EN notice linking to the Polish draft
```

**Key conventions:**
- Default locale is `pl` — URLs are unprefixed (`/`, `/devlog`)
- English pages are prefixed with `/en/` (`/en/`, `/en/devlog`)
- All translatable strings live in `src/data/i18n.ts` using the `t(key, locale)` helper
- Components accept a `locale` prop and use `t()` for all user-facing text
- The Navigation component dynamically highlights the active language and generates correct alternate URLs
- `define:vars` is used to inject locale-aware data into client-side scripts

#### Where to Find & Edit Styles:
| What are you modifying? | File Path | Example BEM Classes |
| :--- | :--- | :--- |
| **Buttons & Clickable Controls** | [`src/styles/elements/_buttons.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/elements/_buttons.css) | `.btn`, `.btn--primary`, `.btn--outline`, `.btn--small` |
| **Form Inputs, Textareas, Labels** | [`src/styles/elements/_inputs.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/elements/_inputs.css) | `.form-group`, `.input__label`, `.input__label--static`, `.input__control`, `.input__control--textarea` (Material-style floating labels) |
| **Badges, Tags, Status Pills** | [`src/styles/elements/_badges.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/elements/_badges.css) | `.badge`, `.badge--tag`, `.badge--wip`, `.badge--coming-soon` |
| **Page Layout & Outer Gutter** | [`src/styles/layout/_container.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/layout/_container.css) | `.fluid-container`, `.site-wrapper` |
| **Header, Brand Logo, Nav Links** | [`src/styles/layout/_navigation.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/layout/_navigation.css) | `.site-header`, `.site-header__toggle`, `.nav-brand`, `.site-nav__link`, `.site-nav__link--disabled`, `.site-nav__lang-switcher`, `.site-nav__lang`, `.mobile-nav`, `.mobile-nav__backdrop` |
| **Footer, Social Links, Marquee** | [`src/styles/layout/_footer.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/layout/_footer.css) | `.site-footer`, `.site-footer__social-link`, `.emblem-track` |
| **Hero Section & Project Swipers** | [`src/styles/components/_hero.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/components/_hero.css) | `.hero-desktop`, `.hero-mobile`, `.hero-slide`, `.hero-blob` |
| **Secondary / Projects Slider** | [`src/styles/components/_projects-slider.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/components/_projects-slider.css) | `.projects-slider`, `.projects-slider__title`, `.projects-slider__meta` |
| **Contact Section & Regular Form** | [`src/styles/components/_contact.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/components/_contact.css) | `.contact`, `.contact__regular-grid`, `.contact__regular-form`, `.contact__regular-topic-control`, `.contact__regular-topic-input`, `.contact__regular-topic-search`, `.contact__regular-topic-popover`, `.contact__regular-topic-pill`, `.contact__regular-topic-option`, `.contact__regular-topic-no-results`, `.contact__booking`, `.contact__booking-link` |
| **Legal Documents** | [`src/styles/components/_legal-page.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/components/_legal-page.css) | `.legal-page`, `.legal-page__section`, `.legal-page__summary` |
| **Status Pages** | [`src/styles/components/_status-page.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/components/_status-page.css) | `.status-page`, `.status-page__code`, `.status-page__action` |

---

### 1.2 BEM & `@apply` Conventions

1. **Block (`.block`)**: The root container or standalone component (e.g. `.contact-form`, `.btn`, `.card`).
2. **Element (`.block__element`)**: A child node belonging to that block, separated by double underscores `__` (e.g. `.contact-form__label`, `.card__title`).
3. **Modifier Nesting via `&[class*='--modifier']`**: Because native CSS nesting (Lightning CSS) does not support Sass string concatenation (`&--modifier`), modifiers are nested cleanly inside their parent block or element using attribute substring matching:
   ```css
   .btn {
     @apply inline-flex items-center font-mono font-medium transition-colors text-sm;

     &[class*="--primary"] {
       @apply bg-blue-600 text-white hover:bg-blue-700 px-4 py-2;
     }

     &[class*="--outline"] {
       @apply border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-4 py-2;
     }

     &[class*="--small"] {
       @apply px-3 py-1.5 text-xs;
     }
   }
   ```
   In HTML templates, use standard BEM class naming (`class="btn btn--primary"`), which matches `&[class*="--primary"]` natively without requiring PostCSS or Sass preprocessors.
4. **Tailwind via `@apply`**: Write all utility rules inside the CSS partial using `@apply`. Keep template markup free of long utility strings.

---

### 1.3 Copy-Paste Starter Template: How to Create a New Section

Follow this 3-step recipe whenever creating a new section (e.g. a `Contact` or `Services` section):

#### Step 1: Create the CSS Partial (`src/styles/components/_contact.css`)
```css
/* ==========================================================================
   Components: Contact Section
   ========================================================================== */

.contact {
  @apply fl-py-12/24 border-t border-blue-200/60;
}

.contact__header {
  @apply flex flex-col gap-3 mb-10 max-w-xl;
}

.contact__title {
  @apply fl-text-2xl/4xl font-semibold text-blue-800;
}

.contact__subtitle {
  @apply text-base/relaxed opacity-90 text-blue-800;
}

.contact__form {
  @apply flex flex-col gap-6 max-w-lg;
}

.contact__actions {
  @apply flex items-center justify-end pt-4;
}
```

#### Step 2: Register in `src/styles/global.css`
Append the new partial under `/* 3. Components */`:
```css
/* 3. Components */
@import "./components/_hero.css";
@import "./components/_projects-slider.css";
@import "./components/_contact.css";
```

#### Step 3: Author the Astro Component (`src/components/Contact.astro`)
```astro
---
---

<section id="contact" class="fluid-container contact" aria-labelledby="contact-heading">
  <div class="contact__header">
    <h2 id="contact-heading" class="contact__title">Porozmawiajmy o projekcie</h2>
    <p class="contact__subtitle">Napisz do mnie lub wypełnij poniższy formularz.</p>
  </div>

  <form class="contact__form" method="POST">
    <div class="form-group">
      <input id="name" name="name" type="text" class="input__control" placeholder=" " required />
      <label for="name" class="input__label">Imię i nazwisko</label>
    </div>

    <div class="form-group">
      <input id="email" name="email" type="email" class="input__control" placeholder=" " required />
      <label for="email" class="input__label">Adres e-mail</label>
    </div>

    <div class="form-group">
      <textarea id="message" name="message" class="input__control input__control--textarea" placeholder=" "></textarea>
      <label for="message" class="input__label">Wiadomość</label>
    </div>

    <div class="contact__actions">
      <button type="submit" class="btn btn--primary">Wyślij wiadomość</button>
    </div>
  </form>
</section>
```

---

## 2. Design Tokens & Theme Configuration

The core design tokens are defined in [`src/styles/global.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/global.css) using the Tailwind v4 `@theme` directive.

```css
@theme {
  --bg-color: #f7f9ff;
  --font-inter: "Inter", sans-serif;
  --font-intertight: "Inter Tight", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --font-color: #0044ff;

  --animate-marquee: marquee 60s ease-in-out infinite;

  @keyframes marquee {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-100vw);
    }
  }
}
```

### 2.1 Color Palette

The project employs a high-contrast electric royal blue theme contrasted with icy tint backgrounds and clean white surfaces.

| Token / Class | Hex / Value | Role & Usage |
| :--- | :--- | :--- |
| `--font-color` | `#0044ff` | Primary brand ink color, global default body text color |
| `--bg-color` | `#f7f9ff` | Core canvas tint |
| `text-blue-800` | `#1e40af` | High-contrast headline text, logo emblem label, footer text |
| `text-blue-600` | `#2563eb` | Emphasized keywords, subtitle accents, active links |
| `bg-blue-600` | `#2563eb` | Primary interactive buttons, tag badges, hero decorative shapes |
| `hover:bg-blue-700` | `#1d4ed8` | Hover state for primary buttons |
| `hover:bg-blue-800` | `#1e40af` | Hover state for social icon links |
| `bg-blue-100` | `#dbeafe` | Global page body background tint, placeholder card backgrounds |
| `bg-blue-50` | `#eff6ff` | Gradient top layers, hero background cards |
| `border-blue-600` | `#2563eb` | Secondary outline button borders |
| `border-blue-200/50` | `rgba(191, 219, 254, 0.5)` | Subtle card, slider, and divider borders |
| `bg-blue-300/80` | `rgba(147, 197, 253, 0.8)` | Hairline horizontal dividers between pagination controls |
| `bg-white` | `#ffffff` | Footer section background, mobile project article container |
| `bg-orange-500` | `#f97316` | "WIP!" status badge background (ProjectsSlider) |
| `text-orange-100` | `#ffedd5` | "WIP!" status badge text |

#### Gradients
* **Body Gradient**: `.site-wrapper` (`bg-gradient-to-b from-blue-50 to-transparent`).
* **Header Soft Shield**: `.site-header__backdrop` (`bg-gradient-to-b from-white to-transparent`).
* **Mobile Hero Readability Vignette**: `.hero-mobile__notice` (`bg-gradient-to-b from-blue-50/0 via-blue-50/95 to-blue-50`).

---

### 2.2 Typography System

The project incorporates three variable font families loaded via Fontsource:

1. **Inter Tight** (`--font-intertight` / `.font-intertight` / `Inter Tight Variable`)
   - **Usage**: Headings (`h1`, `h2`, `h3`, `h4`, `h5`, `h6`), brand titles, hero punchlines.
   - **Styling**: Semi-bold to bold (`font-semibold`, `font-bold`), tight tracking (`tracking-tight`), compact leading (`leading-none`).
2. **Inter** (`--font-inter` / `font-inter`)
   - **Usage**: Body copy, project descriptions, paragraphs.
   - **Styling**: Regular weight, relaxed line height (`text-base/relaxed`, `text-sm/relaxed`), slight transparency (`opacity-90`).
3. **JetBrains Mono** (`--font-mono` / `.font-mono` / `JetBrains Mono Variable`)
   - **Usage**: Metadata, tech stack tags, navigation labels, pagination buttons, phone numbers, email links, social badges.
   - **Styling**: Monospace uppercase/lowercase, medium weight (`font-medium`), compact sizes (`text-xs`, `text-sm`).

#### Global Element Typographic Defaults
```css
body {
  @apply font-inter bg-blue-100 text-(--font-color);
}

h1, h2, h3, h4, h5, h6 {
  @apply font-intertight;
}
```

---

### 2.3 Fluid Scaling & Responsive Breakpoints

Configured in `src/styles/global.css`:
```css
@plugin "fluid-tailwindcss" {
  minviewport: 320;
  maxviewport: 1920;
}
```

All `fl-*` utility values scale linearly with `clamp()` between a minimum viewport width of **320px** (mobile) and a maximum of **1920px** (ultrawide desktop).

| Fluid Utility | Pixel Range (320px -> 1920px) | Component Usage |
| :--- | :--- | :--- |
| `fl-px-4/12` | `1rem (16px)` -> `3rem (48px)` | Standard page gutter on `.fluid-container` |
| `fl-pt-24/32` | `6rem (96px)` -> `8rem (128px)` | Hero top spacing avoiding fixed header |
| `fl-text-2xl/4xl` | `1.5rem (24px)` -> `2.25rem (36px)` | Project slide title sizing |
| `fl-max-h-12/40` | `3rem (48px)` -> `10rem (160px)` | Hero blob and footer marquee height capping |
| `fl-mt-[-3rem]/[-10rem]` | `-3rem (-48px)` -> `-10rem (-160px)` | Negative pull-up margin for geometric shapes |
| `fl-h-16/32` | `4rem (64px)` -> `8rem (128px)` | Main navigation bar height |
| `fl-h-32/48` | `8rem (128px)` -> `12rem (192px)` | Navigation gradient backdrop height |
| `fl-py-12/24` | `3rem (48px)` -> `6rem (96px)` | Footer vertical block padding |
| `fl-mb-12/24` | `3rem (48px)` -> `6rem (96px)` | Footer logo bottom margin / block separation |

---

## 3. Brand Identity & Geometric Motif

### 3.1 The Emblem Shape
The core graphic element of the brand is the geometric emblem (`src/assets/logo-emblem.svg`):
* An asymmetrical shape: a square whose right-side corners are fully rounded into a semicircle (`M0 0H24C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48H0V0Z`).
* Rendered in pure `#0044FF`.

### 3.2 Dynamic Scroll-Driven Morphing (`.hero-blob`)
In the hero section ([`src/pages/index.astro`](file:///Users/wez/Projects/sultanowski.com/src/pages/index.astro)), an array of four `.hero-blob` elements mirrors this emblem. As the user scrolls down the project track, a JavaScript scroll listener calculates progress:

$$\text{radius} = 50\% \times (1 - \text{progress})$$

* **Top of track**: `border-top-right-radius: 50%`, `border-bottom-right-radius: 50%` (matches the emblem).
* **Bottom of track**: Morphs smoothly to `0%` (sharp rectangular block).

---

## 4. Motion Design & Accessibility (a11y)

### 4.1 Kinetic Typography & Layout Fitting
* **Dynamic Binary Fit & Slide-Based Heading Resize**: Headings with class `.fit-target` dynamically calculate `--fit-font-size`:
  - On mobile breakpoint (`< 1024px`) and on initial desktop slide (slide 0): `calcTextToLines(el, targetLines = 2, minPx = 24, maxPx = 160)` fits the headline exactly within two lines across the container width. Heading resize across slides is disabled on mobile.
  - On desktop (`>= 1024px`) for subsequent slides (slide 1+): `calcTextToWhitespace(el)` resizes the text to maximally fill the visually available whitespace on the screen (both horizontal width and vertical clearance above `.hero-desktop__main`), smoothly animated with GSAP.
  - Recalculates on viewport resize via `ResizeObserver` throttled by `requestAnimationFrame`.
* **GSAP ScrambleText**: Prepared timeline hook using `gsap.timeline()` and `ScrambleTextPlugin` for rotating action verbs and project domains.
* **Dynamic Hero Headline**: The desktop `<h1>` uses three animated slots (Action, Object, Effect) with GSAP. Every 2 seconds, exactly one slot changes according to an 18-step closed loop. Each slot has a `current` (visible) and `incoming` (absolute, hidden) element. GSAP animates `opacity` and `y` (10px) on the incoming slot, then swaps the current text. Respects `prefers-reduced-motion: reduce` by skipping animations.

### 4.2 Reduced Motion Support
The site respects user operating system preferences for reduced motion (`prefers-reduced-motion: reduce`):
* Swiper transition animation speed is collapsed from `450ms` to `0ms`.
* Blurs and translate offsets are disabled in CSS:
```css
@media (prefers-reduced-motion: reduce) {
  .hero-text-swiper .swiper-slide,
  .hero-mobile-text-swiper .swiper-slide,
  .hero-mobile-tags-swiper .swiper-slide {
    filter: none !important;
    transform: none !important;
    transition: opacity 0ms !important;
  }
}
```

### 4.3 Assistive Technology & ARIA Standards
* Carousels have `role="region"`, `aria-roledescription="carousel"`, and descriptive `aria-label` tags.
* Disabled pagination buttons receive `aria-disabled="true"` and trigger `.btn--disabled`.
* Decorative elements (dividers, duplicate emblem tracks, floating background tags) are marked with `aria-hidden="true"`.

---

## 5. Component Reference Matrix

| Component | Path | Associated Stylesheet Partial |
| :--- | :--- | :--- |
| **MainLayout** | [`src/layouts/MainLayout.astro`](file:///Users/wez/Projects/sultanowski.com/src/layouts/MainLayout.astro) | [`src/styles/layout/_container.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/layout/_container.css) |
| **Navigation** | [`src/components/Navigation.astro`](file:///Users/wez/Projects/sultanowski.com/src/components/Navigation.astro) | [`src/styles/layout/_navigation.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/layout/_navigation.css) |
| **Hero (Index)** | [`src/pages/index.astro`](file:///Users/wez/Projects/sultanowski.com/src/pages/index.astro) | [`src/styles/components/_hero.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/components/_hero.css) |
| **Hero Headline (Dynamic)** | [`src/data/heroHeadline.ts`](file:///Users/wez/Projects/sultanowski.com/src/data/heroHeadline.ts) | [`src/styles/components/_hero.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/components/_hero.css) (`.hero-headline__word`, `.hero-headline__slot`) |
| **Footer** | [`src/components/Footer.astro`](file:///Users/wez/Projects/sultanowski.com/src/components/Footer.astro) | [`src/styles/layout/_footer.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/layout/_footer.css) |
| **ContactForm** | [`src/components/ContactForm.astro`](file:///Users/wez/Projects/sultanowski.com/src/components/ContactForm.astro) | [`src/styles/components/_contact.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/components/_contact.css) |
| **RegularContactForm** | [`src/components/RegularContactForm.astro`](file:///Users/wez/Projects/sultanowski.com/src/components/RegularContactForm.astro) | [`src/styles/elements/_inputs.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/elements/_inputs.css), [`src/styles/components/_contact.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/components/_contact.css) |
| **ProjectsSlider** | [`src/components/ProjectsSlider.astro`](file:///Users/wez/Projects/sultanowski.com/src/components/ProjectsSlider.astro) | [`src/styles/components/_projects-slider.css`](file:///Users/wez/Projects/sultanowski.com/src/styles/components/_projects-slider.css) |
