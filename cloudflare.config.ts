import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "portfolio",
    compatibilityDate: "2026-12-08",
    domains: ["hirotofurugen.dev"],
    assets: {
      // Serve /blog/foo from foo.html and redirect the .html and trailing-slash forms to it.
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
    observability: {
      logs: {
        enabled: true,
        invocationLogs: true,
        persist: true,
      },
    },
  },
});
