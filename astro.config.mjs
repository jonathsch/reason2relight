// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";

// Served from https://jonathsch.github.io/reason2relight/ (GitHub Pages project site).
export default defineConfig({
  site: "https://jonathsch.github.io",
  base: "/reason2relight",
  integrations: [mdx(), icon()],
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
