/**
 * RuangKampus — Lapisan UI/animasi (berdiri sendiri, tidak mengubah logika app.js)
 * 1. Transisi antar halaman (arah geser mengikuti urutan halaman) + bilah progres
 * 2. Muncul berurutan (stagger) untuk kartu, baris tabel, dan slot jadwal
 * 3. Efek interaktif: ripple tombol, cahaya kursor, hitung naik angka metrik
 * 4. Bantuan: tips per halaman, petunjuk isian form, tombol "?" + panduan langkah demi langkah
 */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var ORDER = ['page-login', 'page-beranda', 'page-ketersediaan', 'page-form-spz', 'page-status-spz', 'page-verifikasi'];
  var lastIndex = 0;

  /* ============ 1. TRANSISI HALAMAN ============ */
  function routeBar() {
    var bar = $('#route-bar');
    if (!bar) { bar = document.createElement('div'); bar.id = 'route-bar'; document.body.appendChild(bar); }
    bar.classList.remove('go'); void bar.offsetWidth; bar.classList.add('go');
    clearTimeout(routeBar.t);
    routeBar.t = setTimeout(function () { bar.classList.remove('go'); }, 800);
  }

  function enterPage(page) {
    var idx = ORDER.indexOf(page.id);
    var cls = 'enter-up';
    if (page.id === 'page-login' || lastIndex === 0) cls = 'enter-zoom';
    else if (idx > lastIndex) cls = 'enter-right';
    else if (idx < lastIndex) cls = 'enter-left';
    lastIndex = idx;

    page.classList.remove('enter-right', 'enter-left', 'enter-up', 'enter-zoom');
    void page.offsetWidth;
    page.classList.add(cls);
    setTimeout(function () { page.classList.remove(cls); }, 700);

    routeBar();
    staggerChildren(page);
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    showTip(page);
  }

  function watchPages() {
    ORDER.forEach(function (id) {
      var p = document.getElementById(id);
      if (!p) return;
      var wasHidden = p.classList.contains('hidden');
      new MutationObserver(function () {
        var hidden = p.classList.contains('hidden');
        if (wasHidden && !hidden) enterPage(p);
        wasHidden = hidden;
      }).observe(p, { attributes: true, attributeFilter: ['class'] });
    });
    var first = ORDER.map(function (i) { return document.getElementById(i); }).find(function (p) { return p && !p.classList.contains('hidden'); });
    if (first) { first.classList.add('enter-zoom'); staggerChildren(first); }
  }

  /* ============ 2. STAGGER ============ */
  function stagger(nodes, step, max) {
    if (reduce) return;
    nodes.slice(0, max || 14).forEach(function (n, i) {
      n.classList.remove('reveal-item'); void n.offsetWidth;
      n.style.animationDelay = (i * (step || 60)) + 'ms';
      n.classList.add('reveal-item');
    });
  }
  function staggerChildren(page) {
    var items = $$(':scope > div, :scope > .grid > *', page).filter(function (n) { return !n.classList.contains('tip-banner'); });
    stagger(items, 70, 16);
  }
  function watchDynamicLists() {
    ['home-recent-spz-tbody', 'home-quick-rooms-list', 'schedule-timeline-rows', 'status-spz-list-container',
      'approver-queue-list-container', 'drawer-notif-list', 'approver-stages-pills', 'nav-menu-container'].forEach(function (id) {
      var c = document.getElementById(id);
      if (!c) return;
      new MutationObserver(function () {
        if (c._busy) return;
        c._busy = true;
        stagger(Array.prototype.slice.call(c.children), 38, 14);
        setTimeout(function () { c._busy = false; }, 80);
      }).observe(c, { childList: true });
    });
    // panel detail: halus saat isi berganti
    ['status-spz-detail-container', 'approver-detail-container'].forEach(function (id) {
      var c = document.getElementById(id);
      if (!c) return;
      new MutationObserver(function () {
        if (c._busy) return; c._busy = true;
        c.classList.remove('tip-fade'); stagger(Array.prototype.slice.call(c.children), 55, 10);
        setTimeout(function () { c._busy = false; }, 80);
      }).observe(c, { childList: true });
    });
  }

  /* ============ 3. INTERAKSI ============ */
  function initRipple() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button');
      if (!b || reduce || b.disabled) return;
      if (!/bg-(cyan|amber|emerald|rose-600|navy-900)/.test(b.className) && !b.classList.contains('demo-autofill-btn')) return;
      if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
      b.style.overflow = 'hidden';
      var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
      var d = document.createElement('span');
      d.className = 'ripple-fx';
      d.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
      b.appendChild(d);
      setTimeout(function () { d.remove(); }, 650);
    });
  }

  function initSpotlight() {
    document.addEventListener('mousemove', function (e) {
      var s = e.target.closest && e.target.closest('.spot');
      if (!s) return;
      var r = s.getBoundingClientRect();
      s.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      s.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }

  function initCountUp() {
    ['metric-total-spz', 'metric-pending-spz', 'metric-approved-spz', 'metric-rejected-spz'].forEach(function (id) {
      var n = document.getElementById(id);
      if (!n) return;
      new MutationObserver(function () {
        if (n._anim) return;
        var target = parseInt(n.textContent, 10);
        if (isNaN(target) || reduce) return;
        n._anim = true;
        var t0 = performance.now(), dur = 700;
        (function tick(t) {
          var k = Math.min((t - t0) / dur, 1), v = Math.round(target * (1 - Math.pow(1 - k, 3)));
          n.textContent = v;
          if (k < 1) requestAnimationFrame(tick); else setTimeout(function () { n._anim = false; }, 50);
        })(t0);
      }).observe(n, { childList: true, characterData: true, subtree: true });
    });
  }

  /* ============ 4. BANTUAN & KEMUDAHAN PEMAKAIAN ============ */
  var TIPS = {
    'page-ketersediaan': 'Pilih tanggal, lalu <b>klik slot hijau “Kosong”</b> untuk langsung mengisi formulir pengajuan. Slot kuning berarti ruangan sudah terpakai.',
    'page-form-spz': 'Isi formulir dari atas ke bawah. Jika jadwal bentrok, sistem otomatis menampilkan <b>rekomendasi ruangan atau jam lain</b> — tinggal satu klik untuk memakainya.',
    'page-status-spz': 'Pilih satu pengajuan di sebelah kiri untuk melihat <b>tahapan persetujuannya</b>. Jika ditolak, baca catatannya lalu klik tombol revisi.',
    'page-verifikasi': 'Pilih pengajuan di antrean, tulis catatan bila perlu, lalu <b>Setujui</b> atau <b>Tolak</b>. Alasan penolakan wajib diisi agar mahasiswa tahu apa yang harus diperbaiki.'
  };
  function showTip(page) {
    var msg = TIPS[page.id];
    if (!msg || $('.tip-banner', page)) return;
    try { if (sessionStorage.getItem('tip-off-' + page.id)) return; } catch (e) { }
    var d = document.createElement('div');
    d.className = 'tip-banner';
    d.innerHTML = '<span class="tip-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0b2cb1" stroke-width="2.4" stroke-linecap="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/></svg></span><div><b>Tips:</b> ' + msg + '</div><button type="button" aria-label="Tutup tips" title="Tutup">&times;</button>';
    d.querySelector('button').addEventListener('click', function () {
      try { sessionStorage.setItem('tip-off-' + page.id, '1'); } catch (e) { }
      d.style.transition = 'all .3s'; d.style.opacity = 0; d.style.transform = 'translateY(-8px)';
      setTimeout(function () { d.remove(); }, 300);
    });
    page.insertBefore(d, page.firstChild);
  }

  var HINTS = {
    'order-room-select': 'Belum yakin ruangan kosong? Cek dulu di menu “Ketersediaan Ruangan”.',
    'order-start-time': 'Jadwal ruangan tersedia pada rentang jam 08:00 – 17:00.',
    'order-attendees': 'Perkirakan jumlah peserta agar sesuai kapasitas ruangan.',
    'order-contact': 'Nomor ini dipakai bila verifikator perlu menghubungi Anda.',
    'order-attachment': 'Hanya berkas PDF, maksimal 10 MB. Pratinjau tampil setelah dipilih.'
  };
  function addHints() {
    Object.keys(HINTS).forEach(function (id) {
      var f = document.getElementById(id);
      if (!f) return;
      var host = id === 'order-start-time' ? f.parentElement : (id === 'order-attachment' ? f.closest('.border-dashed') : f);
      if (!host || host.parentElement.querySelector('.field-hint[data-for="' + id + '"]')) return;
      var h = document.createElement('p');
      h.className = 'field-hint'; h.setAttribute('data-for', id); h.textContent = HINTS[id];
      host.insertAdjacentElement('afterend', h);
    });
  }

  var STEPS = {
    mhs: [
      ['Cek ruangan yang kosong', 'Buka menu <b>Ketersediaan Ruangan</b>, pilih tanggal, lalu lihat slot hijau pada timeline jam 08:00–17:00.', '🔎'],
      ['Ajukan SPZ', 'Klik slot hijau atau tombol <b>Ajukan SPZ Baru</b>, lengkapi data kegiatan dan unggah surat pengantar. Bentrok jadwal akan terdeteksi otomatis.', '📝'],
      ['Pantau persetujuan', 'Di <b>Status SPZ</b> Anda bisa melihat posisi pengajuan: MPM → Kaprodi → Jurusan → Wadir 3 → Subtim. Bila ditolak, tekan tombol revisi.', '📍'],
      ['Unduh SPZ Digital', 'Setelah disetujui semua tahap, tombol unduh aktif. Cetak atau simpan sebagai PDF untuk dibawa saat acara.', '📄']
    ],
    app: [
      ['Pilih tahap Anda', 'Gunakan strip <b>Tahap Aktif Verifikasi</b> di atas untuk berpindah tahap. Angka pada lencana menunjukkan jumlah antrean.', '🧭'],
      ['Periksa pengajuan', 'Klik salah satu pengajuan di antrean untuk melihat data pemohon, jadwal, dan berkas pendukung.', '🔍'],
      ['Setujui atau tolak', 'Tulis catatan lalu tekan <b>Setujui</b> agar lanjut ke tahap berikutnya. Untuk <b>Tolak</b>, alasan wajib diisi supaya mahasiswa bisa merevisi.', '✅']
    ]
  };
  var tour = { i: 0, set: 'mhs' };

  function buildTour() {
    var m = document.createElement('div');
    m.id = 'tour-modal';
    m.className = 'modal-overlay fixed inset-0 z-[70] flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-sm';
    m.innerHTML =
      '<div class="tour-card bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden">' +
      '<div class="px-6 pt-5 pb-4 text-white" style="background:#0b2cb1">' +
      '<div class="flex items-center justify-between"><span class="text-xs font-bold tracking-wider uppercase text-cyan-100">Panduan Singkat</span>' +
      '<button type="button" id="tour-close" class="text-slate-200 hover:text-white text-2xl leading-none" aria-label="Tutup">&times;</button></div>' +
      '<h3 class="text-lg font-extrabold mt-1">Cara memakai RuangKampus</h3></div>' +
      '<div id="tour-body" class="px-6 py-6 min-h-[190px]"></div>' +
      '<div class="px-6 pb-5 flex items-center justify-between">' +
      '<div id="tour-dots" class="flex items-center gap-1.5"></div>' +
      '<div class="flex gap-2"><button type="button" id="tour-prev" class="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 text-xs font-semibold hover:bg-slate-100">Kembali</button>' +
      '<button type="button" id="tour-next" class="px-5 py-2 rounded-xl bg-cyan text-white text-xs font-bold shadow-md">Lanjut</button></div></div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m) closeTour(); });
    $('#tour-close').addEventListener('click', closeTour);
    $('#tour-prev').addEventListener('click', function () { tour.i = Math.max(0, tour.i - 1); renderTour(); });
    $('#tour-next').addEventListener('click', function () {
      if (tour.i >= STEPS[tour.set].length - 1) closeTour(); else { tour.i++; renderTour(); }
    });
  }
  function renderTour() {
    var s = STEPS[tour.set], cur = s[tour.i];
    var body = $('#tour-body');
    body.innerHTML = '<div class="tour-slide"><div class="w-14 h-14 rounded-2xl bg-brand-soft grid place-items-center text-3xl animate-float">' + cur[2] + '</div>' +
      '<p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-4">Langkah ' + (tour.i + 1) + ' dari ' + s.length + '</p>' +
      '<h4 class="text-xl font-extrabold text-navy-900 mt-0.5">' + cur[0] + '</h4>' +
      '<p class="text-sm text-slate-600 leading-relaxed mt-2">' + cur[1] + '</p></div>';
    $('#tour-dots').innerHTML = s.map(function (_, i) { return '<span class="tour-dot' + (i === tour.i ? ' on' : '') + '"></span>'; }).join('');
    $('#tour-prev').style.visibility = tour.i === 0 ? 'hidden' : 'visible';
    $('#tour-next').textContent = tour.i === s.length - 1 ? 'Mengerti, mulai!' : 'Lanjut';
  }
  function openTour() {
    var badge = $('#header-role-badge');
    var isApprover = badge && /penyetuju|mpm|kaprodi|jurusan|wadir|subtim/i.test(badge.textContent) && !$('#main-header').classList.contains('hidden');
    tour.set = isApprover ? 'app' : 'mhs'; tour.i = 0; renderTour();
    var m = $('#tour-modal'); m.classList.add('active'); document.body.style.overflow = 'hidden';
  }
  function closeTour() {
    var m = $('#tour-modal'); m.classList.remove('active');
    if (!document.querySelector('.modal-overlay.active:not(#tour-modal), .drawer-overlay.active')) document.body.style.overflow = '';
    try { localStorage.setItem('ruangkampus_tour_seen', '1'); } catch (e) { }
  }
  function initHelp() {
    buildTour();
    var fab = document.createElement('button');
    fab.id = 'help-fab'; fab.type = 'button'; fab.title = 'Bantuan: cara memakai aplikasi'; fab.setAttribute('aria-label', 'Buka panduan penggunaan');
    fab.textContent = '?'; fab.addEventListener('click', openTour);
    document.body.appendChild(fab);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#tour-modal.active')) closeTour(); });

    // Panduan otomatis tampil sekali saat pertama kali masuk Beranda
    var beranda = document.getElementById('page-beranda');
    if (beranda) new MutationObserver(function () {
      if (beranda.classList.contains('hidden')) return;
      var seen = false; try { seen = localStorage.getItem('ruangkampus_tour_seen'); } catch (e) { }
      if (!seen) setTimeout(openTour, 900);
    }).observe(beranda, { attributes: true, attributeFilter: ['class'] });

    // Kartu panduan di Beranda: setiap langkah menekan tombol yang sudah ada
    $$('[data-go]').forEach(function (b) {
      b.addEventListener('click', function () { var t = document.getElementById(b.getAttribute('data-go')); if (t) t.click(); });
    });
    var rep = $('#btn-replay-tour'); if (rep) rep.addEventListener('click', openTour);
  }

  /* ============ START ============ */
  function init() {
    watchPages(); watchDynamicLists(); initRipple(); initSpotlight(); initCountUp(); initHelp(); addHints();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
