/**
 * RuangKampus — Sistem Peminjaman Ruangan Kampus (Polimedia)
 * Core Application Logic, Multi-Role Architecture, and 10 Use Cases Implementation
 */

(function () {
  'use strict';

  // ================= STORAGE KEYS =================
  const STORAGE_SPZ_KEY = 'ruangkampus_spz_records_v4';
  const STORAGE_SCHEDULE_KEY = 'ruangkampus_schedule_v4';
  const STORAGE_NOTIF_KEY = 'ruangkampus_notif_v4';
  const STORAGE_USER_KEY = 'ruangkampus_user_v4';

  // ================= APPLICATION STATE =================
  const state = {
    currentUser: null, // set during login
    activePage: 'login', // 'login' | 'beranda' | 'ketersediaan' | 'form-spz' | 'status-spz' | 'verifikasi'
    activeApproverStage: 'mpm', // 'mpm' | 'kaprodi' | 'jurusan' | 'wadir3' | 'subtim'
    rooms: [],
    spzList: [],
    scheduleSlots: [],
    notifications: [],
    
    // Filters for Ketersediaan (UC-02)
    scheduleFilters: {
      date: new Date().toISOString().split('T')[0],
      category: 'all',
      floor: 'all',
      capacity: 'all',
      search: ''
    },

    // Status SPZ Selection (UC-05)
    selectedStatusSpzId: null,
    statusFilter: 'all', // 'all' | 'Diproses' | 'Disetujui' | 'Ditolak'

    // Approver Queue Selection (UC-08)
    selectedApproverSpzId: null,

    // Active SPZ for Document Preview (UC-07)
    selectedSpzForDoc: null,

    // SPZ being rejected (UC-10)
    spzIdToReject: null,

    // SPZ being revised (UC-06)
    editingSpzId: null
  };

  // ================= DOM ELEMENTS CACHE =================
  const el = {};

  function cacheDOMElements() {
    // Header & Navigation
    el.mainHeader = document.getElementById('main-header');
    el.btnBrandHome = document.getElementById('btn-brand-home');
    el.headerRoleBadge = document.getElementById('header-role-badge');
    el.navMenuContainer = document.getElementById('nav-menu-container');
    el.mobileNavBar = document.getElementById('mobile-nav-bar');
    el.btnQuickSwitchRole = document.getElementById('btn-quick-switch-role');
    el.quickSwitchLabel = document.getElementById('quick-switch-label');
    el.btnToggleNotifications = document.getElementById('btn-toggle-notifications');
    el.badgeUnreadNotif = document.getElementById('badge-unread-notif');
    el.btnUserProfile = document.getElementById('btn-user-profile');
    el.userAvatarImg = document.getElementById('user-avatar-img');
    el.userDisplayName = document.getElementById('user-display-name');
    el.userDisplaySub = document.getElementById('user-display-sub');
    el.userDropdownMenu = document.getElementById('user-dropdown-menu');
    el.ddUserName = document.getElementById('dd-user-name');
    el.ddUserRole = document.getElementById('dd-user-role');
    el.ddBtnLogout = document.getElementById('dd-btn-logout');
    el.approverStageStrip = document.getElementById('approver-stage-strip');
    el.approverStagesPills = document.getElementById('approver-stages-pills');

    // Pages
    el.pageLogin = document.getElementById('page-login');
    el.pageBeranda = document.getElementById('page-beranda');
    el.pageKetersediaan = document.getElementById('page-ketersediaan');
    el.pageFormSpz = document.getElementById('page-form-spz');
    el.pageStatusSpz = document.getElementById('page-status-spz');
    el.pageVerifikasi = document.getElementById('page-verifikasi');

    // Login Elements (UC-01)
    el.loginRoleMahasiswa = document.getElementById('login-role-mahasiswa');
    el.loginRolePenyetuju = document.getElementById('login-role-penyetuju');
    el.formLogin = document.getElementById('form-login');
    el.loginEmail = document.getElementById('login-email');
    el.loginPassword = document.getElementById('login-password');

    // Beranda Mahasiswa Elements
    el.homeGreetingName = document.getElementById('home-greeting-name');
    el.btnHomeAjukanSpz = document.getElementById('btn-home-ajukan-spz');
    el.btnHomeCekJadwal = document.getElementById('btn-home-cek-jadwal');
    el.metricTotalSpz = document.getElementById('metric-total-spz');
    el.metricPendingSpz = document.getElementById('metric-pending-spz');
    el.metricApprovedSpz = document.getElementById('metric-approved-spz');
    el.metricRejectedSpz = document.getElementById('metric-rejected-spz');
    el.homeRecentSpzTbody = document.getElementById('home-recent-spz-tbody');
    el.homeQuickRoomsList = document.getElementById('home-quick-rooms-list');
    el.btnHomeAllSpz = document.getElementById('btn-home-all-spz');
    el.btnHomeOpenCatalog = document.getElementById('btn-home-open-catalog');

    // Ketersediaan Ruangan & Timeline (UC-02)
    el.scheduleDatePicker = document.getElementById('schedule-date-picker');
    el.scheduleSearchInput = document.getElementById('schedule-search-input');
    el.scheduleCategoryFilter = document.getElementById('schedule-category-filter');
    el.scheduleFloorFilter = document.getElementById('schedule-floor-filter');
    el.scheduleCapacityFilter = document.getElementById('schedule-capacity-filter');
    el.scheduleResultSummary = document.getElementById('schedule-result-summary');
    el.scheduleTimelineRows = document.getElementById('schedule-timeline-rows');

    // Form Order SPZ Elements (UC-03, UC-04, UC-06)
    el.formSpzBadgeMode = document.getElementById('form-spz-badge-mode');
    el.formSpzTitle = document.getElementById('form-spz-title');
    el.formRevisiNotice = document.getElementById('form-revisi-notice');
    el.revisiTargetSpzId = document.getElementById('revisi-target-spz-id');
    el.revisiTargetReason = document.getElementById('revisi-target-reason');
    el.conflictDetectionCard = document.getElementById('conflict-detection-card');
    el.conflictRoomTitle = document.getElementById('conflict-room-title');
    el.conflictReasonText = document.getElementById('conflict-reason-text');
    el.recRoomName = document.getElementById('rec-room-name');
    el.recRoomDesc = document.getElementById('rec-room-desc');
    el.recTimeSlot = document.getElementById('rec-time-slot');
    el.btnApplyRecRoom = document.getElementById('btn-apply-rec-room');
    el.btnApplyRecTime = document.getElementById('btn-apply-rec-time');
    el.formOrderSpz = document.getElementById('form-order-spz');
    el.spzEditingId = document.getElementById('spz-editing-id');
    el.orderRoomSelect = document.getElementById('order-room-select');
    el.orderDate = document.getElementById('order-date');
    el.orderStartTime = document.getElementById('order-start-time');
    el.orderEndTime = document.getElementById('order-end-time');
    el.orderActivity = document.getElementById('order-activity');
    el.orderOrg = document.getElementById('order-org');
    el.orderAttendees = document.getElementById('order-attendees');
    el.orderApplicantName = document.getElementById('order-applicant-name');
    el.orderApplicantNim = document.getElementById('order-applicant-nim');
    el.orderContact = document.getElementById('order-contact');
    el.orderAttachment = document.getElementById('order-attachment');
    el.orderAttachmentLabel = document.getElementById('order-attachment-label');
    el.btnCancelFormSpz = document.getElementById('btn-cancel-form-spz');
    el.btnSubmitSpz = document.getElementById('btn-submit-spz');
    el.btnSubmitSpzText = document.getElementById('btn-submit-spz-text');

    // Status SPZ (UC-05, UC-06, UC-07)
    el.statusFilterPills = document.getElementById('status-filter-pills');
    el.statusSpzListContainer = document.getElementById('status-spz-list-container');
    el.statusSpzDetailContainer = document.getElementById('status-spz-detail-container');

    // Verifikasi Penyetuju (UC-08, UC-09, UC-10)
    el.approverBadgeStageLabel = document.getElementById('approver-badge-stage-label');
    el.approverBadgeName = document.getElementById('approver-badge-name');
    el.approverViewStageTabs = document.getElementById('approver-view-stage-tabs');
    el.approverQueueListContainer = document.getElementById('approver-queue-list-container');
    el.approverDetailContainer = document.getElementById('approver-detail-container');

    // Notifications Drawer
    el.drawerNotifications = document.getElementById('drawer-notifications');
    el.btnCloseNotifDrawer = document.getElementById('btn-close-notif-drawer');
    el.drawerNotifList = document.getElementById('drawer-notif-list');
    el.btnMarkAllNotifRead = document.getElementById('btn-mark-all-notif-read');

    // Document Modal (UC-07)
    el.modalSpzDocument = document.getElementById('modal-spz-document');
    el.btnPrintSpz = document.getElementById('btn-print-spz');
    el.spzDocNumber = document.getElementById('spz-doc-number');
    el.spzDocRoom = document.getElementById('spz-doc-room');
    el.spzDocDate = document.getElementById('spz-doc-date');
    el.spzDocTime = document.getElementById('spz-doc-time');
    el.spzDocApplicant = document.getElementById('spz-doc-applicant');
    el.spzDocOrg = document.getElementById('spz-doc-org');
    el.spzDocActivity = document.getElementById('spz-doc-activity');
    el.spzDocStampsContainer = document.getElementById('spz-doc-stamps-container');
    el.spzDocIssuedDate = document.getElementById('spz-doc-issued-date');
    el.spzDocQr = document.getElementById('spz-doc-qr');
    el.orderAttachmentPreview = document.getElementById('order-attachment-preview');
    el.orderAttachmentFrame = document.getElementById('order-attachment-frame');
    el.orderAttachmentName = document.getElementById('order-attachment-name');
    el.orderAttachmentSize = document.getElementById('order-attachment-size');
    el.modalPdfViewer = document.getElementById('modal-pdf-viewer');
    el.pdfViewerFrame = document.getElementById('pdf-viewer-frame');
    el.pdfViewerTitle = document.getElementById('pdf-viewer-title');
    el.pdfViewerSub = document.getElementById('pdf-viewer-sub');
    el.pdfViewerOpen = document.getElementById('pdf-viewer-open');
    el.pdfViewerDownload = document.getElementById('pdf-viewer-download');
    el.pdfViewerNote = document.getElementById('pdf-viewer-note');

    // Rejection Modal (UC-10)
    el.modalRejectSpz = document.getElementById('modal-reject-spz');
    el.rejectModalSpzId = document.getElementById('reject-modal-spz-id');
    el.rejectMandatoryReason = document.getElementById('reject-mandatory-reason');
    el.btnCancelRejectModal = document.getElementById('btn-cancel-reject-modal');
    el.btnConfirmRejectSpz = document.getElementById('btn-confirm-reject-spz');

    // Toast
    el.toastContainer = document.getElementById('toast-container');
  }

  // ================= INITIALIZATION =================
  function init() {
    cacheDOMElements();
    loadPersistentData();
    setupEventListeners();
    populateRoomSelectDropdown();
    initializeDefaultDates();

    // Check if user session exists in localStorage
    if (state.currentUser) {
      handleUserSessionRestored();
    } else {
      navigateToPage('login');
    }
  }

  function loadPersistentData() {
    // Rooms
    state.rooms = getCompleteRoomDataset();

    // SPZ List
    try {
      const storedSpz = localStorage.getItem(STORAGE_SPZ_KEY);
      state.spzList = storedSpz ? JSON.parse(storedSpz) : INITIAL_SPZ_LIST;
    } catch (e) {
      state.spzList = INITIAL_SPZ_LIST;
    }

    // Schedule Slots
    try {
      const storedSchedule = localStorage.getItem(STORAGE_SCHEDULE_KEY);
      state.scheduleSlots = storedSchedule ? JSON.parse(storedSchedule) : INITIAL_SCHEDULE_SLOTS;
    } catch (e) {
      state.scheduleSlots = INITIAL_SCHEDULE_SLOTS;
    }

    // Notifications
    try {
      const storedNotif = localStorage.getItem(STORAGE_NOTIF_KEY);
      state.notifications = storedNotif ? JSON.parse(storedNotif) : INITIAL_NOTIFICATIONS;
    } catch (e) {
      state.notifications = INITIAL_NOTIFICATIONS;
    }

    // User session
    try {
      const storedUser = localStorage.getItem(STORAGE_USER_KEY);
      state.currentUser = storedUser ? JSON.parse(storedUser) : null;
    } catch (e) {
      state.currentUser = null;
    }
  }

  // ================= BERKAS PDF LAMPIRAN (unggah, simpan, pratinjau) =================
  const MAX_PDF_BYTES = 10 * 1024 * 1024;
  const pdfState = { pending: null, previewUrl: null, viewerUrl: null };

  // Penyimpanan berkas di IndexedDB (localStorage terlalu kecil untuk PDF); jatuh ke memori bila tidak tersedia.
  const FileStore = (function () {
    const mem = new Map();
    let dbPromise = null;
    function open() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise((resolve) => {
        try {
          const req = indexedDB.open('ruangkampus_files_v1', 1);
          req.onupgradeneeded = () => req.result.createObjectStore('files');
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch (e) { resolve(null); }
      });
      return dbPromise;
    }
    function tx(mode, fn) {
      return open().then(db => new Promise((resolve) => {
        if (!db) return resolve(undefined);
        try {
          const t = db.transaction('files', mode);
          const r = fn(t.objectStore('files'));
          t.oncomplete = () => resolve(r && r.result);
          t.onerror = () => resolve(undefined);
        } catch (e) { resolve(undefined); }
      }));
    }
    return {
      put(id, blob) { mem.set(id, blob); return tx('readwrite', st => st.put(blob, id)); },
      get(id) { if (mem.has(id)) return Promise.resolve(mem.get(id)); return tx('readonly', st => st.get(id)); },
      del(id) { mem.delete(id); return tx('readwrite', st => st.delete(id)); }
    };
  })();

  function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  // Pembuat PDF sederhana (1 halaman A4, teks) untuk berkas contoh data demo.
  function buildSamplePdf(spz) {
    const clean = (t) => String(t == null ? '' : t)
      .replace(/[–—]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
      .replace(/[^\x20-\x7E]/g, '').replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    const lines = [
      ['F2', 16, 'POLITEKNIK NEGERI MEDIA KREATIF'],
      ['F1', 10, 'Unit Pengelola Sarana & Prasarana - Kampus Srengseng Sawah, Jakarta'],
      ['F1', 10, '________________________________________________________________'],
      ['F2', 14, 'SURAT PERMOHONAN PENGGUNAAN RUANGAN'],
      ['F1', 10, `Nomor pengajuan: ${spz.id}`],
      ['F1', 11, ''],
      ['F1', 11, 'Dengan hormat,'],
      ['F1', 11, 'Kami yang bertanda tangan di bawah ini mengajukan permohonan penggunaan ruangan:'],
      ['F1', 11, ''],
      ['F2', 11, 'Kegiatan', `${spz.activityName}`],
      ['F1', 11, 'Penyelenggara', `${spz.organization}`],
      ['F1', 11, 'Ruangan', `${spz.roomName} (${spz.roomCode})`],
      ['F1', 11, 'Tanggal', `${formatIndonesianDate(spz.date)}`],
      ['F1', 11, 'Waktu', `${spz.startTime} - ${spz.endTime} WIB`],
      ['F1', 11, 'Estimasi peserta', `${spz.estimatedAttendees || '-'} orang`],
      ['F1', 11, 'Penanggung jawab', `${spz.applicantName} (NIM ${spz.applicantNim})`],
      ['F1', 11, ''],
      ['F1', 11, 'Demikian permohonan ini kami sampaikan. Atas perhatian dan persetujuannya'],
      ['F1', 11, 'kami ucapkan terima kasih.'],
      ['F1', 11, ''],
      ['F1', 11, ''],
      ['F1', 11, `Jakarta, ${formatIndonesianDate(String(spz.submittedAt || '').split(' ')[0])}`],
      ['F1', 11, 'Pemohon,'],
      ['F1', 11, ''],
      ['F1', 11, ''],
      ['F2', 11, spz.applicantName],
      ['F1', 8, ''],
      ['F1', 8, '[Berkas contoh yang dibuat otomatis oleh sistem untuk data demo]']
    ];
    let y = 780, content = '';
    lines.forEach(([font, size, text, value]) => {
      if (value !== undefined) {
        content += `BT /F1 ${size} Tf 56 ${y} Td (${clean(text)}) Tj ET\n`;
        content += `BT /${font} ${size} Tf 170 ${y} Td (: ${clean(value)}) Tj ET\n`;
      } else {
        content += `BT /${font} ${size} Tf 56 ${y} Td (${clean(text)}) Tj ET\n`;
      }
      y -= size + 9;
    });
    const objs = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>',
      `<< /Length ${content.length} >>\nstream\n${content}endstream`,
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'
    ];
    let pdf = '%PDF-1.4\n';
    const offsets = [];
    objs.forEach((o, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const xref = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
    offsets.forEach(o => { pdf += String(o).padStart(10, '0') + ' 00000 n \n'; });
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
    return new Blob([pdf], { type: 'application/pdf' });
  }

  function revokeViewerUrl() {
    if (pdfState.viewerUrl) { URL.revokeObjectURL(pdfState.viewerUrl); pdfState.viewerUrl = null; }
  }

  // Tampilkan PDF di modal. source: { blob, name, subtitle, note }
  function showPdfModal(source) {
    revokeViewerUrl();
    pdfState.viewerUrl = URL.createObjectURL(source.blob);
    const url = pdfState.viewerUrl;
    if (el.pdfViewerTitle) el.pdfViewerTitle.textContent = source.name;
    if (el.pdfViewerSub) el.pdfViewerSub.textContent = source.subtitle || '';
    if (el.pdfViewerOpen) el.pdfViewerOpen.href = url;
    if (el.pdfViewerDownload) { el.pdfViewerDownload.href = url; el.pdfViewerDownload.setAttribute('download', source.name); }
    if (el.pdfViewerNote) {
      el.pdfViewerNote.textContent = source.note || '';
      el.pdfViewerNote.classList.toggle('hidden', !source.note);
    }
    if (el.pdfViewerFrame) el.pdfViewerFrame.src = url;
    openModal(el.modalPdfViewer);
  }

  function closePdfModal() {
    closeModal(el.modalPdfViewer);
    setTimeout(() => {
      if (el.pdfViewerFrame) el.pdfViewerFrame.removeAttribute('src');
      revokeViewerUrl();
    }, 300);
  }

  // Buka lampiran milik sebuah SPZ (berkas unggahan asli, atau berkas contoh untuk data demo)
  async function openSpzAttachment(spzId) {
    const spz = state.spzList.find(s => s.id === spzId);
    if (!spz) return;
    const name = spz.attachmentName || `Lampiran_${spz.id}.pdf`;
    const stored = await FileStore.get(spz.id);
    if (stored) {
      showPdfModal({ blob: stored, name, subtitle: `${spz.id} • ${spz.activityName}` });
    } else {
      showPdfModal({
        blob: buildSamplePdf(spz), name,
        subtitle: `${spz.id} • ${spz.activityName}`,
        note: 'Ini berkas contoh yang dibuat otomatis untuk data demo. Pengajuan baru yang Anda unggah sendiri akan menampilkan PDF aslinya.'
      });
    }
  }

  function clearPendingAttachment() {
    pdfState.pending = null;
    if (pdfState.previewUrl) { URL.revokeObjectURL(pdfState.previewUrl); pdfState.previewUrl = null; }
    if (el.orderAttachment) el.orderAttachment.value = '';
    if (el.orderAttachmentLabel) el.orderAttachmentLabel.textContent = 'Klik untuk memilih berkas PDF (maks. 10 MB)';
    if (el.orderAttachmentFrame) el.orderAttachmentFrame.removeAttribute('src');
    if (el.orderAttachmentPreview) el.orderAttachmentPreview.classList.add('hidden');
  }

  function handleAttachmentChosen(file) {
    if (!file) return;
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    if (!isPdf) {
      showToast('Berkas harus berformat PDF.', 'error');
      clearPendingAttachment();
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      showToast(`Ukuran berkas ${formatFileSize(file.size)} melebihi batas 10 MB.`, 'error');
      clearPendingAttachment();
      return;
    }
    if (pdfState.previewUrl) URL.revokeObjectURL(pdfState.previewUrl);
    pdfState.pending = file;
    pdfState.previewUrl = URL.createObjectURL(file);
    if (el.orderAttachmentLabel) el.orderAttachmentLabel.textContent = file.name;
    if (el.orderAttachmentName) el.orderAttachmentName.textContent = file.name;
    if (el.orderAttachmentSize) el.orderAttachmentSize.textContent = formatFileSize(file.size);
    if (el.orderAttachmentFrame) el.orderAttachmentFrame.src = pdfState.previewUrl + '#toolbar=0&navpanes=0';
    if (el.orderAttachmentPreview) el.orderAttachmentPreview.classList.remove('hidden');
  }

  function saveSpzList() {
    try {
      localStorage.setItem(STORAGE_SPZ_KEY, JSON.stringify(state.spzList));
    } catch (e) {
      console.warn('LocalStorage saveSpzList error', e);
    }
  }

  function saveNotifications() {
    try {
      localStorage.setItem(STORAGE_NOTIF_KEY, JSON.stringify(state.notifications));
    } catch (e) {
      console.warn('LocalStorage saveNotifications error', e);
    }
  }

  function saveUserSession() {
    try {
      if (state.currentUser) {
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(state.currentUser));
      } else {
        localStorage.removeItem(STORAGE_USER_KEY);
      }
    } catch (e) {
      console.warn('LocalStorage saveUserSession error', e);
    }
  }

  function initializeDefaultDates() {
    const today = new Date().toISOString().split('T')[0];
    if (el.scheduleDatePicker) el.scheduleDatePicker.value = today;
    if (el.orderDate) {
      el.orderDate.min = today;
      el.orderDate.value = today;
    }
  }

  function populateRoomSelectDropdown() {
    if (!el.orderRoomSelect) return;
    el.orderRoomSelect.innerHTML = '';

    // Optgroup 1: Ruang Utama
    const optgroupMajor = document.createElement('optgroup');
    optgroupMajor.label = '🏛️ Ruang Utama Kampus (7 Ruangan)';
    MAJOR_CAMPUS_SPACES.forEach(r => {
      const opt = document.createElement('option');
      opt.value = r.code;
      opt.textContent = `${r.name} (${r.code}) — Kapasitas: ${r.capacity} org`;
      optgroupMajor.appendChild(opt);
    });
    el.orderRoomSelect.appendChild(optgroupMajor);

    // Optgroup 2: Gedung D by Floor
    for (let floor = 1; floor <= 10; floor++) {
      const optgroupFloor = document.createElement('optgroup');
      optgroupFloor.label = `🏢 Gedung D Lantai ${floor} (9 Ruang Kelas)`;
      for (let roomNum = 1; roomNum <= 9; roomNum++) {
        const code = `D-${floor}.${roomNum}`;
        const opt = document.createElement('option');
        opt.value = code;
        opt.textContent = `Ruang Kelas Gedung D ${floor}.${roomNum} (${code}) — Kapasitas: 35 org`;
        optgroupFloor.appendChild(opt);
      }
      el.orderRoomSelect.appendChild(optgroupFloor);
    }
  }

  // ================= ROUTING & PAGE NAVIGATION =================
  function navigateToPage(pageName) {
    state.activePage = pageName;

    // List of page elements
    const pages = {
      'login': el.pageLogin,
      'beranda': el.pageBeranda,
      'ketersediaan': el.pageKetersediaan,
      'form-spz': el.pageFormSpz,
      'status-spz': el.pageStatusSpz,
      'verifikasi': el.pageVerifikasi
    };

    // Hide all pages
    Object.values(pages).forEach(p => {
      if (p) p.classList.add('hidden');
    });

    // Show/Hide Top Header
    if (pageName === 'login') {
      if (el.mainHeader) el.mainHeader.classList.add('hidden');
    } else {
      if (el.mainHeader) el.mainHeader.classList.remove('hidden');
      updateHeaderRoleUI();
    }

    // Show target page
    if (pages[pageName]) {
      pages[pageName].classList.remove('hidden');
    }

    // Page-specific renders
    if (pageName === 'beranda') renderBeranda();
    else if (pageName === 'ketersediaan') renderKetersediaan();
    else if (pageName === 'form-spz') renderFormOrder();
    else if (pageName === 'status-spz') renderStatusSpz();
    else if (pageName === 'verifikasi') renderVerifikasi();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHeaderRoleUI() {
    if (!state.currentUser) return;

    const isMhs = state.currentUser.role === 'mahasiswa';

    // Header role badge
    if (el.headerRoleBadge) {
      if (isMhs) {
        el.headerRoleBadge.textContent = 'Mahasiswa';
        el.headerRoleBadge.className = 'text-xs px-2 py-0.5 rounded-md bg-navy-800 border border-navy-700 text-cyan font-normal';
      } else {
        const stage = APPROVAL_STAGES.find(s => s.key === state.activeApproverStage);
        el.headerRoleBadge.textContent = `Penyetuju: ${stage?.name || 'Penyetuju'}`;
        el.headerRoleBadge.className = 'text-xs px-2 py-0.5 rounded-md bg-amber-950 border border-amber-600 text-amber-300 font-bold';
      }
    }

    // Quick switch button label
    if (el.quickSwitchLabel) {
      el.quickSwitchLabel.textContent = isMhs ? 'Ganti ke Penyetuju' : 'Ganti ke Mahasiswa';
    }

    // User Avatar & display info
    if (el.userDisplayName) el.userDisplayName.textContent = state.currentUser.name;
    if (el.userDisplaySub) el.userDisplaySub.textContent = isMhs ? state.currentUser.nim : (state.currentUser.title || 'Penyetuju');
    if (el.userAvatarImg) el.userAvatarImg.src = state.currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
    if (el.ddUserName) el.ddUserName.textContent = state.currentUser.name;
    if (el.ddUserRole) el.ddUserRole.textContent = isMhs ? `${state.currentUser.prodi} (${state.currentUser.nim})` : (state.currentUser.title || 'Penyetuju');

    // Build Desktop Navigation Menu
    renderNavMenu(isMhs);

    // Build Approver Stage Strip (Only for Penyetuju)
    if (el.approverStageStrip) {
      if (!isMhs) {
        el.approverStageStrip.classList.remove('hidden');
        renderApproverStageStripPills();
      } else {
        el.approverStageStrip.classList.add('hidden');
      }
    }

    // Update unread notifications badge
    updateNotificationsBadge();
  }

  function renderNavMenu(isMahasiswa) {
    if (!el.navMenuContainer) return;
    el.navMenuContainer.innerHTML = '';
    if (el.mobileNavBar) el.mobileNavBar.innerHTML = '';

    const menuItems = isMahasiswa
      ? [
          { id: 'beranda', label: 'Beranda', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
          { id: 'ketersediaan', label: 'Ketersediaan Ruangan', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
          { id: 'form-spz', label: 'Ajukan SPZ', icon: 'M12 4v16m8-8H4' },
          { id: 'status-spz', label: 'Status SPZ', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' }
        ]
      : [
          { id: 'verifikasi', label: 'Antrean Verifikasi SPZ', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
          { id: 'ketersediaan', label: 'Ketersediaan Ruangan', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' }
        ];

    menuItems.forEach(item => {
      const isActive = state.activePage === item.id;
      
      // Desktop Button
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
        isActive 
          ? 'bg-cyan text-navy-950 font-bold shadow-sm' 
          : 'text-slate-300 hover:text-white hover:bg-navy-800'
      }`;
      btn.innerHTML = `
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="${item.icon}"/>
        </svg>
        <span>${item.label}</span>
      `;
      btn.addEventListener('click', () => navigateToPage(item.id));
      el.navMenuContainer.appendChild(btn);

      // Mobile Pill
      if (el.mobileNavBar) {
        const mBtn = document.createElement('button');
        mBtn.type = 'button';
        mBtn.className = `flex-shrink-0 px-3 py-1 mr-1 rounded-lg text-xs font-semibold ${
          isActive ? 'bg-cyan text-navy-950 font-bold' : 'text-slate-300 hover:bg-navy-800'
        }`;
        mBtn.textContent = item.label;
        mBtn.addEventListener('click', () => navigateToPage(item.id));
        el.mobileNavBar.appendChild(mBtn);
      }
    });
  }

  function renderApproverStageStripPills() {
    if (!el.approverStagesPills) return;
    el.approverStagesPills.innerHTML = '';

    APPROVAL_STAGES.forEach(stage => {
      const isSelected = state.activeApproverStage === stage.key;
      const queueCount = state.spzList.filter(s => s.overallStatus === 'Diproses' && s.stages[stage.order - 1]?.status === 'pending').length;

      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
        isSelected 
          ? 'bg-amber text-navy-950 shadow-sm' 
          : 'bg-navy-800 text-slate-300 hover:bg-navy-700 hover:text-white'
      }`;
      pill.innerHTML = `
        <span>${stage.order}. ${stage.name}</span>
        <span class="count ${queueCount > 0 ? (isSelected ? 'bg-navy-950 text-amber' : 'bg-amber text-navy-950') : (isSelected ? 'bg-navy-950/20 text-navy-950' : 'bg-white/10 text-slate-400')}">${queueCount}</span>
      `;
      pill.addEventListener('click', () => {
        state.activeApproverStage = stage.key;
        renderApproverStageStripPills();
        updateHeaderRoleUI();
        if (state.activePage === 'verifikasi') {
          renderVerifikasi();
        }
      });
      el.approverStagesPills.appendChild(pill);
    });
  }

  // ================= UC-01: LOGIN & AUTHENTICATION =================
  function handleLoginSubmit(e) {
    e.preventDefault();
    const email = el.loginEmail.value.trim();
    
    // Check in demo accounts
    let matchedUser = DEMO_ACCOUNTS.mahasiswa.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!matchedUser) {
      matchedUser = DEMO_ACCOUNTS.penyetuju.find(u => u.email.toLowerCase() === email.toLowerCase());
    }

    if (!matchedUser) {
      // Default to Nadjma if typing custom
      matchedUser = DEMO_ACCOUNTS.mahasiswa[0];
    }

    state.currentUser = matchedUser;
    if (matchedUser.role === 'penyetuju') {
      state.activeApproverStage = matchedUser.stageKey || 'mpm';
    }

    saveUserSession();
    showToast(`Selamat datang, ${matchedUser.name}! Anda masuk sebagai ${matchedUser.role === 'mahasiswa' ? 'Mahasiswa' : matchedUser.title}.`, 'success');

    if (matchedUser.role === 'mahasiswa') {
      navigateToPage('beranda');
    } else {
      navigateToPage('verifikasi');
    }
  }

  function handleDemoAutofill(demoKey) {
    if (demoKey.startsWith('mhs-')) {
      const prefix = demoKey.replace('mhs-', '') + '@';
      const u = DEMO_ACCOUNTS.mahasiswa.find(m => m.email.startsWith(prefix)) || DEMO_ACCOUNTS.mahasiswa[0];
      el.loginEmail.value = u.email;
      el.loginPassword.value = u.password;
      state.currentUser = u;
      saveUserSession();
      showToast(`Masuk sebagai ${u.name} (Mahasiswa).`, 'success');
      navigateToPage('beranda');
    } else if (demoKey.startsWith('penyetuju-')) {
      const stageKey = demoKey.replace('penyetuju-', '');
      const u = DEMO_ACCOUNTS.penyetuju.find(p => p.stageKey === stageKey) || DEMO_ACCOUNTS.penyetuju[0];
      el.loginEmail.value = u.email;
      el.loginPassword.value = u.password;
      state.currentUser = u;
      state.activeApproverStage = u.stageKey;
      saveUserSession();
      showToast(`Masuk sebagai ${u.name} (${u.title}).`, 'success');
      navigateToPage('verifikasi');
    }
  }

  function handleUserSessionRestored() {
    if (state.currentUser.role === 'mahasiswa') {
      navigateToPage('beranda');
    } else {
      navigateToPage('verifikasi');
    }
  }

  function handleLogout() {
    state.currentUser = null;
    saveUserSession();
    if (el.userDropdownMenu) el.userDropdownMenu.classList.add('hidden');
    showToast('Anda telah berhasil keluar dari akun.', 'info');
    navigateToPage('login');
  }

  function handleQuickSwitchRole() {
    if (!state.currentUser) return;
    if (state.currentUser.role === 'mahasiswa') {
      // Switch to Kaprodi or MPM demo
      state.lastStudentEmail = state.currentUser.email;
      state.currentUser = DEMO_ACCOUNTS.penyetuju[1]; // Deni Kuswoyo (Kaprodi)
      state.activeApproverStage = 'kaprodi';
      saveUserSession();
      showToast(`Beralih peran ke: ${state.currentUser.name} (${state.currentUser.title}).`, 'info');
      navigateToPage('verifikasi');
    } else {
      // Switch back to Mahasiswa
      state.currentUser = DEMO_ACCOUNTS.mahasiswa.find(m => m.email === state.lastStudentEmail) || DEMO_ACCOUNTS.mahasiswa[0];
      saveUserSession();
      showToast(`Beralih peran ke: ${state.currentUser.name} (Mahasiswa).`, 'info');
      navigateToPage('beranda');
    }
  }

  // ================= PAGE 2: BERANDA MAHASISWA RENDERING =================
  function renderBeranda() {
    if (!state.currentUser) return;

    if (el.homeGreetingName) el.homeGreetingName.textContent = state.currentUser.name;

    // Metrics calculation
    const userSpz = state.spzList; // Show all or filtered by user
    const total = userSpz.length;
    const pending = userSpz.filter(s => s.overallStatus === 'Diproses').length;
    const approved = userSpz.filter(s => s.overallStatus === 'Disetujui').length;
    const rejected = userSpz.filter(s => s.overallStatus === 'Ditolak').length;

    if (el.metricTotalSpz) el.metricTotalSpz.textContent = total;
    if (el.metricPendingSpz) el.metricPendingSpz.textContent = pending;
    if (el.metricApprovedSpz) el.metricApprovedSpz.textContent = approved;
    if (el.metricRejectedSpz) el.metricRejectedSpz.textContent = rejected;

    // Recent SPZ Table (latest 4)
    if (el.homeRecentSpzTbody) {
      const recentList = [...userSpz].slice(0, 4);
      el.homeRecentSpzTbody.innerHTML = recentList.map(spz => {
        let badgeClass = 'bg-amber-100 text-amber-800';
        let statusLabel = 'Sedang Diproses';
        if (spz.overallStatus === 'Disetujui') {
          badgeClass = 'bg-emerald-100 text-emerald-800 font-bold';
          statusLabel = 'Disetujui (Siap Unduh)';
        } else if (spz.overallStatus === 'Ditolak') {
          badgeClass = 'bg-rose-100 text-rose-800 font-bold';
          statusLabel = `Ditolak (${spz.rejectedByStage || 'Reviewer'})`;
        } else {
          const currentStage = APPROVAL_STAGES[spz.currentStageIndex];
          statusLabel = `Tahap ${spz.currentStageIndex + 1}: ${currentStage?.name || 'Verifikasi'}`;
        }

        return `
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="py-3 px-3 font-mono font-bold text-navy-900">${spz.id}</td>
            <td class="py-3 px-3">
              <strong class="text-navy-900 block truncate max-w-xs">${spz.activityName}</strong>
              <span class="text-[11px] text-slate-500">${spz.roomName}</span>
            </td>
            <td class="py-3 px-3">
              <span class="block">${formatIndonesianDate(spz.date)}</span>
              <span class="text-[11px] text-slate-400 font-mono">${spz.startTime} - ${spz.endTime}</span>
            </td>
            <td class="py-3 px-3">
              <span class="inline-block px-2 py-0.5 rounded-full text-[11px] ${badgeClass}">
                ${statusLabel}
              </span>
            </td>
            <td class="py-3 px-3 text-center">
              <button type="button" data-view-spz="${spz.id}" class="px-2.5 py-1 rounded-lg border border-slate-300 hover:border-cyan text-cyan-700 font-semibold text-[11px] hover:bg-cyan-50 transition-colors">
                Lacak Status
              </button>
            </td>
          </tr>
        `;
      }).join('');

      // Click event to jump to Status SPZ (UC-05)
      el.homeRecentSpzTbody.querySelectorAll('[data-view-spz]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-view-spz');
          state.selectedStatusSpzId = id;
          navigateToPage('status-spz');
        });
      });
    }

    // Quick Rooms Available Today
    if (el.homeQuickRoomsList) {
      const quickRooms = state.rooms.filter(r => r.status === 'Tersedia').slice(0, 4);
      el.homeQuickRoomsList.innerHTML = quickRooms.map(r => `
        <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between hover:border-cyan-300 transition-colors">
          <div>
            <div class="flex items-center gap-1.5">
              <span class="px-1.5 py-0.2 rounded text-[10px] font-mono font-bold bg-navy-100 text-navy-900">${r.code}</span>
              <strong class="text-xs text-navy-900">${r.shortName || r.name}</strong>
            </div>
            <span class="text-[11px] text-slate-500">${r.building} &bull; Kapasitas ${r.capacity} org</span>
          </div>
          <button type="button" data-quick-book="${r.code}" class="px-2.5 py-1 rounded-xl bg-cyan hover:bg-cyan-hover text-white text-[11px] font-bold shadow-xs transition-colors">
            Pesan
          </button>
        </div>
      `).join('');

      el.homeQuickRoomsList.querySelectorAll('[data-quick-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const roomCode = btn.getAttribute('data-quick-book');
          openFormOrderWithRoom(roomCode);
        });
      });
    }
  }

  // ================= PAGE 3: UC-02 KETERSEDIAAN RUANGAN & TIMELINE (08:00 - 17:00) =================
  function renderKetersediaan() {
    const targetDate = el.scheduleDatePicker ? el.scheduleDatePicker.value : state.scheduleFilters.date;
    const cat = el.scheduleCategoryFilter ? el.scheduleCategoryFilter.value : 'all';
    const floor = el.scheduleFloorFilter ? el.scheduleFloorFilter.value : 'all';
    const cap = el.scheduleCapacityFilter ? el.scheduleCapacityFilter.value : 'all';
    const query = el.scheduleSearchInput ? el.scheduleSearchInput.value.trim().toLowerCase() : '';

    let filtered = [...state.rooms];

    // Category
    if (cat !== 'all') filtered = filtered.filter(r => r.category === cat);
    // Floor
    if (floor !== 'all') filtered = filtered.filter(r => r.floorNumber === parseInt(floor, 10));
    // Capacity
    if (cap !== 'all') filtered = filtered.filter(r => r.capacity >= parseInt(cap, 10));
    // Search
    if (query) {
      filtered = filtered.filter(r => 
        r.name.toLowerCase().includes(query) || 
        r.code.toLowerCase().includes(query) || 
        (r.displayCode && r.displayCode.toLowerCase().includes(query))
      );
    }

    if (el.scheduleResultSummary) {
      el.scheduleResultSummary.textContent = `Menampilkan ${filtered.length} dari ${state.rooms.length} Ruangan`;
    }

    if (!el.scheduleTimelineRows) return;
    el.scheduleTimelineRows.innerHTML = '';

    if (filtered.length === 0) {
      el.scheduleTimelineRows.innerHTML = `
        <div class="py-12 text-center text-slate-400 text-xs">
          Tidak ada ruangan yang cocok dengan filter. Silakan reset filter pencarian Anda.
        </div>
      `;
      return;
    }

    // 9 Hourly segments: 08:00 to 17:00
    // Hours: 8, 9, 10, 11, 12, 13, 14, 15, 16
    const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16];

    // Combine preset schedule slots + approved SPZs for this targetDate
    const activeBookings = [
      ...state.scheduleSlots.filter(s => s.date === targetDate),
      ...state.spzList.filter(spz => spz.date === targetDate && (spz.overallStatus === 'Disetujui' || spz.overallStatus === 'Diproses')).map(spz => ({
        roomCode: spz.roomCode,
        date: spz.date,
        startTime: spz.startTime,
        endTime: spz.endTime,
        title: spz.activityName,
        bookedBy: spz.applicantName,
        organization: spz.organization
      }))
    ];

    const fragment = document.createDocumentFragment();

    filtered.forEach(room => {
      const roomRow = document.createElement('div');
      roomRow.className = 'flex items-center py-2.5 px-4 hover:bg-slate-50 transition-colors text-xs';

      // Left Column: Room info
      const roomBookings = activeBookings.filter(b => b.roomCode === room.code);

      // Hourly slots breakdown for right column
      const hourlyColsHtml = hours.map(h => {
        const hourStr = String(h).padStart(2, '0');
        const nextHourStr = String(h + 1).padStart(2, '0');

        // Check if any booking overlaps with this hour [h:00, (h+1):00]
        const clashingBooking = roomBookings.find(b => {
          const bStart = parseInt(b.startTime.split(':')[0], 10);
          const bEnd = parseInt(b.endTime.split(':')[0], 10) + (parseInt(b.endTime.split(':')[1], 10) > 0 ? 1 : 0);
          return h >= bStart && h < bEnd;
        });

        if (clashingBooking) {
          return `
            <div class="p-1 border-r border-slate-100 flex items-center justify-center">
              <span class="w-full py-1.5 px-1 rounded-md bg-amber-400 text-navy-950 font-bold text-[10px] text-center truncate shadow-xs cursor-not-allowed" title="${clashingBooking.title} (${clashingBooking.startTime}-${clashingBooking.endTime})">
                ${clashingBooking.title}
              </span>
            </div>
          `;
        } else {
          return `
            <div class="p-1 border-r border-slate-100 flex items-center justify-center">
              <button 
                type="button" 
                data-book-slot="${room.code}" 
                data-slot-date="${targetDate}" 
                data-start-time="${hourStr}:00" 
                data-end-time="${nextHourStr}:00" 
                class="timeline-slot-badge w-full py-1.5 rounded-md bg-emerald-50 hover:bg-emerald-500 hover:text-white text-emerald-700 font-semibold text-[10px] text-center border border-emerald-200 transition-all cursor-pointer"
                title="Tersedia jam ${hourStr}:00 - ${nextHourStr}:00. Klik untuk langsung isi form pengajuan.">
                Kosong
              </button>
            </div>
          `;
        }
      }).join('');

      roomRow.innerHTML = `
        <div class="w-64 flex-shrink-0 pr-4">
          <div class="flex items-center gap-1.5">
            <span class="px-1.5 py-0.2 rounded font-mono font-bold text-[10px] ${room.isMajor ? 'bg-amber-100 text-amber-900' : 'bg-navy-100 text-navy-900'}">${room.code}</span>
            <strong class="text-navy-900 text-xs truncate max-w-[170px]" title="${room.name}">${room.shortName || room.name}</strong>
          </div>
          <span class="text-[11px] text-slate-500 block mt-0.5">
            ${room.isMajor ? room.building : `Lantai ${room.floorNumber}`} &bull; Kapasitas ${room.capacity} org
          </span>
        </div>
        <div class="flex-grow grid grid-cols-9 items-center">
          ${hourlyColsHtml}
        </div>
      `;

      fragment.appendChild(roomRow);
    });

    el.scheduleTimelineRows.appendChild(fragment);

    // Attach click events on available slot buttons (UC-02 -> UC-03 transition)
    el.scheduleTimelineRows.querySelectorAll('[data-book-slot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const roomCode = btn.getAttribute('data-book-slot');
        const dateVal = btn.getAttribute('data-slot-date');
        const startVal = btn.getAttribute('data-start-time');
        const endVal = btn.getAttribute('data-end-time');

        openFormOrderWithSlot(roomCode, dateVal, startVal, endVal);
      });
    });
  }

  function openFormOrderWithRoom(roomCode) {
    state.editingSpzId = null;
    navigateToPage('form-spz');
    if (el.orderRoomSelect) el.orderRoomSelect.value = roomCode;
    checkScheduleConflict();
  }

  function openFormOrderWithSlot(roomCode, dateVal, startVal, endVal) {
    state.editingSpzId = null;
    navigateToPage('form-spz');
    if (el.orderRoomSelect) el.orderRoomSelect.value = roomCode;
    if (el.orderDate) el.orderDate.value = dateVal;
    if (el.orderStartTime) el.orderStartTime.value = startVal;
    if (el.orderEndTime) el.orderEndTime.value = endVal;
    checkScheduleConflict();
  }

  // ================= PAGE 4: UC-03 & UC-04 FORM ORDER & CONFLICT DETECTION =================
  function renderFormOrder() {
    clearPendingAttachment();
    // Fill student prefilled fields if logged in as student
    if (state.currentUser && state.currentUser.role === 'mahasiswa') {
      if (el.orderApplicantName) el.orderApplicantName.value = state.currentUser.name;
      if (el.orderApplicantNim) el.orderApplicantNim.value = `${state.currentUser.nim} • ${state.currentUser.prodi}`;
      if (el.orderOrg && !el.orderOrg.value) el.orderOrg.value = state.currentUser.organization || 'HIMA Teknologi Rekayasa Multimedia';
      if (el.orderContact && !el.orderContact.value) el.orderContact.value = state.currentUser.contact || '081234567890';
    }

    if (state.editingSpzId) {
      // UC-06 Mode Revisi
      const targetSpz = state.spzList.find(s => s.id === state.editingSpzId);
      if (targetSpz) {
        if (el.formSpzBadgeMode) el.formSpzBadgeMode.textContent = `UC-06 • Mode Revisi Pengajuan ${targetSpz.id}`;
        if (el.formSpzTitle) el.formSpzTitle.textContent = `Revisi Formulir SPZ: ${targetSpz.id}`;
        if (el.formRevisiNotice) {
          el.formRevisiNotice.classList.remove('hidden');
          el.revisiTargetSpzId.textContent = targetSpz.id;
          el.revisiTargetReason.textContent = targetSpz.rejectionReason || 'Silakan sesuaikan jadwal atau ruangan.';
        }
        if (el.btnSubmitSpzText) el.btnSubmitSpzText.textContent = 'Kirim Ulang Revisi SPZ';

        // Pre-fill fields
        el.spzEditingId.value = targetSpz.id;
        el.orderRoomSelect.value = targetSpz.roomCode;
        el.orderDate.value = targetSpz.date;
        el.orderStartTime.value = targetSpz.startTime;
        el.orderEndTime.value = targetSpz.endTime;
        el.orderActivity.value = targetSpz.activityName;
        el.orderOrg.value = targetSpz.organization;
        el.orderAttendees.value = targetSpz.estimatedAttendees || 35;
      }
    } else {
      // Normal Mode
      if (el.formSpzBadgeMode) el.formSpzBadgeMode.textContent = 'UC-03 • Formulir Pengajuan SPZ Baru';
      if (el.formSpzTitle) el.formSpzTitle.textContent = 'Ajukan Surat Persetujuan Izin (SPZ)';
      if (el.formRevisiNotice) el.formRevisiNotice.classList.add('hidden');
      if (el.btnSubmitSpzText) el.btnSubmitSpzText.textContent = 'Kirim Pengajuan SPZ';
      if (el.spzEditingId) el.spzEditingId.value = '';
    }

    // Run conflict check
    checkScheduleConflict();
  }

  // UC-04: Conflict Detection Logic & Alternative Recommendation Engine
  function checkScheduleConflict() {
    if (!el.orderRoomSelect || !el.orderDate || !el.orderStartTime || !el.orderEndTime) return;

    const chosenRoomCode = el.orderRoomSelect.value;
    const chosenDate = el.orderDate.value;
    const chosenStart = el.orderStartTime.value;
    const chosenEnd = el.orderEndTime.value;

    if (!chosenRoomCode || !chosenDate || !chosenStart || !chosenEnd) {
      if (el.conflictDetectionCard) el.conflictDetectionCard.classList.add('hidden');
      return;
    }

    const startHour = parseInt(chosenStart.split(':')[0], 10);
    const endHour = parseInt(chosenEnd.split(':')[0], 10);

    // Find conflict in preset schedule slots + other approved/in-progress SPZs (except currently edited one)
    const allBookings = [
      ...state.scheduleSlots.filter(s => s.date === chosenDate && s.roomCode === chosenRoomCode),
      ...state.spzList.filter(s => s.id !== state.editingSpzId && s.date === chosenDate && s.roomCode === chosenRoomCode && (s.overallStatus === 'Disetujui' || s.overallStatus === 'Diproses')).map(s => ({
        roomCode: s.roomCode,
        date: s.date,
        startTime: s.startTime,
        endTime: s.endTime,
        title: s.activityName,
        bookedBy: s.applicantName,
        organization: s.organization
      }))
    ];

    const clashing = allBookings.find(b => {
      const bStart = parseInt(b.startTime.split(':')[0], 10);
      const bEnd = parseInt(b.endTime.split(':')[0], 10);
      // Overlap condition
      return (startHour < bEnd && endHour > bStart);
    });

    if (clashing) {
      // CONFLICT FOUND! Display UC-04 Alert
      el.conflictDetectionCard.classList.remove('hidden');
      el.conflictRoomTitle.textContent = `Ruangan ${chosenRoomCode} Sedang Terpakai!`;
      el.conflictReasonText.textContent = `Pada tanggal ${formatIndonesianDate(chosenDate)} jam ${chosenStart} – ${chosenEnd}, ruangan ini telah terisi agenda: "${clashing.title}" (${clashing.organization || clashing.bookedBy}).`;

      // Find alternative room on same or nearby floor
      const currentRoom = state.rooms.find(r => r.code === chosenRoomCode);
      const floorTarget = currentRoom?.floorNumber || 3;
      
      // Look for a room on same floor or next floor that has no clash at this time
      const altRoom = state.rooms.find(r => {
        if (r.code === chosenRoomCode) return false;
        if (currentRoom?.isMajor) return r.isMajor && r.code !== chosenRoomCode;
        // Same floor first, or nearby
        return r.floorNumber === floorTarget;
      }) || state.rooms.find(r => r.code !== chosenRoomCode && r.capacity >= (currentRoom?.capacity || 30));

      if (altRoom) {
        el.recRoomName.textContent = altRoom.name;
        el.recRoomDesc.textContent = `${altRoom.building} • Kapasitas ${altRoom.capacity} Orang (Tersedia)`;
        el.btnApplyRecRoom.onclick = () => {
          el.orderRoomSelect.value = altRoom.code;
          checkScheduleConflict();
          showToast(`Ruangan dialihkan ke ${altRoom.name}. Bentrok berhasil dihindari!`, 'success');
        };
      }

      // Recommend alternative time slot for the same room (e.g. 13:00 - 16:00)
      let altStart = '13:00';
      let altEnd = '16:00';
      if (startHour >= 12) {
        altStart = '08:00';
        altEnd = '11:00';
      }

      el.recTimeSlot.textContent = `${altStart} – ${altEnd} WIB`;
      el.btnApplyRecTime.onclick = () => {
        el.orderStartTime.value = altStart;
        el.orderEndTime.value = altEnd;
        checkScheduleConflict();
        showToast(`Waktu dialihkan ke ${altStart} – ${altEnd}. Bentrok teratasi!`, 'success');
      };

    } else {
      // NO CONFLICT
      el.conflictDetectionCard.classList.add('hidden');
    }
  }

  // Handle Form Order Submission (UC-03 & UC-06 Resubmission)
  function handleFormSpzSubmit(e) {
    e.preventDefault();

    const roomCode = el.orderRoomSelect.value;
    const room = state.rooms.find(r => r.code === roomCode);
    const dateVal = el.orderDate.value;
    const startTimeVal = el.orderStartTime.value;
    const endTimeVal = el.orderEndTime.value;

    if (startTimeVal >= endTimeVal) {
      showToast('Jam selesai harus lebih lambat dari jam mulai!', 'error');
      el.orderEndTime.focus();
      return;
    }

    const activityName = el.orderActivity.value.trim();
    const organization = el.orderOrg.value.trim();
    const attendees = parseInt(el.orderAttendees.value, 10) || 35;
    const applicantName = state.currentUser ? state.currentUser.name : 'Nadjma Khayla Achmad';
    const applicantNim = state.currentUser ? state.currentUser.nim : '2590343108';
    const applicantProdi = state.currentUser ? state.currentUser.prodi : 'Teknologi Rekayasa Multimedia (D4)';
    const contact = el.orderContact.value.trim();
    const pendingFile = pdfState.pending;
    const editingExisting = state.editingSpzId ? state.spzList.find(s => s.id === state.editingSpzId) : null;
    if (!pendingFile && !(editingExisting && editingExisting.attachmentName)) {
      showToast('Unggah surat pengantar / proposal (PDF) terlebih dahulu.', 'error');
      return;
    }
    const attachment = pendingFile ? pendingFile.name : (editingExisting ? editingExisting.attachmentName : 'Proposal_Kegiatan_Pengajuan.pdf');

    const now = new Date();
    const timestampStr = `${now.toISOString().split('T')[0]} ${now.toTimeString().split(' ')[0]}`;

    if (state.editingSpzId) {
      // RESUBMITTING REVISED SPZ (UC-06)
      const existing = state.spzList.find(s => s.id === state.editingSpzId);
      if (existing) {
        existing.roomCode = roomCode;
        existing.roomName = room?.name || `Ruangan ${roomCode}`;
        existing.date = dateVal;
        existing.startTime = startTimeVal;
        existing.endTime = endTimeVal;
        existing.activityName = activityName;
        existing.organization = organization;
        existing.estimatedAttendees = attendees;
        existing.contact = contact;
        existing.applicantContact = contact;
        existing.attachmentName = attachment;
        if (pendingFile) FileStore.put(existing.id, pendingFile);
        existing.overallStatus = 'Diproses';
        existing.currentStageIndex = 0; // Reset back to Stage 1 (MPM) for re-verification
        existing.rejectionReason = null;
        existing.rejectedByStage = null;

        // Reset stages
        existing.stages = [
          { key: 'mpm', name: 'MPM Polimedia', status: 'pending', note: 'Pengajuan revisi diterima, menunggu verifikasi ulang MPM.', reviewer: 'Sheyla Aulya (Ketua MPM)', updatedAt: null },
          { key: 'kaprodi', name: 'Kaprodi', status: 'waiting', note: '', reviewer: 'Deni Kuswoyo, S.Kom., M.Kom.', updatedAt: null },
          { key: 'jurusan', name: 'Ketua Jurusan', status: 'waiting', note: '', reviewer: 'Yusuf Nurrachman, S.T., M.M.S.I.', updatedAt: null },
          { key: 'wadir3', name: 'Wadir 3', status: 'waiting', note: '', reviewer: 'Suratni, S.S., M.Hum.', updatedAt: null },
          { key: 'subtim', name: 'Subtim Sarpras', status: 'waiting', note: '', reviewer: 'Munawir, S.Pd', updatedAt: null }
        ];

        saveSpzList();
        addNotification(`Revisi ${existing.id} Terkirim`, `Revisi untuk ${existing.activityName} telah diajukan ulang ke MPM.`, 'info', existing.id);
        showToast(`Revisi ${existing.id} berhasil diajukan ulang ke Tahap 1 (MPM).`, 'success');
        
        state.editingSpzId = null;
        state.selectedStatusSpzId = existing.id;
        navigateToPage('status-spz');
        return;
      }
    }

    // CREATING NEW SPZ (UC-03)
    const randomSuffix = Math.floor(200 + Math.random() * 800);
    const newSpzId = `SPZ-0${randomSuffix}`;

    const newSpz = {
      id: newSpzId,
      roomCode: roomCode,
      roomName: room?.name || `Ruangan ${roomCode}`,
      date: dateVal,
      startTime: startTimeVal,
      endTime: endTimeVal,
      activityName: activityName,
      organization: organization,
      applicantName: applicantName,
      applicantNim: applicantNim,
      applicantProdi: applicantProdi,
      applicantFaculty: 'Teknik Grafika dan Penerbitan',
      applicantContact: contact,
      estimatedAttendees: attendees,
      attachmentName: attachment,
      submittedAt: timestampStr,
      overallStatus: 'Diproses',
      currentStageIndex: 0, // Starts at Stage 1: MPM
      rejectionReason: null,
      rejectedByStage: null,
      stages: [
        { key: 'mpm', name: 'MPM Polimedia', status: 'pending', note: '', reviewer: 'Sheyla Aulya (Ketua MPM)', updatedAt: null },
        { key: 'kaprodi', name: 'Kaprodi', status: 'waiting', note: '', reviewer: 'Deni Kuswoyo, S.Kom., M.Kom.', updatedAt: null },
        { key: 'jurusan', name: 'Ketua Jurusan', status: 'waiting', note: '', reviewer: 'Yusuf Nurrachman, S.T., M.M.S.I.', updatedAt: null },
        { key: 'wadir3', name: 'Wadir 3', status: 'waiting', note: '', reviewer: 'Suratni, S.S., M.Hum.', updatedAt: null },
        { key: 'subtim', name: 'Subtim Sarpras', status: 'waiting', note: '', reviewer: 'Munawir, S.Pd', updatedAt: null }
      ]
    };

    if (pendingFile) FileStore.put(newSpzId, pendingFile);
    state.spzList.unshift(newSpz);
    saveSpzList();

    addNotification(`SPZ Baru Terdaftar (${newSpzId})`, `Pengajuan "${activityName}" di ${room?.name} berhasil dibuat dan masuk antrean MPM.`, 'info', newSpzId);
    showToast(`Pengajuan ${newSpzId} berhasil dibuat! Berkas diteruskan ke Tahap 1 (MPM).`, 'success');

    // Reset Form
    el.formOrderSpz.reset();
    clearPendingAttachment();
    initializeDefaultDates();
    state.selectedStatusSpzId = newSpzId;
    navigateToPage('status-spz');
  }

  // ================= PAGE 5: UC-05, UC-06, UC-07 STATUS SPZ, STEPPER, REVISI & UNDUH =================
  function renderStatusSpz() {
    // Left column: list of user SPZs
    let list = [...state.spzList];

    if (state.statusFilter !== 'all') {
      list = list.filter(s => s.overallStatus === state.statusFilter);
    }

    if (!state.selectedStatusSpzId && list.length > 0) {
      state.selectedStatusSpzId = list[0].id;
    }

    if (!el.statusSpzListContainer) return;
    el.statusSpzListContainer.innerHTML = '';

    if (list.length === 0) {
      el.statusSpzListContainer.innerHTML = `
        <div class="bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-400 text-xs">
          Tidak ada pengajuan dengan filter status ini.
        </div>
      `;
      if (el.statusSpzDetailContainer) {
        el.statusSpzDetailContainer.innerHTML = `
          <div class="py-16 text-center text-slate-400 text-xs">
            Pilih atau buat pengajuan SPZ untuk melihat detail pelacakan.
          </div>
        `;
      }
      return;
    }

    list.forEach(spz => {
      const isSelected = spz.id === state.selectedStatusSpzId;
      let badgeClass = 'bg-amber-100 text-amber-800';
      if (spz.overallStatus === 'Disetujui') badgeClass = 'bg-emerald-100 text-emerald-800 font-bold';
      else if (spz.overallStatus === 'Ditolak') badgeClass = 'bg-rose-100 text-rose-800 font-bold';

      const card = document.createElement('div');
      card.className = `p-4 rounded-2xl border transition-all cursor-pointer ${
        isSelected 
          ? 'bg-cyan-50/50 border-cyan shadow-sm ring-1 ring-cyan' 
          : 'bg-white border-slate-200 hover:border-slate-300'
      }`;
      card.innerHTML = `
        <div class="flex items-center justify-between pb-2 border-b border-slate-100">
          <span class="font-mono text-xs font-bold text-navy-900">${spz.id}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${badgeClass}">
            ${spz.overallStatus}
          </span>
        </div>
        <div class="mt-2">
          <h4 class="font-bold text-navy-900 text-xs sm:text-sm line-clamp-1">${spz.activityName}</h4>
          <p class="text-[11px] text-slate-500 mt-0.5">${spz.roomName}</p>
        </div>
        <div class="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span>${formatIndonesianDate(spz.date)}</span>
          <span class="font-mono">${spz.startTime} - ${spz.endTime}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        state.selectedStatusSpzId = spz.id;
        renderStatusSpz();
      });

      el.statusSpzListContainer.appendChild(card);
    });

    // Right column: Detailed Stepper & Action Controls
    const selectedSpz = state.spzList.find(s => s.id === state.selectedStatusSpzId) || list[0];
    if (selectedSpz && el.statusSpzDetailContainer) {
      renderStatusDetailView(selectedSpz);
    }
  }

  function renderStatusDetailView(spz) {
    let topBannerHtml = '';

    if (spz.overallStatus === 'Ditolak') {
      // UC-06 Rejection Notice with "Revisi Pengajuan" CTA
      topBannerHtml = `
        <div class="bg-rose-50 border-2 border-rose-200 rounded-2xl p-5 text-rose-900 space-y-3">
          <div class="flex items-start gap-3">
            <div class="w-8 h-8 rounded-full bg-rose-200 text-rose-700 flex items-center justify-center flex-shrink-0 font-bold">
              ✕
            </div>
            <div class="flex-grow">
              <span class="text-[10px] font-bold uppercase tracking-wider text-rose-600 block">Status: Perlu Revisi</span>
              <h4 class="font-extrabold text-sm sm:text-base mt-0.5">Pengajuan Ditolak oleh ${spz.rejectedByStage || 'Pihak Penyetuju'}</h4>
              <p class="text-xs text-rose-800 mt-1.5 leading-relaxed bg-white/70 p-3 rounded-xl border border-rose-200">
                <strong>Catatan / Alasan:</strong> "${spz.rejectionReason || 'Jadwal bertabrakan atau kelengkapan administrasi belum sesuai.'}"
              </p>
            </div>
          </div>
          <div class="flex justify-end pt-2 border-t border-rose-200/60">
            <button type="button" id="btn-trigger-revisi" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-colors">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
              <span>Revisi Pengajuan Sekarang (UC-06)</span>
            </button>
          </div>
        </div>
      `;
    } else if (spz.overallStatus === 'Disetujui') {
      // UC-07 Fully Approved with "Unduh SPZ" CTA
      topBannerHtml = `
        <div class="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-5 text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-bold flex-shrink-0 shadow-sm">
              ✓
            </div>
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">Surat Izin Resmi Terbit</span>
              <h4 class="font-extrabold text-sm sm:text-base">SPZ Telah Disetujui Penuh 5 Tahapan!</h4>
              <p class="text-xs text-emerald-800">Ruangan ${spz.roomName} telah resmi dijadwalkan.</p>
            </div>
          </div>
          <button type="button" id="btn-trigger-download-spz" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center gap-2 transition-colors flex-shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
            </svg>
            <span>Unduh & Cetak SPZ Digital (UC-07)</span>
          </button>
        </div>
      `;
    } else {
      const currentStage = APPROVAL_STAGES[spz.currentStageIndex];
      topBannerHtml = `
        <div class="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-900 flex items-center gap-3">
          <div class="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold flex-shrink-0">
            ⏳
          </div>
          <div>
            <strong class="text-xs font-bold block">Sedang Menunggu Verifikasi: Tahap ${spz.currentStageIndex + 1} (${currentStage?.name})</strong>
            <p class="text-[11px] text-amber-800 mt-0.5">Petugas pemeriksa: ${currentStage?.officer} &bull; ${currentStage?.description}</p>
          </div>
        </div>
      `;
    }

    // 5-Stage Stepper Items
    const stepperItemsHtml = spz.stages.map((st, idx) => {
      const stageDef = APPROVAL_STAGES[idx];
      let circleClass = 'stepper-waiting';
      let icon = `${idx + 1}`;
      let statusText = 'Menunggu Giliran';

      if (st.status === 'approved') {
        circleClass = 'stepper-approved';
        icon = '✓';
        statusText = 'Disetujui';
      } else if (st.status === 'pending') {
        circleClass = 'stepper-pending';
        icon = '⏳';
        statusText = 'Sedang Ditinjau';
      } else if (st.status === 'rejected') {
        circleClass = 'stepper-rejected';
        icon = '✕';
        statusText = 'Ditolak';
      }

      return `
        <div class="stepper-item flex items-start gap-4 pb-6 last:pb-0">
          <div class="stepper-circle ${circleClass} flex-shrink-0">
            ${icon}
          </div>
          <div class="flex-grow pt-0.5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div>
                <strong class="text-xs sm:text-sm text-navy-900 block font-bold">${idx + 1}. ${stageDef.name} (${stageDef.title})</strong>
                <span class="text-[11px] text-slate-500">${stageDef.officer}</span>
              </div>
              <div class="text-left sm:text-right">
                <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  st.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                  st.status === 'pending' ? 'bg-amber-100 text-amber-900' :
                  st.status === 'rejected' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-500'
                }">${statusText}</span>
                ${st.updatedAt ? `<span class="block text-[10px] text-slate-400 mt-0.5">${st.updatedAt} WIB</span>` : ''}
              </div>
            </div>

            ${st.note ? `
              <div class="mt-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <strong class="text-[10px] uppercase text-slate-400 block font-mono">Catatan Reviewer:</strong>
                <p class="mt-0.5 leading-relaxed italic">"${st.note}"</p>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    el.statusSpzDetailContainer.innerHTML = `
      <!-- Header Info -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <span class="text-xs font-mono font-bold text-cyan">${spz.id}</span>
          <h3 class="text-lg sm:text-xl font-black text-navy-900 mt-0.5">${spz.activityName}</h3>
          <p class="text-xs text-slate-500">${spz.organization} &bull; Pemohon: ${spz.applicantName} (${spz.applicantNim})</p>
        </div>
        <div class="text-right">
          <span class="text-xs font-bold text-navy-900 block">${spz.roomName}</span>
          <span class="text-xs text-slate-500 block font-mono">${formatIndonesianDate(spz.date)} &bull; ${spz.startTime} - ${spz.endTime}</span>
        </div>
      </div>

      <!-- Top Status Banner -->
      ${topBannerHtml}

      <!-- Lampiran -->
      <div class="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-[10px] flex-shrink-0">PDF</div>
          <div class="min-w-0">
            <strong class="text-navy-900 block truncate">${spz.attachmentName || 'Proposal_Kegiatan.pdf'}</strong>
            <span class="text-[11px] text-slate-400">Surat pengantar / proposal yang Anda unggah</span>
          </div>
        </div>
        <button type="button" data-view-file="${spz.id}" class="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap">Lihat Berkas</button>
      </div>

      <!-- 5-Stage Stepper Container -->
      <div class="pt-2">
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
          Tahapan Persetujuan Berjenjang:
        </h4>
        <div class="relative pl-2">
          ${stepperItemsHtml}
        </div>
      </div>
    `;

    // Attach Action Listeners
    const btnRevisi = document.getElementById('btn-trigger-revisi');
    if (btnRevisi) {
      btnRevisi.addEventListener('click', () => {
        state.editingSpzId = spz.id;
        navigateToPage('form-spz');
      });
    }

    const btnUnduh = document.getElementById('btn-trigger-download-spz');
    if (btnUnduh) {
      btnUnduh.addEventListener('click', () => {
        openSpzDocumentModal(spz);
      });
    }
  }

  // ================= PAGE 6: UC-08, UC-09, UC-10 VERIFIKASI PENGAJUAN (PIHAK PENYETUJU) =================
  function renderVerifikasi() {
    const currentStageDef = APPROVAL_STAGES.find(s => s.key === state.activeApproverStage) || APPROVAL_STAGES[0];
    const currentStageIdx = currentStageDef.order - 1;

    if (el.approverBadgeStageLabel) el.approverBadgeStageLabel.textContent = `Tahap ${currentStageDef.order}: ${currentStageDef.name}`;
    if (el.approverBadgeName) el.approverBadgeName.textContent = currentStageDef.officer;

    // Render Stage Tabs in Approver Header
    if (el.approverViewStageTabs) {
      el.approverViewStageTabs.innerHTML = '<div class="stage-tabs-grid">' + APPROVAL_STAGES.map(stage => {
        const isSelected = stage.key === state.activeApproverStage;
        const count = state.spzList.filter(s => s.overallStatus === 'Diproses' && s.stages[stage.order - 1]?.status === 'pending').length;
        return `
          <button 
            type="button" 
            data-stage-tab="${stage.key}" 
            class="stage-tab ${isSelected ? 'is-active' : ''}">
            <span>${stage.order}. ${stage.name}</span>
            <span class="count">${count}</span>
          </button>
        `;
      }).join('') + '</div>';

      el.approverViewStageTabs.querySelectorAll('[data-stage-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeApproverStage = btn.getAttribute('data-stage-tab');
          renderVerifikasi();
          renderApproverStageStripPills();
          updateHeaderRoleUI();
        });
      });
    }

    // Queue of SPZ items waiting at this stage
    const queue = state.spzList.filter(s => s.overallStatus === 'Diproses' && s.stages[currentStageIdx]?.status === 'pending');

    if (!state.selectedApproverSpzId && queue.length > 0) {
      state.selectedApproverSpzId = queue[0].id;
    }

    if (!el.approverQueueListContainer) return;
    el.approverQueueListContainer.innerHTML = '';

    if (queue.length === 0) {
      el.approverQueueListContainer.innerHTML = `
        <div class="bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-400 text-xs">
          <svg class="w-8 h-8 text-slate-300 mx-auto mb-2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <p class="font-bold text-navy-900">Tidak Ada Antrean Menunggu</p>
          <p class="mt-1 text-[11px]">Semua permohonan pada tahap ${currentStageDef.name} telah diverifikasi.</p>
        </div>
      `;
      if (el.approverDetailContainer) {
        el.approverDetailContainer.innerHTML = `
          <div class="py-16 text-center text-slate-400 text-xs">
            Pilih berkas dari antrean untuk memeriksa rincian peminjaman dan memberikan persetujuan.
          </div>
        `;
      }
      return;
    }

    queue.forEach(spz => {
      const isSelected = spz.id === state.selectedApproverSpzId;
      const card = document.createElement('div');
      card.className = `p-4 rounded-2xl border transition-all cursor-pointer ${
        isSelected 
          ? 'bg-cyan-50/50 border-cyan shadow-sm ring-1 ring-cyan' 
          : 'bg-white border-slate-200 hover:border-slate-300'
      }`;
      card.innerHTML = `
        <div class="flex items-center justify-between pb-2 border-b border-slate-100">
          <span class="font-mono text-xs font-bold text-navy-900">${spz.id}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 font-mono">
            Antrean ${currentStageDef.name}
          </span>
        </div>
        <div class="mt-2">
          <h4 class="font-bold text-navy-900 text-xs sm:text-sm line-clamp-1">${spz.activityName}</h4>
          <p class="text-[11px] text-slate-500 mt-0.5">${spz.roomName}</p>
        </div>
        <div class="mt-2 text-xs text-slate-600 bg-slate-50 p-2 rounded-xl">
          <strong>Pemohon:</strong> ${spz.applicantName} (${spz.applicantNim}) &bull; ${spz.organization}
        </div>
        <div class="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span>${formatIndonesianDate(spz.date)}</span>
          <span class="font-mono">${spz.startTime} - ${spz.endTime}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        state.selectedApproverSpzId = spz.id;
        renderVerifikasi();
      });

      el.approverQueueListContainer.appendChild(card);
    });

    // Detail & Inspection Actions in Right Panel
    const targetSpz = queue.find(s => s.id === state.selectedApproverSpzId) || queue[0];
    if (targetSpz && el.approverDetailContainer) {
      renderApproverInspectionPanel(targetSpz, currentStageDef, currentStageIdx);
    }
  }

  function renderApproverInspectionPanel(spz, currentStageDef, currentStageIdx) {
    // Collect notes from previous approved stages
    const previousStages = spz.stages.slice(0, currentStageIdx);
    const prevHistoryHtml = previousStages.length > 0 ? previousStages.map((ps, idx) => `
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
        <div class="flex items-center justify-between">
          <strong class="text-navy-900 font-bold">${idx + 1}. ${ps.name}</strong>
          <span class="px-2 py-0.2 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">Disetujui</span>
        </div>
        <p class="text-slate-500 text-[11px]">${ps.reviewer} &bull; ${ps.updatedAt || 'Telah disetujui'}</p>
        ${ps.note ? `<p class="italic text-slate-700 bg-white p-2 rounded border border-slate-100">"${ps.note}"</p>` : ''}
      </div>
    `).join('') : '<p class="text-xs text-slate-400 italic">Ini adalah tahap pertama (MPM), belum ada riwayat persetujuan sebelumnya.</p>';

    el.approverDetailContainer.innerHTML = `
      <!-- Header Info -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <span class="text-xs font-mono font-bold text-cyan">${spz.id}</span>
          <h3 class="text-lg sm:text-xl font-black text-navy-900 mt-0.5">${spz.activityName}</h3>
          <p class="text-xs text-slate-500">${spz.organization}</p>
        </div>
        <div class="text-left sm:text-right">
          <span class="inline-block whitespace-nowrap px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 font-mono">
            Tahap ${currentStageDef.order}: ${currentStageDef.name}
          </span>
        </div>
      </div>

      <!-- Detail Metadata Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
        <div>
          <span class="text-[10px] font-bold text-slate-400 uppercase block">Ruangan</span>
          <strong class="text-navy-900 block mt-0.5">${spz.roomName}</strong>
          <span class="text-slate-400 font-mono">${spz.roomCode}</span>
        </div>
        <div>
          <span class="text-[10px] font-bold text-slate-400 uppercase block">Jadwal Acara</span>
          <strong class="text-navy-900 block mt-0.5">${formatIndonesianDate(spz.date)}</strong>
          <span class="text-slate-500 font-mono">${spz.startTime} – ${spz.endTime} WIB</span>
        </div>
        <div>
          <span class="text-[10px] font-bold text-slate-400 uppercase block">Estimasi Peserta</span>
          <strong class="text-navy-900 block mt-0.5">${spz.estimatedAttendees || 35} Orang</strong>
        </div>
        <div>
          <span class="text-[10px] font-bold text-slate-400 uppercase block">Penanggung Jawab</span>
          <strong class="text-navy-900 block mt-0.5">${spz.applicantName}</strong>
          <span class="text-slate-500 font-mono">NIM: ${spz.applicantNim}</span>
        </div>
        <div>
          <span class="text-[10px] font-bold text-slate-400 uppercase block">Program Studi</span>
          <strong class="text-navy-900 block mt-0.5">${spz.applicantProdi}</strong>
        </div>
        <div>
          <span class="text-[10px] font-bold text-slate-400 uppercase block">Kontak WhatsApp</span>
          <strong class="text-cyan-700 block mt-0.5 font-mono">${spz.applicantContact}</strong>
        </div>
      </div>

      <!-- Attachment File Mock Link -->
      <div class="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
            PDF
          </div>
          <div>
            <strong class="text-navy-900 block break-all">${spz.attachmentName || 'Proposal_Kegiatan_Resmi.pdf'}</strong>
            <span class="text-[11px] text-slate-400">Dokumen Proposal Izin Kemahasiswaan</span>
          </div>
        </div>
        <button type="button" data-view-file="${spz.id}" class="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap">
          Lihat Berkas
        </button>
      </div>

      <!-- Riwayat Persetujuan Tahap Sebelumnya -->
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          Riwayat Verifikasi Tahap Sebelumnya:
        </h4>
        <div class="space-y-2">
          ${prevHistoryHtml}
        </div>
      </div>

      <!-- Input Catatan Persetujuan -->
      <div class="space-y-2 pt-2 border-t border-slate-100">
        <label for="approver-note-input" class="block text-xs font-bold text-slate-700 uppercase">
          Catatan Verifikator (Opsional untuk Persetujuan):
        </label>
        <textarea 
          id="approver-note-input" 
          rows="2" 
          placeholder="Berikan catatan bila ada (misal: 'Disetujui untuk kegiatan akademik ormawa, harap koordinasi kebersihan ruang')..." 
          class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-cyan-500"
        ></textarea>
      </div>

      <!-- Action Buttons: Setujui (UC-09) & Tolak (UC-10) -->
      <div class="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
        <button type="button" id="btn-approver-reject" class="px-5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-700 font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
          <span>Tolak SPZ & Minta Revisi (UC-10)</span>
        </button>

        <button type="button" id="btn-approver-approve" class="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span>Setujui SPZ (${currentStageDef.name}) &bull; UC-09</span>
        </button>
      </div>
    `;

    // UC-09: Approve Action
    const btnApprove = document.getElementById('btn-approver-approve');
    if (btnApprove) {
      btnApprove.addEventListener('click', () => {
        const noteInput = document.getElementById('approver-note-input');
        const noteVal = noteInput ? noteInput.value.trim() : '';
        handleApproveSpz(spz, currentStageIdx, currentStageDef, noteVal);
      });
    }

    // UC-10: Reject Action Trigger
    const btnReject = document.getElementById('btn-approver-reject');
    if (btnReject) {
      btnReject.addEventListener('click', () => {
        openRejectModal(spz);
      });
    }
  }

  // UC-09 Approval Logic
  function handleApproveSpz(spz, stageIdx, stageDef, note) {
    const now = new Date();
    const timestampStr = `${now.toISOString().split('T')[0]} ${now.toTimeString().split(' ')[0].substring(0, 5)}`;

    spz.stages[stageIdx].status = 'approved';
    spz.stages[stageIdx].note = note || 'Disetujui untuk kegiatan kemahasiswaan resmi.';
    spz.stages[stageIdx].reviewer = stageDef.officer;
    spz.stages[stageIdx].updatedAt = timestampStr;

    // Check if there is next stage
    if (stageIdx < 4) {
      // Advance to next stage
      spz.currentStageIndex = stageIdx + 1;
      spz.stages[stageIdx + 1].status = 'pending';
      const nextStage = APPROVAL_STAGES[stageIdx + 1];

      addNotification(
        `SPZ ${spz.id} Disetujui ${stageDef.name} ✅`,
        `Pengajuan "${spz.activityName}" telah disetujui oleh ${stageDef.name} dan diteruskan ke ${nextStage.name}.`,
        'info',
        spz.id
      );

      showToast(`Persetujuan tahap ${stageDef.name} berhasil disimpan! Diteruskan ke ${nextStage.name}.`, 'success');
    } else {
      // Final stage (Subtim Sarpras) approved!
      spz.currentStageIndex = 5;
      spz.overallStatus = 'Disetujui';

      // Update room availability
      const room = state.rooms.find(r => r.code === spz.roomCode);
      if (room) room.status = 'Terpakai';

      addNotification(
        `SPZ ${spz.id} Disetujui Penuh! 🎉`,
        `Pengajuan "${spz.activityName}" di ${spz.roomName} telah disetujui penuh oleh Subtim Sarpras. Surat SPZ resmi siap diunduh!`,
        'success',
        spz.id
      );

      showToast(`SPZ ${spz.id} disetujui penuh! Surat Izin Resmi (SPZ Digital) kini dapat diunduh mahasiswa.`, 'success');
    }

    saveSpzList();
    renderVerifikasi();
    renderApproverStageStripPills();
    updateHeaderRoleUI();
  }

  // UC-10 Rejection Modal & Action Logic
  function openRejectModal(spz) {
    state.spzIdToReject = spz.id;
    if (el.rejectModalSpzId) el.rejectModalSpzId.textContent = spz.id;
    if (el.rejectMandatoryReason) el.rejectMandatoryReason.value = '';
    openModal(el.modalRejectSpz);
  }

  function handleConfirmRejectSpz() {
    const reason = el.rejectMandatoryReason.value.trim();
    if (!reason) {
      showToast('Alasan penolakan / catatan revisi wajib diisi!', 'error');
      el.rejectMandatoryReason.focus();
      return;
    }

    const spz = state.spzList.find(s => s.id === state.spzIdToReject);
    if (!spz) return;

    const currentStageDef = APPROVAL_STAGES.find(s => s.key === state.activeApproverStage) || APPROVAL_STAGES[0];
    const currentStageIdx = currentStageDef.order - 1;
    const now = new Date();
    const timestampStr = `${now.toISOString().split('T')[0]} ${now.toTimeString().split(' ')[0].substring(0, 5)}`;

    spz.overallStatus = 'Ditolak';
    spz.rejectionReason = reason;
    spz.rejectedByStage = currentStageDef.name;
    spz.stages[currentStageIdx].status = 'rejected';
    spz.stages[currentStageIdx].note = reason;
    spz.stages[currentStageIdx].reviewer = currentStageDef.officer;
    spz.stages[currentStageIdx].updatedAt = timestampStr;

    saveSpzList();

    addNotification(
      `SPZ ${spz.id} Perlu Revisi ⚠️`,
      `Pengajuan "${spz.activityName}" ditolak oleh ${currentStageDef.name}. Alasan: "${reason}". Silakan lakukan revisi.`,
      'warning',
      spz.id
    );

    closeModal(el.modalRejectSpz);
    showToast(`SPZ ${spz.id} berhasil ditolak. Notifikasi dan catatan perbaikan dikirim ke mahasiswa.`, 'info');

    renderVerifikasi();
    renderApproverStageStripPills();
    updateHeaderRoleUI();
  }

  // ================= UC-07: SPZ DIGITAL DOCUMENT MODAL & PRINT =================
  // QR sederhana (visual) yang stabil untuk tiap nomor SPZ
  function buildQrSvg(seedText) {
    const n = 21; let h = 2166136261;
    for (const c of seedText) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    const rnd = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
    const finder = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
    let rects = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (finder(x, y)) continue;
      if (rnd() > 0.52) rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    const eye = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" xmlns="http://www.w3.org/2000/svg" fill="#03195b" shape-rendering="crispEdges">${rects}${eye(0, 0)}${eye(n - 7, 0)}${eye(0, n - 7)}</svg>`;
  }

  function openSpzDocumentModal(spz) {
    if (!el.modalSpzDocument) return;

    const dateObj = new Date(`${spz.date}T00:00:00`);
    const weekday = isNaN(dateObj) ? '' : dateObj.toLocaleDateString('id-ID', { weekday: 'long' });

    if (el.spzDocNumber) el.spzDocNumber.textContent = spz.id;
    if (el.spzDocRoom) el.spzDocRoom.textContent = `${spz.roomName} (${spz.roomCode})`;
    if (el.spzDocDate) el.spzDocDate.textContent = `${weekday ? weekday + ', ' : ''}${formatIndonesianDate(spz.date)}`;
    if (el.spzDocTime) el.spzDocTime.textContent = `${spz.startTime} – ${spz.endTime} WIB`;
    if (el.spzDocApplicant) el.spzDocApplicant.textContent = `${spz.applicantName} (NIM: ${spz.applicantNim})`;
    if (el.spzDocOrg) el.spzDocOrg.textContent = `${spz.organization} • ${spz.applicantProdi}`;
    if (el.spzDocActivity) el.spzDocActivity.textContent = spz.activityName;
    if (el.spzDocIssuedDate) el.spzDocIssuedDate.textContent = formatIndonesianDate(new Date().toISOString().split('T')[0]);
    if (el.spzDocQr) el.spzDocQr.innerHTML = buildQrSvg(spz.id + '|' + spz.date + '|' + spz.roomCode);

    // 5 tanda tangan digital: nama lengkap pejabat + jabatan + waktu pengesahan
    if (el.spzDocStampsContainer) {
      el.spzDocStampsContainer.innerHTML = APPROVAL_STAGES.map((stage, i) => {
        const st = spz.stages && spz.stages[i];
        const m = String(stage.officer).match(/^(.*?)\s*\((.*)\)\s*$/);
        const person = m ? m[1] : stage.officer;
        const role = m ? m[2] : stage.name;
        const when = st && st.updatedAt ? `${st.updatedAt} WIB` : '';
        return `
          <div class="spz-stamp">
            <span class="spz-stamp-badge">Tervalidasi</span>
            <span class="spz-stamp-stage">${stage.name}</span>
            <span class="spz-stamp-sig">Digital Signature</span>
            <span class="spz-stamp-name">${person}</span>
            <span class="spz-stamp-role">${role}</span>
            ${when ? `<span class="spz-stamp-time">${when}</span>` : ''}
          </div>
        `;
      }).join('');
    }

    openModal(el.modalSpzDocument);
  }

  // ================= NOTIFICATIONS DRAWER =================
  function renderNotificationsDrawer() {
    if (!el.drawerNotifList) return;
    el.drawerNotifList.innerHTML = '';

    if (state.notifications.length === 0) {
      el.drawerNotifList.innerHTML = `
        <div class="py-12 text-center text-slate-400 text-xs">
          Tidak ada notifikasi sistem saat ini.
        </div>
      `;
      return;
    }

    state.notifications.forEach(n => {
      let iconColor = 'bg-cyan-100 text-cyan-700';
      if (n.type === 'success') iconColor = 'bg-emerald-100 text-emerald-700';
      else if (n.type === 'warning') iconColor = 'bg-amber-100 text-amber-800';

      const item = document.createElement('div');
      item.className = `p-3.5 rounded-2xl border transition-all cursor-pointer ${
        !n.read ? 'bg-cyan-50/40 border-cyan/40 shadow-xs' : 'bg-white border-slate-200'
      }`;
      item.innerHTML = `
        <div class="flex items-start gap-2.5">
          <div class="w-7 h-7 rounded-full ${iconColor} flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
            ${n.type === 'success' ? '✓' : n.type === 'warning' ? '!' : 'ℹ'}
          </div>
          <div class="flex-grow">
            <div class="flex items-center justify-between">
              <strong class="text-xs font-bold text-navy-900">${n.title}</strong>
              <span class="text-[10px] text-slate-400 font-mono">${n.timestamp}</span>
            </div>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">${n.message}</p>
            ${n.spzId ? `
              <button type="button" class="mt-2 text-[11px] font-bold text-cyan hover:underline flex items-center gap-1">
                <span>Buka Detail ${n.spzId}</span> &rarr;
              </button>
            ` : ''}
          </div>
        </div>
      `;

      item.addEventListener('click', () => {
        n.read = true;
        saveNotifications();
        updateNotificationsBadge();
        closeModal(el.drawerNotifications);
        if (n.spzId) {
          state.selectedStatusSpzId = n.spzId;
          navigateToPage('status-spz');
        }
      });

      el.drawerNotifList.appendChild(item);
    });
  }

  function addNotification(title, message, type = 'info', spzId = null) {
    const now = new Date();
    const timestampStr = `${now.toISOString().split('T')[0]} ${now.toTimeString().split(' ')[0].substring(0, 5)}`;
    const newNotif = {
      id: `notif-${Date.now()}`,
      spzId: spzId,
      title: title,
      message: message,
      timestamp: timestampStr,
      read: false,
      type: type
    };
    state.notifications.unshift(newNotif);
    saveNotifications();
    updateNotificationsBadge();
  }

  function updateNotificationsBadge() {
    if (!el.badgeUnreadNotif) return;
    const unread = state.notifications.filter(n => !n.read).length;
    if (unread > 0) {
      el.badgeUnreadNotif.textContent = unread;
      el.badgeUnreadNotif.classList.remove('hidden');
    } else {
      el.badgeUnreadNotif.classList.add('hidden');
    }
  }

  // ================= GENERIC MODAL & TOAST HELPERS =================
  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('active');
    const activeModals = document.querySelectorAll('.modal-overlay.active, .drawer-overlay.active');
    if (activeModals.length === 0) {
      document.body.style.overflow = '';
    }
  }

  function showToast(message, type = 'info') {
    if (!el.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item p-4 rounded-2xl bg-white border border-slate-200 flex items-start gap-3 shadow-elevated text-sm';

    let borderAccent = 'border-l-4 border-l-cyan';
    let iconHtml = `
      <div class="w-7 h-7 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center flex-shrink-0">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
      </div>
    `;

    if (type === 'success') {
      borderAccent = 'border-l-4 border-l-emerald-500';
      iconHtml = `
        <div class="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
      `;
    } else if (type === 'error') {
      borderAccent = 'border-l-4 border-l-rose-500';
      iconHtml = `
        <div class="w-7 h-7 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
        </div>
      `;
    }

    toast.className += ` ${borderAccent}`;
    toast.innerHTML = `
      ${iconHtml}
      <div class="flex-grow">
        <p class="font-bold text-navy-900 text-xs uppercase tracking-wide mb-0.5">
          ${type === 'success' ? 'Sukses' : type === 'error' ? 'Peringatan' : 'Informasi'}
        </p>
        <p class="text-xs text-slate-600 leading-relaxed">${message}</p>
      </div>
      <button type="button" class="text-slate-400 hover:text-slate-600 p-1">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    `;

    toast.querySelector('button').addEventListener('click', () => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 250);
    });

    el.toastContainer.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      if (toast.parentElement) {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 250);
      }
    }, 4500);
  }

  function formatIndonesianDate(dateString) {
    if (!dateString) return '-';
    try {
      const parts = dateString.split('-');
      if (parts.length === 3) {
        const year = parts[0];
        const monthIndex = parseInt(parts[1], 10) - 1;
        const day = parseInt(parts[2], 10);
        const months = [
          'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
          'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ];
        return `${day} ${months[monthIndex]} ${year}`;
      }
      return dateString;
    } catch (e) {
      return dateString;
    }
  }

  // ================= EVENT LISTENERS REGISTRATION =================
  function setupEventListeners() {
    // Header & Brand
    if (el.btnBrandHome) {
      el.btnBrandHome.addEventListener('click', () => {
        if (!state.currentUser) navigateToPage('login');
        else if (state.currentUser.role === 'mahasiswa') navigateToPage('beranda');
        else navigateToPage('verifikasi');
      });
    }

    if (el.btnQuickSwitchRole) {
      el.btnQuickSwitchRole.addEventListener('click', handleQuickSwitchRole);
    }

    // Profile Dropdown
    if (el.btnUserProfile && el.userDropdownMenu) {
      el.btnUserProfile.addEventListener('click', (e) => {
        e.stopPropagation();
        el.userDropdownMenu.classList.toggle('hidden');
      });
      document.addEventListener('click', () => {
        el.userDropdownMenu.classList.add('hidden');
      });
    }

    if (el.ddBtnLogout) {
      el.ddBtnLogout.addEventListener('click', handleLogout);
    }

    // Notifications
    if (el.btnToggleNotifications && el.drawerNotifications) {
      el.btnToggleNotifications.addEventListener('click', () => {
        renderNotificationsDrawer();
        openModal(el.drawerNotifications);
      });
    }
    if (el.btnCloseNotifDrawer) {
      el.btnCloseNotifDrawer.addEventListener('click', () => closeModal(el.drawerNotifications));
    }
    if (el.btnMarkAllNotifRead) {
      el.btnMarkAllNotifRead.addEventListener('click', () => {
        state.notifications.forEach(n => n.read = true);
        saveNotifications();
        updateNotificationsBadge();
        renderNotificationsDrawer();
        showToast('Semua notifikasi ditandai telah dibaca.', 'info');
      });
    }

    // Login Form (UC-01)
    if (el.formLogin) el.formLogin.addEventListener('submit', handleLoginSubmit);

    if (el.loginRoleMahasiswa && el.loginRolePenyetuju) {
      el.loginRoleMahasiswa.addEventListener('click', () => {
        el.loginRoleMahasiswa.className = 'flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm bg-white text-navy-900';
        el.loginRolePenyetuju.className = 'flex-1 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all text-slate-600 hover:text-navy-900';
        el.loginEmail.value = 'nadjma@mhs.polimedia.ac.id';
      });

      el.loginRolePenyetuju.addEventListener('click', () => {
        el.loginRolePenyetuju.className = 'flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm bg-white text-navy-900';
        el.loginRoleMahasiswa.className = 'flex-1 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all text-slate-600 hover:text-navy-900';
        el.loginEmail.value = 'kaprodi.trm@polimedia.ac.id';
      });
    }

    // Demo Autofill buttons
    document.querySelectorAll('.demo-autofill-btn, .account-switch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const demoKey = btn.getAttribute('data-demo');
        handleDemoAutofill(demoKey);
      });
    });

    // Beranda quick CTAs
    if (el.btnHomeAjukanSpz) el.btnHomeAjukanSpz.addEventListener('click', () => { state.editingSpzId = null; navigateToPage('form-spz'); });
    if (el.btnHomeCekJadwal) el.btnHomeCekJadwal.addEventListener('click', () => navigateToPage('ketersediaan'));
    if (el.btnHomeAllSpz) el.btnHomeAllSpz.addEventListener('click', () => navigateToPage('status-spz'));
    if (el.btnHomeOpenCatalog) el.btnHomeOpenCatalog.addEventListener('click', () => navigateToPage('ketersediaan'));

    // Schedule Timeline Filters (UC-02)
    const triggerScheduleRender = () => renderKetersediaan();
    if (el.scheduleDatePicker) el.scheduleDatePicker.addEventListener('change', triggerScheduleRender);
    if (el.scheduleCategoryFilter) el.scheduleCategoryFilter.addEventListener('change', triggerScheduleRender);
    if (el.scheduleFloorFilter) el.scheduleFloorFilter.addEventListener('change', triggerScheduleRender);
    if (el.scheduleCapacityFilter) el.scheduleCapacityFilter.addEventListener('change', triggerScheduleRender);
    if (el.scheduleSearchInput) {
      let t;
      el.scheduleSearchInput.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(triggerScheduleRender, 200);
      });
    }

    // Form Order Reactive Conflict Check (UC-04)
    if (el.orderRoomSelect) el.orderRoomSelect.addEventListener('change', checkScheduleConflict);
    if (el.orderDate) el.orderDate.addEventListener('change', checkScheduleConflict);
    if (el.orderStartTime) el.orderStartTime.addEventListener('change', checkScheduleConflict);
    if (el.orderEndTime) el.orderEndTime.addEventListener('change', checkScheduleConflict);

    // Mock file input display
    if (el.orderAttachment && el.orderAttachmentLabel) {
      el.orderAttachment.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) handleAttachmentChosen(e.target.files[0]);
      });
    }
    const btnRemoveAtt = document.getElementById('btn-remove-attachment');
    if (btnRemoveAtt) btnRemoveAtt.addEventListener('click', clearPendingAttachment);
    const btnFullAtt = document.getElementById('btn-preview-attachment-full');
    if (btnFullAtt) btnFullAtt.addEventListener('click', () => {
      if (pdfState.pending) showPdfModal({ blob: pdfState.pending, name: pdfState.pending.name, subtitle: formatFileSize(pdfState.pending.size) });
    });
    const btnClosePdf = document.getElementById('btn-close-pdf-viewer');
    if (btnClosePdf) btnClosePdf.addEventListener('click', closePdfModal);
    if (el.modalPdfViewer) el.modalPdfViewer.addEventListener('click', (e) => { if (e.target === el.modalPdfViewer) closePdfModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.modalPdfViewer && el.modalPdfViewer.classList.contains('active')) closePdfModal(); });
    // Tombol "Lihat Berkas" (delegasi, dipakai di halaman Status & Verifikasi)
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-view-file]');
      if (btn) openSpzAttachment(btn.getAttribute('data-view-file'));
    });

    // Form Order Submit (UC-03 & UC-06)
    if (el.formOrderSpz) el.formOrderSpz.addEventListener('submit', handleFormSpzSubmit);
    if (el.btnCancelFormSpz) el.btnCancelFormSpz.addEventListener('click', () => navigateToPage('beranda'));

    // Status SPZ filter tabs
    if (el.statusFilterPills) {
      el.statusFilterPills.querySelectorAll('.status-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          el.statusFilterPills.querySelectorAll('.status-tab-btn').forEach(b => {
            b.className = 'status-tab-btn px-3 py-1.5 rounded-xl font-semibold text-slate-600 hover:text-navy-900';
          });
          btn.className = 'status-tab-btn active px-3 py-1.5 rounded-xl font-bold bg-white text-navy-900 shadow-xs';
          state.statusFilter = btn.getAttribute('data-status');
          renderStatusSpz();
        });
      });
    }

    // Print SPZ Document (UC-07)
    if (el.btnPrintSpz) {
      el.btnPrintSpz.addEventListener('click', () => window.print());
    }

    // Rejection Modal (UC-10)
    if (el.btnConfirmRejectSpz) el.btnConfirmRejectSpz.addEventListener('click', handleConfirmRejectSpz);
    if (el.btnCancelRejectModal) el.btnCancelRejectModal.addEventListener('click', () => closeModal(el.modalRejectSpz));

    // Close buttons for modals
    document.querySelectorAll('.btn-close-spz-modal').forEach(btn => {
      btn.addEventListener('click', () => closeModal(el.modalSpzDocument));
    });

    // Close modals on overlay backdrop click
    document.querySelectorAll('.modal-overlay, .drawer-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          closeModal(overlay);
        }
      });
    });

    // Keyboard ESC key closes modals
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active, .drawer-overlay.active').forEach(m => closeModal(m));
      }
    });
  }

  // Bootstrap when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
