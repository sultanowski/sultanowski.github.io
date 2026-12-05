// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://www.sultanowski.com",
  i18n: {
    defaultLocale: "pl",
    locales: ["pl", "en"],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "pl",
        locales: {
          pl: "pl-PL",
          en: "en",
        },
      },
      filter: (page) => {
        const path = new URL(page).pathname;
        return ![
          "/404",
          "/en/404",
          "/styleguide",
          "/devlog",
          "/en/devlog",
        ].includes(path.replace(/\/$/, "") || "/");
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
