/* Rewrites the repeated, data-driven parts of the HTML from scripts/site-data.mjs:
     - the header and menu on every page
     - the filter chips and cake groups on gallery.html
     - the category cards and hero photo on index.html
   Run: npm run site   (no dependencies). Everything else in the pages is left alone. */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, PHOTOS, HERO_PHOTO } from './site-data.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const IMG = 'assets/images/gallery/';
const MADE = 'Quality ingredients, baked fresh to order.';

const icon = (d) => `<svg class="icon icon--line" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const CHEV = icon('M6 9l6 6 6-6');

/* ---------- header ---------- */
const toggle = (id, label) =>
    `<button class="sub-toggle" type="button" aria-expanded="false" aria-controls="${id}" aria-label="${label}">${CHEV}</button>`;

const galleryItem = (c) => c.subs.length === 0
    ? `<li><a href="gallery.html#${c.id}">${c.label}</a></li>`
    : `<li class="sub-parent">
                                    <div class="nav-row"><a href="gallery.html#${c.id}">${c.label}</a>${toggle(`flyout-${c.id}`, `${c.label} groups`).replace('class="sub-toggle"', 'class="sub-toggle sub-toggle--nested"')}</div>
                                    <ul class="sub-flyout" id="flyout-${c.id}">
${c.subs.map((s) => `                                        <li><a href="gallery.html#${c.id}-${s.id}">${s.label}</a></li>`).join('\n')}
                                    </ul>
                                </li>`;

const headerHTML = (page) => {
    const cur = (name) => (page === name ? ' aria-current="page"' : '');
    return `<header class="site-header">
        <div class="container header-inner">
            <a class="brand" href="index.html" aria-label="Bakers Riko, home"><span class="brand-bakers">Bakers</span><span class="brand-riko">Riko</span></a>
            <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span>Menu</span>${icon('M4 8h16M4 16h16')}</button>
            <nav id="site-nav" class="site-nav" aria-label="Main">
                <ul class="nav-list">
                    <li><div class="nav-row"><a class="nav-link" href="index.html"${cur('index')}>Home</a></div></li>
                    <li class="has-sub">
                        <div class="nav-row"><a class="nav-link" href="gallery.html"${cur('gallery')}>Gallery</a>${toggle('sub-gallery', 'Gallery categories')}</div>
                        <ul class="sub-list" id="sub-gallery">
                            <li><a href="gallery.html#all">All work</a></li>
                            ${CATEGORIES.map(galleryItem).join('\n                            ')}
                        </ul>
                    </li>
                    <li><div class="nav-row"><a class="nav-link" href="about.html"${cur('about')}>About</a></div></li>
                    <li class="has-sub">
                        <div class="nav-row"><a class="nav-link" href="blog.html"${cur('blog')}>Blog</a>${toggle('sub-blog', 'Blog categories')}</div>
                        <ul class="sub-list" id="sub-blog">
                            <li><a href="blog.html#recipes">Recipes</a></li>
                            <li><a href="blog.html#tips">Baking tips</a></li>
                        </ul>
                    </li>
                    <li><div class="nav-row"><a class="nav-link" href="contact.html"${cur('contact')}>Contact</a></div></li>
                </ul>
            </nav>
            <a class="btn btn--primary header-cta" href="contact.html#order">Order a cake</a>
        </div>
    </header>`;
};

/* ---------- gallery ---------- */
const SIZES = '(min-width: 1200px) 290px, (min-width: 768px) 30vw, (min-width: 400px) 46vw, 100vw';
const srcset = (stem) => [480, 800, 980].map((w) => `${IMG}${stem}-${w}.webp ${w}w`).join(', ');

const shot = (p, tag) => `
                        <button class="shot" type="button" data-reveal data-tag="${esc(tag)}" data-title="${esc(p.title)}" data-flavour="" data-serves="" data-desc="${esc(p.desc)}" data-made="${MADE}" data-large="${IMG}${p.stem}-980.webp"><img src="${IMG}${p.stem}-800.webp" srcset="${srcset(p.stem)}" sizes="${SIZES}" alt="${esc(p.alt)}" width="980" height="1232" loading="lazy"></button>`;

const shots = (items, tag) => `<div class="shots">${items.map((p) => shot(p, tag)).join('')}
                    </div>`;

const groupHTML = (c) => {
    const head = `<div class="group-head"><h2 data-reveal>${c.label}</h2><p data-reveal>${c.blurb}</p></div>`;
    const mine = PHOTOS.filter((p) => p.group === c.id);
    if (!c.subs.length) return `
                <section class="group" id="${c.id}" data-group="${c.id}">
                    ${head}
                    ${shots(mine, c.label)}
                </section>`;
    const chips = [`<a class="chip" href="#${c.id}" data-sub-chip="${c.id}" aria-current="false">All ${c.label.toLowerCase()}</a>`,
        ...c.subs.map((s) => `<a class="chip" href="#${c.id}-${s.id}" data-sub-chip="${c.id}-${s.id}" aria-current="false">${s.label}</a>`)].join('\n                        ');
    const subs = c.subs.map((s) => {
        const items = mine.filter((p) => p.sub === s.id);
        const body = items.length
            ? shots(items, `${c.label}: ${s.label.toLowerCase()}`)
            : `<p class="empty-note">Photos for this group are on the way. <a href="contact.html#order">Ask us about it</a>.</p>`;
        return `
                    <div class="subgroup" id="${c.id}-${s.id}" data-subgroup="${s.id}">
                        <h3 data-reveal>${s.label}</h3>
                        ${body}
                    </div>`;
    }).join('');
    return `
                <section class="group" id="${c.id}" data-group="${c.id}">
                    ${head}
                    <nav class="chips subchips" aria-label="${c.label} categories">
                        ${chips}
                    </nav>${subs}
                </section>`;
};

const chipsHTML = () => `<nav class="chips" aria-label="Gallery categories">
                    <a class="chip" href="#all" data-filter-chip="all" aria-current="true">All</a>
