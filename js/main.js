/* ============================================
   TRÄ & TASS — Main JavaScript
   ============================================ */

let lenis = null;
let newsSwiper = null;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isLite = () => document.documentElement.getAttribute('data-perf') === 'lite';
const FAV_KEY = 'tt:favorites';

document.addEventListener('DOMContentLoaded', () => {
    initSplitText();      // before AOS so it can release the H1
    initLenis();
    initAOS();
    renderCarousel();     // build slides before Swiper inits
    initSwiper();
    initNavbar();
    initSmoothScroll();
    initBackToTop();
    initThemeToggle();
    initPerfToggle();
    initScrollProgress();
    initGallery();
    initNewsletter();
    initProducts();       // catalog-driven grid + filters
    initFavorites();      // count, panel, fav toggles
    initQuickView();
    renderRecent();
    initShowAll();        // categories collapse only
    initFooterAccordion();
    initHeroParallax();
    initMagnetic();
    initShapes();
    initSEO();
    setYear();
});

/* ---------- Footer accordion (mobile) ---------- */
function initFooterAccordion() {
    const toggles = document.querySelectorAll('.footer-toggle');
    if (!toggles.length) return;
    const mq = window.matchMedia('(max-width: 768px)');

    const syncAria = () => toggles.forEach(btn => {
        const col = btn.closest('.footer-col');
        btn.setAttribute('aria-expanded', String(!mq.matches || col.classList.contains('open')));
    });

    toggles.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!mq.matches) return; // desktop: columns always open
            const col = btn.closest('.footer-col');
            const open = col.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(open));
        });
    });

    syncAria();
    if (mq.addEventListener) mq.addEventListener('change', syncAria);
}

/* ---------- Show-all (mobile) — two-way toggle, keeps focus & aria in sync ---------- */
function initShowAll() {
    document.querySelectorAll('.show-all').forEach(btn => {
        const grid = document.getElementById(btn.dataset.target);
        if (!grid) return;
        const moreLabel = btn.textContent.trim();
        const lessLabel = moreLabel.replace('Visa alla', 'Visa färre');
        btn.addEventListener('click', () => {
            const collapsed = grid.classList.toggle('mobile-collapsed');
            if (!collapsed) {
                // Reveal items whose AOS reveal never fired while hidden
                grid.querySelectorAll('[data-aos]').forEach(el => el.classList.add('aos-animate'));
            }
            btn.setAttribute('aria-expanded', String(!collapsed));
            btn.textContent = collapsed ? moreLabel : lessLabel;
        });
    });
}

/* ---------- Lenis ---------- */
function initLenis() {
    if (prefersReducedMotion || isLite() || typeof Lenis === 'undefined') return;
    lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
    });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
}

/* ---------- AOS ---------- */
function initAOS() {
    if (typeof AOS === 'undefined') return;
    AOS.init({
        duration: 750,
        easing: 'ease-out-cubic',
        once: true,
        offset: 70,
        disable: prefersReducedMotion || isLite()
    });
}

/* ---------- Swiper ---------- */
function initSwiper() {
    if (typeof Swiper === 'undefined') return;
    newsSwiper = new Swiper('.news-swiper', {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: isLite() ? false : { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true },
        pagination: { el: '.news-pagination', clickable: true },
        navigation: { nextEl: '.news-next', prevEl: '.news-prev' },
        keyboard: { enabled: true, onlyInViewport: true },
        breakpoints: {
            640: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 28 }
        },
        grabCursor: true
    });
}

/* ---------- Navbar ---------- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (!navbar || !navToggle || !navLinks) return;
    const links = navLinks.querySelectorAll('a');

    const handleScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    navToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('active');
        navToggle.classList.toggle('active', open);
        navToggle.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    });

    links.forEach(link => link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }));

    const sections = document.querySelectorAll('section[id], header[id]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
            }
        });
    }, { rootMargin: '-25% 0px -70% 0px' });
    sections.forEach(s => observer.observe(s));
}

/* ---------- Smooth scroll ---------- */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const id = anchor.getAttribute('href');
            if (id === '#' || id.length < 2) return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            const offset = 70;
            if (lenis) lenis.scrollTo(target, { offset: -offset });
            else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
        });
    });
}

