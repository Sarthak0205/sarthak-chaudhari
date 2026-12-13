import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { pages } from "./src/data/metadata.js";

export default defineConfig(({ isPreview }) => ({
  build: { manifest: true },
  appType: isPreview ? "mpa" : "spa",
  plugins: [
    react(),
    {
      name: "preview-portfolio-404",
      configurePreviewServer(server) {
        const { root, build } = server.config;
        const missing = readFileSync(resolve(root, build.outDir, "404.html"));
        // Run after static assets and extensionless HTML paths are resolved.
        const html = new Set(Array.from(pages.keys(), path => path === "/" ? "/index.html" : path + ".html"));
        return () => server.middlewares.use((request, response, next) => {
          if (html.has(request.url)) return next();
          response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
          response.end(missing);
        });
      },
    },
  ],
}));
