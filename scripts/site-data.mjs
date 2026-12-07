/* Single source for the Gallery menu, the gallery page and the home category cards.
   Edit here, then run `npm run site` to rewrite those parts of the HTML.
   Titles and descriptions are placeholders written from the photos; replace them with the client's. */

export const CATEGORIES = [
  {
    id: "weddings",
    label: "Weddings",
    blurb: "Tiered, tender and made with care.",
    home: true,
    homeLine: "Tiered, tender and made with care.",
    cover: "weddings-three-tier-emerald",
    subs: [
      { id: "wedding-cakes", label: "Wedding cakes" },
      { id: "bride-to-be", label: "Bride to be" },
    ],
  },
  {
    id: "birthdays",
    label: "Birthdays",
    blurb:
      "Separated by who the cake is for, so it is easier to picture yours.",
    home: true,
    homeLine: "Personal touches for every age.",
    cover: "birthdays-women-white-cake-burgundy-rose",
    subs: [
      { id: "women", label: "For women" },
      { id: "men", label: "For men" },
      { id: "girls", label: "For girls" },
      { id: "boys", label: "For boys" },
    ],
  },
  {
    id: "bento",
    label: "Bento sets",
    blurb:
      "A small cake with a set of cupcakes or muffins in the same flavour. KES 1,000.",
    home: true,
    homeLine: "A small cake with matching cupcakes.",
    cover: "bento-pink-pearl-with-cupcakes",
    subs: [],
  },
  {
    id: "cupcakes",
    label: "Cupcakes",
    blurb: "Piped one by one, by the box or the bouquet.",
    home: true,
    homeLine: "Piped by the box, or as a bouquet.",
    cover: "cupcakes-1",
    subs: [],
  },
  {
    id: "muffins",
    label: "Muffins",
    blurb: "Soft, moist and baked to order.",
    home: false,
    cover: null,
    subs: [],
  },
  {
    id: "celebrations",
    label: "Celebrations",
    blurb: "For the people we love, on the days we set aside for them.",
    home: false,
    cover: "celebrations-fathers-day-green-ombre",
    subs: [
      { id: "fathers-day", label: "Father's day" },
      { id: "mothers-day", label: "Mother's day" },
      { id: "valentines", label: "Valentine's" },
    ],
  },
  {
    id: "milestones",
    label: "Milestones",
    blurb: "Graduations, anniversaries and big firsts.",
    home: false,
    homeLine: "Graduations, anniversaries and big firsts.",
    cover: "milestones-graduation-grade-1",
    subs: [
      { id: "graduations", label: "Graduations" },
      { id: "anniversaries", label: "Anniversaries" },
      { id: "promotions", label: "Promotions" },
      { id: "achievements", label: "Achievements" },
      { id: "retirements", label: "Retirements" },
    ],
  },
  {
    id: "corporate",
    label: "Corporate",
    blurb: "Launches, team meetings and brand moments.",
    home: true,
    homeLine: "Events, meeting treats and branded cakes.",
    cover: "corporate-branded-red-roses",
    subs: [
      { id: "events", label: "Events" },
      { id: "treats", label: "Treats" },
      { id: "branded", label: "Branded cakes" },
    ],
  },
];

/* A category or group with no photos yet is left out of the menu and the gallery until its first photo is added. */
export const hasPhotos = (group, sub) =>
  PHOTOS.some((p) => p.group === group && (!sub || p.sub === sub));
export const visibleCategories = () =>
  CATEGORIES.filter((c) => hasPhotos(c.id)).map((c) => ({
    ...c,
    subs: c.subs.filter((s) => hasPhotos(c.id, s.id)),
  }));

export const HERO_PHOTO = {
  stem: "birthdays-women-lilac-butterfly-arch",
  alt: "Lilac cake with a sugar rose, pleated fan, arch and pastel butterflies",
};

