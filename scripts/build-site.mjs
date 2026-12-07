/* Rewrites the repeated, data-driven parts of the site from scripts/site-data.mjs. Run: npm run site (plain Node, no install).
     - header (menu + branch switcher), breadcrumb bar, footer, head tags and core scripts on every page
     - filter chips and cake groups on gallery.html; category cards, hero photo and reviews on index.html; reviews on about.html
     - the branch landing pages nakuru/index.html and nyeri/index.html (derived from index.html)
     - js/branch-config.js, sitemap.xml, robots.txt
   Everything else in the pages is left alone. */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  visibleCategories,
  PHOTOS,
  HERO_PHOTO,
  REVIEWS,
  BRANCHES,
  SITE_URL,
  DESIGNER,
} from "./site-data.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFile(path.join(ROOT, file), "utf8");
const write = async (f, s) => {
  await mkdir(path.dirname(path.join(ROOT, f)), { recursive: true });
  await writeFile(path.join(ROOT, f), s);
};
/* If js/reveal.js exists (the scroll-reveal script), generated cards, tiles and reviews carry data-reveal and the script is loaded. Delete the file to switch it off. */
const REVEAL = existsSync(path.join(ROOT, "js/reveal.js"))
  ? " data-reveal"
  : "";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const IMG = "assets/images/gallery/";
const BRAND = "assets/images/brand/";
const MADE = "Quality ingredients, made from scratch just for you.";
const WA_ICON = await read("scripts/partials/whatsapp-icon.html");
const FOLLOW = await read("scripts/partials/follow.html");
const icon = (d) =>
  `<svg class="icon icon--line" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const CHEV = icon("M6 9l6 6 6-6");
const waLink = (branch, text) =>
  `https://wa.me/${BRANCHES[branch].whatsappNumber}?text=${encodeURIComponent(text)}`;

/* Pages. `prefix` turns the repeated markup's links into ../ (branch pages) or / (404, which Netlify serves at any depth). */
const PAGES = [
    {
        file: "index.html",
        key: "index",
        url: "/",
        trail: [],
        scripts: []
    },
    {
        file: "gallery.html",
        key: "gallery",
        url: "/gallery",
        trail: [{ label: "Gallery", href: "gallery.html" }],
        scripts: ["filter", "see-more", "gallery-modal"],
    },
    {
        file: "about.html",
        key: "about",
        url: "/about",
        trail: [{ label: "About", href: "about.html" }],
        scripts: [],
    },
    {
        file: "blog.html",
        key: "blog",
        url: "/blog",
        trail: [{ label: "Blog", href: "blog.html" }],
        scripts: ["filter"],
    },
    {
        file: "contact.html",
        key: "contact",
        url: "/contact",
        trail: [{ label: "Contact", href: "contact.html" }],
        scripts: ["select", "order-form"],
    },
    {
        file: "privacy.html",
        key: "privacy",
        url: "/privacy",
        trail: [{ label: "Privacy policy", href: "privacy.html" }],
        scripts: [],
    },
    {
        file: "terms.html",
        key: "terms",
        url: "/terms",
        trail: [{ label: "Terms and conditions", href: "terms.html" }],
        scripts: [],
    },
    {
        file: "404.html",
        key: "404",
        prefix: "/",
        noindex: true,
        trail: [{ label: "Page not found" }],
        scripts: [],
    },
];
const BRANCH_PAGES = ["nakuru", "nyeri"].map((branch) => ({
  file: `${branch}/index.html`,
  key: branch,
  branch: branch,
  url: `/${branch}/`,
  prefix: "../",
  trail: [{ label: `${BRANCHES[branch].name} branch`, href: `${branch}/` }],
  scripts: [],
}));

/* ---------- header, crumbs, footer ---------- */
const toggle = (id, label, extra = "") =>
  `<button class="sub-toggle${extra}" type="button" aria-expanded="false" aria-controls="${id}" aria-label="${label}">${CHEV}</button>`;

