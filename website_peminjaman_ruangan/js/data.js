/**
 * Data Model & Inventory RuangKampus
 * Politeknik Negeri Media Kreatif (Polimedia)
 * Mendukung UC-01 sampai UC-10: 5-Stage Approval Workflow & SPZ Management
 */

// 1. Data Program Studi & Organisasi Resmi Polimedia
const POLIMEDIA_MAJORS = [
  { fakultas: "Teknik Grafika dan Penerbitan", prodi: ["Teknik Grafika (D3)", "Teknik Grafika (D4)", "Penerbitan (D3)", "Teknologi Rekayasa Multimedia (D4)"] },
  { fakultas: "Desain Grafis", prodi: ["Desain Grafis (D3)", "Desain Grafis (D4)", "Animasi (D4)", "Game Technology (D4)"] },
  { fakultas: "Pariwisata dan Perhotelan", prodi: ["Pengelolaan Perhotelan (D4)", "Seni Kuliner (D3)"] },
  { fakultas: "Komunikasi dan Bisnis", prodi: ["Periklanan (D3)", "Penyiaran / Broadcasting (D3)", "Fotografi (D3)", "Film dan Televisi (D4)"] },
  { fakultas: "Unit Kegiatan & Ormawa", prodi: ["BEM Polimedia", "MPM Polimedia", "Himpunan Mahasiswa (HIMA)", "Unit Kegiatan Mahasiswa (UKM)", "Bagian Akademik / Dosen"] }
];

// 2. Definisi 5 Tahapan Persetujuan Berjenjang (5-Stage Sequential Approval)
const APPROVAL_STAGES = [
  {
    order: 1,
    key: "mpm",
    name: "MPM Polimedia",
    title: "Majelis Permusyawaratan Mahasiswa",
    officer: "Sheyla Aulya (Ketua MPM)",
    description: "Verifikasi administrasi ormawa, kesesuaian proposal, dan izin kegiatan kemahasiswaan."
  },
  {
    order: 2,
    key: "kaprodi",
    name: "Kaprodi",
    title: "Ketua Program Studi",
    officer: "Deni Kuswoyo, S.Kom., M.Kom.",
    description: "Pemeriksaan keselarasan akademik dan tidak mengganggu jam perkuliahan reguler prodi."
  },
  {
    order: 3,
    key: "jurusan",
    name: "Ketua Jurusan",
    title: "Pimpinan Jurusan Terkait",
    officer: "Yusuf Nurrachman, S.T., M.M.S.I.",
    description: "Persetujuan pemanfaatan sarana tingkat jurusan dan alokasi fasilitas penunjang."
  },
  {
    order: 4,
    key: "wadir3",
    name: "Wadir 3",
    title: "Wakil Direktur III Bidang Kemahasiswaan",
    officer: "Suratni, S.S., M.Hum.",
    description: "Persetujuan pimpinan tinggi kampus untuk legalitas izin kegiatan resmi mahasiswa."
  },
  {
    order: 5,
    key: "subtim",
    name: "Subtim Sarpras",
    title: "Subtim Sarana & Prasarana Kampus",
    officer: "Munawir, S.Pd (Koordinator Sarpras)",
    description: "Pengecekan teknis kunci ruangan, aktivasi kelistrikan, AC, dan penerbitan SPZ final."
  }
];