/* ---------- Back to top ---------- */
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 500), { passive: true });
    btn.addEventListener('click', () => { if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

/* ---------- Theme toggle ---------- */
function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) { document.documentElement.removeAttribute('data-theme'); localStorage.setItem('theme', 'light'); }
        else { document.documentElement.setAttribute('data-theme', 'dark'); localStorage.setItem('theme', 'dark'); }
    });
}

/* ---------- Perf toggle ---------- */
function initPerfToggle() {
    const btn = document.getElementById('perfToggle');
    if (!btn) return;
    const sync = () => { const lite = isLite(); btn.classList.toggle('active', lite); btn.title = lite ? 'Prestandaläge: Lätt' : 'Prestandaläge: Standard'; };
    sync();
    btn.addEventListener('click', () => {
        if (isLite()) { document.documentElement.removeAttribute('data-perf'); localStorage.setItem('tt:perfMode', 'standard'); }
        else { document.documentElement.setAttribute('data-perf', 'lite'); localStorage.setItem('tt:perfMode', 'lite'); }
        sync();
        location.reload();
    });
}

/* ---------- Scroll progress ---------- */
function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    const update = () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
}

/* ---------- Gallery + Lightbox ---------- */
function initGallery() {
    const grid = document.getElementById('galleryGrid');
    const lightbox = document.getElementById('lightbox');
    if (!grid || !lightbox) return;

    const img = document.getElementById('lightboxImg');
    const caption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const items = Array.from(grid.querySelectorAll('.gallery-item'));
    let current = 0;

    function show(i) {
        current = (i + items.length) % items.length;
        const el = items[current];
        img.src = el.dataset.full;
        img.alt = el.querySelector('img')?.alt || '';
        caption.textContent = el.dataset.caption || '';
    }
    function open(i) { show(i); lightbox.classList.add('open'); if (lenis) lenis.stop(); if (newsSwiper && newsSwiper.keyboard) newsSwiper.keyboard.disable(); document.body.style.overflow = 'hidden'; closeBtn.focus(); }
    function close() { lightbox.classList.remove('open'); if (lenis) lenis.start(); if (newsSwiper && newsSwiper.keyboard) newsSwiper.keyboard.enable(); document.body.style.overflow = ''; }

    items.forEach((el, i) => {
        el.addEventListener('click', () => open(i));
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
    });
    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => show(current - 1));
    nextBtn.addEventListener('click', () => show(current + 1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') show(current - 1);
        else if (e.key === 'ArrowRight') show(current + 1);
    });
}

/* ---------- Newsletter (demo stub) ---------- */
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    const input = document.getElementById('newsletterEmail');
    const note = document.getElementById('newsletterNote');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
        if (!valid) { note.textContent = 'Kontrollera e-postadressen och försök igen.'; note.style.color = '#ffd9d4'; input.focus(); return; }
        note.textContent = 'Tack! Din rabattkod skickas (demo – ingen e-post går iväg).';
        note.style.color = '';
        form.reset();
    });
}

/* ============================================
   PRODUCT EXPERIENCE — catalog, filters,
   quick-view, favorites, recently viewed, polish
   ============================================ */
const RECENT_KEY = 'tt:recent';
function loadJSON(k, def) { try { return JSON.parse(localStorage.getItem(k)) || def; } catch (e) { return def; } }
function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