const categoryItem = (category, P) =>
  category.subs.length === 0
    ? `<li><a href="${P}gallery.html#${category.id}">${category.label}</a></li>`
    : `<li class="sub-parent">
                                    <div class="nav-row"><a href="${P}gallery.html#${category.id}">${category.label}</a>${toggle(`flyout-${category.id}`, `${category.label} groups`, " sub-toggle--nested")}</div>
                                    <ul class="sub-flyout" id="flyout-${category.id}">
${category.subs.map((s) => `                                        <li><a href="${P}gallery.html#${category.id}-${s.id}">${s.label}</a></li>`).join("\n")}
                                    </ul>
                                </li>`;

const headerHTML = (page, P) => {
  const cur = (name) => (page.key === name ? ' aria-current="page"' : "");
  const switchLink = (b) =>
    `<a href="${P}${b}/" data-branch-pick="${b}" aria-current="false">${BRANCHES[b].name}</a>`;
  return `<header class="site-header">
        <div class="container header-inner">
            <a class="brand" href="${P}index.html" aria-label="Bakers Riko, home"><img class="brand-logo" src="${P}${BRAND}logo-144.webp" srcset="${[96, 144, 192, 288].map((w) => `${P}${BRAND}logo-${w}.webp ${w}w`).join(", ")}" sizes="(min-width: 1440px) 5.5rem, 4.5rem" alt="Bakers Riko" width="700" height="528"></a>
            <div class="branch-switch" role="group" aria-label="Choose your branch">${switchLink("nakuru")}${switchLink("nyeri")}</div>
            <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><span>Menu</span>${icon("M4 8h16M4 16h16")}</button>
            <nav id="site-nav" class="site-nav" aria-label="Main">
                <ul class="nav-list">
                    <li><div class="nav-row"><a class="nav-link" href="${P}index.html"${cur("index")}>Home</a></div></li>
                    <li class="has-sub">
                        <div class="nav-row"><a class="nav-link" href="${P}gallery.html"${cur("gallery")}>Gallery</a>${toggle("sub-gallery", "Gallery categories")}</div>
                        <ul class="sub-list" id="sub-gallery">
                            <li><a href="${P}gallery.html#all">All work</a></li>
                            ${visibleCategories()
                              .map((category) => categoryItem(category, P))
                              .join("\n                            ")}
                        </ul>
                    </li>
                    <li><div class="nav-row"><a class="nav-link" href="${P}about.html"${cur("about")}>About</a></div></li>
                    <li class="has-sub">
                        <div class="nav-row"><a class="nav-link" href="${P}blog.html"${cur("blog")}>Blog</a>${toggle("sub-blog", "Blog categories")}</div>
                        <ul class="sub-list" id="sub-blog">
                            <li><a href="${P}blog.html#recipes">Recipes</a></li>
                            <li><a href="${P}blog.html#tips">Baking tips</a></li>
                        </ul>
                    </li>
                    <li><div class="nav-row"><a class="nav-link" href="${P}contact.html"${cur("contact")}>Contact</a></div></li>
                </ul>
            </nav>
            <a class="btn btn--primary header-cta" href="${P}contact.html#order">Order a cake</a>
        </div>
    </header>`;
};

const HOME_ICON = icon("M3 11.5 12 4l9 7.5M5.5 10v9.5h4.5v-5h4v5h4.5V10");
const crumbsHTML = (page, P) => {
  const trail = page.key === "index" ? [{ label: "Welcome" }] : page.trail;
  const items = trail
    .map((t, i) => {
      const last = i === trail.length - 1;
      const inner = t.href
        ? `<a href="${P}${t.href}"${last ? ' aria-current="page"' : ""}>${t.label}</a>`
        : `<span aria-current="page">${t.label}</span>`;
      return `<li>${inner}</li>`;
    })
    .join("");
  return `<!-- crumbs -->
    <nav class="crumbs" aria-label="Breadcrumb"><div class="container crumbs-inner"><a class="crumbs-home" href="${P}index.html" aria-label="Home">${HOME_ICON}</a><ol class="crumbs-list">${items}</ol></div></nav>
    <!-- /crumbs -->`;
};

