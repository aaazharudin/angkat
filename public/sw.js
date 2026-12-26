/* Model, gambar, dan kode yang pernah dibuka disimpan di HP. Halaman selalu dicoba dari internet dulu.
   Naikkan angka VERSI kalau isi public/data atau public/gambar berubah. */
const VERSI = 'angkat-1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(VERSI).then(c => c.addAll(['/', '/latihan', '/program', '/sesi', '/riwayat']))) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const simpan = res => { if (res.ok && res.status === 200) { const s = res.clone(); e.waitUntil(caches.open(VERSI).then(c => c.put(r, s)).catch(() => { })) } return res };
  if (/^\/(_next\/static|data|gambar)\//.test(u.pathname)) e.respondWith(caches.match(r).then(x => x || fetch(r).then(simpan)));
  else e.respondWith(fetch(r).then(simpan).catch(async () => (await caches.match(r, { ignoreSearch: true })) || Response.error()));
});
