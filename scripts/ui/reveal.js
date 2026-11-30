(function () {
    "use strict";
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches || !('animate' in Element.prototype))
        return;

    function fadeIn(element, opacity) {
        if (!reducedMotion.matches)
            element.animate([{ opacity }, { opacity: 1 }], { duration: 950, easing: 'ease-in-out' });
    }

    // Keep the hero readable from the first frame, even before its image arrives.
    document.querySelectorAll('.hero-copy > h1, .hero-copy > p, .hero-copy > .cta')
        .forEach(element => fadeIn(element, .78));

    if (!('IntersectionObserver' in window))
        return;

    const belowFold = new WeakSet();
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            const { target, isIntersecting, boundingClientRect, rootBounds } = entry;
            if (!isIntersecting && rootBounds && boundingClientRect.top >= rootBounds.bottom) {
                belowFold.add(target);
                continue;
            }
            if (isIntersecting && belowFold.has(target))
                fadeIn(target, .38);
            observer.unobserve(target);
        }
    });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
})();
