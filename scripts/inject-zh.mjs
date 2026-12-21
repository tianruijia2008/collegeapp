// Website build step (runs in GitHub Actions before Quartz, on the CI copy only).
// Inserts the cached Chinese translation under each paragraph / bullet / heading.
// Usage: node scripts/inject-zh.mjs [vault-dir]
import fs from "node:fs";
import path from "node:path";
import core from "./zh-translate/core.js";

const { splitBlocks, CACHE_PATH } = core;
const root = path.resolve(process.argv[2] || ".");
const cacheFile = path.join(root, CACHE_PATH);
if (!fs.existsSync(cacheFile)) {
  console.log("inject-zh: no translations yet, skipping");
  process.exit(0);
}
const cache = JSON.parse(fs.readFileSync(cacheFile, "utf8"));

// HTML-escape, and escape markdown characters so the text shows literally.
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
   .replace(/[*_\[\]`~=$|\\#]/g, (c) => `&#${c.charCodeAt(0)};`)
   .replace(/\s*\n\s*/g, " ");

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") || e.name === "node_modules") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".md")) out.push(p);
  }
  return out;
}

let files = 0, blocks = 0;
for (const file of walk(root)) {
  const lines = fs.readFileSync(file, "utf8").split("\n");
  const found = splitBlocks(lines.join("\n")).filter((b) => cache[b.key] && !b.title);
  if (!found.length) continue;
  // bottom-up so earlier line numbers stay valid
  for (const b of found.reverse()) {
    const zh = esc(cache[b.key]);
    if (b.kind === "list" || b.kind === "quote") {
      lines[b.end] += ` <span class="zh">${zh}</span>`;
    } else {
      const cls = b.kind === "heading" ? "zh zh-heading" : "zh";
      lines.splice(b.end + 1, 0, "", `<p class="${cls}">${zh}</p>`, "");
    }
    blocks++;
  }
  fs.writeFileSync(file, lines.join("\n"));
  files++;
}
console.log(`inject-zh: added ${blocks} translations to ${files} notes`);