const WIDE_SRCSET = (P) =>
  [480, 720, 960, 1280]
    .map((w) => `${P}${BRAND}logo-wide-${w}.webp ${w}w`)
    .join(", ");
const DARK_SRCSET = (P) =>
  [160, 240, 320, 480]
    .map((w) => `${P}${BRAND}logo-dark-${w}.webp ${w}w`)
    .join(", ");
const footerHTML = (P) => `<footer class="site-footer scallop-top">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a href="${P}index.html" aria-label="Bakers Riko, home"><picture>
                        <source media="(max-width: 767px)" srcset="${WIDE_SRCSET(P)}" sizes="calc(100vw - 2.5rem)">
                        <img class="footer-logo" src="${P}${BRAND}logo-dark-320.webp" srcset="${DARK_SRCSET(P)}" sizes="(min-width: 1200px) 12.5rem, (min-width: 1024px) 11rem, 10rem" alt="Bakers Riko" width="700" height="528" loading="lazy">
                    </picture></a>
                    <div>
                        <h2>Let's bake something <em>memorable</em> together.</h2>
                        <p>Home bakery in Nakuru and Nyeri. Tell us your idea and we will make it real.</p>
                    </div>
                </div>
                <div class="footer-col footer-col--contact">
                    <h3>Visit or order</h3>
                    <div class="branches">
${Object.entries(BRANCHES)
  .map(
    ([id, b]) => `                        <div class="branch">
                            <p class="branch-name">${b.name}${id === "nakuru" ? ' <abbr class="branch-tag" title="Headquarters">HQ</abbr>' : ""}</p>
                            <address>${b.areaShort}</address>
                            <a href="${waLink(id, "Hi Bakers Riko, I would like to order a cake.")}" target="_blank" rel="noopener noreferrer">${WA_ICON}${b.displayPhone}</a>
                        </div>`,
  )
  .join("\n")}
                    </div>
                    <p class="footer-hours">${BRANCHES.nakuru.pickupHours}</p>
                </div>
                <div class="footer-col">
                    <h3>Explore</h3>
                    <ul>
                        <li><a href="${P}gallery.html">Gallery</a></li>
                        <li><a href="${P}about.html">About</a></li>
                        <li><a href="${P}blog.html">Blog</a></li>
                        <li><a href="${P}contact.html">Contact</a></li>
                    </ul>
                </div>
                ${FOLLOW}
            </div>
            <div class="footer-end">
                <div class="footer-meta">
                    <p>&copy; 2026 Bakers Riko. Pure oven love.</p>
                    <p class="footer-credit">Designed by <a href="${DESIGNER.url}" target="_blank" rel="noopener noreferrer">${DESIGNER.name}</a></p>
                </div>
                <nav aria-label="Legal"><a href="${P}privacy.html">Privacy policy</a><a href="${P}terms.html">Terms and conditions</a></nav>
            </div>
        </div>
    </footer>`;

/* ---------- gallery ---------- */
const srcset = (stem, P = "") =>
  [360, 480, 640, 800, 980]
    .map((w) => `${P}${IMG}${stem}-${w}.webp ${w}w`)
    .join(", ");
const SIZES =
  "(min-width: 1200px) 290px, (min-width: 768px) 30vw, (min-width: 360px) 46vw, 100vw";
const shot = (p, tag) => `
                        <button class="shot" type="button"${REVEAL} data-tag="${esc(tag)}" data-title="${esc(p.title)}" data-flavour="${esc(p.flavour || "")}" data-serves="${esc(p.serves || "")}" data-desc="${esc(p.desc)}" data-made="${esc(p.allergens ? `Contains ${p.allergens}. ${MADE}` : MADE)}" data-large="${IMG}${p.stem}-980.webp" data-srcset="${srcset(p.stem)}"><img src="${IMG}${p.stem}-800.webp" srcset="${srcset(p.stem)}" sizes="${SIZES}" alt="${esc(p.alt)}" width="980" height="1232" loading="lazy"></button>`;
