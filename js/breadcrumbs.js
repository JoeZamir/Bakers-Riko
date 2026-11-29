/* Breadcrumbs that follow the reader. The static trail (Home > Page) comes from the HTML; sections marked data-crumb="Label"
   add the section being read, nested ones add a second level (Gallery > Birthdays > For women). Links jump back to the section. */
(function () {
    const nav = document.querySelector('.crumbs');
    const list = nav && nav.querySelector('.crumbs-list');
    const targets = [...document.querySelectorAll('[data-crumb]')];
    if (!list || !targets.length) return;

    const placeholder = !list.querySelector('a'); // home page: the static item is only a stand-in
    targets.forEach((el, i) => { if (!el.id) el.id = `crumb-${i}`; });
    const staticItems = placeholder ? [] : [...list.children];
    const isShown = (el) => !el.hidden && !el.closest('[hidden]');
    const readingLine = () => {
        const header = document.querySelector('.site-header');
        return (header ? header.offsetHeight : 0) + nav.offsetHeight + window.innerHeight * 0.18;
    };

    /* Pure: the sections containing the reading line, outermost first. Side-by-side siblings (two columns) never stack:
       a section only joins the trail when it sits inside the one before it. */
    const chain = (items, line) => items
        .filter((el) => isShown(el))
        .filter((el) => { const r = el.getBoundingClientRect(); return r.top <= line && r.bottom > line; })
        .reduce((trail, el) => (!trail.length || trail[trail.length - 1].contains(el) ? [...trail, el] : trail), []);

    let signature = '';
    function render() {
        const found = chain(targets, readingLine());
        const shown = targets.filter(isShown);
        const above = shown.filter((el) => el.getBoundingClientRect().top <= readingLine());
        const nearest = above.length ? [above[above.length - 1]] : shown.slice(0, 1);
        const fallback = found.length ? found : nearest; // between sections or past the end: keep the nearest one
        const key = fallback.map((el) => el.id).join('|');
        if (key === signature) return;
        signature = key;
        list.replaceChildren(...staticItems, ...fallback.map((el, i) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${el.id}`;
            a.textContent = el.dataset.crumb;
            if (i === fallback.length - 1) a.setAttribute('aria-current', 'location');
            li.append(a);
            return li;
        }));
        staticItems.forEach((li) => { const a = li.querySelector('a'); if (a) a.removeAttribute('aria-current'); });
    }

    let queued = false;
    const schedule = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; render(); }); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    window.addEventListener('filter:change', schedule);
    render();
})();