const IMG = {
    teddy: '1559454403-b8fb88521f11', trainTeal: '1558877385-81a1c7e67d72', trainTrack: '1596461404969-9ae70f2830c1',
    boats: '1560859251-d563a49c5e4a', abc: '1535572290543-960a8046f5af', bricks: '1587654780291-39c9404d746b',
    pencils: '1513542789411-b6a5d4f31634', flatlay: '1545558014-8692077e9b5c', baby: '1515488042361-ee00e0ddd4e4',
    parent: '1492725764893-90b379c2b6e7', kids: '1502086223501-7ea6ecd79368', paint: '1503454537195-1dcabb73ffb9'
};
const uimg = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
const CAT_LABELS = { mjukisdjur: 'Mjukisdjur', traleksaker: 'Träleksaker', pedagogiskt: 'Pedagogiskt', bygg: 'Bygg & konstruktion', pyssel: 'Pyssel & skapande', baby: 'Baby & småbarn' };
const AGE_LABELS = { '0-1': '0–1 år', '1-3': '1–3 år', '3-6': '3–6 år' };
const BADGE_LABELS = { bast: 'Bästsäljare', ny: 'Nyhet', eko: 'Eko', fsc: 'FSC' };

const PRODUCTS = [
    { id: 'teddy', name: 'Teddy Klassisk', cat: 'mjukisdjur', age: '0-1', price: 'Från 249 kr', material: 'ekologisk bomull', badges: ['bast', 'eko'], news: false, imgs: [IMG.teddy, IMG.baby, IMG.flatlay], desc: 'En mjuk klassiker i ekologisk bomull, sydd för att kramas tusen gånger om.' },
    { id: 'tagbana', name: 'Tågbana Skogen', cat: 'traleksaker', age: '3-6', price: 'Från 599 kr', material: 'FSC-bok', badges: ['fsc'], news: true, imgs: [IMG.trainTrack, IMG.trainTeal, IMG.kids], desc: 'En komplett tågbana i massiv bok med räls, broar och handmålade detaljer.' },
    { id: 'abc', name: 'ABC-klossar', cat: 'pedagogiskt', age: '1-3', price: 'Från 329 kr', material: 'vattenbaserad färg', badges: ['ny', 'fsc'], news: true, imgs: [IMG.abc, IMG.bricks, IMG.baby], desc: 'Klassiska bokstavsklossar som tränar fingerfärdighet, språk och fantasi.' },
    { id: 'batar', name: 'Segelbåtar i trä', cat: 'traleksaker', age: '3-6', price: 'Från 199 kr', material: 'oljad bok', badges: ['fsc'], news: true, imgs: [IMG.boats, IMG.trainTeal, IMG.kids], desc: 'Tre badvänliga segelbåtar med figurer – lika fina i badkaret som på hyllan.' },
    { id: 'bygg', name: 'Byggklossar 200-pack', cat: 'bygg', age: '3-6', price: 'Från 449 kr', material: 'blandade material', badges: ['bast'], news: true, imgs: [IMG.bricks, IMG.flatlay, IMG.abc], desc: '200 färgglada klossar för timmar av bygglek och kreativ problemlösning.' },
    { id: 'pennor', name: 'Färgpennor 24-pack', cat: 'pyssel', age: '3-6', price: 'Från 149 kr', material: 'ofarlig färg', badges: ['eko'], news: false, imgs: [IMG.pencils, IMG.paint, IMG.flatlay], desc: 'Mjuka, klara färgpennor i 24 nyanser – perfekta för stora konstprojekt.' },
    { id: 'nalle', name: 'Nalle Lillebror', cat: 'mjukisdjur', age: '0-1', price: 'Från 199 kr', material: 'återvunnen fyllning', badges: ['ny'], news: true, imgs: [IMG.teddy, IMG.parent, IMG.baby], desc: 'En liten mjukiskompis i lagom storlek för de allra minsta händerna.' },
    { id: 'mix', name: 'Lekkorg Klassiker', cat: 'baby', age: '0-1', price: 'Från 399 kr', material: 'blandat', badges: ['bast'], news: true, imgs: [IMG.flatlay, IMG.baby, IMG.teddy], desc: 'En noga sammansatt korg med de första leksakerna – allt i ett.' },
    { id: 'tagset', name: 'Tågset Pastell', cat: 'traleksaker', age: '1-3', price: 'Från 549 kr', material: 'FSC-bok', badges: ['ny', 'fsc'], news: true, imgs: [IMG.trainTeal, IMG.trainTrack, IMG.kids], desc: 'Ett pastellfärgat tågset i trä som växer med barnet.' },
    { id: 'stav', name: 'Stavklossar Stor', cat: 'pedagogiskt', age: '1-3', price: 'Från 379 kr', material: 'oljad bok', badges: ['fsc'], news: true, imgs: [IMG.abc, IMG.bricks, IMG.baby], desc: 'Stapla, sortera och räkna – pedagogisk lek som känns som ren glädje.' },
    { id: 'kritor', name: 'Kritor Regnbåge', cat: 'pyssel', age: '3-6', price: 'Från 129 kr', material: 'bivax', badges: ['eko', 'ny'], news: true, imgs: [IMG.pencils, IMG.paint, IMG.flatlay], desc: 'Tjocka bivaxkritor i regnbågens färger med skönt grepp för små nävar.' },
    { id: 'fordon', name: 'Träfordon 5-pack', cat: 'bygg', age: '1-3', price: 'Från 299 kr', material: 'FSC-bok', badges: ['fsc', 'ny'], news: true, imgs: [IMG.trainTeal, IMG.flatlay, IMG.trainTrack], desc: 'Fem robusta träfordon med rullande hjul – byggda för garaget och sandlådan.' }
];
const byId = (id) => PRODUCTS.find(p => p.id === id);