const shots = (
  items,
  tag,
) => `<div class="shots">${items.map((p) => shot(p, tag)).join("")}
                    </div>`;

const groupHTML = (c) => {
  const head = `<div class="group-head"><h2${REVEAL}>${c.label}</h2><p${REVEAL}>${c.blurb}</p></div>`;
  const mine = PHOTOS.filter((p) => p.group === c.id);
  if (!c.subs.length)
    return `
                <section class="group" id="${c.id}" data-group="${c.id}" data-crumb="${c.label}">
                    ${head}
                    ${shots(mine, c.label)}
                </section>`;
  const chips = [
    `<a class="chip" href="#${c.id}" data-sub-chip="${c.id}" aria-current="false">All ${c.label.toLowerCase()}</a>`,
    ...c.subs.map(
      (s) =>
        `<a class="chip" href="#${c.id}-${s.id}" data-sub-chip="${c.id}-${s.id}" aria-current="false">${s.label}</a>`,
    ),
  ].join("\n                        ");
  const subs = c.subs
    .map(
      (s) => `
                    <div class="subgroup" id="${c.id}-${s.id}" data-subgroup="${s.id}" data-crumb="${s.label}">
                        <h3${REVEAL}>${s.label}</h3>
                        ${shots(
                          mine.filter((p) => p.sub === s.id),
                          `${c.label}: ${s.label.toLowerCase()}`,
                        )}
                    </div>`,
    )
    .join("");
  return `
                <section class="group" id="${c.id}" data-group="${c.id}" data-crumb="${c.label}">
                    ${head}
                    <nav class="chips subchips" aria-label="${c.label} categories">
                        ${chips}
                    </nav>${subs}
                </section>`;
};
const chipsHTML = () => `<nav class="chips" aria-label="Gallery categories">
                    <a class="chip" href="#all" data-filter-chip="all" aria-current="true">All</a>
${visibleCategories()
  .map(
    (c) =>
      `                    <a class="chip" href="#${c.id}" data-filter-chip="${c.id}" aria-current="false">${c.label}</a>`,
  )
  .join("\n")}
                </nav>`;

/* ---------- home and reviews ---------- */
const cardsHTML = () =>
  visibleCategories()
    .filter((c) => c.home)
    .map(
      (c, i) => `
                    <a class="cat-card" href="gallery.html#${c.id}"${REVEAL}>
                        <div class="arch"><img src="${IMG}${c.cover}-800.webp" srcset="${srcset(c.cover)}" sizes="(min-width: 1200px) 380px, (min-width: 768px) 30vw, (min-width: 480px) 45vw, min(20rem, calc(100vw - 2.5rem))" alt="${esc(c.label)} cake by Bakers Riko" width="980" height="1232" loading="lazy"></div>
                        <span class="cat-num">${String(i + 1).padStart(2, "0")}</span>
                        <h3>${c.label}</h3>
                        <p>${c.homeLine}</p>
                    </a>`,
    )
    .join("") + "\n                ";
const HERO_SIZES =
  "(min-width: 1200px) 520px, (min-width: 768px) 42vw, (min-width: 600px) 24rem, (min-width: 480px) 20rem, 18rem";
const heroHTML = () => `
                    <img class="hero-photo" src="${IMG}${HERO_PHOTO.stem}-800.webp" srcset="${srcset(HERO_PHOTO.stem)}" sizes="${HERO_SIZES}" alt="${esc(HERO_PHOTO.alt)}" width="980" height="1232" fetchpriority="high">
                `;
const reviewHTML = (r) => `
                    <figure class="quote"${REVEAL}>
                        <div class="stars" role="img" aria-label="5 out of 5 stars"></div>
                        <blockquote>${esc(r.text).replace(/&quot;/g, '"')}</blockquote>
                        <figcaption>${esc(r.name)}</figcaption>
                    </figure>`;
