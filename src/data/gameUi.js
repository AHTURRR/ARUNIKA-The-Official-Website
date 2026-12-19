// Data khusus lapisan UI bergaya game (HUD, intro, tas, dialog warga).
// Semua teks diambil/diturunkan dari adegan prototipe yang sudah terdokumentasi.

export const AREAS = [
  { id: 'hero', label: 'Stasiun Arunika' },
  { id: 'playable-stage', label: 'Cuplikan Playable' },
  { id: 'tentang', label: 'Premis Cerita' },
  { id: 'dunia', label: 'Peta Dunia' },
  { id: 'karakter', label: 'Arsip Tokoh' },
  { id: 'gameplay', label: 'Cara Bermain' },
  { id: 'cuplikan-cerita', label: 'Cuplikan Cerita' },
  { id: 'trailer-reel', label: 'Trailer Sinematik' },
  { id: 'media', label: 'Galeri Media' },
  { id: 'jurnal', label: 'Jurnal Dev' },
  { id: 'unduh', label: 'Coba Prototipe' }
];

export const INTRO_LINES = [
  {
    image: '/assets/images/pembuka.png',
    text: 'Deru kereta pelan-pelan mereda. Raka tertidur dalam perjalanan pulang kampung...'
  },
  {
    image: '/assets/images/mimpi.png',
    text: 'Langitnya terasa terlalu dekat. Sebuah rumah di atas bukit tampak akrab, entah kenapa.'
  },
  {
    image: '/assets/images/siang.png',
    text: '"Kereta telah tiba di Stasiun Arunika." Raka terbangun di peron kota pesisir.'
  }
];

export const NPC_DIALOG = {
  siang: ['Panas pol yo dino iki.', 'Coba jalan-jalan dulu.', 'Roti A cuma Rp5.000, Mas!'],
  sore: ['Sore-sore enake mangan megono.', 'Keretane wis teko, Mas.', 'Coba jalan-jalan dulu.'],
  malam: ['Kios-e isih buka, Mas.', 'Wis bengi, ati-ati neng dalan.', 'Lewat jam 23.00 kampung sepi.']
};

export const INVENTORY = [
  {
    id: 'laptop',
    icon: '💻',
    name: 'Laptop',
    text: 'Temen ngerjain tugas di kos. Baterainya sekarat.',
    use: 'Nanti malam saja buka revisi bab 2. Baterainya keburu habis.'
  },
  {
    id: 'hp',
    icon: '📱',
    name: 'HP',
    text: 'Penuh chat dari keluarga, teman, kelompok, sampai grup mata kuliah.',
    use: 'Membuka HP Raka...',
    action: 'phone'
  },
  {
    id: 'bekal',
    icon: '🍱',
    name: 'Bekal',
    text: 'Sisa bekal dari perjalanan kereta sebelum Raka tertidur.',
    use: 'Masih kenyang. Simpan dulu buat nanti.'
  },
  {
    id: 'dompet',
    icon: '👛',
    name: 'Dompet',
    text: 'Isinya Rp500.000. Cukup buat jajan Roti A dan nasi megono.',
    use: 'Rp500.000. Aman buat jajan di stasiun.'
  },
  {
    id: 'kartu',
    icon: '🕐',
    name: 'Kartu Jam',
    text: 'Penunjuk waktu yang mengatur ritme Arunika—siang, senja, hingga malam.',
    use: 'Waktu di Arunika bergeser...',
    action: 'time'
  },
  {
    id: 'baju',
    icon: '👕',
    name: 'Baju Santai',
    text: 'Buat ganti setelah sampai rumah di Desa Pendek.',
    use: 'Nanti saja gantinya, kalau sudah sampai rumah.'
  }
];