function productCard(p, flat) {
    const tag = (p.badges && p.badges.length) ? `<span class="product-tag tag--${p.badges[0]}">${BADGE_LABELS[p.badges[0]]}</span>` : '';
    return `<article class="product${flat ? ' product--flat' : ''}" data-id="${p.id}">
        <div class="product-media">
            <img src="${uimg(p.imgs[0], 600)}" alt="${p.name}" loading="lazy">
            <button class="fav" type="button" data-id="${p.id}" aria-label="Spara ${p.name} som favorit" aria-pressed="false">&#9829;</button>
            ${tag}
            <button class="qv-btn" type="button" data-qv="${p.id}">Snabbtitt</button>
        </div>
        <div class="product-info">
            <h3>${p.name}</h3>
            <p class="product-meta">${CAT_LABELS[p.cat]} &middot; ${p.material} &middot; ${AGE_LABELS[p.age]}</p>
            <div class="product-bottom"><span class="price">${p.price}</span><button class="product-link" type="button" data-qv="${p.id}">Se mer &rarr;</button></div>
        </div>
    </article>`;
}

/* ---------- Filterable product grid ---------- */
const productState = { age: 'all', cat: 'all', expanded: false };
function productsMatch(p) {
    return (productState.age === 'all' || p.age === productState.age) &&
           (productState.cat === 'all' || p.cat === productState.cat);
}
function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    const empty = document.getElementById('productEmpty');
    const more = document.getElementById('productMore');
    const list = PRODUCTS.filter(productsMatch);
    const mobile = window.matchMedia('(max-width: 768px)').matches;
    const limit = (mobile && !productState.expanded) ? 6 : list.length;
    grid.innerHTML = list.slice(0, limit).map(p => productCard(p, false)).join('');
    if (empty) empty.hidden = list.length > 0;
    if (more) {
        const extra = list.length - limit;
        if (mobile && extra > 0) { more.hidden = false; more.textContent = `Visa fler (${extra})`; }
        else { more.hidden = true; }
    }
    refreshFavStates();
}
function initProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    document.querySelectorAll('.chip').forEach(chip => {
        chip.setAttribute('aria-pressed', String(chip.classList.contains('is-active')));
        chip.addEventListener('click', () => {
            const f = chip.dataset.filter, v = chip.dataset.value;
            productState[f] = v;
            productState.expanded = false;
            document.querySelectorAll(`.chip[data-filter="${f}"]`).forEach(c => {
                const on = c === chip;
                c.classList.toggle('is-active', on);
                c.setAttribute('aria-pressed', String(on));
            });
            renderProducts();
        });
    });
    const more = document.getElementById('productMore');
    if (more) more.addEventListener('click', () => { productState.expanded = true; renderProducts(); });
    renderProducts();
    const mq = window.matchMedia('(max-width: 768px)');
    if (mq.addEventListener) mq.addEventListener('change', () => { productState.expanded = false; renderProducts(); });
}
function renderCarousel() {
    const wrap = document.getElementById('newsWrapper');
    if (!wrap) return;
    wrap.innerHTML = PRODUCTS.filter(p => p.news).map(p => `<div class="swiper-slide">${productCard(p, true)}</div>`).join('');
}

