# Bakers Riko website (scaffold)

Plain HTML, CSS and JavaScript. No build step. Open with any static server (Live Server, `npx serve`, `python3 -m http.server`).

## Pages
`index.html` Home | `gallery.html` Gallery (filter by `#weddings` etc.) | `about.html` | `blog.html` (`#recipes`, `#tips`) | `contact.html` (order form + FAQs)

## Structure
- `css/tokens.css` the only place with raw values: colours (oklch), type scale, spacing, radii, motion and letter-spacing. Mobile first: base values are for 320px phones and each breakpoint only overrides what changes.
- **Breakpoints** (min-width): base 320 mobile portrait, 480 mobile landscape, 600 small tablet portrait, 768 tablet portrait and small tablet landscape (800x600), 1024 tablet landscape, 1200 desktop and larger. Gallery photo grids go 1 column, 2 at 400, 3 at 768, 4 at 1200. Home category cards go 1 column, 2 at 600, 3 at 768, 5 at 1200.
- `css/base.css` fonts, reset, typography, layout primitives. `components.css` buttons, header and nav, WhatsApp widget, FAQ, form fields, footer. `sections.css` home sections. `pages.css` inner pages. `motion.css` all animation, including reduced-motion rules. `responsive.css` short landscape screens (480x320).
- `js/nav.js` (mobile dropdown, desktop dropdown and side flyouts), `js/see-more.js` ("See more" on long gallery groups), `reveal.js` (scroll animations), `whatsapp.js` (floating widget), `filter.js` (gallery/blog hash filter), `order-form.js` (contact form to WhatsApp).
- Fonts are self-hosted in `fonts/` (Cormorant Garamond and Jost). No external requests.

## Things you will edit
- **Branches and numbers**: Nakuru (Tumsifu, near Mawanga) 0735 351 218 and Nyeri (Old Batian) 0725 730 884. They live in the footer and contact markup of each page, the radio values in the floating WhatsApp widget (`name="wa-branch"`), and the Branch select on the contact page. The generator that wrote the pages is not part of the project, so search for `254735351218` and `254725730884` to change them.
- **Widget default message**: the text inside `<textarea id="wa-message">`.
- **SEO**: the block at the top of each `<head>` (title, description, canonical, Open Graph, Twitter). The domain `https://bakersriko.com` is an assumption. Also update `sitemap.xml` and `robots.txt`, and add opening hours and branch addresses to the JSON-LD on the home and contact pages once confirmed.
- **The header menu, the gallery groups and the home category cards are generated.** Edit `scripts/site-data.mjs` (categories, sub-categories, photos, titles, descriptions) and run `npm run site` (plain Node, no install needed). It rewrites only those parts of the five pages. Footer, widget and cake modal markup are still repeated by hand on the pages that use them.

