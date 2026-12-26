/* Bunyi, getar, dan layar tetap menyala. Semuanya pelengkap: kalau HP tidak mendukung, aplikasi tetap jalan. */
let audio: AudioContext | null = null;

/** Panggil saat tombol ditekan. Browser hanya mengizinkan bunyi setelah ada sentuhan. */
export function siapkanBunyi() {
  try {
    const sesi = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
    if (sesi) sesi.type = 'transient'; // iPhone: musik member hanya dipelankan sebentar
    audio ??= new AudioContext();
    if (audio.state !== 'running') audio.resume().catch(() => {});
  } catch {}
}

export function tandaSelesai() {
  try {
    navigator.vibrate?.([250, 120, 250]);
  } catch {}
  if (audio?.state !== 'running') return;
  [0, 0.22, 0.44].forEach((jeda, i) => {
    const t = audio!.currentTime + jeda,
      o = audio!.createOscillator(),
      g = audio!.createGain();
    o.frequency.value = i === 2 ? 1175 : 880;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.4, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g).connect(audio!.destination);
    o.start(t);
    o.stop(t + 0.2);
  });
}

/** Layar tetap menyala, paling lama 20 menit sejak dipanggil. Mengembalikan fungsi untuk melepasnya. */
export function layarNyala() {
  let kunci: WakeLockSentinel | null = null,
    lepas = false;
  const minta = async () => {
    if (lepas || document.visibilityState !== 'visible' || !navigator.wakeLock) return;
    try {
      const baru = await navigator.wakeLock.request('screen');
      if (lepas) baru.release().catch(() => {});
      else kunci = baru;
    } catch {}
  };
  const selesai = () => {
    lepas = true;
    clearTimeout(jam);
    document.removeEventListener('visibilitychange', minta);
    kunci?.release().catch(() => {});
  };
  const jam = setTimeout(selesai, 20 * 6e4);
  document.addEventListener('visibilitychange', minta);
  minta();
  return selesai;
}