/* ---------- Favorites ---------- */
let favs = loadJSON(FAV_KEY, []);
function isFav(id) { return favs.indexOf(id) >= 0; }
function refreshFavStates() {
    document.querySelectorAll('.fav').forEach(b => {
        const on = isFav(b.dataset.id);
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
    });
}
function updateFavCount() {
    const el = document.getElementById('navFavCount');
    if (!el) return;
    el.textContent = favs.length;
    const wrap = el.closest('.nav-fav');
    if (wrap) wrap.classList.toggle('has-items', favs.length > 0);
}
function toggleFav(id) {
    const i = favs.indexOf(id);
    if (i < 0) { favs.push(id); toast('Sparad bland favoriter ♥'); }
    else { favs.splice(i, 1); toast('Borttagen från favoriter'); }
    saveJSON(FAV_KEY, favs);
    refreshFavStates();
    updateFavCount();
    renderFavPanel();
    const qvFav = document.getElementById('qvFav');
    if (qvFav && qvFav.dataset.id === id) updateQvFav(id);
}
function renderFavPanel() {
    const body = document.getElementById('favPanelBody');
    if (!body) return;
    const list = favs.map(byId).filter(Boolean);
    if (!list.length) {
        body.innerHTML = '<p class="fav-empty">Du har inga sparade favoriter än. Tryck på hjärtat på en leksak så hamnar den här.</p>';
        return;
    }
    body.innerHTML = list.map(p => `<div class="fav-row" data-id="${p.id}">
        <img src="${uimg(p.imgs[0], 120)}" alt="">
        <div class="fav-row-info"><strong>${p.name}</strong><span>${p.price}</span></div>
        <button class="fav-remove" type="button" data-fav-remove="${p.id}" aria-label="Ta bort ${p.name}">&times;</button>
    </div>`).join('');
}
function initFavorites() {
    updateFavCount();
    renderFavPanel();
    const panel = document.getElementById('favPanel');
    const backdrop = document.getElementById('favBackdrop');
    const openPanel = () => { if (!panel) return; panel.classList.add('open'); panel.setAttribute('aria-hidden', 'false'); if (backdrop) backdrop.hidden = false; };
    const closePanel = () => { if (!panel) return; panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); if (backdrop) backdrop.hidden = true; };
    const navFav = document.getElementById('navFav');
    if (navFav) navFav.addEventListener('click', openPanel);
    const pc = document.getElementById('favPanelClose');
    if (pc) pc.addEventListener('click', closePanel);
    if (backdrop) backdrop.addEventListener('click', closePanel);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel && panel.classList.contains('open')) closePanel(); });

    // Delegated: fav heart toggles + remove-from-panel
    document.addEventListener('click', (e) => {
        const fav = e.target.closest('.fav');
        if (fav) { e.preventDefault(); toggleFav(fav.dataset.id); return; }
        const rem = e.target.closest('[data-fav-remove]');
        if (rem) { e.preventDefault(); toggleFav(rem.getAttribute('data-fav-remove')); }
    });
}