const reviewsHTML = (list) =>
  list.map(reviewHTML).join("") + "\n                ";

/* ---------- head, scripts ---------- */
const FONT_PRELOADS = (P) =>
  [
    "cormorant-garamond-latin-wght-normal",
    "cormorant-garamond-latin-wght-italic",
    "jost-latin-wght-normal",
  ]
    .map(
      (f) =>
        `<link rel="preload" href="${P}fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`,
    )
    .join("\n    ");
const HERO_PRELOAD = `<link rel="preload" as="image" href="${IMG}${HERO_PHOTO.stem}-800.webp" imagesrcset="${srcset(HERO_PHOTO.stem)}" imagesizes="${HERO_SIZES}" fetchpriority="high">`;
const CORE = [
  "branch-config",
  "location-manager",
  "nav",
  "breadcrumbs",
  "whatsapp",
  ...(REVEAL ? ["reveal"] : []),
];
/* Script tags the build owns. It removes and re-adds only these, so any other script tag you add by hand is left alone. */
const MANAGED = [
  "branch-config",
  "location-manager",
  "nav",
  "breadcrumbs",
  "whatsapp",
  "reveal",
  "filter",
  "see-more",
  "gallery-modal",
  "select",
  "order-form",
];
const scriptsHTML = (page, P) => `<!-- scripts -->
    ${[...CORE, ...page.scripts].map((s) => `<script src="${P}js/${s}.js" defer></script>`).join("\n    ")}
    <!-- /scripts -->`;

/* ---------- helpers ---------- */
let currentFile = "";
const fail = (what, hint) => {
  throw new Error(`${currentFile}: ${what}. ${hint}`);
};
/* Between two comment markers, e.g. <!-- reviews:start --> ... <!-- reviews:end --> */
const swap = (html, start, end, body) => {
  const re = new RegExp(`${start}[\\s\\S]*?${end}`);
  if (!re.test(html))
    fail(
      `marker comment not found: ${start}`,
      `Put ${start.replace(/\\/g, "")} ... ${end.replace(/\\/g, "")} where the generated content belongs.`,
    );
  return html.replace(re, () => body);
};
/* Replace what is INSIDE a <div> found by its opening tag. The opening tag keeps whatever attributes you gave it, and the closing tag is found by
   counting nested divs, so spacing and extra attributes never matter. */
