This is a plain static HTML, CSS, and vanilla JavaScript website hosted on Netlify (no React/Vue/build framework).

I want to create dedicated static location landing pages (`/nakuru/index.html` and `/nyeri/index.html`) to maximize local SEO in both Nakuru and Nyeri, Kenya, while keeping the codebase DRY, clean, and easy to maintain.

Please inspect my existing HTML/CSS/JS files first and implement the following architecture:

### 1. Static Folder & Clean URL Structure (Netlify-Ready)
Create two dedicated static pages using Netlify's clean directory routing:
- `/nakuru/index.html` → Accessible at `/nakuru`
- `/nyeri/index.html` → Accessible at `/nyeri`
- Keep root `/index.html` intact as the main homepage (with an active branch switcher and smart location prompt), and ensure all relative asset paths (`../css/...`, `../js/...`, `../images/...`) work properly inside `/nakuru/` and `/nyeri/`.

### 2. Shared Branch Configuration (`js/branch-config.js`)
Create a single vanilla JS configuration file `js/branch-config.js` containing the exact branch details so we don't hardcode phone numbers or payment details across multiple HTML files:

```js
const BRANCH_CONFIG = {
  nakuru: {
    name: "Nakuru",
    area: "Tumsifu, near Mawanga, Nakuru",
    whatsappNumber: "254735351218",
    displayPhone: "0735 351 218",
    paymentInfo: "Payment is through our M-Pesa Till number 6046144 only.",
    pickupHours: "8:00 am to 6:00 pm",
    coords: { lat: -0.3031, lng: 36.0800 }
  },
  nyeri: {
    name: "Nyeri",
    area: "Old Batian, Nyeri",
    whatsappNumber: "254725730884",
    displayPhone: "0725 730 884",
    paymentInfo: "[NYERI PAYMENT DETAILS PLACEHOLDER - e.g. Till / Paybill]",
    pickupHours: "8:00 am to 6:00 pm",
    coords: { lat: -0.4167, lng: 36.9500 }
  }
};
```

### 3. Dynamic Vanilla JS Hydration Across All Pages (`js/location-manager.js`)
Write a clean, dependency-free script (`js/location-manager.js`) included on all pages (`index.html`, `gallery.html`, `about.html`, `contact.html`, `nakuru/index.html`, `nyeri/index.html`) that:
1. **Detects Active Branch Priority:**
   - First checks if the current URL path starts with `/nyeri` or `/nakuru` (if so, sets that branch as active and saves it to `localStorage.setItem('bakersRikoBranch', branch)`).
   - Otherwise, checks `localStorage.getItem('bakersRikoBranch')` (defaulting to `'nakuru'` if none is saved).
2. **Automatically Updates Dynamic Elements via `data-branch-*` attributes:**
   - Any element with `data-branch-phone` updates its text and `tel:` link.
   - Any WhatsApp CTA button (`data-branch-whatsapp`) automatically routes to `https://wa.me{whatsappNumber}?text=...` (including inside the Gallery cake lightbox modal and Contact form!).
   - Payment instructions (`data-branch-payment`) and pickup address (`data-branch-address`) dynamically display the active branch's exact details.
3. **Header Branch Switcher Pill:**
   - Adds a compact, minimal branch toggle in the header (`Nakuru | Nyeri`) matching the existing design system so visitors can switch branches anytime. Clicking switches `localStorage` and either navigates to `/nakuru` or `/nyeri` (when on landing pages) or updates the active branch state on shared pages like `/gallery` and `/contact`.

### 4. SEO-Safe Geolocation Prompt (No Forced Redirects)
On initial visit (when `localStorage.getItem('bakersRikoBranch')` is not yet set and the user is not already on `/nyeri` or `/nakuru`):
- Perform a lightweight IP lookup (`https://ipwho.is` with silent error fallback so it never breaks the page if blocked).
- **Do NOT auto-redirect** (auto-redirects hurt Googlebot indexing and Kenyan mobile IPs often route through Nairobi).
- If detected city/region matches Nyeri (or is closer to Nyeri coordinates), display a sleek, dismissible bottom/top toast banner:
  *"Ordering in Nyeri? Switch to our Old Batian, Nyeri branch for local WhatsApp ordering & pickup."* with **[Use Nyeri Branch]** and **[Stay on Nakuru]** buttons.

### 5. Static Local SEO Hardcoding in `/nakuru/index.html` & `/nyeri/index.html`
Because Google indexes static HTML directly, hardcode the localized SEO tags inside each file's `<head>` and hero:
- **`/nakuru/index.html`:**
  - `<title>Custom Cakes in Nakuru | Moist Birthday & Wedding Cakes – Bakers Riko</title>`
  - `<meta name="description" content="Order moist, not-too-sugary custom cakes in Nakuru. Pickup at Tumsifu near Mawanga. Birthday, wedding, bento & graduation cakes baked fresh by Bakers Riko.">`
  - `<link rel="canonical" href="https://netlify.app">`
  - Embedded `Bakery` JSON-LD schema with Nakuru address (`Tumsifu, near Mawanga, Nakuru`) and `0735 351 218`.
- **`/nyeri/index.html`:**
  - `<title>Custom Cakes in Nyeri | Moist Birthday & Wedding Cakes – Bakers Riko</title>`
  - `<meta name="description" content="Order moist, not-too-sugary custom cakes in Nyeri. Pickup at Old Batian, Nyeri. Birthday, wedding, bento & graduation cakes baked fresh by Bakers Riko.">`
  - `<link rel="canonical" href="https://netlify.app">`
  - Embedded `Bakery` JSON-LD schema with Nyeri address (`Old Batian, Nyeri`) and `0725 730 884`.
- Update `sitemap.xml` (or create one at the root) listing `/`, `/nakuru`, `/nyeri`, `/gallery`, `/about`, `/blog`, and `/contact`.

Keep all existing CSS styling, fonts, colors, and the clean image-only gallery modal completely intact.
