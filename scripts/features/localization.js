(function (app) {
    "use strict";
    const { state, content, elements } = app;
    const { en, ar, heroEN } = content;
    const { header, menu, toggle, legalDialog } = elements;
    function setLanguage(l, measuring = false) {
        state.language = l;
        document.documentElement.lang = l;
        document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
        document.title = l === 'ar' ? 'ميلوسا للتطوير العقاري — نصنع وجهات استثنائية' : 'MELOSA Real Estate — Shaping Destinations';
        document.querySelectorAll('[data-i]').forEach(el => {
            el.innerHTML = (l === 'ar' ? ar : en)[el.dataset.i] ?? en[el.dataset.i];
        });
        document.querySelector('#hero-title').innerHTML = l === 'ar' ? '<span><b>نصنع وجهات</b></span><span><b>استثنائية.</b></span><span><b>ونرتقي بتجربة</b></span><span><b>الضيافة.</b></span>' : heroEN;
        header.querySelectorAll('.nav a,.header-contact>span').forEach(el => {
            el.dir = l === 'ar' ? 'rtl' : 'ltr';
        });
        document.querySelectorAll('[data-lang]').forEach(b => {
            b.classList.toggle('active', b.dataset.lang === l);
            b.setAttribute('aria-pressed', String(b.dataset.lang === l));
        });
        document.querySelectorAll('[data-close]').forEach(b => b.setAttribute('aria-label', l === 'ar' ? 'إغلاق' : 'Close'));
        toggle.setAttribute('aria-label', menu.classList.contains('open') ? (l === 'ar' ? 'إغلاق القائمة' : 'Close menu') : (l === 'ar' ? 'فتح القائمة' : 'Open menu'));
        document.querySelector('.nav').setAttribute('aria-label', l === 'ar' ? 'القائمة الرئيسية' : 'Main navigation');
        document.querySelector('.mobile-menu').setAttribute('aria-label', l === 'ar' ? 'قائمة الهاتف' : 'Mobile navigation');
        document.querySelector('header .language-switch').setAttribute('aria-label', l === 'ar' ? 'لغة الموقع' : 'Website language');
        if (!measuring) {
            document.querySelector('.form-note').textContent = '';
            if (legalDialog.open)
                app.dialogs.renderLegal();
        }
    }
    app.localization = {
        setLanguage
    };
})(window.MELOSA);