/* ---------- Quick view ---------- */
function updateQvFav(id) {
    const b = document.getElementById('qvFav');
    if (!b) return;
    const on = isFav(id);
    b.classList.toggle('is-active', on);
    b.textContent = on ? '♥ Sparad favorit' : 'Spara som favorit';
}
function openQuickView(id) {
    const p = byId(id);
    const qv = document.getElementById('quickView');
    if (!p || !qv) return;
    document.getElementById('qvName').textContent = p.name;
    document.getElementById('qvMeta').textContent = `${CAT_LABELS[p.cat]} · ${p.material} · ${AGE_LABELS[p.age]}`;
    document.getElementById('qvPrice').textContent = p.price;
    document.getElementById('qvDesc').textContent = p.desc;
    document.getElementById('qvBadges').innerHTML = p.badges.map(b => `<span class="qv-badge tag--${b}">${BADGE_LABELS[b]}</span>`).join('');
    const main = document.getElementById('qvMain');
    main.src = uimg(p.imgs[0], 900); main.alt = p.name;
    document.getElementById('qvThumbs').innerHTML = p.imgs.map((im, i) =>
        `<button class="qv-thumb${i === 0 ? ' is-active' : ''}" type="button" data-img="${uimg(im, 900)}" aria-label="Visa bild ${i + 1}"><img src="${uimg(im, 160)}" alt=""></button>`).join('');
    document.getElementById('qvFav').dataset.id = p.id;
    updateQvFav(p.id);
    qv.removeAttribute('hidden');
    requestAnimationFrame(() => qv.classList.add('open'));
    if (lenis) lenis.stop();
    document.body.style.overflow = 'hidden';
    addRecent(id);
    document.getElementById('qvClose').focus();
}
function closeQuickView() {
    const qv = document.getElementById('quickView');
    if (!qv) return;
    qv.classList.remove('open');
    setTimeout(() => qv.setAttribute('hidden', ''), 300);
    if (lenis) lenis.start();
    document.body.style.overflow = '';
}
function initQuickView() {
    const qv = document.getElementById('quickView');
    if (!qv) return;
    document.addEventListener('click', (e) => {
        const opener = e.target.closest('[data-qv]');
        if (opener) { e.preventDefault(); openQuickView(opener.getAttribute('data-qv')); return; }
        if (e.target.closest('[data-qv-close]')) { closeQuickView(); return; }
        const thumb = e.target.closest('.qv-thumb');
        if (thumb) {
            document.getElementById('qvMain').src = thumb.dataset.img;
            qv.querySelectorAll('.qv-thumb').forEach(t => t.classList.toggle('is-active', t === thumb));
        }
    });
    const closeBtn = document.getElementById('qvClose');
    if (closeBtn) closeBtn.addEventListener('click', closeQuickView);
    const qvFav = document.getElementById('qvFav');
    if (qvFav) qvFav.addEventListener('click', () => { toggleFav(qvFav.dataset.id); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && qv.classList.contains('open')) closeQuickView(); });
}

/* ---------- Recently viewed ---------- */
function addRecent(id) {
    let r = loadJSON(RECENT_KEY, []);
    r = r.filter(x => x !== id);
    r.unshift(id);
    r = r.slice(0, 8);
    saveJSON(RECENT_KEY, r);
    renderRecent();
}
function renderRecent() {
    const sec = document.getElementById('nyligen');
    const row = document.getElementById('recentRow');
    if (!sec || !row) return;
    const list = loadJSON(RECENT_KEY, []).map(byId).filter(Boolean);
    if (!list.length) { sec.hidden = true; return; }
    sec.hidden = false;
    row.innerHTML = list.map(p => productCard(p, true)).join('');
    refreshFavStates();
}

