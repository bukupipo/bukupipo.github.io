/* simpanan tanpa internet; VERSI dan INTI diisi saat situs dibangun */
const VERSI = '37ab074a4c', INTI = ["baca.html", "buku-0027515ad5.js", "pipo.png", "ikon180.png", "ikon192.png", "buku.webmanifest", "andika-latin-400-normal.woff2", "grandstander-latin-800-normal.woff2", "grandstander-latin-700-normal.woff2", "andika-latin-700-normal.woff2"], SUARA = ["isi-12beaa357f.bin", "g-id-03a2d24f41.bin", "g-en-6c75cb3c71.bin", "b-dunia-id-73d84021e5.bin", "b-dunia-en-f74b465807.bin", "b-kebun-id-1f88cb6c3d.bin", "b-kebun-en-92929ae81e.bin", "b-huruf-id-f361dbb4cc.bin", "b-huruf-en-5ad19fe7d2.bin", "b-angka-id-d657286aea.bin", "b-angka-en-0bacd35d8a.bin"];
self.addEventListener('install', e => { e.waitUntil(caches.open('inti-' + VERSI).then(c => c.addAll(INTI.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil((async () => { for (const n of await caches.keys()) if (n.startsWith('inti-') && n !== 'inti-' + VERSI) await caches.delete(n); const c = await caches.open('suara'); for (const r of await c.keys()) if (!SUARA.some(s => r.url.endsWith('/' + s))) await c.delete(r); await self.clients.claim(); })()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; const f = u.pathname.split('/').pop();
  if (SUARA.includes(f)) return e.respondWith(caches.open('suara').then(async c => { const a = await c.match(f); if (a) return a; const r = await fetch(e.request); if (r.ok) await c.put(f, r.clone()); return r; }));
  if (INTI.includes(f)) e.respondWith(caches.open('inti-' + VERSI).then(async c => await c.match(f) || fetch(e.request)));
});
