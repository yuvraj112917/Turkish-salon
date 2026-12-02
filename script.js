/* ============================================================
   Turkish Family Salon — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---------- sticky header ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (window.scrollY > 40) header.classList.add('is-stuck');
    else header.classList.remove('is-stuck');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('primaryNav');

  function closeNav() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }
  function openNav() {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
  }

  toggle.addEventListener('click', function () {
    if (nav.classList.contains('is-open')) closeNav();
    else openNav();
  });

  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) closeNav();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 860 && nav.classList.contains('is-open')) closeNav();
  });

  /* ---------- service tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));

  function activateTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panels.forEach(function (p) {
      var on = p.id === tab.getAttribute('aria-controls');
      p.classList.toggle('is-active', on);
      if (on) p.removeAttribute('hidden');
      else p.setAttribute('hidden', '');
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { activateTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); next.focus(); activateTab(next); }
    });
  });

  /* ---------- opening hours: highlight today + live status ---------- */
  var HOURS = {
    0: [8 * 60 + 30, 22 * 60],   // Sunday
    1: [11 * 60, 22 * 60],       // Monday
    2: [8 * 60 + 30, 22 * 60],
    3: [8 * 60 + 30, 22 * 60],
    4: [8 * 60 + 30, 22 * 60],
    5: [8 * 60 + 30, 22 * 60],
    6: [8 * 60 + 30, 22 * 60]
  };

  function fmt(mins) {
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    var ap = h >= 12 ? 'PM' : 'AM';
    var hh = h % 12 === 0 ? 12 : h % 12;
    return hh + (m ? ':' + (m < 10 ? '0' + m : m) : '') + ' ' + ap;
  }

  var rows = document.querySelectorAll('#hoursTable tr');
  var statusEl = document.getElementById('openStatus');

  // Use the salon's local time (Asia/Kolkata) regardless of the visitor's zone.
  function salonNow() {
    var now = new Date();
    var parts;
    try {
      parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(now);
    } catch (err) {
      return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
    var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var day = 0, hh = 0, mm = 0;
    parts.forEach(function (p) {
      if (p.type === 'weekday') day = map[p.value] !== undefined ? map[p.value] : 0;
      if (p.type === 'hour') hh = parseInt(p.value, 10) % 24;
      if (p.type === 'minute') mm = parseInt(p.value, 10);
    });
    return { day: day, mins: hh * 60 + mm };
  }

  function updateHours() {
    var t = salonNow();
    rows.forEach(function (r) {
      r.classList.toggle('is-today', Number(r.getAttribute('data-day')) === t.day);
    });

    var today = HOURS[t.day];
    var open = t.mins >= today[0] && t.mins < today[1];
    var msg;

    if (open) {
      msg = 'Open now — closes at ' + fmt(today[1]);
      statusEl.classList.remove('is-closed');
    } else if (t.mins < today[0]) {
      msg = 'Closed — opens today at ' + fmt(today[0]);
      statusEl.classList.add('is-closed');
    } else {
      var nd = (t.day + 1) % 7;
      msg = 'Closed — opens tomorrow at ' + fmt(HOURS[nd][0]);
      statusEl.classList.add('is-closed');
    }
    statusEl.textContent = msg;
  }
  updateHours();
  setInterval(updateHours, 60000);

  /* ---------- gallery lightbox ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var current = 0;
  var lastFocus = null;

  function show(i) {
    current = (i + items.length) % items.length;
    var btn = items[current];
    var src = btn.getAttribute('data-full');
    var inner = btn.querySelector('img');
    lbImg.src = src;
    lbImg.alt = inner ? inner.alt : '';
  }

  function openLb(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  items.forEach(function (btn, i) {
    btn.addEventListener('click', function () { openLb(i); });
  });

  lbClose.addEventListener('click', closeLb);
  lbPrev.addEventListener('click', function () { show(current - 1); });
  lbNext.addEventListener('click', function () { show(current + 1); });
  lb.addEventListener('click', function (e) {
    if (e.target === lb) closeLb();
  });

  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  /* ---------- booking form → WhatsApp ---------- */
  var form = document.getElementById('bookForm');
  var note = document.getElementById('formNote');
  var SALON_WA = '919702493907';

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.name.value.trim();
    var phone = form.phone.value.replace(/[^\d]/g, '');
    var date = form.date.value;
    var service = form.service.value;
    var time = form.time.value;
    var notes = form.notes.value.trim();

    var bad = false;
    form.name.classList.remove('is-error');
    form.phone.classList.remove('is-error');

    if (name.length < 2) { form.name.classList.add('is-error'); bad = true; }
    if (phone.length < 10) { form.phone.classList.add('is-error'); bad = true; }

    if (bad) {
      note.textContent = 'Please add your name and a 10-digit mobile number so the salon can confirm.';
      note.classList.add('is-warn');
      return;
    }

    var lines = [
      'Hi Turkish Family Salon, I would like to book an appointment.',
      '',
      'Name: ' + name,
      'Phone: ' + phone,
      'Service: ' + service,
      'Preferred time: ' + time
    ];
    if (date) {
      var d = new Date(date + 'T00:00:00');
      var pretty = d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
      lines.push('Preferred date: ' + pretty);
    }
    if (notes) lines.push('Notes: ' + notes);

    var url = 'https://wa.me/' + SALON_WA + '?text=' + encodeURIComponent(lines.join('\n'));

    note.textContent = 'Opening WhatsApp with your request — press send there to confirm.';
    note.classList.remove('is-warn');

    window.open(url, '_blank', 'noopener');
  });

  /* ---------- footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var targets = document.querySelectorAll(
      '.section-head, .about-media, .about-copy, .price-grid, .gallery-grid, .review, .rating-card, .book-copy, .book-form, .info-block, .map-wrap'
    );
    targets.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity .7s cubic-bezier(.22,.61,.36,1), transform .7s cubic-bezier(.22,.61,.36,1)';
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(function (el) { io.observe(el); });
  }
})();
