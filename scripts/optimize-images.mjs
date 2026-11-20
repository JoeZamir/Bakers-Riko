/**
 * Image optimiser for the gallery.
 *
 * 1. Put the client's photos in folders named after the gallery slug:
 *      incoming/weddings/*.jpg
 *      incoming/birthdays-women/*.jpg   (also birthdays-men, birthdays-girls, birthdays-boys)
 *      incoming/baby-showers  incoming/milestones  incoming/treats  incoming/custom
 * 2. npm install          (once)
 * 3. npm run images:dry   (preview which photos win, nothing is written)
 *    npm run images       (writes assets/images/gallery/<slug>-<n>-{480,800,1200}.webp)
 *
 * What it does for each folder:
 *   - groups near-duplicate photos of the same cake (perceptual hash)
 *   - keeps the best one of each group: sharpest, then highest resolution
 *   - keeps the top --max cakes (default 4, the number the gallery pages expect)
 *   - crops to 4:5 (cakes 1 and 4) or 1:1 (cakes 2 and 3) so the page layout never shifts
 *   - resizes to 480, 800 and 1200 px wide and saves as WebP with metadata removed
 * A report is written to incoming/report.json so you can see what was dropped and why.
 *
 * Options: --max 4   --quality 78   --dry-run   --in incoming   --out assets/images/gallery
 */
import { readdir, mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
    const i = args.indexOf(`--${name}`);
    return i === -1 ? fallback : args[i + 1];
};
const DRY = args.includes('--dry-run');
const IN_DIR = opt('in', 'incoming');
const OUT_DIR = opt('out', 'assets/images/gallery');
const MAX = Number(opt('max', 4));
const QUALITY = Number(opt('quality', 78));
const WIDTHS = [480, 800, 1200];
const DUPLICATE_DISTANCE = 10; // out of 64 bits; lower = stricter
const EXT = /\.(jpe?g|png|webp|avif|tiff?)$/i;

/** 9x8 grayscale difference hash: same cake, different crop or exposure, similar hash */
async function dHash(file) {
    const { data } = await sharp(file).rotate().grayscale().resize(9, 8, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
    let bits = '';
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += data[y * 9 + x] > data[y * 9 + x + 1] ? '1' : '0';
    return bits;
}
const hamming = (a, b) => [...a].reduce((n, c, i) => n + (c !== b[i] ? 1 : 0), 0);

/** Variance of a Laplacian filter on a 800px greyscale copy: higher means sharper */
async function sharpness(file) {
    const { data, info } = await sharp(file).rotate().grayscale().resize(800, 800, { fit: 'inside' }).raw().toBuffer({ resolveWithObject: true });
    const { width: w, height: h } = info;
    let sum = 0, sumSq = 0, n = 0;
    for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
            const i = y * w + x;
            const v = 4 * data[i] - data[i - 1] - data[i + 1] - data[i - w] - data[i + w];
            sum += v; sumSq += v * v; n++;
        }
    }
    const mean = sum / n;
    return sumSq / n - mean * mean;
}

async function analyse(file) {
    const meta = await sharp(file).rotate().metadata();
    // sharp reports pre-rotation size; swap when EXIF orientation is sideways
    const sideways = meta.orientation && meta.orientation >= 5;
    const width = sideways ? meta.height : meta.width;
    const height = sideways ? meta.width : meta.height;
    return { file, name: path.basename(file), width, height, megapixels: (width * height) / 1e6, bytes: (await stat(file)).size, hash: await dHash(file), sharp: await sharpness(file) };
}

/** Greedy grouping: a photo joins the first group it closely matches */
function groupDuplicates(items) {
    const groups = [];
    for (const item of items) {
        const home = groups.find((g) => hamming(g[0].hash, item.hash) <= DUPLICATE_DISTANCE);
        if (home) home.push(item); else groups.push([item]);
    }
    return groups;
}

