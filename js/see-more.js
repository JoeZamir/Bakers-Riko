/* "See more" for long gallery groups. Each .shots grid shows at most three rows; the rest sit
   behind a button. The number of items per row comes from CSS (--limit), so breakpoints live in
   one place (css/pages.css). Without JavaScript every photo stays visible. */
(function () {
    const grids = [...document.querySelectorAll('.shots')];
    if (!grids.length) return;

    const limitOf = (grid) => parseInt(getComputedStyle(grid).getPropertyValue('--limit'), 10);

    function apply(grid) {
        const items = [...grid.children];
        const limit = limitOf(grid);
        const expanded = grid.dataset.expanded === 'true';
        const button = grid.nextElementSibling;
        items.forEach((el, i) => {
            const hide = !expanded && i >= limit;
            if (el.hidden && !hide) el.classList.add('is-visible');
            el.hidden = hide;
        });
        button.hidden = items.length <= limit;
        button.textContent = expanded ? 'See less' : `See ${items.length - limit} more`;
        button.setAttribute('aria-expanded', String(expanded));
    }

    grids.forEach((grid, i) => {
        grid.id = grid.id || `shots-${i}`;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn--ghost see-more';
        button.setAttribute('aria-controls', grid.id);
        button.hidden = true;
        grid.after(button);
        button.addEventListener('click', () => {
            const wasExpanded = grid.dataset.expanded === 'true';
            grid.dataset.expanded = String(!wasExpanded);
            apply(grid);
            if (wasExpanded) grid.closest('.subgroup, .group').scrollIntoView({ block: 'start' });
        });
        apply(grid);
    });

    let timer;
    window.addEventListener('resize', () => {
        clearTimeout(timer);
        timer = setTimeout(() => grids.forEach(apply), 120);
    });
})();
