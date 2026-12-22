import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

import { detailedCaseStudies } from "./src/content/case-studies.ts";
import { securityHeaders } from "./security-headers.ts";

export default defineConfig(({ command }) => ({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // Slug pages are only linked from /work cards that have detail, but
        // list them explicitly so a missing link can't silently drop a page.
      },
      pages: [
        { path: "/" },
        { path: "/work" },
        { path: "/process" },
        { path: "/contact" },
        ...detailedCaseStudies.map((s) => ({ path: `/work/${s.slug}` })),
      ],
    }),
    nitro({
      // Dev gets no CSP: Vite's HMR and React Refresh need inline/eval/ws.
      routeRules:
        command === "build" ? { "/**": { headers: securityHeaders } } : {},
    }),
    viteReact(),
  ],
}));
