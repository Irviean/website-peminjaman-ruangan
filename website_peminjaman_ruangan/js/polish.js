/**
 * RuangKampus — POLISH LAYER (JS)
 * Dimuat setelah app.js dan ui-effects.js. Tidak mengubah logika aplikasi.
 *  1. Preloader (layar pembuka)
 *  2. Tirai warna saat pindah halaman
 *  3. Partikel jaringan di hero login + hitung naik statistik
 *  4. Efek miring 3D pada kartu metrik / langkah panduan
 *  5. Konfeti saat aksi sukses penting
 *  6. Header mengecil saat scroll, tombol kembali ke atas
 *  7. Tanggal & jam langsung di Beranda, tampilkan/sembunyikan kata sandi
 */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var PAGES = ['page-login', 'page-beranda', 'page-ketersediaan', 'page-form-spz', 'page-status-spz', 'page-verifikasi'];

  /* ============ 1. PRELOADER ============ */
  function initPreloader() {
    var pre = $('#preloader');
    if (!pre) return;
    var start = Date.now();
    var hide = function () {
      var wait = Math.max(0, 1500 - (Date.now() - start));
      setTimeout(function () {
        pre.classList.add('done');
        setTimeout(function () { if (pre.parentNode) pre.parentNode.removeChild(pre); }, 1300);
        document.body.classList.add('is-ready');
        runHeroStats();
      }, wait);
    };
    if (document.readyState === 'complete') hide(); else window.addEventListener('load', hide);
  }

  /* ============ 2. TIRAI TRANSISI ANTAR HALAMAN ============ */
  var lastIdx = -1;
  function initCurtain() {
    if (reduce) return;
    var c = document.createElement('div');
    c.id = 'page-curtain'; c.setAttribute('aria-hidden', 'true');
    c.innerHTML = '<i></i><i></i><i></i>';
    document.body.appendChild(c);

    PAGES.forEach(function (id) {
      var p = document.getElementById(id);
      if (!p) return;
      var wasHidden = p.classList.contains('hidden');
      new MutationObserver(function () {
        var hidden = p.classList.contains('hidden');
        if (wasHidden && !hidden) {
          var idx = PAGES.indexOf(id);
          var back = lastIdx > -1 && idx < lastIdx;
          lastIdx = idx;
          // jangan tampilkan tirai pada tampilan pertama (preloader sudah menangani)
          if (document.body.classList.contains('is-ready')) {
            c.classList.remove('go', 'back'); void c.offsetWidth;
            if (back) c.classList.add('back');
            c.classList.add('go');
            clearTimeout(c._t);
            c._t = setTimeout(function () { c.classList.remove('go', 'back'); }, 1000);
          }
        }
        wasHidden = hidden;
      }).observe(p, { attributes: true, attributeFilter: ['class'] });
    });
  }

  /* ============ 3. PARTIKEL HERO LOGIN + STATISTIK ============ */
  function initParticles() {
    var cv = $('#hero-particles');
    if (!cv || reduce) return;
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, dots = [], raf = null, mouse = { x: -999, y: -999 };

    function resize() {
      var r = cv.parentElement.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(18, Math.min(46, Math.round(W * H / 22000)));
      dots = [];
      for (var i = 0; i < n; i++) {
        dots.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8 });
      }
    }
    function frame() {
      raf = requestAnimationFrame(frame);
      if (!W) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < dots.length; i++) {
        var a = dots[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.2832);
        ctx.fillStyle = 'rgba(125,211,252,.85)'; ctx.fill();
        for (var j = i + 1; j < dots.length; j++) {
          var b = dots[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
          if (d < 14000) {
            ctx.strokeStyle = 'rgba(125,211,252,' + (0.28 * (1 - d / 14000)).toFixed(3) + ')';
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        var mx = a.x - mouse.x, my = a.y - mouse.y, md = mx * mx + my * my;
        if (md < 18000) {
          ctx.strokeStyle = 'rgba(253,186,116,' + (0.5 * (1 - md / 18000)).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
    }
    function toggle() {
      var login = document.getElementById('page-login');
      var visible = login && !login.classList.contains('hidden');
      if (visible && !raf) { resize(); frame(); }
      else if (!visible && raf) { cancelAnimationFrame(raf); raf = null; }
    }
    var login = document.getElementById('page-login');
    if (login) new MutationObserver(toggle).observe(login, { attributes: true, attributeFilter: ['class'] });
    cv.parentElement.addEventListener('mousemove', function (e) {
      var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    cv.parentElement.addEventListener('mouseleave', function () { mouse.x = mouse.y = -999; });
    window.addEventListener('resize', function () { if (raf) resize(); });
    toggle();
  }

  function countTo(node, target, dur) {
    if (reduce) { node.textContent = target; return; }
    var t0 = performance.now();
    (function tick(t) {
      var k = Math.min((t - t0) / dur, 1), v = Math.round(target * (1 - Math.pow(1 - k, 3)));
      node.textContent = v;
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }
  function runHeroStats() {
    $$('[data-count]').forEach(function (n) { countTo(n, parseInt(n.getAttribute('data-count'), 10) || 0, 1400); });
  }

  /* ============ 4. EFEK MIRING 3D ============ */
  function initTilt() {
    if (reduce || !window.matchMedia('(hover: hover)').matches) return;
    document.addEventListener('mousemove', function (e) {
      var t = e.target.closest && e.target.closest('.metric-card, .guide-step');
      $$('.is-tilting').forEach(function (n) { if (n !== t) resetTilt(n); });
      if (!t) return;
      var r = t.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      t.classList.add('is-tilting');
      t.style.transform = 'perspective(700px) rotateX(' + (-py * 8).toFixed(2) + 'deg) rotateY(' + (px * 10).toFixed(2) + 'deg) translateY(-4px)';
    });
    document.addEventListener('mouseleave', function () { $$('.is-tilting').forEach(resetTilt); });
    function resetTilt(n) { n.classList.remove('is-tilting'); n.style.transform = ''; }
  }

  /* ============ 5. KONFETI ============ */
  function confetti() {
    if (reduce) return;
    var cv = $('#confetti');
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'confetti'; document.body.appendChild(cv); }
    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var colors = ['#0b2cb1', '#1951fc', '#66b7fd', '#10B981', '#F59E0B', '#3781fc'];
    var parts = [];
    for (var i = 0; i < 110; i++) {
      var ang = (-Math.PI / 2) + (Math.random() - .5) * 1.5, sp = 7 + Math.random() * 9;
      parts.push({
        x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .72,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, w: 6 + Math.random() * 6, h: 3 + Math.random() * 5,
        rot: Math.random() * 6.28, vr: (Math.random() - .5) * .35, c: colors[i % colors.length], life: 0
      });
    }
    var t0 = performance.now();
    (function tick(t) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      var alive = false;
      parts.forEach(function (p) {
        p.vy += .28; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
        if (p.y < innerHeight + 30) alive = true;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, 1 - p.life / 150); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (alive && t - t0 < 3500) requestAnimationFrame(tick); else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })(t0);
  }
  function initConfetti() {
    var box = $('#toast-container');
    if (!box) return;
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        Array.prototype.forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1 || !n.classList.contains('toast-item')) return;
          var ok = n.className.indexOf('border-l-emerald-500') > -1;
          if (ok && /berhasil dibuat|disetujui penuh|diajukan ulang/i.test(n.textContent)) confetti();
        });
      });
    }).observe(box, { childList: true });
  }

  /* ============ 6. HEADER & KEMBALI KE ATAS ============ */
  function initScroll() {
    var header = $('#main-header');
    var up = document.createElement('button');
    up.id = 'back-to-top'; up.type = 'button'; up.setAttribute('aria-label', 'Kembali ke atas'); up.title = 'Kembali ke atas';
    up.innerHTML = '<svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    up.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    document.body.appendChild(up);
    var ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY || 0;
        if (header) header.classList.toggle('is-scrolled', y > 24);
        up.classList.toggle('show', y > 480);
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ============ 7. JAM LANGSUNG & KATA SANDI ============ */
  function initClock() {
    var badge = document.querySelector('#page-beranda .rounded-full.text-xs');
    if (!badge) return;
    var chip = document.createElement('span');
    chip.id = 'hero-clock';
    badge.parentNode.insertBefore(chip, badge.nextSibling);
    function upd() {
      var d = new Date();
      var tgl = d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      var jam = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');
      chip.textContent = tgl + ' • ' + jam;
    }
    upd(); setInterval(upd, 20000);
  }

  function initPasswordToggle() {
    var eye = $('#toggle-password'), input = $('#login-password');
    if (!eye || !input) return;
    eye.addEventListener('click', function () {
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      eye.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
      eye.innerHTML = show
        ? '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
        : '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    });
  }

  /* ============ START ============ */
  function init() {
    initPreloader(); initCurtain(); initParticles(); initTilt(); initConfetti(); initScroll(); initClock(); initPasswordToggle();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
