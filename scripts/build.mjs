#!/usr/bin/env node
/*
|--------------------------------------------------------------------------
| Build the site
|--------------------------------------------------------------------------
|
|   node scripts/build.mjs   Rebuild every page from src/site/
|
| The year/month on the pages are placeholders ({{YEAR}}, {{MONTH_YEAR}})
| that the Worker fills in from the real clock on each request.
|
| Writes the English and French HTML pages, 404.html and sitemap.xml into
| public/. styles.css, script.js, robots.txt and the images in public/ are
| edited by hand and left alone. No dependencies: plain Node 18+.
|
*/

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const CONFIG_PATH = path.join(ROOT, "src/site/config.mjs");

async function fileHash(relativePath) {
  const content = await readFile(path.join(PUBLIC_DIR, relativePath));
  return createHash("sha256").update(content).digest("hex").slice(0, 10);
}

const { default: config } = await import(pathToFileURL(CONFIG_PATH).href);
const { renderSite } = await import(pathToFileURL(path.join(ROOT, "src/site/render.mjs")).href);

const files = renderSite({
  config,
  buildDate: new Date(),
  assets: {
    css: await fileHash("styles.css"),
    js: await fileHash("script.js")
  }
});

for (const { file, content } of files) {
  const target = path.join(PUBLIC_DIR, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content);
  console.log(`  wrote public/${file}`);
}

console.log(`Built ${files.length} files.`);
