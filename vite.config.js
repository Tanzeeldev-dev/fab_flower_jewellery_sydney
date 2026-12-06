import base44 from "@base44/vite-plugin";
import { readFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";

import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { nitro } from "nitro/vite";

// Every runtime dependency is bundled at startup, for the browser and the SSR worker: one first imported
// mid-session makes Vite re-bundle, and a page rendered meanwhile on the server loads a second React.
// Not listed: React itself, the TanStack Start/Router framework (its plugin bundles it) and build-time plugins.
const NOT_PREBUNDLED = new Set([
  "react",
  "react-dom",
  "@base44/vite-plugin",
  "@tanstack/react-start",
  "@tanstack/react-router",
  "@tanstack/react-router-ssr-query",
  "tailwindcss-animate",
  "nitro",
]);
const { dependencies } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
// The SDK's realtime transports: not direct dependencies, but app code importing one would otherwise be a new one.
const SDK_TRANSPORTS = ["partysocket", "socket.io-client"];
const PREBUNDLE = [
  ...Object.keys(dependencies).filter((name) => !NOT_PREBUNDLED.has(name)),
  ...SDK_TRANSPORTS,
];
// In dev the browser otherwise fetches the router as ~100 separate files after the load event, delaying hydration
// by seconds behind the preview proxy. Browser only, and every browser entry point of the router, so one copy loads
// (templates/tests/tanstack-dev-router checks it).
const BROWSER_PREBUNDLE = [
  "@tanstack/react-router",
  "@tanstack/react-router/ssr/client",
  "@tanstack/router-core",
  "@tanstack/router-core/isServer",
  "@tanstack/router-core/ssr/client",
  "@tanstack/router-core/scroll-restoration-script",
  "@tanstack/history",
  "@tanstack/start-fn-stubs",
  "seroval",
  "seroval-plugins/web",
  "cookie-es",
];

const isVercel = Boolean(process.env.VERCEL);

/** Stub Base44 virtual modules when the Base44 Vite plugin is not loaded (Vercel). */
function base44Stubs() {
  const stubs = {
    "base44:document": "export function Base44Scripts() { return null; }\n",
    "base44:runtime":
      "export const secrets = { get: async () => undefined };\nexport default {};\n",
    "cloudflare:workers":
      "export const env = {};\nexport const waitUntil = () => {};\n",
  };
  return {
    name: "base44-stubs",
    resolveId(id) {
      if (stubs[id]) return id;
      return null;
    },
    load(id) {
      if (stubs[id]) return stubs[id];
      return null;
    },
  };
}

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  optimizeDeps: { include: [...PREBUNDLE, ...BROWSER_PREBUNDLE] },
  environments: {
    ssr: {
      optimizeDeps: { include: PREBUNDLE },
      // Source maps for the Worker only, never served: they let Base44 point an error's stack at the app's own
      // files. Without the sources, so the app's code isn't copied into them. The browser build gets none.
      build: { sourcemap: true, rolldownOptions: { output: { sourcemapExcludeSources: true } } },
    },
  },
  plugins: [
    // Local / Base44: Cloudflare Worker runtime.
    // Vercel: Nitro (vercel preset auto-applied during Vercel builds).
    ...(isVercel
      ? [base44Stubs(), tanstackStart({ srcDirectory: "src" }), nitro(), react()]
      : [
          base44({
            hmrNotifier: true,
            navigationNotifier: true,
            analyticsTracker: true,
            visualEditAgent: true,
          }),
          // No inspector: a restarted dev server would race the old one for port 9229 and crash.
          cloudflare({ viteEnvironment: { name: "ssr" }, inspectorPort: false }),
          tanstackStart({ srcDirectory: "src" }),
          react(),
        ]),
  ],
});
