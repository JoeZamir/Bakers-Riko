/* Order brief on the contact page: turns the form into a ready-to-send WhatsApp message for the chosen branch,
   and shows that branch's payment details under the branch field. */
(function () {
    const form = document.getElementById('order-form');
    const CFG = window.BRANCH_CONFIG;
    if (!form || !CFG) return;

    const fields = [['name', 'Name'], ['occasion', 'Occasion'], ['date', 'Date needed'], ['servings', 'Number of people'], ['flavours', 'Flavours'], ['design', 'Design idea']];
    const branchField = form.elements.branch;
    const note = form.querySelector('[data-branch-payment="form"]');
    const showPayment = () => { if (note) note.textContent = CFG[branchField.value].paymentInfo; };
    branchField.addEventListener('change', showPayment);
    showPayment();

    /* Pure: the message text for a branch and a set of form values */
    const buildMessage = (branch, values) => [
        `Hi Bakers Riko ${CFG[branch].name}, I would like to order a cake.`,
        ...fields.map(([key, label]) => [label, String(values.get(key) || '').trim()]).filter(([, v]) => v).map(([label, v]) => `${label}: ${v}`),
        'I will send my inspiration photo here.',
    ].join('\n');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const branch = branchField.value;
        const url = `https://wa.me/${CFG[branch].whatsappNumber}?text=${encodeURIComponent(buildMessage(branch, new FormData(form)))}`;
        window.open(url, '_blank', 'noopener');
    });
})();
