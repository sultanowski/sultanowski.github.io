---
name: itcss-bem-refactor
description: >-
  Refactors raw Tailwind utility classes in Astro/HTML codebases into a modular
  ITCSS architecture with strict BEM classes using Tailwind's @apply. Use when
  organizing stylesheets into elements, layout, and components partials, extracting
  inline styles from templates into modular CSS, or maintaining DESIGN.md as a
  living component blueprint index.
---

# ITCSS & BEM Refactor Workflow for Astro + Tailwind

This skill guides you through refactoring messy, inline Tailwind utility classes into a clean, scalable **ITCSS (Inverted Triangle CSS)** architecture using **pure BEM classes** backed by Tailwind's `@apply` directive. It also maintains `DESIGN.md` as a living component index and blueprint for the codebase.

---

## 1. When to Use This Skill

Activate this skill when:
- Converting raw Tailwind utility strings in Astro components into clean, semantic BEM class names.
- Extracting inline scoped `<style>` blocks into modular CSS partials.
- Structuring or adding modular style partials (e.g., `_inputs.css`, `_buttons.css`, `_hero.css`).
- Updating or expanding `DESIGN.md` to map new components and sections.
- Creating a new page section or feature component using established BEM and `@apply` conventions.

---

## 2. Architecture & File Structure

The stylesheet directory follows an ITCSS hierarchy inside `src/styles/`:

```text
src/styles/
├── global.css                 # Master manifest: imports Tailwind, theme tokens, and partials in cascade order
├── elements/                  # Base HTML tags, buttons, form controls, badges (reusable micro-atoms)
│   ├── _buttons.css           # .btn, .btn--primary, .btn--outline, .btn--small, .btn--disabled
│   ├── _inputs.css            # .form-group, .input__label, .input__control, .input__control--error
│   └── _badges.css            # .badge, .badge--tag, .badge--wip
├── layout/                    # Layout scaffolding, headers, footers, containers
│   ├── _container.css         # .fluid-container, .site-wrapper
│   ├── _navigation.css        # .site-header, .site-header__backdrop, .nav-brand, .site-nav
│   └── _footer.css            # .site-footer, .site-footer__contacts, .site-footer__social, .emblem-track
└── components/                # Feature sections & interactive UI blocks
    ├── _hero.css              # .hero-desktop, .hero-mobile, .hero__heading, .hero-slide
    └── _projects-slider.css   # .projects-slider, .projects-slider__main, .projects-slider__meta
```

---

## 3. Step-by-Step Refactoring Procedure

### Step 1: Codebase & Style Inspection
1. Read `src/styles/global.css` and `DESIGN.md` to understand design tokens, color palette, fluid scales (`fl-*`), and theme variables.
2. Inspect target `.astro` templates to inventory:
   - Repeated UI patterns (buttons, badges, inputs, cards).
   - Layout scaffolding (containers, sticky headers, footers).
   - Inline scoped `<style>` blocks (Swiper overrides, animations, transitions).

### Step 2: Create or Update Modular Partials
1. Place atomic elements in `src/styles/elements/`:
   - Start file with a banner comment:
     ```css
     /* ==========================================================================
        Elements: Buttons
        ========================================================================== */
     ```
   - Use standard BEM naming with native modifier nesting via `&[class*='--modifier']`:
     ```css
     .btn {
       @apply inline-flex items-center justify-center font-mono font-medium transition-colors cursor-pointer text-sm;

       &[class*="--primary"] {
         @apply bg-blue-600 text-white hover:bg-blue-700 px-4 py-2;
       }

       &[class*="--outline"] {
         @apply border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-4 py-2;
       }

       &[class*="--small"] {
         @apply px-3 py-1.5 text-xs;
       }

       &[class*="--disabled"],
       &[aria-disabled="true"] {
         @apply opacity-40 cursor-not-allowed pointer-events-none;
       }
     }
     ```
2. Place structural sections in `src/styles/layout/` (e.g. `_navigation.css`, `_footer.css`).
3. Place complex features in `src/styles/components/` (e.g. `_hero.css`, `_contact.css`). Include animations, media queries (`prefers-reduced-motion`), and third-party overrides (e.g. Swiper) directly in the component partial.

