/* Rename a gallery photo everywhere in one step.
     npm run rename-photo -- <old-stem> <new-stem> [--dry]
   A "stem" is the file name without the size and extension: for birthdays-women-50th-pink-brushstrokes-800.webp it is
   birthdays-women-50th-pink-brushstrokes. This renames the five size files (360, 480, 640, 800, 980), updates every
   quoted use of the stem in scripts/site-data.mjs (photo entry, category cover, hero photo), rebuilds the pages,
   and warns about any other file that still mentions the old name. The photo's group and sub are NOT derived from the name. */
import { readFile, writeFile, rename, access, readdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const GALLERY = path.join(ROOT, "assets/images/gallery");
const WIDTHS = [360, 480, 640, 800, 980];
const [oldStem, newStem] = process.argv
  .slice(2)
  .filter((a) => !a.startsWith("--"));
const dry = process.argv.includes("--dry");
const fail = (msg) => {
  console.error(`Stopped: ${msg}`);
  process.exit(1);
};

if (!oldStem || !newStem)
  fail("usage: npm run rename-photo -- <old-stem> <new-stem> [--dry]");
if (!/^[a-z0-9][a-z0-9-]*$/.test(newStem))
  fail("use only lowercase letters, numbers and hyphens in the new name");
const exists = (f) =>
  access(f).then(
    () => true,
    () => false,
  );
for (const w of WIDTHS) {
  if (!(await exists(path.join(GALLERY, `${oldStem}-${w}.webp`))))
    fail(`missing file ${oldStem}-${w}.webp in assets/images/gallery`);
  if (await exists(path.join(GALLERY, `${newStem}-${w}.webp`)))
    fail(`${newStem}-${w}.webp already exists`);
}

const dataPath = path.join(ROOT, "scripts/site-data.mjs");
const data = await readFile(dataPath, "utf8");
const quoted = new RegExp(`'${oldStem}'`, "g");
const uses = (data.match(quoted) || []).length;
console.log(
  `${dry ? "[dry run] would rename" : "Renaming"} ${WIDTHS.length} files and update ${uses} reference(s) in scripts/site-data.mjs`,
);
if (!uses)
  console.log(
    "Note: this stem is not used in site-data.mjs yet, so only the files are renamed.",
  );
if (dry) process.exit(0);

for (const w of WIDTHS)
  await rename(
    path.join(GALLERY, `${oldStem}-${w}.webp`),
    path.join(GALLERY, `${newStem}-${w}.webp`),
  );
await writeFile(dataPath, data.replace(quoted, `'${newStem}'`));
execFileSync("node", [path.join(ROOT, "scripts/build-site.mjs")], {
  stdio: "ignore",
});
console.log("Pages rebuilt.");

/* Any leftover mention of the old name (hand-written pages, other scripts)? */
const leftovers = [];
for (const dir of [".", "nakuru", "nyeri", "js", "scripts"]) {
  for (const f of await readdir(path.join(ROOT, dir)).catch(() => [])) {
    if (
      !/\.(html|js|mjs|css|md)$/.test(f) ||
      f === "rename-photo.mjs" ||
      f === "site.min.css"
    )
      continue;
    const text = await readFile(path.join(ROOT, dir, f), "utf8");
    if (text.includes(oldStem))
      leftovers.push(`${dir === "." ? "" : `${dir}/`}${f}`);
  }
}
console.log(
  leftovers.length
    ? `Still mentions "${oldStem}": ${leftovers.join(", ")} (edit by hand if it should change)`
    : "No other file mentions the old name.",
);
