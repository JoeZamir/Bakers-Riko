/* Styled drop-downs. Each <select data-custom> keeps working underneath (form value, validation, no-JS fallback);
   this adds a button + listbox in the site's design, with keyboard support (arrows, Home/End, type-ahead, Enter, Escape). */
(function () {
    const selects = [...document.querySelectorAll('select[data-custom]')];
    if (!selects.length) return;
    let openOne = null;

    function enhance(select) {
        const wrap = document.createElement('div');
        wrap.className = 'cselect';
        select.before(wrap);
        wrap.append(select);
        select.classList.add('cselect-native');
        select.tabIndex = -1;
        select.setAttribute('aria-hidden', 'true');

        const label = document.querySelector(`label[for="${select.id}"]`);
        const button = document.createElement('button');
        button.type = 'button';
        button.id = `${select.id}-btn`;
        button.className = 'cselect-btn';
        button.setAttribute('role', 'combobox');
        button.setAttribute('aria-haspopup', 'listbox');
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-controls', `${select.id}-list`);
        if (label) { label.setAttribute('for', button.id); button.setAttribute('aria-labelledby', `${label.id || (label.id = `${select.id}-label`)}`); }
        button.innerHTML = '<span class="cselect-value"></span><svg class="icon icon--line" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

        const listbox = document.createElement('ul');
        listbox.id = `${select.id}-list`;
        listbox.className = 'cselect-list';
        listbox.setAttribute('role', 'listbox');
        listbox.hidden = true;
        if (label) listbox.setAttribute('aria-labelledby', label.id);
        const options = [...select.options].map((o, i) => {
            const li = document.createElement('li');
            li.id = `${select.id}-opt-${i}`;
            li.setAttribute('role', 'option');
            li.dataset.value = o.value;
            li.textContent = o.textContent;
            listbox.append(li);
            return li;
        });
        wrap.append(button, listbox);

        let index = Math.max(select.selectedIndex, 0);
        let typed = '';
        let typedTimer;

        const paint = () => {
            const current = select.options[select.selectedIndex];
            button.querySelector('.cselect-value').textContent = current ? current.textContent : '';
            button.classList.toggle('is-placeholder', !select.value);
            options.forEach((li, i) => li.setAttribute('aria-selected', String(i === select.selectedIndex)));
        };
        const highlight = (i) => {
            index = Math.min(Math.max(i, 0), options.length - 1);
            options.forEach((li, j) => li.classList.toggle('is-active', j === index));
            button.setAttribute('aria-activedescendant', options[index].id);
            options[index].scrollIntoView({ block: 'nearest' });
        };
        const open = () => {
            if (openOne && openOne !== close) openOne();
            listbox.hidden = false;
            wrap.classList.toggle('is-up', wrap.getBoundingClientRect().bottom + listbox.offsetHeight + 16 > window.innerHeight && wrap.getBoundingClientRect().top > listbox.offsetHeight + 16);
            button.setAttribute('aria-expanded', 'true');
            highlight(select.selectedIndex);
            openOne = close;
        };
        function close() {
            listbox.hidden = true;
            button.setAttribute('aria-expanded', 'false');
            button.removeAttribute('aria-activedescendant');
            if (openOne === close) openOne = null;
        }
        const choose = (i) => {
            select.selectedIndex = i;
            select.dispatchEvent(new Event('change', { bubbles: true }));
            paint();
            close();
            button.focus();
        };

        button.addEventListener('click', () => (listbox.hidden ? open() : close()));
        listbox.addEventListener('click', (e) => { const li = e.target.closest('[role="option"]'); if (li) choose(options.indexOf(li)); });
        listbox.addEventListener('mousedown', (e) => e.preventDefault());
        button.addEventListener('keydown', (e) => {
            const isOpen = !listbox.hidden;
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (!isOpen) open(); else highlight(index + (e.key === 'ArrowDown' ? 1 : -1));
            } else if (e.key === 'Home' || e.key === 'End') {
                if (isOpen) { e.preventDefault(); highlight(e.key === 'Home' ? 0 : options.length - 1); }
            } else if (e.key === 'Enter' || e.key === ' ') {
                if (isOpen) { e.preventDefault(); choose(index); } else if (e.key === 'Enter') { e.preventDefault(); open(); }
            } else if (e.key === 'Escape' && isOpen) {
                e.preventDefault(); close();
            } else if (e.key === 'Tab' && isOpen) {
                close();
            } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
                typed += e.key.toLowerCase();
                clearTimeout(typedTimer);
                typedTimer = setTimeout(() => { typed = ''; }, 600);
                const hit = options.findIndex((li) => li.textContent.toLowerCase().startsWith(typed));
                if (hit > -1) { if (isOpen) highlight(hit); else choose(hit); }
            }
        });
        document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) close(); });
        select.addEventListener('cselect:sync', paint);
        select.form && select.form.addEventListener('reset', () => setTimeout(paint));
        paint();
    }
    selects.forEach(enhance);
})();
