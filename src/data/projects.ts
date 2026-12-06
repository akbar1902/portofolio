export type ProjectId = "sikap" | "alita" | "brs" | "kcda";

export interface ProjectScreen {
  id: string;
  label: string;
  caption: string;
  /** Nama berkas di /public/screenshots tanpa akhiran ukuran (lihat src/lib/shots.ts). */
  shot: string;
  /** Ukuran asli screenshot (px), dipakai agar kotak gambar tidak melompat saat memuat. */
  w: number;
  h: number;
}

export interface ProjectQuickFact {
  value: string;
  label: string;
}

export interface ProjectRoleOrSource {
  title: string;
  subtitle: string;
  description: string;
}

export interface ProjectWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "primary" | "secondary";
}

export interface ShowcaseImage {
  src: string;
  w: number;
  h: number;
  alt: string;
}

/** Pajangan "sebelumnya → sesudahnya" memakai hasil kerja nyata tiap proyek. */
export interface ProjectShowcase {
  before: {
    note: string;
    /** Lama pengerjaan manual sebelumnya, mis. "± 1 hari penuh". */
    duration?: string;
    /** Nama berkas yang dulu harus diurus manual (ditampilkan sebagai tumpukan file). */
    files?: string[];
    /** Keterangan kecil di bawah tumpukan file. */
    filesMeta?: string;
    image?: ShowcaseImage;
  };
  after: {
    note: string;
    images: ShowcaseImage[];
    /** fan = kipas bertumpuk (banyak sampul), row = berdampingan, wide = satu gambar lebar,
     *  stack = foto lanskap di depan dengan dokumen menyembul di belakangnya */
    layout: "fan" | "row" | "wide" | "stack";
  };
}

export interface ProjectItem {
  id: ProjectId;
  index: string;
  name: string;
  fullName: string;
  shortDesc: string;
  category: string;
  platform: string;
  status: string;
  version?: string;
  accent: string;
  iconSrc: string;
  /** Plain, non-technical Indonesian explanation for anyone visiting the portfolio */
  plainHeadline: string;
  plainStory: string;
  quickFacts: ProjectQuickFact[];
  /** Human-readable 4 steps shown cleanly beside the story */
  humanSteps: ProjectWorkflowStep[];
  /** Technical details kept neatly inside the slide-over Dossier */
  summary: string;
  rolesTitle: string;
  rolesOrSources: ProjectRoleOrSource[];
  workflow: ProjectWorkflowStep[];
  techStack: {
    group: string;
    items: string[];
  }[];
  screens: ProjectScreen[];
  showcase?: ProjectShowcase;
  links: ProjectLink[];
}

