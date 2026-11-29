/* Hash filter for gallery and blog.
   #weddings shows one group, #birthdays-women shows one sub group inside Birthdays,
   no hash or #all shows everything. Switching fades the old view out and the new one in (no flicker),
   then scrolls to the chosen group. Without JavaScript every group stays visible. */
(function () {
    const root = document.querySelector('[data-filter-root]');
    if (!root) return;

    const groups = [...root.querySelectorAll('[data-group]')];
    const chips = document.querySelectorAll('[data-filter-chip]');
    const subChips = root.querySelectorAll('[data-sub-chip]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* Pure: which group and sub group a hash key names */
    function resolve(key) {
        if (key === 'all') return { group: 'all', sub: null };
        if (groups.some((g) => g.dataset.group === key)) return { group: key, sub: null };
        for (const g of groups) {
            const prefix = g.dataset.group + '-';
            if (!key.startsWith(prefix)) continue;
            const sub = key.slice(prefix.length);
            if (g.querySelector(`[data-subgroup="${sub}"]`)) return { group: g.dataset.group, sub };
        }
        return { group: 'all', sub: null };
    }

    function apply() {
        const { group, sub } = resolve(window.location.hash.slice(1) || 'all');
        groups.forEach((g) => {
            g.hidden = group !== 'all' && g.dataset.group !== group;
            g.querySelectorAll('[data-subgroup]').forEach((s) => { s.hidden = Boolean(sub) && s.dataset.subgroup !== sub; });
        });
        chips.forEach((c) => c.setAttribute('aria-current', String(c.dataset.filterChip === group)));
        subChips.forEach((c) => {
            const parent = c.closest('[data-group]').dataset.group;
            const current = sub ? c.dataset.subChip === `${group}-${sub}` : c.dataset.subChip === parent;
            c.setAttribute('aria-current', String(current));
        });
        window.dispatchEvent(new Event('filter:change'));
    }

    /* Fade out, swap, fade in. The fade is a CSS class (.is-switching) that is always removed again,
       so a view can never be left invisible. A counter drops stale swaps if the reader taps quickly. */
    let swapId = 0;
    function swap() {
        const id = ++swapId;
        if (reduced.matches) { apply(); scrollToTarget(); return; }
        root.classList.add('is-switching');
        setTimeout(() => {
            if (id !== swapId) return;
            apply();
            scrollToTarget();
            requestAnimationFrame(() => root.classList.remove('is-switching'));
        }, 150);
    }
    function scrollToTarget() {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target && !target.hidden) target.scrollIntoView();
        else window.scrollTo({ top: Math.max(root.getBoundingClientRect().top + window.scrollY - 160, 0) });
    }

    window.addEventListener('hashchange', swap);
    window.addEventListener('pageshow', () => root.classList.remove('is-switching'));
    apply();
})();
