// เก็บหน้าเกมไว้ในเครื่องให้เปิดออฟไลน์ได้ ส่วนแพ็กโมเดล client/assets.ts เก็บเอง
const SHELL = 'take-a-pee-shell-dcc53d34', FILES = ["./","icon.svg","icon-192.png","icon-512.png","icon-maskable.png","apple-touch-icon.png","site.webmanifest","assets/index-CULjhjN9.css","assets/index-CYROwgGS.js","assets/logo-B_EVUQ-L.svg","assets/mitr-latin-400-normal-CwbkLQ4a.woff2","assets/mitr-latin-500-normal-BmClOow2.woff2","assets/mitr-latin-600-normal-kSdUWQ3Q.woff2","assets/mitr-latin-700-normal-ChTVkFRU.woff2","assets/mitr-thai-400-normal-CXWaAdVj.woff2","assets/mitr-thai-500-normal-CVdBrEVH.woff2","assets/mitr-thai-600-normal-DFYMNGrH.woff2","assets/mitr-thai-700-normal-DydbJCoG.woff2"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('take-a-pee-shell-') && k !== SHELL).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  // หน้าเกมเอาของใหม่ก่อนเสมอ ออฟไลน์ค่อยใช้ที่เก็บไว้
  if (r.mode === 'navigate') e.respondWith(fetch(r).catch(async () => (await caches.match('./', { cacheName: SHELL })) ?? Response.error()));
  else e.respondWith(caches.match(r, { cacheName: SHELL, ignoreSearch: true }).then((hit) => hit ?? fetch(r)));
});