export const AUTHOR = {
  name: "Muhammad Akbar, S.Tr.Stat.",
  role: "Statistisi Ahli Pertama",
  email: "m.akbar2209@gmail.com",
  shortName: "Acraft.",
  handle: "akbar1902",
  institution: "BPS Kabupaten Belitung",
  location: "Tanjung Pandan, Belitung",
  github: "https://github.com/akbar1902",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "sikap",
    index: "01",
    name: "SIKAP",
    fullName: "Sistem Rekap Capaian Kinerja Pegawai",
    shortDesc: "Portal pelaporan dan penilaian kinerja pegawai bulanan hingga triwulanan.",
    category: "Aplikasi Web",
    platform: "Next.js 16 · Supabase · Tailwind v4",
    status: "Produksi",
    accent: "#0B4A3A",
    iconSrc: "/assets/sikap/sikap-icon.svg",
    plainHeadline: "Tidak ada lagi file Excel kinerja yang tercecer di akhir bulan.",
    plainStory:
      "Sebelumnya, laporan kegiatan pegawai dikumpulkan satu per satu lewat file Excel sehingga sulit dipantau dan direkap. Dengan SIKAP, pegawai cukup mengunggah laporannya sekali — kegiatan otomatis masuk ke ketua tim masing-masing untuk dinilai, disahkan pimpinan, lalu siap dicetak untuk satu kantor.",
    quickFacts: [
      { value: "33 pegawai", label: "Satu kantor melapor lewat SIKAP tiap bulan" },
      { value: "4 peran", label: "Pegawai, ketua tim, pimpinan & admin" },
      { value: "1 klik", label: "Rekap PDF & Excel satu kantor" },
    ],
    humanSteps: [
      {
        step: "01",
        title: "Pegawai unggah file kegiatan",
        description:
          "Cukup masukkan file Excel bulanan — kalender hari kerja langsung mengecek apakah ada tanggal yang masih kosong.",
      },
      {
        step: "02",
        title: "Masuk otomatis ke ketua tim",
        description:
          "Setiap kegiatan langsung dipisahkan ke ketua tim terkait, sehingga penilai cukup memberi skor dalam satu layar.",
      },
      {
        step: "03",
        title: "Pimpinan memantau & mengesahkan",
        description:
          "Pimpinan dapat melihat siapa yang belum melapor secara langsung, lalu mengunci laporan yang sudah selesai dinilai.",
      },
      {
        step: "04",
        title: "Rekap satu kantor sekali klik",
        description:
          "Lembar evaluasi PDF tiap pegawai, rekap Excel, maupun arsip satu kantor langsung terunduh rapi tanpa menyusun ulang.",
      },
    ],
    summary:
      "Aplikasi web internal BPS Kabupaten Belitung untuk mendigitalisasi pelaporan, rekapitulasi, dan penilaian Capaian Kinerja Pegawai (CKP) dengan 4 peran berjenjang, Row Level Security, dan jejak audit lengkap.",
    rolesTitle: "4 Peran & Hak Akses",
    rolesOrSources: [
      {
        title: "Anggota / Pegawai",
        subtitle: "/pegawai · /buat-ckp",
        description:
          "Unggah CKP Excel atau susun draft, cek kelengkapan kalender hari kerja, tindak lanjuti revisi, dan unduh PDF evaluasi pribadi.",
      },
      {
        title: "Ketua Tim",
        subtitle: "/ketua_tim · /penilaian",
        description:
          "Menilai entri pegawai khusus pada RK timnya sekaligus dalam satu aksi, memberi catatan koreksi, atau memindahkan entri antar-RK.",
      },
      {
        title: "Pimpinan",
        subtitle: "/pimpinan · /approval",
        description:
          "Memantau tingkat pelaporan dan tunggakan nilai secara real-time, lalu mengesahkan approval final yang mengunci CKP.",
      },
      {
        title: "Admin Sistem",
        subtitle: "/admin · /periode · /logs",
        description:
          "Mengelola akun pegawai dan rotasi ketua tim, impor massal master RK, kunci periode bulanan via RLS, serta audit trail.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Parser Excel & Resolusi RK",
        description: "SheetJS membaca kolom fleksibel, memvalidasi periode triwulan, dan mencocokkan RK 4 lapis (exact hingga fuzzy >95%).",
      },
      {
        step: "02",
        title: "Upload Berversi & Preservasi Nilai",
        description: "Versi lama diarsipkan (superseded) di Supabase Storage; nilai RK yang daftar kegiatannya identik tetap terbawa.",
      },
      {
        step: "03",
        title: "Batch Grading Ketua Tim",
        description: "Penilaian 0–100 per RK dalam 1 round-trip dengan optimistic UI dan sinkronisasi status submitted → scored.",
      },
      {
        step: "04",
        title: "Approval Terkunci & Generator Dokumen",
        description: "Pengesahan pimpinan mengunci data lalu mengekspor PDF (jsPDF), Excel rekap, bulk ZIP, serta integrasi SIKAP Extension ke KipApp.",
      },
    ],
    techStack: [
      { group: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "React Query", "PWA"] },
      { group: "Backend", items: ["Supabase Postgres", "20 Migrasi SQL", "Row Level Security", "Server Actions"] },
      { group: "Dokumen", items: ["SheetJS (xlsx)", "jsPDF + AutoTable", "JSZip", "SIKAP Extension"] },
    ],
    screens: [
      {
        id: "login",
        label: "Halaman Masuk",
        caption: "Halaman masuk SIKAP dengan ilustrasi kantor dan akses khusus pegawai BPS Kabupaten Belitung.",
        shot: "sikap-login",
        w: 2160,
        h: 1350,
      },
      {
        id: "dashboard",
        label: "Dashboard Pegawai",
        caption: "Ringkasan capaian CKP bulanan, progres kegiatan, dan riwayat unggahan pegawai.",
        shot: "sikap-dashboard",
        w: 2762,
        h: 1634,
      },
      {
        id: "upload",
        label: "Unggah Laporan",
        caption: "Pilih periode bulan, lalu seret file Excel CKP untuk diunggah dan diperiksa otomatis.",
        shot: "sikap-upload",
        w: 2758,
        h: 1638,
      },
      {
        id: "penilaian",
        label: "Penilaian Ketua Tim",
        caption: "Detail penilaian per Rencana Kinerja lengkap dengan daftar pegawai, capaian, dan rata-rata nilai.",
        shot: "sikap-penilaian",
        w: 2764,
        h: 1638,
      },
      {
        id: "pimpinan",
        label: "Monitoring Pimpinan",
        caption: "Dashboard pimpinan untuk memantau tingkat pelaporan, status persetujuan, dan skor tiap pegawai.",
        shot: "sikap-pimpinan",
        w: 2766,
        h: 1636,
      },
    ],
    showcase: {
      before: {
        note: "File Excel CKP dikirim satu per satu — mudah tercecer dan sulit direkap.",
        files: ["CKP_Nov_final.xlsx", "CKP_Nov_final_revisi.xlsx", "CKP November (2).xlsx", "ckp nov fix banget.xlsx"],
      },
      after: {
        note: "Semua laporan masuk, dinilai, dan terpantau di satu layar.",
        layout: "wide",
        images: [
          { src: "/assets/hasil/sikap-rekap.webp", w: 960, h: 521, alt: "Rekap pelaporan satu kantor di dashboard pimpinan SIKAP" },
        ],
      },
    },
    links: [
      { label: "Buka SIKAP", href: "https://upload-ckp.vercel.app", kind: "primary" },
      { label: "GitHub", href: "https://github.com/akbar1902/Upload-CKP", kind: "secondary" },
    ],
  },
  {
    id: "alita",
    index: "02",
    name: "ALITA",
    fullName: "ALITA — All in Translok",
    shortDesc: "Kamera bukti dukung bercap waktu & geotag, sekaligus penyusun laporan perjalanan dinas.",
    category: "Aplikasi HP & Desktop",
    platform: "Next.js · Supabase · pdf-lib · Offline PWA",
    status: "Produksi",
    accent: "#E51B06",
    iconSrc: "/assets/alita/icon-512.png",
    plainHeadline: "Setiap foto bukti tercatat kapan dan di mana diambil, laporannya tersusun sendiri.",
    plainStory:
      "Sebelumnya, foto bukti dukung kegiatan lapangan tidak memuat keterangan waktu maupun geotag, sehingga sulit menunjukkan kapan dan di mana kegiatan benar-benar dilakukan. Laporan perjalanan dinas pun masih disusun manual satu per satu. Dengan ALITA, setiap foto langsung tercap jam, tanggal, koordinat, alamat desa, dan peta kecil — lalu otomatis masuk ke laporan PDF yang siap cetak.",
    quickFacts: [
      { value: "Geotag", label: "Jam, tanggal, koordinat & alamat desa di tiap foto" },
      { value: "PDF A4", label: "Foto langsung tersusun jadi laporan dinas" },
      { value: "Offline", label: "Tetap jalan tanpa sinyal, terkirim otomatis" },
    ],
    humanSteps: [
      {
        step: "01",
        title: "Pilih tugas & desa tujuan",
        description:
          "Saat berangkat ke lapangan, petugas cukup memilih nama kegiatan survei dan desa tujuan langsung dari HP.",
      },
      {
        step: "02",
        title: "Ambil foto bukti di lokasi",
        description:
          "Kamera otomatis mengunci titik GPS dan menempelkan stempel jam, tanggal, alamat desa, serta peta kecil pada foto.",
      },
      {
        step: "03",
        title: "Tetap aman di area susah sinyal",
        description:
          "Saat bertugas di pulau atau desa tanpa jaringan, foto tersimpan rapi di HP dan otomatis terkirim begitu sinyal kembali.",
      },
      {
        step: "04",
        title: "Laporan tersusun otomatis",
        description:
          "Foto bukti langsung masuk ke laporan perjalanan dinas — petugas cukup menambah catatan singkat lalu mengunduh PDF A4 siap cetak.",
      },
    ],
    summary:
      "Aplikasi PWA offline-first (Android, iPhone, Desktop) untuk bukti dukung geotag dan pelaporan perjalanan dinas (translok) pegawai BPS Kabupaten Belitung.",
    rolesTitle: "4 Modul Utama",
    rolesOrSources: [
      {
        title: "Kamera & Timemark",
        subtitle: "Mobile PWA · GPS Lock",
        description:
          "Rendering canvas real-time langsung di perangkat: peta mini, chip kegiatan, jam, alamat desa/SLS, koordinat, dan kode unik foto.",
      },
      {
        title: "Antrean Offline & Sync",
        subtitle: "IndexedDB · Background Sync",
        description:
          "Menampung sesi dan foto resolusi penuh saat offline, lengkap dengan retry aman di iOS/Android ke Supabase Storage.",
      },
      {
        title: "Editor Laporan A4",
        subtitle: "WYSIWYG · pdf-lib",
        description:
          "Pratinjau berhalaman A4 identik PDF dengan hitungan durasi 4 jam kerja dan render server-side tanpa headless browser.",
      },
      {
        title: "Monitoring & Admin",
        subtitle: "Tim IPDS 1902",
        description:
          "Manajemen akun pegawai, master wilayah/SLS Kabupaten Belitung, dan peta titik kunjungan petugas lapangan.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Sesi Surat Tugas & Master SLS",
        description: "Pemilihan kegiatan dan wilayah SLS Kabupaten Belitung terhubung ke basis data Supabase.",
      },
      {
        step: "02",
        title: "Geolocation Lock & Canvas Stamp",
        description: "Kunci akurasi GPS, gambar stempel Timemark & peta mini di kanvas, serta simpan salinan galeri.",
      },
      {
        step: "03",
        title: "IndexedDB & Service Worker Sync",
        description: "Sinkronisasi latar otomatis ke bucket foto & thumbnail Supabase Storage saat daring.",
      },
      {
        step: "04",
        title: "Server-Side PDF Generator",
        description: "pdf-lib merakit tabel rincian, tanda tangan pegawai, dan dokumentasi 2 foto per halaman A4.",
      },
    ],
    techStack: [
      { group: "PWA & Lapangan", items: ["Next.js", "TypeScript", "Tailwind v4", "Service Worker", "IndexedDB", "Geolocation API"] },
      { group: "Backend", items: ["Supabase Postgres", "Supabase Auth", "Supabase Storage", "RLS"] },
      { group: "Dokumen", items: ["pdf-lib", "Canvas Timemark", "Master SLS Belitung", "Playwright"] },
    ],
    screens: [
      {
        id: "login",
        label: "Halaman Masuk",
        caption: "Halaman masuk ALITA bergaya gambar kerja yang kontras dan nyaman dibaca di luar ruangan.",
        shot: "alita-login",
        w: 2160,
        h: 1350,
      },
      {
        id: "dashboard",
        label: "Dashboard Pegawai",
        caption: "Ringkasan kegiatan berjalan, status foto ber-geotag, riwayat laporan, dan peta titik kunjungan Belitung.",
        shot: "alita-dashboard",
        w: 2762,
        h: 1640,
      },
      {
        id: "histori",
        label: "Histori Perjalanan",
        caption: "Peta interaktif jejak perjalanan dinas di Kabupaten Belitung lengkap dengan rute, koordinat, dan foto bukti.",
        shot: "alita-histori",
        w: 2760,
        h: 1634,
      },
      {
        id: "laporan",
        label: "Membuat Laporan",
        caption: "Formulir penyusunan laporan perjalanan dinas berdampingan langsung dengan pratinjau PDF A4 siap unduh.",
        shot: "alita-laporan",
        w: 2758,
        h: 1640,
      },
    ],
    showcase: {
      before: {
        note: "Foto biasa — tidak ada jam, tanggal, maupun lokasi pengambilan.",
        image: { src: "/assets/hasil/alita-polos.webp", w: 1100, h: 726, alt: "Foto kegiatan lapangan tanpa keterangan waktu dan lokasi" },
      },
      after: {
        note: "Foto bercap waktu & geotag, langsung tersusun jadi laporan PDF.",
        layout: "stack",
        images: [
          { src: "/assets/hasil/alita-geotag.webp", w: 1100, h: 726, alt: "Foto yang sama setelah dicap timemark ALITA: jam, tanggal, jenis bukti, alamat desa, koordinat, peta mini, dan kode foto" },
          { src: "/assets/hasil/alita-laporan.webp", w: 760, h: 1075, alt: "Halaman laporan perjalanan dinas PDF A4 buatan ALITA" },
        ],
      },
    },
    links: [
      { label: "Buka ALITA", href: "https://translok-app.vercel.app", kind: "primary" },
      { label: "GitHub", href: "https://github.com/IPDS1902/translok-app", kind: "secondary" },
    ],
  },
  {
    id: "brs",
    index: "03",
    name: "Otomasi BRS",
    fullName: "Otomasi Berita Resmi Statistik Inflasi",
    shortDesc: "Mengubah satu file Excel inflasi menjadi buku rilis, infografis, dan slide presentasi.",
    category: "Aplikasi Desktop",
    platform: "Python · Flask · PyMuPDF · WebView2",
    status: "Rilis Desktop",
    version: "v2026.12.7",
    accent: "#161616",
    iconSrc: "/assets/brs/ikon-1024.png",
    plainHeadline: "Satu file Excel masuk, seluruh paket rilis bulanan langsung jadi.",
    plainStory:
      "Sebelumnya, publikasi dan infografis rilis inflasi disusun manual — angka disalin satu per satu ke InDesign, Illustrator, dan PowerPoint, sehingga butuh sekitar satu hari penuh setiap bulan. Aplikasi desktop ini membaca satu file Excel lalu otomatis merangkai buku PDF 12 halaman, infografis siap unggah, hingga 12 slide presentasi.",
    quickFacts: [
      { value: "1 → 6", label: "Satu Excel jadi buku, infografis, naskah & arsip" },
      { value: "12 halaman", label: "Buku rilis PDF tersusun otomatis" },
      { value: "12 slide", label: "Bahan tayang PowerPoint ikut terisi" },
    ],
    humanSteps: [
      {
        step: "01",
        title: "Seret file Excel bahan rilis",
        description:
          "Pengguna cukup memasukkan satu berkas Excel data inflasi bulanan; seluruh angka, tabel, dan grafik langsung terbaca.",
      },
      {
        step: "02",
        title: "Cek & ubah kalimat jika perlu",
        description:
          "Narasi rilis sudah tertulis otomatis mengikuti format resmi — tinggal klik kalimat bila ingin disunting sambil melihat pratinjau.",
      },
      {
        step: "03",
        title: "Lengkapi berita untuk bahan tayang",
        description:
          "Buka menu PPT untuk menambahkan 3 catatan peristiwa dan komoditas utama; grafik presentasi ikut diperbarui otomatis.",
      },
      {
        step: "04",
        title: "Unduh paket lengkap siap rilis",
        description:
          "Dalam satu klik, publikasi PDF cetak, infografis untuk media sosial, file InDesign, dan PPT langsung tersimpan rapi.",
      },
    ],
    summary:
      "Aplikasi desktop Windows mandiri (WebView2 + Python) dengan auto-update SHA-256 yang mengotomasi seluruh alur produksi Berita Resmi Statistik Inflasi Tanjung Pandan (1902).",
    rolesTitle: "4 Keluaran Otomatis",
    rolesOrSources: [
      {
        title: "Publikasi PDF (12 Hal.)",
        subtitle: "Langsung Cetak · Tanpa InDesign",
        description:
          "Halaman tetap dari template resmi dipadukan narasi Bab 1–2 yang disusun ulang dengan pemampatan spasi bertahap ala InDesign.",
      },
      {
        title: "Paket InDesign (.idml)",
        subtitle: "IDML + Folder Links",
        description:
          "Struktur XML InDesign terisi penuh lengkap dengan ekspor ulang otomatis lewat Adobe InDesign bila terpasang.",
      },
      {
        title: "Infografis JPG & CMYK",
        subtitle: "1225 × 1730 px · SWOP CMYK",
        description:
          "Grafik batang 11 kelompok, tren 13 bulan, QR Code otomatis, dan peta inflasi Bangka Belitung identik ekspor Illustrator.",
      },
      {
        title: "Bahan Tayang PowerPoint",
        subtitle: "12 Slide .pptx + Edit Data",
        description:
          "Memperbarui angka, grafik beserta lembar Edit Data, 6 slot komoditas (Ctrl+V dari Excel), dan 3 catatan peristiwa.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Ekstraksi Multi-Sheet Excel",
        description: "Membaca sheet 1902, Andil 1902, Tabel 1, Tabel 2, dan Series IHK secara presisi.",
      },
      {
        step: "02",
        title: "Generator Narasi & Live Preview",
        description: "Penyusunan teks baku, meteran panjang narasi vs template, simpan draf per bulan, dan render pratinjau ±1 detik.",
      },
      {
        step: "03",
        title: "Engine Desain CMYK & PPTX",
        description: "Penggantian swatch warna aksen CMYK (Oren SE_1/SE_2), sampul kustom, dan manipulasi python-pptx.",
      },
      {
        step: "04",
        title: "Distribusi Mandiri & Auto-Updater",
        description: "Dikemas menjadi Setup .exe tanpa dependensi Python dengan verifikasi pembaruan SHA-256 via GitHub Releases.",
      },
    ],
    techStack: [
      { group: "Publishing Engine", items: ["Python 3.13", "Flask", "PyMuPDF", "ReportLab", "IDML XML", "python-pptx"] },
      { group: "Antarmuka", items: ["WebView2 Native", "Urbanist + Plex Mono", "3D Stage", "Ctrl+K Palette"] },
      { group: "Distribusi", items: ["Setup .exe", "Portable ZIP", "GitHub Releases", "SHA-256 Verify"] },
    ],
    screens: [
      {
        id: "unggah",
        label: "Beranda & Unggah",
        caption: "Halaman awal Otomasi BRS — cukup seret file Excel untuk memulai penyusunan rilis bulanan.",
        shot: "brs-unggah",
        w: 2160,
        h: 1350,
      },
      {
        id: "isian",
        label: "Sunting & Pratinjau",
        caption: "Kalimat narasi di kiri bisa diklik untuk disunting sambil langsung melihat perubahan pratinjau di kanan.",
        shot: "brs-isian",
        w: 2160,
        h: 1350,
      },
      {
        id: "ppt",
        label: "Bahan Tayang PPT",
        caption: "Menu khusus penyusunan 12 slide presentasi rilis lengkap dengan catatan peristiwa dan grafik otomatis.",
        shot: "brs-ppt",
        w: 2160,
        h: 1350,
      },
      {
        id: "desain",
        label: "Warna & Sampul",
        caption: "Pengaturan warna tema publikasi dan penggantian desain sampul depan maupun belakang.",
        shot: "brs-desain",
        w: 2160,
        h: 1350,
      },
    ],
    showcase: {
      before: {
        note: "Publikasi & infografis disusun manual — angka disalin satu per satu ke tiap aplikasi.",
        duration: "± 1 hari penuh",
        files: ["Publikasi BRS.indd", "Infografis Inflasi.ai", "Bahan Tayang.pptx"],
      },
      after: {
        note: "Buku rilis dan infografis siap terbit, plus naskah & bahan tayang.",
        layout: "row",
        images: [
          { src: "/assets/hasil/brs-sampul.webp", w: 560, h: 793, alt: "Sampul Berita Resmi Statistik inflasi Tanjung Pandan" },
          { src: "/assets/hasil/brs-infografis.webp", w: 640, h: 905, alt: "Infografis perkembangan indeks harga konsumen Tanjung Pandan" },
        ],
      },
    },
    links: [
      { label: "Unduh Setup (.exe)", href: "https://github.com/akbar1902/otomasi-brs/releases/latest", kind: "primary" },
      { label: "GitHub", href: "https://github.com/akbar1902/otomasi-brs", kind: "secondary" },
    ],
  },
  {
    id: "kcda",
    index: "04",
    name: "Otomasi KCDA",
    fullName: "Otomasi Kecamatan Dalam Angka",
    shortDesc: "Menyusun 5 buku publikasi tahunan kecamatan se-Kabupaten Belitung sekaligus.",
    category: "Aplikasi Desktop",
    platform: "Python · Flask Blueprint · PyMuPDF · OpenPyXL",
    status: "Rilis Desktop",
    version: "v2026.12.17",
    accent: "#16A34A",
    iconSrc: "/assets/kcda/ikon-1024.png",
    plainHeadline: "Lima buku publikasi tahunan selesai serentak tanpa menata satu per satu.",
    plainStory:
      "Sebelumnya, publikasi Kecamatan Dalam Angka untuk Membalong, Tanjungpandan, Badau, Sijuk, dan Selat Nasik beserta grafiknya ditata manual satu per satu — butuh sekitar seminggu. Aplikasi ini menggabungkan data dari berbagai dinas, menggambar ulang 70 grafik, memperbarui kalimat ulasan, lalu merakit kelima buku PDF sekaligus.",
    quickFacts: [
      { value: "5 buku", label: "Semua kecamatan di Kab. Belitung sekaligus" },
      { value: "70 grafik", label: "14 per buku, digambar ulang otomatis" },
      { value: "7 instansi", label: "Sumber data cukup lewat Excel atau ketik" },
    ],
    humanSteps: [
      {
        step: "01",
        title: "Masukkan data per dinas/sumber",
        description:
          "Unduh format Excel atau tempel langsung angkanya; aplikasi otomatis menandai bila ada lonjakan angka tak wajar.",
      },
      {
        step: "02",
        title: "Perbarui sampul & warna buku",
        description:
          "Seret desain sampul baru dan pilih satu warna utama — warna tabel, judul bab, hingga 14 grafik tiap buku ikut menyesuaikan.",
      },
      {
        step: "03",
        title: "Periksa ulasan yang sudah terisi",
        description:
          "Angka penduduk, kepadatan, dan produksi pada teks ulasan langsung terisi otomatis; bagian yang perlu dicek diberi tanda jelas.",
      },
      {
        step: "04",
        title: "Susun 5 buku PDF sekaligus",
        description:
          "Setelah daftar pemeriksaan hijau semua, cukup satu klik untuk merakit kelima buku Kecamatan Dalam Angka siap terbit.",
      },
    ],
    summary:
      "Aplikasi desktop berbasis Flask Blueprint & PyMuPDF untuk menyusun 5 buku Kecamatan Dalam Angka Kabupaten Belitung langsung dari PDF edisi sebelumnya, dilengkapi sinkronisasi rilis data via GitHub Releases.",
    rolesTitle: "7 Instansi Sumber Data",
    rolesOrSources: [
      {
        title: "BIG & Podes",
        subtitle: "Bab 1, 4, 6, 7",
        description:
          "Luas desa (1.1), jarak ke ibu kota (1.2), fasilitas kesehatan, sosial, transportasi, komunikasi, dan ekonomi desa.",
      },
      {
        title: "RT/RW & BKPSDM",
        subtitle: "Bab 2 · Pemerintahan",
        description:
          "Jumlah dusun, RW, dan RT tiap desa (2.1.1) serta komposisi PNS menurut golongan & jenis kelamin.",
      },
      {
        title: "Dukcapil & Dapodik/EMIS",
        subtitle: "Bab 3 & 4",
        description:
          "Penduduk, kepadatan, dan rasio jenis kelamin otomatis (3.1–3.2) plus sekolah, guru, dan murid.",
      },
      {
        title: "Hortikultura",
        subtitle: "Bab 5 · Pertanian",
        description:
          "Luas panen dan produksi tanaman sayuran, buah-buahan, serta komoditas unggulan tiap kecamatan.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Template Excel & Grid Spreadsheet",
        description: "Template per sumber untuk 5 kecamatan, tempel Ctrl+V, indikator 5 titik M·T·B·S·SN, dan deteksi anomali Δ ≥50%.",
      },
      {
        step: "02",
        title: "Grafik Matplotlib & Warna CMYK",
        description: "Turunan 5 keluarga warna CMYK otomatis diterapkan ke kepala tabel, belang baris, dan 14 grafik tiap buku.",
      },
      {
        step: "03",
        title: "Pelacakan Angka Ulasan & PDF Builder",
        description: "PyMuPDF mengekstrak struktur sel buku edisi sebelumnya, menggeser deret tahun, dan merakit 5 PDF tanpa watermark.",
      },
      {
        step: "04",
        title: "Rilis Data Cloud & Mode Latihan",
        description: "Sinkronisasi data edisi lewat GitHub Releases berproteksi Windows DPAPI plus Mode Latihan terpisah.",
      },
    ],
    techStack: [
      { group: "Engine & Data", items: ["Python 3.13", "Flask Blueprint", "PyMuPDF", "OpenPyXL", "Matplotlib", "CMYK"] },
      { group: "Antarmuka", items: ["WebView2 Desktop", "Urbanist + Plex Mono", "Grid Ctrl+V", "Mode Latihan"] },
      { group: "Distribusi", items: ["Setup .exe", "GitHub Releases", "Data Sync", "Windows DPAPI"] },
    ],
    screens: [
      {
        id: "beranda",
        label: "Beranda (5 Buku)",
        caption: "Halaman awal Otomasi KCDA menampilkan 3 langkah sederhana dan kelima buku kecamatan Belitung.",
        shot: "kcda-beranda",
        w: 2160,
        h: 1350,
      },
      {
        id: "data",
        label: "Isi Data",
        caption: "Pengisian data dikelompokkan per dinas sumber lengkap dengan angka tahun lalu sebagai pembanding.",
        shot: "kcda-data",
        w: 2160,
        h: 1350,
      },
      {
        id: "desain",
        label: "Sampul & Desain",
        caption: "Penggantian sampul depan, pembuka bab, kata pengantar, grafik, hingga warna tema dengan pratinjau langsung.",
        shot: "kcda-desain",
        w: 2160,
        h: 1350,
      },
      {
        id: "susun",
        label: "Periksa & Susun",
        caption: "Daftar pemeriksaan kelengkapan sebelum menyusun kelima buku PDF sekaligus.",
        shot: "kcda-susun",
        w: 2160,
        h: 1350,
      },
    ],
    showcase: {
      before: {
        note: "Lima buku publikasi beserta grafiknya ditata manual satu per satu.",
        duration: "± 1 minggu",
        files: ["Buku Membalong", "Buku Tanjungpandan", "Buku Badau", "Buku Sijuk", "Buku Selat Nasik"],
      },
      after: {
        note: "Lima buku Kecamatan Dalam Angka tersusun sekaligus.",
        layout: "fan",
        images: [
          { src: "/assets/hasil/kcda-membalong.webp", w: 420, h: 596, alt: "Sampul Kecamatan Membalong Dalam Angka" },
          { src: "/assets/hasil/kcda-tanjungpandan.webp", w: 420, h: 596, alt: "Sampul Kecamatan Tanjungpandan Dalam Angka" },
          { src: "/assets/hasil/kcda-badau.webp", w: 420, h: 596, alt: "Sampul Kecamatan Badau Dalam Angka" },
          { src: "/assets/hasil/kcda-sijuk.webp", w: 420, h: 596, alt: "Sampul Kecamatan Sijuk Dalam Angka" },
          { src: "/assets/hasil/kcda-selat_nasik.webp", w: 420, h: 596, alt: "Sampul Kecamatan Selat Nasik Dalam Angka" },
        ],
      },
    },
    links: [
      { label: "Unduh Setup (.exe)", href: "https://github.com/akbar1902/otomasi-kda/releases/latest", kind: "primary" },
      { label: "Repo Data", href: "https://github.com/akbar1902/otomasi-kcda-data", kind: "secondary" },
    ],
  },
];