// 3. Akun Demo untuk Kemudahan Login & Pengujian Peran (UC-01)
const DEMO_ACCOUNTS = {
  mahasiswa: [
    {
      role: "mahasiswa",
      name: "Nadjma Khayla Achmad",
      nim: "2590343108",
      email: "nadjma@mhs.polimedia.ac.id",
      password: "password123",
      prodi: "Teknologi Rekayasa Multimedia (D4)",
      faculty: "Teknik Grafika dan Penerbitan",
      organization: "HIMA Teknologi Rekayasa Multimedia",
      contact: "081298456712",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    },
    {
      role: "mahasiswa",
      name: "Athaya Nabila Kayana",
      nim: "2590343022",
      email: "athaya@mhs.polimedia.ac.id",
      password: "password123",
      prodi: "Teknologi Rekayasa Multimedia (D4)",
      faculty: "Teknik Grafika dan Penerbitan",
      organization: "BEM Polimedia",
      contact: "085712349981",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80"
    },
    {
      role: "mahasiswa",
      name: "Jinan Ashila Rahakbaw",
      nim: "2590343067",
      email: "jinan@mhs.polimedia.ac.id",
      password: "password123",
      prodi: "Teknologi Rekayasa Multimedia (D4)",
      faculty: "Teknik Grafika dan Penerbitan",
      organization: "HIMA Teknologi Rekayasa Multimedia",
      contact: "087812998877",
      avatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%231f5fd0'/%3E%3Ctext x='20' y='26' font-family='sans-serif' font-size='17' fill='white' text-anchor='middle'%3EJ%3C/text%3E%3C/svg%3E"
    },
    {
      role: "mahasiswa",
      name: "Ganes Primadia Naira",
      nim: "2590343053",
      email: "ganes@mhs.polimedia.ac.id",
      password: "password123",
      prodi: "Teknologi Rekayasa Multimedia (D4)",
      faculty: "Teknik Grafika dan Penerbitan",
      organization: "HIMA Teknologi Rekayasa Multimedia",
      contact: "081399887766",
      avatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%231f5fd0'/%3E%3Ctext x='20' y='26' font-family='sans-serif' font-size='17' fill='white' text-anchor='middle'%3EG%3C/text%3E%3C/svg%3E"
    }
  ],
  penyetuju: [
    {
      role: "penyetuju",
      stageKey: "mpm",
      stageOrder: 1,
      name: "Sheyla Aulya",
      nip: "2104991001",
      title: "Ketua MPM Polimedia",
      email: "mpm@polimedia.ac.id",
      password: "password123",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      role: "penyetuju",
      stageKey: "kaprodi",
      stageOrder: 2,
      name: "Deni Kuswoyo, S.Kom., M.Kom.",
      nip: "197805122005011002",
      title: "Ketua Program Studi Teknologi Rekayasa Multimedia",
      email: "kaprodi.trm@polimedia.ac.id",
      password: "password123",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
    },
    {
      role: "penyetuju",
      stageKey: "jurusan",
      stageOrder: 3,
      name: "Yusuf Nurrachman, S.T., M.M.S.I.",
      nip: "197203151998021001",
      title: "Ketua Jurusan Teknik Grafika dan Penerbitan",
      email: "kajur.tgp@polimedia.ac.id",
      password: "password123",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
    },
    {
      role: "penyetuju",
      stageKey: "wadir3",
      stageOrder: 4,
      name: "Suratni, S.S., M.Hum.",
      nip: "196811201994031003",
      title: "Wakil Direktur III Kemahasiswaan",
      email: "wadir3@polimedia.ac.id",
      password: "password123",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80"
    },
    {
      role: "penyetuju",
      stageKey: "subtim",
      stageOrder: 5,
      name: "Munawir, S.Pd",
      nip: "198304222010121004",
      title: "Koordinator Subtim Sarana & Prasarana",
      email: "sarpras@polimedia.ac.id",
      password: "password123",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80"
    }
  ]
};

