const CACHE='lunar-base-v0.1.2';
const ASSETS=["./assets/BitmapFont-OWrmCIu7.js","./assets/CanvasPool-pDR6Z-J9.js","./assets/CanvasRenderer-CrhohZuj.js","./assets/Filter-BLSgPwN_.js","./assets/RenderTargetSystem-DuoENfkC.js","./assets/WebGLRenderer-Dc01dHel.js","./assets/WebGPURenderer-KtVco-XJ.js","./assets/battery_iso.png","./assets/browserAll-CjvLySR0.js","./assets/cryo_vent_steam.png","./assets/deluge_steam.png","./assets/getTexelRangeRects-ce7KNUIL.js","./assets/hab_core_iso.png","./assets/hls_landing_legs.png","./assets/hls_shadow_iso.png","./assets/hls_upper_thrusters.png","./assets/hot_stage_exhaust.png","./assets/index-6XaiKYr0.js","./assets/index-gNl7CG9P.css","./assets/init-CY85NtOX.js","./assets/manifest.json","./assets/raptor_plume_sealevel.png","./assets/raptor_plume_vacuum.png","./assets/regolith_dust_cone.png","./assets/shackleton_tiles_iso.png","./assets/shadows_iso.png","./assets/solar_array_iso.png","./assets/starbase_tower.png","./assets/starship_hls.png","./assets/starship_upper.png","./assets/super_heavy_booster.png","./assets/webworkerAll-BVBfUT74.js","./favicon.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest"];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html'))),
  );
});