${CATEGORIES.map((c) => `                    <a class="chip" href="#${c.id}" data-filter-chip="${c.id}" aria-current="false">${c.label}</a>`).join('\n')}
                </nav>`;

/* ---------- home ---------- */
const cardsHTML = () => CATEGORIES.map((c, i) => `
                    <a class="cat-card" href="gallery.html#${c.id}" data-reveal>
                        <div class="arch"><img src="${IMG}${c.cover}-800.webp" srcset="${srcset(c.cover)}" sizes="(min-width: 1200px) 18vw, (min-width: 768px) 30vw, (min-width: 600px) 45vw, 20rem" alt="${esc(c.label)} cake by Bakers Riko" width="980" height="1232" loading="lazy"></div>
                        <span class="cat-num">${String(i + 1).padStart(2, '0')}</span>
                        <h3>${c.label}</h3>
                        <p>${c.home}</p>
                    </a>`).join('') + '\n                ';

const heroHTML = () => `<div class="hero-visual hero-in" style="--i:2">
                    <img class="hero-photo" src="${IMG}${HERO_PHOTO.stem}-800.webp" srcset="${srcset(HERO_PHOTO.stem)}" sizes="(min-width: 768px) 40vw, 20rem" alt="${esc(HERO_PHOTO.alt)}" width="980" height="1232" fetchpriority="high">
                    <p class="hero-tag">Made to order</p>
                </div>`;

/* ---------- write ---------- */
const swap = (html, start, end, body) => {
    const re = new RegExp(`${start}[\\s\\S]*?${end}`);
    if (!re.test(html)) throw new Error(`marker not found: ${start}`);
    return html.replace(re, () => body);
};

for (const page of ['index', 'gallery', 'about', 'blog', 'contact']) {
    const file = path.join(ROOT, `${page}.html`);
    let html = await readFile(file, 'utf8');
    html = swap(html, '<header class="site-header">', '</header>', headerHTML(page));

    if (page === 'gallery') {
        html = swap(html, '<nav class="chips" aria-label="Gallery categories">', '</nav>', chipsHTML());
        html = swap(html, '<div class="container" data-filter-root>', '\\n        </div>\\n\\n        <section class="section section--blush">',
            `<div class="container" data-filter-root>${CATEGORIES.map(groupHTML).join('')}\n        </div>\n\n        <section class="section section--blush">`);
        if (!html.includes('js/see-more.js')) html = html.replace('<script src="js/filter.js" defer></script>', '<script src="js/filter.js" defer></script>\n    <script src="js/see-more.js" defer></script>');
        html = html.replace(/baby showers, milestones, treats and custom designs/g, 'milestones, custom designs and corporate treats');
    }
    if (page === 'index') {
        html = swap(html, '<div class="cat-grid" data-reveal-group>', '\\n                </div>\\n            </div>', `<div class="cat-grid" data-reveal-group>${cardsHTML()}</div>\n            </div>`);
        html = swap(html, '<div class="hero-visual hero-in" style="--i:2">', '</div>\\n            </div>\\n        </section>', `${heroHTML()}\n            </div>\n        </section>`);
    }
    html = html.replace(/baby showers, milestones, treats and custom designs/g, 'milestones, custom designs and corporate treats');
    await writeFile(file, html);
    console.log('updated', `${page}.html`);
}
