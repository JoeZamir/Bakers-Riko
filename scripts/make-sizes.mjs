/* Turn one photo into the five WebP sizes the gallery expects.
     npm run make-sizes -- path/to/photo.jpg new-stem [--contain]
   Writes assets/images/gallery/<new-stem>-{360,480,640,800,980}.webp, cropped to the gallery's 4:5 frame (980 x 1232).
   --contain keeps the whole photo and pads it with the cream frame colour instead of cropping.
   Then add one entry for the stem in scripts/site-data.mjs and run npm run build. */
import path from 'node:path';
import { access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets/images/gallery');
const WIDTHS = [360, 480, 640, 800, 980];
const RATIO = 1232 / 980;
const [input, stem] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const contain = process.argv.includes('--contain');
const fail = (m) => { console.error(`Stopped: ${m}`); process.exit(1); };

if (!input || !stem) fail('usage: npm run make-sizes -- path/to/photo.jpg new-stem [--contain]');
if (!/^[a-z0-9][a-z0-9-]*$/.test(stem)) fail('use only lowercase letters, numbers and hyphens in the stem');
await access(input).catch(() => fail(`cannot read ${input}`));
await access(path.join(OUT, `${stem}-980.webp`)).then(() => fail(`${stem} already exists in assets/images/gallery`), () => {});

for (const w of WIDTHS) {
    const h = Math.round(w * RATIO);
    await sharp(input).rotate()
        .resize(w, h, contain ? { fit: 'contain', background: '#fdfaf3' } : { fit: 'cover', position: 'attention' })
        .webp({ quality: 74 })
        .toFile(path.join(OUT, `${stem}-${w}.webp`));
}
console.log(`Wrote ${WIDTHS.length} files for "${stem}". Next: add an entry in scripts/site-data.mjs (stem, group, sub, title, alt, desc), then npm run build.`);
