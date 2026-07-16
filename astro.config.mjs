// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Update `site` to the final production domain before deploying so that
// canonical URLs, sitemap and Open Graph tags resolve correctly.
export default defineConfig({
  site: "https://patelpublic.com",
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
