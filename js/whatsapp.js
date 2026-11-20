/* Floating WhatsApp widget: branch picker, editable message, then hand-off to wa.me.
   Other scripts can open it with: window.dispatchEvent(new CustomEvent('wa:open', { detail: { design: 'Lemon cake' } })) */
(function () {
    const root = document.querySelector('.wa');
    if (!root) return;

    const toggle = root.querySelector('.wa-toggle');
    const panel = root.querySelector('.wa-panel');
    const closeBtn = root.querySelector('.wa-close');
    const message = root.querySelector('textarea');
    const send = root.querySelector('[data-wa-send]');

    function setOpen(open, focusToggle = true) {
        panel.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        if (open) message.focus(); else if (focusToggle) toggle.focus();
    }

    toggle.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
    closeBtn.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false);
    });

    window.addEventListener('wa:open', (e) => {
        const design = e.detail && e.detail.design;
        if (design) message.value = message.value.replace(/Design idea:.*/, `Design idea: a cake like "${design}"`);
        setOpen(true);
    });

    send.addEventListener('click', () => {
        const number = root.querySelector('input[name="wa-branch"]:checked').value;
        window.open(`https://wa.me/${number}?text=${encodeURIComponent(message.value.trim())}`, '_blank', 'noopener');
    });
})();
