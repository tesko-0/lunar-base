const CACHE='lunar-base-v0.1.1';
const ASSETS=["./assets/BitmapFont-CmjMyLRC.js","./assets/CanvasPool-BVlvXwxA.js","./assets/CanvasRenderer-BP72aO0p.js","./assets/Filter-DpljsXav.js","./assets/RenderTargetSystem-D9xV9UiO.js","./assets/WebGLRenderer-C9U3YxXn.js","./assets/WebGPURenderer-oJ5Oinkw.js","./assets/battery_iso.png","./assets/browserAll-BLeoTfI6.js","./assets/canvasUtils-C918h3cf.js","./assets/cryo_vent_steam.png","./assets/deluge_steam.png","./assets/getTexelRangeRects-Ds9kesMP.js","./assets/hab_core_iso.png","./assets/hls_landing_legs.png","./assets/hls_shadow_iso.png","./assets/hls_upper_thrusters.png","./assets/hot_stage_exhaust.png","./assets/index-C_sUj2AY.js","./assets/index-DeGxCqUt.css","./assets/init-bHcqu_dW.js","./assets/manifest.json","./assets/raptor_plume_sealevel.png","./assets/raptor_plume_vacuum.png","./assets/regolith_dust_cone.png","./assets/shackleton_tiles_iso.png","./assets/shadows_iso.png","./assets/solar_array_iso.png","./assets/starbase_tower.png","./assets/starship_hls.png","./assets/starship_upper.png","./assets/super_heavy_booster.png","./assets/webworkerAll-D3KoUOJs.js","./favicon.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest"];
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
