/* Active branch (Nakuru or Nyeri): picks it, remembers it, and updates every branch-aware element on the page.
   Order of priority: a branch landing page > the saved choice > Nakuru.
   Markup hooks: data-branch-pick, data-branch-phone, data-branch-whatsapp, data-branch-payment,
   data-branch-address, data-branch-hours, data-branch-name, data-branch-card. Config: js/branch-config.js */
(function () {
    const CFG = window.BRANCH_CONFIG;
    if (!CFG) return;
    const KEY = 'bakersRikoBranch';
    const isBranch = (id) => Object.prototype.hasOwnProperty.call(CFG, id);

    const store = {
        get: () => { try { return localStorage.getItem(KEY); } catch { return null; } },
        set: (id) => { try { localStorage.setItem(KEY, id); } catch { /* private mode: the choice lasts for this page only */ } },
    };
    const waUrl = (id, text) => `https://wa.me/${CFG[id].whatsappNumber}?text=${encodeURIComponent(text)}`;
    const landingBranch = () => {
        const fromAttr = document.documentElement.dataset.branch;
        if (isBranch(fromAttr)) return fromAttr;
        const m = /\/(nakuru|nyeri)(\/|$)/.exec(location.pathname);
        return m ? m[1] : null;
    };

    let active = landingBranch() || (isBranch(store.get()) ? store.get() : 'nakuru');
    if (landingBranch()) store.set(active);

    const setText = (selector, fn) => document.querySelectorAll(selector).forEach((el) => { el.textContent = fn(CFG[active]); });

    function hydrate() {
        document.documentElement.dataset.activeBranch = active;
        document.querySelectorAll('[data-branch-pick]').forEach((a) => a.setAttribute('aria-current', String(a.dataset.branchPick === active)));
        setText('[data-branch-name]', (b) => b.name);
        setText('[data-branch-address]', (b) => b.area);
        setText('[data-branch-hours]', (b) => b.pickupHours);
        setText('[data-branch-payment=""]', (b) => b.paymentInfo);
        document.querySelectorAll('[data-branch-phone]').forEach((el) => {
            el.textContent = CFG[active].displayPhone;
            if (el.tagName === 'A') el.href = `tel:+${CFG[active].whatsappNumber}`;
        });
        // value "active" or empty follows the chosen branch; a branch id (data-branch-whatsapp="nyeri") stays fixed
        document.querySelectorAll('[data-branch-whatsapp]').forEach((el) => {
            const id = isBranch(el.dataset.branchWhatsapp) ? el.dataset.branchWhatsapp : active;
            el.href = waUrl(id, el.dataset.waText || `Hi Bakers Riko ${CFG[id].name}, I would like to order a cake.`);
        });
        document.querySelectorAll('[data-branch-card]').forEach((el) => { el.dataset.active = String(el.dataset.branchCard === active); });
        document.querySelectorAll('input[name="wa-branch"]').forEach((r) => { r.checked = r.value === CFG[active].whatsappNumber; });
        document.querySelectorAll('select[data-branch-select]').forEach((s) => {
            s.value = active;
            s.dispatchEvent(new CustomEvent('cselect:sync'));
            s.dispatchEvent(new Event('change', { bubbles: true }));
        });
    }

    function setBranch(id) {
        if (!isBranch(id)) return;
        active = id;
        store.set(id);
        hydrate();
        window.dispatchEvent(new CustomEvent('branch:change', { detail: { branch: id } }));
    }
    window.BakersRiko = { branch: () => active, setBranch, waUrl };

    /* Header switcher. On a branch landing page it follows its link to the other branch page; elsewhere it switches in place. */
    document.addEventListener('click', (e) => {
        const pick = e.target.closest('[data-branch-pick]');
        if (!pick || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const id = pick.dataset.branchPick;
        if (landingBranch()) { store.set(id); return; }
        e.preventDefault();
        setBranch(id);
    });

    /* Geolocation suggestion. Only for a first-time visitor on a shared page; never redirects (it would hurt search indexing,
       and Kenyan mobile data often routes through Nairobi). A quiet failure leaves the page exactly as it was. */
    const distanceKm = (a, b) => {
        const rad = (d) => (d * Math.PI) / 180;
        const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
        return 12742 * Math.asin(Math.sqrt(h));
    };
    const looksLikeNyeri = (r) => /nyeri/i.test(`${r.city} ${r.region}`) || distanceKm({ lat: r.latitude, lng: r.longitude }, CFG.nyeri.coords) < 40;

    function showToast() {
        const toast = document.createElement('aside');
        toast.className = 'branch-toast';
        toast.setAttribute('role', 'region');
        toast.setAttribute('aria-label', 'Choose your branch');
        toast.innerHTML = `<p>Ordering in Nyeri? Switch to our Old Batian, Nyeri branch for local WhatsApp ordering and pickup.</p>
            <div class="branch-toast-actions"><button class="btn btn--primary" type="button" data-use>Use Nyeri branch</button><button class="btn btn--ghost" type="button" data-stay>Stay on Nakuru</button></div>
            <button class="branch-toast-close" type="button" aria-label="Dismiss">&times;</button>`;
        const done = (choice) => { if (choice) setBranch(choice); else sessionStorage.setItem('bakersRikoGeo', 'dismissed'); toast.remove(); };
        toast.querySelector('[data-use]').addEventListener('click', () => done('nyeri'));
        toast.querySelector('[data-stay]').addEventListener('click', () => done('nakuru'));
        toast.querySelector('.branch-toast-close').addEventListener('click', () => done(null));
        document.body.append(toast);
    }

    function maybeSuggest() {
        let dismissed = false;
        try { dismissed = sessionStorage.getItem('bakersRikoGeo') === 'dismissed'; } catch { /* ignore */ }
        if (landingBranch() || store.get() || dismissed || !('fetch' in window)) return;
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 3500);
        fetch('https://ipwho.is/?fields=success,city,region,latitude,longitude', { signal: ctrl.signal })
            .then((r) => (r.ok ? r.json() : null))
            .then((r) => { if (r && r.success && looksLikeNyeri(r)) showToast(); })
            .catch(() => {})
            .finally(() => clearTimeout(timer));
    }

    hydrate();
    if ('requestIdleCallback' in window) requestIdleCallback(maybeSuggest, { timeout: 4000 }); else setTimeout(maybeSuggest, 2000);
})();
