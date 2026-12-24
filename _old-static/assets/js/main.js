/* Mojisola Helping Hands Foundation — site behaviour
   Plain ES5-friendly JS, no dependencies, no build step. */

(function () {
  'use strict';

  /* --- Mobile navigation -------------------------------------------------- */

  var toggle = document.querySelector('.nav-toggle');
  var navList = document.getElementById('nav-list');

  if (toggle && navList) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      navList.classList.toggle('is-open', !open);
      document.body.classList.toggle('is-locked', !open);
    });

    navList.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        navList.classList.remove('is-open');
        document.body.classList.remove('is-locked');
      }
    });
  }

  /* --- Sticky header shadow ----------------------------------------------- */

  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --- Scroll reveal ------------------------------------------------------ */

  var revealables = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* --- FAQ accordion ------------------------------------------------------ */

  document.querySelectorAll('.faq__q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';

      btn.setAttribute('aria-expanded', String(!open));
      panel.style.maxHeight = open ? null : panel.scrollHeight + 'px';
    });
  });

  // Keep an open panel correctly sized if the viewport reflows.
  window.addEventListener('resize', function () {
    document.querySelectorAll('.faq__q[aria-expanded="true"]').forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
    });
  });

  /* --- Copy-to-clipboard (bank details) ----------------------------------- */

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy') || '';
      var done = function () {
        var original = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = original; }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, function () {});
      }
    });
  });

  /* --- Gallery filtering -------------------------------------------------- */

  var filters = document.querySelectorAll('.filter');
  var galItems = document.querySelectorAll('.gal__item');

  if (filters.length && galItems.length) {
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var want = btn.getAttribute('data-filter');

        filters.forEach(function (f) {
          f.setAttribute('aria-pressed', String(f === btn));
        });

        galItems.forEach(function (item) {
          var tags = item.getAttribute('data-tags') || '';
          item.hidden = !(want === 'all' || tags.split(' ').indexOf(want) > -1);
        });
      });
    });
  }

  /* --- Lightbox ----------------------------------------------------------- */

  var lb = document.getElementById('lightbox');

  if (lb) {
    var lbImg = lb.querySelector('.lb__img');
    var lbCap = lb.querySelector('.lb__cap');
    var lastFocus = null;
    var index = -1;

    // Only images currently visible in the grid are navigable.
    var visibleButtons = function () {
      return Array.prototype.filter.call(
        document.querySelectorAll('.gal__btn'),
        function (b) { return !b.closest('.gal__item').hidden; }
      );
    };

    var show = function (i) {
      var buttons = visibleButtons();
      if (!buttons.length) return;

      index = (i + buttons.length) % buttons.length;
      var btn = buttons[index];

      lbImg.src = btn.getAttribute('data-full');
      lbImg.alt = btn.getAttribute('data-alt') || '';
      lbCap.textContent = btn.getAttribute('data-caption') || '';
    };

    var open = function (btn) {
      lastFocus = btn;
      index = visibleButtons().indexOf(btn);
      show(index);
      lb.classList.add('is-open');
      document.body.classList.add('is-locked');
      lb.querySelector('.lb__close').focus();
    };

    var close = function () {
      lb.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      if (lastFocus) lastFocus.focus();
    };

    document.querySelectorAll('.gal__btn').forEach(function (btn) {
      btn.addEventListener('click', function () { open(btn); });
    });

    lb.querySelector('.lb__close').addEventListener('click', close);
    lb.querySelector('.lb__nav--prev').addEventListener('click', function () { show(index - 1); });
    lb.querySelector('.lb__nav--next').addEventListener('click', function () { show(index + 1); });

    lb.addEventListener('click', function (e) {
      if (e.target === lb) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
  }

  /* --- Footer year -------------------------------------------------------- */

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