/** Best of a group: sharpest among photos that keep at least 70% of the top resolution */
function pickBest(group) {
    const topMp = Math.max(...group.map((g) => g.megapixels));
    const eligible = group.filter((g) => g.megapixels >= topMp * 0.7);
    return eligible.sort((a, b) => b.sharp - a.sharp)[0];
}

async function writeVariants(best, slug, position) {
    const ratio = position === 1 || position === 4 ? 4 / 5 : 1;
    await mkdir(OUT_DIR, { recursive: true });
    const written = [];
    for (const w of WIDTHS) {
        const h = Math.round(w / ratio);
        const out = path.join(OUT_DIR, `${slug}-${position}-${w}.webp`);
        await sharp(best.file).rotate()
            .resize(w, h, { fit: 'cover', position: sharp.strategy.attention, withoutEnlargement: false })
            .webp({ quality: QUALITY, effort: 5 })
            .toFile(out);
        written.push({ out, bytes: (await stat(out)).size });
    }
    return written;
}

const kb = (b) => `${Math.round(b / 1024)} KB`;

async function main() {
    let folders;
    try { folders = (await readdir(IN_DIR, { withFileTypes: true })).filter((d) => d.isDirectory()); }
    catch { console.error(`No "${IN_DIR}" folder found. Create it and add one sub folder per gallery slug.`); process.exit(1); }
    if (!folders.length) { console.error(`"${IN_DIR}" has no sub folders. Example: ${IN_DIR}/weddings/photo1.jpg`); process.exit(1); }

    const report = {};
    for (const folder of folders) {
        const slug = folder.name;
        const files = (await readdir(path.join(IN_DIR, slug))).filter((f) => EXT.test(f)).map((f) => path.join(IN_DIR, slug, f));
        if (!files.length) { console.log(`\n${slug}: no images, skipped`); continue; }

        console.log(`\n${slug}: analysing ${files.length} photos...`);
        const items = [];
        for (const f of files) {
            try { items.push(await analyse(f)); } catch (e) { console.log(`  could not read ${path.basename(f)}: ${e.message}`); }
        }
        const groups = groupDuplicates(items);
        const winners = groups.map((g) => ({ best: pickBest(g), group: g })).sort((a, b) => b.best.sharp - a.best.sharp);
        // Sharpness decides which cakes make the cut; file name order decides their position on the page
        const kept = winners.slice(0, MAX).sort((a, b) => a.best.name.localeCompare(b.best.name, undefined, { numeric: true }));

        report[slug] = { photos: files.length, distinctCakes: groups.length, kept: [], droppedDuplicates: [], notUsed: [] };
        kept.forEach(({ best, group }, i) => {
            const note = group.length > 1 ? ` (best of ${group.length} photos of the same cake)` : '';
            console.log(`  ${slug}-${i + 1}: ${best.name}  ${best.width}x${best.height}  ${kb(best.bytes)}${note}`);
            report[slug].kept.push({ position: i + 1, file: best.name, width: best.width, height: best.height, bytes: best.bytes, sharpness: Math.round(best.sharp) });
            group.filter((g) => g !== best).forEach((d) => report[slug].droppedDuplicates.push({ file: d.name, sameCakeAs: best.name, sharpness: Math.round(d.sharp), width: d.width, height: d.height }));
        });
        winners.slice(MAX).forEach(({ best }) => report[slug].notUsed.push({ file: best.name, reason: `beyond --max ${MAX}` }));
        if (winners.length < MAX) console.log(`  note: only ${winners.length} distinct cakes found, gallery expects ${MAX}`);

        if (!DRY) {
            let total = 0;
            for (let i = 0; i < kept.length; i++) for (const w of await writeVariants(kept[i].best, slug, i + 1)) total += w.bytes;
            console.log(`  wrote ${kept.length * WIDTHS.length} files, ${kb(total)} in total`);
        }
    }
    await mkdir(IN_DIR, { recursive: true });
    await writeFile(path.join(IN_DIR, 'report.json'), JSON.stringify(report, null, 2));
    console.log(`\n${DRY ? 'Dry run, nothing written. ' : ''}Report: ${path.join(IN_DIR, 'report.json')}`);
}
main();
