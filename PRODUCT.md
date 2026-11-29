# Product

<!-- impeccable:product-schema 1 -->

> Written from the client discovery questionnaire, the FIXES docs and the existing code. Impeccable's init interview was replaced by this because the person said to proceed; every fact below comes from those sources. Open decisions are marked.

## Platform

web

## Stack

Plain static HTML, CSS and vanilla JavaScript on Netlify (no framework). `scripts/build-site.mjs` regenerates repeated markup (header, footer, gallery, reviews).

## Users

People in Nakuru and Nyeri, Kenya, ordering a custom cake, cupcakes, muffins or a bento set for a birthday, wedding, graduation or office event. Almost all on a phone, on mobile data, often arriving from WhatsApp, Facebook or Google. They worry about three things before ordering: price ("how much per kg?"), trust (the baker's face is not on social media) and whether the design will come out as pictured.

## Product Purpose

Turn a visitor into a WhatsApp order enquiry for the right branch, and make the bakery feel trustworthy and real. Success: more WhatsApp orders, more wedding and event bookings, more corporate and bulk orders, a more professional presence. Outside Nakuru and Nyeri is not served yet.

## Positioning

Moist, not-too-sugary cakes with designs people have not seen elsewhere, made with quality ingredients at fair prices, with something of the person receiving the cake added to every design. "Quality shouldn't mean breaking the bank."

## Operating Context

- Two branches, each with its own owner, WhatsApp number and payment account: Nakuru (HQ; head baker and owner Liz/Kare; Tumsifu, near Mawanga; WhatsApp 0735 351 218; M-Pesa Till 6046144) and Nyeri (owner and head baker Stella Nyokabi; Old Batian, Nyeri; WhatsApp 0725 730 884; payment Till not yet provided, placeholder).
- Ordering: customer sends an inspiration photo with date, number of people, flavours and colours; the baker replies with a price and availability; details and time are confirmed; payment by Till only; pickup between 8 am and 6 pm. No delivery (rider or cab can collect).
- Faith (Liz's mother) is the CEO and the face of Bakers Riko. No further bio exists for Faith or Stella.
- Facebook intro: "Custom homemade cakes, cupcakes, & muffins. Baked with love & a pinch of magic."

## Capabilities and Constraints

- Gallery categories by event and by type: weddings, birthdays, celebrations (Father's day, Mother's day, Valentine's), milestones, bento sets (KES 1,000: a bento cake with matching cupcakes or muffins), cupcakes, muffins, corporate. Prices page to come once cake details and prices exist.
- Pages needed: home, gallery, about, blog, contact, 404, privacy policy, terms and conditions, and a landing page per branch (/nakuru, /nyeri).
- Open: Nyeri payment Till; Google Business Profile reviews link; blog post and recipe pages; Mother's day, Valentine's and muffin photos; Faith and Stella biographies.

## Brand Commitments

Existing logos and brand colours are binding and must not change (magenta and cobalt, with the black-and-white logo variants). Client preference: white-leaning, simple and elegant, brand colours used sparingly, never crowded, uniform. Client voice is warm, kind, creative and a little funny; copy should be transformed from her words, never quoted verbatim. Likes Kutiwa Cakes, Merul and Diya Cakes for their calm simplicity.

## Evidence on Hand

Real photos of 23 cakes (`assets/images/gallery/`), five Google reviews (`scripts/site-data.mjs`), photos of Faith and Stella, logos (`assets/images/brand/`). No prices, awards or statistics have been supplied; none may be invented.

## Product Principles

1. One clear next step on every screen: message the right branch on WhatsApp.
2. Show real cakes and real people before making claims; no invented proof.
3. Calm over crowded: few elements per screen, generous space, brand colour as an accent only.
4. Mobile first: if it is not right on a 360px phone it is not done.
5. Each branch is its own business: never mix numbers, tills or addresses.

## Accessibility & Inclusion

WCAG 2.2 AA as a floor: 4.5:1 text contrast, 44px touch targets, keyboard operable, visible focus, reduced-motion respected. Slow and metered mobile connections are the norm, so weight matters.