// 4. Inventaris 7 Ruang Utama Kampus
const MAJOR_CAMPUS_SPACES = [
  {
    id: "major-aula-gedung-a-lt3",
    code: "AULA-A3",
    name: "Aula Gedung A lantai 3",
    shortName: "Aula Gedung A (Lt. 3)",
    category: "Ruang Utama",
    floorNumber: 3,
    building: "Gedung A (Rektorat & Aula)",
    capacity: 450,
    status: "Tersedia",
    type: "Auditorium & Serbaguna",
    facilities: ["Sound System 5000W", "2 Proyektor Laser 8000 Lumens", "Podium Utama", "AC Central 6 PK", "Panggung Teatrikal", "Kursi VIP & 400 Kursi Lipat", "Mic Wireless (6 unit)", "Ruang Transit VIP"],
    description: "Ruang auditorium serbaguna terbesar di Gedung A. Ideal untuk pelaksanaan seminar nasional, wisuda, kuliah umum perdana, pameran berskala besar, hingga pentas seni.",
    rules: "Wajib menyertakan surat izin dari Pembantu Direktur III dan Bagian Umum minimal H-5 kegiatan.",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80",
    isMajor: true
  },
  {
    id: "major-pusgiwa-lt2",
    code: "PUSGIWA-2",
    name: "Pusgiwa lantai 2",
    shortName: "Pusgiwa (Lt. 2)",
    category: "Ruang Utama",
    floorNumber: 2,
    building: "Gedung Pusgiwa",
    capacity: 120,
    status: "Terpakai",
    type: "Ruang Rapat & Diskusi Ormawa",
    facilities: ["Smart Board Touchscreen 75 inch", "AC Split (4 Unit)", "Sound System Rapat", "Meja Konferensi U-Shape", "Kursi Ergonomis 100 Unit", "Wi-Fi High-Speed 100Mbps", "Dispenser & Pantry"],
    description: "Pusat kegiatan mahasiswa di lantai 2 Gedung Pusgiwa, dirancang untuk sidang pleno BEM, musyawarah mahasiswa, lokakarya organisasi, dan workshop intensif.",
    rules: "Khusus untuk organisasi mahasiswa resmi Polimedia terdaftar. Penggunaan maksimal hingga pukul 21:00 WIB.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80",
    isMajor: true
  },
  {
    id: "major-pusgiwa-lt3",
    code: "PUSGIWA-3",
    name: "Pusgiwa lantai 3",
    shortName: "Pusgiwa (Lt. 3)",
    category: "Ruang Utama",
    floorNumber: 3,
    building: "Gedung Pusgiwa",
    capacity: 160,
    status: "Menunggu",
    type: "Hall Kreatif & Latihan Ormawa",
    facilities: ["Cermin Dinding Studio Latihan", "Lantai Parquet Kayu", "Sound System Portabel Bluetooth", "AC Stand 5 PK (2 unit)", "Proyektor Portable HD", "Whiteboard Bergerak", "Ruang Ganti Khusus"],
    description: "Lantai 3 Gedung Kegiatan Mahasiswa dengan area terbuka berlantai kayu. Cocok untuk latihan tari tradisional UKM, teater mahasiswa, gladi resik, dan forum silaturahmi ormawa.",
    rules: "Dilarang menggunakan sepatu beralas tajam/heels yang dapat merusak permukaan lantai kayu.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80",
    isMajor: true
  },
  {
    id: "major-hall",
    code: "HALL-UTAMA",
    name: "Hall",
    shortName: "Hall Pameran Utama",
    category: "Ruang Utama",
    floorNumber: 1,
    building: "Gedung Utama Terpadu",
    capacity: 280,
    status: "Tersedia",
    type: "Area Pameran & Expo Karya",
    facilities: ["Spotlight Galeri 32 Titik", "Panel Display Partisi (50 Unit)", "Audio PA System", "Listrik Daya Tinggi 3-Phase", "Area Terbuka Semi-Indoor", "Akses Loading Dock Truk", "Wi-Fi Publik Area"],
    description: "Hall utama semi-indoor dengan sirkulasi udara baik dan pencahayaan studio. Tempat favorit mahasiswa Desain Grafis, Fotografi, dan Animasi dalam memamerkan karya tugas akhir dan expo kreatif.",
    rules: "Loading barang maksimal H-1 sebelum pameran dibuka. Bersihkan partisi setelah selesai acara.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    isMajor: true
  },
  {
    id: "major-ruang-teater",
    code: "TEATER-KREATIF",
    name: "Ruang teater",
    shortName: "Ruang Teater / Screening Room",
    category: "Ruang Utama",
    floorNumber: 1,
    building: "Gedung Kreatif Polimedia",
    capacity: 190,
    status: "Tersedia",
    type: "Bioskop Mini & Panggung Teater",
    facilities: ["Layar Bioskop Curved 9x5 Meter", "Dolby Atmos 7.1 Surround Sound", "Kursi Bioskop Bertingkat (Tiered Seating)", "Lighting Panggung Teater (DMX Control)", "Proyektor Cinema 4K", "Kedap Suara Akustik Penuh", "Ruang Kontrol Proyeksionis"],
    description: "Fasilitas screening berstandar industri perfilman. Sangat representatif untuk penayangan premiere film tugas akhir mahasiswa Film & Animasi, bedah film, pertunjukan monolog, dan kuliah pakar kreatif.",
    rules: "Dilarang keras membawa makanan berkuah dan minuman selain air mineral botol tertutup.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    isMajor: true
  },
  {
    id: "major-lobi-hotel",
    code: "LOBI-HOTEL",
    name: "Lobi hotel",
    shortName: "Lobi Hotel Praktik",
    category: "Ruang Utama",
    floorNumber: 1,
    building: "Gedung Laboratorium Perhotelan",
    capacity: 85,
    status: "Tersedia",
    type: "Lounge Formal & Resepsi",
    facilities: ["Front Desk Resepsionis", "Sofa Lounge Premium", "Ambient Sound Speaker", "AC Central Dingin", "Coffee Corner Mini Bar", "Display Akrilik Informasi", "Akses Drop-off Mobil Tamu"],
    description: "Lobi bergaya boutique hotel bintang 4 milik Jurusan Pengelolaan Perhotelan Polimedia. Sangat elegan untuk resepsi tamu kehormatan, penerimaan asesor akreditasi, dan jamuan selamat datang.",
    rules: "Berpakaian rapi dan formal saat berada di area lobi hotel. Jagalah kebersihan karpet dan sofa.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    isMajor: true
  },
  {
    id: "major-sport-center",
    code: "SPORT-CENTER",
    name: "Sport Center",
    shortName: "Sport Center Polimedia",
    category: "Ruang Utama",
    floorNumber: 1,
    building: "Gedung Olahraga",
    capacity: 350,
    status: "Terpakai",
    type: "Gelanggang Olahraga & Kegiatan Akbar",
    facilities: ["Lapangan Futsal Standar Nasional", "Lapangan Basket & Voli", "3 Lapangan Badminton", "Tribun Penonton Bertingkat", "Lampu Sorot Lapangan LED 1000W", "Toilet & Kamar Bilas Bersih", "Sound System Lapangan"],
    description: "Gelanggang olahraga indoor terpadu serbaguna. Dapat digunakan untuk turnamen rektor cup, latihan berkala UKM olahraga, masa bimbingan mahasiswa baru (PKKMB), dan senam bersama civitas akademika.",
    rules: "Wajib menggunakan sepatu olahraga beralas karet bersih (non-marking shoes).",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    isMajor: true
  }
];

