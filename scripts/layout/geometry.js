(function (app) {
    "use strict";
    const { state } = app;
    // Measure the same slots in both languages, then reserve one common geometry.
    // The first language change prepares the shared geometry during its transition.
    const paritySlots = [...document.querySelectorAll('main h1,main h2,main h3,main p,main .eyebrow,main .editorial,footer h2,footer p,footer .footer-bottom,.mobile-menu a:not(.cta),.mobile-menu .menu-intro')];
    const parityButtons = [...document.querySelectorAll('main .cta,footer .cta')];
    const paritySections = [...document.querySelectorAll('main>section,footer')];
    let prepared = false;
    let viewportWidth;
    let viewportHeight;
    let viewportProbe;
    let parityResize;
    function syncGeometry() {
        const original = state.language, body = document.body;
        body.classList.add('parity-measuring');
        paritySlots.forEach(e => e.style.removeProperty('--shared-h'));
        parityButtons.forEach(e => e.style.removeProperty('--shared-w'));
        paritySections.forEach(e => e.style.removeProperty('--shared-section-h'));
        const collect = (list, dimension) => list.map(e => e.getBoundingClientRect()[dimension]);
        app.localization.setLanguage('en', true);
        const ew = collect(parityButtons, 'width');
        app.localization.setLanguage('ar', true);
        const aw = collect(parityButtons, 'width');
        parityButtons.forEach((e, i) => e.style.setProperty('--shared-w', Math.ceil(Math.max(ew[i], aw[i])) + 'px'));
        app.localization.setLanguage('en', true);
        const eh = collect(paritySlots, 'height');
        app.localization.setLanguage('ar', true);
        const ah = collect(paritySlots, 'height');
        paritySlots.forEach((e, i) => e.style.setProperty('--shared-h', Math.ceil(Math.max(eh[i], ah[i])) + 'px'));
        app.localization.setLanguage('en', true);
        const es = collect(paritySections, 'height');
        app.localization.setLanguage('ar', true);
        const as = collect(paritySections, 'height');
        const heroCopy = document.querySelector('.hero-copy');
        const heroRequired = heroCopy.getBoundingClientRect().height + 8;
        paritySections.forEach((e, i) => e.style.setProperty('--shared-section-h', Math.ceil(Math.max(es[i], as[i], i === 0 ? heroRequired : 0)) + 'px'));
        // Check the constrained grids after applying common heights; reserve extra space for either language.
        const needed = () => paritySections.map(e => {
            const r = e.getBoundingClientRect(), pad = parseFloat(getComputedStyle(e).paddingBottom) || 0;
            return Math.max(r.height, e.scrollHeight, ...[...e.children].filter(c => !c.matches('.hero-bg,.scroll-cue')).map(c => c.getBoundingClientRect().bottom - r.top + pad));
        });
        for (let pass = 0; pass < 3; pass++) {
            app.localization.setLanguage('en', true);
            const a = needed();
            app.localization.setLanguage('ar', true);
            const b = needed();
            paritySections.forEach((e, i) => {
                const prev = parseFloat(e.style.getPropertyValue('--shared-section-h')) || 0;
                e.style.setProperty('--shared-section-h', Math.ceil(Math.max(prev, a[i], b[i])) + 'px');
            });
        }
        body.classList.remove('parity-measuring');
        // After restoring normal CSS, verify leaf content too (grid auto tracks can exceed their wrapper).
        const leafNeeded = () => paritySections.map(e => {
            const r = e.getBoundingClientRect(), pad = parseFloat(getComputedStyle(e).paddingBottom) || 0;
            return Math.max(r.height, e.scrollHeight, ...[...e.querySelectorAll('h1,h2,h3,p,.cta,.editorial,.footer-bottom')].map(c => c.getBoundingClientRect().bottom - r.top + pad));
        });
        for (let pass = 0; pass < 3; pass++) {
            app.localization.setLanguage('en', true);
            const a = leafNeeded();
            app.localization.setLanguage('ar', true);
            const b = leafNeeded();
            paritySections.forEach((e, i) => {
                const prev = parseFloat(e.style.getPropertyValue('--shared-section-h')) || 0;
                e.style.setProperty('--shared-section-h', Math.ceil(Math.max(prev, a[i], b[i])) + 'px');
            });
        }
        app.localization.setLanguage(original, true);
    }
    function prepare() {
        if (prepared)
            return;
        paritySlots.forEach(e => e.dataset.paritySlot = '');
        parityButtons.forEach(e => e.dataset.parityWidth = '');
        paritySections.forEach(e => e.dataset.paritySection = '');
        syncGeometry();
        prepared = true;
        // Match the small viewport units used by the hero. Browser chrome can
        // change innerHeight while scrolling without changing these dimensions.
        viewportProbe = document.createElement('div');
        viewportProbe.className = 'viewport-measure';
        viewportProbe.setAttribute('aria-hidden', 'true');
        document.body.append(viewportProbe);
        viewportWidth = window.innerWidth;
        viewportHeight = viewportProbe.offsetHeight;
        window.addEventListener('resize', onViewportResize);
    }
    function onViewportResize() {
        clearTimeout(parityResize);
        parityResize = setTimeout(() => {
            const width = window.innerWidth;
            const height = viewportProbe.offsetHeight;
            if (width === viewportWidth && height === viewportHeight)
                return;
            viewportWidth = width;
            viewportHeight = height;
            app.scroll.preservePosition(syncGeometry);
        }, 150);
    }
    app.geometry = { prepare };
})(window.MELOSA);
