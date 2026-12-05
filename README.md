# sultanowski.com

A bilingual portfolio website for UI/UX design and full-stack development, built with Astro. The project also includes a separate Cloudflare Worker for the contact form API.

> Release: **2.0.0**

## Requirements

- Node.js `>=22.12.0`
- pnpm `12.16.1` (the version pinned by the project)
- [devenv](https://devenv.sh/) and Nix, if using the supplied development environment

## Getting started

### With devenv

From the project root, enter the development environment and install the site dependencies:

```sh
devenv shell
pnpm install
pnpm dev
```

The devenv environment provides Node.js 22, pnpm, and Wrangler. `pnpm dev` starts the Astro development server; use the local URL printed in the terminal.

### Without devenv

Install Node.js `>=22.12.0` and pnpm `12.16.1`, then run from the project root:

```sh
pnpm install
pnpm dev
```

### Site commands

Run these from the project root:

```sh
pnpm dev       # Start the Astro development server
pnpm build     # Build the production site into dist/
pnpm preview   # Preview the production build locally
```

### Contact API worker

The Cloudflare Worker is a separate pnpm package with its own dependencies. Install and start it from its directory:

```sh
cd cloudflare-worker
pnpm install
pnpm dev
```

Deploy the worker with `pnpm deploy` from `cloudflare-worker` after configuring the required Cloudflare and Resend settings for your environment.

## Project structure

```text
.
├── cloudflare-worker/
│   └── src/
├── public/
│   └── assets/
│       └── files/
└── src/
    ├── assets/
    │   └── images/
    ├── components/
    │   ├── layout/
    │   └── ui/
    ├── data/
    ├── layouts/
    ├── pages/
    │   └── en/
    ├── scripts/
    ├── styles/
    │   ├── components/
    │   ├── elements/
    │   └── layout/
    └── types/
```

## Tech stack

- **Site:** Astro 7, Vite, and Tailwind CSS 4.
- **Animation and interactive UI:** GSAP and Swiper.
- **Fonts and image processing:** Fontsource variable fonts and Sharp.
- **Localization:** Polish (default, without a locale prefix) and English routes configured in Astro.
- **Contact API:** Cloudflare Workers, Wrangler, TypeScript, and Resend.
- **Package management and development environment:** pnpm with separate manifests and lockfiles for the site and worker; optional Nix devenv for local tooling.
