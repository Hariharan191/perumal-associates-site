document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {

  // ---------- mobile nav ----------
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
  }

  // ---------- theme switcher ----------
  var switchEl = document.querySelector('.theme-switch');
  if (switchEl) {
    var buttons = Array.prototype.slice.call(switchEl.querySelectorAll('button'));
    var thumb = switchEl.querySelector('.thumb');

    function applyTheme(name) {
      document.documentElement.setAttribute('data-theme', name);
      buttons.forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-theme-btn') === name);
      });
      var activeBtn = switchEl.querySelector('button[data-theme-btn="' + name + '"]');
      if (activeBtn && thumb) {
        thumb.style.width = activeBtn.offsetWidth + 'px';
        thumb.style.transform = 'translateX(' + activeBtn.offsetLeft + 'px)';
      }
      try { localStorage.setItem('pa-theme', name); } catch (e) {}
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        applyTheme(b.getAttribute('data-theme-btn'));
      });
    });

    var saved = 'classic';
    try { saved = localStorage.getItem('pa-theme') || 'classic'; } catch (e) {}
    requestAnimationFrame(function () { applyTheme(saved); });
  }

  // ---------- scroll reveal (once per element) ----------
  var revealEls = document.querySelectorAll('.reveal-onscroll');
  if (revealEls.length && 'IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---------- one-time count-up ----------
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'), 10);
        obs.unobserve(el);
        if (reduceMotion || isNaN(target)) { el.textContent = target; return; }
        var start = null;
        var duration = 900;
        function step(ts) {
          if (!start) start = ts;
          var progress = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target);
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { obs.observe(el); });
  }
});

window.addEventListener('resize', function () {
  var switchEl = document.querySelector('.theme-switch');
  if (!switchEl) return;
  var active = switchEl.querySelector('button.active');
  var thumb = switchEl.querySelector('.thumb');
  if (active && thumb) {
    thumb.style.width = active.offsetWidth + 'px';
    thumb.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }
});
