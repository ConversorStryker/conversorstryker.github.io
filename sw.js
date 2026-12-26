// sin conexión: la app y sus fotos quedan guardadas; cada versión nueva cambia el nombre de la caché.
// Fotos, letra e iconos salen de la caché al momento; la página busca la versión nueva pero, si la red tarda más de 3 s
// (quirófano, sótano, poca cobertura), abre la guardada.
// GitHub Pages deja reutilizar la página 10 min: aquí se pide siempre a la red (reload / no-cache) para no quedarse en la vieja.
const C = 'conversor-1.43', A = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "fonts/instrument-sans.woff2", "img/ax-AR-1927BCF.jpg", "img/alphavent.jpg", "img/ax-AR-2324BCC.jpg", "img/avk.jpg", "img/ax-AR-1920SF.jpg", "img/ax-AR-1926BC.jpg", "img/knotilus.jpg", "img/ax-AR-3600.jpg", "img/iconix.jpg", "img/ax-AR-3636.jpg", "img/ax-AR-1934BCF-2.jpg", "img/nanotack.jpg", "img/ax-AR-1938PS.jpg", "img/cinchlock.jpg", "img/ax-AR-1555BC.jpg", "img/omega.jpg", "img/ax-AR-1662BC-7.jpg", "img/ax-AR-2260.jpg", "img/ax-AR-8999.jpg", "img/versipass.jpg", "img/ax-AR-6530.jpg", "img/drilok.jpg", "img/ax-AR-6592-08-40.jpg", "img/gateway.jpg", "img/ax-AR-1588RT.jpg", "img/procinch.jpg", "img/ax-AR-1588TB.jpg", "img/ax-AR-1204AF-90.jpg", "img/versitomic.jpg", "img/ax-AR-4020C-08.jpg", "img/biosteon.jpg", "img/ax-AR-12990.jpg", "img/ax-AR-4570.jpg", "img/air.jpg", "img/ax-AR-7900.jpg", "img/sharpshooter.jpg", "img/ax-AR-7201.jpg", "img/xbraid.jpg", "img/ax-AR-7237.jpg", "img/ax-AR-7235.jpg"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(A.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
const red = (q, o) => fetch(q, o).then((r) => { if (r.ok) { const c = r.clone(); caches.open(C).then((k) => k.put(q, c)); } return r; });
self.addEventListener('fetch', (e) => { const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/(img|fonts)\/|\.png$/.test(u.pathname)) { e.respondWith(caches.match(q).then((g) => g || red(q))); return; }
  e.respondWith(new Promise((ok) => {
    let listo = false; const da = (r) => { if (!listo && r) { listo = true; ok(r); } };
    const guardada = () => caches.match(q, { ignoreSearch: true });
    const t = setTimeout(() => guardada().then(da), 3000);
    red(q.url, { cache: 'no-cache' }).then((r) => { clearTimeout(t); da(r); }, () => { clearTimeout(t); guardada().then((g) => da(g || Response.error())); });
  })); });