// stem = file name without the -360/-480/-640/-800/-980.webp suffix.
// Optional per photo, shown in the cake modal (left out when empty):
//   flavour: 'Lemon and vanilla'   serves: '10 to 12'   allergens: 'eggs and gluten' (shown as "Contains eggs and gluten." before the standard line)
export const PHOTOS = [
  {
    stem: "birthdays-women-white-cake-burgundy-rose",
    group: "birthdays",
    sub: "women",
    title: "1 kg Mary Birthday Cake",
    alt: "Tall white buttercream cake with a burgundy rose, cream blooms and a gold Happy Birthday topper",
    desc: "Made for the special woman who loves a moist cake without too much sugar, in a simple design that is still unique. KES 2,700, toppers included.",
    flavour: "Berry explosion with blueberry sauce",
    allergens: "eggs and gluten",
  },
  {
    stem: "bento-pink-pearl-with-cupcakes",
    group: "bento",
    title: "1 kg Fuchsia Party Cake",
    alt: "Small pink cake with silver pearls and holographic lettering beside a box of three pink rosette cupcakes",
    desc: "Made for the babe who is growing from a girl into a woman. KES 2,700.",
    flavour: "Lemon poppy and orange poppy with lemon curd",
    allergens: "eggs and gluten",
  },
  {
    stem: "bento-vintage-black-bows",
    group: "bento",
    title: "1 kg White Luna Cake",
    alt: "White vintage-style cake with a piped shell border, black ribbon bows and a hand-lettered age",
    desc: "Made for the lady who loves simplicity and class. KES 2,700, toppers included.",
    flavour: "Black Forest with soaked cherry filling",
    allergens: "eggs and gluten",
  },
  {
    stem: "birthdays-women-lilac-butterfly-arch",
    group: "birthdays",
    sub: "women",
    title: "Lilac cake with butterflies and arch",
    alt: "Lilac cake topped with a sugar rose, pleated fan, arch, pastel butterflies and a Happy Birthday plaque",
    desc: "A dove-grey and lilac cake styled with a sugar rose, pleated fan, sculpted arch, pastel butterflies and glossy pearls.",
  },
  {
    stem: "birthdays-women-50th-pink-brushstrokes",
    group: "birthdays",
    sub: "women",
    title: "Fiftieth with pink brushstrokes",
    alt: "White cake with pink petal brushstrokes, gold pearls and a gold number 50 topper",
    desc: "White buttercream painted with pink petal strokes and gold pearls, on a gold board with a gold 50 topper.",
  },
  {
    stem: "birthdays-women-leopard-big-mama",
    group: "birthdays",
    sub: "women",
    title: "Leopard print Big Mama cake",
    alt: "Round cake wrapped in leopard print with pink and brown piping and a Big Mama Happy Birthday banner",
    desc: "A leopard-print wrap with chocolate-brown and pink piping, and a Big Mama banner across the top.",
  },
  {
    stem: "birthdays-women-leopard-my-love",
    group: "birthdays",
    sub: "women",
    title: "Leopard cake for My Love",
    alt: "Leopard print cake with a pink piped border and Big Mama print on top, lettered MY LOVE",
    desc: "Leopard print with a pink rosette border and an edible Big Mama print on top, with My Love lettered on the board.",
  },
  {
    stem: "celebrations-fathers-day-green-ombre",
    group: "celebrations",
    sub: "fathers-day",
    title: "Green ombre cake for Dad",
    alt: "Tall cake in layered green shades with rose-gold edges on a black board lettered DAD",
    desc: "Layered green ombre buttercream with rose-gold edges and a swirled silver top, on a black board lettered DAD.",
  },
  {
    stem: "celebrations-fathers-day-blue-chocolate-bars",
    group: "celebrations",
    sub: "fathers-day",
    title: "Blue cake with chocolate bars",
    alt: "Blue ribbed cake with a DAD topper and chocolate bar details around the base",
    desc: "Blue buttercream in ribbed tones, a DAD topper and chocolate bar details around the base.",
  },
  {
    stem: "birthdays-girls-5th-cartoon-girl",
    group: "birthdays",
    sub: "girls",
    title: "Fifth birthday with cartoon girl",
    alt: "Cream cake with pink piped borders, a cartoon girl print and a number 5 Happy Birthday topper",
    desc: "Cream buttercream with pink rope borders and gold pearls, a cartoon girl cut-out on the side and a layered name topper.",
  },
  {
    stem: "birthdays-boys-5th-spiderman",
    group: "birthdays",
    sub: "boys",
    title: "Spider-Man fifth birthday cake",
    alt: "White cake with football hexagons, a red target number 5 and a Spider-Man figure",
    desc: "A football-panel and target design in red and black, topped with a Spider-Man figure and a web of black acrylic.",
  },
  {
    stem: "weddings-bride-figurine",
    group: "weddings",
    sub: "wedding-cakes",
    title: "Bride figurine, Forever Starts Today",
    alt: "White pearl-studded cake with a bride figurine in a lace gown beside a large white rose",
    desc: "A pearl-studded white cake with a lace-gowned bride figurine seen from behind, a large white rose and a Forever Starts Today ribbon.",
  },
  {
    stem: "weddings-three-tier-emerald",
    group: "weddings",
    sub: "wedding-cakes",
    title: "Three tiers in emerald and taupe",
    alt: "Three-tier wedding cake in taupe and emerald green with a gold Forever Starts Today topper and sugar roses",
    desc: "Three tiers in taupe and emerald with a ruffled base, sugar roses and a gold Forever Starts Today plaque, on a mirrored stand.",
  },
  {
    stem: "weddings-bride-to-be",
    group: "weddings",
    sub: "bride-to-be",
    title: "Bride-to-be cake with dark roses",
    alt: "Half-round terracotta orange cake with a gold Bride to Be ring topper and dark and white sugar roses",
    desc: "A half-round terracotta cake with a gold Bride to Be ring topper and a cluster of black, white and burgundy roses.",
  },
  {
    stem: "bento-anniversary-lilac-rosettes",
    group: "bento",
    title: "Bento + 2 cupcakes",
    alt: "Lilac and white rosette cake with a Mr and Mrs topper and two lilac cupcakes lettered Happy and 28th",
    desc: "A bento cake with two matching cupcakes, for only KES 1,000. A lovely way to surprise someone you love.",
    flavour: "Mixed berries with cherry filling",
    allergens: "eggs and gluten",
  },
  {
    stem: "milestones-graduation-grade-1",
    group: "milestones",
    sub: "graduations",
    title: "Welcome to Grade 1 graduation cake",
    alt: "White cake with a graduation cap, ABC blocks, balloons and a Welcome to Grade 1 plaque",
    desc: "A graduation cap on top, with ABC blocks, balloons and pencils and a Welcome to Grade 1 plaque.",
  },
  {
    stem: "bento-congrats-butterflies",
    group: "bento",
    title: "Congratulations bento set",
    alt: "Small lilac cake with sugar butterflies and two cupcakes in a clear display box",
    desc: "A small lilac cake dressed with sugar butterflies, boxed in a clear gift case with two matching cupcakes.",
  },
  {
    stem: "cupcakes-bouquet",
    group: "cupcakes",
    title: "Cupcake bouquet",
    alt: "Bouquet of pink, lilac and white buttercream roses with green leaves, made of cupcakes",
    desc: "Cupcakes arranged as a bouquet of pink, lilac and white buttercream roses with piped green leaves and stems.",
  },
  {
    stem: "corporate-events-comedy-poster-cake",
    group: "corporate",
    sub: "events",
    title: "Comedy night poster cake",
    alt: "Square cake wrapped in a Room Service comedy night poster with sculpted cushions behind it",
    desc: "A square cake printed with the Room Service comedy night poster, styled with sculpted cushions and a gold marble backdrop.",
  },
  {
    stem: "corporate-events-comedy-easel",
    group: "corporate",
    sub: "events",
    title: "Event poster cake on an easel",
    alt: "Printed Nakuru Unfiltered comedy night poster cake displayed on a wooden easel",
    desc: "The Nakuru Unfiltered comedy night poster printed onto a cake and shown on a wooden easel.",
  },
  {
    stem: "cupcakes-grey-rosettes",
    group: "cupcakes",
    title: "Grey rosette cupcakes",
    alt: "Three cupcakes with grey buttercream rosettes, white pearls and copper beads in a box",
    desc: "Grey buttercream rosettes finished with white pearls and copper beads. Boxed for sharing, and a good fit for meetings and office treats.",
  },
  {
    stem: "cupcakes-pink-roses",
    group: "cupcakes",
    title: "Pink rose cupcake box",
    alt: "Box of cupcakes with pink buttercream rose swirls",
    desc: "A box of cupcakes piped with pink buttercream roses, ready to hand out at a meeting or launch.",
  },
  {
    stem: "corporate-branded-red-roses",
    group: "corporate",
    sub: "branded",
    title: "Branded cake with red roses",
    alt: "White cake with a printed brand logo on top, pink piped border, red sugar roses and green leaves",
    desc: "A white cake carrying the client logo on an edible print, edged in pink piping with red sugar roses and green leaves.",
  },
];

