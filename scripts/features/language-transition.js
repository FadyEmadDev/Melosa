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
        function applyLanguage() {
            if (requestedLanguage !== state.language) {
                app.scroll.preservePosition(() => {
                    document.body.classList.add('language-changed');
                    app.geometry.prepare();
                    app.localization.setLanguage(requestedLanguage);
                });
            }
        }
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            applyLanguage();
            return;
        }
        document.body.classList.add('language-fading');
        languageTimer = setTimeout(() => {
            applyLanguage();
            requestAnimationFrame(() => requestAnimationFrame(() => {
                document.body.classList.remove('language-fading');
                languageTimer = null;
            }));
        }, 280);
    }
    document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => changeLanguage(b.dataset.lang)));
})(window.MELOSA);
