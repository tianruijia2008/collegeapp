// Shared by the Obsidian plugin and the website build (scripts/inject-zh.mjs).
// Splits a markdown note into translation units: headings, paragraphs,
// list items and blockquotes. Line numbers are 0-based and inclusive.

const LIST_RE = /^(\s*)([-*+]|\d+[.)])\s+(\[.\]\s+)?/;
const HEADING_RE = /^#{1,6}\s+/;
const QUOTE_RE = /^\s*>\s?/;
const FENCE_RE = /^\s*(```|~~~)/;
const HR_RE = /^\s*([-*_])(\s*\1){2,}\s*$/;
const SKIP_RE = /^\s*(\||<|!\[\[|%%|\$\$|\^[\w-]+\s*$)/;

function splitBlocks(text) {
  const lines = text.split("\n");
  const blocks = [];
  let i = 0;

  // frontmatter
  if (lines[0] === "---") {
    const end = lines.indexOf("---", 1);
    if (end > 0) i = end + 1;
  }

  let cur = null; // open paragraph / quote / list item
  const close = () => {
    if (cur) blocks.push(cur);
    cur = null;
  };

  for (; i < lines.length; i++) {
    const line = lines[i];

    if (FENCE_RE.test(line)) {
      close();
      const fence = line.trim().slice(0, 3);
      i++;
      while (i < lines.length && !lines[i].trim().startsWith(fence)) i++;
      continue;
    }
    if (!line.trim()) { close(); continue; }
    if (HR_RE.test(line) || SKIP_RE.test(line)) { close(); continue; }

    if (HEADING_RE.test(line)) {
      close();
      blocks.push({ kind: "heading", start: i, end: i, lines: [line] });
      continue;
    }
    if (LIST_RE.test(line)) {
      close();
      cur = { kind: "list", start: i, end: i, lines: [line] };
      continue;
    }
    if (QUOTE_RE.test(line)) {
      const inner = line.replace(QUOTE_RE, "");
      if (!inner.trim()) { close(); continue; }
      const title = /^\[!\w+\]/.test(inner);
      if (!cur || cur.kind !== "quote" || title || LIST_RE.test(inner) || cur.title) {
        close();
        cur = { kind: "quote", start: i, end: i, lines: [], title };
      }
      cur.lines.push(line); cur.end = i;
      continue;
    }
    // plain text line: continues a paragraph or an indented list item
    if (cur && (cur.kind === "para" || (cur.kind === "list" && /^\s+/.test(line)))) {
      cur.lines.push(line); cur.end = i;
      continue;
    }
    close();
    cur = { kind: "para", start: i, end: i, lines: [line] };
  }
  close();

  const out = [];
  for (const b of blocks) {
    const src = b.lines
      .map((l) => l.replace(QUOTE_RE, "").replace(/^\[!\w+\][-+]?\s*/, "").replace(HEADING_RE, "").replace(LIST_RE, "").trim())
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
    if (!needsTranslation(src)) continue;
    out.push({ kind: b.kind, start: b.start, end: b.end, title: !!b.title, src, key: blockKey(src) });
  }
  return out;
}

function needsTranslation(s) {
  const latin = (s.match(/[A-Za-z]/g) || []).length;
  const cjk = (s.match(/[\u3400-\u9fff]/g) || []).length;
  return latin >= 2 && latin > cjk;
}

// cyrb53: small, stable string hash (same result in Obsidian and Node)
function blockKey(str) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

const CACHE_PATH = ".translations/zh.json";

module.exports = { splitBlocks, blockKey, CACHE_PATH };