/* Google reviews (from the client's screenshots). `home: true` shows on the home page; the About page shows all.
   Spelling fixed in J.K Waweru's review ("pasteries" -> "pastries"); emoji left out. */
export const REVIEWS = [
  {
    name: "Jynette Danielles",
    home: false,
    text: "What I ordered is what I got...the most beautiful cake to ever exist honestly!!! Thank you so much bakersriko.",
  },
  {
    name: "Upper Gilgil Water Resource Users",
    home: true,
    text: "Everyone loved how yummy & well balanced the cakes were. Thank you so much Bakers Riko for delivering on time & being very professional while at it. We definitely recommend you.",
  },
  {
    name: "Dr. Karimi Ngeera",
    home: true,
    text: "The cake was amazing!! It was a short notice order and she did an excellent job. We even got free cupcakes on the side. We truly enjoyed the cake.",
  },
  {
    name: "J.K Waweru",
    home: true,
    text: "I love a creative approach to everyday things and Bakers Riko sure do scratch that itch everytime I make an order. Delicious and exquisite pastries every time.",
  },
  {
    name: "Kipngetich Eric Ko",
    home: false,
    text: "I loved the service given and the cakes are so moist, wooow! I loved it.",
  },
];

/* The two branches. Each is its own business: its own owner, WhatsApp number and payment account.
   `npm run site` writes this into js/branch-config.js, which every page's JavaScript reads. */
