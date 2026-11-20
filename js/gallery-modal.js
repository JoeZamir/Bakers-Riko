/* Cake detail modal. Each .shot button carries its details in data- attributes:
   data-tag, data-title, data-flavour, data-serves, data-desc, data-made, data-large (big image).
   Closes with the X, the Escape key, or a tap outside the card. */
(function () {
    const dialog = document.getElementById('cake-modal');
    if (!dialog) return;

    const img = dialog.querySelector('[data-m-img]');
    const tag = dialog.querySelector('[data-m-tag]');
    const title = dialog.querySelector('[data-m-title]');
    const meta = dialog.querySelector('[data-m-meta]');
    const desc = dialog.querySelector('[data-m-desc]');
    const made = dialog.querySelector('[data-m-made]');
    const order = dialog.querySelector('[data-m-order]');
    let currentTitle = '';

    function fill(shot) {
        const d = shot.dataset;
        currentTitle = d.title;
        img.src = d.large;
        img.alt = shot.querySelector('img').alt;
        tag.textContent = d.tag;
        title.textContent = d.title;
        desc.textContent = d.desc;
        made.textContent = d.made || '';
        made.hidden = !d.made;
        meta.replaceChildren(...[['Flavour', d.flavour], ['Serves', d.serves]]
            .filter(([, value]) => value)
            .map(([label, value]) => {
                const li = document.createElement('li');
                const k = document.createElement('span');
                k.textContent = label;
                li.append(k, value);
                return li;
            }));
        meta.hidden = !meta.children.length;
    }

    document.addEventListener('click', (e) => {
        const shot = e.target.closest('.shot[data-title]');
        if (!shot) return;
        fill(shot);
        dialog.showModal();
        document.body.classList.add('is-locked');
        dialog.scrollTop = 0;
        dialog.querySelector('.cake-modal-body').scrollTop = 0;
    });

    dialog.addEventListener('click', (e) => {
        const r = dialog.getBoundingClientRect();
        const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        if (outside || e.target.closest('[data-modal-close]')) dialog.close();
    });
    dialog.addEventListener('close', () => document.body.classList.remove('is-locked'));

    order.addEventListener('click', () => {
        dialog.close();
        window.dispatchEvent(new CustomEvent('wa:open', { detail: { design: currentTitle } }));
    });
})();