// 5. Generator 90 Ruang Kelas Gedung D (1.1 hingga 10.9)
function generateGedungDClassrooms() {
  const rooms = [];

  const floorThemes = {
    1: { name: "Lantai 1: Administrasi & Kelas Dasar Grafika", tag: "Dasar Grafika", defaultSeats: 36 },
    2: { name: "Lantai 2: Studio Desain & Tipografi", tag: "Desain Grafis", defaultSeats: 35 },
    3: { name: "Lantai 3: Laboratorium Penerbitan & Komputer", tag: "Penerbitan", defaultSeats: 38 },
    4: { name: "Lantai 4: Studio Multimedia & Animasi Dasar", tag: "Animasi", defaultSeats: 34 },
    5: { name: "Lantai 5: Studio Periklanan & Audio Visual", tag: "Periklanan", defaultSeats: 36 },
    6: { name: "Lantai 6: Kelas Teori & Diskusi Broadcasting", tag: "Penyiaran", defaultSeats: 40 },
    7: { name: "Lantai 7: Studio Fotografi & Visual Merchandising", tag: "Fotografi & Mode", defaultSeats: 32 },
    8: { name: "Lantai 8: Ruang Teori & Kuliah Umum Bersama", tag: "Kelas Teori", defaultSeats: 45 },
    9: { name: "Lantai 9: Ruang Diskusi Proyek Akhir Mahasiswa", tag: "Tugas Akhir", defaultSeats: 30 },
    10: { name: "Lantai 10: Smart Classroom & Pascasarjana", tag: "Smart Room", defaultSeats: 35 }
  };

  // Predefined initial busy/pending for realistic schedule clashing (UC-04)
  const predefinedBusy = [
    "D-1.2", "D-1.5", "D-2.3", "D-3.4", "D-4.4", "D-5.2", "D-6.8", "D-7.3", "D-8.1", "D-9.5", "D-10.2"
  ];
  const predefinedPending = [
    "D-1.8", "D-2.7", "D-3.6", "D-4.2", "D-5.9", "D-7.6", "D-8.5", "D-10.7"
  ];

  for (let floor = 1; floor <= 10; floor++) {
    for (let roomNum = 1; roomNum <= 9; roomNum++) {
      const roomCode = `D-${floor}.${roomNum}`;
      const fullName = `Ruang Kelas Gedung D ${floor}.${roomNum}`;
      const shortCode = `${floor}.${roomNum}`;

      let status = "Tersedia";
      if (predefinedBusy.includes(roomCode)) {
        status = "Terpakai";
      } else if (predefinedPending.includes(roomCode)) {
        status = "Menunggu";
      }

      const theme = floorThemes[floor];
      const capacity = theme.defaultSeats + ((roomNum % 3) * 2 - 2);

      const facilities = [
        "AC Daikin Inverter (2 Unit)",
        "Proyektor Epson Full HD",
        "Layar Proyektor Motorized",
        "Whiteboard Magnetic 240x120cm",
        `${capacity} Kursi Kuliah Lipat Chitose`,
        "Sound System Dinding + Mic",
        "Wi-Fi Eduroam Kampus (50Mbps)",
        "Stopkontak Lantai Tiap Meja"
      ];

      if (floor >= 9) facilities.push("Smart Display Interactive TV");
      if (floor === 4 || floor === 2) facilities.push("Meja Gambar Tracing Lightbox");

      rooms.push({
        id: `room-d-${floor}-${roomNum}`,
        code: roomCode,
        displayCode: shortCode,
        name: fullName,
        shortName: `R. D ${shortCode}`,
        category: "Gedung D (1.1–10.9)",
        building: "Gedung D (Ruang Kelas)",
        floorNumber: floor,
        roomNumber: roomNum,
        capacity: capacity,
        status: status,
        type: `Ruang Kelas Reguler (Lt. ${floor})`,
        themeTag: theme.tag,
        facilities: facilities,
        description: `Ruang kelas standar akademik modern Gedung D Lantai ${floor} No. ${roomNum}. Dilengkapi pendingin ruangan ganda, proyektor tajam, stopkontak untuk laptop mahasiswa, dan akustik ruangan yang nyaman untuk perkuliahan maupun kegiatan ormawa.`,
        rules: "Matikan AC dan proyektor setelah selesai. Rapikan kembali susunan kursi kelas.",
        image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
        isMajor: false
      });
    }
  }

  return rooms;
}

