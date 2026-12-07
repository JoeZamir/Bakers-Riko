/* Find where a CSS class, id or custom property lives across the source files.
     npm run find -- cat-card          (class, with or without the dot)
     npm run find -- "#order"          (id)
     npm run find -- --s-4             (custom property: where it is defined and where it is used)
   Prints file:line, the media query it sits in, and the first declarations. Also shows which pages, scripts or build files use the class.
   Reads the source files in css/ (not site.min.css), in the order main.css imports them (later files win ties). */
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const query = process.argv[2];
if (!query) {
  console.log("Usage: npm run find -- <class | #id | --custom-property>");
  process.exit(0);
}

const order = [
  ...(await readFile(path.join(ROOT, "css/main.css"), "utf8")).matchAll(
    /@import "\.\/([\w-]+)\.css"/g,
  ),
].map((m) => m[1]);
const isVar = query.startsWith("--");
const isId = query.startsWith("#");
const name = query.replace(/^[.#]/, "");
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const selectorRe = new RegExp(
  `${isId ? "#" : "\\."}${escapeRe(name)}(?![\\w-])`,
);
const varRe = new RegExp(`${escapeRe(query)}(?![\\w-])`);

let hits = 0;
for (const file of order) {
  const lines = (
    await readFile(path.join(ROOT, `css/${file}.css`), "utf8")
  ).split("\n");
  const media = []; // [{depth, text}]
  let depth = 0;
  lines.forEach((raw, i) => {
    const code = raw.replace(/\/\*.*?\*\//g, "");
    const at = code.match(/^\s*@media\s*([^{]*)\{/);
    if (at) media.push({ depth, text: at[1].trim() });
    const isRule = code.includes("{") && !code.trim().startsWith("@");
    const selector = isRule ? code.split("{")[0] : "";
    const match = isVar
      ? varRe.test(code)
      : isRule && selectorRe.test(selector);
    if (match) {
      hits += 1;
      const ctx = media.length
        ? `  @media ${media[media.length - 1].text}`
        : "";
      const body = isRule
        ? code
            .slice(code.indexOf("{") + 1)
            .replace(/\}.*$/, "")
            .trim()
            .slice(0, 90)
        : code.trim().slice(0, 90);
      console.log(
        `css/${file}.css:${i + 1}${ctx}\n    ${isRule ? selector.trim() : "(declaration)"}  ${body}`,
      );
    }
    depth +=
      (code.match(/\{/g) || []).length - (code.match(/\}/g) || []).length;
    while (media.length && depth <= media[media.length - 1].depth) media.pop();
  });
}
if (!hits) console.log(`No CSS rules found for "${query}".`);

if (!isVar) {
  const dirs = [".", "nakuru", "nyeri", "js", "scripts"];
  const used = [];
  for (const d of dirs) {
    for (const f of await readdir(path.join(ROOT, d)).catch(() => [])) {
      if (!/\.(html|js|mjs)$/.test(f) || f === "site.min.js") continue;
      const text = await readFile(path.join(ROOT, d, f), "utf8");
      const word = `(?<![\\w-])${escapeRe(name)}(?![\\w-])`;
      // HTML: only real class="" / id="" attributes. Scripts: the name written as .name, #name or a quoted token.
      const re = f.endsWith(".html")
        ? new RegExp(`${isId ? "id" : "class"}="[^"]*${word}[^"]*"`, "g")
        : new RegExp(`[.#'"\\s\`]${word}`, "g");
      const n = (text.match(re) || []).length;
      if (n) used.push(`${d === "." ? "" : `${d}/`}${f} (${n})`);
    }
  }
  console.log(
    `\nUsed in: ${used.length ? used.join(", ") : "nowhere (safe to delete the CSS)"}`,
  );
}