const replaceInner = (html, openRe, inner, label) => {
  const m = openRe.exec(html);
  if (!m)
    fail(
      `cannot find ${label}`,
      `Looking for a tag matching ${openRe}. Keep its class name; other attributes are fine.`,
    );
  const start = m.index + m[0].length;
  let depth = 1;
  const re = /<div\b|<\/div>/g;
  re.lastIndex = start;
  for (let t; (t = re.exec(html)); ) {
    depth += t[0] === "</div>" ? -1 : 1;
    if (depth === 0) return html.slice(0, start) + inner + html.slice(t.index);
  }
  return fail(
    `the <div> for ${label} is never closed`,
    "Check the HTML around it.",
  );
};
/* Replace what is inside a non-div element (opening tag found by regex, closing tag given) */
const replaceInnerTag = (html, openRe, closeTag, inner, label) => {
  const m = openRe.exec(html);
  if (!m) fail(`cannot find ${label}`, `Looking for a tag matching ${openRe}.`);
  const start = m.index + m[0].length;
  const end = html.indexOf(closeTag, start);
  if (end < 0) fail(`${label} is never closed`, `Missing ${closeTag}.`);
  return html.slice(0, start) + inner + html.slice(end);
};
const balancedDiv = (html, startRe) => {
  const m = startRe.exec(html);
  if (!m) return null;
  let depth = 0;
  const re = /<div\b|<\/div>/g;
  re.lastIndex = m.index;
  for (let t; (t = re.exec(html)); ) {
    depth += t[0] === "</div>" ? -1 : 1;
    if (depth === 0) return html.slice(m.index, re.lastIndex);
  }
  return null;
};
const setMeta = (html, attr, name, value) => {
  const re = new RegExp(`<meta ${attr}="${name}"[^>]*>`);
  const tag = `<meta ${attr}="${name}" content="${esc(value)}">`;
  return re.test(html)
    ? html.replace(re, tag)
    : html.replace("</head>", `    ${tag}\n</head>`);
};
const setCanonical = (html, url) => {
  const tag = `<link rel="canonical" href="${SITE_URL}${url}">`;
  html = /<link rel="canonical"[^>]*>/.test(html)
    ? html.replace(/<link rel="canonical"[^>]*>/, tag)
    : html.replace("</head>", `    ${tag}\n</head>`);
  return setMeta(html, "property", "og:url", `${SITE_URL}${url}`);
};
/* Turn project-relative links into ../ links, for the branch pages derived from index.html */
const rebase = (html, P) => {
  const fix = (u) =>
    /^(https?:|mailto:|tel:|#|\/|data:|javascript:)/.test(u) ? u : P + u;
  return html
    .replace(
      /\b(href|src|data-large|poster)="([^"]*)"/g,
      (_, a, v) => `${a}="${fix(v)}"`,
    )
    .replace(
      /\b(srcset|imagesrcset|data-srcset)="([^"]*)"/g,
      (_, a, v) =>
        `${a}="${v
          .split(",")
          .map((part) => {
            const [u, ...rest] = part.trim().split(/\s+/);
            return [fix(u), ...rest].join(" ");
          })
          .join(", ")}"`,
    );
};