### Step 3: Register in Master Manifest (`src/styles/global.css`)
Ensure every partial is imported in strict cascade order directly after Tailwind and `@theme`:
```css
/* 1. Elements */
@import "./elements/_buttons.css";
@import "./elements/_inputs.css";
@import "./elements/_badges.css";

/* 2. Layout */
@import "./layout/_container.css";
@import "./layout/_navigation.css";
@import "./layout/_footer.css";

/* 3. Components */
@import "./components/_hero.css";
@import "./components/_projects-slider.css";
```

### Step 4: Refactor Astro Component Markup
1. Replace long Tailwind class lists with clean BEM classes in the template markup:
   * **Before**:
     ```html
     <button type="button" class="font-mono px-3 py-1.5 border border-blue-600 text-blue-600 text-xs font-medium hover:bg-blue-600 hover:text-white transition-colors cursor-pointer">
       Poprzedni
     </button>
     ```
   * **After**:
     ```html
     <button type="button" class="btn btn--outline btn--small">
       Poprzedni
     </button>
     ```
2. Remove the component's inline scoped `<style>` block if all styles have been transferred to the partial.
3. Preserve JavaScript query selectors and data attributes (`data-hero-heading`, `.fit-target`, `.hero-text-swiper`, etc.).

### Step 5: Verify the Build
Run the project build to ensure zero unknown utilities or CSS syntax errors:
```bash
ASTRO_TELEMETRY_DISABLED=1 ./node_modules/.bin/astro build
```

### Step 6: Synchronize `DESIGN.md`
Update `DESIGN.md` to reflect newly added partials and BEM classes:
1. Update the **File Mapping Index** table so team members know where the new styles live.
2. Update the **Component Reference Matrix** at the bottom.

---

## 4. Recipe: Creating a New Section

Whenever adding a new section (e.g. `Services` or `Contact`):

1. **Create CSS Partial** `src/styles/components/_<section-name>.css`:
   ```css
   /* ==========================================================================
      Components: Services Section
      ========================================================================== */

   .services {
     @apply fl-py-12/24;
   }

   .services__header {
     @apply flex flex-col gap-3 mb-10 max-w-xl;
   }

   .services__title {
     @apply fl-text-2xl/4xl font-semibold text-blue-800;
   }

   .services__grid {
     @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6;
   }

   .service-card {
     @apply bg-white border border-blue-200/60 p-6 flex flex-col gap-4;
   }

   .service-card__title {
     @apply text-xl font-semibold text-blue-800;
   }

   .service-card__description {
     @apply text-sm/relaxed opacity-90;
   }
   ```
2. **Register in `src/styles/global.css`**:
   ```css
   @import "./components/_services.css";
   ```
3. **Create the Astro Component** `src/components/Services.astro`:
   ```astro
   ---
   interface ServiceItem {
     title: string;
     description: string;
   }

   interface Props {
     services: ServiceItem[];
   }

   const { services } = Astro.props;
   ---

   <section id="services" class="fluid-container services" aria-labelledby="services-title">
     <div class="services__header">
       <h2 id="services-title" class="services__title">Nasze Usługi</h2>
     </div>
     <div class="services__grid">
       {services.map((item) => (
         <article class="service-card">
           <h3 class="service-card__title">{item.title}</h3>
           <p class="service-card__description">{item.description}</p>
         </article>
       ))}
     </div>
   </section>
   ```
4. **Run `astro build` to verify**.

---

## 5. Gotchas & Best Practices in Tailwind v4

* **Negative Fluid Margins**: In Tailwind v4, negative custom plugin utilities like `-fl-mt-12/40` will fail inside `@apply`. Use bracket syntax instead: `@apply fl-mt-[-3rem]/[-10rem];`.
* **Theme Tokens**: Use CSS custom property accessors `text-(--font-color)` rather than arbitrary bracket syntax.
* **Reduced Motion**: Always include `@media (prefers-reduced-motion: reduce)` in component partials when defining animations or blur transitions.
* **Component-Scoped `<style>` Elimination**: Keep styles centralized in `src/styles/` rather than fragmented across Astro `<style scoped>` blocks to prevent duplicate bundle emissions and maintain single-source-of-truth stylesheets.
