
const products = [
  {
    index: "01",
    title: "Celebration Cakes",
    blurb: "Tall, sculpted, and unmistakably yours.",
    notes: "Buttermilk sponge · Swiss meringue · Hand-painted detail",
    image: "/assets/cake-celebration.jpg",
  },
  {
    index: "02",
    title: "Gourmet Cupcakes",
    blurb: "Small bites, fully orchestrated.",
    notes: "Vanilla bean · Magenta swirl · Edible gold",
    image: "/assets/cake-cupcakes.jpg",
  },
  {
    index: "03",
    title: "Cheesecakes",
    blurb: "Baked low and slow until silk-smooth.",
    notes: "New York style · Local berry coulis · Graham base",
    image: "/assets/cake-cheesecake.jpg",
  },
  {
    index: "04",
    title: "Fudge Brownies",
    blurb: "Crackled tops, molten centres.",
    notes: "70% cacao · Brown butter · Maldon flake",
    image: "/assets/cake-brownies.jpg",
  },
  {
    index: "05",
    title: "Artisan Cookies",
    blurb: "Tin-ready, gift-ready, snack-ready.",
    notes: "Chocolate chip · Oat lace · Pink iced sugar",
    image: "/assets/cake-cookies.jpg",
  },
  {
    index: "06",
    title: "Custom Tiered",
    blurb: "Weddings, milestones, statement pieces.",
    notes: "Sugar florals · Hand-piped vines · Bespoke palette",
    image: "/assets/cake-custom.jpg",
  },
];

const steps = [
  {
    n: "01",
    t: "Reach out",
    d: "Send a WhatsApp with your date, headcount and any inspiration images.",
  },
  {
    n: "02",
    t: "Design & quote",
    d: "We confirm flavour, dimensions and finish — and lock your weekend slot.",
  },
  {
    n: "03",
    t: "Bake & hand-off",
    d: "Cake is baked fresh on the day. Collect from Milimani or arrange local delivery.",
  },
];

const stepsEl = document.querySelector('.steps');

steps.map((step) => {
    const item = document.createElement('li');

    item.innerHTML = `
        <span>${step.n}</span>
        <div>
            <h3>${step.t}</h3>
            <p>${step.d}</p>
        </div>
    `;
    stepsEl.appendChild(item)
})


const productGrid = document.querySelector('.cake-grid');

products.map((product) => {

    const card = document.createElement('div');
    card.classList = 'cake-product-container'

    card.innerHTML = `
        <div class="cake-img-container">
            <img
                src="${product.image}"
                alt="${product.title}"
            />
        </div>
        <span class="cake-index">
            ${product.index}
        </span>
        <h3>${product.title}</h3>
        <p class="blurb">${product.blurb}</p>
        <p class="notes">${product.notes}</p>
    `
    productGrid.appendChild(card);
})



