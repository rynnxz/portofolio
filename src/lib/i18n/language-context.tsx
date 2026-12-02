'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type Locale = 'id' | 'en';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'id',
  setLocale: () => {},
  toggleLocale: () => {},
});

const STORAGE_KEY = 'mechanical_mind_locale';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('id');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = 'id';
      }
    } catch {
      // Ignore storage errors in restricted browsers.
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage errors in restricted browsers.
    }
  };

  const toggleLocale = () => {
    setLocale(locale === 'id' ? 'en' : 'id');
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export const UI_COPY = {
  id: {
    header: {
      skipToMain: 'Lewati ke konten utama',
      previewBadge: 'MODE PRATINJAU',
      previewDesc: 'Menampilkan draf, pratinjau, dan konten terpublikasi.',
      exitPreview: 'Keluar Pratinjau',
      sceneOn: '3D: Aktif',
      sceneLite: '3D: Ringan',
      sceneAriaLabel: 'Aktifkan atau matikan latar belakang 3D untuk performa lebih ringan',
      themeDark: 'Gelap',
      themeLight: 'Terang',
      themeAriaLabel: 'Ganti tema terang atau gelap',
      cmsButton: 'Kelola Konten',
      menuOpen: 'Menu',
      menuClose: 'Tutup',
      nav: {
        '#core': 'Tentang',
        '#mechanism': 'Keahlian',
        '#inventions': 'Proyek',
        '#workshop': 'Eksperimen',
        '#journey': 'Pendidikan',
        '#contact': 'Kontak',
      } as Record<string, string>,
    },
    loader: {
      eyebrow: 'MEMUAT HALAMAN',
      title: 'Menyiapkan Portofolio Akbar Riansyah',
      subtitle: 'Memuat data proyek, keahlian, dan catatan belajar.',
      skipButton: 'Lewati [ESC]',
      phase1: 'Memuat tata letak',
      phase2: 'Menyiapkan daftar proyek',
      phase3: 'Menyusun data portofolio',
      phase4: 'Siap ditampilkan',
      rotation: 'PUTARAN',
      ratio: 'RASIO',
      status: 'SIAP',
    },
    hero: {
      taglinePrefix: 'Setiap sistem punya cara kerjanya.',
      professionalTitle: 'Pengembang Aplikasi & Mahasiswa Rekayasa Perangkat Lunak',
      shortBio:
        'Saya Akbar Riansyah, mahasiswa Teknologi Rekayasa Perangkat Lunak di Politeknik Wilmar Bisnis Indonesia. Saya membangun aplikasi mobile, web modern, serta bereksperimen dengan AI, Computer Vision, dan IoT.',
      ctaPrimary: 'Lihat Proyek',
      ctaSecondary: 'Teknologi & Alat',
      ctaContact: 'Hubungi Saya',
      specLocationCode: 'LOKASI',
      specLocationLabel: 'Domisili',
      specProjectsCode: 'PROYEK',
      specProjectsLabel: 'Karya & Inisiatif',
      specProjectsUnit: 'Proyek Terdokumentasi',
      specSkillsCode: 'TEKNOLOGI',
      specSkillsLabel: 'Alat & Bahasa',
      specSkillsUnit: 'Teknologi Dipelajari',
      schematicHeader: 'PROYEK PILIHAN',
      schematicSublabel: 'AKURA POS',
      featuredTitle: 'AKURA: Aplikasi Kasir UMKM',
      featuredTech: 'Tetap jalan tanpa internet (Offline-First) dengan Flutter & Firebase',
      openCaseStudy: 'Lihat Detail',
    },
    about: {
      eyebrow: '01 / TENTANG SAYA',
      heading: 'Profil & Fokus Kerja',
      sourceNote: 'Domisili',
      plateCode: 'PROFIL',
      dossierLabel: 'RINGKASAN',
      shortBio:
        'Saya Akbar Riansyah, pengembang perangkat lunak yang senang merancang produk digital yang rapi, praktis, dan benar-benar terpakai sehari-hari.',
      extendedBio:
        'Saat ini saya menempuh kuliah D4 Teknologi Rekayasa Perangkat Lunak (Semester 3) di Politeknik Wilmar Bisnis Indonesia. Di luar kelas, saya mengerjakan aplikasi kasir untuk UMKM, riset deteksi penyakit tanaman cabai berbasis foto, dan prototipe sensor tanah berbasis mikrokontroler.',
      positioningLabel: 'Fokus Saat Ini',
      positioningText:
        'Membangun aplikasi web dan mobile lintas platform (Next.js & Flutter) sambil mempelajari Computer Vision dan perangkat IoT.',
      traitsLabel: 'Cara Kerja',
      traits: [
        'Fokus pada kegunaan nyata',
        'Suka membedah cara kerja sistem',
        'Menjaga antarmuka tetap bersih & mudah dipahami',
        'Belajar langsung lewat membuat prototipe',
      ],
      domainsCode: 'MINAT',
      domainsCardLabel: '9 BIDANG',
      domainsHeading: 'Topik yang Sedang Dipelajari',
      domainsSubtext:
        'Bidang perangkat lunak dan teknologi kreatif yang aktif saya kerjakan di kuliah maupun proyek mandiri.',
      interests: [
        'Pengembangan Perangkat Lunak',
        'Pengembangan Web Modern',
        'Kecerdasan Buatan (AI)',
        'Internet of Things (IoT)',
        'Computer Vision (Pengolahan Citra)',
        'Creative Coding',
        'Pengalaman Web 3D',
        'Pixel Art',
        'Eksperimen Teknologi',
      ],
    },
    skills: {
      eyebrow: '02 / KEAHLIAN',
      heading: 'Teknologi & Alat yang Digunakan',
      allFilter: 'Semua',
      honestyTitle: 'Catatan jujur: ',
      honestyText:
        'Daftar ini berisi teknologi yang benar-benar pernah saya pakai, pelajari, atau uji coba dalam proyek. Tidak ada angka persentase keahlian buatan.',
      emptyTitle: 'Belum ada kategori keahlian yang ditampilkan.',
      emptySub: 'Tambahkan kategori melalui panel admin.',
      componentsUnit: 'ALAT',
      isolateBtn: 'Fokuskan',
      resetBtn: 'Tampilkan Semua',
      exploredBadge: 'Digunakan',
      contextPrefix: 'Dipakai di: ',
      categories: {
        'SYS-01': {
          name: 'Pengembangan Web',
          description: 'Membangun tampilan web responsif, struktur halaman, dan animasi antarmuka.',
        },
        'SYS-02': {
          name: 'Aplikasi Mobile & Tablet',
          description: 'Membuat aplikasi lintas platform yang cepat dan tetap bisa dipakai tanpa koneksi stabil.',
        },
        'SYS-03': {
          name: 'Backend & Basis Data',
          description: 'Penyimpanan data aplikasi, manajemen konten, dan sinkronisasi ke cloud.',
        },
        'SYS-04': {
          name: 'AI & Computer Vision',
          description: 'Pelatihan model deteksi objek, pengolahan dataset gambar, dan uji coba di perangkat mobile.',
        },
        'SYS-05': {
          name: 'IoT & Perangkat Keras',
          description: 'Pembacaan data sensor lingkungan menggunakan mikrokontroler ESP32 dan ESP8266.',
        },
        'SYS-06': {
          name: '3D Web & Teknologi Kreatif',
          description: 'Grafis 3D di browser, pemodelan dasar, dan interaksi visual berbasis WebGL.',
        },
      } as Record<string, { name: string; description: string }>,
      localizedSkills: {
        React: {
          description: 'Membangun komponen antarmuka web yang modular dan terstruktur.',
          context: 'Pengembangan aplikasi web dan antarmuka interaktif',
        },
        'Next.js': {
          description: 'Framework React dengan App Router untuk performa cepat dan ramah mesin pencari.',
          context: 'Website portofolio ini dan inisiatif Arrienty Academy',
        },
        'Tailwind CSS': {
          description: 'Pengaturan gaya tampilan dan tata letak responsif untuk mobile hingga desktop.',
          context: 'Sistem desain antarmuka web modern',
        },
        'Framer Motion': {
          description: 'Transisi antarmuka halus yang mendukung alur interaksi pengguna.',
          context: 'Eksplorasi interaksi komponen web',
        },
        GSAP: {
          description: 'Pengaturan animasi berbasis gulir halaman (scroll) yang presisi.',
          context: 'Sinkronisasi animasi gulir pada portofolio web',
        },
        Flutter: {
          description: 'Toolkit untuk membuat aplikasi Android dan tablet dari satu basis kode.',
          context: 'Digunakan pada pengembangan aplikasi kasir AKURA',
        },
        Dart: {
          description: 'Bahasa pemrograman utama yang menjalankan logika aplikasi Flutter.',
          context: 'Digunakan pada pengembangan aplikasi kasir AKURA',
        },
        Firebase: {
          description: 'Layanan cloud untuk autentikasi, cadangan data, dan sinkronisasi.',
          context: 'Konsep cadangan cloud pada aplikasi AKURA',
        },
        MongoDB: {
          description: 'Basis data berbasis dokumen (NoSQL) untuk struktur data fleksibel.',
          context: 'Pembelajaran penyimpanan data backend',
        },
        Sanity: {
          description: 'Sistem manajemen konten terstruktur untuk publikasi artikel.',
          context: 'Digunakan pada inisiatif konten Arrienty Academy',
        },
        MySQL: {
          description: 'Basis data relasional untuk pengelolaan tabel dan query SQL.',
          context: 'Tugas kuliah dan perancangan basis data terstruktur',
        },
        YOLO: {
          description: 'Arsitektur deteksi objek cepat untuk mengenali gejala pada foto daun.',
          context: 'Riset deteksi penyakit tanaman cabai TANI SIAGA',
        },
        Ultralytics: {
          description: 'Alur pelatihan dan evaluasi model deteksi objek YOLO di Python.',
          context: 'Riset TANI SIAGA',
        },
        Roboflow: {
          description: 'Pelabelan gambar, prapemrosesan, dan pengelolaan dataset citra.',
          context: 'Persiapan dataset daun cabai pada TANI SIAGA',
        },
        'TensorFlow Lite': {
          description: 'Konversi model AI agar ringan dijalankan langsung di ponsel.',
          context: 'Eksplorasi deteksi penyakit langsung di HP pada TANI SIAGA',
        },
        ESP32: {
          description: 'Mikrokontroler dengan Wi-Fi dan Bluetooth untuk pembacaan sensor.',
          context: 'Prototipe alat pemantau tanah SoilSense',
        },
        ESP8266: {
          description: 'Mikrokontroler Wi-Fi ringkas untuk pengiriman data sensor.',
          context: 'Eksplorasi perangkat IoT SoilSense',
        },
        'IoT Sensors': {
          description: 'Sensor fisik untuk membaca kelembapan, pH, dan kadar nutrisi (EC/TDS) tanah.',
          context: 'Prototipe SoilSense',
        },
        'Embedded Systems': {
          description: 'Integrasi perangkat keras mikrokontroler dengan perangkat lunak pemantau.',
          context: 'Eksplorasi SoilSense',
        },
        'Three.js': {
          description: 'Rendering objek 3D, pencahayaan, dan material langsung di browser.',
          context: 'Visual mekanik 3D di portofolio ini',
        },
        'React Three Fiber': {
          description: 'Integrasi deklaratif Three.js di dalam komponen React.',
          context: 'Visual mekanik 3D di portofolio ini',
        },
        WebGL: {
          description: 'Standar grafis browser berbasis akselerasi GPU.',
          context: 'Eksperimen visual web 3D',
        },
        Blender: {
          description: 'Pemodelan bentuk 3D dan studi material permukaan.',
          context: 'Eksplorasi aset visual 3D',
        },
      } as Record<string, { description: string; context: string }>,
    },
    projects: {
      eyebrow: '03 / PROYEK',
      heading: 'Proyek & Inisiatif',
      subtitle:
        'Setiap karya diberi keterangan status apa adanya: sedang dibangun, tahap riset, prototipe, atau inisiatif konten.',
      filters: {
        all: 'Semua',
        in_development: 'Sedang Dikembangkan',
        research_and_development: 'Riset & Pengembangan',
        concept_or_prototype: 'Konsep / Prototipe',
        brand_or_initiative: 'Inisiatif Brand',
        content_initiative: 'Inisiatif Konten',
      } as Record<string, string>,
      emptyText: 'Tidak ada proyek dengan status tersebut.',
      resetFilterBtn: 'Tampilkan Semua Proyek',
      primaryLabel: 'PROYEK UTAMA',
      rolePrefix: 'Peran: ',
      highlightsTitle: 'Cakupan & Fitur',
      quickInspectBtn: 'Ringkasan',
      fullCaseStudyBtn: 'Detail Lengkap',
      liveDemoBtn: 'Buka Situs',
      repoBtn: 'Lihat Kode',
      modalHeader: 'RINGKASAN PROYEK',
      modalClose: 'Tutup [ESC]',
      modalHighlights: 'Poin Utama',
      modalNotePrefix: 'Catatan Status: ',
      modalOpenRoute: 'Buka Halaman Detail',
      localizedProjects: {
        akura: {
          statusLabel: 'Sedang Dikembangkan',
          role: 'Perancang Konsep & Pengembang Aplikasi Flutter',
          description:
            'Konsep aplikasi kasir (Point of Sale) yang tetap jalan tanpa internet (Offline-First), dirancang khusus untuk kedai kopi, warkop, dan UMKM kuliner.',
          caseStudyBody:
            'AKURA dirancang untuk membantu kedai kopi, warkop, dan UMKM makanan/minuman mencatat transaksi harian tanpa bergantung pada koneksi internet yang stabil. Dibangun dengan Flutter dan Dart untuk layar tablet kasir, aplikasi ini mencakup pemindaian barcode, alur verifikasi pembayaran QRIS manual, serta eksplorasi cadangan data cloud menggunakan Firebase.',
          highlights: [
            'Dibangun dengan Flutter untuk tampilan kasir tablet yang nyaman',
            'Tetap bisa mencatat transaksi meski tanpa koneksi internet (Offline-First)',
            'Pemindaian barcode produk untuk input pesanan lebih cepat',
            'Alur pencatatan pembayaran QRIS manual yang sederhana',
            'Konsep cadangan data cloud dan lisensi menggunakan Firebase',
          ],
          publishingNote:
            'Nama produk final sedang dimatangkan dan fitur yang sudah berjalan dibedakan jelas dari fitur yang masih direncanakan.',
        },
        'tani-siaga': {
          statusLabel: 'Riset & Pengembangan',
          role: 'Peneliti Computer Vision & Pengembang',
          description:
            'Proyek riset deteksi penyakit pada tanaman cabai (Capsicum annuum L.) menggunakan foto daun dan teknologi Computer Vision.',
          caseStudyBody:
            'TANI SIAGA mengeksplorasi cara membantu petani mengenali gejala penyakit pada tanaman cabai (Capsicum annuum L.) melalui foto daun di ponsel. Alur risetnya menggabungkan penyusunan dataset di Roboflow, pelatihan model deteksi objek YOLO dengan Ultralytics di Python, serta uji coba konversi ke TensorFlow Lite agar bisa berjalan ringan di HP.',
          highlights: [
            'Alur deteksi gejala penyakit berbasis model YOLO',
            'Pengelolaan dan pelabelan dataset gambar daun di Roboflow',
            'Pelatihan dan evaluasi model menggunakan Ultralytics Python',
            'Eksplorasi konversi ke TensorFlow Lite untuk penggunaan di ponsel',
          ],
          publishingNote:
            'Hanya metrik evaluasi yang sudah tervalidasi dan daftar kelas penyakit terkonfirmasi yang akan dipublikasikan.',
        },
        soilsense: {
          statusLabel: 'Konsep / Prototipe',
          role: 'Perancang Prototipe IoT & Sistem Sensor',
          description:
            'Konsep dan prototipe alat pengukur kondisi tanah pintar menggunakan mikrokontroler dan sensor IoT.',
          caseStudyBody:
            'SoilSense memadukan mikrokontroler ESP32/ESP8266 dengan beberapa sensor fisik untuk membaca kondisi tanah secara langsung, meliputi tingkat keasaman (pH), kadar nutrisi/konduktivitas (EC/TDS), dan kelembapan tanah, sebagai dasar konsep rekomendasi perawatan tanaman berbantuan AI.',
          highlights: [
            'Eksplorasi mikrokontroler ESP32 dan ESP8266',
            'Pembacaan sensor pH tanah',
            'Pembacaan sensor kadar nutrisi (EC / TDS)',
            'Pembacaan sensor kelembapan tanah',
            'Konsep rekomendasi perawatan tanaman berbantuan AI',
          ],
          publishingNote:
            'Fitur yang direncanakan dibedakan secara transparan dari kemampuan prototipe yang sudah diuji.',
        },
        'arrienty-digital-kreatif': {
          statusLabel: 'Inisiatif Brand',
          role: 'Inisiator & Pengembang Web',
          description:
            'Identitas kreatif di bidang teknologi digital yang menaungi kegiatan pengembangan produk web dan eksperimen antarmuka.',
          caseStudyBody:
            'Arrienty Digital Kreatif adalah inisiatif kreatif mandiri yang menjadi payung bagi berbagai proyek pembuatan website, produk digital, dan eksplorasi teknologi interaktif.',
          highlights: [
            'Wadah karya produk digital dan web independen',
            'Fokus pada desain web yang bersih, cepat, dan fungsional',
            'Eksplorasi teknologi kreatif lintas perangkat',
          ],
          publishingNote: null,
        },
        'arrienty-academy': {
          statusLabel: 'Inisiatif Konten',
          role: 'Pembuat & Penulis Materi',
          description:
            'Inisiatif blog dan konten edukasi teknologi untuk berbagi catatan belajar pemrograman dan pengembangan web.',
          caseStudyBody:
            'Arrienty Academy dibangun menggunakan Next.js dan Sanity CMS sebagai ruang dokumentasi catatan belajar, panduan dasar pengembangan perangkat lunak, dan berbagi pengetahuan teknis dengan bahasa yang mudah diikuti.',
          highlights: [
            'Artikel edukasi dan catatan teknis terstruktur',
            'Dibangun menggunakan Next.js',
            'Pengelolaan konten menggunakan Sanity CMS',
          ],
          publishingNote: null,
        },
      } as Record<
        string,
        {
          statusLabel: string;
          role: string;
          description: string;
          caseStudyBody: string;
          highlights: string[];
          publishingNote: string | null;
        }
      >,
    },
    experiments: {
      eyebrow: '04 / EKSPERIMEN',
      heading: 'Catatan Uji Coba & Riset',
      subtitle:
        'Hal-hal teknis yang sedang saya uji di luar proyek utama, mulai dari model AI ringan, sensor tanah, hingga grafis 3D web.',
      emptyTitle: 'Belum ada catatan eksperimen yang dipublikasikan.',
      emptySub: 'Tambahkan catatan baru melalui panel admin.',
      plateCode: 'CATATAN',
      plateLabel: 'UJI COBA AKTIF',
      readNotesBtn: 'Lihat Catatan',
      hideNotesBtn: 'Tutup',
      benchNotePrefix: 'Detail uji coba: ',
      localizedExperiments: {
        'tflite-edge-vision-pipeline': {
          title: 'Konversi Model Deteksi Daun ke TensorFlow Lite',
          domain: 'Computer Vision',
          statusLabel: 'Riset Aktif',
          summary:
            'Menguji cara mengubah model Ultralytics YOLO menjadi format TensorFlow Lite agar bisa berjalan offline di ponsel.',
          technicalNotes:
            'Berfokus menyeimbangkan ukuran gambar masukan, kompresi model (kuantisasi), dan akurasi pembacaan kotak deteksi pada foto daun cabai (Capsicum annuum L.).',
        },
        'esp-soil-telemetry-bus': {
          title: 'Kalibrasi Pembacaan Multi-Sensor Tanah pada ESP32',
          domain: 'IoT & Perangkat Keras',
          statusLabel: 'Uji Prototipe',
          summary:
            'Mempelajari pembacaan sinyal analog dan digital untuk sensor kelembapan, pH, dan EC/TDS di papan ESP32 dan ESP8266.',
          technicalNotes:
            'Mengamati kestabilan pembacaan ADC, pembagi tegangan, dan format pengiriman data dari sensor lewat Wi-Fi untuk purwarupa pertanian.',
        },
        'procedural-webgl-mechanisms': {
          title: 'Geometri Roda Gigi Prosedural di WebGL',
          domain: '3D Web',
          statusLabel: 'Eksperimen Web',
          summary:
            'Membangun roda gigi 3D secara matematis dengan Three.js dan React Three Fiber yang terhubung halus ke gulir halaman.',
          technicalNotes:
            'Menggabungkan geometri ExtrudeGeometry satu mesh per gear, berbagi material untuk menekan beban GPU, dan mode ringan otomatis untuk perangkat mobile.',
        },
        'pixel-art-and-visual-studies': {
          title: 'Studi Pixel Art & Antarmuka Bergaya Instrumen Analog',
          domain: 'Teknologi Kreatif',
          statusLabel: 'Eksplorasi Berjalan',
          summary:
            'Mengeksplorasi estetika pixel art resolusi rendah dan detail visual instrumen mekanik untuk membuat web lebih berkarakter.',
          technicalNotes:
            'Mengamati bagaimana grid piksel yang tajam dan tipografi dial yang rapi menjaga teks tetap mudah dibaca tanpa hiasan berlebihan.',
        },
      } as Record<
        string,
        {
          title: string;
          domain: string;
          statusLabel: string;
          summary: string;
          technicalNotes: string;
        }
      >,
    },
    journey: {
      eyebrow: '05 / PENDIDIKAN',
      heading: 'Latar Belakang & Perjalanan',
      subtitle:
        'Catatan pendidikan resmi dan fokus pengembangan saat ini sesuai data profil.',
      academicColumnTitle: 'Pendidikan',
      experienceColumnTitle: 'Fokus Saat Ini',
      eduCode: 'PENDIDIKAN',
      eduStatusStudent: 'Mahasiswa Aktif',
      eduDegree: 'Sarjana Terapan (D4) Rekayasa Perangkat Lunak',
      eduDescription:
        'Saat ini berada di Semester 3, mempelajari rekayasa perangkat lunak, pengembangan aplikasi, basis data, dan komputasi terapan sembari membangun proyek software, AI, dan IoT.',
      semesterPrefix: 'Semester: ',
      locationPrefix: 'Lokasi: ',
      focusCode: 'STATUS',
      focusLabel: 'TERVERIFIKASI',
      honestRecordTitle: 'Fokus Kuliah & Pengembangan Produk Mandiri',
      honestRecordBody:
        'Saat ini saya berfokus menempuh studi D4 Teknologi Rekayasa Perangkat Lunak (Semester 3) di Politeknik Wilmar Bisnis Indonesia sembari mengerjakan AKURA, TANI SIAGA, SoilSense, serta inisiatif Arrienty. Riwayat kerja formal akan ditambahkan setelah benar-benar dijalani.',
    },
    contact: {
      eyebrow: '06 / KONTAK',
      heading: 'Hubungi & Ajak Diskusi',
      subtitle:
        'Terbuka untuk diskusi seputar pembuatan website, aplikasi Flutter, riset kampus, maupun kolaborasi proyek teknologi.',
      channelsCode: 'TAUTAN',
      channelsLabel: 'LANGSUNG',
      channelsTitle: 'Kontak & Media Sosial',
      channelsSub: 'Hubungi saya langsung melalui salah satu saluran berikut:',
      openChannel: 'Buka',
      formCode: 'PESAN',
      formPlateLabel: 'KOTAK MASUK',
      formTitle: 'Kirim Pesan dari Sini',
      formSub: 'Pesan akan langsung tersimpan di kotak masuk saya.',
      receiptEyebrow: 'PESAN TERKIRIM // KODE #',
      receiptTitle: 'Terima kasih, pesan kamu sudah masuk.',
      receiptTimePrefix: 'Waktu kirim: ',
      sendAnotherBtn: 'Kirim Pesan Lain',
      nameLabel: 'Nama Lengkap *',
      namePlaceholder: 'Nama kamu',
      emailLabel: 'Alamat Email *',
      emailPlaceholder: 'email@contoh.com',
      subjectLabel: 'Topik Pesan *',
      subjectPlaceholder: 'Contoh: Diskusi pembuatan web atau kolaborasi',
      messageLabel: 'Isi Pesan *',
      messagePlaceholder: 'Tuliskan pesan, kebutuhan proyek, atau pertanyaan kamu...',
      securityNote: 'Pesan diverifikasi otomatis sebelum dikirim.',
      submitBtn: 'Kirim Pesan',
      submittingBtn: 'Mengirim...',
      errFallback: 'Pesan belum bisa dikirim. Mohon periksa kembali isian formulir.',
      errNetwork: 'Gagal terhubung ke server. Kamu bisa menghubungi saya langsung via email.',
      footerTagline: 'Setiap sistem punya cara kerjanya. Portofolio resmi Akbar Riansyah (rynnxz.my.id).',
      backToTop: 'Ke Atas',
      adminLink: 'Admin',
    },
    caseStudy: {
      backToProjects: 'Kembali ke Daftar Proyek',
      headerLabel: 'DETAIL PROYEK',
      statusPrefix: 'Status: ',
      rolePrefix: 'Peran: ',
      diagramCode: 'ILUSTRASI',
      diagramLabel: 'SKEMA SISTEM',
      overviewCode: 'RINGKASAN',
      overviewLabel: 'DESKRIPSI',
      overviewHeading: 'Gambaran Umum & Konteks',
      verificationNote: 'Catatan Status: ',
      galleryCode: 'GALERI',
      galleryLabelSuffix: 'GAMBAR',
      stackCode: 'TEKNOLOGI',
      stackLabel: 'ALAT',
      stackHeading: 'Teknologi yang Digunakan',
      highlightsCode: 'FITUR',
      highlightsLabel: 'CAKUPAN',
      highlightsHeading: 'Poin Utama',
      linksCode: 'TAUTAN',
      linksLabel: 'AKSES',
      openLive: 'Buka Aplikasi / Situs',
      noLivePrefix: 'Demo publik belum tersedia (',
      openRepo: 'Lihat Kode Sumber',
      noRepo: 'Kode sumber masih bersifat privat atau tahap riset internal.',
    },
  },
  en: {
    header: {
      skipToMain: 'Skip to main content',
      previewBadge: 'PREVIEW MODE',
      previewDesc: 'Showing draft, preview, and published records.',
      exitPreview: 'Exit Preview',
      sceneOn: '3D: On',
      sceneLite: '3D: Lite',
      sceneAriaLabel: 'Toggle 3D background scene for lighter performance',
      themeDark: 'Dark',
      themeLight: 'Light',
      themeAriaLabel: 'Switch light or dark color theme',
      cmsButton: 'Manage Content',
      menuOpen: 'Menu',
      menuClose: 'Close',
      nav: {
        '#core': 'About',
        '#mechanism': 'Skills',
        '#inventions': 'Projects',
        '#workshop': 'Experiments',
        '#journey': 'Education',
        '#contact': 'Contact',
      } as Record<string, string>,
    },
    loader: {
      eyebrow: 'LOADING PAGE',
      title: 'Loading Akbar Riansyah Portfolio',
      subtitle: 'Preparing projects, technical stack, and study logs.',
      skipButton: 'Skip [ESC]',
      phase1: 'Preparing layout',
      phase2: 'Loading projects',
      phase3: 'Syncing records',
      phase4: 'Ready',
      rotation: 'ROTATION',
      ratio: 'RATIO',
      status: 'READY',
    },
    hero: {
      taglinePrefix: 'Everything has a mechanism.',
      professionalTitle: 'Software Developer & Software Engineering Student',
      shortBio:
        'I am Akbar Riansyah, a Software Engineering Technology student at Politeknik Wilmar Bisnis Indonesia. I build web and mobile applications while experimenting with AI, computer vision, and IoT.',
      ctaPrimary: 'View Projects',
      ctaSecondary: 'Tech Stack',
      ctaContact: 'Contact Me',
      specLocationCode: 'LOCATION',
      specLocationLabel: 'Based in',
      specProjectsCode: 'PROJECTS',
      specProjectsLabel: 'Selected Works',
      specProjectsUnit: 'Documented Projects',
      specSkillsCode: 'STACK',
      specSkillsLabel: 'Technical Exposure',
      specSkillsUnit: 'Technologies Studied',
      schematicHeader: 'FEATURED PROJECT',
      schematicSublabel: 'AKURA POS',
      featuredTitle: 'AKURA: Small Business POS App',
      featuredTech: 'Works without internet (Offline-First) using Flutter & Firebase',
      openCaseStudy: 'Read Details',
    },
    about: {
      eyebrow: '01 / ABOUT',
      heading: 'Profile & Engineering Focus',
      sourceNote: 'Based in',
      plateCode: 'PROFILE',
      dossierLabel: 'OVERVIEW',
      shortBio:
        'I am Akbar Riansyah, a software developer focused on building clean, practical digital products that solve everyday problems.',
      extendedBio:
        'I am currently pursuing a D4 degree in Software Engineering Technology (Semester 3) at Politeknik Wilmar Bisnis Indonesia. Outside coursework, I work on an offline-first POS app for small businesses, chili plant disease detection with computer vision, and microcontroller-based soil monitoring prototypes.',
      positioningLabel: 'Current Focus',
      positioningText:
        'Building cross-platform web and mobile software (Next.js & Flutter) while experimenting with computer vision and IoT hardware.',
      traitsLabel: 'How I Work',
      traits: [
        'Curious',
        'Experimental',
        'Practical',
        'Creative',
        'Builder-minded',
      ],
      domainsCode: 'INTERESTS',
      domainsCardLabel: '9 TOPICS',
      domainsHeading: 'Areas of Interest',
      domainsSubtext:
        'Software and creative technology topics I actively study and apply across projects.',
      interests: [
        'Software Development',
        'Web Development',
        'Artificial Intelligence',
        'Internet of Things',
        'Computer Vision',
        'Creative Coding',
        '3D Web Experiences',
        'Pixel Art',
        'Technology Experimentation',
      ],
    },
    skills: {
      eyebrow: '02 / SKILLS',
      heading: 'Technologies & Tools',
      allFilter: 'All',
      honestyTitle: 'Transparency note: ',
      honestyText:
        'These technologies have been used, studied, or explored in projects and coursework. No invented proficiency percentages are shown.',
      emptyTitle: 'No published skill categories yet.',
      emptySub: 'Add or publish skill categories from the admin dashboard.',
      componentsUnit: 'TOOLS',
      isolateBtn: 'Highlight',
      resetBtn: 'Show All',
      exploredBadge: 'Used',
      contextPrefix: 'Applied in: ',
      categories: {
        'SYS-01': {
          name: 'Web Development',
          description: 'Frontend interfaces, App Router architecture, styling systems, and web motion.',
        },
        'SYS-02': {
          name: 'Mobile & Tablet Apps',
          description: 'Cross-platform mobile apps designed for smooth offline-first operation.',
        },
        'SYS-03': {
          name: 'Backend & Databases',
          description: 'Relational, document, cloud backup, and headless CMS data storage.',
        },
        'SYS-04': {
          name: 'AI & Computer Vision',
          description: 'Object detection training pipelines, dataset labeling, and mobile model inference.',
        },
        'SYS-05': {
          name: 'IoT & Hardware',
          description: 'Microcontroller telemetry and physical sensors for environmental monitoring.',
        },
        'SYS-06': {
          name: '3D Web & Creative Tech',
          description: 'Real-time WebGL graphics, 3D modeling studies, and interactive web scenes.',
        },
      } as Record<string, { name: string; description: string }>,
      localizedSkills: {} as Record<string, { description: string; context: string }>,
    },
    projects: {
      eyebrow: '03 / PROJECTS',
      heading: 'Projects & Initiatives',
      subtitle:
        'Each entry clearly separates active builds, research studies, hardware prototypes, and content initiatives.',
      filters: {
        all: 'All',
        in_development: 'In Development',
        research_and_development: 'Research & Development',
        concept_or_prototype: 'Concept / Prototype',
        brand_or_initiative: 'Brand Initiative',
        content_initiative: 'Content Initiative',
      } as Record<string, string>,
      emptyText: 'No projects match this filter.',
      resetFilterBtn: 'Show All Projects',
      primaryLabel: 'FEATURED',
      rolePrefix: 'Role: ',
      highlightsTitle: 'Scope & Highlights',
      quickInspectBtn: 'Summary',
      fullCaseStudyBtn: 'Full Details',
      liveDemoBtn: 'Open Site',
      repoBtn: 'Source Code',
      modalHeader: 'PROJECT SUMMARY',
      modalClose: 'Close [ESC]',
      modalHighlights: 'Key Highlights',
      modalNotePrefix: 'Status Note: ',
      modalOpenRoute: 'Open Full Project Page',
      localizedProjects: {
        akura: {
          statusLabel: 'In Development',
          role: 'Product Concept & Flutter Developer',
          description:
            'An offline-first point-of-sale application concept for coffee shops, warkop, and small food and beverage businesses (UMKM) that keeps working without internet.',
          caseStudyBody:
            'AKURA is an offline-first point-of-sale application concept tailored for coffee shops, warkop, and small food and beverage businesses (UMKM). Built with Flutter and Dart, it focuses on reliable local order capture on tablets, barcode scanning, and a manual QRIS payment verification workflow, alongside cloud backup and licensing concepts with Firebase.',
          highlights: [
            'Flutter-based tablet interface for small food and beverage businesses',
            'Works offline without a constant internet connection (Offline-First)',
            'Barcode scanning workflow',
            'Manual QRIS payment verification flow',
            'Cloud backup and licensing concepts with Firebase',
          ],
          publishingNote:
            'Final product name is being confirmed, and implemented features are kept clearly distinct from planned features.',
        },
        'tani-siaga': {
          statusLabel: 'Research & Development',
          role: 'Computer Vision Researcher & Developer',
          description:
            'A chili plant disease detection research project using computer vision, focused on Capsicum annuum L.',
          caseStudyBody:
            'TANI SIAGA applies computer vision to detect diseases on chili plants (Capsicum annuum L.). The workflow integrates dataset preparation in Roboflow, YOLO object detection training with Ultralytics in Python, and TensorFlow Lite deployment studies for mobile field inspection.',
          highlights: [
            'YOLO-based plant disease detection workflow',
            'Roboflow dataset annotation and preprocessing',
            'Ultralytics model training in Python',
            'TensorFlow Lite mobile deployment exploration',
          ],
          publishingNote:
            'Only validated metrics and confirmed supported disease classes will be published.',
        },
        soilsense: {
          statusLabel: 'Concept / Prototype',
          role: 'IoT Hardware & Systems Explorer',
          description:
            'A smart soil analyzer concept combining microcontrollers and physical sensors to observe soil conditions.',
          caseStudyBody:
            'SoilSense combines ESP32 and ESP8266 microcontrollers with environmental probes to observe soil pH, electrical conductivity (EC/TDS), and moisture levels as a foundation for AI-assisted crop care recommendations.',
          highlights: [
            'ESP32 and ESP8266 microcontroller exploration',
            'Soil pH sensing',
            'EC / TDS nutrient conductivity sensing',
            'Soil moisture sensing',
            'AI-assisted recommendation concept',
          ],
          publishingNote:
            'Planned features are clearly distinguished from tested prototype capabilities.',
        },
        'arrienty-digital-kreatif': {
          statusLabel: 'Brand / Initiative',
          role: 'Founder & Web Developer',
          description:
            'A technology and digital creative brand associated with independent product and web development.',
          caseStudyBody:
            'Arrienty Digital Kreatif is an independent digital creative initiative supporting product builds, modern web development, and interactive design experiments.',
          highlights: [
            'Independent digital product umbrella',
            'Web development and interactive UI focus',
            'Creative technology identity',
          ],
          publishingNote: null,
        },
        'arrienty-academy': {
          statusLabel: 'Content Initiative',
          role: 'Creator & Technical Writer',
          description:
            'A blog and educational content initiative focused on sharing programming and web development knowledge.',
          caseStudyBody:
            'Arrienty Academy is an educational content platform built with Next.js and Sanity CMS to share structured technical notes and practical software development guides.',
          highlights: [
            'Structured programming notes and tutorials',
            'Built with Next.js',
            'Managed with Sanity headless CMS',
          ],
          publishingNote: null,
        },
      } as Record<
        string,
        {
          statusLabel: string;
          role: string;
          description: string;
          caseStudyBody: string;
          highlights: string[];
          publishingNote: string | null;
        }
      >,
    },
    experiments: {
      eyebrow: '04 / EXPERIMENTS',
      heading: 'Experiments & Study Notes',
      subtitle:
        'Hands-on technical studies outside main projects, covering mobile vision models, soil sensors, and browser 3D.',
      emptyTitle: 'No published experiments yet.',
      emptySub: 'Add an entry from the admin dashboard.',
      plateCode: 'NOTES',
      plateLabel: 'ACTIVE STUDIES',
      readNotesBtn: 'Read Notes',
      hideNotesBtn: 'Hide',
      benchNotePrefix: 'Technical note: ',
      localizedExperiments: {} as Record<
        string,
        {
          title: string;
          domain: string;
          statusLabel: string;
          summary: string;
          technicalNotes: string;
        }
      >,
    },
    journey: {
      eyebrow: '05 / EDUCATION',
      heading: 'Education & Background',
      subtitle:
        'Verified academic details and current engineering focus based on confirmed profile records.',
      academicColumnTitle: 'Education',
      experienceColumnTitle: 'Current Focus',
      eduCode: 'EDUCATION',
      eduStatusStudent: 'Student',
      eduDegree: 'Applied Bachelor (D4) in Software Engineering',
      eduDescription:
        'Currently in Semester 3 studying software engineering, application development, databases, and applied computing while building software, AI, and IoT projects.',
      semesterPrefix: 'Current Semester: ',
      locationPrefix: 'Location: ',
      focusCode: 'STATUS',
      focusLabel: 'VERIFIED',
      honestRecordTitle: 'Full-Time Study & Independent Product Builds',
      honestRecordBody:
        'Currently focused on my Applied Bachelor (D4) in Software Engineering Technology (Semester 3) at Politeknik Wilmar Bisnis Indonesia while building AKURA, TANI SIAGA, SoilSense, and Arrienty initiatives. Formal work records will be added once confirmed.',
    },
    contact: {
      eyebrow: '06 / CONTACT',
      heading: 'Get in Touch',
      subtitle:
        'Open to discussing web development, Flutter mobile apps, academic research, or collaborative tech projects.',
      channelsCode: 'LINKS',
      channelsLabel: 'DIRECT',
      channelsTitle: 'Direct Contact & Socials',
      channelsSub: 'Reach me directly on any of these verified channels:',
      openChannel: 'Open',
      formCode: 'MESSAGE',
      formPlateLabel: 'INBOX',
      formTitle: 'Send a Direct Message',
      formSub: 'Your message goes straight to my portfolio inbox.',
      receiptEyebrow: 'MESSAGE SENT // REF #',
      receiptTitle: 'Thank you, your message has been received.',
      receiptTimePrefix: 'Sent at: ',
      sendAnotherBtn: 'Send Another Message',
      nameLabel: 'Your Name *',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email Address *',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject *',
      subjectPlaceholder: 'e.g. Web project discussion or collaboration',
      messageLabel: 'Message *',
      messagePlaceholder: 'Write your message, project idea, or question...',
      securityNote: 'Messages are validated automatically before delivery.',
      submitBtn: 'Send Message',
      submittingBtn: 'Sending...',
      errFallback: 'Could not send message. Please check your inputs.',
      errNetwork: 'Network error while sending. Please use direct email instead.',
      footerTagline: 'Everything has a mechanism. Official portfolio of Akbar Riansyah (rynnxz.my.id).',
      backToTop: 'Back to Top',
      adminLink: 'Admin',
    },
    caseStudy: {
      backToProjects: 'Back to Projects',
      headerLabel: 'PROJECT DETAILS',
      statusPrefix: 'Status: ',
      rolePrefix: 'Role: ',
      diagramCode: 'VISUAL',
      diagramLabel: 'SYSTEM DIAGRAM',
      overviewCode: 'OVERVIEW',
      overviewLabel: 'DESCRIPTION',
      overviewHeading: 'Overview & Context',
      verificationNote: 'Status Note: ',
      galleryCode: 'GALLERY',
      galleryLabelSuffix: 'IMAGES',
      stackCode: 'STACK',
      stackLabel: 'TOOLS',
      stackHeading: 'Technologies Used',
      highlightsCode: 'HIGHLIGHTS',
      highlightsLabel: 'SCOPE',
      highlightsHeading: 'Key Highlights',
      linksCode: 'LINKS',
      linksLabel: 'ACCESS',
      openLive: 'Open Live Site',
      noLivePrefix: 'Not publicly deployed yet (',
      openRepo: 'View Source Code',
      noRepo: 'Repository is currently private or internal R&D.',
    },
  },
} as const;
