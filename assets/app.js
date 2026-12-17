/* DexterisAI: menu, header state, contact form */
(function () {
  'use strict';

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.setAttribute('data-open', String(open));
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () {
    setMenu(nav.getAttribute('data-open') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.getAttribute('data-open') === 'true') {
      setMenu(false);
      burger.focus();
    }
  });

  /* ---------- hero intro ---------- */
  // The hub circle starts in the middle of the screen. Its offset is measured here because
  // the trail scales with the viewport. Skipped for reduced motion or a mid-page load.
  (function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || window.scrollY > 0) return;
    var svg = document.querySelector('.trail');
    var hub = svg && svg.querySelector('.t-hub');
    var m = svg && svg.getScreenCTM();
    if (!hub || !m) return;
    var r = hub.querySelector('.t-ring').getBoundingClientRect();
    if (!r.width) return;
    hub.style.setProperty('--dx', (innerWidth / 2 - (r.left + r.width / 2)) / m.a + 'px');
    hub.style.setProperty('--dy', (innerHeight / 2 - (r.top + r.height / 2)) / m.d + 'px');
    document.documentElement.classList.add('intro');
  })();

  /* ---------- header state + active link ---------- */
  var header = document.getElementById('header');
  var links = [].slice.call(nav.querySelectorAll('a:not(.nav-cta)'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });

  function onScroll() {
    header.classList.toggle('is-stuck', window.scrollY > 40);
    var y = window.scrollY + window.innerHeight * 0.32;
    var current = -1;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === current); });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- how we work: rotating principles ---------- */
  // Opens the next principle every 4s (the bar's CSS animation is the timer) and loops.
  // Hover or keyboard focus pauses it; it only runs while on screen; clicking picks one.
  // With reduced motion it never advances on its own.
  (function () {
    var rot = document.getElementById('rot');
    if (!rot) return;
    var btns = [].slice.call(rot.querySelectorAll('.rot-btn'));
    var i = 0;
    var auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    function open(n) {
      i = (n + btns.length) % btns.length;
      btns.forEach(function (b, k) { b.setAttribute('aria-expanded', String(k === i)); });
    }
    btns.forEach(function (b, k) {
      b.addEventListener('click', function () { open(k); });
    });
    if (!auto) return;
    rot.addEventListener('animationend', function (e) {
      if (e.animationName === 'rotBar') open(i + 1);
    });
    function pause(on) { rot.classList.toggle('is-paused', on); }
    rot.addEventListener('mouseenter', function () { pause(true); });
    rot.addEventListener('mouseleave', function () { pause(rot.contains(document.activeElement)); });
    rot.addEventListener('focusin', function () { pause(true); });
    rot.addEventListener('focusout', function (e) { if (!rot.contains(e.relatedTarget)) pause(false); });
    new IntersectionObserver(function (es) {
      rot.classList.toggle('is-running', es[0].isIntersecting);
    }, { threshold: 0.3 }).observe(rot);
  })();

  /* ---------- contact form → Web3Forms ---------- */
  // Public access key from web3forms.com; submissions go to the inbox it was issued to.
  // Left empty, the form falls back to opening the visitor's mail client.
  var FORM_KEY = '2897a830-7b4e-48bc-8966-c7dabf801630';
  var MAIL_TO = 'blaine@dexterisai.com';

  var form = document.getElementById('form');
  var note = document.getElementById('form-note');
  var send = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (id) { return (document.getElementById(id).value || '').trim(); };
    if (!v('f-name') || !v('f-email') || !v('f-msg')) {
      note.textContent = 'Please add your name, your email, and your hardware and goal.';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('f-email'))) {
      note.textContent = 'Please enter a valid email address.';
      return;
    }
    var subject = 'Website enquiry: ' + (v('f-org') || v('f-name'));

    if (!FORM_KEY) {
      var body = [
        'Name: ' + v('f-name'),
        'Email: ' + v('f-email'),
        'Company: ' + (v('f-org') || '—'),
        'Interested in: ' + v('f-stage'),
        '',
        v('f-msg')
      ].join('\n');
      location.href = 'mailto:' + MAIL_TO
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);
      return;
    }

    send.disabled = true;
    note.textContent = 'Sending…';
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: FORM_KEY,
        subject: subject,
        from_name: 'dexterisai.com',
        replyto: v('f-email'),
        name: v('f-name'),
        email: v('f-email'),
        company: v('f-org') || '—',
        stage: v('f-stage'),
        message: v('f-msg'),
        botcheck: form.querySelector('[name="botcheck"]').checked
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.success) throw new Error(d.message);
        form.reset();
        note.textContent = 'Thanks, it’s sent. We reply within two business days.';
      })
      .catch(function () {
        note.innerHTML = 'That didn’t go through. Please email <a href="mailto:' + MAIL_TO + '">'
          + MAIL_TO + '</a> instead.';
      })
      .then(function () { send.disabled = false; });
  });

  document.getElementById('yr').textContent = String(new Date().getFullYear());
})();
