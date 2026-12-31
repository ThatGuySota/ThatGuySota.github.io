const CACHE="af-v1";
const ASSETS=["/test/assets/basis_transcoder-VXdx5NbI.wasm","/test/assets/basis_transcoder-o4Hde_L7.js","/test/assets/index-D9auvsgO.css","/test/assets/index-Dby4jR73.js","/test/audio/CREDITS.txt","/test/audio/radio_static.ogg","/test/audio/sfx/build.ogg","/test/audio/sfx/cannon.ogg","/test/audio/sfx/click.ogg","/test/audio/sfx/explosion.ogg","/test/audio/sfx/heli.ogg","/test/audio/sfx/mg.ogg","/test/audio/sfx/research.ogg","/test/audio/sfx/rifle.ogg","/test/audio/tf93_intro.mp3","/test/audio/tf93_loading.mp3","/test/audio/tf93_main_theme.mp3","/test/basis/basis_transcoder.js","/test/basis/basis_transcoder.wasm","/test/branding/emblem.png","/test/branding/tgsic-bear.png","/test/hdri/kloofendal_1k.hdr","/test/icons/apple-touch-icon.png","/test/icons/icon-192.png","/test/icons/icon-512.png","/test/index.html","/test/loading/slot-1.png","/test/loading/slot-2.png","/test/loading/slot-3.png","/test/loading/slot-4.png","/test/manifest.webmanifest","/test/models/LICENSE-ROCKETBOX.md","/test/models/LICENSE-TEVY.txt","/test/models/abrams.glb","/test/models/rifle.glb","/test/models/soldier-rifle-anims.glb","/test/models/soldier.glb","/test/textures/cc0/LICENSE.txt","/test/textures/cc0/coast_sand_01_diff.jpg","/test/textures/cc0/coast_sand_01_nor.jpg","/test/textures/cc0/grass_ground_diff.jpg","/test/textures/cc0/grass_ground_nor.jpg","/test/textures/cc0/grass_ground_rough.jpg","/test/textures/cc0/rock_boulder_dry_diff.jpg","/test/textures/cc0/rock_boulder_dry_nor.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    const copy=res.clone();
    caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});
    return res;
  }).catch(()=>caches.match("/test/index.html"))));
});
