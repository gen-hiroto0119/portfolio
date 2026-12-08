import cloudflare from "@astrojs/cloudflare";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://hirotofurugen.dev",
  trailingSlash: "never",
  // Inline the small stylesheet so it does not block the first render.
  build: { format: "file", inlineStylesheets: "always" },
  // Token colors come from the site's --syntax-* properties in portfolio.css.
  markdown: { shikiConfig: { theme: "css-variables" } },
  // cf deploy needs the adapter's build output. Every page is prerendered, so
  // prerender in Node (resvg is a native module) and add no runtime bindings.
  adapter: cloudflare({ prerenderEnvironment: "node", imageService: "compile" }),
  session: false,
});
