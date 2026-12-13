import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { metadata, pages } from "../src/data/metadata.js";

// Keep the Vite shell and hashed assets, but serve usable metadata before JS runs.
const shell = readFileSync("dist/index.html", "utf8");
const marker = "<title>Sarthak Chaudhari | Portfolio</title>";
if (!shell.includes(marker)) throw new Error("Missing metadata placeholder in index.html");

function escape(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// Direct visits should discover the listing and detail chunks alongside the entry.
// Follow only static imports so other routes and unopened dialogs remain deferred.
const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
function projectPreloads(path) {
  const files = new Set();
  function include(key) {
    const chunk = manifest[key];
    if (chunk.isEntry || files.has(chunk.file)) return;
    files.add(chunk.file);
    chunk.imports?.forEach(include);
  }
  const detail = path.startsWith("/projects/");
  if (path === "/projects" || detail) include("src/components/Projects.jsx");
  if (detail) include("src/components/ProjectDetailModal.jsx");
  return Array.from(files, file => `<link rel="modulepreload" crossorigin href="/${file}">`);
}

for (const path of [...pages.keys(), "/404"]) {
  const { title, tags, schema } = metadata(path);
  const head = [`<title>${escape(title)}</title>`, ...projectPreloads(path)];
  for (const tag of tags) {
    const attrs = Object.entries(tag).map(([key, value]) => `${key}="${escape(value)}"`).join(" ");
    head.push(`<${tag.rel ? "link" : "meta"} data-route ${attrs}>`);
  }
  if (schema) head.push(`<script data-route type="application/ld+json">${schema.replaceAll("<", "\\u003c")}</script>`);
  const file = `dist${path === "/" ? "/index" : path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, shell.replace(marker, () => head.join("\n    ")));
}

const urls = Array.from(pages.keys(), path => `  <url><loc>${escape(metadata(path).canonical)}</loc></url>`);
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`);
writeFileSync("dist/robots.txt", `User-agent: *
Allow: /
Sitemap: ${metadata("/").canonical}sitemap.xml
`);
