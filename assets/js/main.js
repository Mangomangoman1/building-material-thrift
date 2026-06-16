/* Building Material Thrift Store — interactions
   Vanilla JS, progressive enhancement, reduced-motion aware. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Store hours (day index 0=Sun … 6=Sat) ---------- */
  var HOURS = { 0: [10, 16], 1: [10, 18], 2: [10, 18], 3: [10, 18], 4: [10, 18], 5: [10, 18], 6: [10, 16] };

  function fmt12(h) {
    var suffix = h >= 12 && h < 24 ? 'pm' : 'am';
    var hr = h % 12; if (hr === 0) hr = 12;
    return hr + suffix;
  }
  function fmtRange(o, c) {
    var f = function (n) { var x = n % 12; return x === 0 ? 12 : x; };
    return f(o) + '–' + f(c);
  }

  function updateHours() {
    var now = new Date();
    var day = now.getDay();
    var span = HOURS[day];
    var open = span[0], close = span[1];
    var cur = now.getHours() + now.getMinutes() / 60;
    var isOpen = cur >= open && cur < close;

    // today's range text
    document.querySelectorAll('[data-today-hours]').forEach(function (el) {
      el.textContent = fmtRange(open, close);
    });

    // header badge
    var badge = document.querySelector('[data-open-badge]');
    var badgeText = document.querySelector('[data-open-text]');
    if (badge) {
      badge.hidden = false;
      badge.classList.toggle('is-closed', !isOpen);
    }
    if (badgeText) {
      if (isOpen) {
        badgeText.textContent = 'Open now · til ' + fmt12(close);
      } else if (cur < open) {
        badgeText.textContent = 'Closed · opens ' + fmt12(open);
      } else {
        badgeText.textContent = 'Closed · opens 10am';
      }
    }

    // hero mini status
    document.querySelectorAll('[data-open-text-mini]').forEach(function (el) {
      el.textContent = isOpen ? '· Open now' : '· Closed now';
      el.style.color = isOpen ? 'var(--forest)' : 'var(--clay-dk)';
    });

    // placard word + state
    document.querySelectorAll('[data-open-word]').forEach(function (el) {
      el.textContent = isOpen ? 'open' : 'closed';
    });
    var placard = document.querySelector('.placard');
    if (placard) placard.classList.toggle('is-closed', !isOpen);

    // highlight today's row
    document.querySelectorAll('[data-hours-list] li').forEach(function (li) {
      li.classList.toggle('is-today', parseInt(li.getAttribute('data-day'), 10) === day);
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var items = document.querySelectorAll('[data-reveal]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Count-up ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count-to'), 10) || 0;
    if (reduceMotion) { el.textContent = target.toLocaleString(); return; }
    var dur = 1600, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(step);
  }
  function initCounters() {
    var nums = document.querySelectorAll('[data-count-to]');
    if (!nums.length) return;
    if (!('IntersectionObserver' in window)) { nums.forEach(countUp); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { countUp(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var menu = document.querySelector('[data-mobile-menu]');
    if (!toggle || !menu) return;
    menu.hidden = false; // controlled by class now

    function close() {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }
    function open() {
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
    }
    toggle.addEventListener('click', function () {
      menu.classList.contains('is-open') ? close() : open();
    });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 760) close(); });
  }

  /* ---------- Contact / pickup form (contact page only) ---------- */
  function initForm() {
    var form = document.querySelector('[data-pickup-form]');
    if (!form) return;
    var status = form.querySelector('[data-form-status]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var name = (form.querySelector('#f-name') || {}).value || 'there';
      form.querySelectorAll('input, textarea, select, button').forEach(function (el) { el.disabled = true; });
      if (status) {
        status.hidden = false;
        status.innerHTML = '<strong>Got it, ' + name.split(' ')[0].replace(/[<>]/g, '') +
          '!</strong> This is a demo form — in the live site we’d email your request straight to the store. ' +
          'For now, call <a href="tel:+12087880014">(208) 788-0014</a> and we’ll get you sorted.';
        status.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
    });
  }

  /* ---------- Misc ---------- */
  function initYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  function init() {
    updateHours();
    initReveal();
    initCounters();
    initNav();
    initForm();
    initYear();
    // refresh open/closed state every minute
    setInterval(updateHours, 60000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
