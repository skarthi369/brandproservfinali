// @lovable.dev/vite-tanstack-config already includes:
// - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only),
//   componentTagger, VITE_* env injection, @ path alias, React/TanStack dedupe,
//   error logger plugins, sandbox detection.
// Do NOT add them manually or you’ll get duplicate plugin errors.

import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts
    // This is your SSR entry point.
    server: { entry: "server" },
  },

  // ✅ You can safely add extra Vite options here
  vite: {
    resolve: {
      // Vite now supports tsconfig paths natively
      tsconfigPaths: true,
    },
    build: {
      // Example: generate sourcemaps for debugging
      sourcemap: true,
    },
    server: {
      // Example: custom port if needed
      port: 5173,
      strictPort: true,
    },
  },
});
