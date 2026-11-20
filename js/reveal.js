/* Scroll reveal: adds .is-visible to [data-reveal] elements as they enter the viewport.
   Children of [data-reveal-group] get an automatic stagger index. */
(function () {
    const groups = document.querySelectorAll('[data-reveal-group]');
    groups.forEach((group) => {
        group.querySelectorAll(':scope > [data-reveal]').forEach((el, i) => el.style.setProperty('--i', i));
    });

    const targets = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('is-visible'));
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    targets.forEach((el) => observer.observe(el));
})();