/* ---------- branch landing pages ---------- */
const jsonLd = (id) => {
  const b = BRANCHES[id];
  return `<script type="application/ld+json">
    ${JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "Bakery",
        name: `Bakers Riko, ${b.name}`,
        url: `${SITE_URL}/${id}/`,
        image: `${SITE_URL}/${IMG}${HERO_PHOTO.stem}-800.webp`,
        logo: `${SITE_URL}/${BRAND}logo-288.webp`,
        description: `Custom homemade cakes, cupcakes and muffins in ${b.name}, Kenya. Baked with love and a pinch of magic.`,
        telephone: `+${b.whatsappNumber}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: b.areaShort,
          addressLocality: b.name,
          addressCountry: "KE",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: b.coords.lat,
          longitude: b.coords.lng,
        },
        areaServed: b.name,
        ...(b.till ? { paymentAccepted: "M-Pesa Till" } : {}),
        sameAs: [
          "https://facebook.com/bakersriko",
          "https://tiktok.com/@bakersriko",
          "https://youtube.com/@bakersriko",
          "https://pinterest.com/bakersriko",
        ],
      },
      null,
      2,
    ).replace(/\n/g, "\n    ")}
    </script>`;
};
const BRANCH_COPY = {
  nakuru: {
    title:
      "Custom Cakes in Nakuru | Moist Birthday & Wedding Cakes – Bakers Riko",
    desc: "Order moist, not-too-sugary custom cakes in Nakuru. Pickup at Tumsifu near Mawanga. Birthday, wedding, bento & graduation cakes baked fresh by Bakers Riko.",
    lead: "Custom homemade cakes, cupcakes and muffins, baked with love and a pinch of magic. Pick up in Tumsifu, near Mawanga, from 8 am to 6 pm.",
    about: "Nakuru is our headquarters, led by head baker and owner Liz.",
  },
  nyeri: {
    title:
      "Custom Cakes in Nyeri | Moist Birthday & Wedding Cakes – Bakers Riko",
    desc: "Order moist, not-too-sugary custom cakes in Nyeri. Pickup at Old Batian, Nyeri. Birthday, wedding, bento & graduation cakes baked fresh by Bakers Riko.",
    lead: "Custom homemade cakes, cupcakes and muffins, baked with love and a pinch of magic. Pick up at Old Batian, Nyeri, from 8 am to 6 pm.",
    about: "Nyeri is run by owner and head baker Stella Nyokabi.",
  },
};
const branchVisit = (id) => {
  const b = BRANCHES[id],
    c = BRANCH_COPY[id];
  return `<!-- branch-visit -->
        <section class="section section--paper" id="visit" data-crumb="Visit us">
            <div class="container branch-visit">
                <div>
                    <h2>Order and pick up in <em>${b.name}</em></h2>
                    <p class="lead">${c.about} Send us your idea, a photo and your date, and we will reply with a price and a time.</p>
                    <a class="btn btn--primary" href="${waLink(id, `Hi Bakers Riko ${b.name}, I would like to order a cake.`)}" target="_blank" rel="noopener noreferrer" data-branch-whatsapp="${id}">${WA_ICON}Order from ${b.name}</a>
                </div>
                <dl class="info-list">
                    <div class="info-row"><dt>Pickup address</dt><dd>${b.area}</dd></div>
                    <div class="info-row"><dt>Opening hours</dt><dd>${b.pickupHours}</dd></div>
                    <div class="info-row"><dt>WhatsApp</dt><dd><a href="${waLink(id, "Hi Bakers Riko, I would like to order a cake.")}" target="_blank" rel="noopener noreferrer">${b.displayPhone}</a></dd></div>
                    <div class="info-row"><dt>Payment</dt><dd>${b.paymentInfo}</dd></div>
                </dl>
            </div>
        </section>
        <!-- /branch-visit -->`;
};
const deriveBranch = (indexHtml, id) => {
  const c = BRANCH_COPY[id],
    P = "../";
  let h = indexHtml.replace(
    /<html lang="en"[^>]*>/,
    `<html lang="en" data-branch="${id}">`,
  );
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${c.title}</title>`);
  h = setMeta(h, "name", "description", c.desc);
  h = setMeta(h, "property", "og:title", c.title);
  h = setMeta(h, "property", "og:description", c.desc);
  h = h.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    jsonLd(id),
  );
  h = h.replace(
    /(<h1[^>]*>)[\s\S]*?(<\/h1>)/,
    `$1Custom cakes in <em>${BRANCHES[id].name}</em>$2`,
  );
  h = h.replace(/(<p class="lead[^"]*"[^>]*>)[\s\S]*?(<\/p>)/, `$1${c.lead}$2`);
  h = h.replace(/<!-- branch-visit -->[\s\S]*?<!-- \/branch-visit -->\s*/, "");
  const heroEnd =
    h.indexOf("</section>", h.indexOf('<section class="hero')) +
    "</section>".length;
  h = h.slice(0, heroEnd) + "\n\n        " + branchVisit(id) + h.slice(heroEnd);
  return rebase(h, P);
};

/* ---------- build ---------- */
const sourceIndex = await read("index.html");
const waWidget =
  balancedDiv(sourceIndex, /<div\b[^>]*\bclass="wa"[^>]*>/) || "";

