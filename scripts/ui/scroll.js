(function (app) {
    "use strict";
    const { header } = app.elements;
    const hero = document.getElementById('home');
    const progress = document.querySelector('.progress');
    const pageSections = [...document.querySelectorAll('main > section, footer')];
    const navLinks = [...header.querySelectorAll('.nav a:not([data-i="navAbout"])')];
    const linksBySection = new Map(navLinks.map(link => [link.hash.slice(1), link]));
    let activeLink = null;
    let solid = null;
    let sectionOffsets = [];
    let solidAt = 0;
    let maxScroll = 0;
    let viewportHeight = 0;
    let needsMeasurement = true;
    let frame = null;

    function render() {
        frame = null;
        const y = window.scrollY;
        if (needsMeasurement) {
            viewportHeight = window.innerHeight;
            solidAt = Math.min(150, hero.offsetHeight * .18);
            maxScroll = document.documentElement.scrollHeight - viewportHeight;
            sectionOffsets = pageSections.filter(section => linksBySection.has(section.id)).map(section => ({
                top: section.getBoundingClientRect().top + y,
                link: linksBySection.get(section.id)
            }));
            needsMeasurement = false;
        }

        const nextSolid = y > solidAt;
        if (solid !== nextSolid) {
            header.classList.toggle('solid', nextSolid);
            solid = nextSolid;
        }
        const ratio = maxScroll > 0 ? Math.max(0, Math.min(1, y / maxScroll)) : 0;
        progress.style.transform = 'scaleX(' + ratio + ')';

        const readingLine = y + viewportHeight * .4;
        const nextLink = sectionOffsets.findLast(section => section.top < readingLine)?.link ?? null;
        if (nextLink !== activeLink) {
            activeLink?.removeAttribute('aria-current');
            nextLink?.setAttribute('aria-current', 'location');
            activeLink = nextLink;
        }
    }

    function schedule() {
        if (frame === null)
            frame = requestAnimationFrame(render);
    }

    function update() {
        needsMeasurement = true;
        schedule();
    }

    function preservePosition(change) {
        if (window.scrollY < 8) {
            change();
            window.scrollTo({ top: 0, behavior: 'instant' });
            update();
            return;
        }
        const anchor = pageSections.findLast(section => section.getBoundingClientRect().top <= innerHeight * .35) ?? hero;
        const offset = anchor.getBoundingClientRect().top;
        change();
        const delta = anchor.getBoundingClientRect().top - offset;
        if (Math.abs(delta) >= 1)
            window.scrollBy({ top: delta, behavior: 'instant' });
        update();
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', update);
    if ('ResizeObserver' in window) {
        const layoutObserver = new ResizeObserver(update);
        pageSections.forEach(section => layoutObserver.observe(section));
    }
    update();
    app.scroll = { update, preservePosition };
})(window.MELOSA);
