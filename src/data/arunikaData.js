export const ARUNIKA_DATA = {
  game: {
    projectName: 'ARUNIKA',
    title: 'Langit Yang Terlupakan',
    subtitle: 'The Forgotten Sky',
    tagline: 'Some stories are never truly forgotten.',
    studio: 'Metriks Studio × Nezzy Garage',
    genre: '2D Side-Scrolling Narrative Adventure',
    visualStyle: 'Pixel Art (Aseprite • PixelLab)',
    atmosphere: 'Misteri, Realisme Magis, Psikologis',
    engine: 'Godot 4.8',
    platform: 'Windows',
    developmentStatus: 'In Development (Commit 2cc180d)',
    repoUrl: 'https://github.com/NezzyGremory/ARUNIKA',
    issuesUrl: 'https://github.com/NezzyGremory/ARUNIKA/issues'
  },

  timeModes: {
    siang: {
      label: 'Siang',
      clock: '10:15',
      heroImg: '/assets/images/readme/sawah.png',
      heroAlt: 'Persawahan pagi di Arunika dalam gaya pixel art'
    },
    sore: {
      label: 'Sore',
      clock: '17:15',
      heroImg: '/assets/images/readme/senja.png',
      heroAlt: 'Alun-alun Arunika di waktu senja'
    },
    malam: {
      label: 'Malam',
      clock: '21:30',
      heroImg: '/assets/images/readme/kota_hujan.png',
      heroAlt: 'Pusat kota Arunika saat hujan malam hari'
    }
  },

  locations: [
    {
      slug: 'stasiun-arunika',
      name: 'Stasiun Arunika',
      status: 'Verified / In Build',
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
      name: 'Desa Pendek',
      status: 'Verified / In Build',
      spoilerLevel: 'none',
      shortDescription: 'Kampung halaman Raka dengan pos ronda, pedagang malam, dan rumah dua lantai keluarga.',
      fullDescription: 'Keluar dari stasiun sekitar pukul 20.00 malam, Raka menyusuri pos ronda, penjual gorengan, sate, dan cilok, menyapa Ibu Balqis, lalu pulang ke rumah dua lantai bersama Ibu dan Adik. Setelah pukul 23.00 kampung menjadi sepi hingga pagi tiba untuk sarapan bersama.',
      image: '/assets/images/readme/desa.png',
      imageAlt: 'Suasana Desa Pendek di Arunika',
      characters: ['Raka Aditya', 'Ibu', 'Adik', 'Ibu Balqis'],
      activities: [
        'Menyusuri pos ronda, penjual gorengan, sate, dan cilok',
        'Merasakan transisi kampung dari ramai pukul 20.00 hingga hening lewat 23.00',
        'Berganti baju santai, tidur hingga pukul 06.00, dan sarapan bersama keluarga'
      ]
    },
    {
      slug: 'gang-kenanga',
      name: 'SDN 1 & Gang Kenanga',
      status: 'Verified / In Build',
      spoilerLevel: 'mild',
      shortDescription: 'Pagi mengantar Adik ke gerbang sekolah dan pertemuan tak terduga di Gang Kenanga.',
      fullDescription: 'Pagi berikutnya, Raka mengantar Adik sampai gerbang SDN 1 Arunika di tengah suasana murid SD dan pesepeda. Saat melewati Gang Kenanga, Raka membantu seorang mahasiswi yang jalannya dihalangi lima pemuda dengan menyenggol kaleng kosong—dan menyadari ia adalah Fillya, teman sekelasnya waktu SMA.',
      image: '/assets/images/10_dihadang.png',
      imageAlt: 'Adegan di Gang Kenanga pada pagi hari',
      characters: ['Raka Aditya', 'Adik', 'Fillya'],
      activities: [
        'Mengantar Adik ke gerbang SDN 1 Arunika di pagi hari',
        'Adegan interaktif menyenggol kaleng kosong di Gang Kenanga',
        'Reuni tak terduga bersama Fillya di warung'
      ]
    },
    {
      slug: 'kota-kampus',
      name: 'UNIRU, Pasar & Pusat Kota',
      status: 'Verified / In Build',
      spoilerLevel: 'none',
      shortDescription: 'Area perkotaan Arunika: Universitas Arunika, Pasar Arunika, Alun-alun senja, dan pusat kota hujan.',
      fullDescription: 'Wilayah kota pesisir yang luas dan hidup—meliputi kampus Universitas Arunika (UNIRU), Pasar Arunika (batik, kuliner, sanggar), Alun-alun di waktu senja, hingga pusat kota dengan efek cuaca dinamis dari mendung, gerimis, hujan deras, sampai genangan air yang tumbuh.',
      image: '/assets/images/readme/kampus.png',
      imageAlt: 'Universitas Arunika dalam gaya pixel art',
      characters: ['Raka Aditya', 'Fillya', 'Warga & Mahasiswa UNIRU'],
      activities: [
        'Menjelajahi kampus UNIRU, Pasar Arunika, dan Alun-alun',
        'Merasakan perubahan cuaca: mendung, gerimis, hujan deras, dan genangan',
        'Bisa dikelilingi kembali secara bebas lewat mode Jelajah Bebas (Peta M)'
      ]
    },
    {
      slug: 'sawah-gunung',
      name: 'Persawahan & Jalur Gunung',
      status: 'Verified / In Build',
      spoilerLevel: 'none',
      shortDescription: 'Perjalanan Raka meninggalkan keseharian kampung menuju persawahan pagi dan jalur gunung.',
      fullDescription: 'Dari hari-hari biasa di kampung, langkah Raka membawanya melewati hamparan persawahan pagi yang tenang dan menanjak menuju jalur gunung—perbatasan antara dunia keseharian Arunika dan misteri yang menunggunya.',
      image: '/assets/images/readme/gunung.png',
      imageAlt: 'Jalur gunung di Arunika',
      characters: ['Raka Aditya'],
      activities: [
        'Menyusuri lanskap persawahan pagi dan jalur pendakian gunung',
        'Menikmati pencahayaan dinamis dan atmosfer realisme magis'
      ]
    },
    {
      slug: 'hutan-kastil',
      name: 'Hutan Fantasi & Kastil',
      status: 'Verified / In Build',
      spoilerLevel: 'mild',
      shortDescription: 'Hutan yang tidak seharusnya ada, reruntuhan kastil, langit merah, dan pertarungan melawan Murkala.',
      fullDescription: 'Bagian klimaks perjalanan Raka yang bernuansa misteri dan psikologis: memasuki hutan fantasi yang tidak seharusnya ada, menapak reruntuhan kastil di bawah langit merah, hingga menghadapi Murkala dalam pertarungan real-time menggunakan tebas, tangkis, guling, dan Jurus Gerbang Emas.',
      image: '/assets/images/readme/kastil.png',
      imageAlt: 'Reruntuhan kastil di bawah langit merah',
      characters: ['Raka Aditya', 'Murkala'],
      activities: [
        'Menjelajahi hutan fantasi dan reruntuhan kastil di bawah langit merah',
        'Pertarungan real-time melawan Murkala (tebas, tangkis, guling)',
        'Mengeluarkan Jurus Gerbang Emas saat bar penuh'
      ]
    }
  ],

  characters: [
    {
      name: 'Raka Aditya',
      role: 'Protagonis Utama',
      verificationStatus: 'Verified / In Build',
      spoilerLevel: 'none',
      portrait: '/assets/images/pembuka.png',
      shortBio: 'Mahasiswa Sains Data yang pulang kampung ke Arunika naik kereta. Dari hari-hari biasa di kampung, jalannya membawanya ke gunung, hutan yang tidak seharusnya ada, hingga ke bawah langit merah.',
      locations: ['Stasiun Arunika', 'Desa Pendek', 'UNIRU', 'Kastil'],
      relationships: ['Putra Ibu & Kakak dari Adik', 'Teman sekelas SMA Fillya']
    },
    {
      name: 'Ibu & Adik',
      role: 'Keluarga Raka',
      verificationStatus: 'Verified / In Build',
      spoilerLevel: 'none',
      portrait: '/assets/images/readme/desa.png',
      shortBio: 'Menyambut kepulangan Raka di rumah dua lantai Desa Pendek. Pagi harinya mereka sarapan bersama sebelum Raka mengantar Adik ke gerbang SDN 1 Arunika.',
      locations: ['Desa Pendek', 'SDN 1 Arunika'],
      relationships: ['Keluarga inti Raka Aditya']
    },
    {
      name: 'Fillya',
      role: 'Teman SMA Raka',
      verificationStatus: 'Verified / In Build',
      spoilerLevel: 'mild',
      portrait: '/assets/images/29_hmph.png',
      shortBio: 'Mahasiswi jurusan Matematika di Universitas Arunika (UNIRU). Ditemui kembali secara tak terduga di Gang Kenanga setelah Raka membantunya lolos dari hadangan lima pemuda.',
      locations: ['Gang Kenanga', 'Universitas Arunika'],
      relationships: ['Teman sekelas SMA Raka Aditya']
    },
    {
      name: 'Murkala',
      role: 'Sosok di Reruntuhan Kastil',
      verificationStatus: 'Verified / In Build',
      spoilerLevel: 'mild',
      portrait: '/assets/images/readme/murkala.png',
      shortBio: 'Sosok misterius yang dihadapi Raka di bawah langit merah dalam pertarungan real-time yang mengandalkan timing tebas, tangkis, guling, dan Jurus Gerbang Emas.',
      locations: ['Reruntuhan Kastil'],
      relationships: ['Lawan utama di klimaks cerita']
    }
  ],

  gameplayMechanics: [
    {
      title: 'Jelajah Arunika',
      desc: 'Menjelajahi stasiun, desa, sekolah, kampus UNIRU, pasar, alun-alun, pusat kota, persawahan, gunung, hingga hutan fantasi dan reruntuhan kastil.'
    },
    {
      title: 'Cerita & Percakapan Lokal',
      desc: 'Berinteraksi dengan warga, keluarga, dan teman melalui dialog khas Indonesia–Jawa Pekalongan ("nyong") yang hidup di setiap sudut kota.'
    },
    {
      title: 'Waktu & Cuaca Dinamis',
      desc: 'Siklus pagi sampai malam dipadukan dengan cuaca mendung, gerimis, hujan deras, serta genangan air yang tumbuh secara dinamis.'
    },
    {
      title: 'Pertarungan Real-Time',
      desc: 'Mekanik tebas, tangkis, guling, dan Jurus Gerbang Emas yang mengandalkan ketepatan timing saat menghadapi ancaman di kastil.'
    },
    {
      title: 'Tas, Jajan & HP Raka',
      desc: 'Jajan Roti A (Rp5.000) dan nasi megono (Rp8.000), membuka tas berisi barang bawaan, serta mengecek chat keluarga dan teman di HP Raka.'
    },
    {
      title: 'Jelajah Bebas & Peta (M)',
      desc: 'Setelah cerita tamat, seluruh dunia Arunika tetap bisa dikelilingi dengan bebas tanpa misi menggunakan fitur peta.'
    }
  ],

  controls: [
    { action: 'Jalan', keys: ['A', 'D'], extra: 'atau Panah Kiri / Kanan' },
    { action: 'Lari', keys: ['Shift'], extra: 'tahan' },
    { action: 'Lompat', keys: ['Space'], extra: '' },
    { action: 'Bicara, periksa, pakai', keys: ['E'], extra: '' },
    { action: 'Lanjutkan dialog', keys: ['Space', 'Enter', 'E'], extra: '' },
    { action: 'Tas (Inventory)', keys: ['I', 'Tab'], extra: '' },
    { action: 'Tebas (saat bertarung)', keys: ['J', 'Klik Kanan'], extra: '' },
    { action: 'Tangkis', keys: ['K', 'Klik Kiri'], extra: 'tahan' },
    { action: 'Guling (Dodge)', keys: ['Alt + Arah'], extra: '' },
    { action: 'Jurus (bar penuh)', keys: ['Q', 'Klik Tengah'], extra: '' },
    { action: 'Peta (Jelajah Bebas)', keys: ['M'], extra: '' },
    { action: 'Menu / kembali / lewati', keys: ['Esc'], extra: '' }
  ],

  media: [
    {
      title: 'Persawahan Pagi',
      category: 'alam',
      categoryLabel: 'Alam & Misteri',
      src: '/assets/images/readme/sawah.png',
      caption: 'Hamparan persawahan pagi di Arunika dalam gaya pixel art.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Desa Pendek',
      category: 'kota',
      categoryLabel: 'Kota & Desa',
      src: '/assets/images/readme/desa.png',
      caption: 'Suasana Desa Pendek, kampung halaman Raka Aditya.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Universitas Arunika',
      category: 'kota',
      categoryLabel: 'Kota & Desa',
      src: '/assets/images/readme/kampus.png',
      caption: 'Area kampus Universitas Arunika (UNIRU).',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Pusat Kota Saat Hujan',
      category: 'kota',
      categoryLabel: 'Kota & Desa',
      src: '/assets/images/readme/kota_hujan.png',
      caption: 'Efek hujan deras dan genangan air yang tumbuh di pusat kota Arunika.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Alun-Alun Senja',
      category: 'kota',
      categoryLabel: 'Kota & Desa',
      src: '/assets/images/readme/senja.png',
      caption: 'Cahaya senja keemasan di Alun-alun Arunika.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Jalur Gunung',
      category: 'alam',
      categoryLabel: 'Alam & Misteri',
      src: '/assets/images/readme/gunung.png',
      caption: 'Perjalanan Raka menapaki jalur gunung menuju sisi misterius Arunika.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Hutan Fantasi',
      category: 'alam',
      categoryLabel: 'Alam & Misteri',
      src: '/assets/images/readme/hutan.png',
      caption: 'Hutan yang tidak seharusnya ada — perpaduan realisme magis dan misteri.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Reruntuhan Kastil',
      category: 'alam',
      categoryLabel: 'Alam & Misteri',
      src: '/assets/images/readme/kastil.png',
      caption: 'Reruntuhan kastil di bawah langit merah.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Murkala',
      category: 'aksi',
      categoryLabel: 'Pertarungan',
      src: '/assets/images/readme/murkala.png',
      caption: 'Pertarungan real-time menghadapi Murkala di reruntuhan kastil.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Jurus Gerbang Emas',
      category: 'aksi',
      categoryLabel: 'Pertarungan',
      src: '/assets/images/readme/jurus.png',
      caption: 'Jurus Gerbang Emas yang diaktifkan dengan tombol Q saat bar penuh.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Stasiun Arunika',
      category: 'kota',
      categoryLabel: 'Kota & Desa',
      src: '/assets/images/stasiun.png',
      caption: 'Peron Stasiun Arunika yang hangat dengan warga mudik dan obrolan lokal.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Elus Kucing Stasiun',
      category: 'gameplay',
      categoryLabel: 'Gameplay',
      src: '/assets/images/kucing.png',
      caption: 'Interaksi mengelus kucing penghuni peron Stasiun Arunika.',
      credit: '© Metriks Studio × Nezzy Garage'
    },
    {
      title: 'Gang Kenanga — Menolong Fillya',
      category: 'gameplay',
      categoryLabel: 'Gameplay',
      src: '/assets/images/21b_gandeng.png',
      caption: 'Adegan 3: Raka mengalihkan perhatian dan menggandeng Fillya ke warung.',
      credit: '© Metriks Studio × Nezzy Garage'
    }
  ],

  journal: [
    {
      slug: 'update-2cc180d-ekspansi-dunia',
      date: '18 Des 2026 • 2cc180d',
      category: 'Update Besar',
      status: 'Verified / In Build',
      title: 'Ekspansi Penuh Dunia Arunika, Cuaca Dinamis & Pertarungan Real-Time',
      summary: 'Menghadirkan UNIRU, Pasar Arunika, Alun-alun, Pusat Kota Hujan, Persawahan, Gunung, Hutan Fantasi, Kastil & Murkala, sistem pertarungan real-time, serta mode Jelajah Bebas.',
      details: 'Pembaruan commit 2cc180d dari Metriks Studio × Nezzy Garage memperluas ARUNIKA secara menyeluruh: mulai dari sistem cuaca (mendung, gerimis, hujan deras, genangan tumbuh), pertarungan real-time berbasis timing (tebas, tangkis, guling, dan Jurus Gerbang Emas), mode Jelajah Bebas dengan Peta (M) setelah tamat, hingga Dev Mode (F9) pada build debug untuk uji area, misi, waktu, dan cuaca.'
    },
    {
      slug: 'adegan-3-gang-kenanga',
      date: '14 Des 2026 • 3875834',
      category: 'Devlog • Adegan 3',
      status: 'Verified / In Build',
      title: 'Pagi di SDN 1 Arunika & Pertemuan Tak Terduga di Gang Kenanga',
      summary: 'Implementasi rute pagi mengantar Adik ke gerbang SDN 1 Arunika, sistem antrean murid & pesepeda, serta adegan interaktif di Gang Kenanga bersama Fillya.',
      details: 'Adegan 3 memperkenalkan rutinitas pagi yang terstruktur: murid SD berjalan sesuai rencana langkah, pintu sekolah memasukkan anak satu per satu, sepeda melaju di lajurnya sendiri, dan pemain memegang kendali penuh saat menyenggol kaleng kosong di Gang Kenanga sebelum bereuni dengan Fillya (mahasiswi Matematika UNIRU).'
    },
    {
      slug: 'fondasi-stasiun-desa',
      date: '12–13 Des 2026',
      category: 'Fondasi Proyek',
      status: 'Verified / In Build',
      title: 'Stasiun Arunika, Desa Pendek & Sistem Waktu Kartu Raka',
      summary: 'Membangun fondasi kota pesisir di Godot 4.8 dengan pixel art Aseprite, musik "Sore di Arunika", tas & HP Raka, serta pengujian perilaku headless.',
      details: 'Fondasi ARUNIKA dibangun dengan Godot 4.8 (GDScript) dan skrip pengujian perilaku otomatis (.\\tests\\run_tests.ps1). Seluruh cahaya, bayangan, lampu kios, dan rutinitas warga mengikuti jam di Kartu Raka.'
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
      label: 'Kartu Jam & Peta',
      title: 'Kartu Jam Raka',
      price: 0,
      text: 'Mengatur ritme waktu dan cuaca Arunika—serta Peta (tombol M) untuk menjelajah bebas setelah cerita tamat.'
    }
  ],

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
      sceneLabel: 'Desa Pendek • Awal Perjalanan Lebih Jauh',
      image: '/assets/images/readme/desa.png',
      text: 'Dari hangatnya Desa Pendek dan hari-hari biasa di kampung, perjalanan Raka kelak membawanya melewati sawah, gunung, hutan yang tidak seharusnya ada, hingga ke bawah langit merah. Jalankan game ARUNIKA di Godot 4.8 untuk mengalaminya langsung.',
      choices: [
        { label: 'Ulangi cuplikan dari awal', next: 'start' }
      ]
    }
  }
};
