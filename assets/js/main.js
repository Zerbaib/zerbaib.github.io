/* Zerbaib portfolio — theme switching, navigation highlight and mobile menu.
   Translations live in i18n/fr.json and are baked into fr/index.html by tools/build.js. */
(function () {
    'use strict';

    var root = document.documentElement;
    function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

    /* ---------- Language: each language is its own static page ---------- */
    document.getElementById('lang-toggle').addEventListener('click', function () {
        store('lang', root.lang === 'fr' ? 'en' : 'fr');
    });

    /* ---------- Theme ---------- */
    document.getElementById('theme-toggle').addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        store('theme', next);
    });

    /* ---------- Navigation: highlight the current section ---------- */
    var links = document.querySelectorAll('#nav-links a');
    var targets = [];
    links.forEach(function (a) {
        var el = document.getElementById(a.getAttribute('href').slice(1));
        if (el) targets.push({ link: a, el: el });
    });
    function onScroll() {
        var y = window.scrollY + window.innerHeight * 0.3;
        var current = null;
        targets.forEach(function (t) { if (t.el.offsetTop <= y) current = t; });
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = targets[targets.length - 1];
        links.forEach(function (a) { a.classList.toggle('active', !!current && a === current.link); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile menu ---------- */
    var menu = document.getElementById('nav-links');
    var menuBtn = document.getElementById('menu-toggle');
    menuBtn.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
})();
