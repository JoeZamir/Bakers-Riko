/* Order brief on the contact page: turns the form into a ready-to-send WhatsApp message for the chosen branch */
(function () {
    const form = document.getElementById('order-form');
    if (!form) return;

    const fields = [
        ['name', 'Name'],
        ['occasion', 'Occasion'],
        ['date', 'Date needed'],
        ['servings', 'Number of people'],
        ['flavours', 'Flavours'],
        ['design', 'Design idea'],
    ];

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const lines = fields
            .map(([key, label]) => [label, String(data.get(key) || '').trim()])
            .filter(([, value]) => value)
            .map(([label, value]) => `${label}: ${value}`);
        const branch = form.elements.branch;
        const text = ['Hi Bakers Riko, I would like to order a cake.', ...lines, 'I will send my inspiration photo here.'].join('\n');
        window.open(`https://wa.me/${branch.value}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });
})();
