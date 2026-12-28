/* Shared motion behaviour. Read animation.md before changing anything here. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Elements that fade up on first view. Siblings arriving together are staggered.
  var REVEAL = [
    '.work-header > *', '.experience-header > *', '.writing-header > *', '.approach-header > *',
    '.work-card', '.built-slider', '.experience-description', '.timeline-item',
    '.writing-card', '.approach-card', '.footer-content', '.footer-bottom'
  ].join(',');
  var STAGGER_MS = 80;   // --duration-stagger
  var REVEAL_MS = 700;   // --duration-reveal
  var MAX_STEPS = 4;

  function reveal() {
    if (reduce.matches || !('IntersectionObserver' in window)) return;
    var items = [].slice.call(document.querySelectorAll(REVEAL));
    var observer = new IntersectionObserver(function (entries) {
      var step = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Math.min(step++, MAX_STEPS) * STAGGER_MS;
        observer.unobserve(el);
        el.style.setProperty('--reveal-delay', delay + 'ms');
        el.classList.add('is-in');
        // Clean up so hover transitions are not affected afterwards.
        setTimeout(function () {
          el.removeAttribute('data-reveal');
          el.classList.remove('is-in');
          el.style.removeProperty('--reveal-delay');
        }, delay + REVEAL_MS);
      });
    }, { rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) {
      // Anything already scrolled past stays as it is.
      if (el.getBoundingClientRect().bottom < 0) return;
      el.setAttribute('data-reveal', '');
      observer.observe(el);
    });
  }

  function scrollEffects() {
    var header = document.querySelector('.site-header');
    var nav = document.querySelector('.site-header__nav');
    var timeline = document.querySelector('.experience-timeline');

    // Which nav link each home page section belongs to.
    var map = { work: '#work', built: '#work', experience: '#experience', writing: '#writing' };
    var sections = [].slice.call(document.querySelectorAll('section[id]'));
    var indicator;
    if (nav && document.getElementById('work')) {
      indicator = document.createElement('span');
      indicator.className = 'nav-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      nav.appendChild(indicator);
    }

    var queued = false;
    function update() {
      queued = false;
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);

      if (indicator) {
        var line = window.innerHeight * 0.4, current = null;
        sections.forEach(function (s) { if (s.getBoundingClientRect().top <= line) current = s.id; });
        var link = map[current] && nav.querySelector('a[href="' + map[current] + '"]');
        if (link) {
          indicator.style.transform = 'translateX(' + link.offsetLeft + 'px) scaleX(' + link.offsetWidth / 100 + ')';
          indicator.style.opacity = '1';
        } else {
          indicator.style.opacity = '0';
        }
      }

      if (timeline) {
        var box = timeline.getBoundingClientRect();
        var progress = (window.innerHeight * 0.65 - box.top) / box.height;
        timeline.style.setProperty('--timeline-progress', Math.max(0, Math.min(1, progress)).toFixed(3));
      }
    }
    function queue() {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    update();
  }

  function init() { reveal(); scrollEffects(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
