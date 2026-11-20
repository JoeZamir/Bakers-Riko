/* Single source for the Gallery menu, the gallery page and the home category cards.
   Edit here, then run `npm run site` to rewrite those parts of the HTML.
   Titles and descriptions are placeholders written from the photos; replace them with the client's. */

export const CATEGORIES = [
    { id: 'weddings', label: 'Weddings', blurb: 'Tiered, tender and made with care.', home: 'Tiered, tender and made with care.', cover: 'weddings-three-tier-emerald', subs: [] },
    {
        id: 'birthdays', label: 'Birthdays', blurb: 'Separated by who the cake is for, so it is easier to picture yours.', home: 'Personal touches for every age.', cover: 'birthdays-women-white-cake-burgundy-rose',
        subs: [
            { id: 'women', label: 'For women' },
            { id: 'men', label: 'For men' },
            { id: 'girls', label: 'For girls' },
            { id: 'boys', label: 'For boys' },
        ],
    },
    {
        id: 'milestones', label: 'Milestones', blurb: 'Graduations, anniversaries and big firsts.', home: 'Graduations, anniversaries and big firsts.', cover: 'milestones-graduation-grade-1',
        subs: [
            { id: 'anniversaries', label: 'Anniversaries' },
            { id: 'graduations', label: 'Graduations' },
            { id: 'promotions', label: 'Promotions' },
            { id: 'achievements', label: 'Achievements' },
            { id: 'retirements', label: 'Retirements' },
        ],
    },
    { id: 'custom', label: 'Custom and themed', blurb: 'Your idea, built from your inspiration.', home: 'Your idea, built from your inspiration.', cover: 'custom-cupcake-bouquet', subs: [] },
    {
        id: 'corporate', label: 'Corporate', blurb: 'Launches, team meetings and brand moments.', home: 'Events, meeting treats and branded cakes.', cover: 'corporate-branded-red-roses',
        subs: [
            { id: 'events', label: 'Events' },
            { id: 'treats', label: 'Treats' },
            { id: 'branded', label: 'Branded cakes' },
        ],
    },
];

export const HERO_PHOTO = { stem: 'birthdays-women-lilac-butterfly-arch', alt: 'Lilac cake with a sugar rose, pleated fan, arch and pastel butterflies' };