function getCompleteRoomDataset() {
  return [...MAJOR_CAMPUS_SPACES, ...generateGedungDClassrooms()];
}

// 6. Data Jadwal Ruangan Terdaftar (Untuk Pengecekan Bentrok Jadwal UC-04 & Timeline UC-02)
const INITIAL_SCHEDULE_SLOTS = [
  {
    roomCode: "D-3.4",
    date: "2026-11-25",
    startTime: "09:00",
    endTime: "12:00",
    title: "Kuliah Pengganti Teori Tipografi TRM-2A",
    bookedBy: "Dosen Pengampu: Bpk. Dani Wardhana",
    organization: "Prodi Teknologi Rekayasa Multimedia",
    type: "kuliah"
  },
  {
    roomCode: "D-3.4",
    date: "2026-11-26",
    startTime: "13:00",
    endTime: "16:00",
    title: "Sertifikasi Kompetensi Illustrator",
    bookedBy: "LSP Polimedia",
    organization: "LSP Polimedia",
    type: "sertifikasi"
  },
  {
    roomCode: "AULA-A3",
    date: "2026-11-25",
    startTime: "08:00",
    endTime: "16:00",
    title: "Seminar Nasional Industri Kreatif & Polimedia Fest",
    bookedBy: "Nadjma Khayla Achmad",
    organization: "BEM Polimedia",
    type: "kegiatan"
  },
  {
    roomCode: "PUSGIWA-2",
    date: "2026-11-24",
    startTime: "13:00",
    endTime: "17:30",
    title: "Rapat Kerja Evaluasi Tengah Periode HIMAPEN",
    bookedBy: "Athaya Nabila Kayana",
    organization: "HIMA Penerbitan",
    type: "kegiatan"
  },
  {
    roomCode: "SPORT-CENTER",
    date: "2026-11-24",
    startTime: "16:00",
    endTime: "19:00",
    title: "Penyisihan Turnamen Futsal Dies Natalis Polimedia",
    bookedBy: "Jinan Ashila Rahakbaw",
    organization: "UKM Futsal",
    type: "kegiatan"
  },
  {
    roomCode: "D-4.4",
    date: "2026-11-24",
    startTime: "09:00",
    endTime: "12:30",
    title: "Mentoring Bersama Praktisi Industri Animasi 3D",
    bookedBy: "Ganes Primadia Naira",
    organization: "Kelas Animasi D4",
    type: "kuliah"
  }
];

