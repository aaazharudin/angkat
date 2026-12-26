/* Teks dan pengaturan tetap. Tidak memuat katalog, jadi aman dipakai di semua halaman. */
export type Satuan = 'rep' | 'dtk' | 'mnt';
export type Gerakan = {
  id: string;
  name: string;
  /** bagian tubuh */ r: string;
  /** alat */ a: string;
  u: Satuan;
  /** [nomor otot, porsi kerja 0-1] */ m: [number, number][];
  /** [id, letak, nama kesalahan] */ x: [string, string, string][];
  /** nomor paket data 3D */ sh: number | string;
  /** urutan di katalog dan lembar gambar */ n: number;
};

/* Bagian tubuh: [nama, gerakan untuk gambarnya] */
export const R: Record<string, [string, string]> = {
  kaki: ['Kaki & bokong', 'barbell-squat'],
  dada: ['Dada', 'dumbbell-bench-press'],
  punggung: ['Punggung', 'pull-ups'],
  bahu: ['Bahu', 'dumbbell-lateral-raise'],
  lengan: ['Lengan', 'barbell-curl'],
  perut: ['Perut', 'crunches'],
  tenaga: ['Tenaga & lompat', 'kettlebell-turkish-get-up'],
  kardio: ['Kardio', 'assault-bike'],
  mobilitas: ['Mobilitas', 'worlds-greatest-stretch'],
};
export const ALAT: Record<string, string> = {
  bebas: 'Berat badan',
  mesin: 'Mesin',
  dumbel: 'Dumbel',
  barbel: 'Barbel',
  kabel: 'Kabel',
  kettlebell: 'Kettlebell',
  band: 'Band',
  tali: 'Tali suspensi',
  smith: 'Smith machine',
  kardio: 'Alat kardio',
  palang: 'Palang & dip',
  lain: 'Lainnya',
};
export const OTOT = [
  'Paha depan',
  'Bokong',
  'Paha belakang',
  'Paha dalam',
  'Pinggul luar',
  'Betis',
  'Tulang kering',
  'Pinggul depan',
  'Dada',
  'Sayap (lats)',
  'Punggung atas',
  'Punggung bawah',
  'Trapezius',
  'Bahu depan',
  'Bahu samping',
  'Bahu belakang',
  'Biseps',
  'Triseps',
  'Lengan bawah',
  'Perut',
  'Perut samping',
  'Leher',
];
export const UNIT: Record<Satuan, string> = { rep: 'repetisi', dtk: 'detik', mnt: 'menit' };
/** Target latihan per minggu */
export const TARGET = 3;
/* Contoh benar dan salah di beranda: [gerakan, nama singkat] */
export const CONTOH: [string, string][] = [
  ['barbell-squat', 'Squat'],
  ['dumbbell-curl', 'Dumbbell curl'],
  ['barbell-deadlift', 'Deadlift'],
  ['lat-pulldown', 'Lat pulldown'],
  ['barbell-bent-over-row', 'Barbell row'],
  ['front-plank-on-elbows', 'Plank'],
];
/* Program siap pakai: [nama, gerakan, set, repetisi, gambar, penjelasan] */
export const PAKET: [string, string, number, number, string, string][] = [
  [
    'Baru mulai nge-gym',
    'machine-leg-press machine-chest-press lat-pulldown seated-leg-curl selectorized-overhead-press-machine machine-seated-cable-row',
    2,
    12,
    'machine-chest-press',
    'Enam alat yang gampang dipakai, melatih seluruh badan.',
  ],
  [
    'Dada, bahu & triseps',
    'barbell-bench-press dumbbell-incline-bench-press dumbbell-seated-overhead-press dumbbell-lateral-raise cable-rope-pushdown',
    3,
    10,
    'barbell-bench-press',
    'Push day: semua gerakan mendorong dalam satu sesi.',
  ],
  [
    'Punggung & biseps',
    'lat-pulldown barbell-bent-over-row machine-seated-cable-row cable-rope-face-pulls dumbbell-curl',
    3,
    10,
    'lat-pulldown',
    'Pull day: semua gerakan menarik dalam satu sesi.',
  ],
  [
    'Paha, bokong & betis',
    'barbell-squat barbell-romanian-deadlift machine-leg-press seated-leg-curl standing-calf-raise-machine',
    3,
    10,
    'barbell-squat',
    'Leg day lengkap, dari squat sampai betis.',
  ],
  [
    'Latihan di rumah',
    'bodyweight-squat bodyweight-knee-push-ups glute-bridge bodyweight-reverse-lunge front-plank-on-elbows dead-bug',
    3,
    12,
    'bodyweight-knee-push-ups',
    'Tanpa alat. Cukup badan dan sedikit ruang kosong.',
  ],
  [
    'Pemanasan & peregangan',
    'cat-camel worlds-greatest-stretch open-book-rotation half-kneeling-hip-flexor-rock seated-shoulder-rolls-scapular-retraction',
    1,
    30,
    'worlds-greatest-stretch',
    'Lemaskan punggung, pinggul, dan bahu sebelum latihan.',
  ],
];
/* Panduan tertulis: [atur alat, lakukan] */
export const PANDUAN: Record<string, [string[], string[]]> = {
  'machine-leg-press': [
    [
      'Atur sandaran sampai punggung dan pinggul menempel penuh.',
      'Taruh kaki selebar bahu di tengah papan.',
      'Cari letak pengaman sebelum menambah beban.',
    ],
    [
      'Lepas pengaman, lalu turunkan papan 2–3 detik.',
      'Berhenti sebelum pinggul terangkat.',
      'Dorong dengan seluruh telapak sambil buang napas.',
    ],
  ],
  'lat-pulldown': [
    [
      'Atur bantalan sampai paha tertahan dan kaki rata di lantai.',
      'Pegang bar sedikit lebih lebar dari bahu.',
    ],
    [
      'Turunkan bahu, lalu tarik siku ke bawah.',
      'Bawa bar ke dada atas sambil buang napas.',
      'Naikkan perlahan sampai lengan hampir lurus.',
    ],
  ],
  'machine-chest-press': [
    ['Atur kursi sampai pegangan sejajar tengah dada.', 'Rapatkan punggung dan kepala ke sandaran.'],
    [
      'Jaga dada terbuka dan bahu di belakang.',
      'Dorong pegangan sambil buang napas.',
      'Kembali perlahan sampai dada meregang nyaman.',
    ],
  ],
  'machine-seated-cable-row': [
    [
      'Taruh kaki di pijakan dengan lutut sedikit ditekuk.',
      'Duduk tegak dengan kabel tegang saat lengan lurus.',
    ],
    [
      'Tarik siku ke belakang dekat badan.',
      'Rapatkan tulang belikat sebentar.',
      'Luruskan lengan perlahan tanpa membungkuk.',
    ],
  ],
  'selectorized-overhead-press-machine': [
    ['Atur kursi sampai pegangan kira-kira setinggi bahu.', 'Rapatkan punggung ke sandaran.'],
    [
      'Kencangkan perut dan rilekskan leher.',
      'Dorong ke atas sambil buang napas.',
      'Turunkan perlahan sampai setinggi bahu.',
    ],
  ],
  'machine-leg-extension': [
    ['Sejajarkan lutut dengan poros putar alat.', 'Atur bantalan tepat di atas pergelangan kaki.'],
    ['Luruskan kaki perlahan sambil buang napas.', 'Tahan satu detik di atas.', 'Turunkan 2–3 detik.'],
  ],
  'seated-leg-curl': [
    ['Sejajarkan lutut dengan poros putar alat.', 'Turunkan penahan paha sampai pas, tidak menjepit.'],
    [
      'Tarik tumit ke bawah kursi sambil buang napas.',
      'Tahan satu detik.',
      'Kembali perlahan sampai kaki hampir lurus.',
    ],
  ],
};
