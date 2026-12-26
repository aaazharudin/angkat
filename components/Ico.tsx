const ICO = {
  beranda: 'M3 11 12 4l9 7v9h-6v-6H9v6H3z',
  latihan: 'M4 9v6M7 6v12M17 6v12M20 9v6M7 12h10',
  program: 'M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1',
  riwayat: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
  hati: 'M12 20S4 15 4 9.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.5C20 15 12 20 12 20z',
  balik: 'M15 5l-7 7 7 7',
  cek: 'M5 13l5 5 9-11',
  main: 'M8 5l11 7-11 7z',
  jeda: 'M8 5v14M16 5v14',
  hapus: 'M6 6l12 12M18 6 6 18',
  naik: 'M12 19V5M6 11l6-6 6 6',
  cari: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  tambah: 'M12 5v14M5 12h14',
  kurang: 'M5 12h14',
  orang: 'M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5 20c0-4 3-6 7-6s7 2 7 6',
};
export type NamaIkon = keyof typeof ICO;
export const Ico = ({ n }: { n: NamaIkon }) => (
  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
    <path d={ICO[n]} />
  </svg>
);
