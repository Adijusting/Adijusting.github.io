import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { siteUrl } from "./src/data/siteMeta";

/** Serve and build under the same path the canonical URLs point at ("/" for the user site). */
const base = new URL(siteUrl).pathname;

/** The page is a static shell, so it needs the origin at build time; keep it in one place. */
const siteUrlPlugin: Plugin = {
  name: "site-url",
  transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", siteUrl),
};

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), siteUrlPlugin],
  server: {
    host: "127.0.0.1",
  },
});