// 7. Initial Seed SPZ Records (Mencakup Semua Skenario Pengujian UC-05, UC-06, UC-07, UC-08, UC-09, UC-10)
const INITIAL_SPZ_LIST = [
  {
    id: "SPZ-0231",
    roomCode: "AULA-A3",
    roomName: "Aula Gedung A lantai 3",
    date: "2026-11-25",
    startTime: "08:30",
    endTime: "16:00",
    activityName: "Seminar Nasional Industri Kreatif & Peluncuran Polimedia Creative Festival",
    organization: "BEM Politeknik Negeri Media Kreatif",
    applicantName: "Nadjma Khayla Achmad",
    applicantNim: "2590343108",
    applicantProdi: "Teknologi Rekayasa Multimedia (D4)",
    applicantFaculty: "Teknik Grafika dan Penerbitan",
    applicantContact: "081298456712",
    estimatedAttendees: 400,
    attachmentName: "Surat_Permohonan_Izin_BEM_Aula_2026.pdf",
    submittedAt: "2026-11-20 09:15",
    overallStatus: "Disetujui", // Fully approved by all 5 stages! Ready for UC-07 Unduh SPZ
    currentStageIndex: 5, // 5 = Completed all stages
    rejectionReason: null,
    rejectedByStage: null,
    stages: [
      { key: "mpm", name: "MPM Polimedia", status: "approved", note: "Proposal ormawa lengkap, berkesesuaian dengan AD/ART ormawa.", reviewer: "Sheyla Aulya (Ketua MPM)", updatedAt: "2026-11-20 11:30" },
      { key: "kaprodi", name: "Kaprodi", status: "approved", note: "Direkomendasikan untuk pengembangan wawasan mahasiswa industri kreatif.", reviewer: "Deni Kuswoyo, S.Kom., M.Kom.", updatedAt: "2026-11-21 09:45" },
      { key: "jurusan", name: "Ketua Jurusan", status: "approved", note: "Disetujui. Koordinasi kebersihan panggung setelah acara.", reviewer: "Yusuf Nurrachman, S.T., M.M.S.I.", updatedAt: "2026-11-21 14:10" },
      { key: "wadir3", name: "Wadir 3", status: "approved", note: "Izin disahkan. Menjaga ketertiban dan nama baik kampus Polimedia.", reviewer: "Suratni, S.S., M.Hum.", updatedAt: "2026-11-22 10:20" },
      { key: "subtim", name: "Subtim Sarpras", status: "approved", note: "Kelistrikan, sound system, dan AC telah disiapkan. Surat SPZ diterbitkan resmi.", reviewer: "Munawir, S.Pd", updatedAt: "2026-11-22 16:00" }
    ]
  },
  {
    id: "SPZ-0232",
    roomCode: "D-2.7",
    roomName: "Ruang Kelas Gedung D 2.7",
    date: "2026-11-27",
    startTime: "10:00",
    endTime: "14:00",
    activityName: "Workshop Pengenalan Cetak Offset & Manajemen Warna bagi Maba",
    organization: "Kelompok Studi Grafika",
    applicantName: "Athaya Nabila Kayana",
    applicantNim: "2590343022",
    applicantProdi: "Teknologi Rekayasa Multimedia (D4)",
    applicantFaculty: "Teknik Grafika dan Penerbitan",
    applicantContact: "085712349981",
    estimatedAttendees: 30,
    attachmentName: "Proposal_Workshop_Offset_2026.pdf",
    submittedAt: "2026-11-23 08:30",
    overallStatus: "Diproses",
    currentStageIndex: 1, // Sedang di tahap 2: Kaprodi (menunggu persetujuan Kaprodi)
    rejectionReason: null,
    rejectedByStage: null,
    stages: [
      { key: "mpm", name: "MPM Polimedia", status: "approved", note: "Proposal kegiatan kemahasiswaan telah disetujui komisi ormawa.", reviewer: "Sheyla Aulya (Ketua MPM)", updatedAt: "2026-11-23 10:45" },
      { key: "kaprodi", name: "Kaprodi", status: "pending", note: "", reviewer: "Deni Kuswoyo, S.Kom., M.Kom.", updatedAt: null },
      { key: "jurusan", name: "Ketua Jurusan", status: "waiting", note: "", reviewer: "Yusuf Nurrachman, S.T., M.M.S.I.", updatedAt: null },
      { key: "wadir3", name: "Wadir 3", status: "waiting", note: "", reviewer: "Suratni, S.S., M.Hum.", updatedAt: null },
      { key: "subtim", name: "Subtim Sarpras", status: "waiting", note: "", reviewer: "Munawir, S.Pd", updatedAt: null }
    ]
  },
  {
    id: "SPZ-0233",
    roomCode: "D-3.4",
    roomName: "Ruang Kelas Gedung D 3.4",
    date: "2026-11-25",
    startTime: "09:00",
    endTime: "12:00",
    activityName: "Pelatihan Digital Painting & Speed Drawing HIMA",
    organization: "HIMA Teknologi Rekayasa Multimedia",
    applicantName: "Nadjma Khayla Achmad",
    applicantNim: "2590343108",
    applicantProdi: "Teknologi Rekayasa Multimedia (D4)",
    applicantFaculty: "Teknik Grafika dan Penerbitan",
    applicantContact: "081298456712",
    estimatedAttendees: 32,
    attachmentName: "Proposal_Digital_Painting_HIMA.pdf",
    submittedAt: "2026-11-22 14:00",
    overallStatus: "Ditolak", // Rejected! Ready for testing UC-05 & UC-06 (Revisi Pengajuan)
    currentStageIndex: 1,
    rejectionReason: "Jadwal yang diajukan bertabrakan dengan perkuliahan pengganti Teori Tipografi TRM-2A di ruang D 3.4. Harap lakukan revisi jadwal ke jam setelah pukul 13:00 atau pindahkan ke Gedung D 3.6.",
    rejectedByStage: "Kaprodi",
    stages: [
      { key: "mpm", name: "MPM Polimedia", status: "approved", note: "Administrasi ormawa lolos verifikasi.", reviewer: "Sheyla Aulya (Ketua MPM)", updatedAt: "2026-11-22 16:30" },
      { key: "kaprodi", name: "Kaprodi", status: "rejected", note: "Jadwal yang diajukan bertabrakan dengan perkuliahan pengganti Teori Tipografi TRM-2A di ruang D 3.4. Harap lakukan revisi jadwal ke jam setelah pukul 13:00 atau pindahkan ke Gedung D 3.6.", reviewer: "Deni Kuswoyo, S.Kom., M.Kom.", updatedAt: "2026-11-23 09:15" },
      { key: "jurusan", name: "Ketua Jurusan", status: "waiting", note: "", reviewer: "Yusuf Nurrachman, S.T., M.M.S.I.", updatedAt: null },
      { key: "wadir3", name: "Wadir 3", status: "waiting", note: "", reviewer: "Suratni, S.S., M.Hum.", updatedAt: null },
      { key: "subtim", name: "Subtim Sarpras", status: "waiting", note: "", reviewer: "Munawir, S.Pd", updatedAt: null }
    ]
  },
  {
    id: "SPZ-0234",
    roomCode: "PUSGIWA-3",
    roomName: "Pusgiwa lantai 3",
    date: "2026-11-26",
    startTime: "15:00",
    endTime: "19:00",
    activityName: "Gladi Resik Pementasan Monolog Mahasiswa 'Garis Imaji'",
    organization: "UKM Teater Polimedia",
    applicantName: "Jinan Ashila Rahakbaw",
    applicantNim: "2590343067",
    applicantProdi: "Teknologi Rekayasa Multimedia (D4)",
    applicantFaculty: "Teknik Grafika dan Penerbitan",
    applicantContact: "087812998877",
    estimatedAttendees: 45,
    attachmentName: "Surat_Rekomendasi_UKM_Teater.pdf",
    submittedAt: "2026-11-24 07:45",
    overallStatus: "Diproses",
    currentStageIndex: 0, // Sedang di tahap 1: MPM (siap untuk verifikasi MPM di Antrean UC-08)
    rejectionReason: null,
    rejectedByStage: null,
    stages: [
      { key: "mpm", name: "MPM Polimedia", status: "pending", note: "", reviewer: "Sheyla Aulya (Ketua MPM)", updatedAt: null },
      { key: "kaprodi", name: "Kaprodi", status: "waiting", note: "", reviewer: "Deni Kuswoyo, S.Kom., M.Kom.", updatedAt: null },
      { key: "jurusan", name: "Ketua Jurusan", status: "waiting", note: "", reviewer: "Yusuf Nurrachman, S.T., M.M.S.I.", updatedAt: null },
      { key: "wadir3", name: "Wadir 3", status: "waiting", note: "", reviewer: "Suratni, S.S., M.Hum.", updatedAt: null },
      { key: "subtim", name: "Subtim Sarpras", status: "waiting", note: "", reviewer: "Munawir, S.Pd", updatedAt: null }
    ]
  },
  {
    id: "SPZ-0235",
    roomCode: "D-5.2",
    roomName: "Ruang Kelas Gedung D 5.2",
    date: "2026-11-28",
    startTime: "13:00",
    endTime: "17:00",
    activityName: "Screening & Presentasi Pitching Iklan Layanan Masyarakat",
    organization: "Kelas Periklanan 5B",
    applicantName: "Ganes Primadia Naira",
    applicantNim: "2590343053",
    applicantProdi: "Teknologi Rekayasa Multimedia (D4)",
    applicantFaculty: "Teknik Grafika dan Penerbitan",
    applicantContact: "081399887766",
    estimatedAttendees: 36,
    attachmentName: "Pengantar_Dosen_Pitching_ILM.pdf",
    submittedAt: "2026-11-21 10:00",
    overallStatus: "Diproses",
    currentStageIndex: 3, // Sedang di tahap 4: Wadir 3
    rejectionReason: null,
    rejectedByStage: null,
    stages: [
      { key: "mpm", name: "MPM Polimedia", status: "approved", note: "Dokumen pengajuan terverifikasi.", reviewer: "Sheyla Aulya (Ketua MPM)", updatedAt: "2026-11-21 11:30" },
      { key: "kaprodi", name: "Kaprodi", status: "approved", note: "Mendukung proyek akhir semester mata kuliah terkait.", reviewer: "Deni Kuswoyo, S.Kom., M.Kom.", updatedAt: "2026-11-22 09:00" },
      { key: "jurusan", name: "Ketua Jurusan", status: "approved", note: "Disetujui untuk penggunaan studio presentasi.", reviewer: "Yusuf Nurrachman, S.T., M.M.S.I.", updatedAt: "2026-11-22 15:20" },
      { key: "wadir3", name: "Wadir 3", status: "pending", note: "", reviewer: "Suratni, S.S., M.Hum.", updatedAt: null },
      { key: "subtim", name: "Subtim Sarpras", status: "waiting", note: "", reviewer: "Munawir, S.Pd", updatedAt: null }
    ]
  },
  {
    id: "SPZ-0236",
    roomCode: "HALL-UTAMA",
    roomName: "Hall",
    date: "2026-11-29",
    startTime: "08:00",
    endTime: "18:00",
    activityName: "Pameran Desain Portofolio & Expo Karir Kreatif Mahasiswa",
    organization: "HIMA Teknologi Rekayasa Multimedia",
    applicantName: "Nadjma Khayla Achmad",
    applicantNim: "2590343108",
    applicantProdi: "Teknologi Rekayasa Multimedia (D4)",
    applicantFaculty: "Teknik Grafika dan Penerbitan",
    applicantContact: "081298456712",
    estimatedAttendees: 250,
    attachmentName: "Proposal_Expo_Karir_Kreatif.pdf",
    submittedAt: "2026-11-20 13:00",
    overallStatus: "Diproses",
    currentStageIndex: 4, // Sedang di tahap 5: Subtim Sarpras (tinggal 1 persetujuan lagi menuju Unduh SPZ!)
    rejectionReason: null,
    rejectedByStage: null,
    stages: [
      { key: "mpm", name: "MPM Polimedia", status: "approved", note: "Rencana kegiatan terstruktur baik.", reviewer: "Sheyla Aulya (Ketua MPM)", updatedAt: "2026-11-21 10:00" },
      { key: "kaprodi", name: "Kaprodi", status: "approved", note: "Karya yang dipamerkan representatif.", reviewer: "Deni Kuswoyo, S.Kom., M.Kom.", updatedAt: "2026-11-21 16:30" },
      { key: "jurusan", name: "Ketua Jurusan", status: "approved", note: "Memajukan portofolio lulusan Polimedia.", reviewer: "Yusuf Nurrachman, S.T., M.M.S.I.", updatedAt: "2026-11-22 11:15" },
      { key: "wadir3", name: "Wadir 3", status: "approved", note: "Izin disahkan. Libatkan industri mitra.", reviewer: "Suratni, S.S., M.Hum.", updatedAt: "2026-11-23 14:00" },
      { key: "subtim", name: "Subtim Sarpras", status: "pending", note: "", reviewer: "Munawir, S.Pd", updatedAt: null }
    ]
  }
];

