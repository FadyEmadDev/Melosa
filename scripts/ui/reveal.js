(function (app) {
    "use strict";
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.body.classList.add('reveal-ready');
        const observer = new IntersectionObserver(entries => entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('seen');
                observer.unobserve(e.target);
            }
        }), {
            threshold: .08
        });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
})(window.MELOSA);
