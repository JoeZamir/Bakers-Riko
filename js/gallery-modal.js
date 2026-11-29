/* Cake detail modal. Each .shot button carries its details in data- attributes:
   data-tag, data-title, data-flavour, data-serves, data-desc, data-made, data-large (big image).
   The photo grows out of the tile you tapped and shrinks back into it on close (a flying copy of the image, so the layout never jumps).
   Closes with the X, the Escape key, or a tap outside the card. Reduced motion: it simply appears. */
(function () {
    const dialog = document.getElementById('cake-modal');
    if (!dialog) return;

    const panel = dialog.querySelector('.cake-modal-panel');
    const img = dialog.querySelector('[data-m-img]');
    const tag = dialog.querySelector('[data-m-tag]');
    const title = dialog.querySelector('[data-m-title]');
    const meta = dialog.querySelector('[data-m-meta]');
    const desc = dialog.querySelector('[data-m-desc]');
    const made = dialog.querySelector('[data-m-made]');
    const order = dialog.querySelector('[data-m-order]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const OPEN_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';   // decelerate on arrival
    const CLOSE_EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';

    let state = 'closed'; // closed | opening | open | closing
    let origin = null;
    let ghost = null;
    let running = [];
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

    /* Pure: the transform that maps rect `to` onto rect `from` (both share the photo's aspect ratio) */
    const between = (from, to) => `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`;

    const makeGhost = (src, rect) => {
        const el = document.createElement('img');
        el.className = 'cake-flight';
        el.src = src;
        el.alt = '';
        el.setAttribute('aria-hidden', 'true');
        Object.assign(el.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
        dialog.append(el);
        return el;
    };
    const track = (animation) => { running.push(animation); return animation; };
    const cancelRunning = () => { running.forEach((a) => a.cancel()); running = []; };
    const tileImage = () => origin && origin.querySelector('img');
    const restoreImages = () => {
        if (ghost) { ghost.remove(); ghost = null; }
        img.style.visibility = '';
        const t = tileImage();
        if (t) t.style.visibility = '';
        dialog.classList.remove('is-opening', 'is-shown');
    };

    async function open(shot) {
        if (state !== 'closed') return;
        state = 'opening';
        origin = shot;
        fill(shot);
        document.body.classList.add('is-locked');
        dialog.classList.add('is-opening');
        dialog.showModal();
        panel.scrollTop = 0;
        dialog.querySelector('.cake-modal-body').scrollTop = 0;
        requestAnimationFrame(() => dialog.classList.add('is-shown'));
        if (reduced.matches) { restoreImages(); dialog.classList.add('is-shown'); state = 'open'; return; }

        try { await img.decode(); } catch { /* shown anyway */ }
        if (state !== 'opening') return;
        const from = tileImage().getBoundingClientRect();
        const to = img.getBoundingClientRect();
        ghost = makeGhost(tileImage().currentSrc || tileImage().src, to);
        tileImage().style.visibility = 'hidden';
        const flight = track(ghost.animate([{ transform: between(from, to) }, { transform: 'none' }], { duration: 380, easing: OPEN_EASE, fill: 'both' }));
        track(panel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 90, easing: 'ease-out', fill: 'backwards' }));
        try { await flight.finished; } catch { return; }
        if (state !== 'opening') return;
        restoreImages();
        dialog.classList.add('is-shown');
        running = [];
        state = 'open';
    }

    async function close(afterClose) {
        if (state === 'closed' || state === 'closing') return;
        cancelRunning();
        restoreImages();
        state = 'closing';
        const t = tileImage();
        const done = () => { restoreImages(); cancelRunning(); dialog.close(); state = 'closed'; if (afterClose) afterClose(); };
        if (reduced.matches || !t) return done();

        const from = img.getBoundingClientRect();
        const to = t.getBoundingClientRect();
        ghost = makeGhost(img.currentSrc || img.src, from);
        img.style.visibility = 'hidden';
        t.style.visibility = 'hidden';
        dialog.classList.remove('is-shown');
        dialog.classList.add('is-opening');
        const flight = track(ghost.animate([{ transform: 'none' }, { transform: between(to, from) }], { duration: 300, easing: CLOSE_EASE, fill: 'both' }));
        track(panel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'both' }));
        try { await flight.finished; } catch { /* cancelled */ }
        done();
    }

    document.addEventListener('click', (e) => {
        const shot = e.target.closest('.shot[data-title]');
        if (shot) open(shot);
    });
    dialog.addEventListener('click', (e) => {
        const r = panel.getBoundingClientRect();
        const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        if (outside || e.target.closest('[data-modal-close]')) close();
    });
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dialog.addEventListener('close', () => { document.body.classList.remove('is-locked'); if (state !== 'closed') { cancelRunning(); restoreImages(); state = 'closed'; } });
    order.addEventListener('click', () => close(() => window.dispatchEvent(new CustomEvent('wa:open', { detail: { design: currentTitle } }))));
})();
