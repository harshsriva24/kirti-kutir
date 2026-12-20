/**
 * Run after `next build` when the site is served from a sub-path (GitHub Pages).
 * Next prefixes its own files with basePath, but not the hand-written "/media/..." and
 * "/logo.svg" addresses, so this adds the prefix to them in the built files.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const base = process.env.PAGES_BASE_PATH || "";
if (!base) process.exit(0);

const ADDRESS = /(?<![A-Za-z0-9_\-/.])\/(media\/|logo\.svg)/g;
let changed = 0;
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) walk(file);
    else if (/\.(html|js|css|txt|json|xml|webmanifest)$/.test(name)) {
      const before = readFileSync(file, "utf8");
      const after = before.replace(ADDRESS, `${base}/$1`);
      if (after !== before) { writeFileSync(file, after); changed++; }
    }
  }
})("out");
console.log(`pages-paths: added ${base} in ${changed} files`);