// 8. Data Notifikasi Awal Mahasiswa
const INITIAL_NOTIFICATIONS = [
  {
    id: "notif-001",
    spzId: "SPZ-0231",
    title: "SPZ Disetujui Sepenuhnya! 🎉",
    message: "Pengajuan Aula Gedung A lantai 3 telah disetujui Subtim Sarpras. Surat izin resmi (SPZ) dapat diunduh sekarang.",
    timestamp: "2026-11-22 16:05",
    read: false,
    type: "success"
  },
  {
    id: "notif-002",
    spzId: "SPZ-0233",
    title: "SPZ Membutuhkan Revisi ⚠️",
    message: "Pengajuan Gedung D 3.4 ditolak oleh Kaprodi karena bentrok jadwal kuliah. Klik untuk melakukan revisi pengajuan.",
    timestamp: "2026-11-23 09:16",
    read: false,
    type: "warning"
  },
  {
    id: "notif-003",
    spzId: "SPZ-0232",
    title: "Tahap 1 MPM Disetujui ✅",
    message: "Pengajuan Gedung D 2.7 telah disetujui oleh MPM dan diteruskan ke Kaprodi.",
    timestamp: "2026-11-23 10:46",
    read: true,
    type: "info"
  }
];

// Global attachment untuk runtime browser & unit tests
if (typeof window !== "undefined") {
  window.POLIMEDIA_MAJORS = POLIMEDIA_MAJORS;
  window.APPROVAL_STAGES = APPROVAL_STAGES;
  window.DEMO_ACCOUNTS = DEMO_ACCOUNTS;
  window.MAJOR_CAMPUS_SPACES = MAJOR_CAMPUS_SPACES;
  window.generateGedungDClassrooms = generateGedungDClassrooms;
  window.getCompleteRoomDataset = getCompleteRoomDataset;
  window.INITIAL_SCHEDULE_SLOTS = INITIAL_SCHEDULE_SLOTS;
  window.INITIAL_SPZ_LIST = INITIAL_SPZ_LIST;
  window.INITIAL_NOTIFICATIONS = INITIAL_NOTIFICATIONS;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    POLIMEDIA_MAJORS,
    APPROVAL_STAGES,
    DEMO_ACCOUNTS,
    MAJOR_CAMPUS_SPACES,
    generateGedungDClassrooms,
    getCompleteRoomDataset,
    INITIAL_SCHEDULE_SLOTS,
    INITIAL_SPZ_LIST,
    INITIAL_NOTIFICATIONS
  };
}