// stem = file name without the -480/-800/-980.webp suffix
export const PHOTOS = [
    { stem: 'birthdays-women-white-cake-burgundy-rose', group: 'birthdays', sub: 'women', title: 'White cake with a burgundy rose', alt: 'Tall white buttercream cake with a burgundy rose, cream blooms and a gold Happy Birthday topper', desc: 'Ridged white buttercream with a deep burgundy rose, cream blooms and a gold bead border. A gold script Happy Birthday topper sits on the front.' },
    { stem: 'birthdays-women-vintage-cake-black-bows', group: 'birthdays', sub: 'women', title: 'Vintage cake with black bows', alt: 'White vintage-style cake with a piped shell border, black ribbon bows and a hand-lettered age', desc: 'A white vintage-style cake with a piped shell border, black satin bows and tiny hearts and flowers. The top is hand-lettered in black.' },
    { stem: 'birthdays-women-pink-pearl-holographic', group: 'birthdays', sub: 'women', title: 'Pink cake with pearls and holographic script', alt: 'Pink buttercream cake scattered with silver pearls and a holographic Happy Birthday topper', desc: 'Soft pink buttercream dotted with silver pearls, finished with a holographic Happy Birthday topper and butterfly and heart accents.' },
    { stem: 'birthdays-women-lilac-butterfly-arch', group: 'birthdays', sub: 'women', title: 'Lilac cake with butterflies and arch', alt: 'Lilac cake topped with a sugar rose, pleated fan, arch, pastel butterflies and a Happy Birthday plaque', desc: 'A dove-grey and lilac cake styled with a sugar rose, pleated fan, sculpted arch, pastel butterflies and glossy pearls.' },
    { stem: 'birthdays-women-50th-pink-brushstrokes', group: 'birthdays', sub: 'women', title: 'Fiftieth with pink brushstrokes', alt: 'White cake with pink petal brushstrokes, gold pearls and a gold number 50 topper', desc: 'White buttercream painted with pink petal strokes and gold pearls, on a gold board with a gold 50 topper.' },
    { stem: 'birthdays-women-leopard-big-mama', group: 'birthdays', sub: 'women', title: 'Leopard print Big Mama cake', alt: 'Round cake wrapped in leopard print with pink and brown piping and a Big Mama Happy Birthday banner', desc: 'A leopard-print wrap with chocolate-brown and pink piping, and a Big Mama banner across the top.' },
    { stem: 'birthdays-women-leopard-my-love', group: 'birthdays', sub: 'women', title: 'Leopard cake for My Love', alt: 'Leopard print cake with a pink piped border and Big Mama print on top, lettered MY LOVE', desc: 'Leopard print with a pink rosette border and an edible Big Mama print on top, with My Love lettered on the board.' },
    { stem: 'birthdays-men-dad-green-ombre', group: 'birthdays', sub: 'men', title: 'Green ombre cake for Dad', alt: 'Tall cake in layered green shades with rose-gold edges on a black board lettered DAD', desc: 'Layered green ombre buttercream with rose-gold edges and a swirled silver top, on a black board lettered DAD.' },
    { stem: 'birthdays-men-dad-blue-chocolate-bars', group: 'birthdays', sub: 'men', title: 'Blue cake with chocolate bars', alt: 'Blue ribbed cake with a DAD topper and chocolate bar details around the base', desc: 'Blue buttercream in ribbed tones, a DAD topper and chocolate bar details around the base.' },
    { stem: 'birthdays-girls-5th-cartoon-girl', group: 'birthdays', sub: 'girls', title: 'Fifth birthday with cartoon girl', alt: 'Cream cake with pink piped borders, a cartoon girl print and a number 5 Happy Birthday topper', desc: 'Cream buttercream with pink rope borders and gold pearls, a cartoon girl cut-out on the side and a layered name topper.' },
    { stem: 'birthdays-boys-5th-spiderman', group: 'birthdays', sub: 'boys', title: 'Spider-Man fifth birthday cake', alt: 'White cake with football hexagons, a red target number 5 and a Spider-Man figure', desc: 'A football-panel and target design in red and black, topped with a Spider-Man figure and a web of black acrylic.' },
    { stem: 'weddings-bride-figurine', group: 'weddings', title: 'Bride figurine, Forever Starts Today', alt: 'White pearl-studded cake with a bride figurine in a lace gown beside a large white rose', desc: 'A pearl-studded white cake with a lace-gowned bride figurine seen from behind, a large white rose and a Forever Starts Today ribbon.' },
    { stem: 'weddings-three-tier-emerald', group: 'weddings', title: 'Three tiers in emerald and taupe', alt: 'Three-tier wedding cake in taupe and emerald green with a gold Forever Starts Today topper and sugar roses', desc: 'Three tiers in taupe and emerald with a ruffled base, sugar roses and a gold Forever Starts Today plaque, on a mirrored stand.' },
    { stem: 'weddings-bride-to-be', group: 'weddings', title: 'Bride-to-be cake with dark roses', alt: 'Half-round terracotta orange cake with a gold Bride to Be ring topper and dark and white sugar roses', desc: 'A half-round terracotta cake with a gold Bride to Be ring topper and a cluster of black, white and burgundy roses.' },
    { stem: 'milestones-anniversary-lilac-rosettes', group: 'milestones', sub: 'anniversaries', title: 'Anniversary cake with matching cupcakes', alt: 'Lilac and white rosette cake with a Mr and Mrs topper and two lilac cupcakes lettered Happy and 28th', desc: 'Lilac and white rosettes with a Mr & Mrs topper, boxed with two matching cupcakes lettered for the 28th.' },
    { stem: 'milestones-graduation-grade-1', group: 'milestones', sub: 'graduations', title: 'Welcome to Grade 1 graduation cake', alt: 'White cake with a graduation cap, ABC blocks, balloons and a Welcome to Grade 1 plaque', desc: 'A graduation cap on top, with ABC blocks, balloons and pencils and a Welcome to Grade 1 plaque.' },
    { stem: 'milestones-congrats-butterflies', group: 'milestones', sub: 'achievements', title: 'Congratulations cake with butterflies', alt: 'Small lilac cake with sugar butterflies and two cupcakes in a clear display box', desc: 'A small lilac cake dressed with sugar butterflies, boxed in a clear gift case with two matching cupcakes.' },
    { stem: 'custom-cupcake-bouquet', group: 'custom', title: 'Cupcake bouquet', alt: 'Bouquet of pink, lilac and white buttercream roses with green leaves, made of cupcakes', desc: 'Cupcakes arranged as a bouquet of pink, lilac and white buttercream roses with piped green leaves and stems.' },
    { stem: 'corporate-events-comedy-poster-cake', group: 'corporate', sub: 'events', title: 'Comedy night poster cake', alt: 'Square cake wrapped in a Room Service comedy night poster with sculpted cushions behind it', desc: 'A square cake printed with the Room Service comedy night poster, styled with sculpted cushions and a gold marble backdrop.' },
    { stem: 'corporate-events-comedy-easel', group: 'corporate', sub: 'events', title: 'Event poster cake on an easel', alt: 'Printed Nakuru Unfiltered comedy night poster cake displayed on a wooden easel', desc: 'The Nakuru Unfiltered comedy night poster printed onto a cake and shown on a wooden easel.' },
    { stem: 'corporate-treats-grey-rosettes', group: 'corporate', sub: 'treats', title: 'Grey rosette cupcakes', alt: 'Three cupcakes with grey buttercream rosettes, white pearls and copper beads in a box', desc: 'Grey buttercream rosettes finished with white pearls and copper beads. A good fit for meetings and office treat boxes.' },
    { stem: 'corporate-treats-pink-roses', group: 'corporate', sub: 'treats', title: 'Pink rose cupcake box', alt: 'Box of cupcakes with pink buttercream rose swirls', desc: 'A box of cupcakes piped with pink buttercream roses, ready to hand out at a meeting or launch.' },
    { stem: 'corporate-branded-red-roses', group: 'corporate', sub: 'branded', title: 'Branded cake with red roses', alt: 'White cake with a printed brand logo on top, pink piped border, red sugar roses and green leaves', desc: 'A white cake carrying the client logo on an edible print, edged in pink piping with red sugar roses and green leaves.' },
];
