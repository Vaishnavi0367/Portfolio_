/* Mobile header: builds a hamburger menu from the existing header links. */
(function () {
  function init() {
    var header = document.querySelector('.site-header');
    if (!header || header.querySelector('.site-header__toggle')) return;
    var inner = header.querySelector('.site-header__inner') || header;
    var nav = header.querySelector('.site-header__nav');
    var cta = header.querySelector('.site-header__cta');

    // Button
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'site-header__toggle';
    btn.setAttribute('aria-label', 'Open menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'site-header-menu');
    btn.innerHTML = '<span></span><span></span><span></span>';
    inner.appendChild(btn);

    // Panel with copies of the nav links and the email button
    var menu = document.createElement('div');
    menu.className = 'site-header__menu';
    menu.id = 'site-header-menu';
    if (nav) {
      nav.querySelectorAll('a').forEach(function (a) {
        var c = a.cloneNode(true);
        c.className = 'site-header__link';
        menu.appendChild(c);
      });
    }
    if (cta) {
      var c2 = cta.cloneNode(true);
      c2.className = 'site-header__cta';
      menu.appendChild(c2);
    }
    header.appendChild(menu);

    function setOpen(open) {
      header.classList.toggle('is--open', open);
      document.body.classList.toggle('nav-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!header.classList.contains('is--open'));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', function (e) {
      if (header.classList.contains('is--open') && !header.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 992) setOpen(false);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