export const BRANCHES = {
  nakuru: {
    name: "Nakuru",
    role: "Headquarters",
    area: "Tumsifu, near Mawanga, Nakuru",
    areaShort: "Tumsifu, near Mawanga",
    whatsappNumber: "254735351218",
    displayPhone: "0735 351 218",
    paymentInfo: "Payment is through our M-Pesa Till number 6046144 only.",
    till: "6046144",
    pickupHours: "8:00 am to 6:00 pm",
    coords: { lat: -0.3031, lng: 36.08 },
  },
  nyeri: {
    name: "Nyeri",
    role: "Branch",
    area: "Old Batian, Nyeri",
    areaShort: "Old Batian, Nyeri",
    whatsappNumber: "254725730884",
    displayPhone: "0725 730 884",
    // TODO(owner): add the Nyeri Till number here and in paymentInfo when Stella has it. Until then customers are told it is shared on WhatsApp.
    paymentInfo:
      "Nyeri has its own payment account. We share the details on WhatsApp when your order is confirmed.",
    till: null,
    pickupHours: "8:00 am to 6:00 pm",
    coords: { lat: -0.4167, lng: 36.95 },
  },
};
export const SITE_URL = "https://bakersrikobakes.netlify.app"; // change once the custom domain is live

/* The credit in the footer. Put your Google profile link in `url`, then run npm run site. */
export const DESIGNER = {
  name: "Joe Zamir",
  url: "#", // TODO(owner): your Google profile link
};