## Gallery and cake modals
- Categories (menu, gallery and home cards all come from `scripts/site-data.mjs`): weddings (wedding cakes, bride to be), birthdays (women, men, girls, boys), bento sets, cupcakes, muffins, celebrations (Father's day, Mother's day, Valentine's), milestones (graduations, anniversaries, promotions, achievements, retirements), corporate (events, treats, branded cakes). **A category or group with no photos is left out of the menu and the gallery until its first photo is added**, so there are no dead ends. Hash links: `gallery.html#birthdays`, `gallery.html#birthdays-women`.
- Menu: on phones the Menu button opens a small dropdown with accordions. From 768px the Gallery dropdown opens a side flyout at the hovered category (Birthdays, Milestones, Corporate), so the list stays short.
- Gallery grid: fixed tracks, so one or two photos stay one column wide and sit at the start of the row. Groups longer than 3 rows (4 photos on a single-column phone) show a "See more" button. Rows come from `--cols` and `--limit` in `css/pages.css`.
- Each cake is a `<button class="shot">`; its details are `data-` attributes (`data-title`, `data-tag`, `data-flavour`, `data-serves`, `data-desc`, `data-made`, `data-large`). Titles and descriptions are written from the photos as placeholders; flavour is left empty (the modal hides empty fields), so add the real flavours and descriptions in `scripts/site-data.mjs` and run `npm run site`.
- The modal closes with the X, Escape or a tap outside. "Order a cake like this" opens the WhatsApp widget with the cake name filled in.

## Gallery photos
The current photos were picked by hand (one best shot per cake) and resized to 480, 800 and 980px WebP. They live in `assets/images/gallery/<group>-<name>-<width>.webp`; the source photos are 980px wide, so there is no 1200px version. `scripts/one-off-gallery-images.py` has the mapping from the client's file names. To add a photo: make the three sizes, then add one entry to `scripts/site-data.mjs`. `scripts/optimize-images.mjs` (`npm run images`) is the older automatic picker; it writes the old `<slug>-<n>-<width>` names, so do not run it over this folder.

## Placeholder images to replace (same filename, same ratio)
| Path | Ratio | Used for |
|---|---|---|
| `assets/images/gallery/birthdays-women-lilac-butterfly-arch-*.webp` | 4:5 | Home hero photo (set by `HERO_PHOTO` in `scripts/site-data.mjs`). `hero-cake.png` is no longer used |
| `assets/images/brand/kitchen.jpg` | 4:5 | Home "what we do" |
| `assets/images/brand/baker.webp` | 4:5 | About, head baker (currently a stand-in photo) |
| `assets/images/brand/faith.webp` | 4:5 | About, Faith. Replace the letter block in the "family" section |
| `assets/images/blog/recipe-1..3.jpg`, `tip-1..3.jpg` | 4:3 | Blog cards |
| `assets/images/og-cover.jpg` | 1200x630 | Social share card (logo on cream) |
| `assets/images/brand/logo.png`, `logo-dark.png` | transparent PNG, made from the supplied logos | Footer uses `logo-dark.png` (the light one is ready for the header or documents) |
| `assets/images/brand/favicon.png` | square | Favicon (made from the logo) |

Update each `alt` text when real photos arrive.

## Still placeholder
Testimonials, brand logos ("Brand logo" slots), blog posts ("Coming soon"). The header still uses a text wordmark; the real logo is in the footer.

## Questions for the client
1. Nyeri: opening hours, whether the Till number 6046144 also applies there, and delivery.
2. Nakuru pickup: the Tumsifu / Mawanga location is used. Which days is she open? Hours are 8 am to 6 pm for both branches for now.
3. The head baker's name. Chat messages show "Liz", an older page said "Kare". The About page avoids naming her until confirmed.
4. Faith: photo, and the wording of her role and story.
5. Delivery: "no longer offered" vs "at a fee depending on location". The FAQ says pickup is standard, delivery on request for a fee.
6. Show the Till number publicly? It is on the Contact page and in the FAQ.
7. Prices on the site: full, "from" or none? Pages currently say pricing is per design.
8. Permission to name brands and quote customers.
9. A vector logo (SVG) from Marvo would be sharper than the PNG conversions.

## Performance (mobile)
- **One stylesheet.** The pages load `css/site.min.css` only. Edit the source files in `css/` (order is in `css/main.css`), then run `npm run css`. `npm run build` runs `css` and `site`.
- **Fonts and the hero photo are preloaded** (three woff2 files and the hero image, in the `<head>` of each page; the hero one is generated from `HERO_PHOTO`). The hero entrance animation only moves, it never starts at opacity 0, so it cannot delay LCP.
- **Responsive images everywhere:** gallery and home photos have 360, 480, 640, 800 and 980px WebP files, with `width`/`height` and accurate `sizes`, so the browser picks the smallest file that is sharp for the box. The logo has 96-288px (nav) and 160-480px (footer, dark) WebP files. The original `logo.png` and `logo-dark.png` are kept but no page loads them.
- **Cache headers** are in `_headers` (Netlify). Below-the-fold sections (FAQ, brands, footer) use `content-visibility: auto`.
- To measure, run Lighthouse in a private window with extensions off. Extensions (ad blockers in particular) add requests and delay to the numbers.

## Reviews
Google reviews live in `scripts/site-data.mjs` (`REVIEWS`; `home: true` shows on the home page, all five show on About). The "Read all our reviews on Google" link on the home page has an empty `href`: add the Google Business Profile reviews link.

## Branches, SEO and shared scripts
- **Two branches, one source.** `BRANCHES` in `scripts/site-data.mjs` holds each branch's WhatsApp number, address, payment text and coordinates. `npm run site` writes it to `js/branch-config.js`. **To do:** add Stella's Nyeri Till number there (search for `TODO(owner)`, also in `contact.html`).
- **`js/location-manager.js`** picks the active branch (branch landing page, then the saved choice, then Nakuru), saves it in `localStorage`, and updates anything marked `data-branch-phone`, `data-branch-whatsapp`, `data-branch-payment`, `data-branch-address`, `data-branch-hours`, `data-branch-name` or `data-branch-card`. The header pill switches branch in place on shared pages and moves between `/nakuru/` and `/nyeri/` on the landing pages.
- **Nyeri suggestion.** A first-time visitor on a shared page triggers one lookup to `ipwho.is`; if it says Nyeri, a dismissible banner offers the Nyeri branch. It never redirects, and a blocked lookup changes nothing. It is disclosed in the privacy policy.
- **Landing pages** `nakuru/index.html` and `nyeri/index.html` are generated from the home page by `npm run site`, with their own title, description, heading, a "pick up here" section and `Bakery` JSON-LD. `sitemap.xml` and `robots.txt` are generated too. `SITE_URL` in `site-data.mjs` is the Netlify address for now; change it when the custom domain is live.
- **Breadcrumbs** (`js/breadcrumbs.js`) read `data-crumb="Label"` from sections and follow the reader (Gallery > Birthdays > For women). Add the attribute to any new section.
- **Styled drop-downs** (`js/select.js`) enhance any `<select data-custom>`; the real select stays underneath for the form value.
- **New pages:** `404.html` (absolute paths, so it works at any URL depth), `privacy.html`, `terms.html`. Their wording is a plain draft written from the facts the client gave; have the client (or a lawyer) read them before launch.
- **Still to supply:** the Google reviews link (home page, empty on purpose), blog post pages (cards link to `#` for now), photos for muffins, Mother's day, Valentine's and men's birthdays, and real bios for Faith and Stella.
