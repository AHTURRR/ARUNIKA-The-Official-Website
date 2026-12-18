export const ARUNIKA_DATA = {
  game: {
    projectName: 'ARUNIKA',
    title: 'Langit yang Terlupakan',
    subtitle: 'The Forgotten Sky',
    genre: '2D Side-Scrolling Narrative Adventure',
    visualStyle: 'Pixel Art (Aseprite)',
    atmosphere: 'Misteri, Realisme Magis, Psikologis',
    engine: 'Godot 4.8',
    platform: 'Windows',
    developmentStatus: 'Prototype / In Development',
    repoUrl: 'https://github.com/NezzyGremory/ARUNIKA',
    issuesUrl: 'https://github.com/NezzyGremory/ARUNIKA/issues'
  },

  timeModes: {
    siang: {
      label: 'Siang',
      clock: '10:15',
      heroImg: '/assets/images/siang.png',
      heroAlt: 'Stasiun Arunika di siang hari yang cerah'
    },
    sore: {
      label: 'Sore',
      clock: '17:15',
      heroImg: '/assets/images/stasiun.png',
      heroAlt: 'Stasiun Arunika di sore hari yang hangat'
    },
    malam: {
      label: 'Malam',
      clock: '21:30',
      heroImg: '/assets/images/malam_kios.png',
      heroAlt: 'Suasana kios di Arunika pada malam hari'
    }
  },

  locations: [
    {
      slug: 'stasiun-arunika',
      name: 'Stasiun Arunika',
      status: 'Verified / In Prototype',
      spoilerLevel: 'none',
      shortDescription: 'Stasiun di kota pesisir yang hangat, ramai, dan berbahasa campur Indonesia–Jawa Pekalongan.',
      fullDescription: 'Titik awal perjalanan Raka setelah terbangun dari mimpi aneh di kereta. Di peron, warga mudik berlalu-lalang, pengumuman stasiun terdengar, kucing stasiun bisa dielus atau diamati mengejar tikus, dan tersedia kios Roti A (Rp5.000) serta warung nasi megono (Rp8.000).',
      image: '/assets/images/stasiun.png',
      imageAlt: 'Peron Stasiun Arunika dalam gaya pixel art',
      characters: ['Raka Aditya', 'Penjual Kios & Petugas Stasiun', 'Kucing Stasiun'],
      activities: [
        'Berjalan, berlari, dan melompat di sepanjang peron',
        'Ngobrol dengan warga serta memeriksa papan jadwal dan etalase',
        'Jajan Roti A (Rp5.000) dan nasi megono (Rp8.000)',
        'Mengelus kucing stasiun & mengamati siklus cahaya pagi–malam'
      ]
    },
    {
      slug: 'desa-pendek',
      name: 'Desa Pendek & Rumah Keluarga',
      status: 'Verified / In Prototype',
      spoilerLevel: 'none',
      shortDescription: 'Kampung halaman Raka yang hidup di malam hari, lalu hening lewat pukul 23.00 hingga pagi tiba.',
      fullDescription: 'Keluar dari stasiun sekitar pukul 20.00 malam, Raka menyusuri pos ronda, penjual gorengan, sate, dan cilok, menyapa Ibu Balqis, lalu pulang ke rumah dua lantai bersama Ibu dan Adik. Setelah pukul 23.00 kampung menjadi sepi, anjing liar berkeliaran, dan Raka bisa berganti baju santai, tidur sampai pukul 06.00, lalu sarapan bersama keluarga.',
      image: '/assets/images/desa6.png',
      imageAlt: 'Suasana malam di Desa Pendek',
      characters: ['Raka Aditya', 'Ibu', 'Adik', 'Ibu Balqis'],
      activities: [
        'Menyusuri pos ronda, penjual gorengan, sate, dan cilok',
        'Merasakan perubahan suasana kampung sebelum dan sesudah pukul 23.00',
        'Berganti baju santai, tidur hingga pukul 06.00, dan sarapan bersama keluarga'
      ]
    },
    {
      slug: 'gang-kenanga',
      name: 'SDN 1 Arunika & Gang Kenanga',
      status: 'Verified / In Prototype',
      spoilerLevel: 'mild',
      shortDescription: 'Pagi berikutnya saat mengantar Adik ke gerbang sekolah dan melewati gang menuju pertemuan tak terduga.',
      fullDescription: 'Pada pagi hari, Raka mengantar Adik sampai gerbang SDN 1 Arunika di tengah suasana murid SD dan pesepeda. Saat melewati Gang Kenanga, Raka membantu seorang mahasiswi yang jalannya dihalangi lima pemuda dengan menyenggol kaleng kosong—dan menyadari ia adalah Fillya, teman sekelasnya waktu SMA.',
      image: '/assets/images/10_dihadang.png',
      imageAlt: 'Adegan di Gang Kenanga pada pagi hari',
      characters: ['Raka Aditya', 'Adik', 'Fillya', 'Lima Pemuda Gang'],
      activities: [
        'Mengantar Adik ke gerbang SDN 1 Arunika di pagi hari',
        'Menyaksikan aktivitas murid SD, pesepeda, dan permainan kelereng',
        'Adegan interaktif menyenggol kaleng kosong dan reuni bersama Fillya'
      ]
    }
  ],

  characters: [
    {
      name: 'Raka Aditya',
      role: 'Protagonis Utama',
      verificationStatus: 'Verified / In Prototype',
      spoilerLevel: 'none',
      portrait: '/assets/images/pembuka.png',
      shortBio: 'Mahasiswa Sains Data yang pulang kampung ke Arunika naik kereta. Ia tertidur di perjalanan, bermimpi aneh tentang langit dan rumah di atas bukit, lalu terbangun di Stasiun Arunika.',
      locations: ['Kereta', 'Stasiun Arunika', 'Desa Pendek', 'Gang Kenanga'],
      relationships: ['Putra Ibu & Kakak dari Adik', 'Teman sekelas SMA Fillya']
    },
    {
      name: 'Ibu & Adik',
      role: 'Keluarga Raka',
      verificationStatus: 'Verified / In Prototype',
      spoilerLevel: 'none',
      portrait: '/assets/images/desa6.png',
      shortBio: 'Menyambut kepulangan Raka di rumah dua lantai Desa Pendek. Pagi harinya mereka sarapan bersama sebelum Raka mengantar Adik ke gerbang SDN 1 Arunika.',
      locations: ['Desa Pendek', 'SDN 1 Arunika'],
      relationships: ['Keluarga inti Raka Aditya']
    },
    {
      name: 'Ibu Balqis',
      role: 'Warga Desa Pendek',
      verificationStatus: 'Verified / In Prototype',
      spoilerLevel: 'none',
      portrait: '/assets/images/malam_kios.png',
      shortBio: 'Salah satu warga Desa Pendek yang dapat ditemui Raka saat berjalan pulang di malam hari melewati area pos ronda dan pedagang kaki lima.',
      locations: ['Desa Pendek'],
      relationships: ['Tetangga keluarga Raka']
    },
    {
      name: 'Fillya',
      role: 'Teman SMA Raka',
      verificationStatus: 'Verified / In Prototype',
      spoilerLevel: 'mild',
      portrait: '/assets/images/29_hmph.png',
      shortBio: 'Mahasiswi jurusan Matematika di Universitas Arunika (UNIRU). Ditemui kembali secara tak terduga di Gang Kenanga setelah Raka membantunya lolos dari hadangan lima pemuda.',
      locations: ['Gang Kenanga'],
      relationships: ['Teman sekelas SMA Raka Aditya']
    }
  ],

  gameplayMechanics: [
    {
      title: 'Eksplorasi 2D Side-Scrolling',
      desc: 'Berjalan, berlari, dan melompat melintasi peron stasiun, jalanan desa, hingga gang pagi hari lengkap dengan efek langkah kaki.'
    },
    {
      title: 'Interaksi & Dialog Lokal',
      desc: 'Mengobrol dengan warga, penjual, dan petugas dalam bahasa campur Indonesia–Jawa Pekalongan ("nyong"), serta memeriksa papan jadwal dan benda sekitar.'
    },
    {
      title: 'Jajan & Inventory (Tas)',
      desc: 'Membawa Rp500.000 untuk jajan Roti A (Rp5.000) atau nasi megono (Rp8.000), serta membuka tas berisi laptop, HP, bekal, dan dompet dengan komentar Raka.'
    },
    {
      title: 'Smartphone Raka',
      desc: 'Membaca daftar chat dari keluarga, teman, kelompok, hingga grup mata kuliah langsung dari ponsel di dalam game.'
    },
    {
      title: 'Siklus Siang & Malam',
      desc: 'Cahaya, bayangan benda, lampu kios, jendela rumah, dan rutinitas warga berubah dinamis mengikuti jam pada Kartu Raka.'
    },
    {
      title: 'Lingkungan yang Hidup',
      desc: 'Kereta datang dan berangkat, pengumuman stasiun, kucing yang bisa dielus, burung, daun jatuh, angin, hingga pos ronda dan aktivitas sekolah.'
    }
  ],

  controls: [
    { action: 'Jalan', keys: ['A', 'D'], extra: 'atau Panah Kiri / Kanan' },
    { action: 'Lari', keys: ['Shift'], extra: 'tahan' },
    { action: 'Lompat', keys: ['Space'], extra: '' },
    { action: 'Bicara, periksa, beli, pakai barang', keys: ['E'], extra: '' },
    { action: 'Lanjutkan dialog pembuka', keys: ['Space', 'Enter', 'E'], extra: '' },
    { action: 'Buka / tutup tas (Inventory)', keys: ['I', 'Tab'], extra: '' },
    { action: 'Pilih chat di HP', keys: ['W', 'S'], extra: 'atau Panah Atas / Bawah' },
    { action: 'Kembali, tutup, atau menu pengaturan', keys: ['Esc'], extra: '' }
  ],

  media: [
    {
      title: 'Stasiun Arunika',
      category: 'lingkungan',
      categoryLabel: 'Lingkungan',
      src: '/assets/images/stasiun.png',
      caption: 'Suasana sore di peron Stasiun Arunika dengan warga mudik dan obrolan lokal.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Adegan Pembuka di Kereta',
      category: 'gameplay',
      categoryLabel: 'Gameplay',
      src: '/assets/images/pembuka.png',
      caption: 'Raka Aditya tertidur di dalam kereta dalam perjalanan pulang kampung.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Mimpi Rumah di Atas Bukit',
      category: 'gameplay',
      categoryLabel: 'Gameplay',
      src: '/assets/images/mimpi.png',
      caption: 'Mimpi aneh tentang langit yang terlupakan dan sebuah rumah di atas bukit.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Stasiun Siang Hari',
      category: 'lingkungan',
      categoryLabel: 'Lingkungan',
      src: '/assets/images/siang.png',
      caption: 'Pencahayaan siang hari dan bayangan dinamis mengikuti jam di Kartu Raka.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Kios Malam Hari',
      category: 'lingkungan',
      categoryLabel: 'Lingkungan',
      src: '/assets/images/malam_kios.png',
      caption: 'Lampu kios menyala hangat saat Arunika memasuki malam hari.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Elus Kucing Stasiun',
      category: 'gameplay',
      categoryLabel: 'Gameplay',
      src: '/assets/images/kucing.png',
      caption: 'Raka mengelus kucing stasiun yang juga bisa mengejar tikus di peron.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Warung Roti A',
      category: 'gameplay',
      categoryLabel: 'Gameplay',
      src: '/assets/images/roti.png',
      caption: 'Kios Roti A (Rp5.000) di area Stasiun Arunika.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Warung Nasi Megono',
      category: 'gameplay',
      categoryLabel: 'Gameplay',
      src: '/assets/images/warung-megono.png',
      caption: 'Warung nasi megono (Rp8.000) khas pesisir.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Isi Tas Raka',
      category: 'gameplay',
      categoryLabel: 'Gameplay',
      src: '/assets/images/tas.png',
      caption: 'Tampilan inventory tas Raka berisi laptop, HP, bekal, dan dompet.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Desa Pendek Malam Hari',
      category: 'lingkungan',
      categoryLabel: 'Lingkungan',
      src: '/assets/images/desa6.png',
      caption: 'Suasana Desa Pendek sekitar pukul 20.00 lengkap dengan pos ronda dan pedagang.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Gang Kenanga — Dihadang',
      category: 'scene3',
      categoryLabel: 'Adegan 3',
      src: '/assets/images/10_dihadang.png',
      caption: 'Adegan 3 di Gang Kenanga: seorang mahasiswi dihalangi lima pemuda.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Gang Kenanga — Menolong Fillya',
      category: 'scene3',
      categoryLabel: 'Adegan 3',
      src: '/assets/images/21b_gandeng.png',
      caption: 'Raka menyenggol kaleng kosong untuk mengalihkan perhatian dan menggandeng Fillya ke warung.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    },
    {
      title: 'Reuni Bersama Fillya',
      category: 'scene3',
      categoryLabel: 'Adegan 3',
      src: '/assets/images/29_hmph.png',
      caption: 'Pertemuan kembali dengan Fillya, teman SMA Raka yang kuliah Matematika di UNIRU.',
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    }
  ],

  journal: [
    {
      slug: 'adegan-3-gang-kenanga',
      date: 'Milestone Terbaru',
      category: 'Devlog • Adegan 3',
      status: 'Verified / In Prototype',
      title: 'Pagi di SDN 1 Arunika & Pertemuan Tak Terduga di Gang Kenanga',
      summary: 'Implementasi rute pagi mengantar Adik ke gerbang SDN 1 Arunika, sistem antrean murid & pesepeda, serta adegan interaktif di Gang Kenanga bersama Fillya.',
      details: 'Adegan 3 memperkenalkan rutinitas pagi yang terstruktur: murid SD berjalan sesuai rencana langkah, pintu sekolah memasukkan anak satu per satu, sepeda melaju di lajurnya sendiri, dan pemain memegang kendali penuh saat menyenggol kaleng kosong di Gang Kenanga sebelum bereuni dengan Fillya (mahasiswi Matematika UNIRU).'
    },
    {
      slug: 'desa-pendek-siklus-malam',
      date: 'Dokumentasi Area',
      category: 'Sistem Dunia',
      status: 'Verified / In Prototype',
      title: 'Desa Pendek: Dari Ramainya Pukul 20.00 hingga Heningnya 23.00',
      summary: 'Merancang transisi suasana kampung halaman Raka dari pos ronda dan pedagang malam hingga pagi sarapan bersama Ibu dan Adik.',
      details: 'Di Desa Pendek, waktu bukan sekadar hiasan visual. Pukul 20.00 warga masih ramai bersama penjual gorengan, sate, cilok, dan Ibu Balqis. Lewat pukul 23.00 kampung menjadi sepi, anjing liar berkeliaran, dan Raka dapat berganti baju santai lalu tidur sampai pukul 06.00 pagi.'
    },
    {
      slug: 'fondasi-stasiun-arunika',
      date: 'Fondasi Prototipe',
      category: 'Behind the Scenes',
      status: 'Verified / In Prototype',
      title: 'Membangun Stasiun Arunika di Godot 4.8 & Aseprite',
      summary: 'Menghidupkan kota pesisir melalui pixel art Aseprite, musik original "Sore di Arunika", tas & HP Raka, serta bayangan dinamis.',
      details: 'Dibangun menggunakan Godot 4.8 dengan GDScript dan pengujian perilaku otomatis (headless test). Semua gambar pixel art dibuat di Aseprite, dipadukan dengan musik original "Sore di Arunika" dan rekaman suara kereta berlisensi terbuka dari Wikimedia Commons.'
    }
  ],

  hpContacts: [
    {
      id: 'ibu',
      avatar: 'IB',
      name: 'Ibu',
      preview: 'Wis tekan stasiun, Le?',
      messages: [
        { from: 'in', text: 'Le, wis tekan Stasiun Arunika durung?' },
        { from: 'out', text: 'Sampun, Bu. Baru bangun di peron, ini lagi mau jalan ke Desa Pendek.' },
        { from: 'in', text: 'Ati-ati dalane. Ojo lali mampir tuku roti yen luwe, Ibu wis masak neng omah.' }
      ],
      quickReply: 'Nggih Bu, sebentar lagi sampai rumah.'
    },
    {
      id: 'adik',
      avatar: 'AD',
      name: 'Adik',
      preview: 'Mas, titip gorengan po?',
      messages: [
        { from: 'in', text: 'Mas Raka, wis tekan stasiun? Titip gorengan po sate yo nek lewat pos ronda!' },
        { from: 'out', text: 'Siap, nanti Mas cek warunge masih buka apa nggak.' },
        { from: 'in', text: 'Asik! Ojo bengi-bengi pulange, mengko Ibu nggoleki.' }
      ],
      quickReply: 'Oke, besok pagi Mas antar ke SDN 1 Arunika juga.'
    },
    {
      id: 'fillya',
      avatar: 'FL',
      name: 'Fillya',
      preview: 'Eh, beneran Raka toh tadi?',
      messages: [
        { from: 'in', text: 'Eh, beneran Raka toh tadi di Gang Kenanga? Kaget banget sumpah.' },
        { from: 'out', text: 'Iya Fil, kebetulan habis nganter Adik ke SDN 1 Arunika. Kamu nggak apa-apa?' },
        { from: 'in', text: 'Aman kok, makasih ya kaleng kosongnya! Jadi sekarang anak Sains Data nih?' }
      ],
      quickReply: 'Iya, kamu juga keren sekarang di Matematika UNIRU!'
    },
    {
      id: 'matkul',
      avatar: 'MK',
      name: 'Grup Matkul',
      preview: 'Deadline revisi bab 2...',
      messages: [
        { from: 'in', text: 'Guys, jangan lupa revisi bab 2 dikumpul sebelum minggu depan ya.' },
        { from: 'in', text: 'Raka lagi mudik ke Arunika kayaknya, sinyalnya aman Rak?' },
        { from: 'out', text: 'Aman, baru nyampe stasiun nih. Nanti malam kucek dari laptop.' }
      ],
      quickReply: 'Siap, nanti malam aku push revisinya.'
    }
  ],

  bagItems: [
    {
      id: 'roti',
      label: 'Roti A • Rp5.000',
      title: 'Roti A (Rp5.000)',
      price: 5000,
      text: 'Roti hangat dari kios Stasiun Arunika. Cocok buat ganjal perut sebelum jalan kaki menuju Desa Pendek.'
    },
    {
      id: 'megono',
      label: 'Nasi Megono • Rp8.000',
      title: 'Nasi Megono (Rp8.000)',
      price: 8000,
      text: 'Nasi hangat dengan urap nangka muda khas pesisir. Aromanya langsung bikin sadar kalau Raka benar-benar sudah pulang.'
    },
    {
      id: 'kucing',
      label: 'Kucing Stasiun',
      title: 'Kucing Stasiun',
      price: 0,
      text: 'Kucing penghuni peron Stasiun Arunika. Bisa dielus, atau diamati saat sedang asyik mengejar tikus di dekat kios.'
    },
    {
      id: 'laptop',
      label: 'Laptop',
      title: 'Laptop Kuliah',
      price: 0,
      text: 'Tersimpan rapi di dalam tas Raka bersama tugas-tugas kuliah Sains Data yang terbawa sampai kampung halaman.'
    },
    {
      id: 'bekal',
      label: 'Bekal',
      title: 'Bekal Perjalanan',
      price: 0,
      text: 'Sisa bekal dari perjalanan kereta sebelum Raka tertidur dan bermimpi tentang rumah di atas bukit.'
    },
    {
      id: 'kartu',
      label: 'Kartu Jam',
      title: 'Kartu Jam Raka',
      price: 0,
      text: 'Penunjuk waktu yang mengatur ritme Arunika—dari cahaya siang, senja, kampung sepi lewat 23.00, hingga pagi mengantar Adik ke SDN 1 Arunika.'
    }
  ],

  // PRD 8.9 & 9.3: Interactive Story Preview (Experimental Website Feature — berdasarkan adegan terdokumentasi)
  storyPreviewNodes: {
    start: {
      sceneLabel: 'Adegan Pembuka • Kereta Menuju Arunika',
      image: '/assets/images/pembuka.png',
      text: 'Deru kereta pelan-pelan mereda. Di antara kantuk, bayangan langit yang aneh dan sebuah rumah di atas bukit masih tersisa di kepala Raka sebelum pengumuman Stasiun Arunika membangunkannya.',
      choices: [
        { label: 'Turun ke peron Stasiun Arunika', next: 'stasiun' },
        { label: 'Ingat sebentar mimpi rumah di bukit', next: 'mimpi' }
      ]
    },
    mimpi: {
      sceneLabel: 'Fragmen Mimpi • Rumah di Atas Bukit',
      image: '/assets/images/mimpi.png',
      text: 'Langitnya terasa terlalu dekat, dan rumah di atas bukit itu tampak akrab meski Raka belum tahu artinya. Suara pintu kereta terbuka menariknya kembali ke kenyataan.',
      choices: [
        { label: 'Langkahkan kaki ke peron Stasiun Arunika', next: 'stasiun' }
      ]
    },
    stasiun: {
      sceneLabel: 'Stasiun Arunika • Peron Pesisir',
      image: '/assets/images/stasiun.png',
      text: 'Udara pesisir yang hangat langsung menyambut. Warga mudik melintas dengan obrolan campur Indonesia–Jawa Pekalongan. Seekor kucing duduk dekat kios, sementara aroma Roti A dan nasi megono tercium dari warung.',
      choices: [
        { label: 'Elus kucing stasiun', next: 'kucing' },
        { label: 'Mampir jajan nasi megono (Rp8.000)', next: 'megono' },
        { label: 'Keluar stasiun menuju Desa Pendek', next: 'desa' }
      ]
    },
    kucing: {
      sceneLabel: 'Stasiun Arunika • Kucing Peron',
      image: '/assets/images/kucing.png',
      text: 'Kucing itu mendengkur pelan saat dielus, lalu melesat sebentar mengejar tikus di samping kios. Suasana stasiun terasa begitu hidup dan akrab.',
      choices: [
        { label: 'Mampir jajan nasi megono (Rp8.000)', next: 'megono' },
        { label: 'Lanjut berjalan ke Desa Pendek', next: 'desa' }
      ]
    },
    megono: {
      sceneLabel: 'Stasiun Arunika • Warung Nasi Megono',
      image: '/assets/images/warung-megono.png',
      text: 'Seporsi nasi megono hangat (Rp8.000) cukup mengganjal perut setelah perjalanan panjang. Sambil makan, Raka mengecek jam di kartunya—hari mulai beranjak malam.',
      choices: [
        { label: 'Lanjut pulang ke Desa Pendek', next: 'desa' }
      ]
    },
    desa: {
      sceneLabel: 'Desa Pendek • Pukul 20.00 WIB',
      image: '/assets/images/desa6.png',
      text: 'Lampu pos ronda dan gerobak gorengan, sate, serta cilok menerangi jalan kampung. Ibu dan Adik menunggu di rumah dua lantai. Untuk merasakan kelanjutannya, kamu bisa mencoba prototipe game ARUNIKA di Godot 4.8.',
      choices: [
        { label: 'Ulangi cuplikan dari awal', next: 'start' }
      ]
    }
  }
};
