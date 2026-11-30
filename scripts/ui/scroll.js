(function (app) {
    "use strict";
    const { elements } = app;
    const { header } = elements;
    function updateScroll() {
        const y = scrollY, hero = document.querySelector('.hero');
        header.classList.toggle('solid', y > Math.min(150, hero.offsetHeight * .18));
        const max = document.documentElement.scrollHeight - innerHeight;
        document.querySelector('.progress').style.width = (max > 0 ? y / max * 100 : 0) + '%';
        let active = '';
        ['vision', 'expertise', 'experience', 'philosophy'].forEach(id => {
            if (document.getElementById(id).getBoundingClientRect().top < innerHeight * .4)
                active = id;
        });
        document.querySelectorAll('.nav a').forEach(a => {
            if (a.getAttribute('href') === '#' + active && a.dataset.i !== 'navAbout')
                a.setAttribute('aria-current', 'true');
            else
                a.removeAttribute('aria-current');
        });
    }
    window.addEventListener('scroll', updateScroll, {
        passive: true
    });
    updateScroll();
    app.scroll = {
        update: updateScroll
    };
})(window.MELOSA);
