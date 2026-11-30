(function (app) {
    "use strict";
    const { state } = app;
    let languageTimer = null, requestedLanguage = state.language;
    function changeLanguage(next) {
        requestedLanguage = next;
        if (languageTimer !== null)
            return;
        if (next === state.language)
            return;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.body.classList.add('language-changed');
            app.localization.setLanguage(next);
            app.scroll.update();
            return;
        }
        const atTop = scrollY < 8;
        const sections = [...document.querySelectorAll('main>section,footer')];
        const anchor = sections.filter(el => el.getBoundingClientRect().top <= innerHeight * .35).pop() || sections[0];
        const offset = anchor.getBoundingClientRect().top;
        document.body.classList.add('language-fading');
        languageTimer = setTimeout(() => {
            document.body.classList.add('language-changed');
            app.localization.setLanguage(requestedLanguage);
            const root = document.documentElement;
            root.style.scrollBehavior = 'auto';
            if (atTop)
                window.scrollTo(0, 0);
            else
                window.scrollBy(0, anchor.getBoundingClientRect().top - offset);
            root.style.scrollBehavior = '';
            app.scroll.update();
            requestAnimationFrame(() => requestAnimationFrame(() => {
                document.body.classList.remove('language-fading');
                languageTimer = null;
            }));
        }, 280);
    }
    document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => changeLanguage(b.dataset.lang)));
})(window.MELOSA);
