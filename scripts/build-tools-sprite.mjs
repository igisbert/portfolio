// Merges src/assets/tools/*.svg into public/tools/sprite.svg
// as <symbol> entries. Read-only over sources; the sprite is a
// disposable, regenerable artifact. Assumes double-quoted attrs
// (true for every current icon, verified by audit).
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "src", "assets", "tools");
const outFile = path.join(root, "public", "tools", "sprite.svg");

const files = readdirSync(srcDir)
  .filter((f) => f.endsWith(".svg"))
  .sort();

function outerTag(svg, slug) {
  // Locate the real outer <svg> tag (not a prolog, doctype or comment
  // sitting before it, which a naive first-">" search would catch).
  const m = svg.match(/<svg[\s>]/);
  if (!m) throw new Error(`No outer <svg> tag in ${slug}`);
  const openStart = m.index;
  const openEnd = svg.indexOf(">", openStart);
  if (openEnd === -1) throw new Error(`Unparseable outer <svg> in ${slug}`);
  return { tag: svg.slice(openStart, openEnd + 1), openEnd };
}

function innerContent(svg, slug) {
  const { openEnd } = outerTag(svg, slug);
  const closeStart = svg.lastIndexOf("</svg>");
  if (closeStart <= openEnd) throw new Error(`Unbalanced <svg> in ${slug}`);
  // Slices inside the outer element, so a nested <svg> (opencode)
  // travels inside untouched and prologs never leak in.
  return svg.slice(openEnd + 1, closeStart);
}

function viewBoxOf(svg, slug) {
  // First the outer tag, then any nested <svg> (opencode only
  // declares it on the inner one). First viewBox found wins.
  for (const m of svg.matchAll(/<svg[\s>][^>]*?viewBox="([^"]+)"/g)) {
    return m[1];
  }
  throw new Error(`Missing viewBox in ${slug} (required for <symbol>)`);
}

// Extra namespaces declared on source outer tags (e.g. xmlns:xlink)
// are stripped with the tag, so collect them to hoist the used ones
// onto the sprite root. Otherwise strict XML parsing of the sprite
// dies with "undeclared prefix" at the first usage.
function extraNamespacesOf(svg) {
  const { tag } = outerTag(svg, "?");
  return [...tag.matchAll(/\sxmlns:([\w-]+)="([^"]+)"/g)].map((m) => ({
    prefix: m[1],
    uri: m[2],
  }));
}

// Presentation attributes on the outer <svg> act as inherited defaults
// for the whole icon (docker's blue fill, or fill="none" knockouts).
// They are stripped with the tag, so re-apply them on a wrapping <g>:
// inheritance into <use> shadow trees is only reliable from a real
// container element, not from <symbol> itself.
const HOISTED_ATTRS = [
  "fill",
  "fill-rule",
  "fill-opacity",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "color",
  "opacity",
  "clip-rule",
];

function hoistedAttrs(svg) {
  const { tag } = outerTag(svg, "?");
  return [...tag.matchAll(/\s([\w-]+)="([^"]+)"/g)]
    .filter((m) => HOISTED_ATTRS.includes(m[1]))
    .map((m) => `${m[1]}="${m[2]}"`)
    .join(" ");
}

function namespaceIds(content, slug) {
  const defined = new Set(
    [...content.matchAll(/(?<![\w:-])id="([^"]+)"/g)].map((m) => m[1]),
  );
  if (defined.size === 0) return content;
  const rename = (name) => `${slug}--${name}`;
  // Definitions (lookbehind skips data-id and friends).
  let out = content.replace(/(?<![\w:-])id="([^"]+)"/g, (full, name) =>
    defined.has(name) ? `id="${rename(name)}"` : full,
  );
  // References, only to ids defined in this same file.
  for (const name of defined) {
    const to = rename(name);
    out = out.split(`url(#${name})`).join(`url(#${to})`);
    out = out.split(`href="#${name}"`).join(`href="#${to}"`);
  }
  out = out.replace(
    /(aria-(?:labelledby|describedby)=")([^"]*)(")/g,
    (full, pre, list, post) =>
      pre +
      list
        .split(/\s+/)
        .map((n) => (defined.has(n) ? rename(n) : n))
        .join(" ") +
      post,
  );
  return out;
}

let symbols = "";
const declaredNamespaces = new Map();
for (const file of files) {
  const slug = file.replace(/\.svg$/, "");
  const raw = readFileSync(path.join(srcDir, file), "utf8");
  const vb = viewBoxOf(raw, slug);
  for (const { prefix, uri } of extraNamespacesOf(raw)) {
    if (!declaredNamespaces.has(prefix)) declaredNamespaces.set(prefix, uri);
  }
  const body = namespaceIds(innerContent(raw, slug), slug);
  const hoisted = hoistedAttrs(raw);
  const inner = hoisted ? `<g ${hoisted}>${body}</g>` : body;
  symbols += `  <symbol id="${slug}" viewBox="${vb}">${inner}</symbol>\n`;
}

// Hoist only namespaces actually referenced in symbol bodies.
let rootNamespaces = `xmlns="http://www.w3.org/2000/svg"`;
for (const [prefix, uri] of declaredNamespaces) {
  const used = new RegExp(`(?:[\\s{;]|^)${prefix}:`).test(symbols);
  if (used) rootNamespaces += ` xmlns:${prefix}="${uri}"`;
}

mkdirSync(path.dirname(outFile), { recursive: true });
writeFileSync(
  outFile,
  `<svg ${rootNamespaces}>\n<!-- Generated by scripts/build-tools-sprite.mjs. Do not edit by hand. -->\n${symbols}</svg>\n`,
  "utf8",
);
console.log(`${files.length} icons -> ${files.length} symbols (${outFile})`);