/* ---------- Split-text hero ---------- */
function initSplitText() {
    const h1 = document.querySelector('.hero h1');
    if (!h1 || prefersReducedMotion || isLite()) return;
    h1.removeAttribute('data-aos');
    const frag = document.createDocumentFragment();
    let idx = 0;
    const addWord = (text, em) => {
        const s = document.createElement('span');
        s.className = 'word' + (em ? ' is-em' : '');
        s.textContent = text;
        s.style.animationDelay = (idx * 0.08) + 's';
        idx++;
        frag.appendChild(s);
    };
    Array.from(h1.childNodes).forEach(node => {
        if (node.nodeType === 3) {
            node.textContent.split(/(\s+)/).forEach(tok => {
                if (/^\s+$/.test(tok)) frag.appendChild(document.createTextNode(' '));
                else if (tok) addWord(tok, false);
            });
        } else if (node.nodeType === 1) {
            addWord(node.textContent, node.tagName.toLowerCase() === 'em');
        }
    });
    h1.innerHTML = '';
    h1.appendChild(frag);
    h1.classList.add('split');
    // Safety net: guarantee words are visible even if the animation is interrupted
    setTimeout(() => h1.classList.add('done'), 1200);
}

/* ---------- Hero parallax ---------- */
function initHeroParallax() {
    if (prefersReducedMotion || isLite()) return;
    const img = document.querySelector('.hero-photo-card img');
    if (!img) return;
    img.style.willChange = 'transform';
    img.style.transform = 'scale(1.06)';
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const y = window.scrollY;
            if (y < 1000) img.style.transform = `translateY(${y * 0.05}px) scale(1.06)`;
            ticking = false;
        });
    }, { passive: true });
}

/* ---------- Magnetic CTA ---------- */
function initMagnetic() {
    if (prefersReducedMotion || isLite()) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('.hero-cta .btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const r = btn.getBoundingClientRect();
            const x = e.clientX - r.left - r.width / 2;
            const y = e.clientY - r.top - r.height / 2;
            btn.style.transform = `translate(${x * 0.18}px, ${y * 0.32}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
}

/* ---------- SEO: JSON-LD structured data ---------- */
function initSEO() {
    const data = {
        '@context': 'https://schema.org',
        '@graph': [
            { '@type': 'Organization', name: 'Trä & Tass', description: 'Premium leksaker med hjärta sedan 1962.', foundingDate: '1962' },
            {
                '@type': 'ItemList', name: 'Sortiment',
                itemListElement: PRODUCTS.map((p, i) => ({
                    '@type': 'ListItem', position: i + 1,
                    item: {
                        '@type': 'Product', name: p.name, category: CAT_LABELS[p.cat], image: uimg(p.imgs[0], 600),
                        offers: { '@type': 'Offer', priceCurrency: 'SEK', price: (p.price.match(/\d+/) || ['0'])[0], availability: 'https://schema.org/InStock' }
                    }
                }))
            }
        ]
    };
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
}

/* ---------- Toast ---------- */
let toastTimer = null;
function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------- Decorative floating shapes ---------- */
function initShapes() {
    if (prefersReducedMotion || isLite()) return;
    const root = document.getElementById('shapes');
    if (!root) return;
    const colors = ['#A9B89E', '#E8C4C0', '#C89B6A'];
    const count = 6;
    for (let i = 0; i < count; i++) {
        const s = document.createElement('div');
        s.className = 'shape';
        const size = 60 + (i * 23) % 120;
        s.style.width = s.style.height = size + 'px';
        s.style.left = ((i * 37) % 92) + '%';
        s.style.top = ((i * 53) % 88) + '%';
        s.style.background = colors[i % colors.length];
        s.style.opacity = '0.12';
        const dur = 14 + (i * 3) % 12;
        s.animate([
            { transform: 'translate(0,0) scale(1)' },
            { transform: `translate(${(i % 2 ? 1 : -1) * 40}px, ${-30 - (i % 3) * 20}px) scale(1.15)` },
            { transform: 'translate(0,0) scale(1)' }
        ], { duration: dur * 1000, iterations: Infinity, easing: 'ease-in-out' });
    }
}

/* ---------- Footer year ---------- */
function setYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
}