async function buildPage(page, html) {
  currentFile = page.file;
  const P = page.prefix || "";
  if (
    !/<header\b[^>]*\bclass="[^"]*\bsite-header\b[^"]*"[^>]*>[\s\S]*?<\/header>/.test(
      html,
    )
  )
    fail(
      "cannot find the header",
      'Keep <header class="site-header"> ... </header>.',
    );
  html = html.replace(
    /<header\b[^>]*\bclass="[^"]*\bsite-header\b[^"]*"[^>]*>[\s\S]*?<\/header>/,
    () => headerHTML(page, P),
  );
  html = /<!-- crumbs -->/.test(html)
    ? swap(html, "<!-- crumbs -->", "<!-- /crumbs -->", crumbsHTML(page, P))
    : html.replace("</header>", `</header>\n    ${crumbsHTML(page, P)}`);
  html = html.replace(
    /<footer class="site-footer[^>]*>[\s\S]*?<\/footer>/,
    footerHTML(P),
  );
  html = html.replace(/<!-- wa-widget -->/, waWidget);
  html = html.replace(
    /(<link rel="preload" href="[^"]*fonts\/[^>]*>\s*)+/,
    FONT_PRELOADS(P) + "\n    ",
  );
  html = html.replace(
    /(<link rel="stylesheet" href="[^"]*css\/[a-z.\-]+\.css">\s*)+/,
    `<link rel="stylesheet" href="${P}css/site.min.css">\n    `,
  );
  if (page.url && !page.noindex) html = setCanonical(html, page.url);
  if (page.noindex) {
    html = html
      .replace(/<link rel="canonical"[^>]*>\s*/, "")
      .replace(/<meta property="og:url"[^>]*>\s*/, "");
    html = setMeta(html, "name", "robots", "noindex");
  }
  html = html
    .replace(
      new RegExp(
        `\\s*<script src="[^"]*js\\/(${MANAGED.join("|")})\\.js"[^>]*><\\/script>`,
        "g",
      ),
      "",
    )
    .replace(/\s*<!-- scripts -->[\s\S]*?<!-- \/scripts -->/, "");
  html = html.replace("</body>", `    ${scriptsHTML(page, P)}\n</body>`);
  await write(page.file, html);
  console.log("built", page.file);
}

for (const page of PAGES) {
  currentFile = page.file;
  let html = await read(page.file);
  if (page.key === "gallery") {
    html = replaceInnerTag(
      html,
      /<nav\b[^>]*aria-label="Gallery categories"[^>]*>/,
      "</nav>",
      chipsHTML()
        .replace(/^<nav[^>]*>/, "")
        .replace(/<\/nav>$/, ""),
      "the gallery filter chips",
    );
    html = replaceInner(
      html,
      /<div\b[^>]*\bdata-filter-root\b[^>]*>/,
      visibleCategories().map(groupHTML).join("") + "\n        ",
      "the gallery container (data-filter-root)",
    );
    html = html.replace(
      /baby showers, milestones, treats and custom designs/g,
      "bento sets, cupcakes, milestones and corporate treats",
    );
  }
  if (page.key === "index") {
    html = replaceInner(
      html,
      /<div\b[^>]*\bclass="[^"]*\bcat-grid\b[^"]*"[^>]*>/,
      cardsHTML(),
      "the home category grid (cat-grid)",
    );
    html = replaceInner(
      html,
      /<div\b[^>]*\bclass="[^"]*\bhero-visual\b[^"]*"[^>]*>/,
      heroHTML(),
      "the hero photo (hero-visual)",
    );
    html = swap(
      html,
      "<!-- hero-preload -->",
      "<!-- /hero-preload -->",
      `<!-- hero-preload -->\n    ${HERO_PRELOAD}\n    <!-- /hero-preload -->`,
    );
  }
  if (page.key === "index" || page.key === "about")
    html = swap(
      html,
      "<!-- reviews:start -->",
      "<!-- reviews:end -->",
      `<!-- reviews:start -->${reviewsHTML(page.key === "about" ? REVIEWS : REVIEWS.filter((r) => r.home))}<!-- reviews:end -->`,
    );
  await buildPage(page, html);
}
const builtIndex = await read("index.html");
for (const page of BRANCH_PAGES)
  await buildPage(page, deriveBranch(builtIndex, page.branch));

/* js/branch-config.js, sitemap.xml, robots.txt */
await write(
  "js/branch-config.js",
  `/* Generated by scripts/build-site.mjs from scripts/site-data.mjs (BRANCHES). Edit the data file, then run npm run site. */\nwindow.BRANCH_CONFIG = ${JSON.stringify(BRANCHES, null, 2)};\n`,
);
const urls = [
  "/",
  "/nakuru/",
  "/nyeri/",
  "/gallery",
  "/about",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
];
await write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join("\n")}\n</urlset>\n`,
);
await write(
  "robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);
console.log("done");
