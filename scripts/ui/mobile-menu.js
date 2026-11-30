(function (app) {
    "use strict";
    const { state, elements } = app;
    const { header, menu, toggle } = elements;
    const menuImage = menu.querySelector('.menu-image img');
    function setMenu(open) {
        if (open && !menuImage.hasAttribute('src'))
            menuImage.src = menuImage.dataset.src;
        menu.classList.toggle('open', open);
        menu.inert = !open;
        header.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? (state.language === 'ar' ? 'إغلاق القائمة' : 'Close menu') : (state.language === 'ar' ? 'فتح القائمة' : 'Open menu'));
        document.body.style.overflow = open ? 'hidden' : '';
        document.querySelector('main').inert = open;
        document.querySelector('footer').inert = open;
        if (open)
            menu.scrollTop = 0;
        else if (menu.contains(document.activeElement))
            toggle.focus();
    }
    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
            setMenu(false);
            toggle.focus();
        }
    });
    window.addEventListener('resize', () => {
        if (innerWidth > 1050 && menu.classList.contains('open'))
            setMenu(false);
    });
})(window.MELOSA);
