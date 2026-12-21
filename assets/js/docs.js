/* PIXA documentation - progressive enhancement
   Mobile navigation, sidebar search, copy buttons, TOC highlight, lightbox. */
(function () {
    'use strict';

    var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
    var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };
    var narrow = window.matchMedia('(max-width: 980px)');

    /* ---- Mobile navigation ------------------------------------------------ */
    var menuToggle = $('[data-menu-toggle]');
    var sidenav = $('[data-sidenav]');

    function setNav(open) {
        if (!menuToggle || !sidenav) { return; }
        sidenav.setAttribute('data-open', open ? 'true' : 'false');
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.classList.toggle('body-lock', open);
    }

    if (menuToggle && sidenav) {
        menuToggle.addEventListener('click', function () {
            setNav(sidenav.getAttribute('data-open') !== 'true');
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && sidenav.getAttribute('data-open') === 'true') {
                setNav(false);
                menuToggle.focus();
            }
        });

        sidenav.addEventListener('click', function (event) {
            if (event.target.closest('a') && narrow.matches) { setNav(false); }
        });

        narrow.addEventListener('change', function (event) {
            if (!event.matches) { setNav(false); }
        });
    }

    /* ---- Sidebar search --------------------------------------------------- */
    var search = $('[data-doc-search]');
    if (search && sidenav) {
        var links = $$('a', sidenav);
        var groupLabels = $$('.sidenav__group', sidenav);

        search.addEventListener('input', function () {
            var query = search.value.trim().toLowerCase();

            links.forEach(function (link) {
                link.hidden = Boolean(query) && link.textContent.toLowerCase().indexOf(query) === -1;
            });

            groupLabels.forEach(function (label) {
                var anyVisible = false;
                var node = label.nextElementSibling;
                while (node && !node.classList.contains('sidenav__group')) {
                    if (node.tagName === 'A' && !node.hidden) { anyVisible = true; }
                    node = node.nextElementSibling;
                }
                label.hidden = Boolean(query) && !anyVisible;
            });
        });

        search.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                search.value = '';
                search.dispatchEvent(new Event('input'));
                search.blur();
            }
        });
    }

    /* ---- Copy buttons on code blocks -------------------------------------- */
    $$('pre').forEach(function (pre) {
        var code = pre.querySelector('code');
        if (!code) { return; }

        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'copy-btn';
        button.textContent = 'Copy';
        button.setAttribute('aria-label', 'Copy this code to the clipboard');

        button.addEventListener('click', function () {
            var text = code.innerText;

            function done() {
                button.textContent = 'Copied';
                window.setTimeout(function () { button.textContent = 'Copy'; }, 1600);
            }

            function fallback() {
                var area = document.createElement('textarea');
                area.value = text;
                area.setAttribute('readonly', '');
                area.style.position = 'fixed';
                area.style.top = '-1000px';
                area.style.opacity = '0';
                document.body.appendChild(area);
                area.select();
                try { document.execCommand('copy'); done(); }
                catch (error) { button.textContent = 'Select and copy'; }
                document.body.removeChild(area);
            }

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done).catch(fallback);
            } else {
                fallback();
            }
        });

        pre.appendChild(button);
    });

    /* ---- Table of contents highlight -------------------------------------- */
    var toc = $('.toc');
    if (toc && 'IntersectionObserver' in window) {
        var tocLinks = {};
        $$('a[href^="#"]', toc).forEach(function (link) {
            tocLinks[link.getAttribute('href').slice(1)] = link;
        });

        var sections = Object.keys(tocLinks)
            .map(function (id) { return document.getElementById(id); })
            .filter(Boolean);

        var setActive = function (id) {
            Object.keys(tocLinks).forEach(function (key) {
                tocLinks[key].classList.toggle('is-active', key === id);
            });
        };

        var observer = new IntersectionObserver(function (entries) {
            var visible = entries
                .filter(function (entry) { return entry.isIntersecting; })
                .sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
            if (visible.length) { setActive(visible[0].target.id); }
        }, { rootMargin: '-12% 0px -72% 0px', threshold: 0 });

        sections.forEach(function (section) { observer.observe(section); });
    }

    /* ---- Reading progress bar --------------------------------------------- */
    var progress = document.createElement('div');
    progress.className = 'doc-progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progress);

    var progressTicking = false;
    function paintProgress() {
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        var ratio = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;
        progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        progressTicking = false;
    }
    window.addEventListener('scroll', function () {
        if (!progressTicking) {
            progressTicking = true;
            window.requestAnimationFrame(paintProgress);
        }
    }, { passive: true });
    window.addEventListener('resize', paintProgress);
    paintProgress();

    /* ---- Screenshot lightbox ---------------------------------------------- */
    var triggers = $$('[data-lightbox]');
    if (triggers.length && typeof HTMLDialogElement !== 'undefined' && 'showModal' in HTMLDialogElement.prototype) {
        var dialog = document.createElement('dialog');
        dialog.className = 'lightbox';
        dialog.setAttribute('aria-label', 'Screenshot preview');
        dialog.innerHTML =
            '<div class="lightbox__bar">' +
                '<span class="lightbox__caption"></span>' +
                '<button type="button" class="lightbox__close">Close</button>' +
            '</div>' +
            '<img alt="">';
        document.body.appendChild(dialog);

        var image = $('img', dialog);
        var caption = $('.lightbox__caption', dialog);
        var lastTrigger = null;

        triggers.forEach(function (trigger) {
            trigger.addEventListener('click', function (event) {
                event.preventDefault();
                lastTrigger = trigger;
                var thumb = trigger.querySelector('img');
                image.src = trigger.getAttribute('href');
                image.alt = thumb ? thumb.alt : '';
                caption.textContent = trigger.getAttribute('data-caption') || (thumb ? thumb.alt : '');
                dialog.showModal();
            });
        });

        var closeLightbox = function () {
            dialog.close();
            if (lastTrigger) { lastTrigger.focus(); }
        };

        $('.lightbox__close', dialog).addEventListener('click', closeLightbox);
        dialog.addEventListener('click', function (event) {
            if (event.target === dialog) { closeLightbox(); }
        });
        dialog.addEventListener('close', function () {
            image.removeAttribute('src');
        });
    } else if (triggers.length) {
        /* No dialog support: the links already open the image in a new tab. */
        triggers.forEach(function (trigger) { trigger.removeAttribute('data-lightbox'); });
    }
})();
